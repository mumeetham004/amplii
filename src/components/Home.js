import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <section id="home" className="hero">
        <img src="https://source.unsplash.com/800x400/?technology,design" alt="Hero Image" />
        <h2>Creativity. Amplified.</h2>
        <p>Where human imagination meets AI brilliance. Posters, Reels, Branding & more – designed with heart, powered by intelligence.</p>
        <Link to="/contact" className="btn">Let's Work Together</Link>
      </section>

      <section id="services">
        <h2 className="section-title">Our Services</h2>
        <div className="services">
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png" alt="Poster Design" />
            <h3>Poster Design</h3>
            <p>Eye-catching posters enhanced by AI and polished with human creativity.</p>
          </div>
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/727/727245.png" alt="Video Editing" />
            <h3>Reels & Videos</h3>
            <p>Engaging short-form content tailored for modern platforms using CapCut & AI.</p>
          </div>
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/942/942748.png" alt="Branding Kit" />
            <h3>Branding Kit</h3>
            <p>Logos, colors, moodboards — everything you need to visually define your identity.</p>
          </div>
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/3050/3050525.png" alt="Website Design" />
            <h3>Website Design</h3>
            <p>Simple, clean, modern static websites built on tools like Canva, Notion, or Carrd.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
