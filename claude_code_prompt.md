# Prompt Claude Code — Site de présentation Marketplace CI

## Contexte du projet

Tu vas construire le site de présentation d'une application mobile de vente de seconde main en Côte d'Ivoire. L'app fonctionne comme Vinted mais adaptée au marché ivoirien, avec un système d'escrow (paiement bloqué jusqu'à confirmation de réception) pour éliminer les arnaques.

Le nom de l'app est `[NOM]` — remplace partout par le vrai nom quand il sera décidé.

---

## Stack technique

- **React 18** + **Vite**
- **Framer Motion** pour toutes les animations
- **Lucide React** pour les icônes (pas d'emojis)
- **CSS Modules** ou **Tailwind CSS** (au choix)
- **Google Fonts** : `Playfair Display` (titres) + `Plus Jakarta Sans` (corps)

---

## Structure des dossiers à créer

```
marketplace-ci-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   ├── Hero.module.css
│   │   │   └── PhoneMockup.jsx
│   │   ├── Problem/
│   │   │   ├── Problem.jsx
│   │   │   └── Problem.module.css
│   │   ├── HowItWorks/
│   │   │   ├── HowItWorks.jsx
│   │   │   └── HowItWorks.module.css
│   │   ├── Features/
│   │   │   ├── Features.jsx
│   │   │   └── Features.module.css
│   │   ├── Testimonials/
│   │   │   ├── Testimonials.jsx
│   │   │   └── Testimonials.module.css
│   │   ├── FAQ/
│   │   │   ├── FAQ.jsx
│   │   │   └── FAQ.module.css
│   │   ├── CTA/
│   │   │   ├── CTA.jsx
│   │   │   └── CTA.module.css
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.module.css
│   ├── hooks/
│   │   └── useInView.js
│   ├── constants/
│   │   └── data.js
│   ├── styles/
│   │   ├── globals.css
│   │   └── tokens.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Charte graphique — à respecter strictement

```css
/* tokens.css */
:root {
  --red: #E8500A;        /* couleur principale marque / logo */
  --gold: #F5A623;       /* premium / boost / escrow en attente */
  --green: #1A6B3C;      /* payer / confirmer / succès */
  --blue: #1560A8;       /* actions secondaires / liens */
  --dark: #1C1612;       /* ébène — textes principaux */
  --sand: #FDF6EE;       /* fond général */
  --peach: #FEF0E0;      /* fond cartes */
  --mint: #E8F4EC;       /* fond succès */
  --sky: #E8F0FB;        /* fond info */
  --muted: #7A6E65;      /* texte secondaire */
  --border: #E8DDD4;     /* bordures */

  --font-display: 'Playfair Display', serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-pill: 100px;
}
```

**Règles couleurs :**
- Boutons "Payer" / "Confirmer" → **toujours vert** (`--green`)
- Boutons actions secondaires → **bleu** (`--blue`)
- Logo / accents de marque → **rouge** (`--red`)
- Badges premium / escrow en attente → **or** (`--gold`)
- Boutons danger / litige → rouge foncé `#C0392B`
- **Jamais** de rouge/orange sur un bouton de paiement

---

## Sections à construire

### 1. Navbar
- Logo `[NOM].` en Playfair Display, rouge + point or
- Liens : "Comment ça marche", "Fonctionnalités", "FAQ"
- Bouton CTA "Télécharger l'app" fond ébène
- Sticky avec `backdrop-filter: blur(12px)` au scroll
- Animation : slide-down au chargement de la page (Framer Motion)
- Icône menu burger sur mobile (Lucide : `Menu`)

### 2. Hero
- Badge animé "Bientôt disponible à Abidjan" avec dot vert pulsant (CSS keyframes)
- Headline en Playfair Display, grand, avec mot clé en rouge et soulignement or
- Sous-titre en 17px muted
- 2 boutons : "Télécharger gratuitement" (vert) + "Voir comment ça marche" (outline)
- 3 stats : `0%` commission · `5j` protection · `100%` sécurisé
- Mockup téléphone à droite avec animation `float` (monte/descend en boucle)
- Dans le mockup : annonces fictives + barre de progression escrow animée
- 2 floating cards (Framer Motion `initial/animate/whileHover`)
- Icônes Lucide : `Lock`, `MessageCircle`, `CheckCircle`, `ShieldCheck`
- Animation d'entrée : staggered reveal (chaque élément apparaît avec délai)

### 3. Problem (fond ébène sombre)
- Titre choc en blanc, Playfair Display
- 3 cards problèmes avec icônes Lucide :
  - `AlertTriangle` — L'acheteur paie et ne reçoit rien
  - `PackageX` — Le vendeur expédie sans être payé
  - `XCircle` — L'article ne correspond pas
- Animation : cards entrent depuis le bas au scroll (Framer Motion `whileInView`)

### 4. HowItWorks
- Titre centré
- 3 steps en grid :
  - Step 1 : Icône `ClipboardList` — Poster l'annonce
  - Step 2 : Icône `Lock` — Paiement sécurisé / fonds bloqués
  - Step 3 : Icône `CheckCircle` — Confirmation et libération
- Numéro de step en grand derrière (watermark), Playfair Display
- Barre colorée en bas de chaque card (rouge / vert / bleu)
- Animation : cards entrent en séquence avec `staggerChildren` Framer Motion
- Hover : `translateY(-8px)` avec `whileHover` Framer Motion

### 5. Features (fond peach)
- Layout asymétrique : 1 grande card à gauche + 4 petites à droite
- Grande card fond ébène :
  - Icône `ShieldCheck` en or (42px)
  - Titre "Paiement escrow — ton argent est protégé"
  - Description du système escrow
- 4 petites cards (fond blanc) :
  - `MessageCircle` — Messagerie intégrée
  - `Camera` — Preuves photos horodatées
  - `Scale` — Résolution de litiges
  - `BadgeCheck` — Vendeurs vérifiés KYC
- Hover sur les petites cards : subtle lift + border color change

### 6. Testimonials
- Titre centré
- Scroll infini horizontal automatique (CSS `marquee` ou JS `requestAnimationFrame`)
- Pause au hover
- 6 témoignages dupliqués pour l'effet infini :
  - Avatar initiales colorées (vert, rouge, bleu, or...)
  - Nom + rôle
  - Texte du témoignage en italique
  - Étoiles en or (icône `Star` Lucide remplie)
- Données dans `src/constants/data.js`

### 7. FAQ
- Titre centré
- 5 questions/réponses en accordéon animé (Framer Motion `AnimatePresence` + `motion.div` height)
- Icône `Plus` / `Minus` Lucide qui tourne à l'ouverture
- Une seule question ouverte à la fois
- Contenu des FAQ dans `src/constants/data.js`

**Questions FAQ :**
1. Comment fonctionne le paiement sécurisé ?
2. Que se passe-t-il si je n'ai pas reçu mon article ?
3. L'article reçu ne correspond pas à l'annonce, que faire ?
4. Quels moyens de paiement sont acceptés ? (Orange Money, Wave, MTN, Moov, carte)
5. Combien coûte l'application ? (0% au lancement, puis 3-5% sur ventes réussies)

### 8. CTA Section (fond rouge)
- Headline Playfair Display blanc
- Sous-titre blanc muted
- 2 boutons store (App Store + Google Play) style glass (blanc semi-transparent)
- Icônes Lucide : `Apple` n'existe pas → utilise `Smartphone` pour les deux avec label
- Animation : scale-in au scroll

### 9. Footer
- Logo + copyright
- Liens : CGU · Confidentialité · Contact
- Fond ébène, texte blanc muted

---

## Animations — instructions précises

### useInView hook (`src/hooks/useInView.js`)
```js
import { useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, { threshold: 0.15, ...options })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, inView]
}
```

### Variants Framer Motion standards (réutilise dans chaque composant)
```js
export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

export const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
}
```

### Animations spécifiques requises
- **Dot pulsant** dans le badge hero : CSS `@keyframes pulse` scale 1 → 1.4 → 1, boucle infinie
- **Float du téléphone** : CSS `@keyframes float` translateY 0 → -14px → 0, 4s ease-in-out infini
- **Barre escrow** dans le mockup : width animée de 0% à 60% au mount, 1.5s ease-out
- **Scroll testimonials** : `translateX` négatif en boucle, pause `animation-play-state: paused` au hover
- **FAQ accordéon** : `AnimatePresence` + `motion.div` avec `initial={{ height: 0 }}` / `animate={{ height: 'auto' }}`
- **Navbar** : `motion.nav` avec `initial={{ y: -80 }}` / `animate={{ y: 0 }}` au load

---

## Données — `src/constants/data.js`

Mets toutes les données statiques ici : testimonials, FAQ, features, steps, problems. Les composants importent depuis ce fichier. Pas de données en dur dans les composants.

---

## Mockup téléphone — `PhoneMockup.jsx`

Composant dédié avec :
- Frame téléphone en CSS pur (fond ébène, border-radius 40px)
- Header rouge avec logo `[NOM]` et barre de recherche
- 2 cartes articles (iPhone 16 Pro, PS5) avec icônes Lucide `Smartphone` et `Gamepad2`
- Barre de progression escrow animée (Framer Motion `motion.div` width)
- Étapes : Payé → Expédié → Reçu → Libéré avec icônes `Check`

---

## Commandes de démarrage

```bash
npm create vite@latest marketplace-ci-landing -- --template react
cd marketplace-ci-landing
npm install framer-motion lucide-react
npm run dev
```

---

## Consignes importantes

1. **Sépare tout en composants** — un fichier par section, jamais tout dans App.jsx
2. **Zéro emoji dans le code** — utilise uniquement les icônes Lucide React
3. **Données dans `constants/data.js`** — pas de texte en dur dans les composants
4. **CSS Modules** — un `.module.css` par composant, pas de styles inline sauf exceptions
5. **Framer Motion sur tous les éléments visibles** — chaque section a une animation d'entrée
6. **Mobile first** — responsive sur toutes les sections, menu burger sur mobile
7. **Performance** — `whileInView` plutôt que `useEffect` + scroll listener quand possible
8. **Accessibilité** — balises sémantiques HTML5, `alt` sur images, `aria-label` sur boutons icônes
9. **Pas de bibliothèques UI** (pas de MUI, Chakra, etc.) — tout en CSS custom
10. **Qualité production** — le code doit être propre, lisible, et maintenable
```
