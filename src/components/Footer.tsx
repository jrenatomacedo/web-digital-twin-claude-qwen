"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 relative overflow-hidden border-t border-gray-800">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <motion.a
            href="#home"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold gradient-text mb-6"
          >
            JR<span className="text-cyan-400">.</span>
          </motion.a>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {["Início", "Sobre", "Carreira", "Expertise", "Portfólio", "Contato"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace("início", "home").replace("sobre", "about").replace("carreira", "career").replace("expertise", "skills").replace("portfólio", "portfolio").replace("contato", "contact")}`}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6 mb-8">
            <motion.a
              href="https://www.linkedin.com/in/jrenato-oliveira"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 text-gray-400 hover:text-blue-400 transition-colors glass rounded-full"
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="mailto:jrenato.macedo@gmail.com"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 text-gray-400 hover:text-purple-400 transition-colors glass rounded-full"
            >
              <Mail size={20} />
            </motion.a>
          </div>

          {/* Copyright */}
          <div className="flex items-center text-sm text-gray-500">
            <p>© {currentYear} José Renato Oliveira. Todos os direitos reservados.</p>
          </div>

          {/* Made with love */}
          <div className="flex items-center text-xs text-gray-600 mt-4">
            <span>Feito com</span>
            <Heart className="mx-1 text-red-500" size={12} fill="currentColor" />
            <span>e tecnologia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
