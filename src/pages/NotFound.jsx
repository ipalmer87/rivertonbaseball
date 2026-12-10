import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto text-center py-16 animate-in fade-in duration-500">
      <p className="text-6xl font-extrabold text-riverton-purple mb-4">404</p>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Page not found</h1>
      <p className="text-gray-600 dark:text-riverton-silver mb-8">
        We couldn't find that page. It may have moved, or the link may be mistyped.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-riverton-purple text-white font-semibold hover:bg-purple-700 transition-colors"
      >
        <Home className="w-5 h-5" />
        Back to Home
      </Link>
    </div>
  );
}
