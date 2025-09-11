import React from "react";
import "./About.css"; 

function About() {
  return (
    <div className="about-page">
     
      <div className="about-header">
        <img
          src="baby palace logo .png" 
          alt="Baby Palace Logo"
          className="about-logo"
         
        />
        <h1 className="about-title">Baby Palace</h1>
        <p className="about-tagline">Your Trusted Baby Products Store</p>
      </div>

      
      <div className="about-content">
        <h2 className="section-title">About Us</h2>
        <p>
          Welcome to <strong>Baby Palace</strong>, your one-stop shop for
          high-quality baby products. From soft clothing and adorable toys to
          essential feeding supplies and safety gear, we provide everything your
          little one needs with love and care.
        </p>
        <p>
          We believe every baby deserves the best, so we carefully select all
          our products to ensure safety, comfort, and style. At Baby Palace,
          shopping for your baby is not just convenient, but a joyful
          experience.
        </p>
      </div>

      
      <div className="about-mission">
        <h2 className="section-title">Our Mission</h2>
        <p>
          Our mission is to support parents by providing safe, affordable, and
          stylish products that make raising a baby easier and more joyful. We
          strive to bring you trusted brands, excellent customer service, and a
          seamless shopping experience.
        </p>
      </div>
    </div>
  );
}

export default About;
