"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

/**
 * AboutSection Component
 *
 * Displays a brief introduction, soft skills, a button to download the resume,
 * and a vertical timeline of professional and academic experiences.
 */
export default function AboutSection() {
  /** List of soft skills to display as tags */
  const softSkills = [
    "Attention to Detail",
    "Empathy",
    "Problem Solving",
    "Teamwork",
    "Curiosity",
  ];

  /** Timeline entries for career and education milestones */
  const timeline = [
    {
      period: "January 2026 to present",
      title: "Full Stack Developer, Winning Consulting",
      desc: "Development and maintenance of Notifica, from new features and accessibility to production releases.",
    },
    {
      period: "September to December 2025",
      title: "Full Stack Developer Intern, Erasmus+, Vilnius",
      desc: "Built a Laravel app to manage training procedures, with an admin panel and XML import.",
    },
    {
      period: "March to June 2025",
      title: "Full Stack Developer Intern, Invisible Meaning",
      desc: "Built a web app that generates customizable PDF documents, with a drag-and-drop layout editor.",
    },
    {
      period: "January 2025 to present",
      title: "Freelance Software Developer",
      desc: "Built UPropertyMarket, a real estate platform with Next.js and Supabase, including authentication, roles and permissions. Also developed and maintained web platforms for GoInvest.",
    },
    {
      period: "2022 to 2025",
      title: "Bachelor’s Degree in Computer Engineering",
      desc: "ISTEC, Lisbon",
    },
    {
      period: "March 2022 to December 2024",
      title: "Full Stack Developer, Werk It Solutions",
      desc: "Started as an intern and stayed on as a permanent developer. Maintained web platforms for patient examination data and kept their databases consistent.",
    },
    {
      period: "2020 to 2022",
      title: "Professional Higher Technical Course (CTeSP) in Mobile Device Development",
      desc: "ISTEC, Lisbon",
    },
    {
      period: "Summers of 2019 and 2020",
      title: "Frontend Developer Intern, LogicWise",
      desc: "Frontend development with HTML, CSS and WordPress, plus helpdesk support.",
    },
    {
      period: "2017 to 2020",
      title: "Professional Course in Computer Equipment Management",
      desc: "Escola Secundária da Ramada",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 text-center max-w-6xl mx-auto py-24"
    >
      {/* Section Title */}
      <motion.h2
        className="text-3xl font-bold text-cyan-400 mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      {/* Main Description */}
      <motion.div
        className="text-white/70 leading-relaxed mb-4 max-w-2xl space-y-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <p>
          I’m a full-stack developer with a degree in Computer Engineering. I
          currently work on Notifica, Portugal’s national platform for reporting
          patient-safety incidents.
        </p>
        <p>
          I also build my own products. Giro lets small businesses take bookings
          online, and Daytile helps people keep daily habits. Both are live today.
        </p>
        <p>
          I care about software that is simple to use and saves people time. I
          work with React, Next.js, TypeScript, C# and Swift.
        </p>
      </motion.div>

      {/* Soft Skills */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        {softSkills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-sm hover:bg-cyan-400/20 transition"
          >
            {skill}
          </span>
        ))}
      </motion.div>

      {/* Resume Download Button */}
      <motion.a
        href="/DiogoGoncalves_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-medium hover:bg-cyan-500/20 transition-all cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        <Download size={18} />
        View Resume
      </motion.a>

      {/* Vertical Timeline */}
      <motion.div
        className="mt-16 flex flex-col items-center w-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <h3 className="text-2xl font-semibold text-cyan-400 mb-10">
          Experience and Education
        </h3>
        <div className="relative w-full max-w-4xl">
          <div className="space-y-4">
            {timeline.map((item, i) => (
              <div
                key={i}
                className="relative flex flex-col items-center text-center"
              >
                {/* Timeline Dot */}
                <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)] mb-4" />
                <p className="text-cyan-400 font-semibold">{item.period}</p>
                <h4 className="text-white font-medium mt-2 max-w-md">{item.title}</h4>
                <p className="text-white/70 text-sm mt-1 leading-relaxed max-w-md">
                  {item.desc}
                </p>
                {/* Connector to the next entry, kept clear of the text */}
                {i < timeline.length - 1 && (
                  <div className="mt-4 h-10 w-[2px] bg-cyan-400/40" />
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
