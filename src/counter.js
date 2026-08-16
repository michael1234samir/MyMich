let text = "";
loop1: for (let i = 2; i < 4; i++) {
  loop2: for (let j = 0; j < 2; j++) {
    if (j == 1) break loop2;
    console.log(`i =${i} j=${j}`);
  }
}
// //problem 3
// let monthRandom = () => Math.floor(Math.random() * 12) + 1;

// let yearRandom = () => Math.floor(Math.random() * 4000) + 1;
// let dayRandom = () => Math.floor(Math.random() * 31) + 1;
// let month = monthRandom();
// let year = yearRandom();
// let day = dayRandom();

// if (
//   (month == 2 && day >= 29 && year %4 ==0) ||

//   (month == 2 && day >= 28 && year %4 !=0) ||
//   (month in [4, 6, 9, 11] && day >= 30) ||
//   ([1,3,5,7,8,12].includes(month) && day>31)
//  {
//   console.log("Invalid");
// }
// console.log("Valid");

// // let username = "admi";
// const random1 = () => Math.floor(Math.random() * 26) + 0;
// const random2 = () => Math.floor(Math.random() * 4) + 1;
// let arr = [];
// for (let i = 0; i < 26; i++) {
//   arr.push(String.fromCharCode(i + 65).toLowerCase());
// }
// let special = Math.floor(Math.random() * 2) + 1;

// let password = "123";
// console.log(password);
// for (let i = 0; i < 1; i++) {
//   if (special == 1) username += arr[random1()];
//   else username = "admin";
//   // console.log(arr[random()]);
// }
// for (let i = 0; i < 1; i++) {
//   if (special == 1) password += random2();
//   else password = "1234";
// }
// // username.charAt(0)='a';
// if (username == "admin" && password == "1234") {
//   console.log("Login Successful");
// } else if (username != "admin" && password == "1234") {
//   console.log("Wrong Username");
// } else if (password != "1234" && username == "admin") {
//   console.log("Wrong Password");
// } else {
//   console.log("Invalid Login");
// }

// // const random = () => parseInt(Math.round(Math.random() * 10 - 1));

// // let a = random(),
// //   b = random(),
// //   c = random();
// // if (a + b > c && a + c > b && b + c > a) {
// //   if (a == b && (b == c) & (a == c)) {
// //     console.log("Equilateral");
// //   } else if (a == b || a == c || c == b) {
// //     console.log("Isosceles");
// //   } else {
// //     console.log("Scalene");
// //   }
// // }
// // let units =53;
// // let res = 0;
// // // let arr = [2, 3, 5, 7];
// // // let slim1=50;
// // // let slim2=100;
// // // let slim3=100;
// // // let slim4=50;

// // if (units <= 50) {
// //   // units-=50;
// //   res = 2 * units;
// // } else {
// //   units -= 50;
// //   res += 50 * 2;
// //   if (units >= 100) {
// //     units -= 100;
// //     res += 100 * 3;
// //   }
// //   else{
// //     res += units * 3;
// //     units -= units;
// //   }
// // if (units >= 100) {
// //   units -= 100;
// //   res += 100 * 5;
// // } else {
// //   res += units * 5;
// //   units -= units;
// // }

// // res+=units*7;

// // }
// // console.log(res);

// // // var num=((Math.random()*10)*(Math.random()*10)).toFixed(0);
// // // let x=null;
// // // x ??= 3;
// // // console.log(x);
// // // console.log(typeof num - 5);
// // // var result= num%2==0?"Even":'Odd';
// // // console.log(result);

// // if(Math.random()>.5){
// //   console.log("the lion is very dangerous",Math.random());
// // }
// // else {
// //   console.log("the man is old, i 'm young the boy is very Angry",Math.random()*100);
// // }
// // var day=new Date().getDay();
// // switch(day){
// //   default :
// //   console.log("this is day");
// // break;
// // case 0:
// // case 6:
// //   console.log("today is saturday");

// // }
// // var bool=bool=10 || 2;
// // // var bool=new Boolean();
// // console.log(bool);
// // window.alert("this is my first day in js");
// // window.print("this is my");
// // var y = "true";
// // console.log([...y]);
// // console.log('2' < "12");
// // var x = (y &&= 2);
// // (x==8);
// // var age="12";
// // if(1 && 2){
// //   console.log(1223);
// // }
// // age=Number(age);
// // console.log(age);
// // if(isNaN(age)){
// //   console.log("This is not a number");;
// // }
// // else {
// //  console.log(age);
// // }
// // var x="12";
// // console.log(isNaN((x)));
// // switch(!isNaN(x)){
// //   case 12:
// //     console.log("true");
// //     break;
// //   default:
// //     console.log("false");
// // }
// // console.log(x);
// // function my(){
// //   const x=1;
// // }
// // var x=10;

// {
//   // var x=3;
//   // const x=3;
//   //  alert(x);
//   //  const x=3;
//   // console.log(x);
//   // const arr=[1,2];
//   // const arr2=new Object.create({'x':'y'});  // const x=4;
//   // let x=4;
//   // var x=20;
// }
// // const arr=[1,2,3];
// // arr.push(1);

// // var fun=()=>{
// // console.log('s');
// // }
// // fun();
// // console.log(arr);
// // {
// //   let x=2;
// //   // let x=10;
// // // const x=10;
// // }
// // console.log(x);
