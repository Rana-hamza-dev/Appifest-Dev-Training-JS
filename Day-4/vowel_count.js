const text = "Hello World";
// array to check the vowels in the text
const vowels = ["a", "e", "i", "o", "u"];
// variable to keep track of the count of vowels
let count = 0;

for (const character of text.toLowerCase()) {
    if (vowels.includes(character)) {
        count++;
    }
}

console.log("Vowel count:", count);