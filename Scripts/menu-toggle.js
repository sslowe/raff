const mobileLayout = window.matchMedia("(max-width: 700px)")
const menuButtons = document.querySelectorAll(".sidebar button[data-panel]")
const updatesTemplate = document.getElementById("updates-signup")
const seatedWidget = document.getElementById("seated-widget")
const desktopShows = document.getElementById("shows-panel")

function showUpdatesSignup(panel) {
  if (!panel.firstElementChild) {
    panel.append(updatesTemplate.content.cloneNode(true))
  }
}

const gallery = document.getElementById("gallery-photos")
for (const container of document.querySelectorAll("[data-photo-gallery]")) {
  container.append(gallery.content.cloneNode(true))
}

function menuSelect() {
  let selected = "music"

  function showPanel() {
    if (mobileLayout.matches) return

    if (seatedWidget.parentElement !== desktopShows) desktopShows.append(seatedWidget)
    for (const button of menuButtons) {
      const tab = button.dataset.panel
      const panel = document.getElementById(tab + "-panel")
      const active = tab === selected

      button.setAttribute("aria-controls", panel.id)
      button.setAttribute("aria-expanded", active)
      panel.style.display = active ? (tab === "shows" ? "block" : "grid") : "none"

      if (active && tab === "updates") showUpdatesSignup(panel)
    }
  }

  for (const button of menuButtons) {
    button.addEventListener("click", () => {
      if (mobileLayout.matches) return

      selected = button.dataset.panel
      showPanel()
    })
  }

  mobileLayout.addEventListener("change", showPanel)
  showPanel()
}

menuSelect()

function musicSlider() {

  let musicCards = document.querySelectorAll(".js-music-card")
  const leftArrow = document.querySelector("#arrowleft-music-desktop")
  const rightArrow = document.querySelector("#arrowright-music-desktop")

  let i = 0;
  musicCards[i].style.display = 'flex'


  leftArrow.addEventListener("click", function () {
    if (i >= 1) {
      musicCards[i].style.display = 'none';
      i--;
      musicCards[i].style.display = 'flex';
    }
    else {
      musicCards[i].style.display = 'none';
      i += (musicCards.length - 1);
      musicCards[i].style.display = 'flex';
    }
  })

  rightArrow.addEventListener("click", function () {
    if (i < (musicCards.length - 1)) {
      musicCards[i].style.display = 'none';
      i++;
      musicCards[i].style.display = 'flex';
    }
    else {
      musicCards[i].style.display = 'none';
      i -= (musicCards.length - 1);
      musicCards[i].style.display = 'flex';
    }
  })

}

musicSlider()

function videoSlider() {

  let videoCards = document.querySelectorAll(".js-video-card")
  const leftArrow = document.querySelector("#arrowleft-video")
  const rightArrow = document.querySelector("#arrowright-video")

  let i = 0;
  videoCards[i].style.display = 'flex'


  leftArrow.addEventListener("click", function () {
    if (i >= 1) {
      videoCards[i].style.display = 'none';
      i--;
      videoCards[i].style.display = 'initial';
    }
    else {
      videoCards[i].style.display = 'none';
      i += (videoCards.length - 1);
      videoCards[i].style.display = 'initial';
    }
  })

  rightArrow.addEventListener("click", function () {
    if (i < (videoCards.length - 1)) {
      videoCards[i].style.display = 'none';
      i++;
      videoCards[i].style.display = 'initial';
    }
    else {
      videoCards[i].style.display = 'none';
      i -= (videoCards.length - 1);
      videoCards[i].style.display = 'initial';
    }
  })

}

videoSlider()


function picsSlider() {

  const pics = document.querySelectorAll("#pics-panel .pics")
  const leftArrow = document.querySelector("#arrowleft-pics-desktop")
  const rightArrow = document.querySelector("#arrowright-pics-desktop")

  let i = 0;
  pics[i].style.display = 'flex'


  leftArrow.addEventListener("click", function () {
    if (i >= 1) {
      pics[i].style.display = 'none';
      i--;
      pics[i].style.display = 'flex';
    }
    else {
      pics[i].style.display = 'none';
      i += (pics.length - 1);
      pics[i].style.display = 'flex';
    }
  })

  rightArrow.addEventListener("click", function () {
    if (i < (pics.length - 1)) {
      pics[i].style.display = 'none';
      i++;
      pics[i].style.display = 'flex';
    }
    else {
      pics[i].style.display = 'none';
      i -= (pics.length - 1);
      pics[i].style.display = 'flex';
    }
  })

}

picsSlider()
