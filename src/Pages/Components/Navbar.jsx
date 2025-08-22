import React, { useState } from 'react';
import { FaSearch, FaUserCircle, FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSearch = () => setShowSearch(prev => !prev);
  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);

  const handleCheckoutClick = () => {
    const offcanvasElement = document.getElementById('wishlistOffcanvas');
    const bsOffcanvas = window.bootstrap?.Offcanvas.getInstance(offcanvasElement);
    if (bsOffcanvas) {
      bsOffcanvas.hide();
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-md bg-white shadow-sm py-2 fixed-top z-3">
        <div className="container-fluid">
          {/* Logo */}
          <NavLink className="navbar-brand d-flex align-items-center" to="/">
            <img src="./logo4.png" alt="Logo" style={{ height: '90px', maxWidth: '100%' }} />
          </NavLink>

          {/* Toggle button for mobile */}
          <button className="navbar-toggler border-0" type="button" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <FaTimes size={25} /> : <FaBars size={30} />}
          </button>

          {/* Collapsible menu */}
          <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav mx-auto text-center gap-3">
              <li className="nav-item"><NavLink to="/" className="nav-link fw-semibold">Home</NavLink></li>
              <li className="nav-item"><NavLink to="/products" className="nav-link fw-semibold">Shop</NavLink></li>
              <li className="nav-item"><NavLink to="/new-arrivals" className="nav-link fw-semibold">New Arrivals</NavLink></li>
              <li className="nav-item"><NavLink to="/best-seller" className="nav-link fw-semibold">Best Sellers</NavLink></li>
              <li className="nav-item"><NavLink to="/aboutUs" className="nav-link fw-semibold">About Us</NavLink></li>
              <li className="nav-item"><NavLink to="/contactUs" className="nav-link fw-semibold">Contact Us</NavLink></li>
              
             
            </ul>

            {/* Right icons */}
            <div className="d-none d-md-flex align-items-center gap-3 position-relative end-0">
              <FaSearch
                title="Search"
                className="fs-5"
                style={{ cursor: 'pointer', zIndex: 1 }}
                onClick={toggleSearch}
              />
              {showSearch && (
                <input
                  type="text"
                  placeholder="Search Your Watch!.."
                  className="form-control position-absolute"
                  style={{ top: '0px', right: '80%', width: '200px', transition: 'all 0.3s ease', zIndex: 0 }}
                />
              )}

              {/* User Dropdown */}
              <div className="dropdown">
                <button
                  className="btn dropdown-toggle d-flex align-items-center justify-content-center"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <FaUserCircle size={20} />
                </button>
                <ul
                  className="dropdown-menu dropdown-menu-end text-center position-absolute"
                  style={{ marginRight: '-50px' }}
                  aria-labelledby="userDropdown"
                >
                  <li><NavLink className="dropdown-item" to="/signup">Sign-up</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/login">Login</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/profile">Profile</NavLink></li>
                </ul>
              </div>

              {/* Cart Button (Offcanvas Trigger) */}
              <button
                className="btn position-relative"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#wishlistOffcanvas"
                aria-controls="wishlistOffcanvas"
              >
                <FaShoppingCart className="fs-5" style={{ marginLeft: "-20px", marginBottom: '5px' }} />
                <span className="badge bg-danger position-absolute top-0 e-100 translate-middle">2</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Offcanvas Wishlist Sidebar */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="wishlistOffcanvas"
        aria-labelledby="wishlistOffcanvasLabel"
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold" id="wishlistOffcanvasLabel">Your Wishlist</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body d-flex flex-column gap-3" style={{ maxHeight: '75vh', overflowY: 'auto' }}>
          {/* Wishlist Item 1 */}
          <div className="d-flex align-items-center justify-content-between border-bottom pb-2">
            <div className="d-flex align-items-center gap-3">
              <img src="/AppleWatch9.png" alt="Apple Watch" width="70" height="70" className="rounded" />
              <div>
                <h6 className="mb-1 fw-semibold">Apple Watch Series 9</h6>
                <p className="text-muted mb-0 small">₹33,200</p>
              </div>
            </div>
            <button className="btn btn-sm"><FaTimes /></button>
          </div>

          {/* Wishlist Item 2 */}
          <div className="d-flex align-items-center justify-content-between border-bottom pb-2">
            <div className="d-flex align-items-center gap-3">
              <img src="/GalaxyWatch6.png" alt="Galaxy Watch" width="70" height="70" className="rounded" />
              <div>
                <h6 className="mb-1 fw-semibold">Samsung Galaxy Watch 6</h6>
                <p className="text-muted mb-0 small">₹29,050</p>
              </div>
            </div>
            <button className="btn btn-sm"><FaTimes /></button>
          </div>

          {/* Total Price & Checkout */}
          <div className="pt-3 border-top checkOutbutton">
            <div className="d-flex justify-content-between align-items-center fw-bold fs-6">
              <span>Total Price:</span>
              <span className="text-success">₹62,250</span>
            </div>
            <Link
              to="/checkout"
              className="btn btn-dark w-100 mt-3 text-white text-decoration-none"
              onClick={handleCheckoutClick}
            >
              Go to Checkout
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
