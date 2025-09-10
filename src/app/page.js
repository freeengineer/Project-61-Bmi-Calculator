"use client";

import { useState, useMemo } from "react";

export default function Home() {
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(175);

  const bmi = useMemo(() => {
    const heighttometer = height / 100;
    return (weight / (heighttometer * heighttometer)).toFixed(1);
  }, [weight, height]);

  const categorized = useMemo(() => {
    const val = parseFloat(bmi);
    if (val < 18) return "Zayıf";
    else if (val < 25) return "Normal";
    else if (val < 30) return "Fazla Kilolu";
    else return "Obez";
  }, [bmi]);

  return (
    <div className="container">
      <h1>BMI Hesaplayıcı</h1>

      <div className="w-div">
        <label>
          Kilo: {weight} kg
          <input
            type="range"
            min={40}
            max={200}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="h-div">
        <label>
          Boy: {height} cm
          <input
            type="range"
            min={120}
            max={220}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
          />
        </label>
      </div>

      <div>
        <h2>BMI : {bmi}</h2>
        <p>
          Kategori : <strong>{categorized}</strong>
        </p>
      </div>
    </div>
  );
}
