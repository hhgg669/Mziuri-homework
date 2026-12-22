import { useState } from "react";
import SnackCard from "./components/SnackCard";
import { SNACKS } from "./data.js";

export default function App() {
  const [selectedSnackId, setSelectedSnackId] = useState(null);

  const selectedSnack =
    SNACKS.find((snack) => snack.id === selectedSnackId) || null;

  function handleSelectSnack(snack) {
    setSelectedSnackId(snack.id);
  }

  return (
    <main>
      <h1>Snack Picker</h1>

      <div className="snacks">
        {SNACKS.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            isSelected={snack.id === selectedSnackId}
            onSelect={handleSelectSnack}
          />
        ))}
      </div>

      {selectedSnack ? (
        <p>
          You picked {selectedSnack.emoji} {selectedSnack.name} —{" "}
          {selectedSnack.price} ₾
        </p>
      ) : (
        <p>Pick a snack!</p>
      )}
    </main>
  );
}
