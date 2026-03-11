import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#f5f4f2] to-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-6 text-7xl font-bold text-transparent bg-gradient-to-r from-[#652527] to-[#e96442] bg-clip-text">
          404
        </div>
        <h1 className="mb-2 text-3xl font-bold text-[#652527]">Page Not Found</h1>
        <p className="mb-2 text-[#9b7072]">
          We couldn't find the page you're looking for.
        </p>
        <p className="mb-8 text-sm text-[#9b7072]">
          Let's get you back to browsing our books collection.
        </p>
        
        <div className="space-y-3">
          <Link
            to="/"
            className="block rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-white font-bold transition-all transform hover:scale-105"
          >
            Go to Home
          </Link>
          <Link
            to="/shop"
            className="block rounded-lg border border-[#e5e0d8] bg-white hover:bg-[#f5f4f2] px-6 py-3 text-[#652527] font-bold transition-all"
          >
            Browse Books
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-[#e5e0d8]">
          <p className="text-xs text-[#9b7072] mb-3">Need help?</p>
          <Link to="/contact" className="text-[#e96442] hover:text-[#652527] underline font-medium">
            Contact our support team →
          </Link>
        </div>
      </div>
    </div>
  );
}
