<div align="center">
  <h1> 30 Jours De JavaScript : Les Conditions</h1>
  <a class="header-badge" target="_blank" href="https://www.linkedin.com/in/asabeneh/">
  <img src="https://img.shields.io/badge/style--5eba00.svg?label=LinkedIn&logo=linkedin&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://twitter.com/Asabeneh">
  <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/asabeneh?style=social">
  </a>

  <sub>Auteur :
  <a href="https://www.linkedin.com/in/asabeneh/" target="_blank">Asabeneh Yetayeh</a><br>
  <small> Janvier, 2020</small>
  </sub>
</div>

[<< Jour 3](../03_Day_Booleans_operators_date/03_booleans_operators_date.md) | [Jour 5 >>](../05_Day_Arrays/05_day_arrays.md)

![Thirty Days Of JavaScript](../images/banners/day_1_4.png)

- [📔 Jour 4](#-jour-4)
	- [Les conditions](#les-conditions)
		- [If](#if)
		- [If Else](#if-else)
		- [If Else if Else](#if-else-if-else)
		- [Switch](#switch)
		- [Opérateurs ternaires](#opérateurs-ternaires)
	- [💻 Exercices](#-exercices)
		- [Exercices : Niveau 1](#exercices--niveau-1)
		- [Exercices : Niveau 2](#exercices--niveau-2)
		- [Exercices : Niveau 3](#exercices--niveau-3)

# 📔 Jour 4

## Les conditions

Les instructions conditionnelles sont utilisées pour prendre des décisions en fonction de différentes conditions.
Par défaut, les instructions d'un script JavaScript s'exécutent séquentiellement de haut en bas. Si la logique de traitement l'exige, le flux séquentiel d'exécution peut être modifié de deux manières :

- Exécution conditionnelle : un bloc d'une ou plusieurs instructions est exécuté si une certaine expression est vraie.
- Exécution répétitive : un bloc d'une ou plusieurs instructions est exécuté de manière répétée tant qu'une certaine expression est vraie. Dans cette section, nous aborderons les instructions _if_, _else_, _else if_. Les opérateurs de comparaison et les opérateurs logiques que nous avons appris dans les sections précédentes nous seront utiles ici.

Les conditions peuvent être mises en œuvre des manières suivantes :

- `if`
- `if else`
- `if else if else`
- `switch`
- opérateur ternaire

### If

En JavaScript et dans d'autres langages de programmation, le mot-clé _if_ est utilisé pour vérifier si une condition est vraie et exécuter le bloc de code correspondant. Pour créer une condition `if`, nous avons besoin du mot-clé _if_, d'une condition entre parenthèses et d'un bloc de code entre accolades (`{}`).

```js
// syntaxe
if (condition) {
  // cette partie du code s'exécute si la condition est truthy (vraie)
}
```

**Exemple :**

```js
let num = 3
if (num > 0) {
  console.log(`${num} is a positive number`)
}
//  3 is a positive number
```

Comme vous pouvez le voir dans l'exemple ci-dessus, 3 est supérieur à 0, c'est donc un nombre positif. La condition était vraie et le bloc de code a été exécuté. Cependant, si la condition est fausse, nous ne verrons aucun résultat.

```js
let isRaining = true
if (isRaining) {
  console.log('Remember to take your rain coat.')
}
```

Il en va de même pour la deuxième condition : si `isRaining` est faux (`false`), le bloc `if` ne sera pas exécuté et nous ne verrons aucune sortie. Afin d'obtenir un résultat lorsqu'une condition est fausse (*falsy*), nous devons ajouter un autre bloc, qui sera _else_.

### If Else

Si la condition est vraie, le premier bloc est exécuté ; sinon, c'est le bloc `else` qui est exécuté.

```js
// syntaxe
if (condition) {
  // cette partie du code s'exécute si la condition est truthy (vraie)
} else {
  // cette partie du code s'exécute si la condition est fausse
}
```

```js
let num = 3
if (num > 0) {
  console.log(`${num} is a positive number`)
} else {
  console.log(`${num} is a negative number`)
}
//  3 is a positive number

num = -3
if (num > 0) {
  console.log(`${num} is a positive number`)
} else {
  console.log(`${num} is a negative number`)
}
//  -3 is a negative number
```

```js
let isRaining = true
if (isRaining) {
  console.log('You need a rain coat.')
} else {
  console.log('No need for a rain coat.')
}
// You need a rain coat.

isRaining = false
if (isRaining) {
  console.log('You need a rain coat.')
} else {
  console.log('No need for a rain coat.')
}
// No need for a rain coat.
```

La dernière condition est fausse, par conséquent le bloc `else` a été exécuté. Que faire si nous avons plus de deux conditions ? Dans ce cas, nous utilisons les conditions *else if*.

### If Else if Else

Dans notre vie quotidienne, nous prenons des décisions tous les jours. Nous ne prenons pas nos décisions en vérifiant une ou deux conditions, mais en fonction de multiples conditions. Tout comme notre vie quotidienne, la programmation est également remplie de conditions. Nous utilisons *else if* lorsque nous avons plusieurs conditions.

```js
// syntaxe
if (condition) {
     // code
} else if (condition) {
   // code
} else {
    //  code
}
```

**Exemple :**

```js
let a = 0
if (a > 0) {
  console.log(`${a} is a positive number`)
} else if (a < 0) {
  console.log(`${a} is a negative number`)
} else if (a == 0) {
  console.log(`${a} is zero`)
} else {
  console.log(`${a} is not a number`)
}
```

```js
// if else if else
let weather = 'sunny'
if (weather === 'rainy') {
  console.log('You need a rain coat.')
} else if (weather === 'cloudy') {
  console.log('It might be cold, you need a jacket.')
} else if (weather === 'sunny') {
  console.log('Go out freely.')
} else {
  console.log('No need for rain coat.')
}
```

### Switch

L'instruction `switch` est une alternative à **if else if else**.
L'instruction `switch` commence par le mot-clé *switch* suivi de parenthèses et d'un bloc de code. À l'intérieur du bloc de code, nous aurons différents cas (`case`). Le bloc d'un `case` s'exécute si la valeur entre les parenthèses du `switch` correspond à la valeur du `case`. L'instruction `break` sert à interrompre l'exécution afin que le code ne continue pas à s'exécuter une fois la condition satisfaite. Le bloc `default` s'exécute si aucun des cas ne satisfait la condition.

```js
switch(caseValue){
  case 1:
    // code
    break
  case 2:
   // code
   break
  case 3:
   // code
   break
  default:
   // code
}
```

```js
let weather = 'cloudy'
switch (weather) {
  case 'rainy':
    console.log('You need a rain coat.')
    break
  case 'cloudy':
    console.log('It might be cold, you need a jacket.')
    break
  case 'sunny':
    console.log('Go out freely.')
    break
  default:
    console.log(' No need for rain coat.')
}

// Plus d'exemples avec Switch
let dayUserInput = prompt('What day is today ?')
let day = dayUserInput.toLowerCase()

switch (day) {
  case 'monday':
    console.log('Today is Monday')
    break
  case 'tuesday':
    console.log('Today is Tuesday')
    break
  case 'wednesday':
    console.log('Today is Wednesday')
    break
  case 'thursday':
    console.log('Today is Thursday')
    break
  case 'friday':
    console.log('Today is Friday')
    break
  case 'saturday':
    console.log('Today is Saturday')
    break
  case 'sunday':
    console.log('Today is Sunday')
    break
  default:
    console.log('It is not a week day.')
}
```

// Exemples d'utilisation de conditions dans les cas (`case`)

```js
let num = prompt('Enter number');
switch (true) {
  case num > 0:
    console.log('Number is positive');
    break;
  case num == 0:
    console.log('Numbers is zero');
    break;
  case num < 0:
    console.log('Number is negative');
    break;
  default:
    console.log('Entered value was not a number');
}
```

### Opérateurs ternaires

Une autre façon d'écrire des structures conditionnelles consiste à utiliser les opérateurs ternaires. Nous avons déjà abordé ce point dans d'autres sections, mais il convient également de le mentionner ici.

```js
let isRaining = true
isRaining
  ? console.log('You need a rain coat.')
  : console.log('No need for a rain coat.')
```

🌕 Vous êtes extraordinaire et vous avez un potentiel remarquable. Vous venez de relever les défis du jour 4 et vous avez quatre longueurs d'avance sur le chemin de l'excellence. Faites maintenant quelques exercices pour votre cerveau et vos muscles.

## 💻 Exercices

### Exercices : Niveau 1

1. Récupérez la saisie de l'utilisateur à l'aide de `prompt(“Enter your age:”)`. Si l'utilisateur a 18 ans ou plus, affichez : `'You are old enough to drive'`, sinon affichez un autre message indiquant le nombre d'années qu'il lui reste à attendre pour avoir 18 ans.

   ```sh
   Enter your age: 30
   You are old enough to drive.

   Enter your age:15
   You are left with 3 years to drive.
   ```

1. Comparez les valeurs de `myAge` et `yourAge` à l'aide de `if … else`. En fonction de la comparaison, affichez le résultat dans la console en indiquant qui est le plus âgé (moi ou vous). Utilisez `prompt(“Enter your age:”)` pour récupérer l'âge saisi.

   ```sh
   Enter your age: 30
   You are 5 years older than me.
   ```

1. Si `a` est supérieur à `b`, renvoyez `'a is greater than b'`, sinon `'a is less than b'`. Essayez de l'implémenter de deux manières :

    - en utilisant `if else`
    - avec l'opérateur ternaire.

    ```js
      let a = 4
      let b = 3
    ```

    ```sh
      4 is greater than 3
    ```

1. Les nombres pairs sont divisibles par 2 et le reste est zéro. Comment vérifiez-vous si un nombre est pair ou non en JavaScript ?

    ```sh
    Enter a number: 2
    2 is an even number

    Enter a number: 9
    9 is is an odd number.
    ```

### Exercices : Niveau 2

1. Écrivez un code qui attribue des notes aux étudiants en fonction de leurs scores :
   - 80-100, A
   - 70-89, B
   - 60-69, C
   - 50-59, D
   - 0-49, F
1. Vérifiez si la saison est l'Automne, l'Hiver, le Printemps ou l'Été.
   Si la saisie de l'utilisateur est :
   - Septembre, Octobre ou Novembre, la saison est l'Automne (Autumn).
   - Décembre, Janvier ou Février, la saison est l'Hiver (Winter).
   - Mars, Avril ou Mai, la saison est le Printemps (Spring).
   - Juin, Juillet ou Août, la saison est l'Été (Summer).
1. Vérifiez si un jour est un jour de week-end ou un jour ouvré. Votre script prendra un jour en entrée.

```sh
    What is the day  today? Saturday
    Saturday is a weekend.

    What is the day today? saturDaY
    Saturday is a weekend.

    What is the day today? Friday
    Friday is a working day.

    What is the day today? FrIDAy
    Friday is a working day.
  ```

### Exercices : Niveau 3

1. Écrivez un programme qui indique le nombre de jours dans un mois.

  ```sh
    Enter a month: January
    January has 31 days.

    Enter a month: JANUARY
    January has 31 day

    Enter a month: February
    February has 28 days.

    Enter a month: FEbruary
    February has 28 days.
  ```

1. Écrivez un programme qui indique le nombre de jours dans un mois, en prenant maintenant en compte les années bissextiles.


🎉 FÉLICITATIONS ! 🎉

[<< Jour 3](../03_Day_Booleans_operators_date/03_booleans_operators_date.md) | [Jour 5 >>](../05_Day_Arrays/05_day_arrays.md)
