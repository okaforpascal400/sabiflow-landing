
import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import Pricing from '../sections/Pricing';
import BlogTeaser from '../sections/BlogTeaser';
import About from '../sections/About';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="pt-16"
    >
      <Hero />
      <Features />
      <Pricing />
      <BlogTeaser />
      <About />
      <Contact />
    </motion.div>
  );
};

export default Home;
