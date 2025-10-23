// Array-masiv -nabor dannyx - maalymattar toptomu

// kasietteri:

// length
// push()
// pop()
// shift()
// unshift()
// splice()
// slice()
// indexOf()
// includes()
// forEach()
// map()
// filter()
// reduce()

// ______________________________________________________________________________________

// misaldar:

// let fruits = ['apple', 'banana', 'cherry'];
// console.log(fruits.length); // 3

// fruits.push('date');
// console.log(fruits); // ['apple', 'banana', 'cherry', 'date']

// let lastFruit = fruits.pop();
// console.log(lastFruit); // 'date'
//  console.log(fruits);// ['apple', 'banana', 'cherry']

// let firstFruit = fruits.shift();
// console.log(firstFruit); // 'apple'
// console.log(fruits); // ['banana', 'cherry']

// fruits.unshift('apricot');
// console.log(fruits); // ['apricot', 'banana', 'cherry']

// let removedFruits = fruits.splice(1, 1);
// console.log(removedFruits); // ['banana']
// console.log(fruits); // ['apric ot', 'cherry']

// let citrus = fruits.slice(0, 1);
// console.log(citrus); // ['apricot']

// let index = fruits.indexOf('cherry');
// console.log(index); // 1

// let hasBanana = fruits.includes('banana');
// console.log(hasBanana); // false

// fruits.forEach(fruit => console.log(fruit));
// 'apricot'
// 'cherry'

// let upperFruits = fruits.map(fruit => fruit.toUpperCase());
// console.log(upperFruits); // ['APRICOT', 'CHERRY']

// let includesA = fruits.filter(fruit => fruit.includes('a'));
// console.log(includesA); // ['apricot']

// let splice = fruits.splice(0, 1, 'blueberry', 'kiwi');
// console.log(fruits); // ['blueberry', 'kiwi', 'cherry']

// let arr = [1, 2, 3, 4, 5, 'Asan', true, false, null, undefined, NaN];

// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[arr.length - 1]);

// arr[0] = "Daniel"
// arr[9] = true
// console.log(arr);

// arr[10] = "Akyl"
// arr[100] = "New Value"

// let numbers = [2, 5, 7, 10, 3];

// let sum = 0;
// for (let i = 0; i < numbers.length; i++) {
//   sum += numbers[i];
// }
// console.log("Sum:", sum); // Sum: 27
// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// }

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         console.log(numbers[i]);
//     }
// }

// let count = numbers[0];
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > count ) {
//         count = numbers[i];
//         count++;
//     }
// }
// console.log("Odd count:", count);

// 1  Дан массив ['a', 'b', 'c']. Добавьте ему в конец элементы 1, 2, 3.

// let arr = ['a', 'b', 'c'];
// arr.push(1, 2, 3);
// console.log(arr);
// 2 Даны два массива: [1, 2, 3] и [4, 5, 6]. Объедините их вместе.

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let combined = arr1.concat(arr2);
// console.log(combined);
// 3 Дан массив [1, 2, 3]. Добавьте ему в конец элементы 4, 5, 6.
// arr1.push(4, 5, 6);
// console.log(arr1);
// 4 Дан массив [1, 2, 3]. Добавьте ему в начало элементы 4, 5, 6.
// arr1.unshift(4, 5, 6);
// console.log(arr1);
// 5 Дан массив ['js', 'css', 'jq']. Выведите на экран первый элемент.
// let lang = ['js', 'css', 'jq'];
// console.log(lang[0]);
// 6 Дан массив ['js', 'css', 'jq']. Выведите на экран последний элемент.
// console.log(lang[lang.length - 1]);
// 7  Дан массив [1, 2, 3, 4, 5]. С помощью метода slice запишите в
// новый элементы [1, 2, 3].
// let arr3 = [1, 2, 3, 4, 5];
// let newArr1 = arr3.slice(0, 3);
// console.log(newArr1);
// 8  Дан массив [1, 2, 3, 4, 5]. С помощью метода slice запишите в новый
// элементы [4, 5].
// let newArr2 = arr3.slice(3);
// console.log(newArr2);
// 9  Дан массив [1, 2, 3, 4, 5]. С помощью метода splice преобразуйте
// массив в [1, 4, 5].
// let arr4 = [1, 2, 3, 4, 5];
// arr4.splice(1, 2);
// console.log(arr4);
// 10  Дан массив [1, 2, 3, 4, 5]. С помощью метода splice запишите в
// новый массив элементы [2, 3, 4].
// let arr5 = [1, 2, 3, 4, 5];
// let newArr3 = arr5.splice(1, 3);
// console.log(newArr3);
// 11  Дан массив [1, 2, 3, 4, 5]. С помощью метода splice сделайте из него
// массив [1, 2, 3, 'a', 'b', 'c', 4, 5].
// let arr6 = [1, 2, 3, 4, 5];
// arr6.splice(3, 0, "a", "b", "c");
// console.log(arr6);
// 12  Дан массив [1, 2, 3, 4, 5]. С помощью метода splice
// сделайте из него массив [1, 'a', 'b', 2, 3, 4, 'c', 5, 'e'].
// let arr7 = [1, 2, 3, 4, 5];
// arr7.splice(1, 0, "a", "b");
// arr7.splice(6, 0, "c");
// arr7.splice(8, 0, "e");
// console.log(arr7);
