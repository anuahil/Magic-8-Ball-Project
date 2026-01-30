

const myresponses = [
  "It is certain.",
  "It is decidedly so.",
  "Without a doubt.",
  "Yes definitely.",
  "You may rely on it.",
  "As I see it, yes.",
  "Most likely.",
  "Outlook good."
];

const button = document.querySelector(".button");
const answerDiv = document.getElementById("answer");

button.addEventListener("click", () => {
  const responseAnswer = myresponses[Math.floor(Math.random() * myresponses.length)];
  answerDiv.innerHTML = responseAnswer;
});

console.log("Magic 8 Ball is ready!");