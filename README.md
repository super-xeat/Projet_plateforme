# E-Commerce Pièces Auto - API & Application Web

Application e-commerce complète dédiée à la vente de pièces détachées automobiles. Le projet s'appuie sur une architecture serveur robuste en couches (Controller-Service-Model) et une base de données relationnelle sécurisée. Sur ce projet l'accent a été mis coté administrateur avec un dashboard, vue sur les statisque et total gestion des produits et utilisateur, commande.

---

## Stack Technique

* **Back-end :** Node.js, Express.js
* **Base de données :** MySQL 
* **Sécurité :** Bcrypt, JWT (cookies `HttpOnly`), Requêtes préparées (`?`)
* **Architecture :** MVC / Controller-Service-Model

---

## Sécurité & Authentification
Protection contre les injections SQL : Utilisation systématique de requêtes préparées paramétrées (?).

Protection XSS : Stockage du token JWT d'authentification dans un cookie sécurisé avec HttpOnly.

Protection CSRF : Cookie d'authentification configuré avec l'attribut SameSite: 'lax'.

Hachage des mots de passe : bcrypt

## Prérequis

Avant d'installer et de exécuter l'application, assurez-vous d'avoir installé sur votre machine :

* **Node.js** (version 18 ou supérieure)
* **NPM** (gestionnaire de paquets Node)
* **MySQL Server** et **MySQL Workbench**
* **Git**

---

## Guide d'installation et de déploiement local

### 1. Cloner le projet
bash
git clone [https://github.com/super-xeat/Projet_plateforme.git](https://github.com/super-xeat/Projet_plateforme.git)


### 2. Cloner le projet
Installer les dépendences avec npm install


### 3. Initialiser la base de données MySQL
Ouvrez MySQL Workbench et connectez-vous à votre serveur local.
Créez une nouvelle base de données (ex: pieces_auto_db).
Importez et exécutez le fichier SQL d'initialisation fourni à la racine du projet :
Ouvrez le fichier database.sql dans Workbench et cliquez sur l'éclair pour l'exécuter.

### 4. Lancement de l'application
taper npm run dev dans la console




