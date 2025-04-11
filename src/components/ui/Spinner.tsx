"use client";

import "@/styles/spinner.css";

type SpinnerProps = {
    fullScreen?: boolean;
    size?: "small" | "medium" | "large";   
  };
  
  const Spinner = ({ fullScreen = false, size = "large"}: SpinnerProps) => {
    const sizePx = {
      small: 20,
      medium: 40,
      large: 60,
    }[size];
  
    const spinnerStyle = {
      width: `${sizePx}px`,
      height: `${sizePx}px`,
      borderWidth: `${sizePx! / 6}px`,
    };
  
    return (
      <div className={fullScreen ? "spinner-fullscreen" : "spinner-container"}>
        <div className="spinner" style={spinnerStyle} />
      </div>
    );
  };
  
  export default Spinner;
