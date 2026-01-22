import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <h2>Loading product...</h2>;

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
      <img
        src={product.image || "https://via.placeholder.com/400"}
        alt={product.name}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h1>{product.name}</h1>
      <p>{product.description || "No description available"}</p>
      <p><strong>Price:</strong> {product.price > 0 ? `Rs. ${product.price}` : "Not set"}</p>
      <p><strong>Rating:</strong> {product.rating > 0 ? `⭐ ${product.rating}` : "Not rated"}</p>
    </div>
  );
}

export default ProductDetail;
