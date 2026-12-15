import { useState } from "react";
import SnackCard from "./components/SnackCard";
import { SNACKS } from "./data.js";

export default function App() {
  //შევქმნათ state და შევინახოთ მასში არჩეული სნექი

  return (
    <main>
      <h1>Snack Picker</h1>

      <div className="snacks">
        {/* {map() დახმარებით გამოვიტანოთ ყველა სნექი ეკრანზე} */}
      </div>

      {/* {conditional rendering-ის დახმარებით გამოვიტანოთ ან არჩეული სნექის დეტალები ან ტექსტი Pick a snack} */}
      {/* {
        <p>Pick a snack!</p>     
        <p>
          You picked {emoji} {name} —{" "}
          {price} ₾
        </p>
      } */}
    </main>
  );
}
