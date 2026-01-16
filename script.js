// create an element
var btn = document.createElement("button");
btn.innerHTML = "Ajouter";
document.body.appendChild(btn);

// changer le contenu d'un element
var btn = (document.querySelector("button").innerHTML = "Supprimer");

// add id attribute
var btn = document.querySelector("button");
btn.setAttribute("id", "myBtn");
console.log(btn);

// changer la valeur d'un Id
btn.id = "bouton";

// ajouter de style a h3
var heading = document.querySelector("h3");
heading.style.color = "blue";

// supprimer un element html
var para = document.getElementById("paragraph");
para.remove();
