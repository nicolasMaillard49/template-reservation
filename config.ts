// ============================================================
// CONFIG — Personnalisez ce fichier pour adapter le template
// ============================================================

export const config = {
  // Informations de base
  nom: "Salon Emma",
  metier: "Coiffeur",
  slogan: "Sublimez vos cheveux avec expertise et passion",
  email: "contact@salon-emma.fr",
  telephone: "06 XX XX XX XX",
  adresse: "10 rue de la Paix, Bordeaux",
  codePostal: "33000",
  ville: "Bordeaux",

  // Réservation — Remplacez par votre lien Calendly
  // Pour obtenir votre lien : https://calendly.com/event_types/user/me
  calendlyUrl: "https://calendly.com/votre-lien",

  // SEO
  siteUrl: "https://salon-emma.fr", // URL de votre site
  description: "Salon de coiffure à Bordeaux — Réservez votre rendez-vous en ligne. Coupes, colorations, soins. Disponible 6j/7.",

  // Réseaux sociaux (optionnel — laisser vide pour masquer)
  instagram: "https://instagram.com/salon_emma",
  facebook: "",

  // Google Maps — Remplacez par votre iframe Google Maps
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2826.123456789!2d-0.5792!3d44.8378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDUwJzE2LjEiTiAwwrAzNCc0NS4xIlc!5e0!3m2!1sfr!2sfr!4v1234567890123",

  // Horaires d'ouverture
  horaires: {
    lundi:    "fermé",
    mardi:    "9h-19h",
    mercredi: "9h-19h",
    jeudi:    "9h-19h",
    vendredi: "9h-20h",
    samedi:   "9h-17h",
    dimanche: "fermé",
  },

  // À propos
  apropos: {
    nom: "Emma Lefebvre",
    titre: "Coiffeuse & Coloriste certifiée",
    bio: "Passionnée par l'art de la coiffure depuis plus de 15 ans, Emma vous accueille dans son salon chaleureux au cœur de Bordeaux. Spécialisée dans les colorations naturelles et les coupes sur-mesure, elle adapte chaque prestation à votre morphologie et votre style de vie.",
    specialites: ["Balayages & Mèches", "Colorations végétales", "Coupes femme & enfant", "Lissages et soins"],
    diplomes: ["CAP Coiffure", "Brevet Professionnel Coiffure", "Formation Kérastase Paris 2019"],
    photo: "/images/profil.jpg",
  },

  // Informations pratiques
  parking: "Parking gratuit disponible rue de la Paix (15 min)",
  accesTram: "Tramway ligne B — Arrêt Place Gambetta (3 min à pied)",

  // JSON-LD — Type d'activité (BeautySalon, LocalBusiness, MedicalBusiness...)
  businessType: "BeautySalon",
} as const

// ============================================================
// SERVICES — Modifiez selon vos prestations
// ============================================================
export const services = [
  {
    id: "coupe-femme",
    categorie: "Coupe",
    nom: "Coupe femme",
    description: "Coupe personnalisée selon votre morphologie et style de vie. Comprend shampoing, soin et brushing.",
    prix: 45,
    duree: "1h",
    populaire: true,
  },
  {
    id: "coupe-homme",
    categorie: "Coupe",
    nom: "Coupe homme",
    description: "Coupe moderne et nette. Shampoing inclus.",
    prix: 28,
    duree: "45min",
    populaire: false,
  },
  {
    id: "coupe-enfant",
    categorie: "Coupe",
    nom: "Coupe enfant (moins de 12 ans)",
    description: "Coupe adaptée aux enfants dans une atmosphère bienveillante.",
    prix: 22,
    duree: "30min",
    populaire: false,
  },
  {
    id: "coloration",
    categorie: "Couleur",
    nom: "Coloration",
    description: "Coloration complète couvrant les racines. Produits respectueux du cheveu.",
    prix: 80,
    duree: "2h",
    populaire: true,
  },
  {
    id: "balayage",
    categorie: "Couleur",
    nom: "Balayage",
    description: "Balayage naturel pour un résultat soleil et lumineux. Inclut soin restructurant.",
    prix: 120,
    duree: "2h30",
    populaire: true,
  },
  {
    id: "meches",
    categorie: "Couleur",
    nom: "Mèches & Highlights",
    description: "Mèches fines pour illuminer votre couleur naturelle.",
    prix: 95,
    duree: "2h",
    populaire: false,
  },
  {
    id: "soin-keratine",
    categorie: "Soin",
    nom: "Soin kératine",
    description: "Traitement restructurant en profondeur pour des cheveux soyeux et brillants.",
    prix: 55,
    duree: "1h15",
    populaire: false,
  },
  {
    id: "soin-couleur",
    categorie: "Soin",
    nom: "Soin couleur éclat",
    description: "Soin spécialement formulé pour raviver et prolonger l'éclat de votre coloration.",
    prix: 35,
    duree: "45min",
    populaire: false,
  },
]

// ============================================================
// AVIS CLIENTS — Modifiez avec vos vrais avis
// ============================================================
export const avis = [
  {
    nom: "Sophie M.",
    note: 5,
    date: "il y a 2 semaines",
    texte: "Emma est vraiment talentueuse ! J'ai demandé un balayage californien et le résultat est exactement ce que je voulais. Le salon est magnifique, propre et l'ambiance est très agréable. Je recommande vivement !",
    service: "Balayage",
  },
  {
    nom: "Marie-Claire D.",
    note: 5,
    date: "il y a 1 mois",
    texte: "Excellente coiffeuse, très à l'écoute. Elle a pris le temps de comprendre ce que je voulais avant de commencer. Résultat bluffant pour ma coloration. Je reviens sans hésiter.",
    service: "Coloration",
  },
  {
    nom: "Léa T.",
    note: 5,
    date: "il y a 3 semaines",
    texte: "Première fois dans ce salon et je suis conquise. Emma est professionnelle, chaleureuse et très compétente. La réservation en ligne est très pratique aussi !",
    service: "Coupe femme",
  },
  {
    nom: "Isabelle R.",
    note: 4,
    date: "il y a 2 mois",
    texte: "Très bon salon, service de qualité. Emma est créative et sait ce qui me correspond. Seul bémol : le temps d'attente parfois un peu long, mais ça vaut le coup !",
    service: "Balayage + Coupe",
  },
]

// ============================================================
// FAQ — Modifiez selon vos politiques
// ============================================================
export const faq = [
  {
    question: "Comment annuler ou reporter mon rendez-vous ?",
    reponse: "Vous pouvez annuler ou reporter votre rendez-vous directement depuis l'email de confirmation envoyé par Calendly, jusqu'à 24h avant l'heure prévue. En cas d'urgence, vous pouvez nous contacter par téléphone.",
  },
  {
    question: "Faut-il verser un acompte ?",
    reponse: "Aucun acompte n'est demandé pour les prestations courantes. Pour les colorations et balayages (prestations supérieures à 2h), un acompte de 20€ peut être demandé lors de la première réservation.",
  },
  {
    question: "Quelle durée prévoir pour ma visite ?",
    reponse: "La durée est indiquée pour chaque service. Prévoyez toujours 15 minutes supplémentaires pour le diagnostic et les finitions. Pour une coloration + coupe, comptez environ 3h.",
  },
  {
    question: "Proposez-vous des produits de soins à la vente ?",
    reponse: "Oui, nous proposons une sélection de produits professionnels Kérastase et Redken adaptés à chaque type de cheveu. Emma vous conseillera le traitement le mieux adapté à vos besoins.",
  },
  {
    question: "Le salon est-il accessible aux personnes à mobilité réduite ?",
    reponse: "Oui, le salon est de plain-pied et entièrement accessible aux personnes en fauteuil roulant ou à mobilité réduite.",
  },
]
