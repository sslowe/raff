let slideUp = (target, duration = 500) => {

  target.style.transitionProperty = 'height, margin, padding';
  target.style.transitionDuration = duration + 'ms';
  target.style.boxSizing = 'border-box';
  target.style.height = target.offsetHeight + 'px';
  target.offsetHeight;
  target.style.overflow = 'hidden';
  target.style.height = 0;
  target.style.paddingTop = 0;
  target.style.paddingBottom = 0;
  target.style.marginTop = 0;
  target.style.marginBottom = 0;
  window.setTimeout(() => {
    target.style.display = 'none';
    target.style.removeProperty('height');
    target.style.removeProperty('padding-top');
    target.style.removeProperty('padding-bottom');
    target.style.removeProperty('margin-top');
    target.style.removeProperty('margin-bottom');
    target.style.removeProperty('overflow');
    target.style.removeProperty('transition-duration');
    target.style.removeProperty('transition-property');
    //alert("!");
  }, duration);

}

let slideDown = (target, duration = 500) => {

  target.style.removeProperty('display');
  let display = window.getComputedStyle(target).display;

  if (display === 'none')
    display = 'block';

  target.style.display = display;
  let height = target.offsetHeight;
  target.style.overflow = 'hidden';
  target.style.height = 0;
  target.style.width = '100%';
  target.style.paddingTop = 0;
  target.style.paddingBottom = 0;
  target.style.marginTop = 0;
  target.style.marginBottom = 0;
  target.offsetHeight;
  target.style.boxSizing = 'border-box';
  target.style.transitionProperty = "height, margin, padding";
  target.style.transitionDuration = duration + 'ms';
  target.style.height = height + 'px';
  target.style.removeProperty('padding-top');
  target.style.removeProperty('padding-bottom');
  target.style.removeProperty('margin-top');
  target.style.removeProperty('margin-bottom');
  window.setTimeout(() => {
    target.style.removeProperty('height');
    target.style.removeProperty('overflow');
    target.style.removeProperty('transition-duration');
    target.style.removeProperty('transition-property');
  }, duration);

}
var slideToggle = (target, duration = 500) => {
  if (window.getComputedStyle(target).display === 'none') {
    return slideDown(target, duration);
  } else {
    return slideUp(target, duration);
  }
}

function mobileMenuSelect() {
  const picsText = document.querySelector(".pics-text")

  function syncButtons() {
    if (!mobileLayout.matches) {
      picsText.textContent = "Pics"
      return
    }

    for (const button of menuButtons) {
      const panel = document.getElementById("mobile-" + button.dataset.panel + "-box")
      const open = window.getComputedStyle(panel).display !== "none"

      button.setAttribute("aria-controls", panel.id)
      button.setAttribute("aria-expanded", open)
      if (button.dataset.panel === "pics") picsText.textContent = open ? "Tap!" : "Pics"
      if (button.dataset.panel === "shows" && open) panel.append(seatedWidget)
    }
  }

  for (const button of menuButtons) {
    const tab = button.dataset.panel
    const panel = document.getElementById("mobile-" + tab + "-box")

    button.addEventListener("click", () => {
      if (!mobileLayout.matches) return

      button.classList.add("activated")
      setTimeout(() => button.classList.remove("activated"), 200)

      if (panel.style.transitionDuration) return
      const opening = window.getComputedStyle(panel).display === "none"

      if (opening && tab === "updates") showUpdatesSignup(panel)
      if (opening && tab === "shows") panel.append(seatedWidget)

      slideToggle(panel, 200)
      button.setAttribute("aria-expanded", opening)
      if (tab === "pics") picsText.textContent = opening ? "Tap!" : "Pics"
    })
  }

  document.getElementById("button-merch").addEventListener("click", function () {
    if (!mobileLayout.matches) return

    this.classList.add("activated")
    setTimeout(() => this.classList.remove("activated"), 200)
  })

  mobileLayout.addEventListener("change", syncButtons)
  syncButtons()
}

mobileMenuSelect()

function musicMobileSlider() {

  let musicCards = document.querySelectorAll(".js-music-card-mobile")
  const leftArrow = document.querySelector("#arrowleft-music")
  const rightArrow = document.querySelector("#arrowright-music")

  let i = 0;
  musicCards[i].style.display = 'flex'


  leftArrow.addEventListener("click", function () {
    leftArrow.classList.add("activated")
    setTimeout(() => { leftArrow.classList.remove('activated-arrow') }, 200)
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
    rightArrow.classList.add("activated")
    setTimeout(() => { rightArrow.classList.remove('activated-arrow') }, 200)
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

musicMobileSlider()


function picsTouchButton() {

  const slider = document.querySelector("#mobile-pics-box [data-photo-gallery]")
  const pics = slider.querySelectorAll(".pics")

  let i = 0;
  pics[i].style.display = 'flex'

  slider.addEventListener("click", function () {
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

picsTouchButton();
