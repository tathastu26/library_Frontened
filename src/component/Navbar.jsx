import React from "react";
import { IoLibrary } from "react-icons/io5";

function Navbar({ searchQuery, setSearchQuery }) {
  return (
    <nav className="bg-blue-500 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-3">
        
        <div className="flex items-center gap-2">
          <IoLibrary className="text-white text-3xl" />
          <h1 className="text-white text-xl font-bold">
            Personal Book Library
          </h1>
        </div>

        <input
          className="w-full md:w-96 px-4 py-2 rounded-lg outline-none mt-3 md:mt-0 bg-amber-50"
          type="text"
          placeholder="Search by title or author..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-96 px-4 py-2 rounded-lg outline-none mt-3 md:mt-0 bg-yellow-200"
        />
      </div>
    </nav>
  );
}

export default Navbar;