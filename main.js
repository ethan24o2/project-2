
// Read previously stored preferences
function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch {
        return fallback;
    }
}

// Store user preferences
function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // The website still works if storage is unavailable.
    }
}

// Store the saved sneakers
const savedItems = new Set(
    readStorage("courtCultureSaved", [])
);

const cardContainer = document.getElementById("cardContainer");
const savedCount = document.getElementById("savedCount");
const themeToggle = document.getElementById("themeToggle");

// Render sneaker cards from data.js
function renderCards() {
    if (!cardContainer) return;

    cardContainer.innerHTML = sneakers.map(sneaker => `
        <div class="col-12 md:col-6 lg:col-3 mb-4">
            <article class="card sneaker-card">

                <img src="${sneaker.image}"
                    class="card-img-top"
                    alt="${sneaker.title} basketball shoe">

                <div class="card-body">

                    <p>${sneaker.category}</p>

                    <h3 class="card-title">
                        ${sneaker.title}
                    </h3>

                    <p class="card-text">
                        ${sneaker.description}
                    </p>

                    <div class="card-actions">

                        <a href="detail.html?id=${sneaker.id}"
                            class="btn btn-solid theme-primary">
                            Details
                        </a>

                        <button
                            class="btn btn-solid save-btn"
                            data-id="${sneaker.id}"
                            aria-label="Save ${sneaker.title}"
                            aria-pressed="false">
                            Save
                        </button>

                    </div>
                </div>
            </article>
        </div>
    `).join("");

    const saveButtons = document.querySelectorAll(".save-btn");

    saveButtons.forEach(button => {
        updateSaveButton(button);

        button.addEventListener("click", () => {
            toggleSave(button);
        });
    });
}

// Update the appearance of a Save button
function updateSaveButton(button) {
    const id = Number(button.dataset.id);
    const sneaker = sneakers.find(item => item.id === id);
    const isSaved = savedItems.has(id);

    button.textContent = isSaved ? "Saved" : "Save";

    button.classList.toggle("is-saved", isSaved);

    button.setAttribute("aria-pressed", String(isSaved));

    button.setAttribute(
        "aria-label",
        isSaved
            ? `Remove ${sneaker.title} from saved items`
            : `Save ${sneaker.title}`
    );
}

// Save or remove a sneaker
function toggleSave(button) {
    const id = Number(button.dataset.id);

    if (savedItems.has(id)) {
        savedItems.delete(id);
    } else {
        savedItems.add(id);
    }

    writeStorage("courtCultureSaved", [...savedItems]);

    updateSaveButton(button);
    updateSavedCount();
}

// Update the saved items counter
function updateSavedCount() {
    if (savedCount) {
        savedCount.textContent = `Saved: ${savedItems.size}`;
    }
}

// Apply the selected colour theme
function applyTheme(theme) {
    const isDark = theme === "dark";

    document.documentElement.setAttribute(
        "data-bs-theme",
        isDark ? "dark" : "light"
    );

    if (themeToggle) {
        themeToggle.textContent =
            isDark ? "Light Mode" : "Dark Mode";

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );
    }
}

// Switch between light and dark mode
function toggleTheme() {
    const currentTheme =
        document.documentElement.getAttribute("data-bs-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    writeStorage("courtCultureTheme", newTheme);
}

// Initialize the colour theme
function setupTheme() {
    const theme = readStorage("courtCultureTheme", "light");

    applyTheme(theme);

    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
    }
}

// Display information about the selected sneaker
function renderDetails() {
    const detailTitle = document.getElementById("detailTitle");

    if (!detailTitle) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const sneaker = sneakers.find(item => item.id === id)
        || sneakers[0];

    detailTitle.textContent = sneaker.title;

    document.title = `Court Culture | ${sneaker.title}`;

    document.getElementById("detailDescription").textContent =
        sneaker.description;

    document.getElementById("detailOverview").textContent =
        sneaker.description;

    const detailImage = document.getElementById("detailImage");

    detailImage.src = sneaker.image;
    detailImage.alt = sneaker.title + " basketball shoe";

    document.getElementById("detailBrand").textContent =
        sneaker.brand;

    document.getElementById("detailCategory").textContent =
        sneaker.category;

    document.getElementById("detailPlayStyle").textContent =
        sneaker.playStyle;
}

// Toggle additional product information
function setupReadMore() {
    const button = document.getElementById("readMoreBtn");
    const content = document.getElementById("extraContent");

    if (!button || !content) return;

    button.addEventListener("click", () => {

        content.hidden = !content.hidden;

        button.textContent = content.hidden
            ? "Read More"
            : "Show Less";

        button.setAttribute(
            "aria-expanded",
            String(!content.hidden)
        );
    });
}

// Update the message character counter
function setupCharacterCounter() {
    const message = document.getElementById("message");
    const charCount = document.getElementById("charCount");

    if (!message || !charCount) return;

    message.addEventListener("input", () => {

        charCount.textContent =
            `${message.value.length} / 500 characters`;
    });
}

// Display feedback when the demo form is submitted
function setupContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    if (!form || !feedback) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        feedback.textContent =
            "Thank you! Your demo inquiry has been completed. No message was sent.";

        form.reset();

        document.getElementById("charCount").textContent =
            "0 / 500 characters";
    });
}

// Open and close the mobile navigation menu
function setupMobileMenu() {
    const button = document.getElementById("menuToggle");
    const menu = document.getElementById("navMenu");

    if (!button || !menu) return;

    button.addEventListener("click", () => {

        const isOpen = menu.classList.toggle("is-open");

        button.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        button.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        button.textContent =
            isOpen ? "Close Menu" : "☰ Menu";
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            menu.classList.contains("is-open")) {

            menu.classList.remove("is-open");

            button.setAttribute("aria-expanded", "false");

            button.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            button.textContent = "☰ Menu";

            button.focus();
        }
    });
}

// Initialize all website features
setupTheme();
renderCards();
updateSavedCount();
renderDetails();
setupReadMore();
setupCharacterCounter();
setupContactForm();
setupMobileMenu();
