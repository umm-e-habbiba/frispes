import React from "react";

const Navbar = () => {
  return (
    <>
      <div className="grid grid-cols-6 gap-4">
        <h4 className="font-PF font-extrabold text-2xl text-primary">
          Frispes.
        </h4>
        <ul className="px-1 lg:px-8 col-span-4 flex justify-around items-center">
          <li className="text-base font-semibold cursor-pointer">Home</li>
          <li className="text-base font-semibold cursor-pointer">Workspace</li>
          <li className="text-base font-semibold cursor-pointer">Service</li>
          <li className="text-base font-semibold cursor-pointer">Events</li>
          <li className="text-base font-semibold cursor-pointer">Reviews</li>
          <li className="text-base font-semibold cursor-pointer">Contact Us</li>
        </ul>
        <div className="flex font-semibold">
          <button className="m-0 px-4 py-3 bg-white text-secondary">
            Log In
          </button>
          <button className="m-0 px-4 py-3 bg-secondary text-white">
            Sign Up
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
