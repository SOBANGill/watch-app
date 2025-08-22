import React from 'react';

const ContactUs = () => {
  return (
    <div className="container-fluid  pt-5\ px-3 px-md-5 ContactSection">
      <div className="row g-4 align-items-stretch flex-column-reverse flex-md-row">
        {/* Right Side: Contact Form */}
        <div className="col-12 col-md-4 bg-light py-5 px-4 px-md-5 ">
          <h4 className="mb-4 text-center text-md-start">Contact Us</h4>
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Your Name</label>
              <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Your Email</label>
              <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="4" placeholder="Write your message" required></textarea>
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-dark rounded-pill px-4">Send Message</button>
            </div>
          </form>
        </div>

        {/* Left Side: Image with overlay text */}
        <div className="col-12 col-md-8 position-relative p-0 overflow-hidden">
          <img
            src="/ContactUs.jpg"
            alt="Contact Us"
            className="img-fluid w-100"
            style={{ height: '100%', objectFit: 'cover', minHeight: '300px' }}
          />
          <div className="position-absolute top-50 start-50 translate-middle text-center text-white px-3">
            <h2 className="fw-bolder fs-3 fs-md-1">We'd Love to Hear From You</h2>
            <p className="fs-6 fs-md-5">Have questions or need help? Reach out and we’ll respond as soon as we can.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
