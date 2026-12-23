import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/Technicon white.png";

const links = [
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Login", to: "/login" },
  { label: "Sign up", to: "/signup" },
];

const outlineButton =
  "rounded-lg border border-blue-800 px-4 py-2 text-center text-sm font-semibold text-blue-800 hover:bg-blue-50";
const solidButton =
  "rounded-lg border border-blue-800 bg-blue-800 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/">
          <img src={logo} alt="Technicon" className="h-14 w-28 object-contain" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`border-b-2 py-2 text-sm font-medium ${
                location.pathname === link.to
                  ? "border-blue-800 text-blue-800"
                  : "border-transparent text-gray-600 hover:text-blue-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/quotation" className={outlineButton}>
            Get a repair quotation
          </Link>
          <Link to="/create-order" className={solidButton}>
            Request for repair
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg p-2 text-blue-800 hover:bg-gray-100 lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`border-t border-gray-200 bg-white px-4 pb-4 lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="flex flex-col">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`border-b border-gray-100 py-3 font-medium ${
                location.pathname === link.to
                  ? "text-blue-800"
                  : "text-gray-600 hover:text-blue-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-4 flex flex-col gap-3">
          <Link to="/quotation" onClick={() => setOpen(false)} className={outlineButton}>
            Get a repair quotation
          </Link>
          <Link to="/create-order" onClick={() => setOpen(false)} className={solidButton}>
            Request for repair
          </Link>
        </div>
      </div>
    </header>
  );
}