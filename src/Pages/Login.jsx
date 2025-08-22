import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'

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
          alt="Auth Banner"
          className="w-100 h-100 position-absolute"
          style={{ objectFit: 'cover', zIndex: 0 }}
        />
        <div
          className="position-relative text-black fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, fontSize: '2.5rem' }}
        >
          {activeTab === 'login' ? 'Login' : 'Sign Up'}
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
        {/* Tabs */}
        <div className='row border d-flex flex-row text-center p-2 shadow-sm mb-3'>
          <div
            className={`col-6 border-end fw-semibold py-2 ${activeTab === 'signup' ? 'bg-dark text-white' : 'bg-light text-dark'}`}
            onClick={() => setActiveTab('signup')}
            style={{ cursor: 'pointer' }}
          >
            Sign Up
          </div>
          <div
            className={`col-6 fw-semibold py-2 ${activeTab === 'login' ? 'bg-dark text-white' : 'bg-light text-dark'}`}
            onClick={() => setActiveTab('login')}
            style={{ cursor: 'pointer' }}
          >
            Login
          </div>
        </div>

        {/* Forms */}
        {activeTab === 'login' ? (
          <>
            <h3 className="text-center mb-3 text-uppercase fw-bold" style={{ color: '#2c3e50' }}>
              Welcome Back
            </h3>
            <p className="text-center text-muted mb-4">
              Log in to <strong>WristFuel</strong> and continue your journey with elegance.
            </p>
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" className="form-control" id="password" placeholder="********" required />
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-dark btn-lg">Login</button>
              </div>
            </form>
          </>
        ) : (
          <>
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
                <label htmlFor="emailSignup" className="form-label">Email address</label>
                <input type="email" className="form-control" id="emailSignup" placeholder="you@example.com" required />
              </div>
              <div className="mb-3">
                <label htmlFor="passwordSignup" className="form-label">Password</label>
                <input type="password" className="form-control" id="passwordSignup" placeholder="********" required />
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-dark btn-lg">Sign Up</button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
