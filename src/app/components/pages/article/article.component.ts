import {Component, inject, OnInit} from '@angular/core';
import {CurrencyPipe} from '@angular/common';
import {PromotionPipe} from '../../../pipes/promotion/promotion.pipe';
import {ArticleService} from '../../../services/article/article.service';
import {Article} from '../../../models/article/article';
import {ActivatedRoute} from '@angular/router';
import {LoaderComponent} from '../../parts/loader/loader.component';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [
    CurrencyPipe,
    PromotionPipe,
    LoaderComponent
  ],
  templateUrl: './article.component.html',
  styleUrl: './article.component.scss'
})
export class ArticleComponent implements OnInit {
  // Propriété pour stocker l'article
  article: Article | any = null;

  // Injection de ActivatedRoute pour accéder aux paramètres de la route
  private route: ActivatedRoute = inject(ActivatedRoute);

  // Récupération de l'ID de l'article depuis les paramètres de la route
  id : number = Number(this.route.snapshot.paramMap.get('id'));

  // Injection du service ArticleService pour récupérer les articles
  private serviceArticle: ArticleService = inject(ArticleService);

  // Méthode appelée lors de l'initialisation du composant
  ngOnInit() {
    // Chargement de l'article correspondant à l'ID récupéré
    this.serviceArticle.getAll().subscribe({
      next: articles => {
        this.article = articles.find(article => article.id === this.id);
      }, error: err => {
        console.error('Error loading article:', err);
      }
    })
  }
}
