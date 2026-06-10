import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">
        <h1>🎮 Get In Touch</h1>
        <p>
          Have questions about gaming products? We're here to help!
        </p>

        <div className="contact-container">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>📧 Email: support@gamezone.com</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>📍 Location: Mumbai, India</p>
          </div>
<div className="support-cards">
  <div className="support-card">
    <h3>🎮 Discord Community</h3>
    <p>Join thousands of gamers and discuss the latest games.</p>
    <button>Join Now</button>
  </div>

  <div className="support-card">
    <h3>🛠 Tech Support</h3>
    <p>Having issues with your gaming setup? We're here to help.</p>
    <button>Get Help</button>
  </div>

  <div className="support-card">
    <h3>🏆 Tournament Hub</h3>
    <p>Register for gaming tournaments and win exciting prizes.</p>
    <button>Explore</button>
  </div>
</div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;