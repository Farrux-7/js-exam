// Examen JavaScript Amaliy savollar 

// 1-savol Arifmetik operatorla

//  5 sonini 2 ga bo'ling va qoldig`ini alertga chiqaring!

// разделить 5 на 2 и вывести остаток в алерт (использовать оператор %)

// javob:Pasdan yozib keting kodini

let qoldiq = 5 % 2;
alert("Qoldiq: " + qoldiq);









// 2-savol  Math metodlari

// 1 dan 10 gacha bo'lgan random son yasang va alertga chiqaring

// сделать рандомное число от 1 до 10 и вывести в алерт

// Javob:Pasdan yozib keting kodini


let randomSon = Math.floor(Math.random() * 10) + 1;
alert("RandomSon" + randomSon)


// 3-savol Math metodlari

// 12.510 sonini butun songa aylantiring! 

// сделать число 12.510 целым

// ответ должен выйти 12

// javob: 12 chiqishi kerak!

let x = 12.510;
let y = Math.floor(x);
console.log(y);





// 4-savol function

// "MARS IT SCHOOL" sozini nechta harfdan iboratligini funksiya orqali topib va alertga chiqaring!.

// с помощью функции найти сколько букв в слове "MARS IT SCHOOL" и вывести в алерт

// Javob:Kodini yozib bering 

function harfSoniTop() {
    let soz = "MARS IT SCHOOL";
    let faqatHarf = soz.replace(/\s/g, '');
    let harfSoni = faqatHarf.length;
    alert(`"MARS IT SCHOOL" so‘zida ${harfSoni} ta harf bor.`);
}


harfSoniTop();





// 5-savol for loop

// "MARS IT SCHOOL" sozini javascript funksiyasi orqali 10 marta console.log ga chiqaring!

// С помощью функции вывести в консоль 10 раз слово "MARS IT SCHOOL"

// Javob:Kodini yozib bering



for (let i = 1; i <= 10; i++) {
    console.log("MARS IT SCHOOL");
}


// 6-savol Array methods

// let harflar = ["a" , "b" , "d" , "e" , "f" , "g" , "h" , "i" , "j" , "k" , "l" , "m" , "n" , "o" , "p" , "q" , "r" , "s" , "t",  "u" , "v" , "x" , "y" , "z" ]

// Shu arraydan foydalangan holda console.log ga o'zingizni ismigizni chiqaring

// С помощью этого массива вывести в консоль свое имя

// Javob:Kodini yozib bering

let harflar = ["a", "b", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "x", "y", "z"]

let ismm = harflar[0].toUpperCase() + harflar[10] + harflar[7];

console.log(ismm);


// 7-savol if else

// Promtdan yosh kiriting agar yoshi 18 yoshdan katta bo'lsa console da Siz balag'ot yoshiga yetgansiz , aks holda  siz balog'at yoshiga yetmagansiz  // agar yoshi 18 yoshga teng bolsa  balog'at yoshi muborak deb console da chiqarish kerak

// Работа с if else, проверка возраста больше 18 лет, меньше 18 лет или равен 18 годам

// Javob:Kodini yozib bering


let age = prompt("yoshingizni kiriting");
let category = "";

if (age >= 1 && age <= 17) {
    category = "O‘smir";
} else if (age >= 19 && age <= 100) {
    category = "Katta";
} else if (age == 18 && age == 18) {
    category = "balog'at yoshi muborak";
}

console.log("Kategoriya:", category);





// 8-savol String metodlari vs Array metodlari

// Promtdan ismigizni kiriting va console.log da ismigizni teskarisini chiqaring

// Ввести в промпт свое имя и вывести в консоль его наоборот

// Javob:Kodini yozib bering

let ism = prompt("Ismingizni kiriting:");
let teskariIsm = ism.split("").reverse().join("");

console.log("Teskari ism: " + teskariIsm);


// 9-savol DOM

// Promtdan ismigizni kiriting va yoshingizni kiriting va uni style berilgan holda DOM ga chiqaring


// Javob:Kodini yozib bering








// 10-savol Array metodlari

// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// shu arraydagi juft sonlarni console ga chiqaring

// найти и вывести четные массивы в консоль, с помощью методов


// Javob :Kodini yozib bering





let ip = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let juftson = []
for (let index = 0; index < ip.length; index++) {
    if (ip[index] % 2 == 0) {
        juftson.push(ip[index])
    }
}

console.log(juftson);


// 1-masala: Massivdagi eng katta son

// Vazifa: [4, 7, 2, 9, 5] massiv ichidan eng katta sonni toping.
const massiv = [4, 7, 2, 9, 5];
let engKatta = massiv[0];

for (let i = 1; i < massiv.length; i++) {
    if (massiv[i] > engKatta) {
        engKatta = massiv[i];
    }
}

console.log("Eng katta son:", engKatta);

// 👉 Natija: 9

// 2-masala: Matnni teskari qilish

// Vazifa: Berilgan matnni teskari qilib chiqaring.
let soz = prompt("Ismingizni kiriting:");
let teskariSoz = ism.split("").reverse().join("");

console.log("Teskari ism: " + teskariIsm);

// 👉 Masalan: "salom" → "molas"

// 3-masala: So‘z ichida belgi sanash

// Vazifa: "banana" so‘zida a harfi necha marta qatnashganini toping.
const sozcha = "banana";
const qidirilayotganHarflar = "a";
let hisob = 0;

for (let i = 0; i < sozcha.length; i++) {
    if (sozcha[i] === qidirilayotganHarflar) {
        hisob++;
    }
}

console.log(`So'zda '${qidirilayotganHarflar}' harfi ${hisob} marta qatnashdi.`);


// 👉 Natija: 3