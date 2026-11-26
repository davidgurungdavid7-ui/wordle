
import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import GameBoard from "./Gameboard";
import Keyboard from "./Keyboard";
import { ANIMALS, getRandomAnimal } from "./word";
import { evaluateGuess } from "./Gamemodel";

export default function App() {
  const [solutionWord, setSolutionWord] = useState(getRandomAnimal);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  const letterStatuses = useMemo(() => {
    const priority = { absent: 1, present: 2, correct: 3 };
    const result = {};

    pastGuesses.forEach((guess) => {
      evaluateGuess(guess, solutionWord).forEach(({ letter, status }) => {
        if (!result[letter] || priority[status] > priority[result[letter]]) {
          result[letter] = status;
        }
      });
    });

    return result;
  }, [pastGuesses, solutionWord]);

  const submitGuess = useCallback(() => {
    if (currentGuess.length !== 5 || gameStatus !== "IN_PROGRESS") return;

    const nextGuesses = [...pastGuesses, currentGuess];
    setPastGuesses(nextGuesses);
    setCurrentGuess("");

    if (currentGuess === solutionWord) {
      setGameStatus("WON");
    } else if (nextGuesses.length === 6) {
      setGameStatus("LOST");
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  const handleKey = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      submitGuess();
    } else if (key === "BACKSPACE") {
      setCurrentGuess((guess) => guess.slice(0, -1));
    } else if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((guess) =>
        guess.length < 5 ? guess + key : guess
      );
    }
  }, [gameStatus, submitGuess]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleKey("ENTER");
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKey("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  const restartGame = () => {
    let nextWord = getRandomAnimal();

    while (nextWord === solutionWord) {
      nextWord = getRandomAnimal();
    }

    setSolutionWord(nextWord);
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
  };

  return (
    <main className="app">
      <header className="header">
        <h1>ANIMAL WORDLE</h1>
        <p>Guess the hidden five-letter animal in six tries.</p>
      </header>

      <section className="game-area">
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />

        <Keyboard
          onKey={handleKey}
          letterStatuses={letterStatuses}
        />

        <p className="animal-count">
          Words in this game: {ANIMALS.length} animals
        </p>
      </section>

      {gameStatus !== "IN_PROGRESS" && (
        <div className="modal-backdrop">
          <section className="result-modal">
            <h2>{gameStatus === "WON" ? "You got it!" : "Game over!"}</h2>
            <p>The hidden animal was {solutionWord}.</p>
            <button className="restart-button" onClick={restartGame}>
              Play again
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
