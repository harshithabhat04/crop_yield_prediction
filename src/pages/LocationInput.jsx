import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../App.css';
import '../index.css';


export default function LocationInput() {
  const [location, setLocation] = useState("");
  const [crop, setCrop] = useState("");
  const [year, setYear] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    // Simple validation for year (e.g., 4 digits)
    if (location && crop && year && /^\d{4}$/.test(year)) {
      navigate("/prediction", {
        state: { location, crop, year },
      });
    } else {
      alert("Please enter a valid 4-digit year");
    }
  };

  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-semibold"> Select Your Location</h2>

      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="mt-4 px-4 py-2 border rounded"
      >
        <option value="">-- Select a district --</option>
        <option value="Udupi">Udupi</option>
        <option value="Gadag">Gadag</option>
        <option value="Mandya">Mandya</option>
        <option value="Tumkur">Tumkur</option>
      </select>

      <h2 className="text-2xl font-semibold mt-10"> Select Crop</h2>

      <select
        value={crop}
        onChange={(e) => setCrop(e.target.value)}
        className="mt-4 px-4 py-2 border rounded"
      >
        <option value="">-- Select a crop --</option>
        <option value="Rice">Rice</option>
        <option value="Coconut">Coconut</option>
      </select>

      <h2 className="text-2xl font-semibold mt-10"> Enter Year</h2>

      <input
        type="text"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="e.g. 2025"
        maxLength={4}
        className="mt-4 px-4 py-2 border rounded text-center"
      />

      <br />

      <button
        onClick={handleSubmit}
        disabled={!location || !crop || !year}
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        Continue
      </button>
    </div>
  );
}
