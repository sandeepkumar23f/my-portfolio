"use client";

import React from "react";
import { motion } from "framer-motion";

const AboutPage = () => {
  return (
    <section className="bg-black min-h-screen flex items-center w-full px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="lg:w-1/2 text-center lg:text-left order-2 lg:order-1"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-cyan-800 mb-6">
            About <span className="text-amber-500">Me</span>
          </h2>
          <div className="space-y-5 text-white text-lg sm:text-xl leading-relaxed">
            <p>
              I&apos;m a final-year{" "}
              <span className="font-semibold text-cyan-700">
                B.Tech CSE
              </span>{" "}
              student at GEC Siwan and a former Software Developer Intern. I
              build full-stack and GenAI applications — from multi-agent LLM
              pipelines to production MERN platforms used on campus.
            </p>
            <p>
              At Unbottled Wellness I shipped React Native (Expo) screens for a
              production counseling app, fixed 30+ bugs, and improved critical
              UX flows. Independently, I&apos;ve shipped ResearchDesk, CompetiX,
              HireReach, and other systems spanning LangChain, SSE streaming,
              JWT auth, and load-tested APIs.
            </p>
            <p>
              Ranked 2nd in the CS branch at GEC Siwan, with 1000+ DSA problems
              solved across LeetCode and GeeksforGeeks. I also coordinate campus
              recruitment as Student Coordinator for the Training &amp; Placement
              Cell.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="lg:w-1/2 w-full flex justify-center order-1 lg:order-2"
        >
          <div className="bg-gradient-to-br from-black to-gray-900 p-8 rounded-3xl shadow-xl max-w-md w-full border border-cyan-200 transition-transform duration-300 transform hover:scale-[1.03]">
            <div className="flex items-center mb-6">
              <div className="bg-black p-3 rounded-xl mr-4 shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-cyan-800"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-cyan-800">
                My Mission
              </h3>
            </div>
            <p className="text-white text-base sm:text-lg leading-relaxed">
              To design and ship full-stack and GenAI products that solve real
              problems — clean APIs, reliable pipelines, and interfaces people
              actually use. Keep learning, keep building, and contribute to
              work that scales.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPage;
