import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  return res.json();
}

type Product = {
  id: number;
  title: string;
  price: number;
};

export default function ProductList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  //Loading State
  if (isLoading) {
    return <p>Products are Loading...</p>;
  }

  //Error State
  if (error) {
  return <p>Error loading products</p>;
  }

  //Success State
  return (
    <ul>
      {data.map((product: Product) => (
        <li key={product.id}>
          <Link to={`/product/${product.id}`}>
            {product.title}-${product.price}
          </Link>
        </li>
      ))}
    </ul>
  );
}
