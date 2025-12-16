# Sommaire #


# I. Présentation du projet #

## I.A. Contexte ##

Dans le cadre de la S.A.E. du parcours R.A. (réalisation d'applications) en troisième année de B.U.T. informatique, il a été demandé aux étudiants de réaliser un projet pour le département informatique de l’I.U.T. afin de simplifier, centraliser et automatiser la gestion de diverses tâches liées à la vie du département. Il s’agit du projet NEXUS Portal.

Ce projet d’envergure comporte plusieurs modules devant permettre la gestion des absences, de l’emploi du temps, des ressources, le suivi de projets, le suivi des étudiants et alumnis, la gestion des stages/alternances ainsi que le lien avec les entreprises.

Ces modules sont répartis en plusieurs équipes de réalisation, et devront à terme pouvoir communiquer entre eux pour permettre l’échange d’informations et les interactions inter modules, le tout afin de maximiser l’efficacité via cette application centralisée.

Dans ce contexte, notre groupe est chargé de la réalisation du module de suivi du cursus étudiant.

## I.B. Objectifs du projet ##

L’objectif principal de ce projet est de concevoir une application Web centralisée permettant le suivi longitudinal des étudiants, depuis leur arrivée à l’I.U.T., tout au long du B.U.T. et après leur sortie.

L’application doit permettre de centraliser les informations académiques, administratives et professionnelles des étudiants, offrir une vue globale et historique du parcours de chaque étudiant, permettre un suivi individuel, automatiser les campagnes de recueil d’informations, fournir des outils d’aide à la décision pour les responsables et directions, faciliter le lien avec les entreprises et les autres applications, et intégrer le suivi Alumni après le B.U.T. Elle doit également permettre, pour un administrateur, la gestion des utilisateurs : création/suppression de profils, assignation de rôles ainsi que leur paramétrage, et toute autre action nécessaire à la bonne administration de l’application.

L’application doit finalement permettre aux utilisateurs de gagner en temps et en efficacité en réalisant les actions liées au suivi du cursus, en les automatisant et centralisant toutes au même endroit.

## I.C. Acteurs du projet ##

Les acteurs de notre projet sont les suivants :

- **Équipe de réalisation :** Mayssa LAKHAL, Tanguy ABDOULVAID, Arthur FOUREL
- **Tuteurs du projet :** Adrien PEYTAVIE et Samba Ndojh NDIAYE
- **Utilisateurs finaux :** Etudiants et anciens étudiants du département informatique, enseignants, responsables pédagogiques, secrétariat pédagogique, direction d’études, direction de l’I.U.T., administrateurs

## I.D. Contraintes de réalisation ##

Pour la réalisation de ce projet, l’équipe devra prendre en compte plusieurs contraintes importantes :

- **Respect des délais :** le projet devra être entièrement fonctionnel et prêt pour une mise en production prévue début avril 2026.
- **Normes de conception :** le style de l’application sera défini en utilisant Tailwind CSS, afin de garantir une interface moderne et cohérente avec les autres applications.
- **Travail collaboratif :** les membres de l’équipe travailleront sur leurs postes personnels. Il sera donc essentiel de veiller à la compatibilité entre les différents environnements de développement et systèmes d’exploitation.
- **Accessibilité et déploiement :** l’application finale devra être hébergée sur un serveur afin d’être accessible aux utilisateurs finaux.

# II. Technologies utilisées #

- **Technologies Web :** HTML, CSS, JavaScript, Typescript, Angular, Node.js, Express.js
- **Gestion de la base de données :** SQL, PostgreSQL, pgAdmin4, Prisma
- **Conception et développement :** Visual Paradigm, Figma, Visual Studio Code
- **Gestion de projet :** Discord, Git, GitLab, Google Drive

# III. Cahier des règles #

> L'ensemble du code sera écrit en Anglais.

## III.A. Nommage des commits ##
> Tous les caractères sont autorisés
 
**Format des messages :** \<type\>\[(portée)\]: \<description\>

**Type du commit :**
- **feat :** Ajout d'une nouvelle fonctionnalité
- **fix :** Correction d'un bug
- **perf :** Amélioration des performances
- **refactor :** Modification qui n’apporte ni nouvelle fonctionalité ni amélioration de performances
- **doc :** Rédaction ou mise à jour de documentation
- **test :** Ajout ou modification de test(s)
- **style :** Modification du style du code (à ne pas confondre avec le style CSS)
- **chore :** Tâche sans impact direct sur le code fonctionnel, comme la mise à jour des dépendances

**Portée du commit (facultatif) :** Indique quelle partie du projet est affectée

**Description du commit :** Description des changements effectués

# III. Setup du projet

**prérequis :** nodejs + docker + docker compose + npm

## III.A. Cloner le repo

**https :** https://forge.univ-lyon1.fr/p2513320/sae_cursus_etudiant.git

**ssh :** https://forge.univ-lyon1.fr/p2513320/sae_cursus_etudiant.git

**.env :**
```
POSTGRES_USER=joncook
POSTGRES_PASSWORD=coreen
DATABASE_URL="postgres://joncook:coreen@localhost:5432/suivi_etudiant"
```

## III.B. Lancer la BDD

**Depuis la racine du projet :** `docker compose up --build`

## III.C. Initialiser le Backend

Se placer dans le dossier express.

**Installer les dépendances :** `npm install express @prisma/client dotenv`

**Appliquer les migrations à la BDD (le docker compose doit tourner) :** `npx prisma migrate dev`

**Générer prisma :** `npx prisma generate`

**Appliquer la seed avec les données de base :** `npx prisma db seed`

**Lancer le serveur :** `npm run dev`