

export default function PropertyCard({ property, onView }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm flex flex-col gap-2">
      <h2 className="text-lg font-semibold">{property.name}</h2>
      <p className="text-sm text-gray-500">{property.type} • {property.location}</p>
      <p className="text-blue-600 font-bold">₹{property.price.toLocaleString()}</p>
      <p className="text-sm line-clamp-2">{property.description}</p>
      <button
        className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded"
        onClick={() => onView(property)}
      >
        View
      </button>
    </div>
  );
}
