let notes = [12, 8, 15, 10, 7];
let somme = 0;
let meilleure = notes[0];
let countAdmis = 0;

for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
    if (notes[i] > meilleure) meilleure = notes[i];
    if (notes[i] >= 10) countAdmis++;
}

let moyenne = somme / notes.length;

console.log("Moyenne :", moyenne.toFixed(2));
console.log("Meilleure note :", meilleure);
console.log("Nombre de notes >= 10 :", countAdmis);
