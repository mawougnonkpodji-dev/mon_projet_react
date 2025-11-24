import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  // Gestionnaire pour les changements dans le formulaire
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};

    if (!formData.nom.trim()) newErrors.nom = 'Nom requis';
    if (!formData.email.trim()) newErrors.email = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.sujet.trim()) newErrors.sujet = 'Sujet requis';
    if (!formData.message.trim()) newErrors.message = 'Message requis';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Gestionnaire de soumission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulation de l'envoi du message
      alert(`Message envoyé avec succès ! Nous vous répondrons bientôt à ${formData.email}.`);
      console.log('Données du message :', formData);
      // Réinitialiser le formulaire
      setFormData({ nom: '', email: '', sujet: '', message: '' });
      setErrors({});
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-section">
        <h2>Contactez-nous</h2>
        <p>Vous avez des questions ? Vous souhaitez en savoir plus sur nos programmes ? N'hésitez pas à nous contacter !</p>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Informations de contact</h3>
            <div className="info-item">
              <span className="icon">📧</span>
              <div>
                <strong>Email :</strong>
                <p>contact@geekcoding4kids.com</p>
              </div>
            </div>
            <div className="info-item">
              <span className="icon">📞</span>
              <div>
                <strong>Téléphone :</strong>
                <p>+229 01 62 21 01 54</p>
              </div>
            </div>
            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <strong>Adresse :</strong>
                <p>123 Rue de la Programmation<br />75001 LOKOSSA, BENIN</p>
              </div>
            </div>
            <div className="info-item">
              <span className="icon">🕒</span>
              <div>
                <strong>Horaires :</strong>
                <p>Lundi - Vendredi : 9h - 18h<br />Samedi : 10h - 16h</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h3>Envoyez-nous un message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="nom"
                  placeholder="Votre nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                />
                {errors.nom && <span className="error">{errors.nom}</span>}
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Votre email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="sujet"
                  placeholder="Sujet"
                  value={formData.sujet}
                  onChange={handleChange}
                  required
                />
                {errors.sujet && <span className="error">{errors.sujet}</span>}
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Votre message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
                {errors.message && <span className="error">{errors.message}</span>}
              </div>
              <button type="submit" className="submit-btn">Envoyer le message</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
