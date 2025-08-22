import React, { useState } from 'react';
import SwicthingItemTab from './SwicthingItemTab';
import { Link } from 'react-router-dom';

const kidsData = {
  men: [],
  women: [],
  kids: [
    {
      name: 'Disney Frozen Watch',
      img: '/DisanyFrozen.png',
      price: 700,
      color: 'Pink',
      description: 'Charming Frozen-themed watch with easy-read numbers.',
    },
    {
      name: 'Ben 10 Digital Watch',
      img: '/Ben10Watch.png',
      price: 650,
      color: 'Green',
      description: 'Cool Ben 10 watch with backlight and digital time.',
    },
    {
      name: 'Marvel Spider-Man Watch',
      img: '/SpidermanWatch.png',
      price: 800,
      color: 'Red',
      description: 'Action-packed Spider-Man graphics and sturdy strap.',
    },
    {
      name: 'Barbie Princess Watch',
      img: '/BarbieWatch.png',
      price: 750,
      color: 'Purple',
      description: 'Stylish Barbie princess design with colorful strap.',
    },
    {
      name: 'Shinchain Watch',
      img: '/shinchainWatch.jpg',
      price: 600,
      color: 'Blue',
      description: 'Fun Dora watch with animated dial and digital time.',
    }
  ],
};

const KidsWatch = () => {
  const [category, setCategory] = useState('kids');
  const toINR = (usd) => `₹${(usd * 83).toLocaleString('en-IN')}`;

  return (
    <div className="container-fluid pb-5 bg-white kidsWatch">
      {/* Hero Banner */}
      <section className="position-relative w-100" style={{ height: '150px', overflow: 'hidden' }}>
        <img
          src="/KidsWatch.jpg"
          alt="Kids Watches Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          Explore Kids Watches
        </div>
      </section>

      {/* Layout */}
      <div className="row mt-5 gx-4 gy-5">
        <SwicthingItemTab />

        {/* Sidebar */}
        <aside className="col-12 col-lg-3">
          <div className="p-3 border shadow-sm bg-light sticky-top" style={{ top: '100px', zIndex: 0 }}>
            <h5>Filter Watches</h5>
            <hr />
            <div className="mb-3">
              <label className="form-label">Price Range (₹)</label>
              <input type="range" className="form-range" min="500" max="3000" />
            </div>
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value.toLowerCase())}>
                <option value="kids">Kids</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Strap Color</label>
              <input type="text" className="form-control" placeholder="e.g., Red" />
            </div>
            <div className="mb-3">
              <label className="form-label">Strap Material</label>
              <select className="form-select">
                <option>All</option>
                <option>Silicone</option>
                <option>Rubber</option>
                <option>Plastic</option>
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
            {kidsData[category]?.map((watch, idx) => (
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
                      <button className="btn btn-sm btn-dark w-50 py-1">Add</button>
                      <Link
                        to="/view"
                        state={{
                          watch,
                          related: kidsData[category].filter(w => w.name !== watch.name)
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

export default KidsWatch;
