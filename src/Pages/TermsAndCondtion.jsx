import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const TermsAndConditions = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="terms-page mt-5 pt-5">
      {/* Banner */}
      <section
        className="position-relative w-100"
        style={{ height: '150px', overflow: 'hidden' }}
        data-aos="fade-down"
      >
        <img
          src="/TermsAndCondition-Heading.jpg"
          alt="Luxury Watches Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          Terms and Conditions
        </div>
      </section>

      {/* Content */}
      <div className="container py-5" data-aos="fade-up">
        <div className="bg-white shadow rounded p-4 p-md-5">
          <p className="text-muted mb-1"><strong>Effective Date:</strong> June 16, 2025</p>
          <p>Welcome to <strong>WristFuel</strong>. These Terms and Conditions govern your use of our website and the services related to purchasing watches and accessories from us.</p>
          <p>By accessing or using our website, you agree to be bound by these terms. If you do not agree, please do not use our site.</p>

          <hr className="my-4" />

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">1. Eligibility</h5>
            <p>You must be at least 18 years old to use this website. By using our site, you represent that you meet this requirement.</p>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">2. Products and Descriptions</h5>
            <p>We strive to provide accurate descriptions and images of our watches. However, we do not guarantee that all content is error-free. In case of any errors, we reserve the right to correct them and cancel affected orders.</p>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">3. Orders and Payments</h5>
            <ul>
              <li>All orders are subject to availability and confirmation.</li>
              <li>Prices are listed in INR (Indian Rupees).</li>
              <li>Secure payment gateways are used (e.g., Razorpay, Stripe, UPI).</li>
              <li>Order confirmation will be sent via email.</li>
            </ul>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">4. Shipping and Delivery</h5>
            <ul>
              <li>We ship across India.</li>
              <li>Delivery typically takes 3–7 business days.</li>
              <li>Delays may occur due to logistics or unforeseen issues.</li>
            </ul>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">5. Returns and Refunds</h5>
            <ul>
              <li>Returns accepted within 7 days if the product is unused and in original packaging.</li>
              <li>Refunds processed within 7–10 business days post-inspection.</li>
              <li>Refer to our <a href="/return-policy">Return Policy</a> for more info.</li>
            </ul>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">6. Warranty</h5>
            <p>Most watches come with a 1–2 year manufacturer warranty covering defects. Warranty does not cover wear, tear, or water damage (unless stated water-resistant).</p>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">7. User Conduct</h5>
            <ul>
              <li>Use the site unlawfully or fraudulently.</li>
              <li>Interfere with site security or operations.</li>
              <li>Upload malicious content.</li>
            </ul>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">8. Intellectual Property</h5>
            <p>All content—including logos, images, and descriptions—is owned by WristFuel or partners. Reuse without permission is prohibited.</p>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">9. Limitation of Liability</h5>
            <p>WristFuel is not liable for indirect or consequential damages related to the use of our products or services.</p>
          </div>

          <div className="mb-4" data-aos="fade-up">
            <h5 className="fw-bold">10. Modifications to Terms</h5>
            <p>We may update these Terms at any time. Continued use of the site after changes means you accept the new terms.</p>
          </div>

          <div className="mb-3" data-aos="fade-up">
            <h5 className="fw-bold">11. Contact Us</h5>
            <p>For questions or concerns, contact us at:</p>
            <ul>
              <li><strong>Email:</strong> support@wristfuel.in</li>
              <li><strong>Phone:</strong> +91-9876543210</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
