// match: it takes a substring or regular expression pattern as an argument and it returns an array if there is match if not it returns null. Let us see how a regular expression pattern looks like. It starts with / sign and ends with / sign.
const string = 'love'
const patternOne = /love/ // with out any flag
const patternTwo = /love/gi // g-means to search in the whole text, i - case insensitive
string.match(substring)
const text = 'I love JavaScript. If you do not love JavaScript what else can you love.'
console.log(text.match('love')) //
/*
output

["love", index: 2, input: "I love JavaScript. If you do not love JavaScript what else can you love.", groups: undefined]
*/
const pattern = /love/gi
console.log(text.match(pattern)) // ["love", "love", "love"]
// Let us extract numbers from text using regular expression. This is not regular expression section, no panic.

const txt = 'In 2019, I run 30 Days of Python. Now, in 2020 I super exited to start this challenge'
const regEx = /\d/g // d with escape character means d not a normal d instead acts a digit
// + means one or more digit numbers, 
// if there is g after that it means global, search everywhere.
console.log(txt.match(regEx)) // ["2", "0", "1", "9", "3", "0", "2", "0", "2", "0"]
console.log(txt.match(/\d+/g)) // ["2019", "30", "2020"]
