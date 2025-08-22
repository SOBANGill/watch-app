import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex flex-column justify-content-start align-items-center h-full pb-4"
      style={{
        backgroundImage: `url(/SignUpImage.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
      }}
    >
      {/* Hero Banner */}
      <section className="position-relative w-100 top-0" style={{ height: '150px' }}>
        <img
          src="/SignUpHeading2.jpg"
          alt="Signup Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', zIndex: 0 }}
        />
        <div
          className="position-relative text-black fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, fontSize: '2.5rem' }}
        >
          Sign-Up
        </div>
      </section>

      {/* Card with Tabs */}
      <div
        className="card shadow p-4 mt-4"
        style={{
          maxWidth: '500px',
          width: '100%',
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          borderRadius: '1rem',
        }}
      >
        {/* Tab Header */}
        <div className='row border d-flex flex-row text-center p-2 shadow-sm mb-3'>
          <div
            className='col-6 bg-dark text-white fw-semibold py-2 border-end'
            style={{ cursor: 'pointer' }}
          >
            Sign Up
          </div>
          <div
            className='col-6 bg-light text-dark fw-semibold py-2'
            onClick={() => navigate('/login')}
            style={{ cursor: 'pointer' }}
          >
            Login
          </div>
        </div>

        {/* Signup Form */}
        <h3 className="text-center mb-3 text-uppercase fw-bold" style={{ color: '#2c3e50' }}>
          Create Your Account
        </h3>
        <p className="text-center text-muted mb-4">
          Join <strong>WristFuel</strong> to explore timeless style and premium watches.
        </p>

        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input type="text" className="form-control" id="name" required />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" placeholder="********" required />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-dark btn-lg">Sign Up</button>
          </div>

          <p className="text-center mt-3">
            Already have an account?{' '}
            <span
              className="text-decoration-none text-primary"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/login')}
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
