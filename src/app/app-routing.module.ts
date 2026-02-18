import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { ProductDetailComponent } from './products/product-detail/product-detail.component';
import { ProductFormComponent } from './products/product-form/product-form.component';

const routes: Routes = [
  { path: 'products', component: ProductsComponent, children: [
    { path: 'add', component: ProductFormComponent, pathMatch: 'full' },
    { path: ':id', component: ProductDetailComponent },
    { path: 'edit/:id', component: ProductFormComponent }
  ]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
