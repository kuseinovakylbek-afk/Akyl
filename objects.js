// Object
// kasieti
// key.value

// let user = {
//   id: 1,
//   name: "Ulak",
//   age: 18,
//   hobby: "reading",
//   job:"study",
//  ' last name' :"Ulakbek",
//  address:{
//     street:12,
//     dom:1234

//  }
// };
// let user1 = {
//   id: 1,
//   name: "jone",
//   age: 18,
//   hobby: "reading",
//   job:"study",
//  ' last name' :"Ulakbek",
//  address:{
//     street:12803,
//     dom:1390

//  }
// };
// let users = {
//   id: 1,
//   name: "Ularbek",
//   age: 18,
//   hobby: "reading",
//   job:"study",
//  ' last name' :"Ulakbek",
//  address:{
//     street:184,
//     dom:1334

//  }
// };

// let result=users.map((el)=>{
// return el
// })
// let results=users.find(()=>{
//     return el.name==="Ulak" ? el : ""
// })

// user.status="boidok"
// user.isCompleted=true
// console.log(user);
// console.log(result, results);

// 1. Создайте объект obj = {a: 1, b: 2, c: 3}. Выведите длину ключей.
// let obj={
//     a:1,
//     b:2,
//     c:3,
// }
// console.log(Object.keys(obj).length);

// 2. Создайте объект obj = {a: 1, b: 2, c: 3}. Выведите на экран элемент с ключом 'c' двумя способами: через квадратные скобки и как свойство объекта.

// let obj = {
//   a: 1,
//   b: 2,
//   c: 3,
// };
// console.log(obj['c']);
// console.log(obj.c);

// 3. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: '200'}; Выведите на экран зарплату Атая и Ширин.

// let obj= {Ширин: '1000', Айжан:'500', Атай: '200'};

// console.log('ataidyn zrplatasy '${obj.at});
// console.log(obj.Ширин);

// 4. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: '200'}. Измените зарплату Атая на 500.

// 5. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: '200'}. Добавьте к объекту ключ Медет со значением 1500.

// 6. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: {salary: '500'}. Выведите значение ключа salary в консоль.

// 7. Создайте объект с днями недели. Ключами в нем должны служить номера дней от начала недели (понедельник - первый и т.д.). Выведите на экран текущий день недели.

// 8. Пусть теперь номер дня недели хранится в переменной day, например там лежит число 3. Выведите день недели, соответствующий значению переменной day.

// 9. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: {salary: '500'}. Получите все ключи объекта.

// 10. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: {salary: '500'}. Получите все значения объекта.

// 11. Создайте объект заработных плат obj = {Ширин: '1000', Айжан:'500', Атай: {salary: '500'}. Выведите все entries объекта.

// 12. Создайте функцию, передайте в нее объект {name: 'Igor'}. Выведите 1, если длина ключа name нечетная, 0 если четная.

// 13. Создайте функцию, передайте в нее массив с объектами [ {id: 3}, {id: 5}, {id: 6}, {id: 7} ] . Выведите все id в консоль через map.

// 14. Создайте функцию, передайте в нее объект {name: 'Igor'}. Добавьте новый ключ age со значением 25. Поменяйте значение name на Azat.

// 15. Вам дан объект product = {
// name: "headphones",
// price: 100,
// discount: 0
// }. Найдите стоимость объекта с ценой, и если она больше 100, снизьте ее на 10%. Если это не так, сделайте скидку на 7%. Обновите объект.

// const student={
//     name:'Aizada',
//     grads:[95,80,100]
// }
// console.log(student.grads[0]);
// console.log((student.grads[0]=105));
// console.log(student.grads.length);

// const user={
//     name:'Ali',
//     age:20,
//     sity:'Bishkek',
// }
// console.log(Object.keys(user));
// console.log(Object.values(user));

// const user={
//     name:'Ali',
//     age:20,
//    address:{
//     city:'Osh',
//     street: 'Manas',
//    }
// }
// console.log(user.address.city);
// user.address.street='Lenin'
// console.log(user);
// user.address.dom=29
// console.log(user);

// const company = {
//   name: "Navis Academy",
//   emplayes: [
//     { name: "Guldana", role: "Mentor" },
//     { name: "Sezim", role: "Menedjer" },
//   ],
// };
// console.log(company.emplayes[0].name);
// company.emplayes[1].role='fullstack'
// console.log(company);
// company.emplayes.push({name:'asel',role:'Dizainer'})
// console.log(company);

// const library={
//     books:[
//         {title:'Js',year:2020},
//         {title:'React',year:2022}
//     ]
// }
// console.log(library.books[0].title);
// library.books[1].year=2026
// console.log(library);
// library.books.push({name:'html',year:2022})
// console.log(library);
// console.log(library.books.length);

// const uni={
//     name:'KNU',
//     facultes:[
//         {name:'IT',
//             students:[
//                 {name:'Ali',grade:90},
//                 {name:'Don',grade:70}
//             ]

//         },
//         {name:'math',
//               students:[
//                 {name:'Asel',grade:85},
//                 {name:'timur',grade:95}
//             ]
//         }
        
//     ]
// }
// console.log(uni.facultes[0].students[1].grade);
// uni.facultes[1]. students[1].grade=100
// console.log(uni.facultes[1].students[1]);
// uni.facultes[0].students.push({name:'nurbek',grade:80,})
// console.log(uni.facultes[0].students);

// const library={
//     books:[
//         {title:'Js',year:2020},
//         {title:'React',year:2022}
//     ]
// }


// console.log(library.books.length);





