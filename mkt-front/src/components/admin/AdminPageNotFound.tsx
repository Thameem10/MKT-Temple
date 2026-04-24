import { Link } from "react-router-dom";

const AdminPageNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-7xl sm:text-8xl font-bold text-gray-600 mb-4">404</h1>

      <h2 className="text-xl sm:text-2xl font-semibold text-gray-600 mb-3">
        Page Not Found
      </h2>

      <p className="text-gray-600 max-w-md mb-6">
        Sorry, the page you are looking for doesn’t exist.
      </p>

      <Link
        to="/admin/dashboard"
        className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:text-black font-medium transition-colors"
      >
        Go Back Dashboard
      </Link>
    </div>
  );
};

export default AdminPageNotFound;
