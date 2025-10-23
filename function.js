// function

// Function declaration
// Function expression
// Arrow function
// ___________________________________________________
// Parametr
// Arguments
// ____________________________________________________
// NaN - not a number- san emes

// function task(){
//     console.log('heloo');

// }
// task()

// function calculeteNambers(a,b){
//     return console.log(a+b);

// }
// calculeteNambers(5,10)

// function calculeteNambers(b,a){
//     return b-a
// }

// console.log(calculeteNambers(10,5));
// function calculeteNambers(b,a){
//     return b-a
// }
// console.log(calculeteNambers(10,5));

// let result = calculeteNambers(10,5)
// console.log(result);

// ________________________________________________________________________________________________________

// let names = 'John'

// const helooStudent= function(a){
//     return a+names
// }
// console.log(helooStudent('dinara '));

// function calculete(c,d){
//     return c+d
// }
// const result=function(a,v){
//     console.log(calculete(a,v));
// }

// result(5,10)

// ________________________________________________________________________________________________________

// let names = "John";

// const helooStudent = (a) => {
//   return `${name} hello`;
// };
// console.log(hello());


// function ulak (a,b){
//     return console.log(a*a);
// }
// ulak(5)
    

// function man(can){
//     if (can%2===0){
//         console.log('juft');
//     }else{
//         console.log('toq');
//     }
// }
// man(101)


// const ulak=(a,b)=>{
// return a>b?console.log(a):console.log(b)

// }
// ulak(20,4)

// function ulak (key){
//   if(key==='open'){
//       console.log('achyk');
//   }  else if(key==='jabyk'){
//       console.log('yopiq');
//   }else{
//       console.log('eshik achylbait');
//   }
// }
// ulak('open!')


// map Filter uigo!!!



// 1. Проверка числа на четность
// Задача: Напишите функцию, которая принимает число и возвращает, является ли оно четным, используя тернарный оператор.
// function isEven(num) {
//     return num % 2 === 0 ? "Четное" : "Нечетное";
// }
// console.log(isEven(4)); // Четное
// console.log(isEven(7)); // Нечетное

// 2. Сравнение двух чисел
// Задача: Напишите функцию, которая принимает два числа и возвращает большее из них с помощью тернарного оператора.
// function compareNumbers(a, b) {
//     return a > b ? a : b;
// }
// console.log(compareNumbers(5, 10)); // 10
// console.log(compareNumbers(15, 7)); // 15

// 3. Проверка длины строки
// Задача: Напишите функцию, которая принимает строку и проверяет, длиннее ли она 5 символов, используя тернарный оператор.
function checkStringLength(str) {
    return str.length > 5 ? "Длинная строка" : "Короткая строка";
}
console.log(checkStringLength("Привет")); // Короткая строка
console.log(checkStringLength("Здравствуйте")); // Длинная строка

// 4. Возвращение положительного числа
// Задача: Напишите функцию, которая принимает число и возвращает его, если оно положительное, иначе возвращает 0.
function returnPositiveNumber(num) {
    return num > 0 ? num : 0;
}
console.log(returnPositiveNumber(5)); // 5
console.log(returnPositiveNumber(-3)); // 0

// 5. Проверка возраста на совершеннолетие
// Задача: Напишите функцию, которая принимает возраст и возвращает "Совершеннолетний" или "Несовершеннолетний" в зависимости от значения.
function checkAge(age) {
    return age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
}
console.log(checkAge(20)); // Совершеннолетний
console.log(checkAge(16)); // Несовершеннолетний

// 6. Определение, является ли число нулём
// Задача: Напишите функцию, которая принимает число и возвращает "Ноль", если это 0, или само число в противном случае.
function checkZero(num) {
    return num === 0 ? "Ноль" : num;
}
console.log(checkZero(0)); // Ноль
console.log(checkZero(5)); // 5

// 7. Проверка на отрицательное число
// Задача: Напишите функцию, которая принимает число и возвращает сообщение, является ли число отрицательным, используя тернарный оператор.
function checkNegative(num) {
    return num < 0 ? "Отрицательное число" : "Не отрицательное число";
}
console.log(checkNegative(-5)); // Отрицательное число
console.log(checkNegative(3)); // Не отрицательное число


// 8. Преобразование строки в заглавные буквы (если она больше 3 символов)
// Задача: Напишите функцию, которая принимает строку и преобразует её в заглавные буквы, если её длина больше 3 символов.
function toUpperCaseIfLongerThanThree(str) {
    return str.length > 3 ? str.toUpperCase() : str;
}
console.log(toUpperCaseIfLongerThanThree("hi")); // hi
console.log(toUpperCaseIfLongerThanThree("hello")); // HELLO

// 9. Проверка на кратность числа
// Задача: Напишите функцию, которая принимает два числа: число и делитель, и возвращает, делится ли число на делитель без остатка.
function isDivisible(num, divisor) {
    return num % divisor === 0 ? "Делится" : "Не делится";
}
console.log(isDivisible(10, 2)); // Делится
console.log(isDivisible(7, 3)); // Не делится