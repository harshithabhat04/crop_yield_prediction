import { Link } from "react-router-dom";
import '../App.css';
import '../index.css';

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-green-700 to-emerald-500">
      <div className="bg-white bg-opacity-10 backdrop-blur-lg p-12 rounded-2xl shadow-2xl text-center max-w-2xl w-full">
        <h1 className="text-5xl font-extrabold  text-white mb-6 drop-shadow-lg">
           Crop Yield Prediction
        </h1>
        <p className="text-xl text-gray-200 mb-8 font-medium">
          
        </p>
        <Link to="/location">
          <button className="px-8 py-4 text-lg bg-lime-400 hover:bg-lime-300 text-gray-900 font-bold rounded-full transition-all duration-300 shadow-lg">
             Start Prediction
          </button>
        </Link>
      </div>
    </div>
  );
}
