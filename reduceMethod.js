// reduce
// revers
// join
// split

// const arr = [1, 2, 3, 4, 5];

// const res=arr.find((el)=> el>3)

// let fruits= ["alma","banan","körte"]
// let fruits = ["alma","banan","körte"]
// let res=fruits.find((el)=>{
//     return el.trim()[0]==='b'
// })
// console.log(res);



// console.log(arr.reverse());
// console.log(fruits.reverse());

// let result =arr.reduce((acc,num )=>{
//     return acc +num

// },0)

// console.log(result);

// let str='Hello World'

// let result=structuredClone.split("")
// console.log(result);

// let fruits= ["alma","banan","körte"]

// let result=fruits.join("")

// console.log(result);

//1. Объединить массив ['apple', 'banana', 'cherry'] в строку через запятую с помощью join.
// let fruits= ["apple", "banana", "cherry"];
// let result=fruits.join(",");
// console.log(result);

//2. Преобразовать строку "apple-banana-cherry" в массив с разделителем - с помощью split.
// let str="apple-banana-cherry";
// let result=str.split("-");
// console.log(result);

//3. Извлечь первые три элемента массива [1, 2, 3, 4, 5] с помощью slice.

// let arr=[1,2,3,4,5];
// let result=arr.slice(0,3);
// console.log(result);
//4. Создать новый массив из элементов [10, 20, 30, 40, 50], начиная с индекса 2 до конца.

// let arr=[10,20,30,40,50];
// let result=arr.slice(2);
// console.log(result);

//5. Удалить два элемента из массива [1, 2, 3, 4, 5] начиная с индекса 1, используя splice.

// let arr=[1,2,3,4,5];
// arr.splice(1,2);
// console.log(arr);

//6. Вставить элементы 'a', 'b' в массив [1, 2, 3] на вторую позицию с помощью splice.
// let arr=[1,2,3];
// arr.splice(1,0,'a','b');
// console.log(arr);

//7. Добавить элемент 'orange' в конец массива ['apple', 'banana'] с помощью push.
// let fruits= ['apple', 'banana'];
// fruits.push('orange');
// console.log(fruits);

//8. Удалить последний элемент массива ['apple', 'banana', 'cherry'] с помощью pop.
// let fruits= ['apple', 'banana', 'cherry'];
// fruits.pop();
// console.log(fruits);

//9. Удалить первый элемент массива [1, 2, 3, 4] с помощью shift.
// let arr=[1,2,3,4];
// arr.shift();
// console.log(arr);

//10. Добавить элемент 'grape' в начало массива ['apple', 'banana'] с помощью unshift.
// let fruits= ['apple', 'banana'];
// fruits.unshift('grape');
// console.log(fruits);

//11. Преобразовать массив чисел [1, 2, 3] в строку "1-2-3", а затем обратно в массив с помощью join и split.
// let arr=[1,2,3];
// let str=arr.join("-");
// let newArr=str.split("-");
// console.log(newArr);

//12. Удалить последние два элемента из массива [10, 20, 30, 40] и вернуть их как новый массив.
// let arr=[10,20,30,40];
// let removed=arr.splice(-2);
// console.log(removed);
// console.log(arr);

//13. Добавить в массив [1, 2, 3] элементы [4, 5] с конца и вывести новый массив.
// let arr=[1,2,3];
// arr.push(4,5);
// console.log(arr);

//14. Извлечь первые два элемента из массива [100, 200, 300] и добавить их в начало другого массива [400, 500].
// let arr1=[100,200,300];
// let arr2=[400,500];
// let firstTwo=arr1.slice(0,2);
// let newArr=firstTwo.concat(arr2);
// console.log(newArr);

//15. Создать новый массив из первых двух элементов [10, 20, 30] и последних двух элементов [40, 50].
// let arr1=[10,20,30];
// let arr2=[40,50];
// let newArr=arr1.slice(0,2).concat(arr2.slice(-2));
// console.log(newArr);

//16. Разделить строку "red,blue,green" на массив, а затем добавить еще один цвет в конец.
// let str="red,blue,green";
// let arr=str.split(",");
// arr.push("yellow");
// console.log(arr);

//17. В массиве [5, 10, 15, 20] заменить второй и третий элементы на 'a' и 'b' с помощью splice.
// let arr=[5,10,15,20];
// arr.splice(1,2,'a','b');
// console.log(arr);

//18. Преобразовать массив ['John', 'Doe'] в строку с разделителем пробел, а затем вернуть в массив.
// let arr=['John','Doe'];
// let str=arr.join(" ");
// let newArr=str.split(" ");
// console.log(newArr);

//19. Удалить первый и последний элемент массива [1, 2, 3, 4, 5] и вернуть массив без этих элементов.
// let arr=[1,2,3,4,5];
// arr.shift();
// arr.pop();
// console.log(arr);

//20. Добавить 'first' и 'last' в начало и конец массива [100, 200, 300].
// let arr=[100,200,300];
// arr.unshift('first');
// arr.push('last');
// console.log(arr);

// filter:
//  1. Фильтрация четных чисел:
// У вас есть массив чисел [1, 2, 3, 4, 5, 6]. Оставьте только четные числа.
// let numbers = [1, 2, 3, 4, 5, 6];
// let evenNumbers = numbers.filter(num => num % 2 === 0);
// console.log(evenNumbers); // [2, 4, 6]

//  2. Фильтрация строк с длиной больше 5 символов:
// Дана строка ["apple", "banana", "pear", "watermelon"]. Оставьте только строки длиной больше 5 символов.
// let fruits = ["apple", "banana", "pear", "watermelon"];
// let longFruits = fruits.filter(fruit => fruit.length > 5);
// console.log(longFruits); // ["banana", "watermelon"]

//  3. Фильтрация отрицательных чисел:
// Массив [-3, -1, 0, 2, 4]. Удалите все отрицательные числа.
// let mixedNumbers = [-3, -1, 0, 2, 4];
// let positiveNumbers = mixedNumbers.filter(num => num >= 0);
// console.log(positiveNumbers); // [0, 2, 4]

// 2. map:
//  4. Удвоение чисел:
// Дана строка [1, 2, 3, 4]. Умножьте каждый элемент на 2.
// let doubledNumbers = numbers.map(num => num * 2);
// console.log(doubledNumbers); // [2, 4, 6, 8]

//  5. Добавление префикса к строкам:
// У вас есть массив строк ["dog", "cat", "fish"]. Добавьте префикс "animal_" ко всем строкам.
// let animals = ["dog", "cat", "fish"];
// let prefixedAnimals = animals.map(animal => "animal_" + animal);
// console.log(prefixedAnimals); // ["animal_dog", "animal_cat", "animal_fish"]

//  6. Квадрат чисел:
// Преобразуйте массив [2, 4, 6] в массив их квадратов.
// let squaredNumbers = [2, 4, 6].map(num => num ** 2);
// console.log(squaredNumbers); // [4, 16, 36]

// 3. reduce:
//  7. Сумма чисел:
// Найдите сумму чисел в массиве [1, 2, 3, 4, 5].
// let sum = [1, 2, 3, 4, 5].reduce((acc, num) => acc + num, 0);
// console.log(sum); // 15

//  8. Произведение чисел:
// Вычислите произведение чисел массива [1, 2, 3, 4].
// let product = [1, 2, 3, 4].reduce((acc, num) => acc * num, 1);
// console.log(product); // 24

//  9. Объединение строк:
// Дано ["Hello", "world", "!"]. Создайте одну строку "Hello world!".
// let greeting = ["Hello", "world", "!"].reduce((acc, word) => acc + " " + word);
// console.log(greeting); // "Hello world !"

//  10. Подсчет количества элементов:
// Подсчитайте количество четных чисел в массиве [1, 2, 3, 4, 5, 6] с помощью reduce.
// let countEven = [1, 2, 3, 4, 5, 6].reduce((acc, num) => num % 2 === 0 ? acc + 1 : acc, 0);
// console.log(countEven); // 3
