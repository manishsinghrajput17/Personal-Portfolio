"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { modernColors } from "@/data/education";

interface AboutSectionProps {
  // You can pass props here if needed
}

const AboutSection: React.FC<AboutSectionProps> = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const aboutParagraphs = [
   "I hold a Bachelor of Technology (B.Tech) degree in Computer Science and Engineering, where I developed a strong foundation in core computing concepts such as data structures, algorithms, object-oriented programming, database systems, and software engineering principles. My academic journey strengthened my analytical thinking and problem-solving abilities, and prepared me to approach real-world engineering challenges with clarity and structure.",

  "I am a Software Engineer with nearly two years of professional experience working on enterprise-level web applications. My experience spans both frontend and backend development, where I have built responsive user interfaces using modern JavaScript frameworks and developed secure, API-driven backend services. I am comfortable working across the full development lifecycle, from requirement analysis and design to implementation, testing, and deployment support.",

  "I am driven by a strong interest in continuous learning and improving application performance, maintainability, and usability. Beyond technology, I enjoy playing cricket and carrom, and I have a keen interest in philosophy and social exploration. These pursuits help me develop discipline, analytical thinking, and a balanced perspective, which I bring into collaborative problem-solving and teamwork."
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative overflow-hidden"
      style={{ background: modernColors.background }}
    >
      <div className="container mx-auto relative z-10 lg:ml-20 xl:ml-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
            style={{ color: modernColors.text }}
          >
            About{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${modernColors.secondary}, ${modernColors.accent})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Me
            </span>
          </h2>
          <div
            className="w-16 sm:w-20 lg:w-24 h-1 rounded-full mx-auto mb-6 sm:mb-8"
            style={{
              background: `linear-gradient(90deg, ${modernColors.secondary}, ${modernColors.accent})`,
            }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 order-2 lg:order-1"
          >
            {aboutParagraphs.map((text, index) => (
              <motion.p
                key={index}
                className="text-base sm:text-lg leading-relaxed text-justify"
                onViewportEnter={() => setActiveIndex(index)}
                viewport={{ once: false, amount: 0.8 }}
                animate={{
                  color:
                    activeIndex === index
                      ? modernColors.text
                      : modernColors.muted,
                  opacity: activeIndex === index ? 1 : 0.6,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {text}
              </motion.p>
            ))}

            <div
              className="flex items-center space-x-4 pt-4"
              style={{ color: modernColors.text }}
            >
              <MapPin className="w-5 h-5" />
              <span className="text-base sm:text-lg">
                Based in Bangalore, India
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 lg:order-2"
          >
            <Card
              className="border-2 backdrop-blur-sm rounded-lg"
              style={{
                backgroundColor: `${modernColors.surface}80`,
                borderColor: modernColors.secondary,
              }}
            >
              <CardContent className="p-4 sm:p-6">
                <h3
                  className="text-lg sm:text-xl font-semibold mb-4"
                  style={{ color: modernColors.text }}
                >
                  Quick Facts
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span
                      className="text-sm sm:text-base"
                      style={{ color: modernColors.muted }}
                    >
                      Education:
                    </span>
                    <span
                      className="text-sm sm:text-base text-right"
                      style={{ color: modernColors.text }}
                    >
                      Computer Science & Engineering
                    </span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span
                      className="text-sm sm:text-base"
                      style={{ color: modernColors.muted }}
                    >
                      GPA:
                    </span>
                    <span
                      className="text-sm sm:text-base"
                      style={{ color: modernColors.success }}
                    >
                      8.54/10.0
                    </span>
                  </div>
                 
                  <div className="flex justify-between items-start">
                    <span
                      className="text-sm sm:text-base"
                      style={{ color: modernColors.muted }}
                    >
                      Experience:
                    </span>
                    <span
                      className="text-sm sm:text-base text-right"
                      style={{ color: modernColors.text }}
                    >
                      Full-Stack Web Development
                    </span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span
                      className="text-sm sm:text-base"
                      style={{ color: modernColors.muted }}
                    >
                      Location:
                    </span>
                    <span
                      className="text-sm sm:text-base"
                      style={{ color: modernColors.text }}
                    >
                      Bangalore, India
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
