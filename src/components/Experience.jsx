import { motion } from 'framer-motion';
import { Network, Cpu, Settings2 } from 'lucide-react';

export default function Experience() {
  const milestones = [
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: "Generative AI Foundation",
      description: "Learning the core concepts of Generative AI, focusing on LLMs, prompt engineering, and contextual memory systems."
    },
    {
      icon: <Settings2 className="w-6 h-6 text-secondary" />,
      title: "AI Workflow Automation",
      description: "Building automated workflows connecting AI models with everyday tools using n8n and Python scripts."
    },
    {
      icon: <Network className="w-6 h-6 text-purple-500" />,
      title: "Conversational Systems",
      description: "Developing intelligent conversational interfaces, integrating Telegram bots with Redis and Google Gemini."
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-white/[0.02]">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Learning <span className="text-gradient">Journey</span></h2>
          <p className="text-gray-400">
            My ongoing path to mastering Generative AI and building practical, impactful applications.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            {milestones.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-6 glass-card p-6 md:p-8"
              >
                <div className="flex-shrink-0 p-4 rounded-full bg-white/5 border border-white/10 mt-1">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-200 mb-2">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
