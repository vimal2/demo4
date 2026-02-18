import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  product: any = {
    name: '',
    price: 0
  };

  constructor(private route:ActivatedRoute, private productService: ProductService) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if(params['id']) {
        // fetch product details and populate form for editing
        this.product = this.productService.getProductById(+params['id']);
      } else {
        // initialize form for adding new product
      }
    });
  }

}
