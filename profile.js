//profile.js - my profile card
const firstname = "Ana";
const city = "Kvareli";
let age = 30;
let completedLectures = 1;
let isEnrolled = true;

//change variable completedLectures
completedLectures=completedLectures + 1;

// card template literat
const profilecard = `
name: ${firstname}
city: ${city}
age: ${age}
completedLectures: ${completedLectures}
activeStudent: ${isEnrolled}`;

console.log (profilecard);
console.log(typeof firstname);
console.log(typeof completedLectures);
console.log(typeof isEnrolled); 