import React from 'react';
import './APropos.css';

function APropos() {
  return (
    <main className="apropos-page">
      <section className="apropos-section">
        <h2>À propos de GeekCoding4Kids</h2>
        <p>
          GeekCoding4Kids est une initiative dédiée à l'apprentissage du codage et de la programmation pour les enfants et les jeunes.
          Notre mission est de rendre l'informatique accessible, amusante et éducative pour tous, en encourageant la créativité,
          l'innovation et la collaboration.
        </p>
        <p>
          Fondée par des passionnés de technologie, GeekCoding4Kids offre des programmes de formation adaptés à différents niveaux,
          des ateliers pratiques, des projets collaboratifs et des compétitions de codage. Nous croyons que chaque enfant a le potentiel
          de devenir un codeur confiant et créatif, prêt à relever les défis du monde numérique.
        </p>
        <p>
          Rejoignez notre communauté dynamique et aidez-nous à construire un avenir meilleur pour les jeunes talents de demain !
        </p>
        <div className="valeurs-grid">
          <div className="valeur-box">
            <h4>Innovation</h4>
            <p>Nous encourageons la créativité et l'innovation dans chaque projet.</p>
          </div>
          <div className="valeur-box">
            <h4>Collaboration</h4>
            <p>Travailler ensemble pour atteindre des objectifs communs.</p>
          </div>
          <div className="valeur-box">
            <h4>Excellence</h4>
            <p>Viser la perfection dans tout ce que nous faisons.</p>
          </div>
          <div className="valeur-box">
            <h4>Inclusion</h4>
            <p>Tous les enfants sont les bienvenus, peu importe leur origine.</p>
          </div>
          <div className="valeur-box">
            <h4>Impact</h4>
            <p>Créer un impact positif sur la société et l'avenir des jeunes.</p>
          </div>
          <div className="valeur-box">
            <h4>Apprentissage</h4>
            <p>Un apprentissage continu et adapté à chaque enfant.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default APropos;
