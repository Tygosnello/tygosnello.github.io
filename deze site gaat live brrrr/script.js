const symbolen = [
  "kian willemse",
  "arvin",
  "thijs",
  "benjamin",
  "babuska",
  "kian 2",
  "kian 3",
  "kian boi",
  "thomas"
];

const rollen = [
  document.querySelector("#rol1"),
  document.querySelector("#rol2"),
  document.querySelector("#rol3")
];

const knop = document.querySelector("#spinButton");
const resultaat = document.querySelector("#result");

function willekeurigSymbool() {
  const index = Math.floor(Math.random() * symbolen.length);
  return symbolen[index];
}

knop.addEventListener("click", () => {
  knop.disabled = true;
  resultaat.textContent = "De rollen draaien...";

  const timers = rollen.map((rol) => {
    rol.classList.add("spinnen");

    return setInterval(() => {
      rol.textContent = willekeurigSymbool();
    }, 100);
  });

  rollen.forEach((rol, index) => {
    setTimeout(() => {
      clearInterval(timers[index]);
      rol.classList.remove("spinnen");

      if (index === rollen.length - 1) {
        const drieGelijk = rollen.every(
          (andereRol) => andereRol.textContent === rollen[0].textContent
        );

        if (drieGelijk) {
          resultaat.textContent = "Drie dezelfde! Je hebt gewonnen!";
        } else {
          resultaat.textContent = "Helaas, probeer nog eens.";
        }

        knop.disabled = false;
      }
    }, 1000 + index * 700);
  });
});