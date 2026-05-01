import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    systolic: "",
    diastolic: "",
    age: "",
    weight: "",
    heartRate: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const classifyBP = (sys: number, dia: number) => {
    // Low BP first
    if (sys < 90 || dia < 60) return "Low Blood Pressure ⚠️";

    if (sys > 180 || dia > 120) return "Hypertensive Crisis 🚨";
    if (sys >= 140 || dia >= 90) return "Stage 2 Hypertension";
    if (sys >= 130 || dia >= 80) return "Stage 1 Hypertension";
    if (sys >= 120 && dia < 80) return "Elevated";

    return "Normal";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const sys = Number(form.systolic);
    const dia = Number(form.diastolic);

    if (!sys || !dia) {
      alert("Please enter valid BP values");
      return;
    }

    const res = classifyBP(sys, dia);
    setResult(res);
  };

  return (
    <div className="app">
      <div className="dashboard">
        <h1>🩺 Health Monitor Dashboard</h1>

        <div className="grid">
          {/* Input Card */}
          <div className="card">
            <h2>Enter Vitals</h2>

            <form onSubmit={handleSubmit}>
              <div className="input-row">
                <input
                  name="systolic"
                  placeholder="Systolic"
                  onChange={handleChange}
                />
                <input
                  name="diastolic"
                  placeholder="Diastolic"
                  onChange={handleChange}
                />
              </div>

              <div className="input-row">
                <input name="age" placeholder="Age" onChange={handleChange} />
                <input
                  name="weight"
                  placeholder="Weight (kg)"
                  onChange={handleChange}
                />
              </div>

              <input
                name="heartRate"
                placeholder="Heart Rate (bpm)"
                onChange={handleChange}
              />

              <button type="submit">Analyze</button>
            </form>
          </div>

          {/* Result Card */}
          <div className="card result-card">
            <h2>Result</h2>

            {result ? (
              <>
                <p className="reading">
                  {form.systolic}/{form.diastolic} mmHg
                </p>

                <div
                  className="badge"
                  style={{
                    background:
                      result.includes("Low")
                        ? "#38bdf8"
                        : result.includes("Normal")
                        ? "#16a34a"
                        : result.includes("Elevated")
                        ? "#eab308"
                        : result.includes("Stage 1")
                        ? "#f97316"
                        : result.includes("Stage 2")
                        ? "#dc2626"
                        : "#7f1d1d",
                  }}
                >
                  {result}
                </div>
              </>
            ) : (
              <p className="placeholder">Enter values to see result</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;