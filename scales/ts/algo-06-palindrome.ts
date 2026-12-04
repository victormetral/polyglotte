const word = "Kayak";
const lower = word.toLowerCase();
const reversed = [...lower].reverse().join("");
const isPalindrome = lower === reversed;
console.log(`${word} → ${isPalindrome}`);
