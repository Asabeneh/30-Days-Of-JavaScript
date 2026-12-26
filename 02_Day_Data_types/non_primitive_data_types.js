const nums = [1, 2, 3]
nums[0] = 10
console.log(nums) // [10, 2, 3]

const secondNums = [1, 2, 3]
const numbers = [1, 2, 3]
console.log(secondNums == numbers) // false

const userOne = {
  name: 'Asabeneh',
  role: 'teaching',
  country: 'Finland'
}
const userTwo = {
  name: 'Asabeneh',
  role: 'teaching',
  country: 'Finland'
}
console.log(userOne == userTwo) // false

const numbersReference = nums
console.log(nums == numbersReference)  // true

const anotherUserOne = {
name:'Asabeneh',
role:'teaching',
country:'Finland'
}
const anotherUserTwo = anotherUserOne
console.log(anotherUserOne == anotherUserTwo)  // true