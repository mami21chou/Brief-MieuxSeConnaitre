let tableauElement=[]
const formulaire= document.getElementById("Monformulaire")
const prenom= document.getElementById("prenom")
const nom= document.getElementById("nom")
const email =document.getElementById("email")
const domaine = document.getElementById("domaine")
const TuESPlutot = document.querySelectorAll('input[name="rythme"]')
const Passions=document.querySelectorAll('input[name="interet"]')
const presentation=document.getElementById("presentation")
const profil= document.getElementById("profil-carte")
const regexLettres = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/
const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
let stockProfil="monprofil"


function sauvegarde(){
    localStorage.setItem(stockProfil, JSON.stringify(tableauElement))
}

function recuperer(){
    const profilRecup= localStorage.getItem(stockProfil)
    if (profilRecup){
        tableauElement=JSON.parse(profilRecup)
    }

}



function afficherProfil() {
    profil.innerHTML = ""
    
    const titre = document.createElement("h2")
    titre.textContent = "Membres de la communaute"
    titre.className = "mur-titre"
    profil.appendChild(titre)
    
    const container = document.createElement("div")
    container.className = "card-container"
    profil.appendChild(container)
    

    
    for (let i = 0; i < tableauElement.length; i++) {
        const p = tableauElement[i]
        
        let passionsTexte = ""
        if (Array.isArray(p.Passions)) {
            passionsTexte = p.Passions.join(", ")
        } else {
            passionsTexte = p.Passions
        }
        
        const initiale = p.prenom.charAt(0).toUpperCase() + p.nom.charAt(0).toUpperCase()
        const date = new Date(p.id).toLocaleDateString("fr-FR")
        
        const card = document.createElement("div")
        card.className = "profile-card-item"
        card.innerHTML = `
            <div class="card-header">
                <div class="card-avatar">${initiale}</div>
            </div>
            <div class="card-body">
                <div class="card-name">${p.prenom} ${p.nom}</div>
                <div class="card-domain">${p.domaine}</div>
                <div class="card-info">
                    <p><strong>Email:</strong> ${p.email}</p>
                    <p><strong>Rythme:</strong> ${p.valeurRythme === "early" ? "Matin" : "Soir"}</p>
                    <p><strong>Passions:</strong> ${passionsTexte}</p>
                </div>
                <div class="card-quote">${p.presentation}</div>
                <div class="card-footer">Inscrit le ${date}</div>
            </div>
        `
        container.appendChild(card)
    }
}





prenom.addEventListener("blur", function(){
    const ErreurPrenom= document.getElementById("erreur-prenom")
    let valeurNettoyee=prenom.value.trim()
    if (valeurNettoyee.length<3 || !regexLettres.test(valeurNettoyee)){
        ErreurPrenom.textContent="Ecrivez un prenom valide"
        ErreurPrenom.classList.add("text-red-600")
        prenom.classList.add("border-2","border-red-600")
    }else{
        ErreurPrenom.textContent=""
        prenom.classList.remove("border-2","border-red-600")
        prenom.classList.add("border-2","border-green-600")
    }
})

prenom.addEventListener("input", function(){
    const ErreurPrenom= document.getElementById("erreur-prenom")
    let valeurNettoyee=prenom.value.trim()
    if (valeurNettoyee.length<3 || !regexLettres.test(valeurNettoyee)){
        ErreurPrenom.textContent="Ecrivez un prenom valide"
        ErreurPrenom.classList.add("text-red-600")
        prenom.classList.add("border-2","border-red-600")
    }else{
        ErreurPrenom.textContent=""
        prenom.classList.remove("border-2","border-red-600")
        prenom.classList.add("border-2","border-green-600")
    }
})

nom.addEventListener("input",function(){
   const ErreurNom= document.getElementById("erreur-nom")
    let nomNettoye=nom.value.trim()
    if (nomNettoye.length<3 || !regexLettres.test(nomNettoye)){
        ErreurNom.textContent="Entrez un nom valide"
        ErreurNom.classList.add("text-red-600")
        nom.classList.add("border-2","border-red-600")
    }else{
        ErreurNom.textContent=""
        nom.classList.add("border-2","border-green-600")
        nom.classList.remove("border-2","border-red-600")
    }

})

nom.addEventListener("blur", function(){
   const ErreurNom= document.getElementById("erreur-nom")
    let nomNettoye=nom.value.trim()
    if (nomNettoye.length<3 || !regexLettres.test(nomNettoye)){
        ErreurNom.textContent="Entrez un nom valide"
        ErreurNom.classList.add("text-red-600")
        nom.classList.add("border-2","border-red-600")
    }else{
        ErreurNom.textContent=""
        nom.classList.add("border-2","border-green-600")
        nom.classList.remove("border-2","border-red-600")
    }
})

email.addEventListener("blur",function(){
    const ErreurMail= document.getElementById("erreur-email")
    const EmailNettoye=email.value.trim()
    if (!regexEmail.test(EmailNettoye)){

        ErreurMail.textContent="Entrez un email valide"
        ErreurMail.classList.add("text-red-600")
        email.classList.add("border-2","border-red-600")
    }else{
        ErreurMail.textContent=""
        email.classList.add("border-2","border-green-600")
        email.classList.remove("border-2","border-red-600")
    }
})

email.addEventListener("input",function(){
     const ErreurMail= document.getElementById("erreur-email")
    const EmailNettoye=email.value.trim()
    if (!regexEmail.test(EmailNettoye)){

        ErreurMail.textContent="Entrez un email valide"
        ErreurMail.classList.add("text-red-600")
        email.classList.add("border-2","border-red-600")
    }else{
        ErreurMail.textContent=""
        email.classList.add("border-2","border-green-600")
        email.classList.remove("border-2","border-red-600")
    }


})


presentation.addEventListener("blur", function(){
    const Erreurpresentation=document.getElementById("erreur-presentation")
    if(presentation.value.length < 25 || presentation.value.length > 255){  
        Erreurpresentation.textContent="Entrez un presentation valide d'au moins 25 caracteres"
        Erreurpresentation.classList.add("text-red-600")
        presentation.classList.add("border-2","border-red-600")
    }else{
        Erreurpresentation.textContent=""
        presentation.classList.add("border-2","border-green-600")
        presentation.classList.remove("border-2","border-red-600")
    }

})

presentation.addEventListener("input",function(){
    const Erreurpresentation=document.getElementById("erreur-presentation")
    if(presentation.value.length < 25 || presentation.value.length > 255){  
        Erreurpresentation.textContent="Entrez un presentation valide d'au moins 25 caracteres"
        Erreurpresentation.classList.add("text-red-600")
        presentation.classList.add("border-2","border-red-600")
    }else{
        Erreurpresentation.textContent=""
        presentation.classList.add("border-2","border-green-600")
        presentation.classList.remove("border-2","border-red-600")
    }

})





formulaire.addEventListener("submit", function (evenement){
    evenement.preventDefault()
    let formulaireValide = true
    let valeurRythme=""
    for (i of TuESPlutot){
        if(i.checked){
            valeurRythme = i.value
        } 
    }    

    const ErreurRythme=document.getElementById("erreur-rythme")
    if (valeurRythme===""){
        ErreurRythme.textContent="Choisissez un rythme"
        ErreurRythme.classList.add("text-red-600")
        formulaireValide = false 
    }else{
        ErreurRythme.textContent=""
    }


    let checkboxChoisi=[]
    for(i of Passions){
        if(i.checked){
            checkboxChoisi.push(i.value)
        }

    }

    const ErreurCheckbox=document.getElementById("erreur-interets")
    if (checkboxChoisi.length<2){
        ErreurCheckbox.textContent="Entrez au moins deux centre d'interets"
        ErreurCheckbox.classList.add("text-red-600")
        formulaireValide = false 
    }else{
        ErreurCheckbox.textContent=""
     
    }



    const ErreurPrenom= document.getElementById("erreur-prenom")
    let valeurNettoyee=prenom.value.trim()
    if (valeurNettoyee.length<3 || !regexLettres.test(valeurNettoyee)){
        ErreurPrenom.textContent="Ecrivez un prenom valide"
        ErreurPrenom.classList.add("text-red-600")
        prenom.classList.add("border-2","border-red-600")
        formulaireValide = false 
    }else{
        ErreurPrenom.textContent=""
        prenom.classList.remove("border-2","border-red-600")
        prenom.classList.add("border-2","border-green-600")
    }

    const ErreurNom= document.getElementById("erreur-nom")
    let nomNettoye=nom.value.trim()
    if (nomNettoye.length<3 || !regexLettres.test(nomNettoye)){
        ErreurNom.textContent="Entrez un nom valide"
        ErreurNom.classList.add("text-red-600")
        nom.classList.add("border-2","border-red-600")
         formulaireValide = false 
    }else{
        ErreurNom.textContent=""
        nom.classList.add("border-2","border-green-600")
        nom.classList.remove("border-2","border-red-600")
    }

    const ErreurMail= document.getElementById("erreur-email")
    const EmailNettoye=email.value.trim()
    if (!regexEmail.test(EmailNettoye)){

        ErreurMail.textContent="Entrez un email valide"
        ErreurMail.classList.add("text-red-600")
        email.classList.add("border-2","border-red-600")
         formulaireValide = false 
    }else{
        ErreurMail.textContent=""
        email.classList.add("border-2","border-green-600")
        email.classList.remove("border-2","border-red-600")
    }


    const domainePropre=domaine.value.trim()
    const ErreurDomaine=document.getElementById("erreur-domaine")
    if(domainePropre===""){
        ErreurDomaine.textContent="Entrez un domaine valide"
        ErreurDomaine.classList.add("text-red-600")
        domaine.classList.add("border-2","border-red-600")
        formulaireValide = false 
    }else{
        ErreurDomaine.textContent=""
        domaine.classList.add("border-2","border-green-600")
        domaine.classList.remove("border-2","border-red-600")
    }

    
    const Erreurpresentation=document.getElementById("erreur-presentation")
    if(presentation.value.length < 25 || presentation.value.length > 255){  
        Erreurpresentation.textContent="Entrez un presentation valide d'au moins 25 caracteres"
        Erreurpresentation.classList.add("text-red-600")
        presentation.classList.add("border-2","border-red-600")
        formulaireValide = false 
    }else{
        Erreurpresentation.textContent=""
        presentation.classList.add("border-2","border-green-600")
        presentation.classList.remove("border-2","border-red-600")
    }


 if (formulaireValide === true) {
    const monprofil={
        id: Date.now(),
        prenom: prenom.value,
        nom: nom.value,
        email:email.value,
        domaine: domaine.value,
        valeurRythme:valeurRythme,
        Passions: checkboxChoisi,
        presentation: presentation.value,
    }
    tableauElement.push(monprofil)
    sauvegarde()
    afficherProfil()

    console.log(monprofil)
    formulaire.reset()
    }
})



let nombreCaractere=document.getElementById("nombreChar")
let nombre=0
presentation.addEventListener("input", function(){
   nombre=presentation.value.length
   nombreCaractere.textContent=`${nombre}`

   if (nombre>254){
     presentation.disabled=true
   }else {
    presentation.disabled = false
}

})



recuperer()
afficherProfil()

