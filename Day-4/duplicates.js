const numbers = [1, 2, 3, 4, 2, 5, 3, 6, 1];
// for the numbers seen in the array
const seen = [];
// for the duplicates found in the array if a number is in seen already then we will push it to duplicate
const duplicates = [];

for (const number of numbers) {
    if (seen.includes(number)) {
        if (!duplicates.includes(number)) {
            duplicates.push(number);
        }
    } else {
        seen.push(number);
    }
}

console.log("Duplicates:", duplicates);