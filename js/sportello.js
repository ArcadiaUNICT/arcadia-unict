// SPORTELLO ARCADIA - GESTIONE MODULO

const assistanceForm = document.getElementById("assistance-form");
const formMessage = document.getElementById("form-message");

if (assistanceForm) {
    assistanceForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!assistanceForm.checkValidity()) {
            assistanceForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "Modulo compilato correttamente! L'invio online sarà attivato prossimamente.";

        formMessage.style.color = "#003B80";

        assistanceForm.reset();
    });
}