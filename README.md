# 🍒 Cherry – Mini Réseau Social
![Cherry](https://img.shields.io/badge/Project-Cherry-cc285b?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=flat&logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.16.0-764ABC?style=flat&logo=redux&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-13.4.0-FFCA28?style=flat&logo=firebase&logoColor=black)
## 1. Présentation du projet
**Cherry** est une mini-application de réseau social développée avec React et Redux Toolkit.
Elle permet aux utilisateurs de créer un compte, de se connecter et de partager leurs moments avec la communauté à travers des publications contenant du texte et des images.
Ce projet a été réalisé dans le cadre de la formation **Développement Digital – Full Stack**.
## 2. Technologies utilisées
| Technologie | Utilisation |
|---|---|
| React.js | Création de l'interface utilisateur |
| Vite | Environnement de développement |
| JavaScript | Logique de l'application |
| CSS3 | Design et mise en forme |
| Redux Toolkit | Gestion de l'état global |
| React Redux | Connexion de Redux avec React |
| Firebase Authentication | Authentification des utilisateurs |
| Cloud Firestore | Stockage des données |
| React Router DOM | Navigation entre les pages |
## 3. Fonctionnalités principales
- Création d'un compte utilisateur.
- Connexion et déconnexion.
- Authentification avec Firebase.
- Création de publications.
- Ajout d'images aux publications.
- Affichage des dernières publications.
- Gestion des données avec Redux Toolkit.

## 4. Captures d'écran

### Page d'inscription et de connexion

![Page d'inscription](docs/screenshots/inscription.png)

### Page d'accueil

![Page d'accueil](docs/screenshots/accueil.png)

## 5. Installation et lancement

### Prérequis

- Node.js
- npm
- Un projet Firebase configuré.

### Étape 1 : Cloner le repository

```bash
git clone URL_DU_REPOSITORY
```

### Étape 2 : Accéder au dossier du projet

```bash
cd reseau-social
```

### Étape 3 : Installer les dépendances

```bash
npm install
```

### Étape 4 : Configurer Firebase
Configurer les informations de votre projet Firebase dans le fichier :
`src/firebase/config.js`

### Étape 5 : Lancer l'application

```bash
npm run dev
```
L'application sera accessible à l'adresse :

`http://localhost:5173`

## 6. Structure du projet

```text
reseau-social/
│
├── public/
├── docs/
│   └── screenshots/
│       ├── inscription.png
│       └── accueil.png
│
├── src/
│   ├── assets/
│   ├── firebase/
│   │   └── config.js
│   ├── pages/
│   │   ├── accueil.jsx
│   │   ├── accueil.css
│   │   ├── inscription.jsx
│   │   └── inscription.css
│   ├── redux/
│   │   ├── postsSlice.js
│   │   ├── userSlice.js
│   │   └── store.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```
## 7. Auteur

**SOUAD HASSARI**
Formation : Développement Digital – Full Stack
Établissement : CFPMS 

<p align="center">
  🍒 <strong>Cherry – Share your moments!</strong>
</p>