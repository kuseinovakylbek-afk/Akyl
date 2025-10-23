// Callback functions -------------   ()=>{} -------------

// length
// index
// _________________________________________________________
// map (){}
// filter (){}

// const arr=[10,20,30,40,50];

// console.log(
//     arr.map((element, index)=>{
//         return element *index;
//     })

// );

// const fruits = ['apple', 'banana', 'grapes', 'mango', 'orange'];

// const result= fruits.map((fruit,index)=>{
//     return fruit === 'mango'?fruit :'not mango'

// })
// console.log(result);

// let arr=[1,2,3,4,5,6,7,8,9,10];

// console.log(()=>{
//     arr.filter((el,index)=>{
//         return el%2===0 ? el : 0
//     })
// });

// let res = arr.filter((el,index)=>{
//     return el%2===true ? el : ""
// })
// console.log(res);

// Во всех задачах используйте только методы map, filter.

// 1. Вам дан массив: [315, 64, 75, 43, 65, 63].Найдите сумму каждого числа.

// const arr=[315, 64, 75, 43, 65, 63];

// let sum=0;

// arr.map((el)=>{
//     sum+=el
// })
// console.log(sum);

// 2. Вам дан массив: ['Аскар', 'Баяман', 'Калмамат']. Создайте функцию, изменяющую букву а в каждом имени на я и выведите в консоль.
// const names = ['Аскар', 'Баяман', 'Калмамат'];
// const modifiedNames = names.map(name => name.replace(/а/g, 'я'));
// console.log(modifiedNames);

// 3. Вам дан массив: ['Аскар', 'Баяман', 'Калмамат']. Создайте функцию, которая выводит только те имена, где есть буква к и выведите в консоль.
// const namesWithK = names.filter(name => name.includes('к'));
// console.log(namesWithK);

// 4. Вам дан массив: [4, 54, 49]. Сделайте из него массив, состоящий из квадратов этих чисел.
// const numbers = [4, 54, 49];
// const squaredNumbers = numbers.map(num => num ** 2);
// console.log(squaredNumbers);

// const numbers = [4, 54, 49];
// const Numbers = numbers.map(num => num ** 2);
// console.log(Numbers);

// 5. Вам дан массив [3134, 4, -143, -245, -214]. Оставьте в нем только отрицательные числа.
// const mixedNumbers = [3134, 4, -143, -245, -214];
// const negativeNumbers = mixedNumbers.filter(num => num < 0);
// console.log(negativeNumbers);

// 6. Вам дан массив [3, 51, 30, 54, 60]. Оставьте в нем только четные числа.
// const moreNumbers = [3, 51, 30, 54, 60];
// const evenNumbers = moreNumbers.filter(num => num % 2 === 0);
// console.log(evenNumbers);

// 7. Вам дан массив ['Бегимай', 'Баяман', 'Калмамат']. Оставьте в нем только те строки, длина которых больше 5-ти символов.
// const longNames = names.filter(name => name.length > 5);
// console.log(longNames);

// 8. Вам дан массив [-13, 96, -41, -28, 40]. Посчитайте количество отрицательных чисел в этом массиве.
// const anotherMixedNumbers = [-13, 96, -41, -28, 40];
// const negativeCount = anotherMixedNumbers.filter(num => num < 0).length;
// console.log(negativeCount);

// 9. Вам дан массив [3, 51, -30, -54, 60]. Оставьте в нем только положительные числа. Затем извлеките квадратный корень из этих чисел, если эти числа больше 30.
// const Numbers = [3, 51, -30, -54, 60];
// const Numbers2 = Numbers.filter((num) => num > 0).map((num) =>
//   num > 30 ? Math.sqrt(num) : num
// );
// console.log(Numbers2);

// 10. Вам дан массив ['Бегимай', 'Баяман', 'Калмамат']. Оставьте в нем только те строки, которые начинаются на букву Б.
// const names = ['Бегимай', 'Баяман', 'Калмамат'];
// const names1 = names.filter(name => name.startsWith('Б'));
// console.log(names1);

// 11. Вам дан массив [NaN, 0, 77, false, -17, '',undefined, 99, null]. Создайте функцию, которая очищает массив от ложных (false) значений: false, null, undefined, 0, –0, NaN и "" (пустая строка).

// const mixedValues = [NaN, 0, 77, false, -17, '', undefined, 99, null];
// const truthyValues = mixedValues.filter(value => Boolean(value));
// console.log(truthyValues);

// 12. Вам дан массив ['Бегимай', 'Баяман', 'Калмамат']. Выведите длину каждой строки.
// const names = ['Бегимай', 'Баяман', 'Калмамат'];
// const namesLengths = names.map(name => name.length);
// console.log(namesLengths);



// 1. Вам дан массив с строками ['асКар', 'бЯяман', 'калМмамат']. Используйте заглавные буквы в каждом массиве имен.
// Пример: (["john", "JACOB", "jinGleHeimer", "schmidt"])), => ["John", "Jacob", "Jingleheimer", "Schmidt"]

// let names = ['асКар', 'бЯяман', 'калМмамат'];
// // ['Аскар', 'Баяман', 'Калмамат']


// 2. Преобразование данных
// Создайте массив чисел и используйте метод map(), чтобы преобразовать числа в строковый формат с добавлением символа "$" в начале каждой строки.
// let prices = [10, 20, 30, 40, 50];

// ['$10', '$20', '$30', '$40', '$50']

// 3. Использование map() для удвоения значений в массиве:
// let numbers = [1, 2, 3, 4, 5];
// // [2, 4, 6, 8, 10]





// 4. Использование filter() для фильтрации строк по содержанию подстроки:
// let words = ['apple', 'banana', 'grape', 'apricot', 'orange'];
// 'ap'
// // ['apple', 'apricot']



// 5. Использование map() для создания нового массива с квадратами чисел:
// let numbers = [1, 2, 3, 4, 5];
// // [1, 4, 9, 16, 25]




// 6. Использование map() для добавления индексов к элементам массива:
// let colors = ['красный', 'зеленый', 'синий'];
// // ['1. красный', '2. зеленый', '3. синий']
