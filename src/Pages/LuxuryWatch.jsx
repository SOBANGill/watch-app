import React, { useState } from 'react';
import SwicthingItemTab from './SwicthingItemTab';
import { Link } from 'react-router-dom';

const data = {
  men: [
    { name: 'Men Rolex', img: '/Rolex.png', price: 5000, color: 'Gold', description: 'A timeless luxury watch with unmatched craftsmanship.' },
    { name: 'Men Omega', img: '/Omega.png', price: 3200, color: 'Silver', description: 'Precision and elegance in every tick.' },
    { name: 'Men Tag Heuer', img: '/TagHeuer.png', price: 2800, color: 'Black', description: 'Sporty design with premium materials.' },
    { name: 'Men Cartier', img: '/Cartier.png', price: 4500, color: 'Blue', description: 'Sophisticated style for modern gentlemen.' },
    { name: 'Men Tissot', img: '/Tissot.png', price: 1500, color: 'Brown', description: 'Swiss design for everyday class.' },
    { name: 'Men Seiko', img: '/Seiko.png', price: 1300, color: 'Silver', description: 'Innovative tech meets classic design.' },
    { name: 'Men Fossil', img: '/Fossil.png', price: 800, color: 'Black', description: 'Bold style at an affordable price.' },
    { name: 'Men Casio', img: '/Casio.png', price: 600, color: 'Grey', description: 'Reliable and rugged everyday companion.' },
    { name: 'Men Citizen', img: '/Citizen.png', price: 1100, color: 'Green', description: 'Eco-drive technology in a sleek form.' }
  ],
  women: [/* Add women's watches here */],
  kids: [/* Add kids' watches here */]
};

const LuxuryWatch = () => {
  const [category, setCategory] = useState('men');
  const toINR = (usd) => `₹${(usd * 83).toLocaleString('en-IN')}`;

  return (
    <div className="container-fluid pb-5  bg-white luxuryWatch">
      {/* Hero Banner */}
      <section className="position-relative w-100" style={{ height: '150px', overflow: 'hidden' }}>
        <img
          src="/LuxuryHeading.jpg"
          alt="Luxury Watches Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          Explore Luxury Watches
        </div>
      </section>

      {/* Main Layout */}
      <div className="row mt-5 gx-4 gy-5">
        <SwicthingItemTab />
        {/* Sidebar */}
        <aside className="col-12 col-lg-3">
          <div className="p-3 border shadow-sm bg-light sticky-top" style={{ top: '100px', zIndex: 0 }}>
            <h5>Filter Watches</h5>
            <hr />
            <div className="mb-3">
              <label className="form-label">Price Range (₹)</label>
              <input type="range" className="form-range" min="1000" max="500000" />
            </div>
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value.toLowerCase())}>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Strap Color</label>
              <input type="text" className="form-control" placeholder="e.g., Black" />
            </div>
            <div className="mb-3">
              <label className="form-label">Strap Material</label>
              <select className="form-select">
                <option>All</option>
                <option>Leather</option>
                <option>Metal</option>
                <option>Rubber</option>
                <option>Nylon</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Discount</label>
              <select className="form-select">
                <option>None</option>
                <option>10% or more</option>
                <option>20% or more</option>
                <option>50% or more</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Product Cards */}
        <section className="col-12 col-lg-9">
          <div className="row g-3">
            {data[category]?.map((watch, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-4 col-xl-3">
                <div className="card shadow-sm border-0 h-100">
                  <img
                    src={watch.img}
                    alt={watch.name}
                    className="card-img-top pt-4"
                    style={{ height: '170px', objectFit: 'contain' }}
                  />
                  <div className="text-center fw-semibold mt-2">{watch.name}</div>
                  <div className="card-body py-2 px-3">
                    <p
                      className="text-muted text-center mb-2"
                      style={{
                        height: '3.5em',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        fontSize: '0.75rem',
                      }}
                    >
                      {watch.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-success">{toINR(watch.price)}</span>
                      <div className="d-flex align-items-center">
                        <span
                          className="me-1 rounded-circle border"
                          style={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: watch.color.toLowerCase(),
                          }}
                        ></span>
                        <span className="text-muted">{watch.color}</span>
                      </div>
                    </div>
                    <div className="d-flex gap-1">
                      <button className="btn btn-sm btn-dark w-50 py-1">Add</button><Link
                        to="/view"
                        state={{
                          watch,
                          related: data[category].filter(w => w.name !== watch.name)
                        }}
                        className="w-50"
                      >
                        <button className="btn btn-sm btn-outline-dark w-100 py-1">
                          View
                        </button>
                      </Link>

                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LuxuryWatch;
