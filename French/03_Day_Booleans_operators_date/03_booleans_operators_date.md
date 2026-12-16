<div align="center">
  <h1> 30 Jours de JavaScript : Booléens, Opérateurs, Date</h1>
  <a class="header-badge" target="_blank" href="https://www.linkedin.com/in/asabeneh/">
  <img src="https://img.shields.io/badge/style--5eba00.svg?label=LinkedIn&logo=linkedin&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://twitter.com/Asabeneh">
  <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/asabeneh?style=social">
  </a>

  <sub>Auteur :
  <a href="https://www.linkedin.com/in/asabeneh/" target="_blank">Asabeneh Yetayeh</a><br>
  <small> Janvier 2020</small>
  </sub>
</div>

[<< Jour 2](../02_Day_Data_types/02_day_data_types.md) | [Jour 4 >>](../04_Day_Conditionals/04_day_conditionals.md)

![Thirty Days Of JavaScript](../images/banners/day_1_3.png)

- [🌕 Jour 3](#-jour-3)
	- [Booléens](#booléens)
		- [Valeurs vraies (Truthy)](#valeurs-vraies-truthy)
		- [Valeurs fausses (Falsy)](#valeurs-fausses-falsy)
	- [Undefined](#undefined)
	- [Null](#null)
	- [Opérateurs](#opérateurs)
		- [Opérateurs d'affectation](#opérateurs-daffectation)
		- [Opérateurs arithmétiques](#opérateurs-arithmétiques)
		- [Opérateurs de comparaison](#opérateurs-de-comparaison)
		- [Opérateurs logiques](#opérateurs-logiques)
		- [Opérateur d'incrémentation](#opérateur-dincrémentation)
		- [Opérateur de décrémentation](#opérateur-de-décrémentation)
		- [Opérateurs ternaires](#opérateurs-ternaires)
	- [Priorité des opérateurs](#priorité-des-opérateurs)
	- [Méthodes de l'objet Window](#méthodes-de-lobjet-window)
		- [Méthode window alert()](#méthode-window-alert)
		- [Méthode window prompt()](#méthode-window-prompt)
		- [Méthode window confirm()](#méthode-window-confirm)
	- [Objet Date](#objet-date)
		- [Créer un objet temporel](#créer-un-objet-temporel)
		- [Obtenir l'année complète](#obtenir-lannée-complète)
		- [Obtenir le mois](#obtenir-le-mois)
		- [Obtenir la date du mois](#obtenir-la-date-du-mois)
		- [Obtenir le jour de la semaine](#obtenir-le-jour-de-la-semaine)
		- [Obtenir les heures](#obtenir-les-heures)
		- [Obtenir les minutes](#obtenir-les-minutes)
		- [Obtenir les secondes](#obtenir-les-secondes)
		- [Obtenir le temps (timestamp)](#obtenir-le-temps-timestamp)
	- [💻 Jour 3 : Exercices](#-jour-3--exercices)
		- [Exercices : Niveau 1](#exercices--niveau-1)
		- [Exercices : Niveau 2](#exercices--niveau-2)
		- [Exercices : Niveau 3](#exercices--niveau-3)

# 🌕 Jour 3

## Booléens

Un type de données booléen représente l'une des deux valeurs suivantes : _true_ (vrai) ou _false_ (faux). Une valeur booléenne est donc soit vraie, soit fausse. L'utilité de ce type de données deviendra évidente lorsque vous aborderez les opérateurs de comparaison. Toute comparaison renvoie une valeur booléenne qui est soit `true`, soit `false`.

**Exemple : Valeurs booléennes**

```js
let isLightOn = true
let isRaining = false
let isHungry = false
let isMarried = true
let truValue = 4 > 3    // true
let falseValue = 4 < 3  // false
```

Nous sommes d'accord sur le fait que les valeurs booléennes sont soit `true` (vrai), soit `false` (faux).

### Valeurs vraies (Truthy)

- Tous les nombres (positifs et négatifs) sont considérés comme vrais (*truthy*), à l'exception de zéro
- Toutes les chaînes de caractères sont considérées comme vraies, à l'exception d'une chaîne vide (`''`)
- Le booléen `true`

### Valeurs fausses (Falsy)

- `0`
- `0n`
- `null`
- `undefined`
- `NaN`
- le booléen `false`
- `''`, `""`, `` ``, une chaîne de caractères vide

Il est important de retenir ces valeurs *truthy* et *falsy*. Dans une section ultérieure, nous les utiliserons avec des conditions pour prendre des décisions.

## Undefined

Si nous déclarons une variable sans lui assigner de valeur, sa valeur sera `undefined` (non définie). De plus, si une fonction ne renvoie aucune valeur, elle renverra `undefined`.

```js
let firstName
console.log(firstName) // undefined, car aucune valeur n'a encore été assignée
```

## Null

```js
let empty = null
console.log(empty) // -> null, signifie l'absence de valeur
```

## Opérateurs

### Opérateurs d'affectation

En JavaScript, le signe égal (`=`) est un opérateur d'affectation. Il sert à assigner une valeur à une variable.

```js
let firstName = 'Asabeneh'
let country = 'Finland'
```

Opérateurs d'affectation

![Assignment operators](../images/assignment_operators.png)

### Opérateurs arithmétiques

Les opérateurs arithmétiques sont des opérateurs mathématiques.

- Addition (`+`) : `a + b`
- Soustraction (`-`) : `a - b`
- Multiplication (`*`) : `a * b`
- Division (`/`) : `a / b`
- Modulo (`%`) : `a % b`
- Exponentielle (`**`) : `a ** b`

```js
let numOne = 4
let numTwo = 3
let sum = numOne + numTwo
let diff = numOne - numTwo
let mult = numOne * numTwo
let div = numOne / numTwo
let remainder = numOne % numTwo
let powerOf = numOne ** numTwo

console.log(sum, diff, mult, div, remainder, powerOf) // 7, 1, 12, 1.33, 1, 64
```

```js
const PI = 3.14
let radius = 100          // longueur en mètres

// Calculons l'aire d'un cercle
const areaOfCircle = PI * radius * radius
console.log(areaOfCircle)  // 31400 m²

const gravity = 9.81      // en m/s²
let mass = 72             // en kilogrammes

// Calculons le poids d'un objet
const weight = mass * gravity
console.log(weight)        // 706.32 N (Newton)

const boilingPoint = 100  // température en °C, point d'ébullition de l'eau
const bodyTemp = 37       // température du corps humain en °C

// Concaténation de chaînes avec des nombres via l'interpolation de chaînes
/*
 Le point d'ébullition de l'eau est de 100 °C.
 La température du corps humain est de 37 °C.
 La gravité de la Terre est de 9.81 m/s².
 */
console.log(
  `The boiling point of water is ${boilingPoint} oC.\nHuman body temperature is ${bodyTemp} oC.\nThe gravity of earth is ${gravity} m / s2.`
)
```

### Opérateurs de comparaison

En programmation, nous comparons des valeurs à l'aide d'opérateurs de comparaison. Nous vérifions si une valeur est supérieure, inférieure ou égale à une autre valeur.

![Comparison Operators](../images/comparison_operators.png)
**Exemple : Opérateurs de comparaison**

```js
console.log(3 > 2)              // true, car 3 est supérieur à 2
console.log(3 >= 2)             // true, car 3 est supérieur ou égal à 2
console.log(3 < 2)              // false, car 3 est supérieur à 2
console.log(2 < 3)              // true, car 2 est inférieur à 3
console.log(2 <= 3)             // true, car 2 est inférieur ou égal à 3
console.log(3 == 2)             // false, car 3 n'est pas égal à 2
console.log(3 != 2)             // true, car 3 n'est pas égal à 2
console.log(3 == '3')           // true, compare uniquement la valeur
console.log(3 === '3')          // false, compare la valeur et le type de données
console.log(3 !== '3')          // true, compare la valeur et le type de données
console.log(3 != 3)             // false, compare uniquement la valeur
console.log(3 !== 3)            // false, compare la valeur et le type de données
console.log(0 == false)         // true, équivalent
console.log(0 === false)        // false, pas strictement identique
console.log(0 == '')            // true, équivalent
console.log(0 == ' ')           // true, équivalent
console.log(0 === '')           // false, pas strictement identique
console.log(1 == true)          // true, équivalent
console.log(1 === true)         // false, pas strictement identique
console.log(undefined == null)  // true
console.log(undefined === null) // false
console.log(NaN == NaN)         // false, pas égal
console.log(NaN === NaN)        // false
console.log(typeof NaN)         // number

console.log('mango'.length == 'avocado'.length)  // false
console.log('mango'.length != 'avocado'.length)  // true
console.log('mango'.length < 'avocado'.length)   // true
console.log('milk'.length == 'meat'.length)      // true
console.log('milk'.length != 'meat'.length)      // false
console.log('tomato'.length == 'potato'.length)  // true
console.log('python'.length > 'dragon'.length)   // false
```

Essayez de comprendre les comparaisons ci-dessus avec un peu de logique. Les mémoriser sans logique peut être difficile.
JavaScript est un langage de programmation un peu particulier. Le code JavaScript s'exécute et vous donne un résultat, mais si vous ne le maîtrisez pas bien, ce résultat risque de ne pas être celui attendu.

En règle générale, si une comparaison n'est pas vraie avec `==`, elle ne le sera pas non plus avec `===`. Utiliser `===` est plus sûr que d'utiliser `==`. Ce [lien](https://dorey.github.io/JavaScript-Equality-Table/) propose un tableau exhaustif des comparaisons de types de données.

### Opérateurs logiques

Les symboles suivants sont les opérateurs logiques courants :
`&&` (esperluette / ET), `||` (barre verticale / OU) et `!` (négation / NON).
L'opérateur `&&` renvoie `true` uniquement si les deux opérandes sont vrais.
L'opérateur `||` renvoie `true` si au moins l'un des deux opérandes est vrai.
L'opérateur `!` inverse `true` en `false` et `false` en `true`.

```js
// Exemple de l'opérateur && (ET)

const check = 4 > 3 && 10 > 5         // true && true -> true
const check = 4 > 3 && 10 < 5         // true && false -> false
const check = 4 < 3 && 10 < 5         // false && false -> false

// Exemple de l'opérateur || (OU)

const check = 4 > 3 || 10 > 5         // true  || true -> true
const check = 4 > 3 || 10 < 5         // true  || false -> true
const check = 4 < 3 || 10 < 5         // false || false -> false

// Exemples de négation (!)

let check = 4 > 3                     // true
let check = !(4 > 3)                  // false
let isLightOn = true
let isLightOff = !isLightOn           // false
let isMarried = !false                // true
```

### Opérateur d'incrémentation

En JavaScript, nous utilisons l'opérateur d'incrémentation pour augmenter de 1 la valeur stockée dans une variable. L'incrémentation peut être préfixée (pré-incrémentation) ou postfixée (post-incrémentation). Voyons chacune d'elles :

1. Pré-incrémentation

```js
let count = 0
console.log(++count)        // 1
console.log(count)          // 1
```

2. Post-incrémentation

```js
let count = 0
console.log(count++)        // 0
console.log(count)          // 1
```

Nous utilisons la plupart du temps la post-incrémentation. Vous devez au moins retenir comment utiliser l'opérateur de post-incrémentation.

### Opérateur de décrémentation

En JavaScript, nous utilisons l'opérateur de décrémentation pour diminuer de 1 la valeur stockée dans une variable. La décrémentation peut être préfixée ou postfixée. Voyons chacune d'elles :

1. Pré-décrémentation

```js
let count = 0
console.log(--count) // -1
console.log(count)  // -1
```

2. Post-décrémentation

```js
let count = 0
console.log(count--) // 0
console.log(count)   // -1
```

### Opérateurs ternaires

L'opérateur ternaire permet d'écrire une condition.
C'est une autre façon d'écrire des instructions conditionnelles. Observez les exemples suivants :

```js
let isRaining = true
isRaining
  ? console.log('You need a rain coat.')
  : console.log('No need for a rain coat.')
isRaining = false

isRaining
  ? console.log('You need a rain coat.')
  : console.log('No need for a rain coat.')
```

```sh
You need a rain coat.
No need for a rain coat.
```

```js
let number = 5
number > 0
  ? console.log(`${number} is a positive number`)
  : console.log(`${number} is a negative number`)
number = -5

number > 0
  ? console.log(`${number} is a positive number`)
  : console.log(`${number} is a negative number`)
```

```sh
5 is a positive number
-5 is a negative number
```

### Priorité des opérateurs

Je vous recommande de lire la documentation sur la priorité des opérateurs via ce [lien](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Operator_Precedence).

## Méthodes de l'objet Window

### Méthode window alert()

Comme vous l'avez vu tout au début, la méthode `alert()` affiche une boîte d'alerte contenant un message spécifié et un bouton OK. C'est une méthode native qui prend un argument.

```js
alert(message)
```

```js
alert('Welcome to 30DaysOfJavaScript')
```

N'abusez pas de `alert()` car cela perturbe la navigation et peut être agaçant ; utilisez-la uniquement pour faire des tests.

### Méthode window prompt()

La méthode `window.prompt()` affiche une boîte de dialogue avec un champ de saisie dans votre navigateur pour récupérer des données saisies par l'utilisateur, qui peuvent ensuite être stockées dans une variable. La méthode `prompt()` prend deux arguments, le second étant facultatif.

```js
prompt('texte obligatoire', 'texte facultatif')
```

```js
let number = prompt('Enter number', 'number goes here')
console.log(number)
```

### Méthode window confirm()

La méthode `confirm()` affiche une boîte de dialogue avec un message spécifié, accompagnée d'un bouton OK et d'un bouton Annuler.
Une boîte de confirmation est souvent utilisée pour demander l'autorisation à l'utilisateur avant d'exécuter une action. `window.confirm()` prend une chaîne de caractères en argument.
Cliquer sur OK renvoie la valeur `true`, tandis que cliquer sur le bouton Annuler renvoie la valeur `false`.

```js
const agree = confirm('Are you sure you like to delete? ')
console.log(agree) // le résultat sera true ou false selon le bouton cliqué dans la boîte de dialogue
```

Ce ne sont pas les seules méthodes de l'objet `window` ; nous consacrerons une section distincte pour les explorer plus en profondeur.

## Objet Date

Le temps est une notion importante. Nous aimons connaître le moment où une activité ou un événement se produit. En JavaScript, la date et l'heure actuelles sont créées à l'aide de l'objet `Date`. L'objet créé via `Date` fournit de nombreuses méthodes pour manipuler les dates et les heures. Les méthodes permettant d'extraire des informations de date et d'heure commencent par le mot _get_ (obtenir) :
_getFullYear(), getMonth(), getDate(), getDay(), getHours(), getMinutes(), getSeconds(), getMilliseconds(), getTime(), getDay()_

![Date time Object](../images/date_time_object.png)

### Créer un objet temporel

Une fois créé, l'objet temporel fournit des informations sur la date et l'heure. Créons un objet temporel :

```js
const now = new Date()
console.log(now) // Sat Jan 04 2020 00:56:41 GMT+0200 (Eastern European Standard Time)
```

Nous avons créé un objet temporel et nous pouvons accéder à n'importe quelle information de date ou d'heure à l'aide des méthodes `get` mentionnées dans le tableau.

### Obtenir l'année complète

Extrayons l'année complète d'un objet temporel.

```js
const now = new Date()
console.log(now.getFullYear()) // 2020
```

### Obtenir le mois

Extrayons le mois d'un objet temporel.

```js
const now = new Date()
console.log(now.getMonth()) // 0, car le mois est janvier, mois (0-11)
```

### Obtenir la date du mois

Extrayons le jour du mois d'un objet temporel.

```js
const now = new Date()
console.log(now.getDate()) // 4, car nous sommes le 4e jour du mois, jour (1-31)
```

### Obtenir le jour de la semaine

Extrayons le jour de la semaine d'un objet temporel.

```js
const now = new Date()
console.log(now.getDay()) // 6, car le jour est samedi, qui est le 7e jour
// Dimanche vaut 0, lundi vaut 1 et samedi vaut 6
// Renvoie le jour de la semaine sous forme de nombre (0-6)
```

### Obtenir les heures

Extrayons les heures d'un objet temporel.

```js
const now = new Date()
console.log(now.getHours()) // 0, car il est 00:56:41
```

### Obtenir les minutes

Extrayons les minutes d'un objet temporel.

```js
const now = new Date()
console.log(now.getMinutes()) // 56, car il est 00:56:41
```

### Obtenir les secondes

Extrayons les secondes d'un objet temporel.

```js
const now = new Date()
console.log(now.getSeconds()) // 41, car il est 00:56:41
```

### Obtenir le temps (timestamp)

Cette méthode renvoie le temps écoulé en millisecondes depuis le 1er janvier 1970. C'est ce qu'on appelle également le temps Unix (*Unix time*). Nous pouvons l'obtenir de deux manières :

1. En utilisant _getTime()_

```js
const now = new Date()
console.log(now.getTime()) // 1578092201341, c'est le nombre de millisecondes écoulées entre le 1er janvier 1970 et le 4 janvier 2020 à 00:56:41
```

2. En utilisant _Date.now()_

```js
const allSeconds = Date.now()
console.log(allSeconds) // 1578092201341, c'est le nombre de millisecondes écoulées entre le 1er janvier 1970 et le 4 janvier 2020 à 00:56:41

const timeInSeconds = new Date().getTime()
console.log(allSeconds == timeInSeconds) // true
```

Formatons ces valeurs dans un format d'heure lisible par l'humain.
**Exemple :**

```js
const now = new Date()
const year = now.getFullYear() // renvoie l'année
const month = now.getMonth() + 1 // renvoie le mois (0 - 11)
const date = now.getDate() // renvoie le jour du mois (1 - 31)
const hours = now.getHours() // renvoie l'heure (0 - 23)
const minutes = now.getMinutes() // renvoie les minutes (0 - 59)

console.log(`${date}/${month}/${year} ${hours}:${minutes}`) // 4/1/2020 0:56
```

🌕 Vous avez une énergie débordante. Vous venez de terminer les défis du jour 3 et vous avez trois longueurs d'avance sur la voie de l'excellence. Faites maintenant quelques exercices pour entraîner votre cerveau et vos muscles.

## 💻 Jour 3 : Exercices

### Exercices : Niveau 1

1. Déclarez les variables `firstName`, `lastName`, `country`, `city`, `age`, `isMarried`, `year`, assignez-leur des valeurs et utilisez l'opérateur `typeof` pour vérifier les différents types de données.
2. Vérifiez si le type de `'10'` est égal à `10`.
3. Vérifiez si `parseInt('9.8')` est égal à `10`.
4. Une valeur booléenne est soit `true` soit `false`.
   1. Écrivez trois instructions JavaScript qui renvoient une valeur vraie (*truthy*).
   2. Écrivez trois instructions JavaScript qui renvoient une valeur fausse (*falsy*).

5. Déterminez d'abord le résultat des expressions de comparaison suivantes sans utiliser `console.log()`. Une fois votre choix fait, confirmez-le avec `console.log()` :
   1. `4 > 3`
   2. `4 >= 3`
   3. `4 < 3`
   4. `4 <= 3`
   5. `4 == 4`
   6. `4 === 4`
   7. `4 != 4`
   8. `4 !== 4`
   9. `4 != '4'`
   10. `4 == '4'`
   11. `4 === '4'`
   12. Trouvez la longueur de `'python'` et `'jargon'` et écrivez une instruction de comparaison fausse (*falsy*).

6. Déterminez d'abord le résultat des expressions suivantes sans utiliser `console.log()`. Une fois votre choix fait, confirmez-le avec `console.log()` :
   1. `4 > 3 && 10 < 12`
   2. `4 > 3 && 10 > 12`
   3. `4 > 3 || 10 < 12`
   4. `4 > 3 || 10 > 12`
   5. `!(4 > 3)`
   6. `!(4 < 3)`
   7. `!(false)`
   8. `!(4 > 3 && 10 < 12)`
   9. `!(4 > 3 && 10 > 12)`
   10. `!(4 === '4')`
   11. Il n'y a pas de `'on'` à la fois dans `'dragon'` et `'python'`.

7. Utilisez l'objet `Date` pour effectuer les tâches suivantes :
   1. Quelle est l'année actuelle ?
   2. Quel est le mois actuel sous forme de nombre ?
   3. Quelle est la date du jour (jour du mois) ?
   4. Quel est le jour de la semaine actuel sous forme de nombre ?
   5. Quelle heure est-il maintenant (heures uniquement) ?
   6. Combien de minutes se sont écoulées dans l'heure actuelle ?
   7. Calculez le nombre de secondes écoulées depuis le 1er janvier 1970 jusqu'à maintenant.

### Exercices : Niveau 2

1. Écrivez un script qui demande à l'utilisateur de saisir la base et la hauteur d'un triangle et qui calcule l'aire du triangle (`aire = 0.5 x b x h`).

   ```sh
   Enter base: 20
   Enter height: 10
   The area of the triangle is 100
   ```

2. Écrivez un script qui demande à l'utilisateur de saisir le côté a, le côté b et le côté c d'un triangle et qui calcule le périmètre du triangle (`périmètre = a + b + c`).

   ```sh
   Enter side a: 5
   Enter side b: 4
   Enter side c: 3
   The perimeter of the triangle is 12
   ```

3. Récupérez la longueur et la largeur à l'aide de `prompt` et calculez l'aire d'un rectangle (`aire = longueur x largeur`) ainsi que le périmètre du rectangle (`périmètre = 2 x (longueur + largeur)`).
4. Récupérez le rayon à l'aide de `prompt` et calculez l'aire d'un cercle (`aire = pi x r x r`) ainsi que la circonférence d'un cercle (`c = 2 x pi x r`) où `pi = 3.14`.
5. Calculez la pente, l'abscisse à l'origine (*x-intercept*) et l'ordonnée à l'origine (*y-intercept*) de `y = 2x - 2`.
6. La pente est `m = (y<sub>2</sub>-y<sub>1</sub>)/(x<sub>2</sub>-x<sub>1</sub>)`. Trouvez la pente entre le point `(2, 2)` et le point `(6, 10)`.
7. Comparez les pentes des deux questions précédentes.
8. Calculez la valeur de `y` (`y = x<sup>2</sup> + 6x + 9`). Essayez d'utiliser différentes valeurs de `x` et déterminez pour quelle valeur de `x` `y` est égal à `0`.
9. Écrivez un script qui demande à l'utilisateur de saisir un nombre d'heures et un taux horaire. Calculez la rémunération de la personne.

    ```sh
    Enter hours: 40
    Enter rate per hour: 28
    Your weekly earning is 1120
    ```

10. Si la longueur de votre prénom est supérieure à 7, affichez que votre prénom est long, sinon affichez que votre prénom est court.
11. Comparez la longueur de votre prénom et celle de votre nom de famille ; vous devriez obtenir ce résultat :

    ```js
    let firstName = 'Asabeneh'
    let lastName = 'Yetayeh'
    ```

    ```sh
    Your first name, Asabeneh is longer than your family name, Yetayeh
    ```

12. Déclarez deux variables _myAge_ et _yourAge_ et assignez-leur des valeurs initiales.

   ```js
   let myAge = 250
   let yourAge = 25
   ```

   ```sh
   I am 225 years older than you.
   ```

13. À l'aide de `prompt`, récupérez l'année de naissance de l'utilisateur. Si l'utilisateur a 18 ans ou plus, autorisez-le à conduire ; sinon, indiquez-lui le nombre d'années qu'il doit encore attendre.

    ```sh
    Enter birth year: 1995
    You are 25. You are old enough to drive

    Enter birth year: 2005
    You are 15. You will be allowed to drive after 3 years.
    ```

14. Écrivez un script qui demande à l'utilisateur de saisir un nombre d'années. Calculez le nombre de secondes qu'une personne peut vivre (en supposant qu'une personne vive 100 ans).

   ```sh
   Enter number of years you live: 100
   You lived 3153600000 seconds.
   ```

15. Créez un format d'heure lisible par l'humain à l'aide de l'objet `Date` :
    1. `YYYY-MM-DD HH:mm`
    2. `DD-MM-YYYY HH:mm`
    3. `DD/MM/YYYY HH:mm`

### Exercices : Niveau 3

1. Créez un format d'heure lisible par l'humain à l'aide de l'objet `Date`. L'heure et les minutes doivent toujours comporter deux chiffres (7 heures doit s'afficher `07` et 5 minutes doit s'afficher `05`) :
   1. `YYYY-MM-DD HH:mm` par ex. `2020-01-02 07:05`

[<< Jour 2](../02_Day_Data_types/02_day_data_types.md) | [Jour 4 >>](../04_Day_Conditionals/04_day_conditionals.md)
