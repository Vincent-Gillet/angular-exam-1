import { Routes } from '@angular/router';
import {HomeComponent} from './components/pages/home/home.component';
import {ArticleComponent} from './components/pages/article/article.component';
import {CompanyComponent} from './components/pages/company/company.component';
import {CartComponent} from './components/pages/cart/cart.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'company', component: CompanyComponent },
  { path: 'cart', component: CartComponent },
  { path: 'article/:id', component: ArticleComponent },
];
