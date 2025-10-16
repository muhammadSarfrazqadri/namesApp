import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from '../assets/images/islam-for-everyone-png-logo.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    "Home",
    "Calculations",
    "Age Estimating",
    "Names",
    "Content",
    "Riots",
    "Q&A",
  ];

  return (
    <nav className="bg-[#16423C] text-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="text-xl font-semibold tracking-wide"><img className="h-[30px] w-auto" src={logo} alt="Islam4Everyone" /></div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm">
          {navItems.map((item) => (
            <li key={item} className="relative group cursor-pointer">
              {item}
              <span className="absolute left-0 -bottom-1 h-[2px] bg-[#E9B44C] w-0 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-3">
          <button className="border border-white/40 text-sm px-3 py-1 rounded hover:bg-white/10 transition">
            EN/AR
          </button>
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-lg">
            🌐
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-[#1B4E45] px-6 py-4 animate-slide-down">
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li
                key={item}
                className="border-b border-white/10 pb-2 text-sm hover:text-[#E9B44C] transition"
                onClick={() => setOpen(false)}
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between">
            <button className="border border-white/40 text-sm px-3 py-1 rounded hover:bg-white/10 transition">
              EN/AR
            </button>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-lg">
              🌐
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}