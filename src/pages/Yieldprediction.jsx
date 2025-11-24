import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useLocation } from "react-router-dom";
import '../App.css';
import '../index.css';


const data = [
  { year: 2015, yield: 3.2 },
  { year: 2017, yield: 3.8 },
  { year: 2019, yield: 4.0 },
  { year: 2021, yield: 4.3 },
  { year: 2025, yield: 4.6 }, // predicted
];

export default function YieldPrediction() {
  const locationData = useLocation();
  const { location, crop, year } = locationData.state || {};

  // Filter data up to the entered year if possible
  const enteredYear = Number(year);
  const filteredData = isNaN(enteredYear)
    ? data
    : data.filter((d) => d.year <= enteredYear);

  // Try to get yield for entered year, else latest available
  const currentYield =
    data.find((d) => d.year === enteredYear)?.yield ||
    data[data.length - 1].yield ||
    "N/A";

  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold">Yield Prediction</h2>

      <p className="mt-2">
        {location || "District"} | {crop || "Crop"} | {year || "Year"}
      </p>
      <p className="mt-2 text-lg">
        Expected Yield: {currentYield} tons/hectare
      </p>

      <div className="mt-8 mx-auto w-full max-w-md">
        <LineChart width={400} height={250} data={filteredData}>
  <CartesianGrid stroke="black" />
  <XAxis 
    dataKey="year" 
    tick={{ fill: "black", fontSize: 14 }} 
    stroke="black" 
  />
  <YAxis 
    tick={{ fill: "black", fontSize: 14 }} 
    stroke="black" 
  />
  <Tooltip />
  <Line type="monotone" dataKey="yield" stroke="#00b894" dot={{ fill: "#00b894" }} />
</LineChart>

      </div>
    </div>
  );
}
