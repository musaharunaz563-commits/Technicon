import { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/Technicon blue.png";

const company = [
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
];
const services = ["Tablet repairs", "Laptop repairs", "Device protection (insurance)"];
const socials = [
  { Icon: FaFacebookF, label: "Facebook", href: "#" },
  { Icon: FaInstagram, label: "Instagram", href: "#" },
  { Icon: FaTwitter, label: "Twitter", href: "#" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

const heading = "text-lg font-semibold";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // TODO: send `email` to your newsletter endpoint
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-blue-800 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <img src={logo} alt="Technicon" className="h-20 w-36 object-contain" />
          <p className="mt-4 font-semibold">Follow us</p>
          <div className="mt-3 flex gap-4">
            {socials.map(({ Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className="hover:text-blue-200">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className={heading}>Company</h3>
          <ul className="mt-4 space-y-2">
            {company.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>Services</h3>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <span className="mt-3 inline-block rounded bg-white px-2 py-1 text-xs font-medium text-blue-800">
            Cooming soon
          </span>
        </div>

        <div>
          <h3 className={heading}>Contact</h3>
          <address className="mt-4 space-y-2 not-italic">
            <p>Address: No 35B, st Mattias Junction, Orogun, Ibadan</p>
            <p>Phone: 08099922554</p>
          </address>
          <form onSubmit={onSubmit} className="mt-4 flex gap-2">
            <label htmlFor="subscribe-email" className="sr-only">
              Email address
            </label>
            <input
              id="subscribe-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="min-w-0 flex-1 rounded-lg bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="rounded-lg border border-white px-4 py-2 text-sm font-semibold hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p role="status" className="mt-2 text-sm">
              Thanks for subscribing.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-blue-700 py-6 text-center text-sm">
        © Copyright 2026 Technicon all right reserved
      </div>
    </footer>
  );
}