
import { motion } from 'framer-motion';

import { FaGithub } from 'react-icons/fa';

import {
  ExternalLink,
  Code2
} from 'lucide-react';

import ProjectGallery from './ProjectGallery';

import projetos from '../data/projects';

function ProjectCard({ projeto, index }) {

  return (

    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08
      }}
    >

      {/* Galeria de imagens do projeto */}

      <ProjectGallery projeto={projeto} />

      {/* Informações do projeto */}

      <div className="project-content">

        <span className="project-status">
          <Code2 size={15} />
          {projeto.status}
        </span>

        <h3>{projeto.nome}</h3>

        <p className="project-description">
          {projeto.descricao}
        </p>

        {/* Tecnologias utilizadas */}

        <div className="project-technologies">

          {projeto.tecnologias.map((tecnologia) => (

            <span key={tecnologia}>
              {tecnologia}
            </span>

          ))}

        </div>

        {/* Botões de acesso */}

        <div className="project-actions">

          {projeto.github && (

            <a
              href={projeto.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >

              <FaGithub size={18} />

              Código-fonte

            </a>

          )}

          {projeto.demo && (

            <a
              href={projeto.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >

              <ExternalLink size={18} />

              Ver projeto

            </a>

          )}

        </div>

      </div>

    </motion.article>

  );

}

function Projects() {

  return (

    <section
      id="projetos"
      className="section projects"
    >

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <span className="section-label">
          03 — Meu portfólio
        </span>

        <h2>
          Meus <span>projetos</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <div className="projects-grid">

        {projetos.map((projeto, index) => (

          <ProjectCard
            key={projeto.id}
            projeto={projeto}
            index={index}
          />

        ))}

      </div>

    </section>

  );

}

export default Projects;
