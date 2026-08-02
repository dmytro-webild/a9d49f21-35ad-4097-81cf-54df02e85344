// Created by add_section_from_catalog (AboutMediaOverlay).

import React from 'react';
import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';

export default function AboutSection(): React.JSX.Element {
  return (
    <div data-webild-section="about" data-section="about" id="about">
      <AboutMediaOverlay
        tag="About Us"
        description="We take the stress out of lawn care. Our subscription model ensures your lawn is always in top condition without you lifting a finger. Our team of professionals uses the best tools and techniques to guarantee reliable, consistent results for residential and commercial clients."
        title="Why Choose Amerigrass?"
        textAnimation="fade-blur"
        imageSrc=""
      />
    </div>
  );
}