import {Component, Input} from '@angular/core';
import {Article} from '../../../models/article/article';

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [],
  templateUrl: './image.component.html',
  styleUrl: './image.component.scss'
})
export class ImageComponent {
  @Input() article: Article | any = null;
}
