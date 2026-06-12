import { useState } from "react";
import './index.css'
import "./App.css";

const circleStyle = {
  display: "flex",
  justifyContent: "space-around",
};

const liStyle = {
  listStyle: "none",
  borderRadius: "50%",
  width: "50px",
  height: "50px",
  backgroundColor: "lightgray",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "black",
};

const data = [
  "Step 1: Learn React",
  "Step 2: Earn From Development",
  "Step 3: Invest Your Income",
];

function App() {
  const [step, setStep] = useState(1);

  return (
    <>
      <div id="firstDiv">
        <ul style={circleStyle}>
          <li
            style={{
              ...liStyle,
              backgroundColor: step == 1 ? "blue" : "lightgray",
              color: step == 1 ? "white" : "black",
            }}
          >
            1
          </li>
          <li
            style={{
              ...liStyle,
              backgroundColor: step == 2 ? "blue" : "lightgray",
              color: step == 2 ? "white" : "black",
            }}
          >
            2
          </li>
          <li
            style={{
              ...liStyle,
              backgroundColor: step == 3 ? "blue" : "lightgray",
              color: step == 3 ? "white" : "black",
            }}
          >
            3
          </li>
        </ul>
      </div>
      <div id="SecondDiv">
        <h1>{data[step-1]}</h1>
      </div>
      <div id="btns">
        <button onClick={()=> step > 1? setStep(step - 1):setStep(3)} className="btn">Previous</button>
        <button onClick={()=> step < 3? setStep(step + 1):setStep(1)} className="btn" >Next</button>
      </div>
    </>
  );
}

export default App;
