import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-gray-300 dark:text-gray-700">404</p>
        <h1 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">Page Not Found</h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          The page you are looking for does not exist.
        </p>
        <Link to="/dashboard" className="btn-primary mt-6 inline-block">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
