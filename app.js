// const movies = ['Barbie', 'Interstellar', 'Get Out'];

// // const firstMovie = movies[2];

// // const lastMovie = movies[movies.length - 1];
// console.log(movies)

// movies[1] = 'Arrival';
// movies.pop()
// movies.push('Dune');

// for (let movieName = 0; movieName < movies.length; movieName++) {
//   console.log(movies[movieName]);
// }

// for (let idx = 0; idx < movies.length; idx++) {
//   console.log(`${idx + 1}. ${movies[idx]}`);
// }
// for (let movie of movies) {
//   console.log(movie);
// }

// movies.forEach((movie, index) => {
//   if(index === 2) console.log("This is the third movie:");
//   console.log(movie);
// });

// // as a reminder, movies is ['Barbie', 'Arrival', 'Get Out', 'Coco']
// let movieString = movies.join(' -> ');
// // movieString is 'Barbie,Arrival,Get Out,Coco'

// console.log(movieString)
// // console.log(movies)


const foods = [];  
  foods.push('pizza', 'cheesburger')

/*
Exercise 2: Add strings to the array

1) Add 'pizza' and 'cheeseburger' to the `foods` array. 

Note: 'pizza' should be the first item in the array, followed by 'cheeseburger'.

Complete Exercise 2 in the space below:
*/


console.log('Exercise 2 result:', foods);

/*
Exercise 3: Insert at the beginning

1) Insert the string 'taco' at the beginning of the `foods` array.

Complete Exercise 3 in the space below:
*/
foods.unshift('taco')

// foods.shift()
console.log('Exercise 3 result:', foods);

/*
Exercise 4: Access an array element

1) Retrieve the 'pizza' string from the array based on its position (index) in
   the array.  

2) Assign it to a variable called `favFood`.

Complete Exercise 4 in the space below:
*/
const favFood = foods[1]
console.log(foods[1])

console.log('Exercise 4 result:', favFood);

/*
Exercise 5: Insert an element between two others

1) Insert the string 'tofu' between 'pizza' and 'cheeseburger' in the array.

Complete Exercise 5 in the space below:
*/

foods.splice(2, 0, 'tofu')

console.log('Exercise 5 result:', foods);

/*
Exercise 6: Replace elements

1) Replace 'pizza' in the `foods` array with 'sushi' and 'cupcake'.

Complete Exercise 6 in the space below:
*/


foods.splice(1, 1, 'sushi' , 'capcake')

console.log('Exercise 6 result:', foods);
