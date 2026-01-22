import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number },
  image: { type: String },
  category: { type: String, default: "ALL" } // ✅ category field
});

export default mongoose.model("Product", productSchema);
