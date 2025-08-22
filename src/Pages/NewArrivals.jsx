import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import SwicthingItemTab from './SwicthingItemTab';

const toINR = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price);

const newWatches = [
  {
    id: 1,
    brand: 'Fossil',
    model: 'Gen 6 Smartwatch',
    image: '/Gen6SmartWatch.png',
    price: 12999,
    oldPrice: 15999,
    rating: 4.5,
    category: 'Smartwatch',
    color: 'white',
    description: 'A premium smartwatch with fitness tracking and AMOLED display.',
  },
  {
    id: 2,
    brand: 'Titan',
    model: 'Edge Ceramic',
    image: '/EdgeCaramic.png',
    price: 8999,
    oldPrice: 9999,
    rating: 4.2,
    category: 'Luxury',
    color: 'black',
    description: 'Elegant ceramic design with ultra-slim body.',
  },
  {
    id: 3,
    brand: 'Casio',
    model: 'G-Shock GA-2100',
    image: '/GShockGA.png',
    price: 7499,
    oldPrice: 8499,
    rating: 4.6,
    category: 'Sports',
    color: 'Red',
    description: 'Shock resistant, water-proof and durable sports watch.',
  },
  {
    id: 4,
    brand: 'Apple',
    model: 'Watch SE (2nd Gen)',
    image: '/WatchSE.png',
    price: 25999,
    oldPrice: 29999,
    rating: 4.8,
    category: 'Smartwatch',
    color: 'Gray',
    description: 'Advanced Apple Watch with modern features at a great price.',
  },
  {
    id: 5,
    brand: 'Seiko',
    model: 'Presage Automatic',
    image: '/PreSageAutomatic.png',
    price: 18999,
    oldPrice: 21999,
    rating: 4.4,
    category: 'Luxury',
    color: 'blue',
    description: 'Automatic luxury watch with timeless elegance.',
  },
  {
    id: 6,
    brand: 'Noise',
    model: 'ColorFit Ultra 2',
    image: '/Noise.png',
    price: 3499,
    oldPrice: 4999,
    rating: 4.1,
    category: 'Smartwatch',
    color: 'silver',
    description: 'Affordable fitness watch with vibrant screen.',
  },
];

const NewArrivals = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="container-fluid pb-5 newArrivalSection">
      {/* Hero Banner */}
      <section
        className="position-relative w-100"
        style={{ height: '150px', overflow: 'hidden' }}
        data-aos="fade-down"
      >
        <img
          src="/NewArrivalHeading.jpg"
          alt="Luxury Watches Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          The Newest Timepieces, Style Meets Innovation
        </div>
      </section>

      <div className="row mt-5 gx-4 gy-5">
        <div data-aos="fade-up">
          <SwicthingItemTab />
        </div>

        {newWatches.map((watch, index) => {
          const related = newWatches.filter(
            (w) => w.category === watch.category && w.model !== watch.model
          );

          return (
            <div
              key={watch.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 position-relative"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="card shadow-sm border-0 h-100" style={{ fontSize: '1rem' }}>
                <span className="badge position-absolute top-0 end-0 text-bg-primary rounded-1 px-2 animate-bounce">
                  New
                </span>

                <img
                  src={watch.image}
                  alt={`${watch.brand} ${watch.model}`}
                  className="card-img-top"
                  style={{ height: '170px', objectFit: 'contain' }}
                />

                <div className="text-center fw-semibold mt-2">{watch.model}</div>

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
                      fontSize: '0.7rem',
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
                    <Link to="/view" state={{ watch, related }} className="w-50">
                      <button className="btn btn-sm btn-outline-dark w-100 py-1">View</button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NewArrivals;
