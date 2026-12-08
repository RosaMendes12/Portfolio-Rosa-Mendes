import { motion } from 'framer-motion';

import {
  Award,
  Clock,
  CalendarDays,
  FileText
} from 'lucide-react';

import certificados from '../data/certificates.js';

function Certificates() {

  if (certificados.length === 0) {
    return null;
  }

  return (

    <section
      id="certificados"
      className="section certificates"
    >

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <span className="section-label">
          06 — Aprendizado contínuo
        </span>

        <h2>
          Cursos e <span>certificados</span>
        </h2>

        <div className="section-line"></div>

      </motion.div>

      <div className="certificates-grid">

        {certificados.map((certificado, index) => (

          <motion.article
            className="certificate-card"
            key={certificado.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: (index % 3) * 0.08
            }}
          >

            {/* Cabeçalho do certificado */}

            <div className="certificate-header">

              <div className="certificate-icon">
                <Award size={28} />
              </div>

              <div className="certificate-title">

                <h3>{certificado.nome}</h3>

                <h4>{certificado.instituicao}</h4>

              </div>

            </div>

            {/* Informações complementares */}

            {(certificado.cargaHoraria || certificado.ano) && (

              <div className="certificate-details">

                {certificado.cargaHoraria && (

                  <div>
                    <Clock size={16} />

                    <span>
                      {certificado.cargaHoraria}
                    </span>
                  </div>

                )}

                {certificado.ano && (

                  <div>
                    <CalendarDays size={16} />

                    <span>{certificado.ano}</span>
                  </div>

                )}

              </div>

            )}

            {/* Visualização do certificado */}

            {certificado.arquivo && (

              <div className="certificate-actions">

                <a
                  href={certificado.arquivo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline certificate-button"
                >

                  <FileText size={17} />

                  Ver certificado

                </a>

              </div>

            )}

          </motion.article>

        ))}

      </div>

    </section>

  );

}

export default Certificates;