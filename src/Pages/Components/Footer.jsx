import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import ScrollToTopLink from './ScrollToTopLink'; // Adjust path if needed

const Footer = () => {
  return (
    <footer className="text-white px-5 py-5 mt-0 w-100 h-100" style={{ backgroundColor: '#545454' }}>
      <div className="container w-100 h-100">
        <div className="row gy-4">

          {/* Logo Section */}
          <div className="col-12 col-sm-12 col-md-4 col-lg-2 d-flex align-items-start justify-content-center">
            <img
              src="/FooterLogo.png"
              alt="WatchHub Logo"
              className="img-fluid mb-2"
              style={{ maxWidth: '130px' }}
            />
          </div>

          {/* Company Info */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-2">
            <h5 className="mb-3">Company</h5>
            <ul className="list-unstyled small">
              <li><ScrollToTopLink to="/aboutUs" className="text-white-50 text-decoration-none">About Us</ScrollToTopLink></li>
              <li><ScrollToTopLink to="#" className="text-white-50 text-decoration-none">Careers</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/#" className="text-white-50 text-decoration-none">Press</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/#" className="text-white-50 text-decoration-none">Privacy Policy</ScrollToTopLink></li>
            </ul>
          </div>

          {/* Watch Store */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-2">
            <h5 className="mb-3">Watch Store</h5>
            <ul className="list-unstyled small">
              <li><ScrollToTopLink to="/luxury-watch" className="text-white-50 text-decoration-none">Luxury Watch</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/smart-watch" className="text-white-50 text-decoration-none">Smart Watch</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/sports-watch" className="text-white-50 text-decoration-none">Sports Watch</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/classic-watch" className="text-white-50 text-decoration-none">Classic Watch</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/digital-watch" className="text-white-50 text-decoration-none">Digital Watch</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/kids-watch" className="text-white-50 text-decoration-none">Kids Watch</ScrollToTopLink></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-2">
            <h5 className="mb-3">Support</h5>
            <ul className="list-unstyled small">
              <li><ScrollToTopLink to="/contactUs" className="text-white-50 text-decoration-none">Contact Us</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/faq" className="text-white-50 text-decoration-none">FAQs</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/#" className="text-white-50 text-decoration-none">Shipping & Returns</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/#" className="text-white-50 text-decoration-none">Warranty</ScrollToTopLink></li>
              <li><ScrollToTopLink to="/terms-and-conditions" className="text-white-50 text-decoration-none">Terms & Conditions</ScrollToTopLink></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-4">
            <h5 className="mb-3">Connect With Us</h5>
            <p className="text-white-50 small mb-1">Email: support@WristFuel.com</p>
            <p className="text-white-50 small mb-3">Phone: +91 98765 43210</p>
            <div className="d-flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white-50 fs-5"><FaFacebookF /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white-50 fs-5"><FaInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white-50 fs-5"><FaTwitter /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white-50 fs-5"><FaLinkedinIn /></a>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="text-center text-white-50 mt-4 border-top pt-3 small">
          © {new Date().getFullYear()} WristFuel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
