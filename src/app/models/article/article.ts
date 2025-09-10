import {Feature} from '../feature/feature';

export interface Article {
  readonly id: number
  title: string
  description: string
  image: string
  fullPrice: number
  discountPercent: number
  category: string
  features: Feature[]
}
