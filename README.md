# 🕵️ Undercover — Jeu de rôles

Application mobile iOS pour jouer à Undercover / Imposteur avec vos amis.

## Fonctionnalités

- ✅ Ajout de joueurs illimité
- ✅ Configuration des rôles (Civils / Imposteurs / Mr White)
- ✅ Distribution secrète des rôles un par un (animation flip)
- ✅ Désignation aléatoire du premier joueur (jamais Mr White)
- ✅ Système de vote avec révélation du rôle
- ✅ Mr White peut deviner le mot civil s'il est éliminé
- ✅ Conditions de victoire pour chaque camp
- ✅ 35 paires de mots intégrées
- ✅ Design sombre et élégant

---

## Installation

### Prérequis
- [Node.js](https://nodejs.org/) (v18 ou plus récent)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- L'app **Expo Go** sur ton iPhone (gratuite sur l'App Store)

### Étapes

```bash
# 1. Cloner / copier le projet
cd undercover-app

# 2. Installer les dépendances
npm install

# 3. Lancer le projet
npx expo start
```

Un QR code apparaît dans le terminal. Scanne-le avec l'app **Expo Go** sur ton iPhone. L'app se lance instantanément !

---

## Structure du projet

```
undercover-app/
├── App.tsx                        ← Orchestration principale
├── src/
│   ├── data/
│   │   └── words.ts               ← Base de mots (éditable !)
│   ├── types/
│   │   └── game.ts                ← Types TypeScript
│   ├── utils/
│   │   └── gameLogic.ts           ← Logique du jeu
│   └── screens/
│       ├── HomeScreen.tsx         ← Page d'accueil
│       ├── AddPlayersScreen.tsx   ← Ajout des joueurs
│       ├── ConfigRolesScreen.tsx  ← Choix des rôles
│       ├── RevealRolesScreen.tsx  ← Distribution secrète
│       ├── PlayingScreen.tsx      ← Écran de jeu
│       ├── VoteScreens.tsx        ← Vote + Révélation + Mr White
│       └── GameOverScreen.tsx     ← Fin de partie
```

---

## Ajouter des mots

Ouvre `src/data/words.ts` et ajoute des paires dans le tableau :

```typescript
{ civil: "Ton mot civil", imposteur: "Ton mot imposteur" },
```

---

## Règles du jeu

| Rôle | Mot | Objectif |
|------|-----|----------|
| 👤 Civil | Mot commun | Trouver les imposteurs |
| 🕵️ Imposteur | Mot proche | Se fondre dans la masse |
| 👁️ Mr White | Aucun | Deviner le mot en survivant |

**Victoire des civils** : tous les imposteurs et Mr White éliminés.  
**Victoire des imposteurs** : plus assez de civils pour voter.  
**Victoire de Mr White** : éliminé mais devine le mot civil correctement.
