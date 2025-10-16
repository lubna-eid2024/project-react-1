import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");


  const generateRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

 
  useEffect(() => {
    const intervalId = setInterval(() => {
      setBackgroundColor(generateRandomColor());
    }, 1000);

 
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: backgroundColor,
        transition: "background-color 1s ease",
      }}
    >
      <div className="text-center">
        <h1 className="display-4 fw-bold mb-3">Welcome to My App</h1>
        <p className="fs-5 mb-4">Crud System.</p>
        <Link
          to={"/Product"}
          className="btn btn-primary btn-lg px-4 py-2 rounded-4 fw-semibold shadow"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
