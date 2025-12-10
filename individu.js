const films = document.querySelectorAll('.film-card');

films.forEach(film => {
    film.addEventListener('click', () => {
        const title = film.querySelector('h3').innerText;
        alert(`Kamu memilih film: ${title}`);
    });
});
const cards = document.querySelectorAll(".film-card");

cards.forEach(card => {
    card.addEventListener("mouseover", () => {
        card.style.transform = "scale(1.08)";
    });

    card.addEventListener("mouseout", () => {
        card.style.transform = "scale(1)";
    });
