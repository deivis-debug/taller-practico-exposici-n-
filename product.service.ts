// Servicio que actúa como parte del Modelo y gestiona datos

import { Product } from "./product.model";

export class ProductService {

    private products: Product[] = [
        { id: 1, name: "Mouse Gamer", price: 25 },
        { id: 2, name: "Teclado Mecánico", price: 55 }
    ];

    getProducts(): Promise<Product[]> {
        return new Promise(resolve => {
            setTimeout(() => resolve(this.products), 500);
        });
    }
}
