import React from "react";

const Navbar = () => {
  return (
    <div className="w-full flex justify-between items-center bg-yellow-50 rounded-b-xl p-5">
      <div className="left">
        <h3 className="Icon">Job Tracker</h3>
      </div>
      <div className="right flex items-center hidden md:flex">
        <ul className="flex space-x-8 mr-9">
          <li>Dashboard</li>
          <li>Analytics</li>
          <li>Profile</li>
        </ul>
        <button className="border rounded-sm px-4 py-2">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
