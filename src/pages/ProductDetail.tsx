import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom"
import { useCart } from "../context/CartContext";

async function fetchProducts(id : string|undefined) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

export default function ProductDetail () {
    const {id} = useParams();
    const {addToCart}= useCart();

     const { data, isLoading, error } = useQuery({
        queryKey: ["products",id],
        queryFn: () => fetchProducts(id),
        enabled:!!id,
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
    <div className="p-6">
        <h1 className="text-xl font-bold">
            {data.title}
        </h1>
        <p className="text-gray-800">
            ${data.price}
        </p>
        <p className="mt-2">
            {data.description}
        </p>
        <img 
            src={data.image} alt={data.title}
            className="w-48 mt-4 border rounded"
        />
        <button
        onClick={() =>
          addToCart({
            id: data.id,
            title: data.title,
            price: data.price,
            image: data.image,
            quantity: 1,
          })
        }
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}


