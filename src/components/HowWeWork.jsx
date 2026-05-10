
import { motion } from 'framer-motion';
import './HowWeWork.css';

const HowWeWork = () => {
  const steps = [
    {
      number: "01",
      title: "Brand Consultation",
      description: "We analyze your brand, target audience, and goals to create a customized influencer strategy."
    },
    {
      number: "02",
      title: "Influencer Selection",
      description: "Our team handpicks the perfect micro-influencers from our network who align with your brand's aesthetic and values."
    },
    {
      number: "03",
      title: "Campaign Execution",
      description: "We handle all outreach, negotiation, content guidelines, and timeline management."
    },
    {
      number: "04",
      title: "Performance Tracking",
      description: "Monitor campaign performance, engagement metrics, and ROI through our detailed reports."
    }
  ];

  return (
    <section className="process" id="process">
      <div className="container">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">How We <span className="text-gradient">Work</span></h2>
          <p className="section-subtitle">
            A streamlined, data-driven process designed to deliver predictable results.
          </p>
        </motion.div>

        <div className="timeline">
          <div className="timeline-line"></div>
          
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-content glass-panel">
                <div className="step-number text-gradient">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
              <div className="timeline-dot"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
