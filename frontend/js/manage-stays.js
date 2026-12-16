// Manage page (create, read, update, delete):
//   GET    /api/stays       the table
//   POST   /api/stays       "Add a stay"
//   PUT    /api/stays/:id   "Edit"
//   DELETE /api/stays/:id   "Delete"
// After every change the table is loaded again from the server.

const list = document.getElementById("stays-list");
const stayDialog = document.getElementById("stay-dialog");
const deleteDialog = document.getElementById("delete-dialog");
const form = document.getElementById("stay-form");
const formError = document.getElementById("form-error");
const saveButton = document.getElementById("save-button");
const deleteButton = document.getElementById("confirm-delete");

let stays = [];
let selected = null; // the stay we are editing or deleting (null = adding a new one)


// ---------- table ----------

function stayRow(stay) {
  return `
    <tr>
      <td>
        <div class="table__stay">
          <img src="${safe(stay.imageUrl)}" alt="" loading="lazy">
          <div><a href="stay-details.html?id=${stay._id}"><strong>${safe(stay.name)}</strong></a>
            <small>${safe(stay.location)}</small></div>
        </div>
      </td>
      <td data-label="Type">${safe(stay.category)}</td>
      <td data-label="Price" class="number">${money(stay.pricePerNight)}</td>
      <td data-label="Rating" class="number">${ratingText(stay.rating)}</td>
      <td data-label="Home page">${stay.featured ? "Yes" : "No"}</td>
      <td>
        <div class="table__buttons">
          <button class="button button--quiet button--small" data-edit="${stay._id}" aria-label="Edit ${safe(stay.name)}">Edit</button>
          <button class="button button--quiet button--small" data-delete="${stay._id}" aria-label="Delete ${safe(stay.name)}">Delete</button>
        </div>
      </td>
    </tr>`;
}

async function loadTable() {
  if (stays.length === 0) showState(list, "loading");
  try {
    stays = await api.getStays();

    if (stays.length === 0) {
      showState(list, "empty", "There are no stays", "Use the “Add a stay” button, or run npm run seed.");
      return;
    }
    list.innerHTML = `
      <p class="result-count">${plural(stays.length, "stay")}</p>
      <table class="table">
        <thead><tr><th>Stay</th><th>Type</th><th>Price</th><th>Rating</th><th>Home page</th><th></th></tr></thead>
        <tbody>${stays.map(stayRow).join("")}</tbody>
      </table>`;
  } catch (error) {
    showState(list, "error", "The stays could not be loaded", error.message, loadTable);
  }
}

// one listener for all the buttons of the table, also the rows that are added later
list.addEventListener("click", function (event) {
  const { edit, delete: remove } = event.target.dataset;

  if (edit) openForm(stays.find((stay) => stay._id === edit));
  if (remove) openDelete(stays.find((stay) => stay._id === remove));
});


// ---------- add / edit ----------

function openForm(stay) {
  selected = stay;
  form.reset();
  showFieldErrors(form, {});
  formError.hidden = true;

  document.getElementById("dialog-title").textContent = stay ? "Edit " + stay.name : "Add a stay";
  form.elements.rating.value = 0;

  if (stay) {
    for (const name of ["name", "location", "category", "pricePerNight", "rating", "imageUrl", "description"]) {
      form.elements[name].value = stay[name];
    }
    if (stay.imageUrl === NO_PHOTO) form.elements.imageUrl.value = "";
    form.elements.amenities.value = stay.amenities.join(", ");
    form.elements.featured.checked = stay.featured;
  }
  stayDialog.showModal();
}

function readForm() {
  const data = Object.fromEntries(new FormData(form));

  return {
    name: data.name.trim(),
    location: data.location.trim(),
    category: data.category,
    pricePerNight: Number(data.pricePerNight),
    rating: Number(data.rating),
    imageUrl: data.imageUrl.trim() || NO_PHOTO,
    amenities: data.amenities.split(",").map((item) => item.trim()).filter(Boolean),
    description: data.description.trim(),
    featured: form.elements.featured.checked
  };
}

// the same rules as models/Stay.js
function findMistakes(stay) {
  const mistakes = {};
  if (stay.name.length < 3) mistakes.name = "Name must be at least 3 characters.";
  if (!stay.location) mistakes.location = "Location is required.";
  if (!stay.category) mistakes.category = "Choose a type.";
  if (!(stay.pricePerNight >= 1 && stay.pricePerNight <= 100000)) mistakes.pricePerNight = "Write a price between 1 and 100000.";
  if (!(stay.rating >= 0 && stay.rating <= 5)) mistakes.rating = "Rating must be between 0 and 5.";
  if (stay.description.length < 20) mistakes.description = "Write at least 20 characters.";
  return mistakes;
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  formError.hidden = true;

  const stay = readForm();
  if (showFieldErrors(form, findMistakes(stay))) return;

  saveButton.disabled = true;
  try {
    const saved = selected ? await api.updateStay(selected._id, stay) : await api.addStay(stay);
    stayDialog.close();
    toast(saved.name + (selected ? " was updated." : " was added."));
    await loadTable();
  } catch (error) {
    if (!showFieldErrors(form, error.fields)) {
      formError.textContent = error.message;
      formError.hidden = false;
    }
  } finally {
    saveButton.disabled = false;
  }
});


// ---------- delete ----------

function openDelete(stay) {
  selected = stay;
  document.getElementById("delete-text").textContent =
    stay.name + " will be removed from the website. This can't be undone. Its booking requests are kept.";
  deleteDialog.showModal();
}

deleteButton.addEventListener("click", async function () {
  deleteButton.disabled = true;
  try {
    await api.deleteStay(selected._id);
    toast(selected.name + " was deleted.");
  } catch (error) {
    toast(error.message);
  } finally {
    deleteButton.disabled = false;
    deleteDialog.close();
  }
  await loadTable();
});


// ---------- start ----------

document.getElementById("add-button").addEventListener("click", function () { openForm(null); });

document.querySelectorAll("[data-close]").forEach(function (button) {
  button.addEventListener("click", function () { button.closest("dialog").close(); });
});

loadTable();
