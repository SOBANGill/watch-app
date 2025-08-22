// ScrollToTopLink.js
import React from 'react';
import { Link } from 'react-router-dom';

const ScrollToTopLink = ({ to, children, className }) => {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Link to={to} className="ScrollTop" onClick={handleClick}>
      {children}
    </Link>
  );
};

export default ScrollToTopLink;
