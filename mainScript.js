// ce fichier js est le fichier js chargé de gerer le formulaire du site de JCeS Com Center

console.log("le fichier Js est bien connecté !");
// je declare d'abord une constante formulaire qui va prendre en parametre mon formulaire grace a sa classe
const formulaire = document.querySelector('.contact-form');
// ici j'installe un getteur qui va declancher l'action l'orsque l'utilisateur va envoyer le formilaire 
formulaire.addEventListener("submit",function (event) {
    event.preventDefault();
    const mesDonees = new FormData(formulaire);
});