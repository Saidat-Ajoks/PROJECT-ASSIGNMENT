function getVowels(str) {
    const matches = str.match(/[aeiou]/gi);
    return matches ? matches : [];
 }
const text = "project assignment";
const vowels = getVowels(text);
console.log(vowels);
