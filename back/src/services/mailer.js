import nodemailer from 'nodemailer';
import 'dotenv/config';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
const port = Number(SMTP_PORT) || 587;

export const transporter =
    SMTP_HOST && SMTP_USER && SMTP_PASS
        ? nodemailer.createTransport({
              host: SMTP_HOST,
              port,
              secure: port === 465,
              auth: {
                  user: SMTP_USER,
                  pass: SMTP_PASS,
              },
          })
        : null;

if (transporter) {
    transporter
        .verify()
        .then(() => {
            console.log('Servicio de correo verificado');
        })
        .catch((err) => {
            console.warn(
                'Aviso correo: no se pudo verificar el transporte SMTP:',
                err.message
            );
        });
}
