'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import Menu from "../components/Menu";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "auto";
    document.documentElement.style.overflow = openMenu ? "hidden" : "auto";
  }, [openMenu]);
  return (
    <div className="py-8 px-4 flex items-center justify-between lg:px-32">
      <Image
        className="h-auto w-auto"
        src="logo.svg"
        height={0}
        width={0}
        alt="Logo W."
      />
      <Image
        className="h-auto w-auto absolute top-8 right-4 cursor-pointer transition-all duration-500 sm:hidden"
        onClick={() => setOpenMenu((o) => (!o))}
        src="icon-menu.svg"
        height={0}
        width={0}
        alt="Menu"
      />
      <div className={`inset-0 fixed bg-black/50 backdrop-blur-sm z-10 transform transition-transform duration-300 ${
        openMenu ? "translate-x-0" : "translate-x-full"
      } sm:hidden`}></div>
      <Menu openMenu={openMenu} setOpenMenu={setOpenMenu}/>
    </div>
  );
};
