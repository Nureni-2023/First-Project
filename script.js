function checkPalindrome() {
  const inputString = document
    .getElementById("inputString")
    .value.toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const reversedString = inputString.split("").reverse().join("");
  const isPalindrome = inputString === reversedString;

  const resultElement = document.getElementById("result");
  if (isPalindrome) {
    resultElement.textContent = `"${inputString}" is a palindrome.`;
  } else {
    resultElement.textContent = `"${inputString}" is not a palindrome.`;
  }
}
