'use client';

import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { skills } from '@/data/portfolio';
import { 
  CloudIcon, 
  ShieldCheckIcon, 
  CogIcon, 
  ChartBarIcon,
  CommandLineIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline';

const skillCategories = [
  {
    icon: ShieldCheckIcon,
    title: "Cybersecurity",
    color: "from-red-500 to-red-600",
    description: "Security frameworks and threat analysis"
  },
  {
    icon: CloudIcon,
    title: "Cloud Technologies",
    color: "from-blue-500 to-blue-600",
    description: "AWS, Azure, and cloud architecture"
  },
  {
    icon: CogIcon,
    title: "DevOps & Automation",
    color: "from-green-500 to-green-600",
    description: "CI/CD, containerization, and infrastructure"
  },
  {
    icon: CommandLineIcon,
    title: "Programming",
    color: "from-purple-500 to-purple-600",
    description: "Full-stack development and scripting"
  },
  {
    icon: ChartBarIcon,
    title: "Business Analysis",
    color: "from-orange-500 to-orange-600",
    description: "Requirements gathering and process optimization"
  },
  {
    icon: UserGroupIcon,
    title: "Leadership",
    color: "from-indigo-500 to-indigo-600",
    description: "Team management and stakeholder communication"
  }
];

export const SkillsSection: React.FC = () => {
  return (
    <Section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl lg:text-5xl text-gray-900 mb-6">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive skill set across cybersecurity, cloud technologies, and enterprise solutions
          </p>
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm">{category.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Skills */}
        <div className="space-y-12">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-3xl p-8"
            >
              <h3 className="font-heading text-2xl text-gray-900 mb-8 text-center">
                {skillGroup.category}
              </h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {skillGroup.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: groupIndex * 0.2 + skillIndex * 0.05 
                    }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-800 text-sm">{skill}</span>
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 lg:p-12 text-white text-center"
        >
          <h3 className="font-heading text-2xl lg:text-3xl mb-6">
            Industry Certifications
          </h3>
          <p className="text-blue-100 mb-8 text-lg max-w-3xl mx-auto">
            Continuously updating my skills with the latest industry certifications and best practices
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "AWS Certified",
              "CISSP",
              "CompTIA Security+",
              "ITIL Foundation"
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <div className="text-lg font-semibold">{cert}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
