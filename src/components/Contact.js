import React from 'react';

const Contact = () => {
  return (
    <section id="contact">
      <h2 className="section-title">Contact Us</h2>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea rows="5" placeholder="Tell us about your project..." required></textarea>
        <button className="btn" type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
