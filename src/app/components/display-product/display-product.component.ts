import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from 'src/app/product';

@Component({
  selector: 'app-display-product',
  templateUrl: './display-product.component.html',
  styleUrls: ['./display-product.component.css']
})
export class DisplayProductComponent {

  @Input() product: Product | null = null;
   @Output() view = new EventEmitter<void>();
    @Output() delete = new EventEmitter<void>();


}
