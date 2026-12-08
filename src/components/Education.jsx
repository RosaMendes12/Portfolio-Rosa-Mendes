import { motion } from 'framer-motion';

import {
  GraduationCap,
  BookOpen
} from 'lucide-react';

const conhecimentos = [
  'Programação',
  'Algoritmos',
  'Banco de dados',
  'Engenharia de software',
  'Desenvolvimento de sistemas'
];

function Education() {

  return (

    <section
      id="formacao"
      className="section education"
    >

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <span className="section-label">
          05 — Minha formação
        </span>

        <h2>
          Formação <span>acadêmica</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <motion.article
        className="education-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        {/* Cabeçalho da formação */}

        <div className="education-header">

          <div className="education-top">

            <div className="education-icon">
              <GraduationCap size={34} />
            </div>

            <div className="education-title">

              <span className="education-type">
                Bacharelado
              </span>

              <h3>Ciência da Computação</h3>

              <h4>Centro Universitário IBMR</h4>

            </div>

          </div>

          {/* Período e situação acadêmica */}

          <div className="education-info">

            <div className="education-status">
              <span className="status-dot"></span>
              Em andamento
            </div>

            <div className="education-period">
              <BookOpen size={17} />
              5º período
            </div>

          </div>

        </div>

        {/* Descrição da formação */}

        <div className="education-body">

          <p className="education-description">
            Formação voltada ao desenvolvimento de
            software, algoritmos, estruturas de dados,
            bancos de dados e fundamentos da computação.
            Aprimorando conhecimentos teóricos e práticos
            para atuar profissionalmente na área
            de tecnologia.
          </p>

          <div className="education-tags">

            {conhecimentos.map((conhecimento) => (

              <span key={conhecimento}>
                {conhecimento}
              </span>

            ))}

          </div>

        </div>

      </motion.article>

    </section>

  );

}

export default Education;