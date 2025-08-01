import { useState } from "react";

const defaultForm = {
  name: "",
  type: "",
  price: "",
  location: "",
  description: "",
  image: "",
  lat: "",
  lng: ""
};

export default function AddPropertyForm({ onSubmit }) {
  const [formData, setFormData] = useState(defaultForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({
      ...formData,
      price: Number(formData.price)
    });
    setFormData(defaultForm);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 border p-4 rounded-lg">
      {["name", "type", "location", "price"].map((field) => (
        <input
          key={field}
          name={field}
          value={formData[field]}
          onChange={handleChange}
          placeholder={field[0].toUpperCase() + field.slice(1)}
          required
          className="border p-2 rounded"
          type={field === "price" ? "number" : "text"}
        />
      ))}

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
        required
        rows={3}
        className="border p-2 rounded"
      />

      <input
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="Image URL (optional)"
        className="border p-2 rounded"
      />

      <div className="flex gap-2">
        <input
          name="lat"
          value={formData.lat}
          onChange={handleChange}
          placeholder="Latitude (optional)"
          className="border p-2 rounded w-1/2"
        />
        <input
          name="lng"
          value={formData.lng}
          onChange={handleChange}
          placeholder="Longitude (optional)"
          className="border p-2 rounded w-1/2"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        disabled={loading}
      >
        {loading ? "Saving…" : "Add Property"}
      </button>
    </form>
  );
}
