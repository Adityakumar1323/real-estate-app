import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'; // Your main css file

// Import your page components
import PropertyListingPage from './pages/PropertyListingPage';
import SignupPage from './pages/SignupPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
// Create the router configuration
const router = createBrowserRouter([
  {
    path: "/", // The homepage URL
    element: <HomePage />,
  },
  {
    path: "/properties/buy", // The properties listing page URL
    element: <PropertyListingPage />,
  },
  {
    path: "/signup/Register", // The signup page URL
    element: <SignupPage />,
  },
  {
    path: "/login", // The login page URL
    element: <LoginPage />,
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);