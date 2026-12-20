import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

// TODO: only the first answer exists in the design. Fill in the rest.
const faqs = [
  {
    q: "Where is Technicon located?",
    a: "Technicon Head office is presently located in Ibadan city, with plans to expand to other cities soon. We’re located at No. 35B, st Mattias Junction, Orogun, Ibadan",
  },
  { q: "Do you provide services for iPhone and Macbook?", a: "Absolutely! We sell, repair, and provide maintenance services for both iPhones and MacBooks. We offer quality service, reliable repairs, and affordable prices. Your satisfaction is our priority. Feel free to reach out! " },
  { q: "What happens if my device has a software issue?", a: "No worries! We provide professional software troubleshooting and repair services for iPhones and MacBooks. Whether it's a software glitch, update issue, or system error, we've got you covered. Your device is in safe hands!" },
  { q: "How safe is my data?", a: "Your data security is our priority! We handle every device with care and respect your privacy. Your personal information stays confidential, and we always aim to protect your data throughout the repair process." },
  { q: "What are the cancellation and refund policy?", a: "We offer a fair and transparent cancellation and refund policy. Cancellations are accepted before service begins, and refunds are handled based on the nature of the service or purchase. Your satisfaction is our priority!" },
  { q: "Do you have any insurance policy?", a: "Yes! We take the safety of your devices seriously. Every device is handled with care and professionalism, and we take responsibility for any damage caused by our negligence during the repair process. Your peace of mind matters to us!" },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faqs" className="bg-secondary py-16 lg:py-20">
      <div className="mx-auto max-w-[992px] px-6">
        <h2 className="mb-10 text-center text-4xl font-bold leading-[1.12] text-primary lg:text-[60px]">
          Frequently Asked Question
        </h2>

        <ul className="flex flex-col gap-3 lg:gap-[30px]">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="flex w-full items-stretch bg-primary text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-3"
                  >
                    <span className="flex-1 px-5 py-5 text-lg font-semibold leading-[1.12] sm:text-2xl lg:px-8 lg:py-[26px]">
                      {item.q}
                    </span>
                    <span className="flex w-14 shrink-0 items-center justify-center bg-primary-3 sm:w-20">
                      {isOpen ? <FiChevronUp size={28} /> : <FiChevronDown size={28} />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="px-2 pb-2 pt-5 text-lg text-black lg:text-2xl"
                  >
                    {item.a}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
