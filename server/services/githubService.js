import axios from 'axios';
import { env } from '../config/env.js';
import { Settings } from '../models/Settings.js';

const CACHE_TTL_MS = 15 * 60 * 1000;

const cache = {
  data: null,
  username: null,
  fetchedAt: 0,
  rateLimitedUntil: 0,
};

const getGithubHeaders = () => {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'MERN-Developer-Portfolio',
  };
  if (env.githubToken) {
    headers.Authorization = `Bearer ${env.githubToken}`;
  }
  return headers;
};

export const getGitHubSummary = async (overrideUsername = '') => {
  const settings = await Settings.findOne({ singletonKey: 'primary' }).lean();
  const username = (
    overrideUsername ||
    settings?.githubUsername ||
    env.githubUsername ||
    ''
  ).trim();

  if (!username) {
    return {
      configured: false,
      username: null,
      profile: null,
      repositories: [],
      pullRequests: [],
      rateLimited: false,
      cached: false,
      message: 'GitHub username is not configured yet.',
    };
  }

  const now = Date.now();
  if (
    cache.data &&
    cache.username === username &&
    now - cache.fetchedAt < CACHE_TTL_MS
  ) {
    return { ...cache.data, cached: true };
  }

  if (cache.rateLimitedUntil > now && cache.data && cache.username === username) {
    return { ...cache.data, cached: true, rateLimited: true };
  }

  if (settings?.features?.showGitHubLiveSync === false) {
    return {
      configured: true,
      username,
      profile: null,
      repositories: [],
      pullRequests: [],
      rateLimited: false,
      cached: false,
      message: 'Live GitHub sync is disabled in site settings.',
    };
  }

  try {
    const headers = getGithubHeaders();
    const client = axios.create({
      baseURL: 'https://api.github.com',
      timeout: 6000,
      headers,
    });

    const [userRes, reposRes, prsRes] = await Promise.all([
      client.get(`/users/${encodeURIComponent(username)}`),
      client.get(`/users/${encodeURIComponent(username)}/repos`, {
        params: { sort: 'updated', per_page: 6, type: 'owner' },
      }),
      client.get('/search/issues', {
        params: {
          q: `type:pr author:${username}`,
          sort: 'updated',
          order: 'desc',
          per_page: 8,
        },
      }),
    ]);

    const user = userRes.data;
    const repos = Array.isArray(reposRes.data) ? reposRes.data : [];
    const prs = Array.isArray(prsRes.data?.items) ? prsRes.data.items : [];

    const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

    const formatted = {
      configured: true,
      username: user.login,
      profile: {
        login: user.login,
        name: user.name || user.login,
        avatarUrl: user.avatar_url,
        htmlUrl: user.html_url,
        bio: user.bio,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        totalStars,
      },
      repositories: repos.map((repo) => ({
        id: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        htmlUrl: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
      })),
      pullRequests: prs.map((pr) => {
        const repoUrl = pr.repository_url?.replace(
          'https://api.github.com/repos/',
          'https://github.com/'
        );
        const repoPath = pr.repository_url?.replace('https://api.github.com/repos/', '') || '';
        const [repoOwner = username, repoName = 'repository'] = repoPath.split('/');
        let status = 'Open';
        if (pr.draft) {
          status = 'Draft';
        } else if (pr.pull_request?.merged_at) {
          status = 'Merged';
        } else if (pr.state === 'closed') {
          status = 'Closed';
        }

        return {
          _id: `gh-pr-${pr.id}`,
          title: pr.title,
          repoName,
          repoOwner,
          repoUrl: repoUrl || `https://github.com/${repoPath}`,
          prNumber: pr.number,
          prUrl: pr.html_url,
          description: pr.body ? pr.body.slice(0, 220) : 'Pull request synced from GitHub.',
          language: 'GitHub',
          status,
          type: 'Pull Request',
          contributedAt: pr.created_at,
          source: 'github',
        };
      }),
      rateLimited: false,
      cached: false,
    };

    cache.data = formatted;
    cache.username = username;
    cache.fetchedAt = now;
    return formatted;
  } catch (error) {
    const remaining = error.response?.headers?.['x-ratelimit-remaining'];
    const isRateLimited = error.response?.status === 403 && remaining === '0';
    if (isRateLimited) {
      cache.rateLimitedUntil = now + CACHE_TTL_MS;
    }

    if (cache.data && cache.username === username) {
      return { ...cache.data, cached: true, rateLimited: isRateLimited };
    }

    return {
      configured: true,
      username,
      profile: null,
      repositories: [],
      pullRequests: [],
      rateLimited: isRateLimited,
      cached: false,
      message: isRateLimited
        ? 'GitHub API rate limit reached. Showing curated contributions.'
        : 'Unable to reach GitHub API right now. Showing curated contributions.',
    };
  }
};

export const invalidateGitHubCache = () => {
  cache.data = null;
  cache.fetchedAt = 0;
};
