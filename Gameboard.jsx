
import { evaluateGuess } from "./Gamemodel";

function Tile({ letter = "", status = "" }) {
  return (
    <div className={`tile ${status}`}>
      {letter}
    </div>
  );
}

function Row({ guess = "", solutionWord, isCurrent = false }) {
  const feedback =
    guess.length === 5 && !isCurrent
      ? evaluateGuess(guess, solutionWord)
      : [];

  return (
    <div className="board-row">
      {Array.from({ length: 5 }, (_, index) => {
        const letter = guess[index] || "";
        const status = feedback[index]?.status || "";

        return (
          <Tile
            key={index}
            letter={letter}
            status={status}
          />
        );
      })}
    </div>
  );
}

export default function GameBoard({
  pastGuesses,
  currentGuess,
  solutionWord
}) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }, (_, index) => {
        const isCurrent = index === pastGuesses.length;

        const guess =
          pastGuesses[index] ||
          (isCurrent ? currentGuess : "");

        return (
          <Row
            key={index}
            guess={guess}
            solutionWord={solutionWord}
            isCurrent={isCurrent}
          />
        );
      })}
    </div>
  );
}
