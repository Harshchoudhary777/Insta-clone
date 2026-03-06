import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="pt-[60px] pb-4">
      <div className="max-w-[935px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">Sorry, this page isn't available.</h1>
        <p className="text-gray-600 mb-8">
          The link you followed may be broken, or the page may have been removed.
        </p>
        <Link to="/" className="text-blue-500 font-semibold hover:text-blue-700">
          Go back to Instagram
        </Link>
      </div>
    </div>
  );
}
