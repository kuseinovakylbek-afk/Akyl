// sikly -     LOOPS 
// For(){}
// WHILE(){}
// DO WHILE(){}
// **
// ____________________________________________________________________
// for loop
// for (let i = 0; i < 5; i++) {
//     console.log("For Loop iteration:", i);
// }

// while loop
// let j = 0;
// while (j < 5) {
//     console.log("While Loop iteration:", j);
//     j++;
// }

// do...while loop
// let k = 0;
// do {
//     console.log("Do...While Loop iteration:", k);
//     k++;
// } while (k < 5);


// for (let i = 2; i < 20; i+=2) {
//     console.log(":", i);
// }

// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(":", i);
//     } else {
//         console.log("", i);
//     }
// }


// for (let i = 10; i >= 1; i-=1) {
//      console.log(i);
 
// }

// let = count = 0;
// for (let i = 0; i <= 100; i++) {
//     count += i;
// }
// console.log( count);

// for (let i = 0; i <= 100; i+=1) {
//     if (i % 2 !== 0) {
//         console.log("Odd:", i);
//     }
// }

// let sum = 1;
// for (let i = 1; i <= 10; i*=1) {
//      sum *= i;
// }
// console.log( sum);

// ____________________________________________________________

// 2. Вывести четные числа от 2 до 20.
// for (let i = 2; i <= 20; i += 2) {
//     console.log("Even:", i);
// }

// 3. Вывести нечетные числа от 1 до 15.
// for (let i = 1; i < 15; i += 2) {
//     console.log("Odd:", i);
// }

// 4. Найти сумму чисел от 1 до 100.
// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//     sum += i;
// }
// console.log("Sum from 1 to 100:", sum);

// 5. Найти произведение чисел от 1 до 10.
// let product = 1;
// for (let i = 1; i <= 10; i++) {
//     product *= i;
// }
// console.log("Product from 1 to 10:", product);

// 6. Вывести числа от 10 до 1 в обратном порядке.
// for (let i = 10; i >= 1; i--) {
//     console.log("Reverse order:", i);
// }

// 7. Найти сумму всех чисел, кратных 5, от 1 до 50.
// let sumMultiplesOf5 = 0;
// for (let i = 1; i <= 50; i++) {
//     if (i % 5 === 0) {
//         sumMultiplesOf5 += i;
//     }
// }
// console.log("Sum of multiples of 5 from 1 to 50:", sumMultiplesOf5);
// 8. Вывести таблицу умножения числа 7 (от 7 × 1 до 7 × 10).
// for (let i = 1; i <= 10; i++) {
//     console.log("7 x", i, "=", 7 * i);
// }

// 9. Найти сумму квадратов чисел от 1 до 10.
// let sumOfSquares = 0;
// for (let i = 1; i <= 10; i++) {
//     sumOfSquares += i * i;
// }
// console.log("Sum of squares from 1 to 10:", sumOfSquares);

// 10. Вывести все элементы массива. [2, 4, 6, 8, 10]
// let array1 = [2, 4, 6, 8, 10];
// for (let i = 0; i < array1.length; i++) {
//     console.log("Array element:", array1[i]);
// }

// 11. Найти сумму всех элементов массива. [3, 7, 2, 9, 4]
// let array2 = [3, 7, 2, 9, 4];
// let sumOfArray2 = 0;
// for (let i = 0; i < array2.length; i++) {
//     sumOfArray2 += array2[i];
// }
// console.log("Sum of array elements:", sumOfArray2);

// 12. Найти минимальный элемент в массиве. [12, 45, 3, 22, 18];
// let array3 = [12, 45, 3, 22, 18];
// let minElement = array3[0];
// for (let i = 1; i < array3.length; i++) {
//     if (array3[i] < minElement) {
//         minElement = array3[i];
//     }
// }
// console.log("Minimum element in array:", minElement);
// 13. Найти количество четных чисел в массиве. [5, 8, 13, 2, 10]
// let array4 = [5, 8, 13, 2, 10];
// let countEven = 0;
// for (let i = 0; i < array4.length; i++) {
//     if (array4[i] % 2 === 0) {
//         countEven++;
//     }
// }
// console.log("Count of even numbers in array:", countEven);

// 14. Вывести каждый символ строки по отдельности. "JavaScript"
// let str = "JavaScript";
// for (let i = 0; i < str.length; i++) {
//     console.log("Character at index", i, ":", str[i]);
// }

// 15. Реверсировать строку. "coding"
// let str2 = "coding";
// let reversedStr = "";
// for (let i = str2.length - 1; i >= 0; i--) {
//     reversedStr += str2[i];
// }
// console.log("Reversed string:", reversedStr);

// 16. Сделать каждую вторую букву строки заглавной. "javascript"
// let str3 = "javascript";
// let modifiedStr = "";
// for (let i = 0; i < str3.length; i++) {
//     if (i % 2 === 1) {
//         modifiedStr += str3[i].toUpperCase();
//     } else {
//         modifiedStr += str3[i];
//     }
// }
// console.log("Modified string:", modifiedStr);