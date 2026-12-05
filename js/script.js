/* =================================
   ARCADIA UNICT - JAVASCRIPT
================================= */

// ANNO AUTOMATICO NEL FOOTER

const footer = document.querySelector("footer");

if (footer) {
    const currentYear = new Date().getFullYear();

    footer.innerHTML = `
        <p>© ${currentYear} Arcadia UNICT - Associazione Universitaria</p>
        <p>Tutti i diritti riservati.</p>
    `;
}


// ANIMAZIONE DI COMPARSA DELLE SEZIONI

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });

}
