
import { motion } from 'framer-motion';
import { AtSign, Mail } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-glow"></div>
      
      <div className="container contact-container">
        <motion.div 
          className="contact-content text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Ready to <span className="text-gradient">Scale?</span></h2>
          <p className="section-subtitle">
            Get in touch with us to start your next high-converting influencer campaign.
          </p>

          <div className="contact-links">
            <motion.a 
              href="mailto:harshmetricscalemedia@gmail.com" 
              className="glass-panel contact-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="contact-icon-wrapper mail-icon">
                <Mail size={32} />
              </div>
              <div className="contact-details">
                <h3>Email Us</h3>
                <p>harshmetricscalemedia@gmail.com</p>
              </div>
            </motion.a>

            <motion.a 
              href="https://instagram.com/metricscalemedia" 
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel contact-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="contact-icon-wrapper ig-icon">
                <AtSign size={32} />
              </div>
              <div className="contact-details">
                <h3>Instagram</h3>
                <p>@metricscalemedia</p>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
