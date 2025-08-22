import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Profile = () => {
  return (
    <div
      className="min-vh-100 pb-4"
      style={{
        backgroundImage: `url('/SignUpImage.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Hero Banner */}
      <section className="position-relative w-100" style={{ height: '150px' }}>
        <img
          src="/SignUpHeading2.jpg"
          alt="Profile Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', zIndex: 0 }}
        />
        <div
          className="position-relative text-black fw-bold d-flex justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, fontSize: '2.5rem' }}
        >
          My Profile
        </div>
      </section>

      {/* Profile Info */}
      <div className="container mt-4 p-4  rounded shadow-lg" style={{ maxWidth: '800px',
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)', }}>
        <div className="row align-items-center">
          <div className="col-md-4 text-center">
            <img
              src="/ProfileImage2.png"
              alt="User"
              className="img-fluid rounded-squre "
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-8">
            <h4 className="fw-bold">Your Name</h4>
            <p className="text-muted">abc@example.com</p>
            <button className="btn btn-outline-dark btn-sm">Edit Profile</button>
          </div>
        </div>

        <hr className="my-4" />

        {/* Sections */}
        <div className="mb-4">
          <h5 className="fw-semibold mb-3">Personal Information</h5>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> Axepert pvt company near Kohat enclave metro station , New delhi, India</p>
        </div>

        <div className="mb-4">
          <h5 className="fw-semibold mb-3">My Orders</h5>
          <ul className="list-group">
            <li className="list-group-item d-flex justify-content-between align-items-center">
              Omega Seamaster Aqua Terra
              <span className="badge bg-success">Delivered</span>
            </li>
            <li className="list-group-item d-flex justify-content-between align-items-center">
              Casio G-Shock GA-2100
              <span className="badge bg-warning text-dark">Shipped</span>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="fw-semibold mb-3">Wishlist</h5>
          <div className="row g-3">
            <div className="col-md-3">
              <div className="card border">
                <img src="/Rolex.png" className="card-img-top" alt="Watch" />
                <div className="card-body">
                  <h6 className="card-title">Rolex Submariner</h6>
                  <p className="card-text text-muted">Rs. 8,00,000</p>
                  <button className="btn btn-sm btn-outline-dark">View</button>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border">
                <img src="/Tissot.png" className="card-img-top" alt="Watch" />
                <div className="card-body">
                  <h6 className="card-title">Tissot Gentleman</h6>
                  <p className="card-text text-muted">Rs. 45,000</p>
                  <button className="btn btn-sm btn-outline-dark">View</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
