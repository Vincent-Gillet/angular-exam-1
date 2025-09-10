import {Component, Input} from '@angular/core';
import {Article} from '../../../models/article/article';
import {PromotionPipe} from '../../../pipes/promotion/promotion.pipe';
import {CurrencyPipe} from '@angular/common';
import {ImageComponent} from '../image/image.component';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    PromotionPipe,
    CurrencyPipe,
    ImageComponent,
    RouterLink,
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  // Récupération de l'article depuis le composant parent
  @Input() article: Article | any = null;

  // Propriété pour stocker le panier
  cart: Article[] = [];

  // Méthode pour ajouter l'article au panier
  addCart() {
    if (localStorage.getItem("Cart") === null) {
      this.cart.push(this.article);
      const cartString = JSON.stringify(this.cart);
      localStorage.setItem("Cart", cartString);
    } else {
      const cartLocal: string | any = localStorage.getItem("Cart")
      const cartObj = JSON.parse(cartLocal);
      cartObj.push(this.article);
      const cartString = JSON.stringify(cartObj);
      localStorage.setItem("Cart", cartString);
    }
  }

}
