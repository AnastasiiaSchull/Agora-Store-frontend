"use client";

import "@/styles/spinner.css";

type SpinnerProps = {
  fullScreen?: boolean;
  size?: "small" | "medium" | "large";
  color?: string;
};

const Spinner = ({ fullScreen = false, size = "large", color = "#333" }: SpinnerProps) => {
  const sizePx = {
    small: 20,
    medium: 40,
    large: 60,
  }[size];

  const borderWidth = sizePx! / 6;

  const spinnerStyle = {
    width: `${sizePx}px`,
    height: `${sizePx}px`,
    borderWidth: `${borderWidth}px`,
    borderTopColor: color, // только верхняя граница управляется пропом
  };

  return (
    <div className={fullScreen ? "spinner-fullscreen" : "spinner-container"}>
      <div className="spinner" style={spinnerStyle} />
    </div>
  );
};
export default Spinner;

