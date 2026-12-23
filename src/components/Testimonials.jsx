import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa";
import bro from "../assets/Ellipse 44.png"
import sis from "../assets/Ellipse 45.png"
const reviews = [
  {
    name: "Idris Ajibade",
    role: "Students",
    text: "Technicon makes life esier, Picking up my gadgets for repairs and fixing it the shortest time possible.",
    img: bro,
  },
  {
    name: "Fadugbagbe Boluwatife",
    role: "Product manager",
    text: "I recently got my laptop fixed with Techbnicon and it was super fast and effiecient. I didnt Have to leave the comfort of my home.",
    img: sis,
  },
];

const button = "rounded-lg border border-white px-6 py-3 font-semibold";
const arrowButton =
  "flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-blue-800 hover:bg-blue-50";

function ReviewCard({ review, className = "" }) {
  return (
    <article className={`flex items-center gap-4 rounded-lg bg-white p-6 ${className}`}>
      <img
        src={review.img}
        alt={review.name}
        className="size-20 shrink-0 rounded-full object-cover sm:size-28"
      />
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{review.name}</h3>
        <p className="text-sm text-gray-500">{review.role}</p>
        <div className="mt-2 flex gap-1 text-amber-500" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} size={14} aria-hidden="true" />
          ))}
        </div>
        <p className="mt-3 text-gray-600">{review.text}</p>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [start, setStart] = useState(0);
  const shift = (dir) => setStart((s) => (s + dir + reviews.length) % reviews.length);
  const visible = [0, 1].map((i) => reviews[(start + i) % reviews.length]);

  return (
    <section className="bg-blue-800 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold">What our users are saying</h2>
          <p className="mt-4 text-lg">These are recently verified customer stories &amp; feedback</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link to="/reviews" className={`${button} bg-white text-blue-800 hover:bg-blue-50`}>
              See more reviews
            </Link>
            <Link to="/reviews/new" className={`${button} hover:bg-blue-700`}>
              Post a reviews
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:flex-nowrap">
          <button type="button" aria-label="Previous review" onClick={() => shift(-1)} className={`${arrowButton} order-2 lg:order-1`}>
            <FaArrowLeft size={18} />
          </button>
          <div className="order-1 grid w-full gap-6 lg:order-2 lg:flex-1 lg:grid-cols-2" aria-live="polite">
            <ReviewCard key={visible[0].name} review={visible[0]} />
            <ReviewCard key={visible[1].name} review={visible[1]} className="hidden lg:flex" />
          </div>
          <button type="button" aria-label="Next review" onClick={() => shift(1)} className={`${arrowButton} order-3`}>
            <FaArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}