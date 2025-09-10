import React, { useState } from "react";

function App() {
  const [color, setColors] = useState("Green");
  return (
    <div
      className="w-full  h-screen  duration-200 "
      style={{ background: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0  px-2  ">
        <div className="flex flex-wrap justify-center rounded-3xl bg-white px-3 py-2 gap-3 shadow-2xl ">
          <button
            onClick={() => setColors("red")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " red" }}
          >
            RED
          </button>
          <button
            onClick={() => setColors("blue")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " blue" }}
          >
            BLUE
          </button>
          <button
            onClick={() => setColors("purple")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " purple" }}
          >
            PURPLE
          </button>
          <button
            onClick={() => setColors("black")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " black" }}
          >
            BLACK
          </button>
          <button
            onClick={() => setColors("pink")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " pink" }}
          >
            PINK
          </button>
          <button
            onClick={() => setColors("orange")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " orange" }}
          >
            ORANGE
          </button>
          <button
            onClick={() => setColors("brown")}
            className=" rounded-3xl px-7 py-2 text-white"
            style={{ background: " brown" }}
          >
            BROWN
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
