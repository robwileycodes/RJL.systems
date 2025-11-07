function nav() {
    let links = document.getElementById("links") 
    if (links.style.top === "-420px") {
        links.style.top = "0"
    } else {
        links.style.top = "-420px"
    }
}