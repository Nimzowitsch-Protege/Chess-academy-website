import './Contact.css';

const Contact = () => {
  return (
    <div className="contact">
      <section className="contact-content">
        <h1>Contact Me</h1>
        <p>Ready to book a lesson or ask a question? Fill out the form below and I’ll get back to you shortly.</p>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;