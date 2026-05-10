
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const benefits = [
    "Better engagement than large influencers",
    "Higher conversion potential",
    "Niche-focused audience targeting",
    "Affordable campaigns for startups",
    "Authentic audience trust",
    "Personalized campaign execution"
  ];

  const stats = [
    { value: "50+", label: "Micro Influencers" },
    { value: "100K+", label: "Combined Reach" },
    { value: "High", label: "Engagement" },
    { value: "Multi", label: "Niche Network" }
  ];

  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="why-us-layout">
          
          <motion.div 
            className="why-us-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Why Brands Choose <span className="text-gradient">MetricScale</span></h2>
            <p className="section-subtitle" style={{ marginLeft: 0, textAlign: 'left' }}>
              We don't just find influencers; we build performance-driven partnerships that deliver real ROI.
            </p>

            <ul className="benefits-list">
              {benefits.map((benefit, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <CheckCircle2 size={20} className="benefit-icon" />
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="why-us-stats"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="glass-panel stat-card"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="stat-value text-gradient">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="stats-glow-backdrop"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
