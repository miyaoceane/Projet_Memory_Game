import PropTypes from "prop-types";

export function GameEnd({score, time, tentative, reStart}){
    return(
        <div className="start-screen">
            <h3 style={{ color: "#f6b400f6", fontSize: "40px" }}>Partie terminée !</h3>
            <div className="infos-container">
                <p id="resultat">Résultats</p>
                <p className="resultat"> Score : {score} </p>
                <p className="resultat"> Temps : {time} s</p>
                <p className="resultat"> Tentatives : {tentative}</p>
            </div>
            <br />
            <br />
            <div><button id="end-button" onClick={reStart}> Restart </button></div>    
        </div>
    );
}
GameEnd.propTypes = {
    score: PropTypes.number.isRequired,
    time: PropTypes.number.isRequired,
    tentative: PropTypes.number.isRequired,
    reStart: PropTypes.func.isRequired,
};
