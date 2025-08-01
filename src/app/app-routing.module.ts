import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RatingComponent } from './components/rating/rating.component';
import { CreateItemComponent } from './components/create-item/create-item.component';
import { CreateButtonComponent } from './components/create-button/create-button.component';
import { ViewProductComponent } from './components/view-product/view-product.component';
import { DisplayProductComponent } from './components/display-product/display-product.component';


const routes: Routes = [
  {path:'', component:DashboardComponent},
  {path:'rating', component:RatingComponent},
  {path:'create-item', component:CreateItemComponent},
  {path:'create-button', component:CreateButtonComponent},
  {path:'view-product', component:ViewProductComponent},
  {path:'display-product', component:DisplayProductComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
