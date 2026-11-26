
export function evaluateGuess(guess, solutionWord) {
  const result = Array.from(guess, (letter) => ({
    letter,
    status: "absent"
  }));

  const remaining = solutionWord.split("");

  // First, check letters in the correct position
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solutionWord[i]) {
      result[i].status = "correct";
      remaining[i] = null;
    }
  }

  // Next, check letters in the wrong position
  for (let i = 0; i < 5; i++) {
    if (result[i].status === "correct") {
      continue;
    }

    const foundIndex = remaining.indexOf(guess[i]);

    if (foundIndex !== -1) {
      result[i].status = "present";
      remaining[foundIndex] = null;
    }
  }

  return result;
}
