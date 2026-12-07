import PropTypes from "prop-types";
import Card from "./Card";

export default function Board({ cards, cols, firstChoice, secondChoice, onChoose }) {
  return (
    <div className="board" style={{ gridTemplateColumns: `repeat(${cols}, 90px)`}}> 
      {cards.map((card) => (
        <Card
          key={card.id} // key identifiant unique 
          card={card}

          flipped={     // Ici on trouve la valeur de fipped : true ou false
            card.matched ||     // la carte a t-elle déjà été résolu ? oui : true | non : false
            card.id === firstChoice?.id ||      // si son a le premeir choix on recupere son id et on le compare a celui de card 
            card.id === secondChoice?.id        // si  on a le second choix on recupere son id et on le compare a celui de card
          }
          // si on a ni firstChoice ni secondChoice on obtient card.id === undefined : false
          onChoose={onChoose}
        />
      ))}
    </div>
  );
}

Board.propTypes = {
  cards: PropTypes.array.isRequired,
  cols: PropTypes.number.isRequired,
  firstChoice: PropTypes.object,
  secondChoice: PropTypes.object,
  onChoose: PropTypes.func.isRequired,
};