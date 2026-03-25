'use client';

import { motion } from "framer-motion";
import Particles from "react-tsparticles";

export default function Page(): JSX.Element {

  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans relative overflow-hidden">

      {/* 🌌 STARS BACKGROUND */}
      <Particles
        options={{
          fullScreen: { enable: false },
          particles: {
            number: { value: 150 },
            color: { value: ["#ffffff", "#00ffff", "#8888ff"] },
            size: { value: { min: 1, max: 3 } },
            opacity: {
              value: 0.8,
              animation: { enable: true, speed: 0.5 },
            },
            move: { enable: true, speed: 0.2 },
          },
        }}
        className="absolute inset-0 -z-10"
      />

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[80px] md:text-[120px] font-semibold tracking-tight"
        >
          Akhil
        </motion.h1>

        <p className="text-gray-500 mt-6 text-lg max-w-xl">
          Senior Software Engineer building scalable systems with Java, Spring Boot & Cloud.
        </p>
      </section>

      {/* ABOUT */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        className="px-6 md:px-20 py-32 max-w-3xl"
      >
        <h2 className="text-sm uppercase tracking-widest text-gray-600 mb-6">
          About
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          I’m Akhil Sai Alpuri, a backend engineer specializing in Java, Spring Boot,
          and cloud technologies. Currently working at Virtusa and experienced in building
          scalable microservices and cloud-native applications.
        </p>
      </motion.section>

      {/* SKILLS */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        className="px-6 md:px-20 py-32"
      >
        <h2 className="text-sm uppercase tracking-widest text-gray-600 mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {["Java", "Spring Boot", "AWS", "Docker"].map((skill) => (
            <div key={skill} className="hover:scale-110 transition">
              <div className="text-3xl">⚙️</div>
              <p className="text-gray-400 mt-2">{skill}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* EXPERIENCE */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        className="px-6 md:px-20 py-32"
      >
        <h2 className="text-sm uppercase tracking-widest text-gray-600 mb-12">
          Experience
        </h2>

        <div className="space-y-12">

          <div className="border-b border-gray-800 pb-6">
            <h3 className="text-xl font-medium">Senior Software Engineer</h3>
            <p className="text-gray-500 text-sm mt-1">
              Virtusa · Full-time
            </p>
            <p className="text-gray-500 text-sm">
              Jan 2026 – Present · Hyderabad, India
            </p>
          </div>

          <div className="border-b border-gray-800 pb-6">
            <h3 className="text-xl font-medium">
              Proprietor & Resume Writer
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              ABC JARPS 358 · Self-employed
            </p>
            <p className="text-gray-500 text-sm">
              Oct 2025 – Present · Remote
            </p>
          </div>

          <div className="border-b border-gray-800 pb-6">
            <h3 className="text-xl font-medium">
              Master’s in Software Engineering
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Arizona State University
            </p>
            <p className="text-gray-500 text-sm">
              Aug 2022 – Dec 2023
            </p>
          </div>

          <div className="border-b border-gray-800 pb-6">
            <h3 className="text-xl font-medium">
              Associate Consultant
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Capgemini · Full-time
            </p>
            <p className="text-gray-500 text-sm">
              Aug 2019 – Jul 2022 · Hybrid
            </p>
          </div>

        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        className="px-6 md:px-20 py-32"
      >
        <h2 className="text-sm uppercase tracking-widest text-gray-600 mb-12">
          Projects
        </h2>

        <div className="space-y-12">

          <motion.a
            whileHover="hover"
            initial="rest"
            animate="rest"
            href="https://github.com/akhil358-star/food-delivery-microservices"
            target="_blank"
            className="block border-b border-gray-800 pb-6"
          >
            <motion.div
              variants={{
                rest: { opacity: 1 },
                hover: { opacity: 0.7 },
              }}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-medium">
                  Food Delivery Microservices
                </h3>
                <span className="text-gray-500">↗</span>
              </div>

              <p className="text-gray-500 mt-3 max-w-xl">
                Built microservices using Spring Boot, Kafka, Docker.
              </p>

              <motion.div
                variants={{
                  rest: { opacity: 0, y: 10 },
                  hover: { opacity: 1, y: 0 },
                }}
                className="flex gap-4 mt-4 text-xl"
              >
                ⚡ 🐳 ☁️ 📡
              </motion.div>
            </motion.div>
          </motion.a>

        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        className="px-6 md:px-20 py-32"
      >
        <h2 className="text-sm uppercase tracking-widest text-gray-600 mb-6">
          Contact
        </h2>

        <p className="text-gray-400 text-lg">akhilsa358@gmail.com</p>

        <div className="mt-6 flex gap-8 text-gray-500">
          <a href="https://github.com/akhil358-star" target="_blank">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/akhilsaialpuri" target="_blank">
            LinkedIn
          </a>
        </div>
      </motion.section>

    </div>
  );
}