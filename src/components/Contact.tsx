"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formState);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-[#030014]" />

      {/* Animated Orbs */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl float" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-600/20 rounded-full blur-3xl float" style={{ animationDelay: "2s" }} />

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
            Vamos <span className="gradient-text">Conectar</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Buscando novos desafios e parcerias. Entre em contato e vamos conversar sobre como posso contribuir para o seu time.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              <motion.a
                href="mailto:jrenato.macedo@gmail.com"
                whileHover={{ x: 5, scale: 1.02 }}
                className="glass-card rounded-xl p-6 flex items-center hover-lift group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Email</p>
                  <p className="text-white font-semibold">jrenato.macedo@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/jrenato-oliveira"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5, scale: 1.02 }}
                className="glass-card rounded-xl p-6 flex items-center hover-lift group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Linkedin className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">LinkedIn</p>
                  <p className="text-white font-semibold">linkedin.com/in/jrenato-oliveira</p>
                  <ExternalLink className="inline-block ml-2 text-blue-400" size={14} />
                </div>
              </motion.a>

              <motion.div
                whileHover={{ x: 5, scale: 1.02 }}
                className="glass-card rounded-xl p-6 flex items-center hover-lift group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Localização</p>
                  <p className="text-white font-semibold">São Paulo, SP - Brasil</p>
                </div>
              </motion.div>
            </div>

            {/* Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="glass-card rounded-xl p-6 border-purple-500/30"
            >
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3" />
                <h3 className="text-lg font-bold text-white">Buscando novos desafios</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Estou em busca de novos desafios profissionais. Se você tem uma oportunidade que combina com meu perfil, adoraria conversar.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                  Tech Lead
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
                  Engineering Manager
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-300">
                  Arquiteto de Software
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-white">
                Envie uma <span className="gradient-text">mensagem</span>
              </h3>

              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 text-white placeholder-gray-500 transition-colors"
                    placeholder="Seu nome"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 text-white placeholder-gray-500 transition-colors"
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 text-white placeholder-gray-500 transition-colors resize-none"
                    placeholder="Sua mensagem..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <Send size={20} className="mr-2" />
                  Enviar Mensagem
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Social CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-4">Ou prefere conectar diretamente?</p>
          <motion.a
            href="https://www.linkedin.com/in/jrenato-oliveira"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 glass rounded-full hover:bg-blue-500/20 transition-colors group"
          >
            <Linkedin className="text-blue-400 mr-2 group-hover:text-blue-300" size={20} />
            <span className="text-white font-semibold">Conectar no LinkedIn</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

const ExternalLink = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
