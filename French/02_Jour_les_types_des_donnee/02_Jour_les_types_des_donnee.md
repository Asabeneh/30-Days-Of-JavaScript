<div align="center">
  <h1>30 Jours de JavaScript : Les types de données</h1>
  <a class="header-badge" target="_blank" href="https://www.linkedin.com/in/asabeneh/">
  <img src="https://img.shields.io/badge/style--5eba00.svg?label=LinkedIn&logo=linkedin&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://twitter.com/Asabeneh">
  <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/asabeneh?style=social">
  </a>

  <sub>Auteur :
  <a href="https://www.linkedin.com/in/asabeneh/" target="_blank">Asabeneh Yetayeh</a><br>
  <small>Janvier, 2020</small>
  </sub>
</div>

[<< Jour 1](../readMe.md) | [Jour 3 >>](../03_Day_Booleans_operators_date/03_booleans_operators_date.md)

![Thirty Days Of JavaScript](../images/banners/day_1_2.png)

- [📔 Jour 2](#-jour-2)
	- [Les types de données](#les-types-de-données)
		- [Les types de données primitifs](#les-types-de-données-primitifs)
		- [Les types de données non primitifs](#les-types-de-données-non-primitifs)
	- [Les nombres (Numbers)](#les-nombres-numbers)
		- [Déclarer des types de données numériques](#déclarer-des-types-de-données-numériques)
		- [L'objet Math](#lobjet-math)
			- [Générateur de nombres aléatoires](#générateur-de-nombres-aléatoires)
	- [Les chaînes de caractères (Strings)](#les-chaînes-de-caractères-strings)
		- [Concaténation de chaînes](#concaténation-de-chaînes)
			- [Concaténer à l'aide de l'opérateur d'addition](#concaténer-à-laide-de-lopérateur-daddition)
			- [Les chaînes littérales longues](#les-chaînes-littérales-longues)
			- [Les séquences d'échappement dans les chaînes](#les-séquences-déchappement-dans-les-chaînes)
			- [Les littéraux de gabarit (Template Literals)](#les-littéraux-de-gabarit-template-literals)
		- [Les méthodes des chaînes de caractères](#les-méthodes-des-chaînes-de-caractères)
	- [Vérifier les types de données et le transtypage (Casting)](#vérifier-les-types-de-données-et-le-transtypage-casting)
		- [Vérifier les types de données](#vérifier-les-types-de-données)
		- [Changer le type de données (Transtypage / Casting)](#changer-le-type-de-données-transtypage--casting)
			- [Chaîne de caractères vers Entier (String to Int)](#chaîne-de-caractères-vers-entier-string-to-int)
			- [Chaîne de caractères vers Flottant (String to Float)](#chaîne-de-caractères-vers-flottant-string-to-float)
			- [Flottant vers Entier (Float to Int)](#flottant-vers-entier-float-to-int)
	- [💻 Jour 2 : Exercices](#-jour-2--exercices)
		- [Exercices : Niveau 1](#exercices--niveau-1)
		- [Exercices : Niveau 2](#exercices--niveau-2)
		- [Exercices : Niveau 3](#exercices--niveau-3)

# 📔 Jour 2

## Les types de données

Dans la section précédente, nous avons brièvement mentionné les types de données. Les données ou valeurs ont des types. Les types de données décrivent les caractéristiques des données. Ils peuvent être divisés en deux catégories :

1. Les types de données primitifs
2. Les types de données non primitifs (Références d'objets)

### Les types de données primitifs

Les types de données primitifs en JavaScript incluent :

1. Numbers (Nombres) - Entiers, nombres à virgule flottante (*floats*)
2. Strings (Chaînes de caractères) - Toute donnée entourée de guillemets simples, de guillemets doubles ou d'accents graves (*backticks*)
3. Booleans (Booléens) - Valeur vraie (`true`) ou fausse (`false`)
4. Null - Valeur vide ou absence de valeur
5. Undefined (Indéfini) - Une variable déclarée sans valeur
6. Symbol (Symbole) - Une valeur unique qui peut être générée par le constructeur `Symbol`

Les types de données non primitifs en JavaScript incluent :

1. Objects (Objets)
2. Arrays (Tableaux)

Voyons maintenant ce que signifient exactement les types de données primitifs et non primitifs.
Les types de données *primitifs* sont des types de données immuables (non modifiables). Une fois qu'un type de données primitif est créé, nous ne pouvons plus le modifier.

**Exemple :**

```js
let word = 'JavaScript'
```

Si nous essayons de modifier la chaîne stockée dans la variable *word*, JavaScript devrait lever une erreur. Toute donnée entourée de guillemets simples, de guillemets doubles ou d'accents graves est un type de données chaîne de caractères.

```js
word[0] = 'Y'
```

Cette expression ne modifie pas la chaîne stockée dans la variable *word*. Nous pouvons donc dire que les chaînes de caractères ne sont pas modifiables ou, en d'autres termes, immuables.
Les types de données primitifs sont comparés par leurs valeurs. Comparons différentes valeurs de données. Voir l'exemple ci-dessous :

```js
let numOne = 3
let numTwo = 3

console.log(numOne == numTwo)      // true

let js = 'JavaScript'
let py = 'Python'

console.log(js == py)             // false 

let lightOn = true
let lightOff = false

console.log(lightOn == lightOff) // false
```

### Les types de données non primitifs

Les types de données *non primitifs* sont modifiables ou mutables. Nous pouvons modifier la valeur des types de données non primitifs après leur création.
Voyons cela en créant un tableau (*array*). Un tableau est une liste de valeurs entre crochets. Les tableaux peuvent contenir des types de données identiques ou différents. Les valeurs d'un tableau sont référencées par leur index. En JavaScript, l'index d'un tableau commence à zéro. C'est-à-dire que le premier élément d'un tableau se trouve à l'index zéro, le deuxième élément à l'index un, le troisième élément à l'index deux, etc.

```js
let nums = [1, 2, 3]
nums[0] = 10

console.log(nums)  // [10, 2, 3]
```

Comme vous pouvez le voir, un tableau, qui est un type de données non primitif, est mutable. Les types de données non primitifs ne peuvent pas être comparés par valeur. Même si deux types de données non primitifs ont les mêmes propriétés et valeurs, ils ne sont pas strictement égaux.

```js
let nums = [1, 2, 3]
let numbers = [1, 2, 3]

console.log(nums == numbers)  // false

let userOne = {
name: 'Asabeneh',
role: 'teaching',
country: 'Finland'
}

let userTwo = {
name: 'Asabeneh',
role: 'teaching',
country: 'Finland'
}

console.log(userOne == userTwo) // false
```

En règle générale, nous ne comparons pas les types de données non primitifs. Ne comparez pas les tableaux, les fonctions ou les objets.
Les valeurs non primitives sont appelées types référence, car elles sont comparées par référence au lieu de valeur. Deux objets ne sont strictement égaux que s'ils font référence au même objet sous-jacent.

```js
let nums = [1, 2, 3]
let numbers = nums

console.log(nums == numbers)  // true

let userOne = {
name: 'Asabeneh',
role: 'teaching',
country: 'Finland'
}

let userTwo = userOne

console.log(userOne == userTwo)  // true
```

Si vous avez du mal à comprendre la différence entre les types de données primitifs et non primitifs, vous n'êtes pas le seul. Calmez-vous, passez simplement à la section suivante et essayez d'y revenir après quelque temps. Commençons maintenant les types de données par le type nombre.

## Les nombres (Numbers)

Les nombres sont des valeurs entières et décimales qui permettent d'effectuer toutes les opérations arithmétiques.
Voyons quelques exemples de nombres.

### Déclarer des types de données numériques

```js
let age = 35
const gravity = 9.81  // nous utilisons const pour les valeurs qui ne changent pas, constante gravitationnelle en m/s²
let mass = 72         // masse en kilogrammes
const PI = 3.14       // pi une constante géométrique

// Plus d'exemples
const boilingPoint = 100 // température en °C, point d'ébullition de l'eau qui est une constante
const bodyTemp = 37      // °C température moyenne du corps humain, qui est une constante

console.log(age, gravity, mass, PI, boilingPoint, bodyTemp)
```

### L'objet Math

En JavaScript, l'objet Math fournit de nombreuses méthodes pour travailler avec les nombres.

```js
const PI = Math.PI

console.log(PI)                            // 3.141592653589793

// Arrondir au nombre le plus proche
// si supérieur à 0.5 arrondi au supérieur, si inférieur à 0.5 arrondi à l'inférieur

console.log(Math.round(PI))                // 3 pour arrondir les valeurs au nombre le plus proche

console.log(Math.round(9.81))              // 10

console.log(Math.floor(PI))                // 3 arrondi à l'inférieur

console.log(Math.ceil(PI))                 // 4 arrondi au supérieur

console.log(Math.min(-5, 3, 20, 4, 5, 10)) // -5, renvoie la valeur minimale

console.log(Math.max(-5, 3, 20, 4, 5, 10)) // 20, renvoie la valeur maximale

const randNum = Math.random() // crée un nombre aléatoire entre 0 et 0.999999
console.log(randNum)

// Créons un nombre aléatoire entre 0 et 10

const num = Math.floor(Math.random() * 11) // crée un nombre aléatoire entre 0 et 10
console.log(num)

// Valeur absolue
console.log(Math.abs(-10))      // 10

// Racine carrée
console.log(Math.sqrt(100))     // 10

console.log(Math.sqrt(2))       // 1.4142135623730951

// Puissance
console.log(Math.pow(3, 2))     // 9

console.log(Math.E)             // 2.718

// Logarithme
// Renvoie le logarithme naturel en base E de x, Math.log(x)
console.log(Math.log(2))        // 0.6931471805599453
console.log(Math.log(10))       // 2.302585092994046

// Renvoie le logarithme naturel de 2 et 10 respectivement
console.log(Math.LN2)           // 0.6931471805599453
console.log(Math.LN10)          // 2.302585092994046

// Trigonométrie
Math.sin(0)
Math.sin(60)

Math.cos(0)
Math.cos(60)
```

#### Générateur de nombres aléatoires

L'objet Math de JavaScript possède une méthode génératrice de nombres `random()` qui génère un nombre de 0 à 0.999999999...

```js
let randomNum = Math.random() // génère de 0 à 0.999...
```

Voyons maintenant comment nous pouvons utiliser la méthode `random()` pour générer un nombre aléatoire entre 0 et 10 :

```js
let randomNum = Math.random()         // génère de 0 à 0.999
let numBtnZeroAndTen = randomNum * 11

console.log(numBtnZeroAndTen)         // cela donne : min 0 et max 10.99

let randomNumRoundToFloor = Math.floor(numBtnZeroAndTen)
console.log(randomNumRoundToFloor)    // cela donne entre 0 et 10
```

## Les chaînes de caractères (Strings)

Les chaînes de caractères sont des textes entourés de guillemets **_simples_**, **_doubles_** ou d'**_accents graves_** (*back-tick*). Pour déclarer une chaîne, nous avons besoin d'un nom de variable, d'un opérateur d'affectation, et d'une valeur entourée de guillemets simples, de guillemets doubles ou d'accents graves.
Voyons quelques exemples de chaînes de caractères :

```js
let space = ' '           // une chaîne d'espace vide
let firstName = 'Asabeneh'
let lastName = 'Yetayeh'
let country = 'Finland'
let city = 'Helsinki'
let language = 'JavaScript'
let job = 'teacher'
let quote = "The saying,'Seeing is Believing' is not correct in 2020."
let quotWithBackTick = `The saying,'Seeing is Believing' is not correct in 2020.`
```

### Concaténation de chaînes

Relier deux ou plusieurs chaînes ensemble s'appelle la concaténation.
En utilisant les chaînes déclarées dans la section précédente :

```js
let fullName = firstName + space + lastName; // concaténation, fusion de deux chaînes ensemble.
console.log(fullName);
```

```sh
Asabeneh Yetayeh
```

Nous pouvons concaténer des chaînes de différentes manières.

#### Concaténer à l'aide de l'opérateur d'addition

La concaténation à l'aide de l'opérateur d'addition est une ancienne méthode. Cette façon de concaténer est fastidieuse et source d'erreurs. Il est bon de savoir comment concaténer de cette manière, mais je suggère fortement d'utiliser les littéraux de gabarit ES6 (expliqués plus loin).

```js
// Déclaration de différentes variables de différents types de données
let space = ' '
let firstName = 'Asabeneh'
let lastName = 'Yetayeh'
let country = 'Finland'
let city = 'Helsinki'
let language = 'JavaScript'
let job = 'teacher'
let age = 250

let fullName = firstName + space + lastName
let personInfoOne = fullName + '. I am ' + age + '. I live in ' + country; // Addition de chaînes ES5

console.log(personInfoOne)
```

```sh
Asabeneh Yetayeh. I am 250. I live in Finland
```

#### Les chaînes littérales longues

Une chaîne peut être un simple caractère, un paragraphe ou une page entière. Si la longueur de la chaîne est trop grande, elle ne tient pas sur une seule ligne. Nous pouvons utiliser le caractère barre oblique inversée (`\`) à la fin de chaque ligne pour indiquer que la chaîne se poursuivra à la ligne suivante.

**Exemple :**

```js
const paragraph = "My name is Asabeneh Yetayeh. I live in Finland, Helsinki.\
I am a teacher and I love teaching. I teach HTML, CSS, JavaScript, React, Redux, \
Node.js, Python, Data Analysis and D3.js for anyone who is interested to learn. \
In the end of 2019, I was thinking to expand my teaching and to reach to global \
audience and I started a Python challenge from November 20 - December 19.\
It was one of the most rewarding and inspiring experience.\
Now, we are in 2020. I am enjoying preparing the 30DaysOfJavaScript challenge and I hope you are enjoying too."

console.log(paragraph)
```

#### Les séquences d'échappement dans les chaînes

En JavaScript et dans d'autres langages de programmation, `\` suivi de certains caractères est une séquence d'échappement. Voyons les caractères d'échappement les plus courants :

- `\n` : nouvelle ligne
- `\t` : tabulation, signifie 8 espaces
- `\\` : barre oblique inversée (*Back slash*)
- `\'` : guillemet simple (')
- `\"` : guillemet double (")

```js
console.log('I hope everyone is enjoying the 30 Days Of JavaScript challenge.\nDo you ?') // saut de ligne
console.log('Days\tTopics\tExercises')
console.log('Day 1\t3\t5')
console.log('Day 2\t3\t5')
console.log('Day 3\t3\t5')
console.log('Day 4\t3\t5')
console.log('This is a backslash  symbol (\\)') // Pour écrire une barre oblique inversée
console.log('In every programming language it starts with "Hello, World!"')
console.log("In every programming language it starts with 'Hello, World!'")
console.log('The saying \'Seeing is Believing\' isn\'t correct in 2020')
```

Sortie dans la console :

```sh
I hope everyone is enjoying the 30 Days Of JavaScript challenge.
Do you ?
Days  Topics  Exercises
Day 1 3 5
Day 2 3 5
Day 3 3 5
Day 4 3 5
This is a backslash  symbol (\)
In every programming language it starts with "Hello, World!"
In every programming language it starts with 'Hello, World!'
The saying 'Seeing is Believing' isn't correct in 2020
```

#### Les littéraux de gabarit (Template Literals)

Pour créer un littéral de gabarit (*template string*), nous utilisons deux accents graves. Nous pouvons injecter des données sous forme d'expressions à l'intérieur d'un littéral de gabarit. Pour injecter des données, nous entourons l'expression d'accolades ({}) précédées d'un signe $. Voir la syntaxe ci-dessous.

```js
// Syntaxe
`Texte littéral de la chaîne`
`Texte littéral de la chaîne ${expression}`
```

**Exemple : 1**

```js
console.log(`The sum of 2 and 3 is 5`)              // écriture statique des données
let a = 2
let b = 3
console.log(`The sum of ${a} and ${b} is ${a + b}`) // injection dynamique des données
```

**Exemple : 2**

```js
let firstName = 'Asabeneh'
let lastName = 'Yetayeh'
let country = 'Finland'
let city = 'Helsinki'
let language = 'JavaScript'
let job = 'teacher'
let age = 250
let fullName = firstName + ' ' + lastName

let personInfoTwo = `I am ${fullName}. I am ${age}. I live in ${country}.` // ES6 - Méthode d'interpolation de chaînes
let personInfoThree = `I am ${fullName}. I live in ${city}, ${country}. I am a ${job}. I teach ${language}.`
console.log(personInfoTwo)
console.log(personInfoThree)
```

```sh
I am Asabeneh Yetayeh. I am 250. I live in Finland.
I am Asabeneh Yetayeh. I live in Helsinki, Finland. I am a teacher. I teach JavaScript.
```

En utilisant un littéral de gabarit ou une méthode d'interpolation de chaînes, nous pouvons ajouter des expressions, qui peuvent être une valeur ou certaines opérations (comparaison, opérations arithmétiques, opération ternaire).

```js
let a = 2
let b = 3
console.log(`${a} is greater than ${b}: ${a > b}`)
```

```sh
2 is greater than 3: false
```

### Les méthodes des chaînes de caractères

Tout en JavaScript est un objet. Une chaîne de caractères est un type de données primitif, ce qui signifie que nous ne pouvons pas la modifier une fois créée. L'objet String possède de nombreuses méthodes qui peuvent nous aider à travailler avec les chaînes de caractères.

1. *length* : La propriété *length* renvoie le nombre de caractères dans une chaîne, espaces vides compris.

**Exemple :**

```js
let js = 'JavaScript'
console.log(js.length)         // 10
let firstName = 'Asabeneh'
console.log(firstName.length)  // 8
```

2. *Accéder aux caractères d'une chaîne* : Nous pouvons accéder à chaque caractère d'une chaîne en utilisant son index. En programmation, le comptage commence à 0. Le premier index de la chaîne est zéro, et le dernier index est la longueur de la chaîne moins un.

![Accéder à une chaîne par index](../images/string_indexes.png)

Accédons à différents caractères dans la chaîne 'JavaScript'.

```js
let string = 'JavaScript'
let firstLetter = string[0]

console.log(firstLetter)           // J

let secondLetter = string[1]       // a
let thirdLetter = string[2]
let lastLetter = string[9]

console.log(lastLetter)            // t

let lastIndex = string.length - 1

console.log(lastIndex)             // 9
console.log(string[lastIndex])     // t
```

3. *toUpperCase()* : Cette méthode convertit la chaîne en lettres majuscules.

```js
let string = 'JavaScript'

console.log(string.toUpperCase())     // JAVASCRIPT

let firstName = 'Asabeneh'

console.log(firstName.toUpperCase())  // ASABENEH

let country = 'Finland'

console.log(country.toUpperCase())    // FINLAND
```

4. *toLowerCase()* : Cette méthode convertit la chaîne en lettres minuscules.

```js
let string = 'JavasCript'

console.log(string.toLowerCase())     // javascript

let firstName = 'Asabeneh'

console.log(firstName.toLowerCase())  // asabeneh

let country = 'Finland'

console.log(country.toLowerCase())    // finland
```

5. *substr()* : Elle prend deux arguments, l'index de départ et le nombre de caractères à extraire.

```js
let string = 'JavaScript'
console.log(string.substr(4, 6))    // Script

let country = 'Finland'
console.log(country.substr(3, 4))   // land
```

6. *substring()* : Elle prend deux arguments, l'index de départ et l'index d'arrêt, mais elle n'inclut pas le caractère situé à l'index d'arrêt.

```js
let string = 'JavaScript'

console.log(string.substring(0, 4))     // Java
console.log(string.substring(4, 10))    // Script
console.log(string.substring(4))        // Script

let country = 'Finland'

console.log(country.substring(0, 3))    // Fin
console.log(country.substring(3, 7))    // land
console.log(country.substring(3))       // land
```

7. *split()* : La méthode split découpe une chaîne à un endroit spécifié.

```js
let string = '30 Days Of JavaScript'

console.log(string.split())     // Convertit en tableau -> ["30 Days Of JavaScript"]
console.log(string.split(' '))  // Découpe en tableau à l'espace -> ["30", "Days", "Of", "JavaScript"]

let firstName = 'Asabeneh'

console.log(firstName.split())    // Convertit en tableau -> ["Asabeneh"]
console.log(firstName.split(''))  // Découpe en tableau à chaque lettre -> ["A", "s", "a", "b", "e", "n", "e", "h"]

let countries = 'Finland, Sweden, Norway, Denmark, and Iceland'

console.log(countries.split(','))  // Découpe en tableau à la virgule -> ["Finland", " Sweden", " Norway", " Denmark", " and Iceland"]
console.log(countries.split(', ')) // ["Finland", "Sweden", "Norway", "Denmark", "and Iceland"]
```

8. *trim()* : Supprime les espaces superflus au début ou à la fin d'une chaîne.

```js
let string = '   30 Days Of JavaScript   '

console.log(string)
console.log(string.trim(' '))

let firstName = ' Asabeneh '

console.log(firstName)
console.log(firstName.trim())  // supprime toujours les espaces au début et à la fin de la chaîne
```

```sh
   30 Days Of JavaScript   
30 Days Of JavaScript
  Asabeneh 
Asabeneh
```

9. *includes()* : Elle prend une sous-chaîne en argument et vérifie si cette sous-chaîne existe dans la chaîne. *includes()* renvoie un booléen. Si une sous-chaîne existe dans une chaîne, elle renvoie true, sinon elle renvoie false.

```js
let string = '30 Days Of JavaScript'

console.log(string.includes('Days'))     // true
console.log(string.includes('days'))     // false - elle est sensible à la casse !
console.log(string.includes('Script'))   // true
console.log(string.includes('script'))   // false
console.log(string.includes('java'))     // false
console.log(string.includes('Java'))     // true

let country = 'Finland'

console.log(country.includes('fin'))     // false
console.log(country.includes('Fin'))     // true
console.log(country.includes('land'))    // true
console.log(country.includes('Land'))    // false
```

10. *replace()* : Prend en paramètre l'ancienne sous-chaîne et une nouvelle sous-chaîne.

```js
string.replace(oldsubstring, newsubstring)
```

```js
let string = '30 Days Of JavaScript'
console.log(string.replace('JavaScript', 'Python')) // 30 Days Of Python

let country = 'Finland'
console.log(country.replace('Fin', 'Noman'))       // Nomanland
```

11. *charAt()* : Prend un index et renvoie la valeur située à cet index.

```js
string.charAt(index)
```

```js
let string = '30 Days Of JavaScript'
console.log(string.charAt(0))        // 3

let lastIndex = string.length - 1
console.log(string.charAt(lastIndex)) // t
```

12. *charCodeAt()* : Prend un index et renvoie le code de caractère (nombre ASCII) de la valeur située à cet index.

```js
string.charCodeAt(index)
```

```js
let string = '30 Days Of JavaScript'
console.log(string.charCodeAt(3))        // Le nombre ASCII de D est 68

let lastIndex = string.length - 1
console.log(string.charCodeAt(lastIndex)) // L'ASCII de t est 116
```

13. *indexOf()* : Prend une sous-chaîne et si la sous-chaîne existe dans une chaîne, elle renvoie la première position de la sous-chaîne ; si elle n'existe pas, elle renvoie -1.

```js
string.indexOf(substring)
```

```js
let string = '30 Days Of JavaScript'

console.log(string.indexOf('D'))          // 3
console.log(string.indexOf('Days'))       // 3
console.log(string.indexOf('days'))       // -1
console.log(string.indexOf('a'))          // 4
console.log(string.indexOf('JavaScript')) // 11
console.log(string.indexOf('Script'))     // 15
console.log(string.indexOf('script'))     // -1
```

14. *lastIndexOf()* : Prend une sous-chaîne et si la sous-chaîne existe dans une chaîne, elle renvoie la dernière position de la sous-chaîne ; si elle n'existe pas, elle renvoie -1.

```js
// syntaxe
string.lastIndexOf(substring)
```

```js
let string = 'I love JavaScript. If you do not love JavaScript what else can you love.'

console.log(string.lastIndexOf('love'))       // 67
console.log(string.lastIndexOf('you'))        // 63
console.log(string.lastIndexOf('JavaScript')) // 38
```

15. *concat()* : Elle prend plusieurs sous-chaînes et les assemble.

```js
string.concat(substring, substring, substring)
```

```js
let string = '30'
console.log(string.concat("Days", "Of", "JavaScript")) // 30DaysOfJavaScript

let country = 'Fin'
console.log(country.concat("land")) // Finland
```

16. *startsWith()* : Elle prend une sous-chaîne en argument et vérifie si la chaîne commence par cette sous-chaîne spécifiée. Elle renvoie un booléen (true ou false).

```js
// syntaxe
string.startsWith(substring)
```

```js
let string = 'Love is the best to in this world'

console.log(string.startsWith('Love'))   // true
console.log(string.startsWith('love'))   // false
console.log(string.startsWith('world'))  // false

let country = 'Finland'

console.log(country.startsWith('Fin'))   // true
console.log(country.startsWith('fin'))   // false
console.log(country.startsWith('land'))  // false
```

17. *endsWith()* : Elle prend une sous-chaîne en argument et vérifie si la chaîne se termine par cette sous-chaîne spécifiée. Elle renvoie un booléen (true ou false).

```js
string.endsWith(substring)
```

```js
let string = 'Love is the most powerful feeling in the world'

console.log(string.endsWith('world'))         // true
console.log(string.endsWith('love'))          // false
console.log(string.endsWith('in the world'))  // true

let country = 'Finland'

console.log(country.endsWith('land'))         // true
console.log(country.endsWith('fin'))          // false
console.log(country.endsWith('Fin'))          // false
```

18. *search()* : Elle prend une sous-chaîne en argument et renvoie l'index de la première correspondance. La valeur recherchée peut être une chaîne ou un motif d'expression régulière.

```js
string.search(substring)
```

```js
let string = 'I love JavaScript. If you do not love JavaScript what else can you love.'
console.log(string.search('love'))          // 2
console.log(string.search(/javascript/gi))  // 7
```

19. *match()* : Elle prend une sous-chaîne ou un motif d'expression régulière en argument et renvoie un tableau s'il y a correspondance ; sinon elle renvoie null. Voyons à quoi ressemble un motif d'expression régulière. Il commence par un signe `/` et se termine par un signe `/`.

```js
let string = 'love'
let patternOne = /love/     // sans aucun drapeau
let patternTwo = /love/gi   // g - signifie rechercher dans tout le texte, i - insensible à la casse
```

Syntaxe de match :

```js
// syntaxe
string.match(substring)
```

```js
let string = 'I love JavaScript. If you do not love JavaScript what else can you love.'
console.log(string.match('love'))
```

```sh
["love", index: 2, input: "I love JavaScript. If you do not love JavaScript what else can you love.", groups: undefined]
```

```js
let pattern = /love/gi
console.log(string.match(pattern))   // ["love", "love", "love"]
```

Extrayons des nombres à partir d'un texte à l'aide d'une expression régulière. Ce n'est pas la section sur les expressions régulières, ne paniquez pas ! Nous aborderons les expressions régulières plus tard.

```js
let txt = 'In 2019, I ran 30 Days of Python. Now, in 2020 I am super exited to start this challenge'
let regEx = /\d+/

// d avec le caractère d'échappement ne signifie pas la lettre d, mais représente un chiffre
// + signifie un ou plusieurs chiffres,
// s'il y a un g après cela signifie global, rechercher partout.

console.log(txt.match(regEx))  // ["2019", index: 3, input: "In 2019, I ran 30 Days of Python. Now, in 2020 I am super exited to start this challenge", groups: undefined]
console.log(txt.match(/\d+/g)) // ["2019", "30", "2020"]
```

20. *repeat()* : Elle prend un nombre en argument et renvoie la version répétée de la chaîne.

```js
string.repeat(n)
```

```js
let string = 'love'
console.log(string.repeat(10)) // lovelovelovelovelovelovelovelovelovelove
```

## Vérifier les types de données et le transtypage (Casting)

### Vérifier les types de données

Pour vérifier le type de données d'une certaine variable, nous utilisons l'opérateur *typeof*.

**Exemple :**

```js
// Différents types de données JavaScript
// Déclarons différents types de données

let firstName = 'Asabeneh'      // string
let lastName = 'Yetayeh'        // string
let country = 'Finland'         // string
let city = 'Helsinki'           // string
let age = 250                   // number, ce n'est pas mon vrai âge, ne vous en inquiétez pas
let job                         // undefined, car une valeur n'a pas été assignée

console.log(typeof 'Asabeneh')  // string
console.log(typeof firstName)   // string
console.log(typeof 10)          // number
console.log(typeof 3.14)        // number
console.log(typeof true)        // boolean
console.log(typeof false)       // boolean
console.log(typeof NaN)         // number
console.log(typeof job)         // undefined
console.log(typeof undefined)   // undefined
console.log(typeof null)        // object
```

### Changer le type de données (Transtypage / Casting)

- Transtypage (*Casting*) : Convertir un type de données en un autre type de données. Nous utilisons _parseInt()_, _parseFloat()_, _Number()_, _le signe +_, _String()_.
  Lorsque nous effectuons des opérations arithmétiques, les nombres sous forme de chaînes doivent d'abord être convertis en entiers ou en flottants, sinon cela renvoie une erreur.

#### Chaîne de caractères vers Entier (String to Int)

Nous pouvons convertir un nombre sous forme de chaîne en un nombre. Tout nombre à l'intérieur de guillemets est un nombre sous forme de chaîne. Un exemple de nombre sous forme de chaîne : '10', '5', etc.
Nous pouvons convertir une chaîne en nombre à l'aide des méthodes suivantes :

- `parseInt()`
- `Number()`
- Le signe plus (`+`)

```js
let num = '10'
let numInt = parseInt(num)
console.log(numInt) // 10
```

```js
let num = '10'
let numInt = Number(num)

console.log(numInt) // 10
```

```js
let num = '10'
let numInt = +num

console.log(numInt) // 10
```

#### Chaîne de caractères vers Flottant (String to Float)

Nous pouvons convertir un nombre flottant sous forme de chaîne en un nombre flottant. Tout nombre flottant à l'intérieur de guillemets est un nombre flottant sous forme de chaîne. Un exemple de nombre flottant sous forme de chaîne : '9.81', '3.14', '1.44', etc.
Nous pouvons convertir un flottant sous forme de chaîne en nombre à l'aide des méthodes suivantes :

- `parseFloat()`
- `Number()`
- Le signe plus (`+`)

```js
let num = '9.81'
let numFloat = parseFloat(num)

console.log(numFloat) // 9.81
```

```js
let num = '9.81'
let numFloat = Number(num)

console.log(numFloat) // 9.81
```

```js
let num = '9.81'
let numFloat = +num

console.log(numFloat) // 9.81
```

#### Flottant vers Entier (Float to Int)

Nous pouvons convertir des nombres flottants en entiers.
Nous utilisons la méthode suivante pour convertir un flottant en entier :

- `parseInt()`

```js
let num = 9.81
let numInt = parseInt(num)

console.log(numInt) // 9
```

🌕 Vous êtes génial. Vous venez de terminer les défis du jour 2 et vous avez deux pas d'avance sur le chemin de la grandeur. Faites maintenant quelques exercices pour votre cerveau et pour vos muscles.

## 💻 Jour 2 : Exercices

### Exercices : Niveau 1

1. Déclarez une variable nommée `challenge` et assignez-lui la valeur initiale **'30 Days Of JavaScript'**.
2. Affichez la chaîne dans la console du navigateur à l'aide de `console.log()`.
3. Affichez la **longueur** de la chaîne dans la console du navigateur à l'aide de `console.log()`.
4. Convertissez tous les caractères de la chaîne en lettres majuscules à l'aide de la méthode `toUpperCase()`.
5. Convertissez tous les caractères de la chaîne en lettres minuscules à l'aide de la méthode `toLowerCase()`.
6. Découpez (extrayez) le premier mot de la chaîne à l'aide de la méthode `substr()` ou `substring()`.
7. Extrayez l'expression *Days Of JavaScript* de *30 Days Of JavaScript*.
8. Vérifiez si la chaîne contient le mot **Script** à l'aide de la méthode `includes()`.
9. Divisez la **chaîne** en un **tableau** à l'aide de la méthode `split()`.
10. Divisez la chaîne `'30 Days Of JavaScript'` au niveau de l'espace à l'aide de la méthode `split()`.
11. `'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon'` **divisez** la chaîne au niveau de la virgule et transformez-la en tableau.
12. Remplacez `'30 Days Of JavaScript'` par `'30 Days Of Python'` à l'aide de la méthode `replace()`.
13. Quel est le caractère à l'index 15 dans la chaîne `'30 Days Of JavaScript'` ? Utilisez la méthode `charAt()`.
14. Quel est le code de caractère de J dans la chaîne `'30 Days Of JavaScript'` à l'aide de `charCodeAt()` ?
15. Utilisez `indexOf()` pour déterminer la position de la première occurrence de **a** dans `'30 Days Of JavaScript'`.
16. Utilisez `lastIndexOf()` pour déterminer la position de la dernière occurrence de **a** dans `'30 Days Of JavaScript'`.
17. Utilisez `indexOf()` pour trouver la position de la première occurrence du mot **because** dans la phrase suivante : **'You cannot end a sentence with because because because is a conjunction'**.
18. Utilisez `lastIndexOf()` pour trouver la position de la dernière occurrence du mot **because** dans la phrase suivante : **'You cannot end a sentence with because because because is a conjunction'**.
19. Utilisez `search()` pour trouver la position de la première occurrence du mot **because** dans la phrase suivante : **'You cannot end a sentence with because because because is a conjunction'**.
20. Utilisez `trim()` pour supprimer tout espace superflu au début et à la fin d'une chaîne. Par exemple `' 30 Days Of JavaScript '`.
21. Utilisez la méthode `startsWith()` avec la chaîne *30 Days Of JavaScript* et faites en sorte que le résultat soit `true`.
22. Utilisez la méthode `endsWith()` avec la chaîne *30 Days Of JavaScript* et faites en sorte que le résultat soit `true`.
23. Utilisez la méthode `match()` pour trouver tous les **a** dans `'30 Days Of JavaScript'`.
24. Utilisez `concat()` et fusionnez `'30 Days Of '` et `'JavaScript'` en une seule chaîne, `'30 Days Of JavaScript'`.
25. Utilisez la méthode `repeat()` pour afficher `'30 Days Of JavaScript'` 2 fois.

### Exercices : Niveau 2

1. À l'aide de `console.log()`, affichez la déclaration suivante :

    ```sh
    The quote 'There is no exercise better for the heart than reaching down and lifting people up.' by John Holmes teaches us to help one another.
    ```

2. À l'aide de `console.log()`, affichez la citation suivante de Mère Teresa :

    ```sh
    "Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead."
    ```

3. Vérifiez si `typeof '10'` est exactement égal à `10`. Si ce n'est pas le cas, rendez-les exactement égaux.
4. Vérifiez si `parseFloat('9.8')` est égal à `10` ; si ce n'est pas le cas, rendez-le exactement égal à `10`.
5. Vérifiez si `'on'` se trouve à la fois dans `'python'` et `'jargon'`.
6. *I hope this course is not full of jargon*. Vérifiez si *jargon* se trouve dans la phrase.
7. Générez un nombre aléatoire compris entre 0 et 100 inclus.
8. Générez un nombre aléatoire compris entre 50 et 100 inclus.
9. Générez un nombre aléatoire compris entre 0 et 255 inclus.
10. Accédez aux caractères de la chaîne `'JavaScript'` à l'aide d'un nombre aléatoire.
11. Utilisez `console.log()` et les caractères d'échappement pour afficher le motif suivant :

    ```sh
    1 1 1 1 1
    2 1 2 4 8
    3 1 3 9 27
    4 1 4 16 64
    5 1 5 25 125
    ```

12. Utilisez `substr()` pour extraire l'expression **because because because** de la phrase suivante : **'You cannot end a sentence with because because because is a conjunction'**.

### Exercices : Niveau 3

1. `'Love is the best thing in this world. Some found their love and some are still looking for their love.'` Comptez le nombre de mots **love** dans cette phrase.
2. Utilisez `match()` pour compter le nombre de tous les **because** dans la phrase suivante : **'You cannot end a sentence with because because because is a conjunction'**.
3. Nettoyez le texte suivant et trouvez le mot le plus fréquent (indice : utilisez `replace()` et les expressions régulières).

    ```js
        const sentence = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing; &as& mo@re rewarding as educa@ting &and& @emp%o@weri@ng peo@ple. ;I found tea@ching m%o@re interesting tha@n any ot#her %jo@bs. %Do@es thi%s mo@tiv#ate yo@u to be a tea@cher!? %Th#is 30#Days&OfJavaScript &is al@so $the $resu@lt of &love& of tea&ching'
    ```

4. Calculez le revenu annuel total de la personne en extrayant les nombres du texte suivant : `'He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month.'`.

🎉 FÉLICITATIONS ! 🎉

[<< Jour 1](../readMe.md) | [Jour 3 >>](../03_Day_Booleans_operators_date/03_booleans_operators_date.md)
