import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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

  constructor(private route:ActivatedRoute, 
    private router: Router,
    private productService: ProductService) { }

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

  saveProduct() {
    let id = 0;
    if(this.product.id) {
      id = this.product.id;
      // edit existing product
      this.productService.editProduct(this.product.id, {name: this.product.name, price: this.product.price});
    } else {
      // add new product
      id = Date.now(); // simple unique id generation
      const newProduct = {
        id, // simple unique id generation
        name: this.product.name,
        price: this.product.price
      };
      this.productService.addProduct(newProduct);
    }

    this.router.navigate(['/products', id]);
  }

}
