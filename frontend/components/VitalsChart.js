import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import api from "../api";

export default function VitalsChart() {
  const [vitals, setVitals] = useState([]);

  useEffect(() => {
    api.get("/vitals").then(res => setVitals(res.data));
  }, []);

  return (
    <Line
      data={{
        labels: vitals.map(v => v.date),
        datasets: [{
          label: "Vitals",
          data: vitals.map(v => v.value)
        }]
      }}
    />
  );
}
