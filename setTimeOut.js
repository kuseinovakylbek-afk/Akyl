// setInterval()
// SetTimeOut()

// setTimeout(()=>{
//     console.log('Dinara');

// },2000)

// let interval=setInterval(()=>{
//     console.log('heloo');

// },1000)
// setTimeout(()=>{
//     clearInterval(interval)
// },5000)

// let box=document.getElementById('box')
// let btn=document.getElementById('btn')
// let position=0

// btn.addEventListener('click',()=>{
//     setTimeout(()=>{
//         box.style.marjinLeft = '200px'
//         box.style.backgroundColor = 'aqua'
//         console.log("heloo");

//     },1000)
// })

// btn.addEventListener('click',()=>{
//     let id=setInterval(()=>{
//         position +=50
//         box.style.left=position + 'px'
//         box.style.backgroundColor = 'aqua'
//         console.log("hello");

//     },1000)
//     setTimeout(()=>{
//         clearInterval(id)

//     },5000)
// })

// let inputEmail = document.getElementById('mail')
// let inputPassword = document.getElementById('pass')
// let btn = document.getElementById('btn')
// let result = document.getElementById('res')
// console.log(inputEmail)

// btn.addEventListener('click', () => {
//   let email = inputEmail.value
//   let password = inputPassword.value
//   if (email === '' || password === '') {
//     return alert('Please, fill in all fields!')
//   } else if (password.value !== '' && email !== '') {
//     if (email === 'doni24@inbox.ru') {
//       result.innerHTML = 'Succsess'
//     } else {
//       result.innerHTML = 'Error'
//     }
//   }

//   inputEmail.value = ''
//   inputPassword.value = ''
// })

// let inputText = document.getElementById('text')
// let select = document.getElementById('select')
// let input2 = document.getElementById('text2')
// let btn = document.getElementById('btn')
// let span = document.getElementById('span')

// btn.addEventListener('click', () => {
//   let a = Number(inputText.value);
//   let b = Number(input2.value);
// console.log(a);

//   if (isNaN(a) || isNaN(b)) {
//     span.textContent = "Сандарды туура киргиз!";
//     return;
//   }

//   let selected = select.value;
//   let result;

//   if (selected === '+') {
//     result = a + b;
//   } else if (selected === '-') {
//     result = a - b;
//   } else if (selected === '*') {
//     result = a * b;
//   } else if (selected === '/') {
//     if (b === 0) {
//       alert('На ноль делить нельзя');
//       return; // Бул жерде функциядан чыгуу керек, анткени бөлүү жок
//     } else {
//       result = a / b;
//     }
//   }

//   span.textContent = result; // innerHTML эмес textContent колдонгону жакшы
// });

// let inputText = document.getElementById("text");
// let select = document.getElementById("select");
// let input2 = document.getElementById("text2");
// let btn = document.getElementById("btn");
// let span = document.getElementById("span");

// btn.addEventListener("click", () => {
//   let a = Number(inputText.value);
//   let b = Number(input2.value);
//   console.log(a);

//   if (isNaN(a) || isNaN(b)) {
//     span.textContent = "Сандарды туура киргиз!";
//     return;
//   }

//   let selected = select.value;
//   let result;

//   if (selected === "+") {
//     result = a + b;
//   } else if (selected === "-") {
//     result = a - b;
//   } else if (selected === "*") {
//     result = a * b;
//   } else if (selected === "/") {
//     if (b === 0) {
//       alert("На ноль делить нельзя");
//       return; // Бул жерде функциядан чыгуу керек, анткени бөлүү жок
//     } else {
//       result = a / b;
//     }
//   }

//   span.textContent = result; // innerHTML эмес textContent колдонгону жакшы
// });
