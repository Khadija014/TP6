function changer() {
    document.getElementById("titre").textContent = "Ce texte a ete modifié";
}

function styler() {
    let p = document.getElementById("titre");
    p.style.color = "blue";
    p.style.backgroundColor = "pink";
    p.style.fontSize = "50px";
    p.style.textAlign = "center";
    
   

}
window.onload = function () {

    document.getElementById("titre").onclick = function () {
        this.innerHTML = "Un click a été détecté";
    };

};