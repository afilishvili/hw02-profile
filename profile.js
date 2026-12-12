//profile.js - my profile card
const firstName = "Ana";
const city = "Kvareli";
let age = 30;
let completedLectures = 1;
let isEnrolled = true;

//change variable completedLectures
completedLectures=completedLectures + 1;

// card template literat
const profileCard = `
name: ${firstName}
city: ${city}
age: ${age}
completedLectures: ${completedLectures}
activeStudent: ${isEnrolled}`;

console.log (profileCard);
console.log(typeof firstName);
console.log(typeof completedLectures);
console.log(typeof isEnrolled); 