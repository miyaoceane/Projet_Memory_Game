import PropTypes from "prop-types";
import { LEVELS } from "../utils/gameConfig";

export default function DifficultySelector({ level, onChange }) {
  return (
    <div className="levels">
      {Object.keys(LEVELS).map((key) => ( //object.keys () renvoie la liste des clés d'un objet
        <button
          key={key}// key est un prop special de react il donne une identité unique 
                   //pour que react puisse les identifier quand la liste change 
                   
          className={key === level ? "active" : ""}
          onClick={() => onChange(key)}
        >
          {LEVELS[key].label}
        </button>
      ))}
    </div>
  );
}

DifficultySelector.propTypes = {
  level: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};