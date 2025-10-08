import React, { useState } from "react";
import "../App.css"; // import CSS 

export default function ColorBox({ color, palette = [] }) {
  const [bgColor, setBgColor] = useState(color || "#cccccc");

  // Change the color when clicked
  function changeColor() {
    if (!palette || palette.length === 0) return;

    // Pick a random color from the palette
    const randomIndex = Math.floor(Math.random() * palette.length);
    setBgColor(palette[randomIndex]);
  }

  return (
    <div
      className="color-box"
      onClick={changeColor}
      style={{ backgroundColor: bgColor }}
      title="Click me to change color!"
    />
  );
}
