import React from 'react';
import { NavLink } from 'react-router';

const NavBar = () => {


  const activeStatus = ({isActive})=> `${isActive? 'bg-blue-600 text-white font-bold text-sm px-2 rounded-md py-1': 'bg-white text-black font-bold text-sm px-2 rounded-md py-1'}`;

    return (
      <div className="h-[5%] flex justify-evenly rounded-md">

        <NavLink to={"/"} className={activeStatus} ><button >Home</button></NavLink>
        <NavLink to={"/login"} className={activeStatus} ><button>Log In</button></NavLink>

      </div>
    );
};

export default NavBar;