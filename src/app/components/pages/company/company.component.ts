import {Component, inject, OnInit} from '@angular/core';
import {CardComponent} from '../../parts/card/card.component';
import {ArticleService} from '../../../services/article/article.service';
import {Article} from '../../../models/article/article';
import {LoaderComponent} from '../../parts/loader/loader.component';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [
    CardComponent,
    LoaderComponent
  ],
  templateUrl: './company.component.html',
  styleUrl: './company.component.scss'
})
export class CompanyComponent implements OnInit {
  // Propriété pour stocker les articles
  articles: Article[] = [];

  // Injection du service ArticleService pour récupérer les articles
  private articleService: ArticleService = inject(ArticleService);

  // Méthode appelée lors de l'initialisation du composant
  ngOnInit() {
    // Récupération des articles depuis le service ArticleService
    this.articleService.getAll().subscribe({
      next: data => {
        this.articles = data;
        // Filtrage des articles avec une promotion et tri par prix et affichage des 3 premiers uniquement
        this.articles = this.articles
          .filter(article => article.discountPercent > 0)
          .sort((a, b) => {
            return a.fullPrice - b.fullPrice
          }).splice(0, 3);
    },
      error: (error) => {
        console.error('Error fetching articles:', error);
      }
    })
  }

}
