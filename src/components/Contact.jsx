import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../styles/contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <motion.div
        className="contact-title"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h4>CONTACT</h4>
        <h2>Get In Touch</h2>
      </motion.div>

      <div className="contact-container">

        {/* LEFT SIDE */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h3>Let's Work Together</h3>

          <p>
            I'm always open to discussing internships,
            freelance opportunities, collaborations,
            and exciting software projects.
          </p>

          <div className="info-item">
            <FaEnvelope />
            <span>mshahmirf@gmail.com</span>
          </div>

          <div className="info-item">
            <FaPhone />
            <span>+92 315 9019099</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt />
            <span>Peshawar, KPK, Pakistan</span>
          </div>

          <div className="social-icons">

            <a
              href="https://github.com/mshahmirf-ctrl"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/muhammad-shahmir-farooq-a9172939b"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/mir_awan25/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          className="contact-form"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <form>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button className="primary-btn">
              Send Message
            </button>

          </form>

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;