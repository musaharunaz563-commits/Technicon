import { Link } from "react-router-dom";
import { MdOutlineAssignment, MdOutlineLocalShipping, MdOutlineTaskAlt } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import Testimonials from "../components/Testimonials.jsx";
import Faq from "../components/Faq.jsx";
import handimg from "../assets/hands-gloves-.png";
import technician from "../assets/technician.png";
import png1 from "../assets/pro1 1.png";
import png2 from "../assets/pro2 1.png";
import png3 from "../assets/pro4 1.png";


import hp from "../assets/brands/HP - jpeg.png";
import apple from "../assets/brands/Apple svg.png";
import lenovo from "../assets/brands/g23944.png";
import samsung from "../assets/brands/svg_1.png"
import infinix from "../assets/brands/Infinix Mobility - png.png"
import nokia from "../assets/brands/Nokia svg.png"


import first from "../assets/homeimg/1.png";
import second from "../assets/homeimg/2.png";
import third from "../assets/homeimg/3.png";

const services = [
  { img: png1, imgClass: "h-32 w-52", text: ["Android & IOS mobile", "smartphones & accessories"] },
  { img: png2, imgClass: "h-40 w-44", text: ["All brands of Tablet", "and accessories"] },
  { img: png3, imgClass: "h-40 w-44", text: ["All brands of Laptop", "and accessories"] },
];

const steps = [
  {
    title: "Request",
    Icon: MdOutlineAssignment,
    iconClass: "text-blue-600",
    barClass: "border-blue-600",
    text: "Our unbeatable services a place us as leader in the mobile engineeering space",
  },
  {
    title: "Pick up/drop off",
    Icon: MdOutlineLocalShipping,
    iconClass: "text-amber-500",
    barClass: "border-amber-500",
    text: "We pick up your device at your specific location or opt-in to drop it at our nearest office.",
  },
  {
    title: "Done",
    Icon: MdOutlineTaskAlt,
    iconClass: "text-green-600",
    barClass: "border-green-600",
    text: "Your gadgets get fixed and tested okay. Delivered to your doorstep or pick up.",
  },
];

const advantages = ["Stress free", "Instalment payment", "Tracking system", "Best price", "Reliable service"];

const brands = [
  { name: "HP", src: hp, cls: "h-14" },
  { name: "Apple", src: apple, cls: "h-16" },
  { name: "Lenovo", src: lenovo, cls: "h-10" },
  { name: "Samsung", src: samsung, cls: "h-10" },
  { name: "Infinix", src: infinix, cls: "h-14" },
  { name: "Nokia", src: nokia, cls: "h-12" },
];

const stats = [
  { value: "2K", label: "Gadgets fixed" },
  { value: "1.6K", label: "Customer satisfied" },
  { value: "84", label: "5-star Reviews" },
];

const posts = [
  { title: "Recommended Processor Option: Intel Microprocessor", img: first },
  { title: "Let’s Clear the Confusion Series: SSDs and HDDs", img: second },
  { title: "Let’s Clear the Confusion Series: CD-ROM vs DVD-ROM", img: third },
];

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 = "text-3xl font-bold text-blue-800";
const button = "rounded-lg border px-6 py-3 text-center font-semibold";
const solidButton = `${button} border-blue-800 bg-blue-800 text-white hover:bg-blue-700`;
const outlineButton = `${button} border-blue-800 text-blue-800 hover:bg-blue-50`;
const whiteButton = `${button} border-white bg-white text-blue-800 hover:bg-blue-50`;

function Hero() {
  return (
    <section className={`${container} grid items-center gap-10 py-12 lg:grid-cols-2`}>
      <div>
        <h1 className="text-4xl font-bold text-blue-800 sm:text-5xl">
          Hire professional expert Technician to fix your devices.
        </h1>
        <p className="mt-6 max-w-lg text-xl text-gray-700">
          Technicon brings quality Gadgets repair to your finger tips.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/create-order" className={solidButton}>
            Request for repair
          </Link>
          <Link to="/quotation" className={outlineButton}>
            Get a repair quotation
          </Link>
        </div>
      </div>
      <img
        src={handimg}
        alt="Technician holding a smartphone microchip with tweezers"
        className="h-72 w-full rounded-2xl object-cover sm:h-96"
      />
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className={`${container} py-16 text-center`}>
      <h2 className={h2}>What we do</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-700">
        With our resources and expert technician, we provide special services in
      </p>
      <ul className="mt-10 grid gap-8 md:grid-cols-3">
        {services.map((s) => (
          <li key={s.img} className="overflow-hidden rounded-lg bg-blue-800">
            <div className="flex h-52 items-center justify-center bg-gray-100">
              <img src={s.img} alt="" className={`${s.imgClass} object-contain`} />
            </div>
            <p className="p-6 text-lg text-white">{s.text.join(" ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Steps() {
  return (
    <section className={`${container} py-16 text-center`}>
      <h2 className={h2}>Use Technicon in three steps</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-700">
        Our unbeatable services a place us as leader in the mobile engineeering space
      </p>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map(({ title, Icon, iconClass, barClass, text }) => (
          <li key={title} className={`flex flex-col items-center rounded-lg border-b-8 bg-white p-6 shadow-md ${barClass}`}>
            <Icon className={iconClass} size={80} aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold text-blue-800">{title}</h3>
            <p className="mt-4 text-gray-700">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Advantage() {
  return (
    <section id="about" className={`${container} grid items-center gap-10 py-16 lg:grid-cols-2`}>
      <img
        src={technician}
        alt="Technician repairing a phone motherboard in a lab"
        className="h-64 w-full rounded-lg object-cover sm:h-96"
      />
      <div>
        <h2 className={h2}>The Technicon Advantage</h2>
        <ul className="mt-6 space-y-4">
          {advantages.map((a) => (
            <li key={a} className="flex items-center gap-4 text-lg text-gray-800">
              <FaCheckCircle className="shrink-0 text-blue-600" size={28} aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section className="bg-gray-100 py-12">
      <div className={container}>
        <h2 className={`${h2} text-center`}>We work with all brands of gadget</h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-10">
          {brands.map((b) => (
            <li key={b.name}>
              <img src={b.src} alt={b.name} className={`${b.cls} w-auto object-contain`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className={`${container} py-16`}>
      <dl className="grid gap-8 text-center sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.value} className="flex flex-col">
            <dt className="order-2 mt-2 text-lg font-semibold text-gray-700">{s.label}</dt>
            <dd className="text-5xl font-bold text-blue-800">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function QuotationCta() {
  return (
    <section className={`${container} py-8`}>
      <div className="rounded-2xl bg-blue-800 px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-bold sm:text-4xl">Get a repair quotation</h2>
        <p className="mx-auto mt-4 mb-8 max-w-2xl text-lg">
          Want to have an idea of how much a repair cost? You can get a quotation in few minutes.
        </p>
        <Link to="/quotation" className={`${whiteButton} inline-block`}>
          Get a repair quotation
        </Link>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className={`${container} py-16`}>
      <div className="text-center">
        <h2 className={h2}>Latest Blog posts</h2>
        <p className="mt-4 text-lg text-gray-700">Check out our thoughts about gadgets and gadgets repairs</p>
      </div>
      <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.title}>
            <article className="h-full overflow-hidden rounded-lg bg-white shadow-md">
              <img src={p.img} alt="" className="aspect-square w-full object-cover" />
              <h3 className="p-6 text-xl font-semibold text-gray-900">{p.title}</h3>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <Steps />
      <Advantage />
      <Brands />
      <Stats />
      <Testimonials />
      <Faq />
      <QuotationCta />
      <Blog />
    </>
  );
}