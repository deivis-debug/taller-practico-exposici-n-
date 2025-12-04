// Vista simple sin lógica de negocio

import { ProductViewModel } from "./product.viewmodel";

const vm = new ProductViewModel();

async function render() {
    await vm.loadProducts();
    console.log("Lista de productos:");

    vm.products.forEach(p => console.log(`${p.name} - $${p.price}`));
}

render();
