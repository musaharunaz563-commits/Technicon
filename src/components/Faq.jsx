import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const faqs = [
  {
    q: "Where is Technicon located?",
    a: "Technicon Head office is presently located in Ibadan city, with plans to expand to other cities soon. We’re located at No. 35B, st Mattias Junction, Orogun, Ibadan",
  },
  {
    q: "Do you provide services for iPhone and Macbook?",
    a: "Absolutely! We sell, repair, and provide maintenance services for both iPhones and MacBooks. We offer quality service, reliable repairs, and affordable prices. Your satisfaction is our priority. Feel free to reach out!",
  },
  {
    q: "What happens if my device has a software issue?",
    a: "No worries! We provide professional software troubleshooting and repair services for iPhones and MacBooks. Whether it's a software glitch, update issue, or system error, we've got you covered. Your device is in safe hands!",
  },
  {
    q: "How safe is my data?",
    a: "Your data security is our priority! We handle every device with care and respect your privacy. Your personal information stays confidential, and we always aim to protect your data throughout the repair process.",
  },
  {
    q: "What are the cancellation and refund policy?",
    a: "We offer a fair and transparent cancellation and refund policy. Cancellations are accepted before service begins, and refunds are handled based on the nature of the service or purchase. Your satisfaction is our priority!",
  },
  {
    q: "Do you have any insurance policy?",
    a: "Yes! We take the safety of your devices seriously. Every device is handled with care and professionalism, and we take responsibility for any damage caused by our negligence during the repair process. Your peace of mind matters to us!",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faqs" className="bg-gray-100 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="mb-10 text-center text-3xl font-bold text-blue-800">
          Frequently Asked Question
        </h2>

        <ul className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={item.q} className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left text-lg font-semibold text-blue-800 hover:bg-blue-50"
                  >
                    {item.q}
                    {isOpen ? (
                      <FiChevronUp size={20} className="shrink-0" />
                    ) : (
                      <FiChevronDown size={20} className="shrink-0" />
                    )}
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="px-4 pb-4 text-gray-700"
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