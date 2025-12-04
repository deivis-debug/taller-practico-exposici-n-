// ViewModel que conecta la Vista con el Modelo

import { Product } from "./product.model";
import { ProductService } from "./product.service";

export class ProductViewModel {

    products: Product[] = [];
    service: ProductService;

    constructor() {
        this.service = new ProductService();
    }

    async loadProducts() {
        this.products = await this.service.getProducts();
    }
}
