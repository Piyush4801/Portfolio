import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { Contribution } from '../models/Contribution.js';
import { Certification } from '../models/Certification.js';
import { Settings } from '../models/Settings.js';

const seedDatabase = async () => {
  await connectDB();

  // 1. Admin account (reads strictly from environment variables)
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const adminName = (process.env.ADMIN_NAME || 'Portfolio Owner').trim();

  if (adminEmail && adminPassword && adminPassword.length >= 10) {
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await Admin.create({ name: adminName, email: adminEmail, password: adminPassword });
      console.log(`[seed] Created initial admin account: ${adminEmail}`);
    } else {
      console.log(`[seed] Admin account already exists: ${adminEmail}`);
    }
  } else {
    console.warn(
      '[seed] Skipped Admin creation: set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars) in server/.env or run npm run create-admin.'
    );
  }

  // 2. Profile
  await Profile.findOneAndUpdate(
    { singletonKey: 'primary' },
    {
      $set: {
        fullName: 'Piyush Sarode',
        initials: 'PS',
        tagline: 'Computer Science Student · Full Stack Developer',
        headline: 'I build web applications and solve real-world problems through code.',
        intro:
          'I am a Computer Science (Data Science) student passionate about full-stack development, open-source contributions, and learning new technologies. I enjoy building practical projects, solving coding problems, and exploring how technology can make everyday life easier.',
        roles: [
          'Full Stack Developer',
          'Software Engineer',
          'Open Source Contributor',
          'Problem Solver',
        ],
        availabilityStatus: 'available',
        availabilityText: 'Open to Internships & Software Engineering Opportunities',
        location: 'Bengaluru, India',
        email: 'sarodep285@gmail.com',
        avatarUrl: '/images/piyush-sarode.jpg',
        resumeUrl: '/Piyush_Sarode_Resume.pdf',
        about: {
          summary:
            'I am a Computer Science student interested in full-stack web development. I enjoy building web applications and learning new technologies.',
          journey:
            'I started learning programming with C and C++. Later, I learned HTML, CSS, JavaScript, React, Node.js, and MongoDB. I enjoy solving problems and building projects.',
          educationSummary:
            'Bachelor of Engineering in Computer Science (Data Science)\nRathinam Institute of Technology',
          interests: [
            'Full-Stack Development',
            'Artificial Intelligence',
            'Open Source Software',
            'Web Development',
            'Problem Solving',
          ],
          careerObjectives:
            'My goal is to improve my programming skills, work on real-world projects, and become a good software engineer.',
          currentActivities: [
            'Building full-stack MERN applications.',
            'Contributing to open-source projects.',
            'Learning Data Structures and Algorithms.',
            'Improving my software development skills.',
          ],
        },
        stats: {
          projectsCompleted: {
            value: 0,
            suffix: '',
            label: 'Projects Completed (Placeholder — Edit in Admin)',
            isPlaceholder: true,
          },
          openSourceContributions: {
            value: 0,
            suffix: '',
            label: 'Open Source PRs (Placeholder — Edit in Admin)',
            isPlaceholder: true,
          },
          technologiesLearned: {
            value: 20,
            suffix: '+',
            label: 'Core Stack Technologies',
            isPlaceholder: false,
          },
          hackathonsParticipated: {
            value: 0,
            suffix: '',
            label: 'Hackathons Joined (Placeholder — Edit in Admin)',
            isPlaceholder: true,
          },
        },
        isPlaceholderNotice: false,
      },
    },
    { upsert: true, new: true }
  );

  // 3. Settings
  await Settings.findOneAndUpdate(
    { singletonKey: 'primary' },
    {
      $set: {
        siteTitle: 'Portfolio',
        siteDescription:
          'Personal developer portfolio showcasing full-stack MERN architecture, open-source contributions, and engineering case studies.',
        siteUrl: 'https://portfolio.example.com',
        githubUsername: env.githubUsername || '',
        socialLinks: {
          github: 'https://github.com/',
          linkedin: 'https://linkedin.com/in/',
          x: 'https://x.com/',
          website: '',
          email: 'sarodep285@gmail.com',
        },
        features: {
          showOpenSource: true,
          showGitHubLiveSync: true,
          allowContactForm: true,
          showPlaceholderBanner: true,
        },
        footerNote: 'Designed & engineered with the MERN stack.',
      },
    },
    { upsert: true, new: true }
  );

  // 4. Skills (only seed if empty so admin edits persist)
  const existingSkills = await Skill.countDocuments();
  if (existingSkills === 0) {
    await Skill.insertMany([
      // Frontend
      { name: 'HTML', category: 'Frontend', iconKey: 'html', description: 'Semantic markup & accessibility', order: 1 },
      { name: 'CSS', category: 'Frontend', iconKey: 'css', description: 'Modern layout, grid & animations', order: 2 },
      { name: 'JavaScript', category: 'Frontend', iconKey: 'javascript', description: 'ES6+, async patterns & DOM', order: 3 },
      { name: 'React.js', category: 'Frontend', iconKey: 'react', description: 'Component architecture & hooks', order: 4 },
      { name: 'Tailwind CSS', category: 'Frontend', iconKey: 'tailwind', description: 'Design systems & utility styling', order: 5 },
      // Backend
      { name: 'Node.js', category: 'Backend', iconKey: 'nodejs', description: 'Event-driven server runtime', order: 1 },
      { name: 'Express.js', category: 'Backend', iconKey: 'express', description: 'Middleware & modular routing', order: 2 },
      { name: 'REST APIs', category: 'Backend', iconKey: 'api', description: 'Resource modeling, auth & caching', order: 3 },
      // Database
      { name: 'MongoDB', category: 'Database', iconKey: 'mongodb', description: 'Document schemas, aggregation & Atlas', order: 1 },
      { name: 'SQL', category: 'Database', iconKey: 'sql', description: 'Relational queries, joins & indexing', order: 2 },
      // Programming Languages
      { name: 'C', category: 'Programming Languages', iconKey: 'c', description: 'Memory, pointers & systems fundamentals', order: 1 },
      { name: 'C++', category: 'Programming Languages', iconKey: 'cpp', description: 'STL, algorithms & performance', order: 2 },
      { name: 'JavaScript', category: 'Programming Languages', iconKey: 'javascript', description: 'Full-stack language of the web', order: 3 },
      { name: 'Python', category: 'Programming Languages', iconKey: 'python', description: 'Scripting, APIs & ML workflows', order: 4 },
      { name: 'Java', category: 'Programming Languages', iconKey: 'java', description: 'Object-oriented design & concurrency', order: 5 },
      // Developer Tools
      { name: 'Git', category: 'Developer Tools', iconKey: 'git', description: 'Branching, rebasing & history hygiene', order: 1 },
      { name: 'GitHub', category: 'Developer Tools', iconKey: 'github', description: 'PR workflows, CI/CD & code review', order: 2 },
      { name: 'VS Code', category: 'Developer Tools', iconKey: 'vscode', description: 'Debugging, extensions & snippets', order: 3 },
      { name: 'Postman', category: 'Developer Tools', iconKey: 'postman', description: 'API testing & contract suites', order: 4 },
      { name: 'Docker', category: 'Developer Tools', iconKey: 'docker', description: 'Containerized local & prod builds', order: 5 },
    ]);
    console.log('[seed] Inserted 20 core skills across 5 categories.');
  }

  // 5. Projects
  const existingProjects = await Project.countDocuments();
  if (existingProjects === 0) {
    await Project.insertMany([
      {
        title: 'CivicEye AI — Civic Issue Reporting & Community Platform',
        slug: 'civiceye-ai',
        shortDescription:
          'Full-stack civic issue reporting platform enabling citizens to raise local issues, track resolution progress, view live maps, and connect with officials and NGOs.',
        overview:
          'CivicEye AI empowers communities to report neighborhood infrastructure and civic issues, monitor real-time resolution progress, explore nearby reports on a live map, and collaborate with verified officials, NGOs, and volunteers.',
        problemStatement:
          'Local civic issues often lack transparent status tracking and direct visibility between citizens, NGOs, and municipal officials.',
        solution:
          'Built a centralized MERN platform with issue tracking workflows, live map overviews, community rankings, NGO directories, and verification tools.',
        architecture:
          'React frontend paired with an Express.js and MongoDB REST backend deployed on Render, supporting dark/light mode, issue verification, and role-based citizen/official views.',
        keyFeatures: [
          'Raise and verify civic issues with live status tracking',
          'Interactive Live Map Overview and Nearby Issues explorer',
          'Officials Directory, NGOs & Camps hub, and Volunteer coordination',
          'Community impact metrics, rankings, and dark/light theme support',
        ],
        challenges: [
          'Structuring clean status transitions and geospatial filtering for nearby civic reports.',
        ],
        results: [
          'Deployed live on Render with responsive sidebar navigation and real-time progress views.',
        ],
        category: 'Full Stack',
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
        thumbnailUrl: '/images/projects/civiceye-home.jpg',
        screenshots: [
          {
            url: '/images/projects/civiceye-home.jpg',
            caption: 'CivicEye AI — Citizen Dashboard, Community Metrics & Live Map Overview',
          },
        ],
        githubUrl: 'https://github.com/',
        liveUrl: 'https://civiceye-frontend-egxb.onrender.com',
        apiUrl: 'https://civiceye-backend-su3e.onrender.com',
        featured: true,
        status: 'Completed',
        year: '2026',
        order: 1,
      },
      {
        title: 'SmartCart AI — Conversational & Sustainable E-Commerce',
        slug: 'smartcart-ai-ecommerce',
        shortDescription:
          'AI-powered e-commerce platform featuring conversational natural-language product search, sustainability CO₂ scores, smart filtering, and a rewards arcade.',
        overview:
          'SmartCart AI reimagines online shopping with natural-language conversational search, transparent product sustainability scores, department & price filters, wishlist/cart workflows, and gamified eco-rewards.',
        problemStatement:
          'Traditional e-commerce search relies on rigid keyword filters and rarely surfaces product environmental impact.',
        solution:
          'Created a conversational AI shopping assistant ("Shop By Conversation") alongside a full Smart Store catalog with CO₂ sustainability badges, ratings, and interactive cart management.',
        architecture:
          'React + Tailwind CSS storefront connected to a Node.js, Express, and MongoDB backend deployed on Render with natural-language query parsing and persistent cart/wishlist state.',
        keyFeatures: [
          'Natural-language "Shop By Conversation" AI shopping assistant',
          'Explore Smart Store with department, price range, rating, and sustainable-only filters',
          'Per-product sustainability grade (A/B/C) and CO₂ footprint indicators',
          'Wishlist, cart drawer, Arcade Zone rewards, and user dashboard',
        ],
        challenges: [
          'Combining natural-language price/category intent parsing with multi-facet storefront filters.',
        ],
        results: [
          'Deployed live on Render with full storefront browsing, filtering, and AI assistant workflows.',
        ],
        category: 'Full Stack',
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
        thumbnailUrl: '/images/projects/smartcart-home.jpg',
        screenshots: [
          {
            url: '/images/projects/smartcart-home.jpg',
            caption: 'SmartCart AI — Conversational AI Shopping Assistant Landing Page',
          },
          {
            url: '/images/projects/smartcart-products.jpg',
            caption: 'Explore Smart Store — Department Filters & Sustainability CO₂ Scores',
          },
        ],
        githubUrl: 'https://github.com/',
        liveUrl: 'https://piyushecommerce.onrender.com',
        featured: true,
        status: 'Completed',
        year: '2026',
        order: 2,
      },
      {
        title: 'MOVIES.WEB — Streaming Discovery & Entertainment Hub',
        slug: 'movies-web',
        shortDescription:
          'Modern streaming discovery platform for Movies, TV Shows, and Anime featuring command-palette search (⌘K), curated carousels, Top 10 rails, and personal watchlists.',
        overview:
          'MOVIES.WEB is a sleek entertainment discovery web application with a cinematic hero spotlight, sidebar navigation across Movies, TV Shows, Anime, and My Space, keyboard-first search, and curated Top 10 regional rails.',
        problemStatement:
          'Streaming catalogs often feel fragmented across genres and lack fast keyboard-driven search and clean watchlist organization.',
        solution:
          'Built a dark-mode streaming interface with interactive hero sliders, instant ⌘K search, watchlist toggling, and category-based browsing rails.',
        architecture:
          'React frontend powered by modular media rails, keyboard shortcut listeners, and REST API data fetching for trending movies, series, and anime.',
        keyFeatures: [
          'Cinematic hero carousel with Play, More Info, and Watchlist (+) actions',
          'Command-palette search bar (⌘K) across Movies, TV Shows, and Anime',
          'Dedicated vertical navigation rail including Home, Search, and My Space',
          'Top 10 regional rails with star rating badges and smooth horizontal browsing',
        ],
        challenges: [
          'Balancing rich backdrop imagery with crisp legible typography and fast card loading.',
        ],
        results: [
          'Delivered a cinema-grade streaming discovery UI across desktop and mobile viewports.',
        ],
        category: 'Frontend',
        techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
        thumbnailUrl: '/images/projects/movies-web.jpg',
        screenshots: [
          {
            url: '/images/projects/movies-web.jpg',
            caption: 'MOVIES.WEB — Featured Hero Carousel, Search Bar & Top 10 Rails',
          },
        ],
        githubUrl: 'https://github.com/',
        liveUrl: 'https://movies-web-l61g.onrender.com',
        featured: true,
        status: 'Completed',
        year: '2026',
        order: 3,
      },
    ]);
    console.log('[seed] Inserted 3 portfolio projects.');
  }

  // 6. Experience (Placeholder timeline entries)
  const existingExp = await Experience.countDocuments();
  if (existingExp === 0) {
    await Experience.insertMany([
      {
        type: 'Work',
        organization: 'Example Cloud Systems (Editable Placeholder)',
        role: 'Full Stack Software Engineer',
        location: 'Remote',
        periodLabel: '2025 — Present',
        isCurrent: true,
        description:
          'Placeholder work entry: Designed and maintained customer-facing React dashboards and Express/MongoDB microservices. Replace with your real role in /admin.',
        highlights: [
          'Architected modular REST endpoints with strict validation and rate limiting',
          'Collaborated with design to ship accessible, responsive UI components',
        ],
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
        order: 1,
      },
      {
        type: 'Internship',
        organization: 'Example FinTech Labs (Editable Placeholder)',
        role: 'Software Engineering Intern',
        location: 'Hybrid',
        periodLabel: 'May 2024 — Aug 2024',
        isCurrent: false,
        description:
          'Placeholder internship entry: Built internal developer tooling and automated API integration suites using JavaScript and Postman.',
        highlights: [
          'Implemented reusable form validation and error-boundary patterns',
          'Reduced manual QA verification time through scripted endpoint checks',
        ],
        technologies: ['JavaScript', 'React.js', 'SQL', 'Postman', 'Git'],
        order: 2,
      },
      {
        type: 'Hackathon',
        organization: 'Global Builder Hackathon (Editable Placeholder)',
        role: 'Lead Full-Stack Developer — Sample Entry',
        location: 'San Francisco, CA',
        periodLabel: 'Nov 2024',
        isCurrent: false,
        description:
          'Placeholder hackathon entry: Built an end-to-end prototype in 36 hours with real-time collaboration and clean API orchestration.',
        highlights: [
          'Delivered working frontend, backend API, and deployment demo within sprint window',
        ],
        technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Python'],
        order: 3,
      },
    ]);
    console.log('[seed] Inserted placeholder experience timeline entries.');
  }

  // 7. Education (Placeholder)
  const existingEdu = await Education.countDocuments();
  if (existingEdu === 0) {
    await Education.insertMany([
      {
        institution: 'State University of Technology (Editable Placeholder)',
        degree: 'Bachelor of Science in Computer Science',
        fieldOfStudy: 'Software Engineering & Distributed Systems',
        location: 'Campus / City',
        periodLabel: '2021 — 2025',
        grade: 'Editable Placeholder',
        description:
          'Placeholder education entry. Update your university, degree, dates, coursework, and academic highlights from the admin dashboard.',
        coursework: [
          'Data Structures & Algorithms',
          'Database Management Systems',
          'Operating Systems',
          'Computer Networks',
        ],
        achievements: ['Editable academic honor or club leadership entry'],
        order: 1,
      },
    ]);
    console.log('[seed] Inserted placeholder education entry.');
  }

  // 8. Contributions (Curated placeholders)
  const existingContrib = await Contribution.countDocuments();
  if (existingContrib === 0) {
    await Contribution.insertMany([
      {
        title: 'fix(router): preserve query params during nested route redirects (Sample PR)',
        repoName: 'awesome-web-router',
        repoOwner: 'open-source-org',
        repoUrl: 'https://github.com/',
        prNumber: 142,
        prUrl: 'https://github.com/',
        description:
          'Sample curated contribution entry: Resolved edge case where hash fragments and search parameters were dropped on relative redirects. Edit or delete in /admin.',
        language: 'JavaScript',
        status: 'Merged',
        type: 'Pull Request',
        stars: 1240,
        additions: 48,
        deletions: 14,
        source: 'manual',
        featured: true,
        order: 1,
      },
      {
        title: 'feat(cli): add JSON reporter flag for CI pipelines (Sample PR)',
        repoName: 'dev-lint-kit',
        repoOwner: 'tooling-collective',
        repoUrl: 'https://github.com/',
        prNumber: 89,
        prUrl: 'https://github.com/',
        description:
          'Sample curated contribution entry: Added machine-readable --format=json output flag with schema tests and documentation.',
        language: 'Python',
        status: 'Open',
        type: 'Pull Request',
        stars: 680,
        additions: 112,
        deletions: 9,
        source: 'manual',
        featured: true,
        order: 2,
      },
      {
        title: 'docs(middleware): document rate-limit proxy trust headers (Sample PR)',
        repoName: 'express-security-guide',
        repoOwner: 'node-community',
        repoUrl: 'https://github.com/',
        prNumber: 311,
        prUrl: 'https://github.com/',
        description:
          'Sample curated contribution entry: Clarified X-Forwarded-For configuration for reverse proxies such as Render, Railway, and Nginx.',
        language: 'JavaScript',
        status: 'Draft',
        type: 'Pull Request',
        stars: 430,
        additions: 36,
        deletions: 4,
        source: 'manual',
        featured: false,
        order: 3,
      },
    ]);
    console.log('[seed] Inserted sample curated open-source contributions.');
  }

  // 9. Certifications (Placeholder)
  const existingCerts = await Certification.countDocuments();
  if (existingCerts === 0) {
    await Certification.insertMany([
      {
        title: 'Full-Stack Web Engineering Certificate (Editable Placeholder)',
        issuer: 'Example Technical Institute',
        issueDate: '2025',
        credentialId: 'SAMPLE-CERT-001',
        credentialUrl: '',
        description:
          'Placeholder certification entry. Manage or remove certifications inside /admin.',
        skills: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
        order: 1,
      },
      {
        title: 'Cloud & Container Fundamentals (Editable Placeholder)',
        issuer: 'Example Cloud Academy',
        issueDate: '2024',
        credentialId: 'SAMPLE-CERT-002',
        credentialUrl: '',
        description:
          'Placeholder certification covering Docker containers, networking, and CI/CD pipelines.',
        skills: ['Docker', 'GitHub', 'Linux'],
        order: 2,
      },
    ]);
    console.log('[seed] Inserted placeholder certifications.');
  }

  console.log('[seed] Database seed completed successfully.');
  await mongoose.disconnect();
};

seedDatabase().catch(async (err) => {
  console.error('[seed] Failed:', err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
