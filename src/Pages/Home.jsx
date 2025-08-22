import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import HeroSection from './HeroSection';
import Products from './Products';
import LuxuryWatch from './LuxuryWatch';
import SmartWatch from './SmartWatch';
import SportsWatch from './SportsWatch';
import NewArrivals from './NewArrivals';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import BestSeller from './BestSeller';
import Faq from './Faq';
import TermsAndConditions from './TermsAndCondtion';

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className='HomeContainer'>
      {/* 🎥 Cinematic Watch Video Section */}
      <div className="videoContainer text-center mb-5  position-relative">
  <video
    src="/Home2.mp4"
    autoPlay
    loop
    muted
    playsInline
    className="w-100  shadow-sm"
    style={{ maxHeight: '500px', objectFit: 'cover', filter:'brightness(0.7)' }}
  />

  <p  data-aos="fade-up"
    className="videoContent justify-content-center align-content-center position-absolute text-light fw-bold animate-content "
    style={{
      top: '40%',
      left: '20%',
      zIndex: 10,
      fontSize:'50px',
      textShadow: '2px 2px 8px rgba(59, 50, 50, 0.7)',
    }}
  >
    Timeless Elegance, Bold Precision
    <br />
   
  </p>
   {/* <button>Expolore Watches</button> */}
</div>


      {/* Carousel */}
      {/* <div
        id="homeCarousel"
        className="carousel slide home-carousel"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      > */}
        {/* <div className="carousel-inner" style={{ backgroundRepeat: 'no-repeat' }}> */}
          {/* {[...].map(...) carousel slides here */}
        {/* </div> */}

        {/* Carousel Controls */}
        {/* <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button> */}
      {/* </div> */}

      {/* Sections */}
      <div className="container-fluid px-2 px-md-4 py-3">
        <div data-aos="fade-up">
          <HeroSection />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <Products />
        </div>

        <div data-aos="fade-up" data-aos-delay="300" className="bg-white border rounded-4 shadow-sm p-3 my-4">
          <BestSeller />
        </div>

        <div data-aos="fade-up" data-aos-delay="300" className="bg-white border rounded-4 shadow-sm p-3 my-4">
          <AboutUs />
        </div>

        <div data-aos="fade-up" className="bg-white border rounded-4 shadow-sm p-3 my-4">
          <ContactUs />
        </div>
        {/* <div data-aos="fade-up" className="bg-white border rounded-4 shadow-sm p-3 my-4">
          <Faq />
        </div>
        <div data-aos="fade-up" className="bg-white border rounded-4 shadow-sm p-3 my-4">
          <TermsAndConditions />
        </div> */}
        
   
      </div>
    </div>
  );
};

export default Home;
