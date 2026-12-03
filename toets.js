// je hebt al heel wat opgestoken op vlak van kunnen, maar je bent er nog niet volledig
// gelieve je naam in de GITFORK te plaatsen!

//oef 1 ok

let leeftijd = 16;

if (leeftijd >= 18) {
  console.log("Toegang toegestaan");
} else {
  console.log("Toegang geweigerd");
}

//oef 2 maak gebruik van else-if, dit staat ook in de opgave
let getal = 9;

if (getal === 0) {
  console.log("getal is nul ");
}
if (getal >= 0) {
  console.log("getal is positief");
} else {
  console.log("getal is negatief");
}

//oef 3 ok

let nummer = 3;
if ((getal %= 2)) {
  console.log("getal is even ");
} else {
  console.log("getal is oneven ");
}

//oef 4

//oef 5 ok

let score = 15;

if (score < 10) {
  console.log("Onvoldoende");
} else if (score >= 10 && score <= 13) {
  console.log("Voldoende");
} else if (score >= 14 && score <= 17) {
  console.log("Onderscheiding");
} else {
  console.log("Grote onderscheiding");
}

//oef 6 ok
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
//oef7 ok
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

console.log("Lancering!");

//oef8 ok
const getall = 7;

for (let i = 1; i <= 10; i++) {
  console.log(`${i} x ${getall} = ${i * getall}`);
}
//oef9 ok
for (let i = 0; i <= 20; i += 2) {
  console.log(i);
}

//oef10 niet gelukt

for (let i = 0; i <= 50; i++) {
  console.log(i++);
}

//oef 11 ok
let spaargeld = 0;
let weken = 0;
while (spaargeld < 100) {
  spaargeld += 15;
  weken++;
}
console.log(
  `Het duurt ${weken} weken om minstens 100 euro te sparen (totaal: €${spaargeld}).`,
);

//oef 12 ok

let getalll = 1;
while (getalll < 1000) {
  console.log(getal);
  getal *= 2;
}

//oef 13 ok
const pogingen = ["1234", "admin", "welkom", "geheim123", "test"];

let index = 0;

let gevonden = false;

while (!gevonden && index < pogingen.length) {
  let huidigePoging = pogingen[index];

  console.log(`Proberen: ${huidigePoging}`);

  if (huidigePoging === "geheim123") {
    console.log("Juiste wachtwoord gevonden!");
    gevonden = true;
  }
}

//oef 14 ok

let batterij = 20;
let minuten = 0;

while (batterij < 100) {
  batterij += 15;
  minuten++;
}

// oef 15

// oef 16  fout
let number = 1 - 20; // waarom doe je hier 1 min 20?

for (let i = 0; i <= number.length; i++) {
  console.log(i);
}
// oef 17 fout

let getlls = 1 - 15;

for (let i = 0; i < getlls.length; i++) {
  console.log(i);
}
