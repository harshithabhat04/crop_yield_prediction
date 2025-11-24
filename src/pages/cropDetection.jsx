import { Link } from "react-router-dom";

export default function CropDetection() {
  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold">🛰️ Crop Detection Result</h2>
      <p className="mt-4">🌾 Detected Crop: Paddy</p>
      <p className="mt-2">🖼️ NDVI Map: [image goes here]</p>

      <Link to="/prediction">
        <button className="mt-6 px-6 py-2 bg-green-700 text-white rounded">
          Proceed to Prediction
        </button>
      </Link>
    </div>
  );
}
