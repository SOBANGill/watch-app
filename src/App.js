import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Navbar from "./Pages/Components/Navbar";
// import HeroSection from "./Pages/HeroSection";

import Home from "./Pages/Home";
import Products from "./Pages/Products.jsx";
import LuxuryWatch from './Pages/LuxuryWatch.jsx';
import SmartWatch from "./Pages/SmartWatch.jsx";
import SportsWatch from "./Pages/SportsWatch.jsx";
import Layout from "./Pages/Components/Layout.jsx";
import NewArrivals from "./Pages/NewArrivals.jsx";
import BestSeller from "./Pages/BestSeller.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import ContectUs from "./Pages/ContactUs.jsx";
import Signup from "./Pages/Signup.jsx";
import Login from "./Pages/Login.jsx";
import Profile from "./Pages/Profile.jsx";
import WatchDetail from "./Pages/WatchDetail.jsx";
import ClassicWatch from "./Pages/ClassicWatch.jsx";
import DigitalWatch from "./Pages/DigitalWatch.jsx";
import KidsWatch from "./Pages/KidsWatch.jsx";
import CheckoutPage from "./Pages/CheckoutPage.jsx";
import TermsAndConditions from "./Pages/TermsAndCondtion.jsx";
import Faq from "./Pages/Faq.jsx";

// Router setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/luxury-watch",
        element: <LuxuryWatch />,
      },
      {
        path: "/smart-watch",
        element: <SmartWatch />,
      },
      {
        path: "/sports-watch",
        element: <SportsWatch />,
      },
      {
        path:'/new-arrivals',
        element:<NewArrivals/>
      },
      {
        path:'/best-seller',
        element:<BestSeller/>,
      },
      {
        path:"/aboutUs",
        element:<AboutUs/>,
      },
      {
        path:'/contactUs',
        element:<ContectUs/>
      },
      {
        path:'/signup',
        element:<Signup/>,
      },{
        path:'/login',
        element:<Login/>,
      },
      {
        path:'/profile',
        element:<Profile/>,
      },{
        path:'/view',
        element:<WatchDetail data-aos="fade-up"/>,
      },
      {
        path:'/classic-watch',
        element:<ClassicWatch/>,
      },
      {
        path:'/digital-watch',
        element:<DigitalWatch/>,
      },
      {
        path:'/kids-watch',
        element:<KidsWatch/>,
      },
      {
        path:'/checkout',
        element:<CheckoutPage/>,
      },
      {
        path:'/faq',
        element:<Faq/>,
      },
      {
        path:'/terms-and-conditions',
        element:<TermsAndConditions/>,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
