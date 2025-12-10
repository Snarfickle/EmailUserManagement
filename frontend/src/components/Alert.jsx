import React from "react";
import "./ComponentCSS/Alert.css";

export default function Alert({ type = "success", message }) {
  if (!message) return null;

  return (
    <div className={`alert-banner ${type}`}>
      {message}
    </div>
  );
}
