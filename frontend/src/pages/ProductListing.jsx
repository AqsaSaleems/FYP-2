import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Backend not running");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
  if (error) return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;

  return (
    <div style={{ padding: "30px" }}>
      {/* Header + Admin Button */}
      <div style={headerStyle}>
        <h1>Our Products</h1>
        <button onClick={() => navigate("/admin/add-product")} style={adminBtnStyle}>
          + Add Product (Admin)
        </button>
      </div>

      {products.length === 0 ? (
        <p style={{ textAlign: "center" }}>No products available</p>
      ) : (
        <div style={gridStyle}>
          {products.map((product) => (
            <div key={product._id} style={cardStyle}>
              <img
                src={product.image || "https://via.placeholder.com/300"}
                alt={product.name}
                style={imageStyle}
              />
              <h3>{product.name}</h3>
              <p>
                <strong>Price:</strong> {product.price ? `Rs. ${product.price}` : "Not set"}
              </p>
              <p>
                <strong>Rating:</strong> {product.rating ? `⭐ ${product.rating}` : "Not rated"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== Styles ===== */
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const adminBtnStyle = {
  padding: "10px 15px",
  backgroundColor: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "20px",
  marginTop: "30px",
};

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "15px",
  textAlign: "center",
  backgroundColor: "#fff",
};

const imageStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
  borderRadius: "8px",
};

export default ProductListing;
