import {Component, OnInit} from '@angular/core';
import {Article} from '../../../models/article/article';
import {ArticleService} from '../../../services/article/article.service';
import {CardComponent} from '../../parts/card/card.component';
import {LoaderComponent} from '../../parts/loader/loader.component';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CardComponent,
    LoaderComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  // Propriété pour stocker les articles
  articles: Article[] = [];
  articlesFilter: Article[] = [];

  // Création du formulaire de recherche
  searchForm: FormGroup;

  // Propriété pour stocker l'état de chargement
  constructor(private fb: FormBuilder, private articleService: ArticleService) {
    //Création du form
    this.searchForm = this.fb.group({
      title: [''],
    });

  }

  // Méthode au chargement du composant
  ngOnInit() {
    // Récupération des articles depuis le service
    this.articleService.getAll().subscribe({
      next: data => {
        this.articles = data;
        this.articlesFilter = data;
        // Tri des articles par pourcentage de réduction le plus élevé
        this.articlesFilter.sort((a, b) => b.discountPercent - a.discountPercent);
      },
      error: err => {
        console.error('Error loading products:', err);
      }
    })
  }

  // Méthode pour soumettre le formulaire de recherche
  onSubmit() {
    // Filtrer les articles en fonction du titre saisi
    this.articlesFilter = this.articles.filter(article => {
      return article.title.toLowerCase().includes(this.searchForm.get('title')?.value.toLowerCase());
    })
  }

  // Méthode pour réinitialiser le formulaire et recharger les articles
  resetForm() {
    this.searchForm.reset();
    this.ngOnInit();
  }
}
