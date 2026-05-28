import { FaPhoneAlt } from "react-icons/fa";
import Logo from "../../assets/Logo.png";
import { Navlink } from "../../constant/Navlink";
import banner from "../../assets/Banner2.jpg";
import Darkmode from "../Darkmode";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { CiAirportSign1, CiMenuBurger } from "react-icons/ci";
import { DiResponsive } from "react-icons/di";
const Navbar = () => {
  const [showMenu, setShowMenu] =useState(false);
  const handleMenuToggle = () => setMenu(!showMenu) ;
  
  return (
    <div>
      <div className="bg-yellow-400 flex justify-between  items-center">
        <div className="flex items-center gap-3">
          <FaPhoneAlt />
          <span>+977-9852656</span>
        </div>
        <div>
          <p>Free Shipping on Orders Above Rs. 2000</p>
        </div>
      </div>

      <div className="flex justify-between dark:bg-black dark:text-white">
        <div>
          <img src={Logo} alt="logo" className="h-16 w-16" />
        </div>

        <div className="">
          <ul className="flex items-center gap-3 font-semibold h-full">
            {Navlink.map((item) => (
              <li key={item.id}>
                <a href={item.path}>{item.name}</a>
              </li>
            ))}
            <button className="bg-yellow-400 px-5 py-1 rounded-lg text-base">Shop Now</button>
            <Darkmode />
          </ul>
          
        </div>
        <div>
          <Darkmode />
          {showMenu ? (
            <IoMdClose onClick={handleMenuToggle} />
          ) : (
            <CiMenuBurger onClick={handleMenuToggle} />
          )}
        </div>
      </div>
      <div className="relative"> 
          <img src={banner} alt="Banner" className="h-full w-full" />
          <div className="absolute top-70 left-100 transform -translate-x-1/2 -translate-y-1/2 text-left text-white ">
            <button className="bg-yellow-400 px-7 py-2 rounded-[30px] text-2xl mt-4 font-semibold ">New Arrivals 2026</button>
            <div className="flex flex-col gap-4">
            <h1 className="text-6xl font-bold mt-4">Discover Your Perfect Style</h1>
            <p className="text-lg">explore our latest collection of trendy fashion. Quality meets affordability.</p>
            </div>
            <div className=" flex">
              <button className="bg-yellow-400 px-5 py-2 rounded-lg font-semibold text-base mt-4">Shop Now</button>
              <button className="border-3 border-white  px-5 py-2 rounded-lg text-base font-semibold mt-4 ml-4">view collection</button>
            </div>
            
          </div>
      </div>
      <DiResponsive />
    </div>
  );
};

export default Navbar;