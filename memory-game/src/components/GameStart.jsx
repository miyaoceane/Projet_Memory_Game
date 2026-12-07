import PropTypes from "prop-types";
export function GameStart({ onStart }){
    return(
        <div>
            <h1>Memory Game</h1>
            <h3>Pour commencer la partie, veuillez cliquer sur le bouton start !</h3>
            <div className="infos-container">
                <h4>Règles du jeu</h4>
                <p>Vous disposez de 90 secondes pour niveau de difficulté : facile, intermédiaire et difficle </p>
                <p>Vous avez un certains nombre de cartes retournées et vous devez trouver les pairs de cartes identiques</p>
                <p>Le jeu prend fin après que toutes les cartes ai été retourné</p>
                <p>Le jeu prend se termine égalemnt à la fin du temps imparti que vous ayez trouver toutes pairs ou non</p>
                <p>Vous trouverez votre score à la fin</p>
                <p>Amusez-vous !</p>
            </div>
            <br />
            <br />
            <button id="start-button" onClick={onStart}> START</button>
        </div>
    );
}
GameStart.propTypes = {
  onStart: PropTypes.func.isRequired,
};