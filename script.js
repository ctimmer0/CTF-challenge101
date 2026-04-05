const noise1 = "apple";
const noise2 = "banana";

const part1 = "se";
const noise3 = "xyz123";
const part2 = "cret";
const noise4 = "!!!!";
const part3 = "532";

function checkPassword() {
  const input = document.getElementById("password").value;

  if (input === part1 + part2 + part3) {
    window.location.href = "page2.html";
  }
}