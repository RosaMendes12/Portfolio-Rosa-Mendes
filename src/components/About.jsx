import { motion } from 'framer-motion';

import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Target
} from 'lucide-react';

const informacoes = [
  {
    Icon: GraduationCap,
    titulo: 'Ciência da Computação',
    descricao: 'IBMR — Graduação em andamento'
  },
  {
    Icon: BriefcaseBusiness,
    titulo: 'Desenvolvimento Full Stack',
    descricao: 'Experiência profissional como estagiária'
  },
  {
    Icon: Code2,
    titulo: 'Desenvolvimento Web',
    descricao: 'Front-end e Back-end'
  },
  {
    Icon: Target,
    titulo: 'Objetivo profissional',
    descricao: 'Crescimento na área de tecnologia'
  }
];

const habilidades = [
  'Proatividade',
  'Comunicação',
  'Trabalho em equipe',
  'Organização',
  'Aprendizado contínuo'
];

function About() {

  return (

    <section id="sobre" className="section about">

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <span className="section-label">
          01 — Conheça minha trajetória
        </span>

        <h2>
          Sobre <span>mim</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <div className="about-container">

        {/* Apresentação pessoal */}

        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <h3>
            Tecnologia, aprendizado e novos desafios.
          </h3>

          <p>
            Sou estudante de Ciência da Computação
            pela IBMR e tenho experiência profissional
            como estagiária em Desenvolvimento Full Stack.
          </p>

          <p>
            Antes de ingressar na área de tecnologia,
            trabalhei com gestão de pessoas e Departamento
            Pessoal, desenvolvendo habilidades de comunicação,
            liderança, organização e trabalho em equipe.
          </p>

          <p>
            Minha transição para a tecnologia surgiu da
            vontade de aprender, solucionar problemas e
            transformar ideias em soluções reais. Atualmente,
            busco aprimorar meus conhecimentos, participar
            de projetos desafiadores e crescer profissionalmente
            na área de desenvolvimento de software.
          </p>

          <div className="soft-skills">

            {habilidades.map((habilidade) => (

              <span key={habilidade}>
                {habilidade}
              </span>

            ))}

          </div>

        </motion.div>

        {/* Cartões informativos */}

        <div className="about-cards">

          {informacoes.map(
            ({ Icon, titulo, descricao }, index) => (

              <motion.article
                className="about-card"
                key={titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}
              >

                <div className="about-icon">
                  <Icon size={25} />
                </div>

                <div className="about-card-content">

                  <h4>{titulo}</h4>

                  <p>{descricao}</p>

                </div>

              </motion.article>

            )
          )}

        </div>

      </div>

    </section>

  );

}

export default About;