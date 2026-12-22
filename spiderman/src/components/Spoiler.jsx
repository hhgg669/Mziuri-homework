import spiderman from "../assets/spiderman.png";
import tomHolland from "../assets/tom-holland.png";

function Spoiler() {
  let hidden = true;
  let image = spiderman;

  if (!hidden) {
    image = tomHolland;
  }

  return (
    <>
      <img src={spiderman} alt="spiderman" className="spiderman-image" />
      <p className="message">
        {hidden ? "???" : "Peter parker is the spiderman"}
      </p>
      <button className="btn" onClick={() => (hidden = !hidden)}>
        {hidden ? "Reveal Identity" : "Hide Identity"}
      </button>
    </>
  );
}

export default Spoiler;
