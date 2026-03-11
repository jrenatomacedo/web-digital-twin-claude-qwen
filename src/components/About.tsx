"use client";

import { motion } from "framer-motion";
import { User, Lightbulb, Users, Target, Award, BookOpen } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: User,
      title: "Liderança de Pessoas",
      description: "Gestão de equipes de até 25 colaboradores, promovendo ambientes colaborativos e desenvolvimento contínuo.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Lightbulb,
      title: "Inovação & Estratégia",
      description: "Transformação de requisitos de negócio em soluções inovadoras que impulsionam resultados.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Users,
      title: "Gestão Ágil",
      description: "Expertise em Scrum e Waterfall, adaptando a metodologia mais eficiente para cada projeto.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Target,
      title: "Arquitetura de Software",
      description: "Criação de soluções robustas utilizando dados, tecnologia e estratégia de forma integrada.",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const education = [
    {
      icon: Award,
      degree: "MBA em Analytics em Big Data",
      school: "FIA Business School",
      year: "2018 - 2019",
    },
    {
      icon: Award,
      degree: "MBA em Gestão de Projetos",
      school: "FIAP",
      year: "2016",
    },
    {
      icon: BookOpen,
      degree: "CST em Processamento de Dados",
      school: "FATEC-SP",
      year: "2008",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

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
            <span className="gradient-text">Sobre</span> Mim
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Uma trajetória dedicada a conectar tecnologia, pessoas e resultados de negócio
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left Column - Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-8 hover-lift">
              <h3 className="text-2xl font-bold mb-4 text-white">Resumo Profissional</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Profissional com sólida carreira em <span className="text-purple-400 font-semibold">Desenvolvimento de Sistemas</span>,
                  com mais de <span className="text-cyan-400 font-semibold">13 anos de experiência</span> em liderança
                  de equipes e gestão do ciclo de vida de projetos.
                </p>
                <p>
                  Atuei em consultoria para diversas empresas de grande porte incluindo bancos,
                  seguradoras e varejo, utilizando dados, tecnologia e estratégia para criar
                  soluções que conectam marcas e clientes de forma mais relevante e personalizada.
                </p>
                <p>
                  Minha liderança é pautada na <span className="text-amber-400 font-semibold">gestão de pessoas</span>,
                  promovendo ambientes colaborativos que estimulam a criatividade, inovação e
                  desenvolvimento contínuo dos profissionais.
                </p>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-card rounded-xl p-6 text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">Português</div>
                <div className="text-sm text-gray-500">Nativo</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-card rounded-xl p-6 text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">Inglês</div>
                <div className="text-sm text-gray-500">Full Professional</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-xl p-6 hover-lift"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                  <item.icon className="text-white" size={24} />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Formação <span className="gradient-text">Acadêmica</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-xl p-6 hover-lift"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mr-4">
                    <item.icon className="text-white" size={20} />
                  </div>
                  <span className="text-sm text-gray-400">{item.year}</span>
                </div>
                <h4 className="text-lg font-semibold text-white mb-1">{item.degree}</h4>
                <p className="text-sm text-gray-500">{item.school}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
