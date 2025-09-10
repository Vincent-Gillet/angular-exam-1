# ExamAngular

Ce projet Angular est un site de vente en ligne de climatisateur et de ventilateurs.

## Objectifs à respecter

- Créer une page de présentation de l'entreprise, produits en avant ect.
- Une page vitrine pour présenter tout les produits
- Permettre aux utilisateurs de filtrer facilement les produits selon leurs besoins
- Mettre en avant les produits en promotion de manière claire
- Permettre aux utilisateurs de constituer un panier local ( produits, prix total …)
- Offrir une expérience utilisateur fluide et moderne ( Navigation, chargement de données )

## Installation

Après avoir installé le projet, j'ai ajouté en dépendance Boostrap.

## Création des fichiers

J'ai créé les fichiers suivants :
  - le service articles.service.ts pour mettre en place la méthode getAll() de récupération des articles
  - les modèles article, feature et cart pour avoir la structure de mes données
  - les composants en deux parties : 
    - les pages : home, article, cart, company
    - les éléments de pages, parts : card, footer, header, image, loader
  - un pipe promotion pour calculer les promotions sur les articles concernés

### Pages

#### Home  

Dans la page d'accueil, j'ai mis en place : 
  - la récupération des articles via le service en mettant les ariticles avec la promotion la plus élevée en avant avec un sort()
  - le filtrage des articles en tirant parti du titre de l'article avec un input Recherche avec un filter()
  - l'affichage du prix des promotions avec le pipe promotion
  - la possibilité d'ajouter un article au panier local avec un bouton Acheter au panier
  - l'affichage d'un article unique avec toute ses informations avec un bouton Plus qui redirige vers la page article

#### Article 

Dans la page article, j'ai mis en place : 
  - la récupération et affichage de l'article en question via le service avec un paramètre id

#### Company

Dans la page company, j'ai mis en place : 
  - une présentation de l'entreprise 
  - l'affichage des 3 articles avec le prix le moins élevé qui sont en promotion avec un sort() et un filter()

#### Cart

Dans la page carts, j'ai mis en place :
  - le localStorage pour stocker le panier de l'utilisateur
  - récupération du panier dans le localStorage : 
    - j'ai défini un compteur pour déterminer le nombre d'articles unique dans le panier avec son id et son nombre d'unités
    - une fois fait, pour chaque article du panier je compte le nombre d'occurence 
    - pour finir, je créée le panier contenant affichant l'id de chaque article et l'occurence correspondante
  - une méthode pour un seul article à la fois
  - une méthode pour vider le panier

### Elements

#### Card

Dans la page carts, j'ai mis en place :
  - Récupération des articles de la pages parentes avec un input @Input()
  - Affichage du prix des promotions avec le pipe promotion

#### Loader

J'ai utiliser le loader dans différentes pages pour afficher un chargement de données et j'ai utilisé un @defer et @placeholder pour afficher le loader avant que les données soient chargées.
