// Home page: the 4 stay cards and the guest reviews come from the API,
// and the FAQ opens one question at a time.

// ---------- 1. Stay cards ----------

const strip = document.getElementById("stay-strip");

async function loadStayCards() {
  try {
    // the best rated first; featured stays go before the others.
    // the design always has 4 cards, even if fewer than 4 are featured
    const stays = await api.getStays({ sort: "rating" });
    const four = stays.filter((stay) => stay.featured)
      .concat(stays.filter((stay) => !stay.featured))
      .slice(0, 4);

    strip.innerHTML = four.map(function (stay) {
      return `
        <a class="photo-card" href="stay-details.html?id=${stay._id}">
          <img src="${safe(stay.imageUrl)}" alt="" width="254" height="373">
          <span>${safe(stay.name)}</span>
        </a>`;
    }).join("") || '<p class="strip__note">No stays yet. Add the first one from the Manage page.</p>';
  } catch (error) {
    strip.innerHTML = '<p class="strip__note">' + safe(error.message) + "</p>";
  }
}

// ---------- 2. FAQ ----------

const questions = document.querySelectorAll(".faq__item");

questions.forEach(function (item) {
  item.querySelector("button").addEventListener("click", function () {
    const open = !item.classList.contains("is-open");

    questions.forEach(function (other) {
      const isOpen = other === item && open;
      other.classList.toggle("is-open", isOpen);
      other.querySelector("button").setAttribute("aria-expanded", isOpen);
    });
  });
});

// ---------- 3. Reviews slider (2 reviews per page) ----------

const cards = document.querySelectorAll(".review");
const dots = document.querySelectorAll(".dots button");
let reviews = [];
let page = 2; // the third dot is the active one in the design

function showReviews(newPage) {
  const pages = Math.ceil(reviews.length / 2);
  if (pages === 0) return;

  page = (newPage + pages) % pages; // after the last page comes the first one

  cards.forEach(function (card, i) {
    const review = reviews[page * 2 + i];
    card.classList.toggle("is-empty", !review);
    if (!review) return;

    card.querySelector(".review__photo").src = review.photo;
    card.querySelector(".review__name").textContent = review.guestName;
    card.querySelector(".review__count").textContent = plural(review.reviewsCount, "review");
    card.querySelector(".review__stars").innerHTML =
      '<img src="assets/icons/star.svg" alt="" width="15" height="15">'.repeat(review.rating);
    card.querySelector(".review__date").textContent = plural(review.monthsAgo, "month") + " ago";
    card.querySelector(".review__text").textContent = review.comment;
  });

  dots.forEach(function (dot, i) {
    dot.hidden = i >= pages;
    dot.classList.toggle("is-active", i === page);
  });
}

document.getElementById("previous").addEventListener("click", function () { showReviews(page - 1); });
document.getElementById("next").addEventListener("click", function () { showReviews(page + 1); });
dots.forEach(function (dot, i) {
  dot.addEventListener("click", function () { showReviews(i); });
});

async function loadReviews() {
  try {
    reviews = await api.getReviews();
    showReviews(page);
  } catch (error) {
    console.error("Reviews:", error.message); // the cards stay hidden
  }
}

loadStayCards();
loadReviews();
