import React from "react";
import "./App.css";

function App() {

  // Array of favorite foods
  const favoriteFoods = ["Pizza", "Burger", "Ice Cream"];

  // Function to show message
  const showLove = (food) => {
    document.getElementById("message").innerText =
      "I love " + food + "!";
  };

  return (
    <div className="container mt-5 text-center">

      <h1 className="mb-4">My Favorite Foods</h1>

      {/* Food List */}
      <ul className="list-group mb-4">
        {favoriteFoods.map((food, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {food}
            <button
              className="btn btn-primary btn-sm"
              onClick={() => showLove(food)}
            >
              Love It
            </button>
          </li>
        ))}
      </ul>

      {/* Message */}
      <p id="message" className="fw-bold">
        Select a food that you love!
      </p>

    </div>
  );
}

export default App;