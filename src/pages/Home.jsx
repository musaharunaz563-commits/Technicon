import { MdOutlineAssignment, MdOutlineLocalShipping, MdOutlineTaskAlt } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import Button from "../components/Button.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Faq from "../components/Faq.jsx";
import handimg from "../assets/hands-gloves-.png"
import technician from "../assets/technician.png"

const services = [
  { img: "src/assets/pro1 1.png", imgClass: "h-[125px] w-[205px]", text: ["Android & IOS mobile", "smartphones & accessories"] },
  { img: "src/assets/PRO2 1.png", imgClass: "h-[170px] w-[180px]", text: ["All brands of Tablet", "and accessories"] },
  { img: "src/assets/PRO4 1.png", imgClass: "h-[174px] w-[183px]", text: ["All brands of Laptop", "and accessories"] },
];

const steps = [
  {
    title: "Request",
    Icon: MdOutlineAssignment,
    iconClass: "text-accent-1",
    barClass: "border-accent-1",
    text: "Our unbeatable services a place us as leader in the mobile engineeering space",
  },
  {
    title: "Pick up/drop off",
    Icon: MdOutlineLocalShipping,
    iconClass: "text-accent-2",
    barClass: "border-accent-2",
    text: "We pick up your device at your specific location or opt-in to drop it at our nearest office.",
  },
  {
    title: "Done",
    Icon: MdOutlineTaskAlt,
    iconClass: "text-accent-3",
    barClass: "border-accent-3",
    text: "Your gadgets get fixed and tested okay. Delivered to your doorstep or pick up.",
  },
];

const advantages = ["Stress free", "Instalment payment", "Tracking system", "Best price", "Reliable service"];

const brands = [
  { name: "HP", src: "src/assets/brands/HP - jpeg.png", cls: "h-[60px]" },
  { name: "Apple", src: "src/assets/brands/Apple svg.png", cls: "h-[70px]" },
  { name: "Lenovo", src: "src/assets/brands/g23944.png", cls: "h-[40px]" },
  { name: "Samsung", src: "src/assets/brands/svg_1.png", cls: "h-[40px]" },
  { name: "Infinix", src: "src/assets/brands/Infinix Mobility - png.png", cls: "h-[60px]" },
  { name: "Nokia", src: "src/assets/brands/Nokia svg.png", cls: "h-[50px]" },
];

const stats = [
  { value: "2K", label: ["Gadgets", "fixed"] },
  { value: "1.6K", label: ["Customer", "satisfied"] },
  { value: "84", label: ["5-star", "Reviews"] },
];

const posts = [
  { title: "Recommended Processor Option: Intel Microprocessor", img: "src/assets/homeimg/1.png" },
  { title: "Let’s Clear the Confusion Series: SSDs and HDDs", img: "src/assets/homeimg/2.png" },
  { title: "Let’s Clear the Confusion Series: CD-ROM vs DVD-ROM", img: "src/assets/homeimg/3.png" },
];

const h2 = "text-3xl font-bold leading-[1.12] text-primary lg:text-[34px]";
const container = "mx-auto max-w-[1344px] px-6 lg:px-12";

function Hero() {
  return (
    <section className={`${container} grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-16`}>
      <div>
        <h1 className="text-4xl font-bold leading-[1.12] text-primary sm:text-5xl lg:text-[60px]">
          Hire professional expert Technician to fix your devices.
        </h1>
        <p className="mt-6 max-w-[565px] text-xl leading-[1.12] text-ink lg:mt-10 lg:text-[34px]">
          Technicon brings quality Gadgets repair to your finger tips.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 lg:mt-12">
          <Button to="/create-order" className="h-14 text-xl">
            Request for repair
          </Button>
          <Button to="/quotation" variant="outlined" className="h-14 text-xl">
            Get a repair quotation
          </Button>
        </div>
      </div>
      <img
        src={handimg}
        alt="Technician holding a smartphone microchip with tweezers"
        className="h-[300px] w-full rounded-[30px] object-cover sm:h-[400px] lg:h-[530px]"
      />
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="bg-white pb-16 pt-0 lg:pb-20">
      <div className={`${container} flex flex-col items-center`}>
        <h2 className={`${h2} w-full max-w-[590px] rounded-[10px] bg-white py-6 text-center shadow-[0_5px_30px_rgba(0,0,0,0.05)]`}>
          What we do
        </h2>
        <p className="mt-8 max-w-[640px] text-center text-xl leading-[1.12] text-ink lg:text-2xl">
          With our resources and expert technician, we provide special services in
        </p>

        <ul className="mt-14 grid w-full gap-x-8 gap-y-10 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.img} className="flex flex-col">
              <div className="relative z-10 mx-auto -mb-[108px] flex h-[216px] w-[80%] items-center justify-center rounded-[10px] bg-surface">
                <img src={s.img} alt="" className={`${s.imgClass} object-contain`} />
              </div>
              <p className="flex min-h-[236px] flex-col items-center rounded-b-[10px] bg-primary-2 px-4 pt-36 text-center text-xl leading-[1.12] text-white lg:text-2xl">
                {s.text.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={`${container} py-16 text-center lg:py-20`}>
      <h2 className={h2}>Use Technicon in three steps</h2>
      <p className="mx-auto mt-4 max-w-[700px] text-xl leading-[1.12] text-ink lg:text-2xl">
        Our unbeatable services a place us as leader in the mobile engineeering space
      </p>
      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {steps.map(({ title, Icon, iconClass, barClass, text }) => (
          <li
            key={title}
            className={`flex min-h-[319px] flex-col items-center border-b-[10px] bg-white px-6 pt-7 shadow-card ${barClass}`}
          >
            <Icon className={iconClass} size={100} aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold leading-[1.12] text-primary">{title}</h3>
            <p className="mt-6 max-w-[360px] pb-8 text-xl text-black">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Advantage() {
  return (
    <section id="about" className={`${container} grid items-start gap-10 bg-white py-10 lg:grid-cols-[1.4fr_1fr] lg:bg-transparent lg:py-0`}>
      <img
        src={technician}
        alt="Technician repairing a phone motherboard in a lab"
        className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[440px]"
      />
      <div>
        <h2 className={`${h2} max-w-[270px]`}>The Technicon Advantage</h2>
        <ul className="mt-6 flex flex-col gap-5">
          {advantages.map((a) => (
            <li key={a} className="flex items-center gap-5 text-xl text-black lg:text-2xl">
              <FaCheckCircle className="shrink-0 text-accent-1" size={40} aria-hidden="true" />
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
    <section className="mt-16 bg-secondary py-12">
      <div className={container}>
        <h2 className={`${h2} text-center`}>We work with all brands of gadget</h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 lg:justify-between">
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
    <section className="px-6 py-14 lg:px-12">
      <dl className="mx-auto grid max-w-[1114px] gap-6 rounded-[20px] bg-white px-8 py-8 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.value} className="flex items-center justify-center gap-4">
            <dt className="text-6xl text-primary lg:text-[96px] lg:leading-none">{s.value}</dt>
            <dd className="text-2xl font-semibold leading-[1.12] text-black">
              {s.label.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function QuotationCta() {
  return (
    <section className={`${container} py-8`}>
      <div className="rounded-[20px] bg-primary px-6 py-12 text-center text-secondary lg:min-h-[360px] lg:py-[50px]">
        <h2 className="text-4xl font-bold leading-[1.12] lg:text-[60px]">Get a repair quotation</h2>
        <p className="mx-auto mt-4 max-w-[816px] text-xl leading-[1.12] lg:text-[34px]">
          Want to have an idea of how much a repair cost? You can get a quotation in few minutes.
        </p>
        <Button to="/quotation" variant="white" className="mt-8">
          Get a repair quotation
        </Button>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className={`${container} py-16 lg:py-20`}>
      <div className="text-center">
        <h2 className="text-4xl font-bold leading-[1.12] text-primary lg:text-[60px]">Latest Blog posts</h2>
        <p className="mx-auto mt-3 max-w-[988px] text-xl leading-[1.12] text-primary lg:text-[34px]">
          Check out our thoughts about gadgets and gadgets repairs
        </p>
      </div>
      <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.title}>
            <article className="h-full overflow-hidden rounded-[20px] bg-white shadow-soft">
              <img src={p.img} alt="" className="aspect-square w-full object-cover" />
              <h3 className="p-6 text-2xl leading-[1.12] text-black lg:text-[34px]">{p.title}</h3>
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
