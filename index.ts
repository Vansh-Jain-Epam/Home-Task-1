// index.ts

export default function getRandomNumber(): void {
  const randomNumber = Math.floor(Math.random() * 1000) + 1;
  console.log(randomNumber);
}

// Call the function when the file runs
getRandomNumber();
