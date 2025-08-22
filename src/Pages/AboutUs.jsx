import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <>
      {/* Main About Section */}
      <div className="container pt-5 aboutSection" >
        <div className="row align-items-center">
          {/* Left Column: Image */}
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="/aboutPic.jpg"
              alt="About Us"
              className="img-fluid "
            />
          </div>

          {/* Right Column: Text */}
          <div className="col-md-6 bg-light py-3 pt-5 px-4">
            <h2 className="fw-bold mb-3">About WristFuel</h2>
            <p className="text-muted">
              At <strong>WristFuel</strong>, we are passionate about timeless elegance and cutting-edge innovation.
              Whether you're a fan of luxury craftsmanship, rugged durability, or smart convenience — we bring the perfect timepiece to your wrist.
            </p>
          <p className="text-muted">
              Our curated collection includes world-class brands like Rolex, Casio, Apple, and Fossil. With a focus on quality, authenticity, and customer satisfaction, WristFuel is your trusted destination for watches that define moments.
            </p>
            <Link to="/products" className="btn btn-dark rounded-pill px-4 mt-3">
              Explore Collection
            </Link>
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="p-5 bg-light  h-100">
              <h3 className="fw-bold mb-3 text-dark">Our Mission</h3>
              <p className="text-muted fs-5">
                To inspire confidence and elevate personal style by offering top-quality, reliable, and beautifully crafted watches to every customer.
                We strive to bridge classic tradition with modern innovation through every timepiece we offer.
              </p>
            </div>
          </div>
          <div className="col-lg-6 text-center">
            <img
              src="/OurMisson.jpg"
              alt="Our Mission"
              className="img-fluid"
              style={{ maxHeight: '350px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

     {/* Why Choose Us Section */}
<div className="container py-5 my-5 bg-light rounded-4 shadow-sm">
  <div className="text-center mb-5">
    <h3 className="fw-bold text-dark">Why Choose WristFuel?</h3>
    <p className="text-muted fs-5">
      We are committed to delivering value, authenticity, and premium service.
    </p>
  </div>
  <div className="row text-center">
    <div className="col-md-4 mb-4">
      <div className="p-4 bg-white rounded-3 shadow-sm h-100 choose-card">
        <h5 className="fw-semibold text-primary">Premium Quality</h5>
        <p className="text-muted">Only 100% authentic, branded watches with verified warranties.</p>
      </div>
    </div>
    <div className="col-md-4 mb-4">
      <div className="p-4 bg-white rounded-3 shadow-sm h-100 choose-card">
        <h5 className="fw-semibold text-success">Affordable Luxury</h5>
        <p className="text-muted">From everyday wear to high-end luxury, we have options for every budget.</p>
      </div>
    </div>
    <div className="col-md-4 mb-4">
      <div className="p-4 bg-white rounded-3 shadow-sm h-100 choose-card">
        <h5 className="fw-semibold text-danger">Customer Satisfaction</h5>
        <p className="text-muted">24/7 support, easy returns, and fast delivery across India.</p>
      </div>
    </div>
  </div>
</div>

      {/* Testimonials Section */}
      <div className="container py-5">
        <h3 className="fw-bold text-center mb-4">What Our Customers Say</h3>
        <div className="row text-center justify-content-center py-5">
          <div className="col-md-3 mb-4 border py-5 px-3 rounded-1 shadow-lg mx-4">
            <img src="/TestMoni1.jpg" alt="Customer 1" className="rounded-circle mb-2" width="100" height="100" />
            <p className="fw-semibold mb-2 text-primary">Amit Sharma</p>
            <blockquote className="blockquote">
              <p className="mb-0">I love my new smartwatch from WristFuel. Fast delivery and amazing quality!</p>
            </blockquote>
          </div>

          <div className="col-md-3 mb-4 border py-5 px-3 rounded-1 shadow-lg mx-4">
            <img src="/TestMoni2.jpg" alt="Customer 2" className="rounded-circle mb-2" width="100" height="100" />
            <p className="fw-semibold mb-2 text-warning">Priya Mehra</p>
            <blockquote className="blockquote">
              <p className="mb-0">The Rolex I bought was 100% authentic. Great service!</p>
            </blockquote>
          </div>

          <div className="col-md-3 mb-4 border py-5 px-3 rounded-1 shadow-lg mx-4">
            <img src="/TestMoni3.jpg" alt="Customer" className="rounded-circle mb-2" width="100" height="100" />
            <p className="fw-semibold mb-2 text-info">Ravi Kapoor</p>
            <blockquote className="blockquote">
              <p className="mb-0">Excellent support team. Helped me pick the perfect watch for my dad.</p>
            </blockquote>
          </div>
        </div>
      </div>
    </>
  );
}
export default AboutUs;
