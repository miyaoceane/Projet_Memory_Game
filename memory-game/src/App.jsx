import { useState, useEffect } from "react";
import Board from "./components/Board";
import DifficultySelector from "./components/DifficultySelector";
import { LEVELS, createGame } from "./utils/gameConfig";
import { GameStart } from './components/GameStart.jsx';
import { GameEnd } from './components/GameEnd.jsx';
import "./App.css";

export default function App() {
  // --- États du Jour 1 ---
  const [difficulty, setDifficulty] = useState("facile");   // niveau de difficulté
  const [cards, setCards] = useState([]);    //cartes
  const [firstChoice, setFirstChoice] = useState(null);   // premier choix du joueur
  const [secondChoice, setSecondChoice] = useState(null);     // Second choix du joueur

  // --- États déclarés maintenant, utilisés aux Jours 2 et 3 ---
  const [moves, setMoves] = useState(0);        // tentatives : Les paires de cartes que le joueur a retourné 
  const [score,setScore] = useState(0);
  const [time, setTime] = useState(90); // chronomètre en secondes
  const [disabled, setDisabled] = useState(false);   // bloque les clics pendant la comparaison

  const [message,setMessage] = useState("");
  const [started, setStarted] = useState(false); 
  const [ended,setEnded] = useState(false);
  const [matchedCards,setMatchedCards] = useState([]);

  function resetGame() {
    setCards(createGame(difficulty));
    setFirstChoice(null);
    setSecondChoice(null);
    setMoves(0);
    setScore(0);
    setTime(90);
    setMatchedCards([]);
    setMessage("");
    setEnded(false);
  }
  // Nouveau paquet à chaque changement de niveau
  useEffect(() => {
    resetGame();
    setCards(createGame(difficulty));
    setFirstChoice(null);
    setSecondChoice(null);
    setMoves(0);
    setTime(90);
  }, [difficulty]);

  //---------------------------SCORE ET TENTATIVES--------------------------
  useEffect(() => {
    if (firstChoice && secondChoice) {
      setMoves((moves+1) );
      if (firstChoice.face === secondChoice.face) {
        setScore((score) => score + 2);
        setMessage("Bien jouer !");
        setTimeout(() =>{
          setMessage("");
        },1000); 
        firstChoice.matched = true;
        secondChoice.matched = true;
        console.log("matched");
        setMatchedCards(matchedCards => [...matchedCards, firstChoice, secondChoice]);
        console.log(matchedCards)
        setFirstChoice(null);
        setSecondChoice(null); 
      } else if (firstChoice.face !== secondChoice.face){
          setScore((score) => score - 1);
          setMessage("oh non pas de chance !");
          setTimeout(() =>{
            setMessage("");
          },1000); 
          setDisabled(true);
          setTimeout(() =>{
            setFirstChoice(null);
            setSecondChoice(null);
            setDisabled(false); 
          },2000);               
           
      }
    }
  }, [secondChoice]);
//--------
  useEffect(() => {
    
     if (cards.length > 0 && cards.length === matchedCards.length){
      setTimeout(()=>{
        console.log("hou");
        setEnded(true);
      }, 1000)
     }
  },[matchedCards])

  useEffect(()=>{
    if( score < 1){
      setScore(0);
    }
  },[score])

  //-------------------------CHRONOMETRE--------------------------------
  useEffect(() => {
    if (!started || ended) return;
    const id = setInterval(() => { // avec setInterval on a une boucle 
      setTime((t) => t - 1)        
    }, 1000);
    return () => clearInterval(id);
  }, [started, ended]);
  useEffect(()=>{
    if (time === 0 ){
      setEnded(true);
    }
  },[time])

  // -----------------------DEBUT ET FIN DE LA PARTIE-------------------------
  function handleStart() {
    resetGame();
    setStarted(true);
  }

  //-----------------ASSIGNATION DE FIRST CHOICE ET SECOND CHOICE----------------------
  //Cette fonction decide si la carte cliqué peut etre le premier choix ou le second choix
  //On vérifie également si la carte cliqué peut doit être retourné ou non (si elle choisissable ou non)  
  function handleChoice(card) {
    if (disabled || card.matched) {
      return;         // clics bloqués pour les paires trouvées 
    }
    if (firstChoice && card.id === firstChoice.id) {
      return;             // même carte cliquée 2 fois
    } 
    firstChoice ? setSecondChoice(card) : setFirstChoice(card);
  }
  
  if(!started){
    return <GameStart onStart={handleStart} />;
  }
  if (ended){
    return <GameEnd score={score} time={time} tentative={moves} reStart={handleStart} />;
  }
  return (
    <div className="app">
      <h1>Memory Game</h1>
      <DifficultySelector level={difficulty} onChange={setDifficulty} />
      <div className="infos">
        <span>Tentatives : {moves}</span>
        <span>Score : {score}</span>
        <span>Temps : {time} s</span>
      </div>
      <Board
        cards={cards}
        cols={LEVELS[difficulty].cols}//
        firstChoice={firstChoice}
        secondChoice={secondChoice}
        onChoose={handleChoice}
      />
      {message && <h3 id="message">{message}</h3>}
    </div>
    
  );
}