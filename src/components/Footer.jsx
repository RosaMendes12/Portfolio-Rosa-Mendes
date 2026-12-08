import {
  ArrowUp,
  Mail,
  Code2,
  ChevronRight
} from 'lucide-react';

import {
  FaGithub,
  FaLinkedin
} from 'react-icons/fa';

import certificados from '../data/certificates.js';

// Contatos profissionais

const email = 'rosamendes.dev@outlook.com';
const linkedin = 'https://www.linkedin.com/in/rosa-mendes-dev/';
const github = 'https://github.com/RosaMendes12';

// Tecnologias utilizadas no portfólio

const tecnologias = [
  'React',
  'Vite',
  'JavaScript',
  'CSS3'
];

function Footer() {

  const anoAtual = new Date().getFullYear();

  const links = [
    { nome: 'Início', href: '#inicio' },
    { nome: 'Sobre mim', href: '#sobre' },
    { nome: 'Tecnologias', href: '#tecnologias' },
    { nome: 'Projetos', href: '#projetos' },
    { nome: 'Experiência', href: '#experiencia' },
    { nome: 'Formação acadêmica', href: '#formacao' },

    ...(certificados.length > 0
      ? [{ nome: 'Certificados', href: '#certificados' }]
      : []),

    { nome: 'Contato', href: '#contato' }
  ];

  function voltarAoTopo() {

    const reduzirMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduzirMovimento ? 'auto' : 'smooth'
    });

  }

  return (

    <footer className="footer">

      <div className="footer-container">

        <div className="footer-content">

          {/* Identidade profissional */}

          <div className="footer-brand">

            <a
              href="#inicio"
              className="footer-logo"
              aria-label="Ir para o início"
            >
              {'<RM />'}
            </a>

            <h3>Rosa Mendes</h3>

            <span className="footer-profession">
              Desenvolvedora Full Stack
            </span>

            <p>
              Transformando ideias em soluções através
              da tecnologia e do desenvolvimento
              de software.
            </p>

            <div className="footer-socials">

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >

                <FaGithub size={19} />

              </a>

              {linkedin && (

                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >

                  <FaLinkedin size={19} />

                </a>

              )}

              {email && (

                <a
                  href={`mailto:${email}`}
                  aria-label="E-mail"
                  title="E-mail"
                >

                  <Mail size={19} />

                </a>

              )}

            </div>

          </div>

          {/* Links de navegação */}

          <nav
            className="footer-navigation"
            aria-label="Navegação do rodapé"
          >

            <h3>Navegação</h3>

            <div className="footer-links">

              {links.map((link) => (

                <a
                  key={link.href}
                  href={link.href}
                >

                  <ChevronRight size={14} />

                  <span>{link.nome}</span>

                </a>

              ))}

            </div>

          </nav>

          {/* Tecnologias utilizadas */}

          <div className="footer-development">

            <div className="footer-development-header">

              <div className="footer-code-icon">

                <Code2 size={23} />

              </div>

              <h3>Desenvolvimento</h3>

            </div>

            <p>
              Portfólio desenvolvido com tecnologias
              modernas e boas práticas de programação.
            </p>

            <div className="footer-technologies">

              {tecnologias.map((tecnologia) => (

                <span key={tecnologia}>
                  {tecnologia}
                </span>

              ))}

            </div>

          </div>

        </div>

        {/* Direitos autorais */}

        <div className="footer-bottom">

          <div className="footer-copyright">

            <p>
              © {anoAtual} Rosa Mendes.
              Todos os direitos reservados.
            </p>

          </div>

          <button
            type="button"
            className="back-to-top"
            onClick={voltarAoTopo}
          >

            <ArrowUp size={16} />

            Voltar ao topo

          </button>

        </div>

      </div>

    </footer>

  );

}

export default Footer;