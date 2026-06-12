import { Link } from 'react-router-dom';

const ForbiddenPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-red-300 dark:text-red-700">403</p>
        <h1 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">Access Denied</h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          You do not have permission to view this page.
        </p>
        <Link to="/dashboard" className="btn-primary mt-6 inline-block">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default ForbiddenPage;
