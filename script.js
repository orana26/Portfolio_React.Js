// =========================
// RÉCUPÉRATION DES ÉLÉMENTS
// =========================

const form = document.querySelector("#comment-form");

const nameInput = document.querySelector("#name");

const commentInput = document.querySelector("#comment");

const errorMessage = document.querySelector("#error-message");

const commentsList = document.querySelector("#comments-list");


// =========================
// SOUMISSION DU FORMULAIRE
// =========================

form.addEventListener("submit", function (event) {

    // Empêche le rechargement de la page
    event.preventDefault();


    // Récupération des valeurs saisies
    const name = nameInput.value.trim();

    const comment = commentInput.value.trim();


    // Validation du nom
    if (name.length < 2) {

        errorMessage.textContent =
            "Le nom doit contenir au moins 2 caractères.";

        errorMessage.classList.add("visible");

        return;
    }


    // Validation du commentaire
    if (comment.length < 10) {

        errorMessage.textContent =
            "Le commentaire doit contenir au moins 10 caractères.";

        errorMessage.classList.add("visible");

        return;
    }


    // Si tout est valide, on cache le message d'erreur
    errorMessage.classList.remove("visible");


    // =========================
    // CRÉATION DU COMMENTAIRE
    // =========================

    const commentCard = document.createElement("article");

    commentCard.classList.add("comment-card");


    // Création du nom
    const authorName = document.createElement("h3");

    authorName.textContent = name;


    // Création du texte du commentaire
    const commentText = document.createElement("p");

    commentText.textContent = comment;


    // Création du bouton supprimer
    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.classList.add("delete-button");

    deleteButton.textContent = "🗑️ Supprimer";


    // =========================
    // SUPPRESSION DU COMMENTAIRE
    // =========================

    deleteButton.addEventListener("click", function () {

        commentCard.remove();

    });


    // =========================
    // AJOUT DES ÉLÉMENTS
    // =========================

    commentCard.appendChild(authorName);

    commentCard.appendChild(commentText);

    commentCard.appendChild(deleteButton);


    // Ajout du commentaire en haut de la liste
    commentsList.prepend(commentCard);


    // Réinitialisation du formulaire
    form.reset();

});