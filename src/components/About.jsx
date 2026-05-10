
import { motion } from 'framer-motion';
import { Target, Users, TrendingUp } from 'lucide-react';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="about" id="about">
      <div className="container about-container">
        <motion.div 
          className="about-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">The <span className="text-gradient">MetricScale</span> Advantage</h2>
          <p className="section-subtitle">
            We bridge the gap between ambitious startups and high-converting creators.
          </p>
        </motion.div>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="glass-panel about-card" variants={itemVariants}>
            <div className="about-icon-wrapper">
              <Users size={32} className="about-icon text-neon-blue" />
            </div>
            <h3>Authentic Trust</h3>
            <p>
              Micro-influencers have built tight-knit, highly engaged communities. When they recommend your product, it feels like advice from a friend, not a paid advertisement.
            </p>
          </motion.div>

          <motion.div className="glass-panel about-card" variants={itemVariants}>
            <div className="about-icon-wrapper">
              <Target size={32} className="about-icon text-neon-purple" />
            </div>
            <h3>Niche Targeting</h3>
            <p>
              We specifically pair your brand with creators in fitness, skincare, and fashion whose audience precisely matches your ideal customer profile.
            </p>
          </motion.div>

          <motion.div className="glass-panel about-card" variants={itemVariants}>
            <div className="about-icon-wrapper">
              <TrendingUp size={32} className="about-icon text-neon-blue" />
            </div>
            <h3>Scalable Growth</h3>
            <p>
              By utilizing a network of affordable micro-creators, startups can achieve a higher ROI and better conversion rates compared to traditional mega-influencer campaigns.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
