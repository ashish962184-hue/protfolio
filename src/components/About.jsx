import { motion } from 'framer-motion';
import { BookOpen, Brain, Code2 } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: "Education",
      description: "B.Tech student at Aurora Deemed University, continuously expanding my technical foundation."
    },
    {
      icon: <Brain className="w-8 h-8 text-secondary" />,
      title: "Specialization",
      description: "Learning Generative AI at Aurora Deemed University collaborated with NIAT, with a focus on practical AI applications."
    },
    {
      icon: <Code2 className="w-8 h-8 text-purple-500" />,
      title: "Current Focus",
      description: "Interested in AI agents, workflow automation, conversational AI, and modern web technologies."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About <span className="text-gradient">Me</span></h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            I am a dedicated student and aspiring developer, currently building my expertise in Python, SQL, and React. 
            My journey is driven by a profound interest in how Artificial Intelligence can automate processes and create 
            intelligent, conversational experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="mb-6 inline-block p-4 rounded-2xl bg-white/5">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-200">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
