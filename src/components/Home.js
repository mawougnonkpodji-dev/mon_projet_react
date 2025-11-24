import React, { useState, useEffect } from 'react';
import './Home.css';
import image1 from '../css/WhatsApp Image 2025-10-22 à 00.21.12_1131f6d1.jpg';
import image2 from '../css/WhatsApp Image 2025-10-22 à 00.21.14_d3f9f495.jpg';

function Home() {
  const [stats] = useState({ membres: 500, pays: 4, insertion: 95, evenements: 20 });
  const [testimonials] = useState([
    { id: 1, nom: 'Lucas', texte: "J'adore coder maintenant ! GeekCoding4Kids m'a appris à créer des jeux et des apps. C'est trop fun !" },
    { id: 2, nom: 'Mère de Thomas', texte: "Mon fils a gagné en confiance grâce aux ateliers. Il est maintenant passionné par la programmation." },
    { id: 3, nom: 'Emma', texte: "Les mentors sont super ! J'ai appris à faire des robots avec Arduino. Je veux devenir ingénieur." },
    { id: 4, nom: 'Père de Sophie', texte: "GeekCoding4Kids a transformé l'intérêt de ma fille pour la tech en une vraie passion. Merci !" }
  ]);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ titre: "", contenu: "" });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-slide testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000); // Change every 4 seconds
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Simulate loading posts (in real app, use axios)
  useEffect(() => {
    // Mock posts
    setPosts([
      { id: 1, titre: "Bienvenue à tous !", contenu: "Partagez vos projets ici.", auteur: { nom: "Admin" }, dateCreation: "2023-01-01" }
    ]);
  }, []);



  // Soumettre une nouvelle publication
  function handleSubmit(e) {
    e.preventDefault();
    const post = {
      id: posts.length + 1,
      titre: newPost.titre,
      contenu: newPost.contenu,
      auteur: { nom: "Utilisateur" },
      dateCreation: new Date().toISOString().split('T')[0]
    };
    setPosts([post, ...posts]);
    setNewPost({ titre: "", contenu: "" });
  }

  return (
    <main className="home">
      <section className="slideshow">
        <img src={image1} alt="Image 1" className="slide slide1" />
        <img src={image2} alt="Image 2" className="slide slide3" />
        <div className="overlay">
          <h2>Bienvenue dans le programme GeekCoding4Kids !</h2>
        </div>
      </section>
      <div className="sections-slideshow">
        <section className="presentation slide-section slide1">
          <h2>Présentation de la communauté</h2>
          <p>Bienvenue dans notre programme GeekCoding4Kids ! Nous offrons un apprentissage du codage pour les enfants et les jeunes. Notre programme rassemble des passionnés de technologie, des éducateurs et des mentors qui partagent une vision commune : rendre l'informatique accessible et amusante pour tous.</p>
        </section>
        <section className="opportunites slide-section slide2">
          <h2>Description des opportunités</h2>
          <p>Avec GeekCoding4Kids, nous offrons de nombreuses opportunités pour nos enfants qui ne sont que les jeunes talents de demain : initiations à l'électronique programmable , projets collaboratifs, compétitions de codage et bien plus. Rejoignez-nous pour développer le génie de nos enfants, construire des projets innovants et les connecter avec une communauté dynamique.</p>
        </section>
        <section className="formation slide-section slide3">
          <h2>Mise en avant du programme de formation</h2>
          <p>Notre programme de formation est conçu pour guider les apprenants du débutant à un niveau expert. Avec des cours interactifs, des ateliers pratiques et un suivi personnalisé, vous apprendrez les langages de programmation essentiels pour l'arduino, le développement web, les algorithmes et bien plus. Préparez-vous à devenir un codeur confiant et créatif !</p>
        </section>
      </div>
      <section className="community-section">
        <h2>Réseau & communauté</h2>
        <div className="community-content">
          <div className="statistiques">
            <h3>Statistiques</h3>
            <div className="chart-container">
              <svg width="400" height="200" viewBox="0 0 400 200">
                <rect x="50" y="150" width="50" height="50" fill="#4CAF50" />
                <text x="75" y="145" textAnchor="middle" fontSize="12">Membres</text>
                <text x="75" y="165" textAnchor="middle" fontSize="10">500+</text>

                <rect x="120" y="120" width="50" height="80" fill="#2196F3" />
                <text x="145" y="115" textAnchor="middle" fontSize="12">Pays</text>
                <text x="145" y="135" textAnchor="middle" fontSize="10">4</text>

                <rect x="190" y="100" width="50" height="100" fill="#FF9800" />
                <text x="215" y="95" textAnchor="middle" fontSize="12">Insertion</text>
                <text x="215" y="115" textAnchor="middle" fontSize="10">95%</text>

                <rect x="260" y="130" width="50" height="70" fill="#E91E63" />
                <text x="285" y="125" textAnchor="middle" fontSize="12">Événements</text>
                <text x="285" y="145" textAnchor="middle" fontSize="10">20+</text>
              </svg>
            </div>
          </div>
          <div className="temoignages">
            <h3>Témoignages d’anciens participants</h3>
            <div className="temoignages-slider">
              {testimonials.map((t, index) => (
                <div key={t.id} className={`temoignage-slide ${index === currentTestimonial ? 'active' : ''}`}>
                  <p>"{t.texte}"</p>
                  <cite>- {t.nom}</cite>
                </div>
              ))}
            </div>
          </div>
          <div className="valeurs">
            <h3>Présentation des valeurs fondamentales</h3>
            <div className="valeurs-grid">
              <div className="valeur-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="orange">
                  <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zM12 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
                </svg>
                <h4>Innovation</h4>
                <p>Nous encourageons la créativité et l'innovation dans chaque projet.</p>
              </div>
              <div className="valeur-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="orange">
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.75 1.75 0 0 0 18.3 7.76L15 9.56V21H9V9a3 3 0 0 0-3-3H5.5c-.59 0-1.08.51-1 1.1l.9 6.45A3 3 0 0 0 8.5 16H9v5H1v2h15z"/>
                </svg>
                <h4>Collaboration</h4>
                <p>Travailler ensemble pour atteindre des objectifs communs.</p>
              </div>
              <div className="valeur-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="orange">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <h4>Excellence</h4>
                <p>Viser la perfection dans tout ce que nous faisons.</p>
              </div>
              <div className="valeur-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="orange">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <h4>Inclusion</h4>
                <p>Tous les enfants sont les bienvenus, peu importe leur origine.</p>
              </div>
              <div className="valeur-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="orange">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
                <h4>Impact</h4>
                <p>Créer un impact positif sur la société et l'avenir des jeunes.</p>
              </div>
              <div className="valeur-box">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="orange">
                  <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
                </svg>
                <h4>Apprentissage</h4>
                <p>Un apprentissage continu et adapté à chaque enfant.</p>
              </div>
            </div>
          </div>
          <div className="temoignages">
            <h3>Témoignages</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Titre"
                value={newPost.titre}
                onChange={e => setNewPost({...newPost, titre: e.target.value})}
                required
              />
              <textarea
                placeholder="Votre message"
                value={newPost.contenu}
                onChange={e => setNewPost({...newPost, contenu: e.target.value})}
                required
              />
              <button type="submit">Publier</button>
            </form>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
