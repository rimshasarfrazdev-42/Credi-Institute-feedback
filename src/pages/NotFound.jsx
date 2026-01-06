import React from "react";
import { Link } from "react-router-dom";
import { routePaths } from "../constants/paths";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-semibold text-secondary">404</h1>
      <p className="mt-2 text-tertiary">Sorry, the page you’re looking for doesn’t exist.</p>

      <div className="flex gap-3 mt-5">
        <Link
          to={routePaths.Home}
          className="px-4 py-2 rounded-md bg-primary text-white font-medium hover:bg-[#093059] transition"
        >
          Go Home
        </Link>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-4 py-2 font-medium transition border rounded-md border-tertiary/30 text-secondary hover:bg-tertiary/10"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
