# 🛍️ Shop.2026 - E-commerce Moderne avec React

Une application e-commerce complète et moderne construite avec React.

## ✨ Fonctionnalités

- 🏠 **Page d'accueil** avec héros animé et sections de produits
- 🛒 **Catalogue de produits** avec filtres (catégories, marques, prix)
- 🔍 **Recherche de produits** en temps réel
- 📦 **Pages produit détaillées** avec produits similaires
- 🛍️ **Panier d'achat** avec gestion des quantités
- 💳 **Processus de paiement** en 3 étapes
- 📱 **Design responsive** pour tous les écrans
- 🎨 **Animations fluides** avec Framer Motion
- 🔔 **Notifications toast** pour les actions utilisateur

## 🚀 Technologies utilisées

- React 18
- React Router 6
- Context API (gestion d'état)
- Framer Motion (animations)
- React Hot Toast (notifications)
- React Icons (icônes)
- CSS pur (pas de frameworks)

## 📁 Structure du projet
```
ecommerce-app/
├── public/
├── src/
│ ├── components/ # Composantsréutilisables
│ ├── pages/ # Pages de l'application
│ ├── context/ # Contextes React
│ ├── data/ # Données simulées
│ ├── styles/ # Fichiers CSS
│ ├── App.jsx
│ └── index.js
├── package.json
└── README.md
```
text

## 🛠️ Installation

1. **Cloner le dépôt**
```bash
git clone https://github.com/ton-username/ecommerce-app.git
cd ecommerce-app
```
Installer les dépendances

```bash
npm install
```
Lancer l'application

```bash
npm start
```
Ouvrir dans le navigateur

http://localhost:3000
📦 Build pour production
```bash
npm run build
```
## 🎯 Fonctionnalités détaillées
🔍 Filtres avancés
- Par catégorie

- Par marque

- Par fourchette de prix

- Tri multiple (prix, note, nom)

## 🛒 Gestion du panier
- Ajout/retrait de produits

- Modification des quantités

- Persistance dans localStorage

- Récapitulatif en temps réel

## 💳 Paiement sécurisé
Processus en 3 étapes

Validation des champs

Récapitulatif de commande

## 📱 Responsive
- Design adaptatif

- Menu mobile

- Grilles flexibles