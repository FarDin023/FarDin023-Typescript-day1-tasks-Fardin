interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { name: "Laptop", price: 1200, inStock: true },
  { name: "Mouse", price: 25, inStock: false },
  { name: "Keyboard", price: 45, inStock: true }
];

products.forEach(product => {
  console.log(
    `${product.name} - $${product.price} - ${product.inStock ? "In Stock" : "Out of Stock"}`
  );
 }
);