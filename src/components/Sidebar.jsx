import React from "react";
import sideLogo from "../assets/sideLogo.png"; // adjust path

const Sidebar = () => {
  return (
    <aside className="fixed top-0 left-0 h-screen flex flex-col justify-center bg-black z-50">
      <div className="w-24 h-20 flex items-center justify-center bg-black/40 backdrop-blur-md">
        <img src={sideLogo} alt="logo" className="w-10 h-10 object-contain" />
      </div>

      <div
        className="group relative flex flex-col items-start w-24 hover:w-56 
                   transition-all duration-300 ease-in-out h-full 
                   bg-black/40 backdrop-blur-md rounded-tr-2xl rounded-br-2xl overflow-hidden"
      >
        <ul className="flex flex-col items-start mt-10 space-y-2 w-full">
          <SidebarItem icon="fa-solid fa-house" label="Home" />
          <SidebarItem icon="fa-solid fa-magnifying-glass" label="Search" />
          <SidebarItem icon="fa-solid fa-tv" label="TV" />
          <SidebarItem icon="fa-solid fa-person-running" label="Sports" />
          <SidebarItem icon="fa-solid fa-video" label="Videos" />
          <SidebarItem icon="fa-solid fa-table-cells-large" label="Dashboard" />
          <SidebarItem icon="fa-solid fa-circle-user" label="Profile" />
        </ul>
      </div>
    </aside>
  );
};

const SidebarItem = ({ icon, label }) => {
  return (
    <li
      className="flex items-center gap-4 px-5 py-3 w-full text-white 
                 hover:bg-white/10 rounded-md cursor-pointer transition-colors duration-200"
    >
      <i className={`${icon} text-lg`}></i>
      <span
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
      >
        {label}
      </span>
    </li>
  );
};

export default Sidebar;
