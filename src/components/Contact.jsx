import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';

import {
  Mail,
  Send,
  ArrowUpRight,
  LoaderCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

import {
  FaGithub,
  FaLinkedin
} from 'react-icons/fa';

// Contatos profissionais

const email = 'rosamendes.dev@outlook.com';
const linkedin = 'https://www.linkedin.com/in/rosa-mendes-dev/';
const github = 'https://github.com/RosaMendes12';

// Configurações do EmailJS

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Estado inicial do formulário

const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
const intervaloEnvio = 60000;

const formularioInicial = {
  nome: '',
  email: '',
  assunto: '',
  mensagem: ''
};

function Contact() {

  const [form, setForm] = useState(formularioInicial);
  const [feedback, setFeedback] = useState('');
  const [tipoFeedback, setTipoFeedback] = useState('');
  const [enviando, setEnviando] = useState(false);

  const envioEmAndamento = useRef(false);
  const captchaRef = useRef(null);
  const ultimoEnvio = useRef(null);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [website, setWebsite] = useState('');

  function mostrarErro(mensagem) {
    setTipoFeedback('erro');
    setFeedback(mensagem);
  }

  const contatos = [
    {
      nome: 'E-mail',
      descricao: email,
      icon: Mail,
      link: email ? `mailto:${email}` : ''
    },
    {
      nome: 'LinkedIn',
      descricao: 'Vamos nos conectar',
      icon: FaLinkedin,
      link: linkedin
    },
    {
      nome: 'GitHub',
      descricao: 'Conheça meus projetos',
      icon: FaGithub,
      link: github
    }
  ];

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((anterior) => ({
      ...anterior,
      [name]: value
    }));

    setFeedback('');
    setTipoFeedback('');

  }

  async function handleSubmit(event) {

    event.preventDefault();

    // Impede envios simultâneos

    if (envioEmAndamento.current) return;

    setFeedback('');
    setTipoFeedback('');

    // Verifica as configurações do EmailJS

    if (!serviceId || !templateId || !publicKey || !recaptchaSiteKey) {

      setTipoFeedback('erro');

      setFeedback(
        'O serviço de envio ainda não está configurado.'
      );

      return;

    }

    // Remove espaços desnecessários

    const dadosMensagem = {
      nome: form.nome.trim(),
      email: form.email.trim(),
      assunto: form.assunto.trim(),
      mensagem: form.mensagem.trim()
    };

    // Validação dos campos

    if (
      !dadosMensagem.nome ||
      !dadosMensagem.email ||
      !dadosMensagem.assunto ||
      !dadosMensagem.mensagem
    ) {

      setTipoFeedback('erro');
      setFeedback('Preencha todos os campos.');

      return;

    }

    // Proteções complementares no navegador
    if (website.trim()) {
      mostrarErro('Não foi possível enviar a mensagem.');
      return;
    }

    if (ultimoEnvio.current !== null) {
      const restante = intervaloEnvio - (Date.now() - ultimoEnvio.current);
      if (restante > 0) {
        mostrarErro(`Aguarde ${Math.ceil(restante / 1000)} segundos antes de tentar novamente.`);
        return;
      }
    }

    if (!captchaToken) {
      mostrarErro('Confirme que você não é um robô.');
      return;
    }

    ultimoEnvio.current = Date.now();
    envioEmAndamento.current = true;
    setEnviando(true);

    try {

      await emailjs.send(
        serviceId,
        templateId,
        { ...dadosMensagem, 'g-recaptcha-response': captchaToken },
        {
          publicKey: publicKey
        }
      );

      setTipoFeedback('sucesso');

      setFeedback(
        'Mensagem enviada com sucesso! Obrigada pelo contato.'
      );

      setForm(formularioInicial);
      setWebsite('');

    } catch (error) {

      console.error('Erro completo:', error);
      console.error('Status do erro:', error.status);
      console.error('Descrição do erro:', error.text);

      setTipoFeedback('erro');

      setFeedback(
        'Não foi possível enviar sua mensagem. Tente novamente ou entre em contato por e-mail.'
      );

    } finally {

      captchaRef.current?.reset();
      setCaptchaToken(null);
      envioEmAndamento.current = false;
      setEnviando(false);

    }

  }

  return (

    <section id="contato" className="section contact">

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <span className="section-label">
          07 — Vamos conversar
        </span>

        <h2>
          Entre em <span>contato</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <div className="contact-container">

        {/* Canais de contato */}

        <motion.div
          className="contact-links"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >

          {contatos.map((contato) => {

            const Icon = contato.icon;

            const conteudo = (

              <>

                <div className="contact-icon">
                  <Icon size={23} />
                </div>

                <div className="contact-card-info">
                  <h3>{contato.nome}</h3>
                  <p>{contato.descricao}</p>
                </div>

                {contato.link && (

                  <ArrowUpRight
                    size={18}
                    className="contact-arrow"
                  />

                )}

              </>

            );

            return contato.link ? (

              <a
                key={contato.nome}
                href={contato.link}
                target={
                  contato.nome === 'E-mail'
                    ? undefined
                    : '_blank'
                }
                rel="noopener noreferrer"
                className="contact-card"
              >
                {conteudo}
              </a>

            ) : (

              <div
                key={contato.nome}
                className="contact-card"
              >
                {conteudo}
              </div>

            );

          })}

          {/* Disponibilidade profissional */}

          <div className="availability-card">

            <div className="availability-title">

              <span className="availability-dot"></span>

              <h3>Disponível para oportunidades</h3>

            </div>

            <p>
              Estou em busca de oportunidades de estágio,
              projetos e experiências profissionais na
              área de desenvolvimento de software.
            </p>

          </div>

        </motion.div>

        {/* Formulário de contato */}

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >

          <h3>Envie uma mensagem</h3>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            aria-busy={enviando}
          >

            {/* Nome e e-mail lado a lado */}

            <div className="contact-form-row">

              <div className="form-group">

                <label htmlFor="nome">Seu nome</label>

                <input
                  type="text"
                  id="nome"
                  name="nome"
                  placeholder="Digite seu nome"
                  value={form.nome}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  disabled={enviando}
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="email">Seu e-mail</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Digite seu e-mail"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  disabled={enviando}
                  required
                />

              </div>

            </div>

            {/* Assunto */}

            <div className="form-group">

              <label htmlFor="assunto">Assunto</label>

              <input
                type="text"
                id="assunto"
                name="assunto"
                placeholder="Assunto da mensagem"
                value={form.assunto}
                onChange={handleChange}
                maxLength={150}
                disabled={enviando}
                required
              />

            </div>

            {/* Mensagem */}

            <div className="form-group">

              <label htmlFor="mensagem">Mensagem</label>

              <textarea
                id="mensagem"
                name="mensagem"
                rows="3"
                placeholder="Escreva sua mensagem..."
                value={form.mensagem}
                onChange={handleChange}
                maxLength={3000}
                disabled={enviando}
                required
              />

            </div>

            {/* Campo oculto antispam */}
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Deixe este campo vazio</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            {/* Verificação reCAPTCHA */}
            <div className="contact-captcha">
              {recaptchaSiteKey ? (
                <ReCAPTCHA
                  ref={captchaRef}
                  sitekey={recaptchaSiteKey}
                  theme="dark"
                  size="normal"
                  onChange={(token) => setCaptchaToken(token)}
                  onExpired={() => {
                    setCaptchaToken(null);
                    mostrarErro('A verificação expirou. Confirme novamente.');
                  }}
                  onErrored={() => {
                    setCaptchaToken(null);
                    mostrarErro('Não foi possível carregar a verificação. Atualize a página.');
                  }}
                />
              ) : (
                <p role="status">Verificação de segurança ainda não configurada.</p>
              )}
            </div>

            {/* Botão de envio */}

            <button
              type="submit"
              className="contact-submit"
              disabled={enviando}
            >

              {enviando ? (

                <>

                  <LoaderCircle
                    size={18}
                    className="contact-loading-icon"
                  />

                  Enviando mensagem...

                </>

              ) : (

                <>

                  <Send size={18} />

                  Enviar mensagem

                </>

              )}

            </button>

            {/* Mensagens de sucesso e erro */}

            {feedback && (

              <div
                className={`contact-feedback ${tipoFeedback}`}
                role="status"
              >

                {tipoFeedback === 'sucesso' ? (

                  <CheckCircle2 size={20} />

                ) : (

                  <AlertCircle size={20} />

                )}

                <span>{feedback}</span>

              </div>

            )}

          </form>

        </motion.div>

      </div>

    </section>

  );

}

export default Contact;