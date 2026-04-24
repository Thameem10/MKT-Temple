import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-7xl sm:text-8xl font-bold text-maroon mb-4">404</h1>

      <h2 className="text-xl sm:text-2xl font-semibold text-maroon mb-3">
        Page Not Found
      </h2>

      <p className="text-maroon max-w-md mb-6">
        Sorry, the page you are looking for doesn’t exist.
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-gold text-maroon rounded-lg hover:bg-orange font-medium transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default PageNotFound;
