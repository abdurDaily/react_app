import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaChevronDown } from "react-icons/fa";
import { CgMenuRight } from "react-icons/cg";
import { RxCross1 } from "react-icons/rx";
import logo from "../../images/logo.png";

const Header = () => {
  let [onToggle, setOnToggle] = useState(false);
  let [onScroll, setOnScroll] = useState(false);

  useEffect(() => {
    let scrollHandle = () => {
      if (window.scrollY > 0) {
        setOnScroll(true);
      } else {
        setOnScroll(false);
      }
    };

    window.addEventListener("scroll", scrollHandle);
  }, []);

  let sidebarHandler = () => {
    setOnToggle(!onToggle);
  };

  return (
    <div className={`transition duration-300 ease-in-out fixed inset-x-0 z-50  ${onScroll ? 'bg-white text-black' : 'bg-transparent text-white'}`}>
      <div className="relative">
        <nav className="">
          <div className="max-w-screen-2xl m-auto py-7 px-6 flex justify-between">
            <div>
              <NavLink to="/">
                <img className={`${onScroll ? 'invert' : ''}`} src={logo} alt="" />
              </NavLink>
            </div>

            <ul className="lg:flex hidden space-x-10 font-medium ">
              <li className="relative group">
                <NavLink className={`flex items-center hover:text-orange-500`}>
                  Furniture
                  <span className="ml-1 ">
                    <FaChevronDown />
                  </span>
                </NavLink>

                <ul className="bg-black p-3 rounded-lg shadow-xl space-y-3 w-[180px] translate-y-5 opacity-0 invisible absolute left-0 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition duration-300">
                  <li>
                    {" "}
                    <NavLink className={`hover:text-orange-500`} to="">
                      {" "}
                      Dropdown - 01{" "}
                    </NavLink>{" "}
                  </li>
                  <li>
                    {" "}
                    <NavLink className={`hover:text-orange-500`} to="">
                      {" "}
                      Dropdown - 02{" "}
                    </NavLink>{" "}
                  </li>
                  <li>
                    {" "}
                    <NavLink className={`hover:text-orange-500`} to="">
                      {" "}
                      Dropdown - 03{" "}
                    </NavLink>{" "}
                  </li>
                </ul>
              </li>
              <li>
                <NavLink className={`hover:text-orange-500`}> Shop </NavLink>
              </li>
              <li>
                <NavLink className={`hover:text-orange-500`}>
                  {" "}
                  About Us{" "}
                </NavLink>
              </li>
              <li>
                <NavLink className={`hover:text-orange-500`}> Contact </NavLink>
              </li>
            </ul>

            <div className="relative hidden lg:block">
              <span className="text-2xl">
                <MdOutlineShoppingCart />
              </span>
              <span className="absolute bg-orange-600 -right-1 -top-1 w-4 h-4 rounded-full flex items-center justify-center text-white text-sm">
                0
              </span>
            </div>

            {/* MOBILE MENU */}
            <div className="lg:hidden cursor-pointer" onClick={sidebarHandler}>
              <span className="text-2xl">
                <CgMenuRight />
              </span>
            </div>
          </div>
        </nav>

        {/* SIDEBAR */}
        <div
          className={`max-w-[350px] transition-all duration-300 transform
    ${onToggle ? "translate-x-0" : "-translate-x-full"} 
    w-[80%] h-screen z-50 bg-black fixed top-0 left-0`}
        >
          <span
            onClick={sidebarHandler}
            className="absolute text-white w-[40px] h-[40px] rounded right-2 top-2 flex items-center justify-center text-2xl leading-0 bg-orange-400 cursor-pointer"
          >
            <RxCross1 />
          </span>

          <ul>
            <li>
              {" "}
              <NavLink> Home </NavLink>{" "}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
