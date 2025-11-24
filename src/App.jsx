import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LocationInput from "./pages/LocationInput";
import CropDetection from "./pages/CropDetection";
import YieldPrediction from "./pages/YieldPrediction";
import Insights from "./pages/Insights";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/location" element={<LocationInput />} />
        <Route path="/crop-detection" element={<CropDetection />} />
        <Route path="/prediction" element={<YieldPrediction />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </Router>
  );
}

export default App;
