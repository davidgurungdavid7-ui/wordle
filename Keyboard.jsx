
const KEY_ROWS = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

export default function Keyboard({
  onKey,
  letterStatuses
}) {
  return (
    <div className="keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="key-row" key={row}>
          {rowIndex === 2 && (
            <button
              type="button"
              className="key wide-key"
              onClick={() => onKey("ENTER")}
            >
              ENTER
            </button>
          )}

          {Array.from(row, (letter) => (
            <button
              type="button"
              key={letter}
              className={`key ${letterStatuses[letter] || ""}`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {rowIndex === 2 && (
            <button
              type="button"
              className="key wide-key"
              onClick={() => onKey("BACKSPACE")}
              aria-label="Backspace"
            >
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
