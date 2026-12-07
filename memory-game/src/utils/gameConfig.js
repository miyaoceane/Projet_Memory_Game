import App from '../App.jsx'
export const LEVELS = {
  facile:    { label: "Facile",    pairs: 4,  cols: 4 },
  moyen:     { label: "Moyen",     pairs: 6,  cols: 4 },
  difficile: { label: "Difficile", pairs: 10, cols: 5 },
};

const LIST_FACE = ["🐶", "🐱", "😡", "🐼", "🐸", "🦁", "🐵", "🐙", "🦄", "🐢"];
let isStarted = false;

export function createGame(level) {
  const { pairs } = LEVELS[level]; // on recupere le nombre de paires
  const chosen = LIST_FACE.slice(0, pairs);// on récupère les elements de la liste necessaire en fonction de nombre de paires sans toucher a l'original

  // chaque face en double, avec un id unique
  const pack = [...chosen, ...chosen].map((face, index) => ({
    id: index,
    face,
    matched: false, // carte résolue ? 
  }));

  // mélange 
  for (let i = pack.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pack[i], pack[j]] = [pack[j], pack[i]];
  }
  console.log(pack);
  return pack;
}


