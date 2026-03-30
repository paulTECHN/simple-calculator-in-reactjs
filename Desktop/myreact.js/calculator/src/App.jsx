import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => setInput(input + value);
  const calculate = () => {
    try { setInput(eval(input).toString()); }
    catch { setInput("Error"); }
  };
  const clear = () => setInput("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-72">
        <input
          type="text"
          value={input}
          readOnly
          className="w-full mb-4 p-4 text-right text-2xl bg-gray-700 text-white rounded-lg"
        />
        <div className="grid grid-cols-4 gap-3">
          {["7","8","9","/","4","5","6","*","1","2","3","-","0","C","=","+"].map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === "C") clear();
                else if (btn === "=") calculate();
                else handleClick(btn);
              }}
              className={`p-4 rounded-lg text-lg font-semibold ${
                btn === "=" ? "bg-green-500 hover:bg-green-400"
                : btn === "C" ? "bg-red-500 hover:bg-red-400"
                : ["+", "-", "*", "/"].includes(btn) ? "bg-blue-500 hover:bg-blue-400"
                : "bg-gray-600 hover:bg-gray-500"
              } text-white`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
  
}
