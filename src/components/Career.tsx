"use client";

import { motion } from "framer-motion";
import { Briefcase, Star, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function Career() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);

  const experiences = [
    {
      company: "Em Transição de Carreira",
      role: "In Career Transition",
      period: "set. 2025 - Present",
      duration: "7 meses",
      type: "current",
      description: "Período dedicado a explorar novas oportunidades e desafios profissionais.",
      achievements: [],
    },
    {
      company: "Marketdata",
      role: "Gerente Executivo de Desenvolvimento",
      period: "abr. 2022 - set. 2025",
      duration: "3 anos 6 meses",
      type: "executive",
      description: "Gerenciamento do portfólio de projetos de desenvolvimento, alinhando soluções de dados com objetivos do negócio. Liderança de equipe com 25 colaboradores.",
      achievements: [
        "Gerenciamento de projeto-chave que materializou um programa de relacionamento com especificadores em solução digital completa para arquitetos",
        "Liderança de equipe multidisciplinar em cliente financeiro, automatizando processos manuais e revisando UX/UI de CRM",
        "Desenvolvimento de campanhas de incentivos para força de vendas de multinacional de cosméticos, alcançando >80% de satisfação",
        "Criação de sistemas de campanhas self-service (no-code), liberando equipe de CRM para atividades estratégicas",
      ],
    },
    {
      company: "Marketdata",
      role: "Coordenador de Desenvolvimento",
      period: "mai. 2011 - mar. 2022",
      duration: "10 anos 11 meses",
      type: "coordinator",
      description: "Coordenação do ciclo de vida completo de projetos, com destaque para projetos de loyalty e integrações de dados DBM.",
      achievements: [
        "Liderança de projeto de campanhas para força de vendas de multinacional de cosméticos, estimulando superação de objetivos",
        "Coordenação de projeto estratégico de incentivo a cartões de crédito para grande player bancário",
        "Desenvolvimento de campanha de incentivos focada em venda cruzada para corretores de seguradora nacional",
        "Coordenação de programa de loyalty de alta complexidade com integração de dados de vendas e fornecedores",
        "Desenvolvimento de novo sistema de campanhas com UI/UX inovadora e mecanismo de seleção de público",
      ],
    },
    {
      company: "Marketdata",
      role: "Analista de Desenvolvimento Sênior",
      period: "fev. 2010 - abr. 2011",
      duration: "1 ano 3 meses",
      type: "senior",
      description: "Desenvolvedor Java Sênior fullstack (Java, JSP, Javascript, Tomcat, SQL Server).",
      achievements: [
        "Desenvolvimento de aplicações robustas de alto desempenho",
        "Integração de sistemas via protocolo REST com parceiros como Zenvia, Dinamize",
        "Otimização de performance reduzindo tempos de resposta de segundos para milissegundos",
        "Melhoria significativa na assertividade do produto Data Cleansing",
      ],
    },
    {
      company: "Marketdata",
      role: "Analista de Desenvolvimento Pleno",
      period: "set. 2008 - jan. 2010",
      duration: "1 ano 5 meses",
      type: "mid",
      description: "Desenvolvedor Java Pleno fullstack.",
      achievements: [
        "Desenvolvimento do sistema gerenciador de campanhas",
        "Implementação de integrações SOAP com disparadores de e-mail (Dinamize)",
        "Padronização da geração de campanhas e redução de erros no DBM",
      ],
    },
    {
      company: "Cardif do Brasil Seguros",
      role: "Desenvolvedor Java Júnior",
      period: "ago. 2007 - ago. 2008",
      duration: "1 ano 1 mês",
      type: "junior",
      description: "Desenvolvedor Java Júnior fullstack (Java, JSP, Javascript, JSF).",
      achievements: [],
    },
    {
      company: "LHS Telekommunikation",
      role: "Analista de Desenvolvimento",
      period: "mai. 2007 - ago. 2007",
      duration: "4 meses",
      type: "analyst",
      description: "Análise e desenvolvimento de software para telecomunicações.",
      achievements: [],
    },
    {
      company: "Claro Brasil",
      role: "Programador Internet / Estagiário",
      period: "out. 2004 - abr. 2007",
      duration: "2 anos 7 meses",
      type: "intern",
      description: "Início de carreira como estagiário, evoluindo para programador.",
      achievements: [],
    },
  ];

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      current: "from-green-500 to-emerald-500",
      executive: "from-purple-500 to-pink-500",
      coordinator: "from-cyan-500 to-blue-500",
      senior: "from-amber-500 to-orange-500",
      mid: "from-blue-500 to-indigo-500",
      junior: "from-gray-500 to-slate-500",
      analyst: "from-teal-500 to-cyan-500",
      intern: "from-slate-600 to-gray-600",
    };
    return colors[type] || "from-gray-500 to-slate-500";
  };

  const getTypeIcon = (type: string) => {
    if (type === "current") return TrendingUp;
    if (type === "executive" || type === "coordinator") return Star;
    return Briefcase;
  };

  return (
    <section id="career" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Minha <span className="gradient-text">Jornada</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Mais de uma década de evolução profissional, de estagiário a gerente executivo
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500 via-cyan-500 to-transparent" />

          {/* Experience Items */}
          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = getTypeIcon(exp.type);
              const isLeft = index % 2 === 0;
              const isSelected = selectedJob === index;

              return (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className={`relative flex items-center md:justify-${isLeft ? "end" : "start"} ${
                    isLeft ? "md:pr-8 md:mr-auto md:w-1/2" : "md:pl-8 md:ml-auto md:w-1/2"
                  } pl-8 md:pl-0`}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-0 md:left-auto md:${isLeft ? "right-0" : "left-0"} transform ${isLeft ? "translate-x-0 md:translate-x-1/2" : "translate-x-0 md:-translate-x-1/2"} z-10`}>
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${getTypeColor(exp.type)} ring-4 ring-[#030014]`} />
                  </div>

                  {/* Content Card */}
                  <motion.div
                    onClick={() => setSelectedJob(isSelected ? null : index)}
                    className={`glass-card rounded-xl p-6 cursor-pointer hover-lift w-full ml-6 md:ml-0 ${
                      isSelected ? "ring-2 ring-purple-500" : ""
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${getTypeColor(exp.type)} flex items-center justify-center mr-3 flex-shrink-0`}>
                          <Icon className="text-white" size={18} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                          <p className="text-sm text-purple-400">{exp.company}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-gray-400 whitespace-nowrap">{exp.period}</p>
                        <p className="text-xs text-gray-500">{exp.duration}</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-300 mb-3">{exp.description}</p>

                    {/* Expandable Achievements */}
                    {exp.achievements.length > 0 && (
                      <motion.div
                        initial={false}
                        animate={{
                          height: isSelected ? "auto" : 0,
                          opacity: isSelected ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-2 pt-3 border-t border-gray-700">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-400">
                              <span className="text-purple-400 mr-2 mt-1">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}

                    {/* Expand Indicator */}
                    {exp.achievements.length > 0 && (
                      <div className="text-center mt-3">
                        <span className={`text-xs text-gray-500 transition-colors ${isSelected ? "text-purple-400" : ""}`}>
                          {isSelected ? "Recolher ▲" : "Expandir ▼"}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-4">Clique em qualquer posição para expandir os detalhes</p>
        </motion.div>
      </div>
    </section>
  );
}
