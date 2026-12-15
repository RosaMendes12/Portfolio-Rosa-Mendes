
import { useRef, useState } from 'react';

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Monitor,
  X
} from 'lucide-react';

import './ProjectGallery.css';

function ProjectGallery({ projeto }) {
  const imagens = projeto.imagens?.length
    ? projeto.imagens
    : projeto.imagem
      ? [
          {
            src: projeto.imagem,
            legenda: projeto.nome
          }
        ]
      : [];

  const [indiceAtual, setIndiceAtual] = useState(0);
  const [imagensComErro, setImagensComErro] = useState([]);

  const dialogRef = useRef(null);

  const totalImagens = imagens.length;
  const imagemAtual = imagens[indiceAtual];

  function imagemAnterior() {
    setIndiceAtual((indice) =>
      (indice - 1 + totalImagens) % totalImagens
    );
  }

  function proximaImagem() {
    setIndiceAtual((indice) =>
      (indice + 1) % totalImagens
    );
  }

  function registrarErro(src) {
    setImagensComErro((anteriores) =>
      anteriores.includes(src)
        ? anteriores
        : [...anteriores, src]
    );
  }

  function abrirImagem() {
    dialogRef.current?.showModal();
  }

  function fecharImagem() {
    dialogRef.current?.close();
  }

  function navegarComTeclado(evento) {
    if (totalImagens <= 1) return;

    if (evento.key === 'ArrowLeft') {
      evento.preventDefault();
      imagemAnterior();
    }

    if (evento.key === 'ArrowRight') {
      evento.preventDefault();
      proximaImagem();
    }
  }

  function renderizarImagem() {
    if (
      !imagemAtual ||
      imagensComErro.includes(imagemAtual.src)
    ) {
      return (
        <div className="pg-placeholder">
          <Monitor size={48} />
          <span>Imagem indisponível</span>
        </div>
      );
    }

    return (
      <img
        src={imagemAtual.src}
        alt={`${projeto.nome} — ${imagemAtual.legenda}`}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={() => registrarErro(imagemAtual.src)}
      />
    );
  }

  return (
    <div
      className="pg-gallery"
      aria-label={`Galeria de ${projeto.nome}`}
      onKeyDown={navegarComTeclado}
    >
      <div className="pg-viewport">

        <button
          type="button"
          className="pg-image-button"
          onClick={abrirImagem}
          disabled={
            !imagemAtual ||
            imagensComErro.includes(imagemAtual.src)
          }
          aria-label="Ampliar imagem do projeto"
        >
          {renderizarImagem()}
        </button>

        <span className="pg-category">
          {projeto.categoria}
        </span>

        {totalImagens > 0 && (
          <span className="pg-counter">
            {indiceAtual + 1} / {totalImagens}
          </span>
        )}

        {totalImagens > 1 && (
          <>
            <button
              type="button"
              className="pg-arrow pg-arrow-left"
              onClick={imagemAnterior}
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              className="pg-arrow pg-arrow-right"
              onClick={proximaImagem}
              aria-label="Próxima imagem"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {imagemAtual &&
          !imagensComErro.includes(imagemAtual.src) && (
            <button
              type="button"
              className="pg-expand"
              onClick={abrirImagem}
              aria-label="Visualizar imagem ampliada"
              title="Ampliar imagem"
            >
              <Maximize2 size={18} />
            </button>
          )}

      </div>

      {imagemAtual && (
        <div className="pg-footer">

          <span
            className="pg-caption"
            aria-live="polite"
          >
            {imagemAtual.legenda}
          </span>

          {totalImagens > 1 && (
            <div className="pg-indicators">

              {imagens.map((imagem, indice) => (
                <button
                  key={imagem.src}
                  type="button"
                  className={`pg-dot ${
                    indice === indiceAtual
                      ? 'pg-dot-active'
                      : ''
                  }`}
                  onClick={() => setIndiceAtual(indice)}
                  aria-label={`Visualizar ${imagem.legenda}`}
                  aria-pressed={indice === indiceAtual}
                />
              ))}

            </div>
          )}

        </div>
      )}

      <dialog
        ref={dialogRef}
        className="pg-modal"
        aria-label={`Imagens ampliadas de ${projeto.nome}`}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) {
            fecharImagem();
          }
        }}
      >
        <div className="pg-modal-content">

          <div className="pg-modal-header">

            <div>
              <h3>{projeto.nome}</h3>

              <p aria-live="polite">
                {imagemAtual?.legenda}
              </p>
            </div>

            <button
              type="button"
              className="pg-close"
              onClick={fecharImagem}
              aria-label="Fechar imagem ampliada"
              autoFocus
            >
              <X size={24} />
            </button>

          </div>

          <div className="pg-modal-image">
            {renderizarImagem()}
          </div>

          {totalImagens > 1 && (
            <div className="pg-modal-navigation">

              <button
                type="button"
                onClick={imagemAnterior}
                aria-label="Imagem anterior"
              >
                <ChevronLeft size={22} />
                Anterior
              </button>

              <span aria-live="polite">
                {indiceAtual + 1} / {totalImagens}
              </span>

              <button
                type="button"
                onClick={proximaImagem}
                aria-label="Próxima imagem"
              >
                Próxima
                <ChevronRight size={22} />
              </button>

            </div>
          )}

        </div>
      </dialog>

    </div>
  );
}

export default ProjectGallery;
