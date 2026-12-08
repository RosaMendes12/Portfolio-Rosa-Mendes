import { useState, useEffect } from 'react';

import {
  Home,
  User,
  Code2,
  BriefcaseBusiness,
  Mail,
  Menu,
  X
} from 'lucide-react';

const links = [
  { nome: 'Início', href: '#inicio', Icon: Home },
  { nome: 'Sobre', href: '#sobre', Icon: User },
  { nome: 'Projetos', href: '#projetos', Icon: Code2 },
  { nome: 'Experiência', href: '#experiencia', Icon: BriefcaseBusiness },
  { nome: 'Contato', href: '#contato', Icon: Mail }
];

function Navbar() {

  const [menuAberto, setMenuAberto] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState('#inicio');

  useEffect(() => {

    const identificarSecao = () => {

      const posicaoScroll = window.scrollY + 160;

      let secaoAtual = '#inicio';

      links.forEach(({ href }) => {

        const secao = document.querySelector(href);

        if (secao && secao.offsetTop <= posicaoScroll) {
          secaoAtual = href;
        }

      });

      const finalDaPagina =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

      if (finalDaPagina) {
        secaoAtual = '#contato';
      }

      setSecaoAtiva(secaoAtual);

    };

    window.addEventListener(
      'scroll',
      identificarSecao,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      identificarSecao
    );

    identificarSecao();

    return () => {

      window.removeEventListener(
        'scroll',
        identificarSecao
      );

      window.removeEventListener(
        'resize',
        identificarSecao
      );

    };

  }, []);

  useEffect(() => {

    const fecharComEsc = (event) => {

      if (event.key === 'Escape') {
        setMenuAberto(false);
      }

    };

    window.addEventListener('keydown', fecharComEsc);

    return () => {
      window.removeEventListener('keydown', fecharComEsc);
    };

  }, []);

  const navegarParaSecao = (href) => {

    setSecaoAtiva(href);
    setMenuAberto(false);

  };

  return (

    <header className="navbar">

      <a
        href="#inicio"
        className="logo"
        aria-label="Voltar ao início"
        onClick={() => navegarParaSecao('#inicio')}
      >
        &lt;RM /&gt;
      </a>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuAberto}
        aria-controls="nav-links"
      >

        {menuAberto ? (
          <X size={25} />
        ) : (
          <Menu size={25} />
        )}

      </button>

      <nav
        id="nav-links"
        className={`nav-links ${menuAberto ? 'ativo' : ''}`}
        aria-label="Navegação principal"
      >

        {links.map(({ nome, href, Icon }) => (

          <a
            key={href}
            href={href}
            className={
              secaoAtiva === href ? 'link-ativo' : ''
            }
            aria-current={
              secaoAtiva === href ? 'location' : undefined
            }
            onClick={() => navegarParaSecao(href)}
          >

            <Icon size={17} />

            <span>{nome}</span>

          </a>

        ))}

      </nav>

    </header>

  );

}

export default Navbar;