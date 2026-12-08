import { motion } from 'framer-motion';

import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaJsSquare,
  FaPhp
} from 'react-icons/fa';

import {
  SiSpringboot,
  SiMysql,
  SiVite,
  SiPostman,
  SiCursor,
  SiIntellijidea
} from 'react-icons/si';

import { VscCode } from 'react-icons/vsc';

import * as RemixIcons from 'react-icons/ri';
import { Bot } from 'lucide-react';

const ChatGPTIcon = RemixIcons.RiOpenaiFill || Bot;

const tecnologias = [
  {
    nome: 'Java',
    Icon: FaJava,
    cor: '#f89820',
    categoria: 'Back-end'
  },
  {
    nome: 'JavaScript',
    Icon: FaJsSquare,
    cor: '#f7df1e',
    categoria: 'Front-end'
  },
  {
    nome: 'React',
    Icon: FaReact,
    cor: '#61dafb',
    categoria: 'Front-end'
  },
  {
    nome: 'Spring Boot',
    Icon: SiSpringboot,
    cor: '#6db33f',
    categoria: 'Back-end'
  },
  {
    nome: 'HTML5',
    Icon: FaHtml5,
    cor: '#e34f26',
    categoria: 'Front-end'
  },
  {
    nome: 'CSS3',
    Icon: FaCss3Alt,
    cor: '#1572b6',
    categoria: 'Front-end'
  },
  {
    nome: 'MySQL',
    Icon: SiMysql,
    cor: '#38bdf8',
    categoria: 'Banco de dados'
  },
  {
    nome: 'Git',
    Icon: FaGitAlt,
    cor: '#f05032',
    categoria: 'Versionamento'
  },
  {
    nome: 'GitHub',
    Icon: FaGithub,
    cor: '#ffffff',
    categoria: 'Versionamento'
  },
  {
    nome: 'Vite',
    Icon: SiVite,
    cor: '#a78bfa',
    categoria: 'Ferramenta'
  },
  {
    nome: 'VS Code',
    Icon: VscCode,
    cor: '#007acc',
    categoria: 'Editor de código'
  },
  {
    nome: 'Postman',
    Icon: SiPostman,
    cor: '#ff6c37',
    categoria: 'Testes de API'
  },
  {
    nome: 'Cursor',
    Icon: SiCursor,
    cor: '#ffffff',
    categoria: 'Editor com IA'
  },
  {
    nome: 'PHP',
    Icon: FaPhp,
    cor: '#777bb4',
    categoria: 'Back-end'
  },
  {
    nome: 'ChatGPT',
    Icon: ChatGPTIcon,
    cor: '#10a37f',
    categoria: 'Inteligência Artificial'
  },
  {
    nome: 'IntelliJ IDEA',
    Icon: SiIntellijidea,
    cor: '#fe315d',
    categoria: 'IDE'
  }
];

function Skills() {

  return (

    <section
      id="tecnologias"
      className="section skills"
    >

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <span className="section-label">
          02 — Minhas habilidades
        </span>

        <h2>
          Tecnologias que <span>utilizo</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <div className="skills-grid">

        {tecnologias.map(
          ({ nome, Icon, cor, categoria }, index) => (

            <motion.article
              key={nome}
              className="skill-card"
              style={{ '--skill-color': cor }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: (index % 4) * 0.05
              }}
              whileHover={{ y: -4 }}
            >

              <Icon
                className="skill-icon"
                aria-hidden="true"
              />

              <h3>{nome}</h3>

              <span>{categoria}</span>

            </motion.article>

          )
        )}

      </div>

    </section>

  );

}

export default Skills;