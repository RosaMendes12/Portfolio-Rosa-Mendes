import { motion } from 'framer-motion';

import {
  Code2,
  CalendarDays,
  CheckCircle
} from 'lucide-react';

function Experience() {

  const atividades = [
    'Desenvolvimento de aplicações web.',
    'Atuação no desenvolvimento Front-end e Back-end.',
    'Aprimoramento de conhecimentos em programação.',
    'Colaboração com a equipe de desenvolvimento.'
  ];

  const habilidades = [
    'Full Stack',
    'Front-end',
    'Back-end',
    'Desenvolvimento Web',
    'Lógica de programação',
    'Trabalho em equipe'
  ];

  return (

    <section
      id="experiencia"
      className="section experience"
    >

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <span className="section-label">
          04 — Minha trajetória
        </span>

        <h2>
          Experiência <span>profissional</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <div className="experience-timeline">

        <motion.div
          className="timeline-item"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="timeline-icon">
            <Code2 size={25} />
          </div>

          <article className="experience-card">

            {/* Cabeçalho do cartão */}

            <div className="experience-card-header">

              <div className="experience-period">
                <CalendarDays size={16} />
                7 meses
              </div>

              <h3>
                Estagiária em Desenvolvimento Full Stack
              </h3>

              <h4>Imóvel Pay</h4>

            </div>

            {/* Conteúdo em duas colunas */}

            <div className="experience-body">

              <div className="experience-summary">

                <h5>Experiência profissional</h5>

                <p className="experience-description">
                  Experiência profissional em desenvolvimento
                  Full Stack, aplicando conhecimentos de
                  programação e desenvolvimento de software,
                  com foco no aprendizado contínuo e na
                  evolução profissional.
                </p>

              </div>

              <div className="experience-activities">

                <h5>Principais atividades</h5>

                {atividades.map((atividade) => (

                  <div
                    className="activity-item"
                    key={atividade}
                  >

                    <CheckCircle size={17} />

                    <span>{atividade}</span>

                  </div>

                ))}

              </div>

            </div>

            {/* Habilidades profissionais */}

            <div className="experience-skills">

              {habilidades.map((habilidade) => (

                <span key={habilidade}>
                  {habilidade}
                </span>

              ))}

            </div>

          </article>

        </motion.div>

      </div>

    </section>

  );

}

export default Experience;