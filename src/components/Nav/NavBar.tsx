import { useState } from "react";
import { BiSearch } from "react-icons/bi";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "../../assets/logo.png";
import profileHeader from "../../assets/profile-header.jpg";
import { NAVBAR_LIST } from "../../data";
import Button from "../../ui/Button";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full py-5 px-4 md:px-10 bg-primaryBg  text-white relative z-50">
      <div className="flex items-center justify-between">
        {/* Left: Logo & Search */}
        <div className="flex items-center space-x-6 md:space-x-20">
          <img
            className="h-10 cursor-pointer border-r border-gray-500 pr-6 md:pr-20"
            src={logo}
            alt="website logo"
          />

          {/* Search - hidden on small and medium screens */}
          <div className="relative hidden lg:block">
            <input
              className="bg-secondaryBg rounded-full px-12 py-2 pl-10 placeholder-custom text-white max-w-56"
              type="text"
              placeholder="Type Something"
            />
            <BiSearch
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primaryBg"
              size={20}
            />
          </div>
        </div>

        {/* Desktop Menu - visible only on large screens and above */}
        <ul className="hidden lg:flex items-center space-x-10">
          {NAVBAR_LIST.map((item, index) => (
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "text-secondaryText cursor-pointer hover:text-secondaryText duration-300"
                  : "text-thirdText cursor-pointer hover:text-secondaryText duration-300"
              }
              key={index}
            >
              {item.pageName}
            </NavLink>
          ))}

          {/* Profile Button */}
          <NavLink
            to={"profile"}
            className={({ isActive }) =>
              isActive
                ? "px-[20px] pr-3 py-[10px] cursor-pointer bg-secondaryText rounded-full"
                : "px-[20px] pr-3 py-[10px] cursor-pointer hover:text-white"
            }
          >
            <Button className="flex items-center gap-x-3" variant="secondary">
              Profile
              <img
                className="rounded-full"
                src={profileHeader}
                alt="profileHeader"
                width={25}
              />
            </Button>
          </NavLink>
        </ul>

        {/* Hamburger Icon - visible on small and medium screens (hidden on large screens) */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? (
            <HiX size={28} className="text-white" />
          ) : (
            <HiMenu size={28} className="text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu - full width, fixed position */}
      {menuOpen && (
        <div className="lg:hidden fixed top-20 left-0 w-full bg-secondaryBg px-6 py-6 shadow-md space-y-4 z-50">
          <div className="relative">
            <input
              className="bg-primaryBg rounded-full px-12 py-2 pl-10 text-white w-full placeholder-custom"
              type="text"
              placeholder="Type Something"
            />
            <BiSearch
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white"
              size={20}
            />
          </div>

          {NAVBAR_LIST.map((item, index) => (
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "block text-secondaryText font-medium"
                  : "block text-thirdText hover:text-secondaryText"
              }
              key={index}
              onClick={() => setMenuOpen(false)}
            >
              {item.pageName}
            </NavLink>
          ))}

          <NavLink
            to="profile"
            onClick={() => setMenuOpen(false)}
            className="block"
          >
            <Button
              className="flex items-center gap-x-3 mt-2 w-full justify-center"
              variant="secondary"
            >
              Profile
              <img
                className="rounded-full"
                src={profileHeader}
                alt="profileHeader"
                width={25}
              />
            </Button>
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
