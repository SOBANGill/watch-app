import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const SwitchingItemTab = () => {
  const tabs = [
    { label: 'Luxury', path: '/Luxury-watch' },
    { label: 'Smart', path: '/Smart-watch' },
    { label: 'Sports', path: '/Sports-watch' },
    {label: 'Classic',path:'/classic-watch'},
    {label:'Digital',path:'/digital-watch'},
    {label:'Kids',path:'/kids-watch'},
    { label: 'New', path: '/new-arrivals' }
  ];

  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="container py-4">
      <div className="row justify-content-center gap-2">
        {tabs.map((tab, index) => {
          const isActive = currentPath === tab.path;

          return (
            <div
              key={index}
              className={` col-12 col-sm-2 col-md-1 text-center p-2 rounded border shadow ${
                isActive ? 'bg-info text-white' : 'bg-white'
              }`}
              style={{
                transition: '0.3s',
                cursor: 'pointer'
              }}
            >
              <Link
                to={tab.path}
                className={` data-aos="fade-up" text-decoration-none fw-semibold d-block py-2 ${
                  isActive ? 'text-white' : 'text-dark'
                }`}
                style={{ fontSize: '1rem' }}
              >
                {tab.label}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SwitchingItemTab;
