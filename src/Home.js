import React from "react";
import "./Home.css";

function Home({ goToUpload, goToFeatures }) {
  return (
    <div className="hero">
      <nav className="navbar">
        <h2 className="logo">Styling AI</h2>
        <div className="nav-links">
          <span onClick={goToUpload}>Home</span>
          <span onClick={goToFeatures}>Features</span>
          <span onClick={goToUpload}>Try It</span>
          <span>About</span>
        </div>
      </nav>

      <div className="hero-content">
        <div className="left">
          <h1>
            Your Personal AI <br />
            Fashion Stylist
          </h1>
          <p>
            Upload your photo and get personalized styling
            recommendations based on your skin tone.
          </p>
          <button onClick={goToUpload}>Get Started</button>
        </div>
        <div className="right-box"></div>
      </div>
    </div>
  );
}

export default Home;
