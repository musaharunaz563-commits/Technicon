import { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa";
import Button from "./Button.jsx";

const reviews = [
  {
    name: "Idris Ajibade",
    role: "Students",
    text: "Technicon makes life esier, Picking up my gadgets for repairs and fixing it the shortest time possible.",
    img: "src/assets/Ellipse 44.png",
  },
  {
    name: "Fadugbagbe Boluwatife",
    role: "Product manager",
    text: "I recently got my laptop fixed with Techbnicon and it was super fast and effiecient. I didnt Have to leave the comfort of my home.",
    img: "src/assets/Ellipse 45.png",
  },
];

function ReviewCard({ review, className = "" }) {
  return (
    <article className={`flex items-center gap-5 rounded-[10px] bg-secondary p-6 lg:min-h-[250px] ${className}`}>
      <img
        src={review.img}
        alt={review.name}
        className="size-24 shrink-0 rounded-full object-cover sm:size-[140px] xl:size-[180px]"
      />
      <div>
        <h3 className="text-xl font-medium text-black">{review.name}</h3>
        <p className="mt-1 text-xs text-ink-2">{review.role}</p>
        <div className="mt-2 flex gap-1 text-accent-2" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} size={14} aria-hidden="true" />
          ))}
        </div>
        <p className="mt-3 text-base leading-[1.35] text-ink-2">{review.text}</p>
      </div>
    </article>
  );
}

const arrowBtn =
  "flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-primary transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:size-[70px]";

export default function Testimonials() {
  const [start, setStart] = useState(0);
  const shift = (dir) => setStart((s) => (s + dir + reviews.length) % reviews.length);
  const visible = [0, 1].map((i) => reviews[(start + i) % reviews.length]);

  return (
    <section className="bg-primary py-16 text-secondary lg:py-20">
      <div className="mx-auto max-w-[1344px] px-6 lg:px-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold leading-[1.12] lg:text-[60px]">What our users are saying</h2>
          <p className="mt-3 text-xl leading-[1.12] lg:text-[34px]">
            These are recently verified customer stories &amp; feedback
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button to="/reviews" variant="white" className="!py-3">
              See more reviews
            </Button>
            <Button to="/reviews/new" variant="outlineWhite" className="!py-3">
              Post a reviews
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 lg:flex-nowrap lg:gap-6">
          <button type="button" aria-label="Previous review" onClick={() => shift(-1)} className={`${arrowBtn} order-2 lg:order-1`}>
            <FaArrowLeft size={22} />
          </button>
          <div className="order-1 grid w-full gap-6 lg:order-2 lg:flex-1 lg:grid-cols-2" aria-live="polite">
            <ReviewCard key={visible[0].name} review={visible[0]} />
            <ReviewCard key={visible[1].name} review={visible[1]} className="hidden lg:flex" />
          </div>
          <button type="button" aria-label="Next review" onClick={() => shift(1)} className={`${arrowBtn} order-3`}>
            <FaArrowRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
