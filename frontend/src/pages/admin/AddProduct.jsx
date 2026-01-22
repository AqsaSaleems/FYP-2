import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    rating: "",
    image: "",
    category: "ALL", // default category
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    // in AddProduct.js
const res = await fetch("http://localhost:5000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ...product, price: Number(product.price), rating: Number(product.rating), category: product.category || "Men" })
});


      if (!res.ok) throw new Error("Failed to add product");

      alert("Product added successfully!");
      navigate("/products");
    } catch (err) {
      console.error(err);
      alert("Error adding product. Make sure backend is running!");
    }
  };

  return (
    <div style={pageStyle}>
      <h2>Add Product (Admin)</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price (PKR)"
          value={product.price}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          min="1"
          max="5"
          value={product.rating}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={product.image}
          onChange={handleChange}
        />
        {/* ✅ Category Dropdown */}
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option value="ALL">ALL</option>
          <option value="MEN">MEN</option>
          <option value="WOMEN">WOMEN</option>
          <option value="KIDS">KIDS</option>
        </select>

        <button type="submit" style={submitBtnStyle}>Add Product</button>
      </form>
    </div>
  );
};

/* ===== Styles ===== */
const pageStyle = {
  padding: "20px",
  maxWidth: "500px",
  margin: "50px auto",
  backgroundColor: "#f9f9f9",
  borderRadius: "10px",
  boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  marginTop: "15px",
};

const submitBtnStyle = {
  padding: "10px",
  backgroundColor: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  borderRadius: "5px",
};

export default AddProduct;
