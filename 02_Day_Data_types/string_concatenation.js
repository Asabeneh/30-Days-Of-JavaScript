// Declaring different variables of different data types
const space = ' '
const firstName = 'Asabeneh'
const lastName = 'Yetayeh'
const country = 'Finland'
const city = 'Helsinki'
const language = 'JavaScript'
const job = 'teacher'
// Concatenating using addition operator
const fullName = firstName + space + lastName // concatenation, merging two string together.
console.log(fullName)

const personInfoOne = fullName + '. I am ' + age + '. I live in ' + country // ES5
console.log(personInfoOne)
// Concatenation: Template Literals(Template Strings)
const personInfoTwo = `I am ${fullName}. I am ${age}. I live in ${country}.` //ES6 - String interpolation method
const personInfoThree = `I am ${fullName}. I live in ${city}, ${country}. I am a ${job}. I teach ${language}.`
console.log(personInfoTwo)
console.log(personInfoThree)