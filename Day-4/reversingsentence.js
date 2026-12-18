const sentence = "I love JavaScript programming";
//split to turn the sentens=ce into an array of words
const words = sentence.split(" ");
//empty array to hold the reversed words
const reversed = [];
//loop through the words array in reverse order and push each word into the reversed array
for (let i = words.length - 1; i >= 0; i--) {
    reversed.push(words[i]);
}
//join the reversed array back into a sentence and log it to the console
console.log(reversed.join(" "));