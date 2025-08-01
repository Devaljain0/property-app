export default function PropertyModal({ open, property, onClose }) {
  if (!open || !property) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg p-6 relative">
        <button
          className="absolute top-2 right-2 text-xl font-bold"
          onClick={onClose}
        >
          &times;
        </button>

        <img
          src={property.image || "/placeholder.jpg"}
          alt={property.name}
          className="w-full h-48 object-cover rounded-md mb-4"
        />

        <h2 className="text-2xl font-semibold mb-2">{property.name}</h2>
        <p className="text-gray-600 mb-1">
          <strong>Type:</strong> {property.type}
        </p>
        <p className="text-gray-600 mb-1">
          <strong>Location:</strong> {property.location}
        </p>
        <p className="text-gray-600 mb-1">
          <strong>Price:</strong> ₹{property.price.toLocaleString()}
        </p>
        <p className="mb-4">{property.description}</p>

        
      </div>
    </div>
  );
}
