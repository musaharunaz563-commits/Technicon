import { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/Technicon blue.png"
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
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div>
          <img src={logo} alt="Technicon" className="h-[94px] w-[157px] object-contain" />
          <p className="mt-6 text-xl font-medium">Follow us</p>
          <div className="mt-3 flex gap-4">
            {socials.map(({ Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className="hover:opacity-80">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold">Company</h3>
          <ul className="mt-3">
            {company.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="block py-1 text-xl tracking-[0.15px] hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-bold tracking-[0.15px]">Services</h3>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s} className="py-1 text-xl tracking-[0.15px]">
                {s}
              </li>
            ))}
          </ul>
          <span className="mt-1 inline-block rounded-[2px] bg-white px-2.5 py-1 text-xs tracking-[0.15px] text-accent-4">
            Cooming soon
          </span>
        </div>

        <div>
          <h3 className="text-2xl font-bold tracking-[0.15px]">Contact</h3>
          <address className="mt-3 not-italic">
            <p className="py-1">Address: No 35B, st Mattias Junction, Orogun, Ibadan</p>
            <p className="py-1">Phone: 08099922554</p>
          </address>
          <form onSubmit={onSubmit} className="mt-4 flex h-[42px] items-center rounded-[5px] bg-white p-1">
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
              className="min-w-0 flex-1 bg-transparent px-3 text-xs text-ink placeholder:text-ink-3 focus:outline-none"
            />
            <button
              type="submit"
              className="h-[34px] rounded-[4px] bg-primary px-5 text-sm font-bold text-white hover:bg-primary-2"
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

      <div className="border-t border-white/60 py-6 text-center text-xl font-medium">
        © Copyright 2020 Technicon all right reserved
      </div>
    </footer>
  );
}
