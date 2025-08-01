import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CreateItemComponent } from './components/create-item/create-item.component';
import { CreateButtonComponent } from './components/create-button/create-button.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ViewProductComponent } from './components/view-product/view-product.component';
import { DisplayProductComponent } from './components/display-product/display-product.component';
import { RatingComponent } from './components/rating/rating.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    CreateItemComponent,
    CreateButtonComponent,
    DashboardComponent,
    ViewProductComponent,
    DisplayProductComponent,
    RatingComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
