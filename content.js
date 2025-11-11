function hideYouTubeShorts() {
  // Sélectionne tous les éléments susceptibles de contenir les vidéos "Shorts"
  const shortsElements = document.querySelectorAll("ytd-rich-shelf-renderer");

  shortsElements.forEach((element) => {
    const title = element.querySelector("#title");
    if (title && title.textContent.includes("Shorts")) {
      element.style.display = "none"; // Masquer l'élément
    }
  });
}

function adjustGridLayout() {
  const gridElement = document.querySelector("ytd-rich-grid-renderer");
  if (gridElement) {
    gridElement.style.setProperty("--ytd-rich-grid-items-per-row", "7");
  }
}

// Fonction principale pour tout mettre à jour
function updatePage() {
  hideYouTubeShorts();
  adjustGridLayout();
}

// Exécuter une première fois à l'ouverture de la page
updatePage();

// Surveiller les changements dans le DOM pour gérer le chargement dynamique
const observer = new MutationObserver(updatePage);
observer.observe(document.body, { childList: true, subtree: true });
