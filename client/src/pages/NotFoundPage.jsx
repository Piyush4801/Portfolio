import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const NotFoundPage = () => {
  useDocumentMeta({
    title: '404 — Page Not Found',
    description: 'The requested page could not be found.',
  });

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 pt-24">
      <div className="bento-card rounded-2xl p-10 max-w-md text-center space-y-4">
        <div className="font-mono text-xs uppercase tracking-widest text-accent-purple">
          Error 404
        </div>
        <h1 className="font-display text-3xl font-bold text-ink">Page not found</h1>
        <p className="text-sm text-ink-secondary">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Return Home
        </Link>
      </div>
    </div>
  );
};
export default NotFoundPage;
