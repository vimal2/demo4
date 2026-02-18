import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductsComponent } from './products/products.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { ProductDetailComponent } from './products/product-detail/product-detail.component';
import { ProductFormComponent } from './products/product-form/product-form.component';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
// import { ProducerComponent } from './counter/producer/producer.component';
// import { ConsumerComponent } from './counter/consumer/consumer.component';

const routes:any = [
  { path: 'products', component: ProductsComponent, children: [
    { path: 'add', component: ProductFormComponent, match: 'full' },
    { path: ':id', component: ProductDetailComponent },
    { path: 'edit/:id', component: ProductFormComponent }
  ]}
];

@NgModule({
  declarations: [
    AppComponent,
    ProductsComponent,
    ProductListComponent,
    ProductDetailComponent,
    ProductFormComponent,
    // ProducerComponent,
    // ConsumerComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
