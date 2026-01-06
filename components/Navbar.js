import React from 'react';
import { FaBell } from "react-icons/fa";

function Navbar() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-10 h-18 sticky bg-purple-100 shadow">
      <h1 className="font-bold text-lg mb-2 sm:mb-0">Binary Marvels</h1>

      {/* Search bar */}
      <input
        type="search"
        name="search"
        placeholder="Search here"
        className="border border-gray-300 pl-4 rounded-2xl h-10 w-full sm:w-80 mb-2 sm:mb-0"
      />

      {/* Notification icon */}
      <p className="text-xl">
        <FaBell />
      </p>
    </div>
  );
}

export default Navbar;
