"use client";

import { motion } from "framer-motion";
import { FolderGit, ExternalLink, Clock, Sparkles } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      icon: FolderGit,
      title: "Programa de Relacionamento - Arquitetos",
      category: "Marketdata",
      description: "Solução digital única e completa para arquitetos, materializando um programa de relacionamento com especificadores.",
      impact: "Alavancagem direta dos negócios através dos canais de vendas parceiros de um cliente líder no setor de materiais de construção e design.",
      status: "completed",
      comingSoon: false,
    },
    {
      icon: FolderGit,
      title: "CRM - Automação & UX/UI",
      category: "Marketdata",
      description: "Automatização máxima de processos manuais e revisão completa de UX/UI do CRM para cliente do segmento financeiro.",
      impact: "Aumento da eficiência operacional (liberando tempo para foco estratégico) e melhoria significativa na usabilidade diária.",
      status: "completed",
      comingSoon: false,
    },
    {
      icon: FolderGit,
      title: "Campanhas de Incentivo - Cosméticos",
      category: "Marketdata",
      description: "Sistema de campanhas de incentivos para a força de vendas de multinacional líder no setor de cosméticos e bem-estar.",
      impact: "Índice de satisfação superior a 80% entre os participantes, validando a assertividade e engajamento da solução.",
      status: "completed",
      comingSoon: false,
    },
    {
      icon: FolderGit,
      title: "Campanhas Self-Service (No-Code)",
      category: "Marketdata",
      description: "Sistema de campanhas self-service no-code para clientes dos setores de serviços e varejo.",
      impact: "Autonomia imediata dos canais, alavancando negócios e liberando equipe de CRM para atividades de maior valor estratégico.",
      status: "completed",
      comingSoon: false,
    },
    {
      icon: FolderGit,
      title: "Engine de Pontuação - Seguradora",
      category: "Marketdata",
      description: "Engine de pontuação customizado e integração do hotsite com ferramentas internas de uma grande seguradora nacional.",
      impact: "Aumento da penetração de produtos através de campanha de incentivos focada em venda cruzada para corretores.",
      status: "completed",
      comingSoon: false,
    },
    {
      icon: FolderGit,
      title: "Sistema de Loyalty - Alta Complexidade",
      category: "Marketdata",
      description: "Programa de loyalty com integração de dados de vendas e fornecedores de produtos para resgate.",
      impact: "Solução coesa para a força de vendas, promovendo grande satisfação do usuário final.",
      status: "completed",
      comingSoon: false,
    },
  ];

  const futureProjects = [
    {
      icon: Clock,
      title: "Portfólio Interativo",
      description: "Demo interativa de projetos com código aberto",
      badge: "Em breve",
    },
    {
      icon: Sparkles,
      title: "Case Studies Detalhados",
      description: "Análises aprofundadas de arquiteturas e soluções",
      badge: "Em breve",
    },
  ];

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/10 to-transparent" />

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
            Portfólio <span className="gradient-text">Profissional</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-4">
            Projetos impactantes que conectam tecnologia, negócios e pessoas
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center px-4 py-2 glass rounded-full"
          >
            <FolderGit className="text-purple-400 mr-2" size={18} />
            <span className="text-sm text-gray-300">Projetos selecionados da carreira</span>
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-xl overflow-hidden hover-lift group"
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="text-white" size={22} />
                    </div>
                    <span className="text-xs text-purple-400 font-medium px-3 py-1 rounded-full bg-purple-500/10">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                    {project.title}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="px-6 pb-4">
                  <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-6">
                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-xs text-gray-500 mb-2">Impacto:</p>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {project.impact}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Em <span className="gradient-text">Breve</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {futureProjects.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center mr-4">
                    <Icon className="text-purple-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <span className="ml-2 text-xs text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-gray-500 text-sm">
            * Projetos baseados em experiências reais. Detalhes sensíveis foram omitidos por confidencialidade.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
