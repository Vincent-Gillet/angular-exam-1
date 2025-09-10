import {Component, OnInit} from '@angular/core';
import {CurrencyPipe} from "@angular/common";
import {PromotionPipe} from "../../../pipes/promotion/promotion.pipe";
import {Article} from '../../../models/article/article';
import {Cart} from '../../../models/cart/cart';
import {LoaderComponent} from '../../parts/loader/loader.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CurrencyPipe,
    PromotionPipe,
    LoaderComponent
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
// Propriété pour stocker les articles du panier
  articles: Article[] = [];

  // Propriété pour stocker le panier avec les articles et leur quantité
  cart: Cart | any;

  totalPrice: number = 0;

  // Méthode appelée lors de l'initialisation du composant
  ngOnInit() {
    this.totalPrice = 0;

    // Récupération des articles du panier depuis le localStorage
    const jsonCart: string | any = localStorage.getItem("Cart")

    console.log(jsonCart);

    // Si le panier existe
    if (jsonCart) {
      // Conversion du JSON en tableau d'articles
      this.articles = JSON.parse(jsonCart);

      // Comptage des articles pour créer le panier
      const counts: { [id: number]: number } = {};

      // Parcours des articles pour compter les occurrences de chaque article
      this.articles.forEach((article: Article) => {
        // Incrémentation du compteur pour l'article
        counts[article.id] = (counts[article.id] || 0) + 1;

        // Calcul du prix total en tenant compte des promotions
        if (article.discountPercent) {
          this.totalPrice += article.fullPrice * (1 - article.discountPercent / 100);
        } else {
          this.totalPrice += article.fullPrice;
        }
      });

      // Création du panier avec les articles et leur quantité
      this.cart = Object.keys(counts).map(id => ({
        // Récupération de l'article correspondant à l'ID
        article: this.articles.find(a => a.id === +id)!,
        // Quantité de l'article dans le panier
        count: counts[+id]
      }));
    }
  }

  // Méthode pour supprimer un article du panier
  removeCartItem(id: number) {

    // Recherche de l'index de l'article à supprimer
    const index = this.articles.findIndex((article: Article) => article.id === id);

    // Si l'article est trouvé
    if (index > -1) {

      // Suppression de l'article du tableau d'articles
      this.articles.splice(index, 1);

      // Mise à jour du localStorage avec le nouveau tableau d'articles
      localStorage.setItem("Cart", JSON.stringify(this.articles));
    }

    // Réinitialisation du panier
    this.ngOnInit()
  }

  // Méthode pour vider le panier
  removeCart() {
    // Suppression du panier du localStorage
    localStorage.clear();
    // Réinitialisation de la propriété articles
    this.articles = [];
  }
}
