import { useState, useEffect } from 'react';

import {
  motion,
  useReducedMotion
} from 'framer-motion';

import {
  Mail,
  ArrowRight,
  ChevronDown,
  UserRound
} from 'lucide-react';

import {
  FaGithub as Github,
  FaLinkedin as Linkedin
} from 'react-icons/fa';

// Frases do efeito de digitação

const frases = [
  'Desenvolvedora Full Stack',
  'Estudante de Ciência da Computação',
  'Apaixonada por Tecnologia'
];

function Hero() {

  const [texto, setTexto] = useState('');
  const [indice, setIndice] = useState(0);
  const [apagando, setApagando] = useState(false);

  const [fotoDisponivel, setFotoDisponivel] = useState(true);

  const reduzirMovimento = useReducedMotion();

  // Efeito de digitação

  useEffect(() => {

    if (reduzirMovimento) return;

    const fraseAtual = frases[indice];

    let velocidade = apagando ? 40 : 80;

    if (!apagando && texto === fraseAtual) {
      velocidade = 2000;
    }

    if (apagando && texto === '') {
      velocidade = 300;
    }

    const timer = setTimeout(() => {

      if (!apagando && texto === fraseAtual) {

        setApagando(true);

      } else if (apagando && texto === '') {

        setApagando(false);

        setIndice((anterior) =>
          (anterior + 1) % frases.length
        );

      } else {

        setTexto(
          fraseAtual.substring(
            0,
            texto.length + (apagando ? -1 : 1)
          )
        );

      }

    }, velocidade);

    return () => clearTimeout(timer);

  }, [texto, indice, apagando, reduzirMovimento]);

  return (

    <section id="inicio" className="hero">

      <div className="hero-container">

        {/* Apresentação profissional */}

        <motion.div
          className="hero-content"
          initial={
            reduzirMovimento
              ? false
              : { opacity: 0, y: 25 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduzirMovimento ? 0 : 0.6
          }}
        >

          <div className="availability">

            <span className="status-dot"></span>

            Disponível para oportunidades

          </div>

          <p className="hero-greeting">
            Olá, eu sou
          </p>

          <h1 className="hero-name">
            Rosa <span>Mendes</span>
          </h1>

          {/* Efeito de digitação */}

          <h2 className="typing-text">

            <span
              className="typing-reserve"
              aria-hidden="true"
            >
              Estudante de Ciência da Computação
              <span>|</span>
            </span>

            <span
              className="typing-visible"
              aria-hidden="true"
            >

              {reduzirMovimento ? frases[0] : texto}

              {!reduzirMovimento && (
                <span className="typing-cursor">
                  |
                </span>
              )}

            </span>

            <span className="sr-only">
              Desenvolvedora Full Stack
            </span>

          </h2>

          {/* Descrição profissional */}

          <p className="hero-description">
            Estudante de Ciência da Computação,
            apaixonada por tecnologia, inovação
            e desenvolvimento de software.
            Busco transformar ideias em soluções
            que facilitem a vida das pessoas.
          </p>

          {/* Botão de projetos */}

          <div className="hero-buttons">

            <a
              href="#projetos"
              className="btn-primary"
            >

              Meus projetos

              <ArrowRight size={18} />

            </a>

          </div>

          {/* Redes profissionais */}

          <div className="social-links">

            <a
              href="https://github.com/RosaMendes12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >

              <Github size={22} />

            </a>

            <a
              href="https://www.linkedin.com/in/rosa-mendes-dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >

              <Linkedin size={22} />

            </a>

            <a
              href="mailto:rosamendes.dev@outlook.com"
              aria-label="E-mail"
              title="E-mail"
            >

              <Mail size={22} />

            </a>

          </div>

        </motion.div>

        {/* Foto profissional */}

        <motion.div
          className="hero-image-area"
          initial={
            reduzirMovimento
              ? false
              : { opacity: 0, scale: 0.92 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduzirMovimento ? 0 : 0.7
          }}
        >

          <div
            className="profile-glow"
            aria-hidden="true"
          ></div>

          <div className="profile-frame">

            {fotoDisponivel ? (

              <img
                src="/images/perfil.jpg"
                alt="Foto profissional de Rosa Mendes"
                className="profile-image"
                fetchPriority="high"
                onError={() => setFotoDisponivel(false)}
              />

            ) : (

              <div
                className="profile-fallback"
                role="img"
                aria-label="Foto de perfil indisponível"
              >

                <UserRound size={90} />

              </div>

            )}

          </div>

          <div className="developer-badge">

            <span>&lt;/&gt;</span>

            Full Stack Developer

          </div>

        </motion.div>

      </div>

      {/* Indicador de rolagem */}

      <a href="#sobre" className="scroll-indicator">

        Explore meu portfólio

        <ChevronDown size={22} />

      </a>

    </section>

  );

}

export default Hero;