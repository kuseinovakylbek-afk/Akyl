// +
// -
// *
// /
// %
// **

// _
// let num1 = 10;
// let num2 = 3;

// let result = num1 + num2;
// let result1 = num1 - num2;
// let result2 = num1 * num2;
// let result3 = num1 / num2;
// let result4 = num1 % num2;
// let result5 = num1 ** num2;




// console.log(result);
// console.log(result1);
// console.log(result2);
// console.log(result3);
// console.log(result4);
// console.log(result5);

// _________________________________________-

// JAVASCRIPT Math METHODS

// Math.random();
// Math.round()
// Math.floor();
// Math.ceil();
// Math.min();
// Math.max();
// Math.pow();
// Math.sqrt();



// console.log(Math.random());
// console.log(Math.round(4.6));
// console.log(Math.floor(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.min(1, 2, 3, -4, 5));
// console.log(Math.max(1, 2, 3, -4, 5));
// console.log(Math.pow(5,5));
// console.log(Math.sqrt(16));



// _________________________________________-

// JAVASCRIPT String Methods

// ""
// ''
// ``

// length
// []-index

// let str1 = "Hello";
// let str2 = 'World';
// let str3 = `!`;

// console.log(str1 + " " + str2 + str3);

// let str = "Hello World!";

// console.log(str.length);
// console.log(str[0]);
// console.log(str[6]);

// _________________________________________-




// let str = "Privet , Mir!";
// console.log(str);


// let str1 ="Hello" , str2 = "World!";
// console.log(str1 + " " + str2);

// let name="John";
// console.log("Hello," + " " + name + "!"); 


// let age = 18;
// console.log("I am " + age + " years old.");

// let day = "365", name = "zemla" ,num ="7 mlrd" ,name1 ="solnce";
// console.log("V " + name + " " + day + " dney. " + "Na ney zhivet " + num + " chelovek. " + name1 + " - eto zvezda." );

// ________________________________________-




// 1. Вам дана переменная str = 'Nevis ITDB TECH'. Выведите в консоль длину первого слова.

// let str = 'Nevis ITDB TECH';
// console.log(str.length);

// 2. Вам дана переменная str = 'Максимально УЖАСНО'. Выведите в консоль слово УЖАСНО,

// let str1 = 'Максимально УЖАСНО';
// console.log(str1.slice(11, 18));

// 3. Вам дана переменная str = 'максимально УЖАСНО'. Выведите в консоль слово максимально,

// let str2 = 'максимально УЖАСНО';
// console.log(str2.slice(0, 10));

// только верхним регистром.
// 6. Вам дана переменная str = 'Максимально Ужасно'. Выведите в консоль 'мально Ужасно',
// используя метод slice.

// let str3 = 'Максимально Ужасно';
// console.log(str3.slice(5));

// 7. Вам дана переменная str = 'Максимально Ужасно'. Выведите в консоль букву У, использую метод
// charAt.
// let str4 = 'Максимально Ужасно';
// console.log(str4.charAt(12));

// 8. Вам даны переменные str = 'Максимально', str2 = 'Ужасно'. Выведите в консоль соединенные
// строки, используя метод concat.
// let str5 = 'Максимально', str6 = 'Ужасно';
// console.log(str5.concat(" ", str6));

// 10. Вам дана переменная str = 'Максимально Ужасно'. Выведите в консоль "встречается более 1
// раза", если букв 'a' встречается более 1 раза, иначе "встречается менее одного раза"
// let str = "Максимально Ужасно"


// 11. Вам дана переменная str = 'макСИМАЛЬНО ужаСНО'. Выведите в консоль первую букву
//  в верхний регистр.
// let str = 'макСИМАЛЬНО ужаСНО';
// let firstChar = str.charAt(0).toUpperCase();
// let result = firstChar + str.slice(1);
// console.log(result);

// 12. Вам дана переменная str = 'Максимально Ужасно'. Выведите в консоль индекс первого вхождения
// буквы а.
// let str12 = 'Максимально Ужасно';
// console.log(str12.indexOf('а'));

// 13. Вам дана переменная str = 'Максимально Ужасно'. Выведите в консоль индекс первого последнего
// буквы о.
// let str13 = 'Максимально Ужасно';
// console.log(str13.lastIndexOf('о'));

// 14. Вам дана переменная str = 'aaa bbb ccc'. Вырежите из нее слово 'bbb' тремя разными способами
// (через substr, substring, slice) и выведите в консоль.
// let str14 = 'aaa bbb ccc';
// console.log(str14.substr(4, 3));
// console.log(str14.substring(4, 7));
// console.log(str14.slice(4, 7));