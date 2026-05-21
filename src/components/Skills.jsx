import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming & Web",
      skills: [
        { name: "Python", level: "Intermediate" },
        { name: "React", level: "Learning" },
        { name: "SQL", level: "Intermediate" },
        { name: "HTML/CSS", level: "Intermediate" },
      ]
    },
    {
      title: "AI & Automation",
      skills: [
        { name: "Generative AI", level: "Learning" },
        { name: "Google Gemini API", level: "Learning" },
        { name: "n8n", level: "Intermediate" },
        { name: "Workflow Automation", level: "Intermediate" },
      ]
    },
    {
      title: "Tools & Infrastructure",
      skills: [
        { name: "Git & GitHub", level: "Intermediate" },
        { name: "REST APIs", level: "Intermediate" },
        { name: "Telegram Bots", level: "Intermediate" },
        { name: "Redis", level: "Learning" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-white/[0.02]">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-gradient">Skills</span></h2>
          <p className="text-gray-400">
            A transparent look at my current technical stack. I am actively learning and building projects to transition from intermediate proficiency to mastery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-semibold mb-6 text-primary">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="flex items-center justify-between group">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      skill.level === 'Intermediate' 
                        ? 'bg-secondary/20 text-secondary border border-secondary/20' 
                        : 'bg-primary/20 text-primary border border-primary/20'
                    }`}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
