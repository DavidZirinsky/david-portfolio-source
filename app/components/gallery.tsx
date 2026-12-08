"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Rocket, Github } from "lucide-react";

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const projects = [
    {
      src: "/churnboard-logo.png",
      alt: "ChurnBoard logo",
      title: "ChurnBoard",
      description:
        "Track bank bonuses and credit card sign-up bonuses for your whole household: safe-to-close dates, 5/24 velocity, and tax totals. Made with a React frontend, Python backend, and Postgres database",
      link: "https://www.churnboard.app/",
    },
    {
      src: "/tldw-logo.png",
      alt: "TLDW logo",
      title: "TLDW",
      description:
        "Get an AI powered summary of a youtube video in seconds. Made with a React frontend, Python backend",
      link: "https://www.youtubetldw.com/",
      github: "https://github.com/DavidZirinsky/tldw-site",
    },
  ];

  return (
    <section className="relative py-20">
      <div ref={ref} className="container mx-auto px-4">
        <motion.h2
          className="mb-12 text-center text-3xl font-bold tracking-tighter sm:text-4xl"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 shadow-lg shadow-purple-900/10"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Logo panel: the logo is sized to the panel, so logos of any shape sit at a similar weight */}
              <div className="relative aspect-[2/1] overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-zinc-800 to-zinc-900">
                <img
                  src={project.src || "/placeholder.svg"}
                  alt={project.alt}
                  className="absolute inset-0 m-auto h-[80%] w-[75%] object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white px-4 py-2 rounded-md text-sm transition-all duration-300 shadow-md shadow-purple-900/20"
                  >
                    <Rocket className="h-4 w-4" />
                    <span>See It For Yourself</span>
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-zinc-700 hover:to-zinc-600 text-white px-4 py-2 rounded-md text-sm transition-all duration-300 shadow-md"
                    >
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
