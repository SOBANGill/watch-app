import React from 'react';

const HeroSection = () => {
  return (
    <section className="container-fluid py-4">
      <div className="row text-center text-md-start g-4">
        {/* Box 1: Store */}
        <div className="col-12 col-md-3">
          <div className="d-flex align-items-center p-3 shadow-sm bg-white rounded h-100">
            <i className="bi bi-shop-window fs-1 me-3 text-primary"></i>
            <div>
              <h6 className="mb-0 fw-bold">Official Watch Store</h6>
              <small className="text-muted">Exclusive timepieces available</small>
            </div>
          </div>
        </div>

        {/* Box 2: Quality */}
        <div className="col-12 col-md-3">
          <div className="d-flex align-items-center p-3 shadow-sm bg-white rounded h-100">
            <i className="bi bi-patch-check-fill fs-1 me-3 text-success"></i>
            <div>
              <h6 className="mb-0 fw-bold">Quality Guarantee</h6>
              <small className="text-muted">Assured craftsmanship and durability</small>
            </div>
          </div>
        </div>

        {/* Box 3: Offers */}
        <div className="col-12 col-md-3">
          <div className="d-flex align-items-center p-3 shadow-sm bg-white rounded h-100">
            <i className="bi bi-tags-fill fs-1 me-3 text-warning"></i>
            <div>
              <h6 className="mb-0 fw-bold">Daily Offers</h6>
              <small className="text-muted">New discounts every day</small>
            </div>
          </div>
        </div>

        {/* Box 4: Secure Payment */}
        <div className="col-12 col-md-3">
          <div className="d-flex align-items-center p-3 shadow-sm bg-white rounded h-100">
            <i className="bi bi-shield-lock-fill fs-1 me-3 text-danger"></i>
            <div>
              <h6 className="mb-0 fw-bold">100% Secure Payment</h6>
              <small className="text-muted">Protected transactions, always</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
