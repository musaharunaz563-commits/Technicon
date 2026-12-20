
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Button from "./Button.jsx";
import logo from "../assets/Technicon white.png"
const links = [
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Login", to: "/login" },
  { label: "Sign up", to: "/signup" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-nav">
      <div className="mx-auto flex h-[100px] max-w-[1440px] items-center justify-between px-6 lg:px-12">

        <Link to="/">
          <img
            src={logo}
            alt="Technicon"
            className="h-[60px] w-[100px] object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="px-2 text-lg font-bold text-primary hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Button to="/quotation" variant="outlined" className="h-12 !py-0">
            Get a repair quotation
          </Button>

          <Button to="/create-order" className="h-12 !py-0">
            Request for repair
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-primary lg:hidden"
        >
          {open ? <FiX size={30} /> : <FiMenu size={30} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-secondary bg-white px-6 pb-6 lg:hidden">
          <nav className="flex flex-col py-2">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-bold text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <Button to="/quotation" variant="outlined">
              Get a repair quotation
            </Button>

            <Button to="/create-order">
              Request for repair
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
