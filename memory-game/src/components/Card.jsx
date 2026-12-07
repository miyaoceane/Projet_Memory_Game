import PropTypes from "prop-types";

export default function Card({ card, flipped, onChoose }) {
  return (
    <div className="card-container">
      <div
        className={`card ${flipped ? "flipped" : ""}`}
        onClick={() => onChoose(card)}
      >
        <div className="card-face front">{card.face}</div>
        <div className="card-face back">?</div>
      </div>
    </div>
  );
}

Card.propTypes = {
  card: PropTypes.shape({
    id: PropTypes.number.isRequired,
    face: PropTypes.string.isRequired,
    matched: PropTypes.bool.isRequired,
  }).isRequired,
  flipped: PropTypes.bool.isRequired,
  onChoose: PropTypes.func.isRequired,
};