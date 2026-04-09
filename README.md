# 📅 Template Réservation — Coiffeur, Massage, Ostéo...

Template Nuxt 4 + Vue 3 + TailwindCSS pour tout prestataire de services souhaitant un site vitrine avec **réservation en ligne via Calendly**.

> ✅ Zéro backend · Vercel-ready · Mobile first · SEO optimisé

---

## 🚀 Démarrage rapide

```bash
# 1. Cloner le repo
git clone https://github.com/nicolasMaillard49/template-reservation.git
cd template-reservation

# 2. Installer les dépendances
npm install

# 3. Lancer en dev
npm run dev
```

→ Ouvrez [http://localhost:3000](http://localhost:3000)

---

## ⚙️ Configuration — `config.ts`

**Tout se personnalise dans un seul fichier : `config.ts`**

### 1. Informations de base

```ts
nom: "Salon Emma",          // Nom de votre établissement
metier: "Coiffeur",         // Affiché dans le header et footer
slogan: "...",              // Sous-titre du hero
email: "contact@...",
telephone: "06 XX XX XX XX",
adresse: "10 rue de...",
```

### 2. 🔑 Configurer votre lien Calendly

C'est l'étape la plus importante !

**Étapes :**

1. Créez un compte gratuit sur [calendly.com](https://calendly.com)
2. Créez un type d'événement ("Rendez-vous coupe", "Consultation", etc.)
3. Copiez votre lien de partage (ex: `https://calendly.com/votre-nom/coupe`)
4. Remplacez dans `config.ts` :

```ts
calendlyUrl: "https://calendly.com/votre-nom/votre-service",
```

> **💡 Conseils Calendly :**
> - Dans les paramètres Calendly, activez **"Questions supplémentaires"** pour demander le service souhaité
> - Configurez les **durées tampon** entre rendez-vous (15min recommandé)
> - Activez les **rappels SMS/email** automatiques dans Calendly
> - Le lien doit pointer vers un **Event Type spécifique** (pas juste votre profil)

**Si vous n'avez pas encore de Calendly**, le site affiche automatiquement des boutons "Réserver par téléphone" et "Réserver par email".

### 3. Horaires d'ouverture

```ts
horaires: {
  lundi:    "fermé",      // Jour fermé
  mardi:    "9h-19h",     // Format: "HHh-HHh"
  mercredi: "9h-19h",
  jeudi:    "9h-19h",
  vendredi: "9h-20h",
  samedi:   "9h-17h",
  dimanche: "fermé",
}
```

Le badge **"Ouvert maintenant"** / **"Fermé"** se calcule automatiquement selon l'heure actuelle.

### 4. Services & Tarifs

Modifiez le tableau `services` dans `config.ts` :

```ts
{
  id: "coupe-femme",
  categorie: "Coupe",     // "Coupe" | "Couleur" | "Soin" (ou vos propres catégories)
  nom: "Coupe femme",
  description: "Description courte de la prestation",
  prix: 45,               // En euros
  duree: "1h",
  populaire: true,        // Affiche un badge ⭐ Populaire
}
```

### 5. À propos

```ts
apropos: {
  nom: "Emma Lefebvre",
  titre: "Coiffeuse certifiée",
  bio: "Votre biographie...",
  specialites: ["Balayage", "Coloration végétale"],
  diplomes: ["CAP Coiffure", "BP Coiffure"],
  photo: "/images/profil.jpg",  // Déposez votre photo dans /public/images/
}
```

### 6. Avis clients

Remplacez les avis dans le tableau `avis` avec vos vrais avis Google.

### 7. Google Maps

Copiez votre iframe Google Maps :
1. Allez sur [maps.google.com](https://maps.google.com)
2. Recherchez votre adresse
3. Cliquez **"Partager"** → **"Intégrer une carte"**
4. Copiez le `src` de l'iframe et collez-le dans `config.ts` :

```ts
googleMapsEmbed: "https://www.google.com/maps/embed?pb=...",
```

---

## 🖼️ Images

Déposez vos images dans `/public/images/` :

| Fichier | Usage | Dimensions recommandées |
|---------|-------|------------------------|
| `hero.jpg` | Photo principale (hero) | 800×1000px min |
| `profil.jpg` | Photo de la section "À propos" | 600×800px min |

> Si les images sont absentes, des placeholders s'affichent automatiquement.

---

## 🚀 Déploiement sur Vercel

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Déployer
vercel

# Ou via GitHub: connectez votre repo sur vercel.com
# Le fichier vercel.json est déjà configuré
```

**Variables d'environnement** : Ce template n'en nécessite aucune. Tout est dans `config.ts`.

---

## 📁 Structure du projet

```
template-reservation/
├── config.ts                    ← ⭐ VOTRE FICHIER DE CONFIG
├── app.vue                      ← Point d'entrée
├── nuxt.config.ts
├── tailwind.config.ts
├── components/
│   ├── AppHeader.vue            ← Header sticky + nav
│   ├── HeroSection.vue          ← Hero + badge ouvert/fermé
│   ├── ReservationSection.vue   ← Iframe Calendly + fallback
│   ├── ServicesSection.vue      ← Grille services + filtres
│   ├── AProposSection.vue       ← Photo + bio + spécialités
│   ├── AvisSection.vue          ← Avis style Google
│   ├── InfosPratiquesSection.vue ← Horaires + maps + contact
│   ├── FaqSection.vue           ← Accordéon FAQ
│   ├── AppFooter.vue            ← Footer complet
│   ├── StickyRdvButton.vue      ← Bouton RDV sticky mobile
│   └── JsonLd.vue               ← SEO JSON-LD schema.org
├── composables/
│   ├── useHoraires.ts           ← Logique ouvert/fermé automatique
│   └── useScrollAnimation.ts   ← Animations au scroll
├── assets/css/
│   └── main.css                 ← Styles globaux + Tailwind
└── public/
    └── images/                  ← Vos photos ici
```

---

## 🎨 Personnaliser les couleurs

Les couleurs sont dans `tailwind.config.ts`. La couleur principale est `#059669` (vert).

Pour changer de couleur (ex: bleu pour un ostéopathe) :

```ts
// tailwind.config.ts
primary: {
  600: '#2563eb',  // Bleu
  700: '#1d4ed8',
  // ...
}
```

---

## 🔧 Adapter à d'autres métiers

Ce template fonctionne pour tout prestataire de services :

| Métier | Changements suggérés |
|--------|---------------------|
| **Massage** | Catégories: Relaxant / Thérapeutique / Sportif |
| **Ostéopathe** | `businessType: "MedicalBusiness"`, catégories: Adulte / Enfant / Sportif |
| **Auto-école** | Catégories: Conduite / Code / Permis |
| **Coach sportif** | Catégories: Individuel / Duo / En ligne |
| **Esthéticienne** | Catégories: Visage / Corps / Onglerie |

---

## 🐛 Problèmes courants

**Calendly ne s'affiche pas ?**
→ Vérifiez que `calendlyUrl` pointe vers un Event Type (ex: `https://calendly.com/nom/type-rdv`), pas juste votre profil.

**Le badge "Ouvert/Fermé" est incorrect ?**
→ Vérifiez le format des horaires : `"9h-19h"` (sans espace, h minuscule). `"fermé"` pour les jours de fermeture.

**Les images ne s'affichent pas ?**
→ Vérifiez que vos fichiers sont dans `/public/images/` et que les noms correspondent à ceux dans `config.ts`.

---

## 📞 Support

Ce template est open source. Ouvrez une [issue sur GitHub](https://github.com/nicolasMaillard49/template-reservation/issues) pour toute question.
