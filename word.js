
export const ANIMALS = [
  "TIGER",
  "ZEBRA",
  "HORSE",
  "SHEEP",
  "MOUSE",
  "KOALA",
  "CAMEL"
];

export function getRandomAnimal() {
  const randomIndex = Math.floor(
    Math.random() * ANIMALS.length
  );

  return ANIMALS[randomIndex];
}
