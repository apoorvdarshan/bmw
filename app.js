let lastScrollTop = 0;
const topLeft = document.querySelector(".top-left");
const topRight = document.querySelector(".top-right");
const mainNav = document.querySelector(".main-nav");

function showHeader() {
  topLeft.classList.remove("scroll-hidden");
  topRight.classList.remove("scroll-hidden");
  mainNav.classList.remove("scroll-hidden");
}

function hideHeader() {
  topLeft.classList.add("scroll-hidden");
  topRight.classList.add("scroll-hidden");
  mainNav.classList.add("scroll-hidden");
}

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  const scrollDown = currentScroll > lastScrollTop;

  if (scrollDown) {
    hideHeader();
  } else {
    showHeader();
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

window.addEventListener("click", function playOnce() {
  const audio = document.getElementById("bg-audio");
  if (audio && audio.paused) {
    audio.play().catch(() => {});
    window.removeEventListener("click", playOnce); // remove listener after first play
  }
});

// Public visitor count from visits.apoorvdarshan.com, shown under the footer links.
// Runs only on the deployed site and counts this browser at most once a day;
// if the count can't be loaded, nothing is shown.
const VISITS_URL = "https://visits.apoorvdarshan.com/v1/bmw";
const VISIT_DAY_KEY = "bmw:visit-day";

function loadVisits(onCount) {
  if (
    location.protocol !== "https:" ||
    /^(localhost|127\.|\[::1\])/.test(location.hostname)
  ) {
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  let counted;
  try {
    counted = localStorage.getItem(VISIT_DAY_KEY) === today;
  } catch (e) {
    // Storage blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }
  fetch(VISITS_URL, {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (!data || !Number.isFinite(data.visits) || data.visits <= 0) return;
      try {
        localStorage.setItem(VISIT_DAY_KEY, today);
      } catch (e) {
        // Storage blocked: still show the count.
      }
      onCount(data.visits);
    })
    .catch(() => {});
}

function formatVisits(n) {
  return (
    new Intl.NumberFormat("en-US").format(n) +
    (n === 1 ? " visitor" : " visitors")
  );
}

loadVisits((visits) => {
  const visitCount = document.getElementById("visit-count");
  if (visitCount) visitCount.textContent = formatVisits(visits);
});
