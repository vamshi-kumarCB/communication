import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from 'src/app/product';

@Component({
  selector: 'app-view-product',
  templateUrl: './view-product.component.html',
  styleUrls: ['./view-product.component.css']
})
export class ViewProductComponent {
  @Input() product: Product | null = null;
  @Output() delete = new EventEmitter<void>();

}
