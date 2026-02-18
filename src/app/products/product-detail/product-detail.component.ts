import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent {
  
  product: any;

  constructor(private productService: ProductService, 
    private activatedRoute: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      if(params['id']) {
        this.product = this.productService.getProductById(+params['id']);
      }
    });
  }

  editProduct() {
    // navigate to edit form with product id
    this.router.navigate(['/products/edit', this.product.id]);
  }
}
