const { sendEmail } = require("../utils/mailer");

exports.createPreorder = async (req, res) => {
  try {
    const { projectId, name, email, company, message } = req.body;

    const to = process.env.CONTACT_EMAIL; // a quién le llega
    const from = process.env.MAIL_FROM; // dominio verificado en Resend
    const subject = `Nuevo interés de proyecto futuro: ${projectId}`;
    const html = `
      <h2>Nuevo interés en proyecto futuro</h2>
      <p><b>Proyecto:</b> ${projectId}</p>
      <p><b>Nombre:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Empresa:</b> ${company || "-"}</p>
      <p><b>Mensaje:</b> ${message || "-"}</p>
    `;

    await sendEmail({ from, to, subject, html });

    return res.json({ ok: true, msg: "Correo enviado correctamente" });
  } catch (err) {
    console.error("❌ Error en createPreorder:", err);
    return res
      .status(500)
      .json({ ok: false, error: "No se pudo enviar el correo" });
  }
};
