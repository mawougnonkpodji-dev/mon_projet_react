import React, { useState } from 'react';
import '../css/Inscription.css';

function Inscription() {
  const [parentForm, setParentForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    motDePasse: ''
  });
  const [enfants, setEnfants] = useState([{
    nom: '',
    prenom: '',
    age: '',
    ecole: '',
    classe: ''
  }]);
  const [captcha, setCaptcha] = useState(false);
  const [rgpd, setRgpd] = useState(false);
  const [errors, setErrors] = useState({});

  // Validation du mot de passe fort
  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSymbols = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSymbols;
  };

  // Gestionnaire pour ajouter un enfant
  const addEnfant = () => {
    setEnfants([...enfants, { nom: '', prenom: '', age: '', ecole: '', classe: '' }]);
  };

  // Gestionnaire pour supprimer un enfant
  const removeEnfant = (index) => {
    if (enfants.length > 1) {
      setEnfants(enfants.filter((_, i) => i !== index));
    }
  };

  // Gestionnaire pour les changements dans le formulaire parent
  const handleParentChange = (e) => {
    setParentForm({ ...parentForm, [e.target.name]: e.target.value });
  };

  // Gestionnaire pour les changements dans les formulaires enfants
  const handleEnfantChange = (index, e) => {
    const newEnfants = [...enfants];
    newEnfants[index][e.target.name] = e.target.value;
    setEnfants(newEnfants);
  };

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};

    // Validation parent
    if (!parentForm.nom.trim()) newErrors.parentNom = 'Nom requis';
    if (!parentForm.prenom.trim()) newErrors.parentPrenom = 'Prénom requis';
    if (!parentForm.email.trim()) newErrors.parentEmail = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(parentForm.email)) newErrors.parentEmail = 'Email invalide';
    if (!validatePassword(parentForm.motDePasse)) newErrors.motDePasse = 'Mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un symbole';

    // Validation enfants
    enfants.forEach((enfant, index) => {
      if (!enfant.nom.trim()) newErrors[`enfant${index}Nom`] = 'Nom requis';
      if (!enfant.prenom.trim()) newErrors[`enfant${index}Prenom`] = 'Prénom requis';
      if (!enfant.age || enfant.age < 6 || enfant.age > 18) newErrors[`enfant${index}Age`] = 'Âge entre 6 et 18 ans requis';
      if (!enfant.ecole.trim()) newErrors[`enfant${index}Ecole`] = 'École requise';
      if (!enfant.classe.trim()) newErrors[`enfant${index}Classe`] = 'Classe requise';
    });

    if (!captcha) newErrors.captcha = 'Veuillez confirmer que vous n\'êtes pas un robot';
    if (!rgpd) newErrors.rgpd = 'Consentement RGPD requis';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Gestionnaire de soumission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulation de l'envoi d'email
      alert(`Inscription réussie ! Un email de confirmation a été envoyé à ${parentForm.email}.`);
      console.log('Données d\'inscription :', { parent: parentForm, enfants, captcha, rgpd });
      // Réinitialiser le formulaire
      setParentForm({ nom: '', prenom: '', email: '', motDePasse: '' });
      setEnfants([{ nom: '', prenom: '', age: '', ecole: '', classe: '' }]);
      setCaptcha(false);
      setRgpd(false);
      setErrors({});
    }
  };

  return (
    <main className="inscription-page">
      <section className="inscription-section">
        <h2>Inscription</h2>
        <form onSubmit={handleSubmit} className="inscription-form">
          <div className="form-group">
            <h3>Informations du parent</h3>
            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={parentForm.nom}
              onChange={handleParentChange}
              required
            />
            {errors.parentNom && <span className="error">{errors.parentNom}</span>}
            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={parentForm.prenom}
              onChange={handleParentChange}
              required
            />
            {errors.parentPrenom && <span className="error">{errors.parentPrenom}</span>}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={parentForm.email}
              onChange={handleParentChange}
              required
            />
            {errors.parentEmail && <span className="error">{errors.parentEmail}</span>}
            <input
              type="password"
              name="motDePasse"
              placeholder="Mot de passe"
              value={parentForm.motDePasse}
              onChange={handleParentChange}
              required
            />
            {errors.motDePasse && <span className="error">{errors.motDePasse}</span>}
          </div>
          {enfants.map((enfant, index) => (
            <div key={index} className="form-group enfant-group">
              <h3>Informations de l'enfant {index + 1}</h3>
              <input
                type="text"
                name="nom"
                placeholder="Nom"
                value={enfant.nom}
                onChange={(e) => handleEnfantChange(index, e)}
                required
              />
              {errors[`enfant${index}Nom`] && <span className="error">{errors[`enfant${index}Nom`]}</span>}
              <input
                type="text"
                name="prenom"
                placeholder="Prénom"
                value={enfant.prenom}
                onChange={(e) => handleEnfantChange(index, e)}
                required
              />
              {errors[`enfant${index}Prenom`] && <span className="error">{errors[`enfant${index}Prenom`]}</span>}
              <input
                type="number"
                name="age"
                placeholder="Âge"
                value={enfant.age}
                onChange={(e) => handleEnfantChange(index, e)}
                min="6"
                max="18"
                required
              />
              {errors[`enfant${index}Age`] && <span className="error">{errors[`enfant${index}Age`]}</span>}
              <input
                type="text"
                name="ecole"
                placeholder="École"
                value={enfant.ecole}
                onChange={(e) => handleEnfantChange(index, e)}
                required
              />
              {errors[`enfant${index}Ecole`] && <span className="error">{errors[`enfant${index}Ecole`]}</span>}
              <input
                type="text"
                name="classe"
                placeholder="Classe"
                value={enfant.classe}
                onChange={(e) => handleEnfantChange(index, e)}
                required
              />
              {errors[`enfant${index}Classe`] && <span className="error">{errors[`enfant${index}Classe`]}</span>}
              {enfants.length > 1 && (
                <button type="button" onClick={() => removeEnfant(index)} className="remove-enfant-btn">Supprimer cet enfant</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addEnfant} className="add-enfant-btn">Ajouter un enfant</button>
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={captcha}
                onChange={(e) => setCaptcha(e.target.checked)}
              />
              Je ne suis pas un robot
            </label>
            {errors.captcha && <span className="error">{errors.captcha}</span>}
          </div>
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={rgpd}
                onChange={(e) => setRgpd(e.target.checked)}
              />
              J'accepte la politique RGPD
            </label>
            {errors.rgpd && <span className="error">{errors.rgpd}</span>}
          </div>
          <button type="submit" className="submit-btn">S'inscrire</button>
        </form>
      </section>
    </main>
  );
}

export default Inscription;
