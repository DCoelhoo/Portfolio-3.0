"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import agenda from "@/public/projects/giro-agenda.webp";
import booking from "@/public/projects/giro-booking.webp";

/**
 * List of featured projects to display on the portfolio.
 * Each project includes a title, description, and an external or internal link.
 */
const projects = [
  {
    title: "Telegram Bot",
    desc: "A simple Telegram bot using Python and the python-telegram-bot library.",
    link: "https://github.com/DCoelhoo/TelegramBot",
  },
  {
    title: "Gym Management Website",
    desc: "A modern web app for gym management built with React, Supabase, and TailwindCSS. It includes both public and private pages.",
    link: "https://github.com/DCoelhoo/Gym-Website",
  },
  {
    title: "Erasmus Project",
    desc: "Website developed using PHP and Laravel framework that enables users to view, search, and filter training or procedures descriptions based on a structured XML data source.",
    link: "https://github.com/DCoelhoo/Portfolio-3.0",
  },
  {
    title: "UPropertyMarket",
    desc: "A platform to buy and sell properties without comissions.",
    link: "https://upropertymarket.pt",
  },
  {
    title: "Notifica - Segurança do Doente",
    desc: "NOTIFICA is the national platform for reporting and managing patient-safety incidents across the healthcare system.",
    link: "https://notifica.dgs.min-saude.pt",
  },
  {
    title: "Daytile: Habit Tracker",
    desc: "Daytile is a simple habit tracker IOS app.",
    link: "https://dcoelhoo.github.io/daytile-site/",
  },
];

/**
 * Projects Component
 *
 * Displays a responsive grid of portfolio projects.
 * Each project card is fully clickable and includes hover animations,
 * shadow highlights, and smooth entrance animations triggered by viewport visibility.
 */
export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-24"
    >
      {/* Section Title */}
      <h2 className="text-3xl font-semibold mb-8 text-cyan-400">Projects</h2>

      <article
        aria-labelledby="giro-title"
        className="mb-8 grid w-full max-w-6xl items-center gap-8 rounded-2xl border border-cyan-400/30 bg-cyan-950/25 p-5 text-left sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      >
        <div>
          <h3 id="giro-title" className="text-2xl font-semibold text-balance sm:text-3xl">
            Giro — Online booking for small businesses
          </h3>
          <p className="mt-4 leading-relaxed text-white/80">
            A booking platform that gives businesses a public page where customers can
            book online, plus a dashboard to manage availability and appointments.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            When a business changes its opening hours, Giro checks for conflicts with
            existing appointments before saving the new schedule.
          </p>
          <p className="mt-4 text-sm text-cyan-200">
            React · TypeScript · Cloudflare Workers · D1
          </p>
          <Link
            href="https://giroapp.pt"
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-medium text-cyan-100 hover:bg-cyan-500/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            Visit Giro <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid items-start gap-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <figure>
            <Image src={agenda} alt="Giro’s calendar and confirmed appointments for the selected day" className="h-auto w-full rounded-lg border border-white/15" />
            <figcaption className="mt-2 text-sm text-white/70">Business dashboard</figcaption>
          </figure>
          <figure className="w-full max-w-56 justify-self-center">
            <Image src={booking} alt="Giro’s mobile booking page with services and prices" className="h-auto w-full rounded-lg border border-white/15" />
            <figcaption className="mt-2 text-sm text-white/70">Mobile booking</figcaption>
          </figure>
        </div>
      </article>

      {/* Projects Grid */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.15 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
              borderColor: "rgba(34,211,238,0.9)",
              boxShadow: "0 0 25px rgba(34,211,238,0.2)",
            }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 20,
              mass: 0.3,
            }}
          >
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full p-6 rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {/* Project Title */}
              <h3 className="font-semibold text-lg mb-2 text-white">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-sm text-white/70">{project.desc}</p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
