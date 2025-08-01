import { Component } from '@angular/core';
import { Product } from 'src/app/product';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {

  productData: Product = {
    name: '',
    price: 0,
    rating: 0,
    imageUrl: ''
  }; 

  selectedProduct: Product| null=null; 
  previewProduct: Product |null=null;

  viewProduct(){
    this.previewProduct=this.productData;

  }
  createProduct(){
    this.selectedProduct=this.productData;

  }

  deleteProduct(){
    this.previewProduct=null;

  }




  

}
