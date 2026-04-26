function goToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}

function showMessage(message) {
    alert(message);
}

function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("show");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Mesej berjaya dihantar!");
})


function goPage(page){
    window.location.href = page;
}

document.getElementById("contactForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Mesej berjaya dihantar!");
});