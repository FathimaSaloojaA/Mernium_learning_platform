import { Link, NavLink } from "react-router-dom"; 
import { motion } from "framer-motion";
import { useState } from "react";
import logo from "../../assets/mernium_logo.png"; // Import your logo

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-[#0B0B0F]/90 backdrop-blur border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
       <Link to="/" className="block h-10 sm:h-12 w-24 overflow-hidden">
  <img
    src={logo}
    alt="MERNIUM Logo"
    className="h-full w-full object-contain scale-125"
  />
</Link>


        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#F5F5F7]">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/vision">Vision</NavItem>
          <NavItem to="/training">Training</NavItem>

          <Link
            to="/apply"
            className="ml-4 px-5 py-2 rounded-md bg-[#F97316] text-black font-semibold
                       hover:bg-[#EA580C] transition-colors"
          >
            Apply
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#F5F5F7]"
          aria-label="Toggle menu"
        >
          <span className="text-2xl">☰</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-[#141418] border-t border-white/10 px-6 py-4 space-y-4"
        >
          <MobileNavItem to="/" onClick={() => setOpen(false)}>Home</MobileNavItem>
          <MobileNavItem to="/vision" onClick={() => setOpen(false)}>Vision</MobileNavItem>
          <MobileNavItem to="/training" onClick={() => setOpen(false)}>Training</MobileNavItem>
          <MobileNavItem to="/apply" onClick={() => setOpen(false)}>Apply</MobileNavItem>
        </motion.div>
      )}
    </motion.nav>
  );
}

/* -------------------- */
/* Reusable Components */
/* -------------------- */

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative transition-colors hover:text-[#FB7185] ${
          isActive ? "text-[#D9468F]" : ""
        }`
      }
    >
      {children}
    </NavLink>
  );
}

function MobileNavItem({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block text-[#F5F5F7] text-base hover:text-[#FB7185] transition-colors"
    >
      {children}
    </Link>
  );
}
