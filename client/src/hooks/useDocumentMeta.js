import { useEffect } from 'react';

export const useDocumentMeta = ({ title, description, ogTitle, ogDescription }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const updateMeta = (selector, attr, content) => {
      if (!content) return;
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        const [key, val] = attr;
        tag.setAttribute(key, val);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', ['name', 'description'], description);
    updateMeta('meta[property="og:title"]', ['property', 'og:title'], ogTitle || title);
    updateMeta(
      'meta[property="og:description"]',
      ['property', 'og:description'],
      ogDescription || description
    );
  }, [title, description, ogTitle, ogDescription]);
};
