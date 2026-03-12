export const productSchema = {
  type: "object",
  properties: {
    id: { type: "number" },
    title: { type: "string" },
    description: { type: "string" },
    price: { type: "number" },
    discountPercentage: { type: "number" },
    rating: { type: "number" },
    stock: { type: "number" },
    brand: { type: "string" },
    category: { type: "string" },
    thumbnail: { type: "string" },
  },
  required: ["id", "title", "description", "price", "rating"],
};
