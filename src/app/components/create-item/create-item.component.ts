import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from 'src/app/product';

@Component({
  selector: 'app-create-item',
  templateUrl: './create-item.component.html',
  styleUrls: ['./create-item.component.css']
})
export class CreateItemComponent {

  @Input() product!: Product;


}
