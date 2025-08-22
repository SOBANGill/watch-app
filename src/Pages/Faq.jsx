import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

const faqData = [
  {
    id: 1,
    question: "What is the warranty period for your watches?",
    answer: "Most of our watches come with a 1–2 year manufacturer warranty. Please refer to the product details for specific coverage.",
  },
  {
    id: 2,
    question: "Can I return a watch after purchase?",
    answer: "Yes, returns are accepted within 7 days of delivery if the product is unused and in original packaging. Please visit our return policy page for full details.",
  },
  {
    id: 3,
    question: "Do you offer international shipping?",
    answer: "Currently, we ship only within India. We're working to expand our international delivery options.",
  },
  {
    id: 4,
    question: "How do I know my watch size?",
    answer: "Each product page includes a sizing guide. You can also refer to our Watch Sizing Guide under the Help section.",
  },
  {
    id: 5,
    question: "Are your watches waterproof?",
    answer: "Most of our watches are water-resistant, not waterproof. Always check the specifications for exact water resistance levels.",
  },
];

const Faq = () => {
  const [openItemId, setOpenItemId] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const toggleItem = (id) => {
    setOpenItemId(openItemId === id ? null : id);
  };

  return (
    <div className="faq-page mt-5 pt-5">
      {/* Top Banner */}
      <section
        className="position-relative w-100"
        style={{ height: '150px', overflow: 'hidden' }}
        data-aos="fade-down"
      >
        <img
          src="/FaqBanner2.jpg"
          alt="Luxury Watches Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          Frequently Asked Questions
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-5">
        <div className="row g-5">
          {/* Accordion (Left) */}
          <div className="col-md-6" data-aos="fade-right">
            <h4 className="mb-4 fw-semibold">Watch FAQs</h4>
            <div className="accordion" id="customAccordion">
              {faqData.map((item) => (
                <div className="accordion-item border rounded mb-2" key={item.id}>
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${openItemId === item.id ? '' : 'collapsed'}`}
                      onClick={() => toggleItem(item.id)}
                    >
                      {item.question}
                    </button>
                  </h2>
                  {openItemId === item.id && (
                    <div className="accordion-collapse collapse show">
                      <div className="accordion-body">{item.answer}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form (Right) */}
          <div className="col-md-6" data-aos="fade-left">
            <div className="border p-4 rounded shadow-sm">
              <h4 className="mb-4 fw-semibold">Still have questions?</h4>
              <form>
                <div className="mb-3">
                  <label htmlFor="nameInput" className="form-label">Your Name</label>
                  <input type="text" className="form-control" id="nameInput" placeholder="Enter your name" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email Address</label>
                  <input type="email" className="form-control" id="emailInput" placeholder="name@example.com" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="questionInput" className="form-label">Your Question</label>
                  <textarea className="form-control" id="questionInput" rows="4" placeholder="Type your question here..." required></textarea>
                </div>
                <button type="submit" className="btn btn-dark w-100">Submit Question</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
