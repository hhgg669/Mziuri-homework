import { useState } from "react";
import { MENU } from "./data";
import MenuButton from "./components/MenuButton";
import MenuSection from "./components/MenuSection";

export default function App() {
  //შევქმნათ state და შევინახოთ მასში არჩეული კერძი

  return (
    <main>
      <h1>Cafe Menu</h1>
      <div className="tabs">
        {/* {map() დახმარებით გამოვიტანოთ ყველა ღილაკი} */}
      </div>

      {/* {conditional rendering-ის დახმარებით გამოვიტანოთ ან MenuSection ან p} */}
      {/* <MenuSection section={selectedMenu} />
      <p className="hint">Choose a menu.</p> */}
    </main>
  );
}
