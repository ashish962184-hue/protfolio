import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass-card p-8 md:p-16 text-center relative overflow-hidden"
        >
          {/* Subtle background gradient */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-r from-primary/5 via-secondary/5 to-purple-500/5 rotate-12 pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              I am always open to discussing new opportunities, learning from others, and collaborating on AI and automation projects.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="mailto:ashish962184@gmail.com"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-background font-semibold transition-all hover:-translate-y-1"
              >
                <Mail size={20} />
                <span>Email Me</span>
              </a>
              
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/ashish-srimurthi-46a456376/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full glass hover:bg-white/10 transition-all text-gray-300 hover:text-secondary"
                >
                  <LinkedinIcon size={24} />
                </a>
                <a
                  href="https://github.com/ashish962184-hue"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full glass hover:bg-white/10 transition-all text-gray-300 hover:text-white"
                >
                  <GithubIcon size={24} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
