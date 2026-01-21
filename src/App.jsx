import React, { useState } from "react";

export default function App() {
  const [display, setDisplay] = useState("0");

  const handleClick = (value) => {
    setDisplay(display === "0" ? value : display + value);
  };

  const clearDisplay = () => setDisplay("0");

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 animate-bg-pulse p-4">
      <div className="bg-gray-800 p-6 sm:p-8 rounded-3xl w-full max-w-xs shadow-2xl">
        {/* Display */}
        <div className="bg-black text-white text-2xl p-4 rounded mb-4 text-right overflow-x-auto whitespace-nowrap">
          {display}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {/* Top Row */}
          <button
            onClick={clearDisplay}
            className="col-span-2 btn bg-gradient-to-r from-red-500 to-red-400"
          >
            C
          </button>
          <button
            onClick={() => handleClick("/")}
            className="btn bg-gradient-to-r from-orange-500 to-orange-400"
          >
            ÷
          </button>
          <button
            onClick={() => handleClick("*")}
            className="btn bg-gradient-to-r from-orange-500 to-orange-400"
          >
            ×
          </button>

          {/* Numbers 7-9 */}
          {["7", "8", "9"].map((n) => (
            <button key={n} onClick={() => handleClick(n)} className="btn bg-gray-700">
              {n}
            </button>
          ))}
          <button
            onClick={() => handleClick("-")}
            className="btn bg-gradient-to-r from-orange-500 to-orange-400"
          >
            −
          </button>

          {/* Numbers 4-6 */}
          {["4", "5", "6"].map((n) => (
            <button key={n} onClick={() => handleClick(n)} className="btn bg-gray-700">
              {n}
            </button>
          ))}
          <button
            onClick={() => handleClick("+")}
            className="btn bg-gradient-to-r from-orange-500 to-orange-400"
          >
            +
          </button>

          {/* Numbers 1-3 */}
          {["1", "2", "3"].map((n) => (
            <button key={n} onClick={() => handleClick(n)} className="btn bg-gray-700">
              {n}
            </button>
          ))}
          <button
            onClick={calculate}
            className="row-span-2 btn bg-gradient-to-r from-green-500 to-green-400"
          >
            =
          </button>

          {/* Number 0 and decimal */}
          <button
            onClick={() => handleClick("0")}
            className="col-span-2 btn bg-gray-700"
          >
            0
          </button>
          <button onClick={() => handleClick(".")} className="btn bg-gray-700">
            .
          </button>
        </div>
      </div>
    </div>
  );
}
