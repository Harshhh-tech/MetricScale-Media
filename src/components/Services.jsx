
import { motion } from 'framer-motion';
import { 
  Megaphone, 
  Search, 
  Handshake, 
  Package, 
  Star, 
  BarChart 
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const servicesList = [
    {
      title: "Influencer Campaign Management",
      description: "End-to-end management of your influencer campaigns, from strategy to execution and reporting.",
      icon: <Megaphone size={28} />
    },
    {
      title: "Micro Influencer Outreach",
      description: "We identify and connect with the perfect micro-creators tailored to your specific niche.",
      icon: <Search size={28} />
    },
    {
      title: "Brand Collaborations",
      description: "Facilitating authentic partnerships between your brand and creators to build long-term value.",
      icon: <Handshake size={28} />
    },
    {
      title: "Product Promotion Campaigns",
      description: "Strategic product placements that drive awareness, engagement, and direct sales.",
      icon: <Package size={28} />
    },
    {
      title: "Creator Partnerships",
      description: "Building an exclusive roster of brand ambassadors who genuinely love your products.",
      icon: <Star size={28} />
    },
    {
      title: "Performance-Focused Marketing",
      description: "Data-driven influencer marketing designed to maximize your ROI and track real conversions.",
      icon: <BarChart size={28} />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="services" id="services">
      <div className="services-glow"></div>
      
      <div className="container">
        <motion.div 
          className="services-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our <span className="text-gradient">Premium Services</span></h2>
          <p className="section-subtitle">
            Comprehensive influencer marketing solutions built for scaling modern brands.
          </p>
        </motion.div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {servicesList.map((service, index) => (
            <motion.div 
              key={index} 
              className="glass-panel service-card"
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: "0 15px 30px rgba(0, 240, 255, 0.15)",
                borderColor: "rgba(0, 240, 255, 0.3)"
              }}
            >
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              
              <div className="service-hover-glow"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
