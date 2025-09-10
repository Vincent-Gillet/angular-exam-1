import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'promotion',
  standalone: true
})
export class PromotionPipe implements PipeTransform {

  transform(value: number, promotion: number): number {
    return value*(1-promotion);
  }

}
