import { useEffect, useMemo, useState } from "react";
import {
  fetchProperties,
  addProperty as apiAddProperty
} from "./services/api";
import PropertyCard from "./components/PropertyCard";
import PropertyModal from "./components/PropertyModal";
import AddPropertyForm from "./components/AddPropertyForm";
import "./index.css";

export default function App() {
  const [properties, setProperties] = useState([]);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const { data } = await fetchProperties();
    setProperties(data.reverse()); // newest first
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const addProperty = async (data) => {
    await apiAddProperty(data);
    await loadData();
  };

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesType = typeFilter === "all" || p.type === typeFilter;
      const q = query.toLowerCase();
      const matchesSearch =
        p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [properties, query, typeFilter]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Property Listings</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or location"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border p-2 rounded w-full md:w-52"
        >
          <option value="all">All Types</option>
          {Array.from(new Set(properties.map((p) => p.type))).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Listing grid */}
      {loading ? (
        <p>Loading…</p>
      ) : filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} onView={setSelected} />
          ))}
        </div>
      ) : (
        <p>No properties found.</p>
      )}

      {/* Add form */}
      <h2 className="text-2xl font-semibold mt-12 mb-4">Add New Property</h2>
      <AddPropertyForm onSubmit={addProperty} />

      {/* Modal */}
      <PropertyModal open={!!selected} property={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
