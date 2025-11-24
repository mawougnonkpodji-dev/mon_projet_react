import React, { useState } from 'react';
import './Evenements.css';
import Inscription from './Inscription';
import arduinoImage from '../css/arduino_enfan_b.jpeg';
import codagImage from '../css/codag_b.webp';
import portesImage from '../css/portes.jpg';
import hackathonnImage from '../css/hackatonn.jpeg';

function Evenements() {
  const [showInscription, setShowInscription] = useState(false);

  const events = [
    {
      id: 1,
      titre: "Atelier Initiation Arduino",
      date: "2026-07-15",
      lieu: "Bénilab, Lokossa",
      description: "Découvrez les bases de l'électronique programmable avec Arduino. Idéal pour les débutants !",
      image: arduinoImage
    },
    {
      id: 2,
      titre: "Compétition de Codage Junior",
      date: "2026-08-10",
      lieu: "Hôtel Kenil, Lokossa",
      description: "Mettez vos compétences à l'épreuve dans cette compétition amicale de programmation.",
      image: codagImage
    },
    {
      id: 3,
      titre: "Journée Portes Ouvertes",
      date: "2026-08-20",
      lieu: "Bénilab, Lokossa",
      description: "Venez découvrir nos installations et rencontrer nos mentors lors de cette journée spéciale.",
      image: portesImage
    },
    {
      id: 4,
      titre: "Hackathon Famille",
      date: "2024-05-20",
      lieu: "Espace Vert, Bénilab Lokossa",
      description: "Un hackathon où parents et enfants codent ensemble pour créer des projets fun !",
      image: hackathonnImage
    }
  ];

  return (
    <main className="evenements-page">
      {showInscription ? (
        <Inscription />
      ) : (
        <section className="evenements-section">
          <h2>Événements à venir</h2>
          <p>Découvrez nos prochains ateliers, compétitions et événements spéciaux. Rejoignez-nous pour apprendre, créer et vous amuser !</p>
          <div className="events-grid">
            {events.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-image">
                  <img src={event.image} alt={event.titre} />
                </div>
                <div className="event-content">
                  <h3>{event.titre}</h3>
                  <p className="event-date">📅 {new Date(event.date).toLocaleDateString('fr-FR')}</p>
                  <p className="event-lieu">📍 {event.lieu}</p>
                  <p className="event-description">{event.description}</p>
                  <button className="event-btn" onClick={() => setShowInscription(true)}>S'inscrire</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Evenements;
