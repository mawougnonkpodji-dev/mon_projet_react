import React, { useState } from 'react';
import './Connexion.css';

function Connexion() {
  const [formData, setFormData] = useState({
    email: '',
    motDePasse: ''
  });
  const [errors, setErrors] = useState({});

  // Gestionnaire pour les changements dans le formulaire
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) newErrors.email = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';

    if (!formData.motDePasse.trim()) newErrors.motDePasse = 'Mot de passe requis';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Gestionnaire de soumission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulation de la connexion
      alert(`Connexion réussie pour ${formData.email}.`);
      console.log('Données de connexion :', formData);
      // Réinitialiser le formulaire
      setFormData({ email: '', motDePasse: '' });
      setErrors({});
    }
  };

  return (
    <main className="connexion-page">
      <section className="connexion-section">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} className="connexion-form">
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <input
              type="password"
              name="motDePasse"
              placeholder="Mot de passe"
              value={formData.motDePasse}
              onChange={handleChange}
              required
            />
            {errors.motDePasse && <span className="error">{errors.motDePasse}</span>}
          </div>
          <button type="submit" className="submit-btn">Se connecter</button>
        </form>
      </section>
    </main>
  );
}

export default Connexion;
