import "./Contact.css";

function Contact() {
  return (
    <section className="panel contact">
      <h1>Contact</h1>
      <p>Pour toute information, contactez-nous.</p>

      <div className="contact-infos">
        <p><strong>Adresse :</strong> Campus Universitaire BP 05, Mahdia, Tunisie</p>
        <p><strong>Email :</strong> isima@isima.rnu.tn</p>
        <p><strong>Téléphone :</strong> +216 73 683 100</p>
        <p><strong>Fax :</strong> +216 73 683 120</p>
      </div>

      <a className="btn-link" href="https://isima.rnu.tn/fr" target="_blank" rel="noreferrer">
        Site officiel de l'ISIMA
      </a>
    </section>
  );
}

export default Contact;