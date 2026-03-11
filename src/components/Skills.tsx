"use client";

import { motion } from "framer-motion";
import { Code, Database, Cloud, Server, Layers, Brain, BarChart3, Settings } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: "Linguagens de Programação",
      skills: [
        { name: "Java", level: 95 },
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 90 },
        { name: "C#", level: 80 },
        { name: "SQL", level: 92 },
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Database,
      title: "Dados & Analytics",
      skills: [
        { name: "Databricks", level: 88 },
        { name: "PowerBI", level: 85 },
        { name: "Analytics", level: 90 },
        { name: "Big Data", level: 87 },
      ],
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 85 },
        { name: "Docker", level: 82 },
        { name: "Kubernetes", level: 78 },
        { name: "CI/CD", level: 88 },
        { name: "Git", level: 92 },
      ],
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Layers,
      title: "Arquitetura",
      skills: [
        { name: "Microserviços", level: 90 },
        { name: "APIs REST", level: 95 },
        { name: "Integrações", level: 93 },
        { name: "Arquitetura de Sistemas", level: 92 },
      ],
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Brain,
      title: "Inteligência Artificial",
      skills: [
        { name: "OCR", level: 80 },
        { name: "Machine Learning", level: 75 },
        { name: "AI Applications", level: 82 },
      ],
      color: "from-rose-500 to-red-500",
    },
    {
      icon: Settings,
      title: "Gestão & Metodologias",
      skills: [
        { name: "Scrum", level: 95 },
        { name: "Waterfall", level: 90 },
        { name: "Gestão de Equipes", level: 95 },
        { name: "Gestão de Projetos", level: 93 },
        { name: "Desenvolvimento de Pessoas", level: 92 },
      ],
      color: "from-violet-500 to-purple-500",
    },
  ];

  const certifications = [
    {
      name: "Storytelling com Dados: Otimize seus Dashboards",
      issuer: "Certificação Profissional",
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Competências técnicas e de gestão desenvolvidas ao longo de mais de 13 anos de experiência
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1, duration: 0.6 }}
                className="glass-card rounded-xl p-6 hover-lift"
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mr-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.1 + skillIndex * 0.05, duration: 0.5 }}
                    >
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="text-sm text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: catIndex * 0.1 + skillIndex * 0.1, duration: 1 }}
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Stack <span className="gradient-text">Tecnológico</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Java", "Python", "JavaScript", "C#", "SQL", "Databricks",
              "AWS", "Docker", "Kubernetes", "Microserviços", "Git", "CI/CD",
              "PowerBI", "Analytics", "OCR", "IA", "REST", "SOAP",
              "Tomcat", "SQL Server", "MySQL", "JSF", "Scrum", "Waterfall",
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-white hover:bg-purple-500/20 transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Certificações
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-xl p-6 hover-lift flex items-center"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center mr-4 flex-shrink-0">
                  <BarChart3 className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{cert.name}</h4>
                  <p className="text-sm text-gray-500">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
