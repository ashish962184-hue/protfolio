import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects() {
  const project = {
    title: "AI Shopping Assistant",
    description: "Built an AI-powered shopping assistant utilizing conversational AI and contextual memory. The system supports complex workflow orchestration and seamless API integrations to deliver an intelligent shopping experience.",
    tech: ["Python", "n8n", "Telegram Bot API", "Google Gemini", "Redis", "APIs"],
    github: "https://github.com/ashish962184-hue/ai-shopping-assistant",
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-gradient">Project</span></h2>
          <p className="text-gray-400">
            Applying generative AI and automation concepts to solve real-world problems.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden group"
          >
            <div className="p-8 md:p-12 relative z-10 bg-gradient-to-br from-white/5 to-transparent">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="px-3 py-1 text-sm font-medium rounded-full bg-white/5 border border-white/10 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white font-medium"
                >
                  <GithubIcon size={20} />
                  <span>View Source</span>
                </a>
                <span className="px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium bg-primary/10 flex items-center gap-2">
                  🚧 Project in progress
                </span>
              </div>
            </div>
            
            {/* Background glowing effect on hover */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
