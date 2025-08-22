import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CheckoutPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handlePayment = (e) => {
    e.preventDefault();
    alert('Payment Successful!');
    navigate('/');
  };

  return (
    <div className="container py-5 checkContainer">
      {/* Top Banner */}
      <section
        className="position-relative w-100"
        style={{ height: '150px', overflow: 'hidden' }}
        data-aos="fade-down"
      >
        <img
          src="/CheckoutHeading.jpg"
          alt="Luxury Watches Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          Secure Checkout, Complete Your Purchase
        </div>
      </section>

      {/* Main Content */}
      <div className="row bg-white" data-aos="fade-up">
        {/* Billing Form */}
        <div className="col-md-7" data-aos="zoom-in-right">
          <form onSubmit={handlePayment} className="bg-light p-4 rounded shadow-sm">
            <h4 className="mb-3">Billing Details</h4>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <input type="text" className="form-control" required />
            </div>
            <div className="mb-3 d-flex gap-2">
              <div className="flex-fill">
                <label className="form-label">City</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="flex-fill">
                <label className="form-label">ZIP Code</label>
                <input type="text" className="form-control" required />
              </div>
            </div>
            <hr />
            <h5>Payment Method</h5>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Card Number" required />
            </div>
            <div className="mb-3 d-flex gap-2">
              <input type="text" className="form-control" placeholder="MM/YY" required />
              <input type="text" className="form-control" placeholder="CVV" required />
            </div>
            <button type="submit" className="btn btn-success w-100 mt-3" data-aos="zoom-in">
              Pay ₹62,250
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="col-md-5" data-aos="zoom-in-left">
          <div className="bg-white p-4 rounded shadow-sm">
            <h4 className="mb-3">Order Summary</h4>

            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-3">
                <img src="/AppleWatch9.png" alt="Apple Watch" width="60" height="60" className="rounded" />
                <span>Apple Watch Series 9</span>
              </div>
              <span>₹33,200</span>
            </div>

            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-3">
                <img src="/GalaxyWatch6.png" alt="Galaxy Watch" width="60" height="60" className="rounded" />
                <span>Samsung Galaxy Watch 6</span>
              </div>
              <span>₹29,050</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold">
              <span>Total</span>
              <span className="text-success">₹62,250</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
