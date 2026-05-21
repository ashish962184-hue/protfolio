import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 glass mb-4">
            <span className="text-sm font-medium tracking-wider text-gray-300">
              Based in Hyderabad
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I'm <span className="text-gradient">Srimurthi Ashish</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-medium text-gray-400">
            Aspiring Generative AI Developer
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Passionate about Generative AI, workflow automation, and building real-world AI applications.
          </p>

          <div className="flex items-center justify-center gap-6 pt-6">
            <a
              href="#contact"
              className="px-8 py-3 rounded-full bg-primary hover:bg-primary/90 text-background font-semibold transition-all hover:scale-105"
            >
              Get in Touch
            </a>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/ashish962184-hue"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:bg-white/10 transition-all text-gray-300 hover:text-white"
              >
                <GithubIcon size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/ashish-srimurthi-46a456376/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:bg-white/10 transition-all text-gray-300 hover:text-white"
              >
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
}
