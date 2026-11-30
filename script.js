
// ==========================================
// 1. DOM INTERACTION: MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        // Toggle the navigation menu
        const isOpen = navigation.classList.toggle("nav-open");

        // Update accessibility information
        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        // Change hamburger icon
        menuButton.textContent = isOpen ? "✕" : "☰";

    });

    // Close the menu when a navigation link is selected
    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("nav-open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.textContent = "☰";

        });

    });

    // Close the menu with the Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navigation.classList.remove("nav-open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.textContent = "☰";

            menuButton.focus();

        }

    });

}


// ==========================================
// 2. FORM VALIDATION
// ==========================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const subjectInput = document.querySelector("#subject");
    const messageInput = document.querySelector("#message");

    const successMessage = document.querySelector("#form-success");

    // Display an error message
    function showError(input, message) {

        const errorElement = document.querySelector(
            "#" + input.id + "-error"
        );

        errorElement.textContent = message;

        input.classList.add("invalid");

        input.setAttribute("aria-invalid", "true");

    }

    // Clear an error message
    function clearError(input) {

        const errorElement = document.querySelector(
            "#" + input.id + "-error"
        );

        errorElement.textContent = "";

        input.classList.remove("invalid");

        input.removeAttribute("aria-invalid");

    }

    // Validate an individual field
    function validateField(input) {

        const value = input.value.trim();

        if (value === "") {

            showError(input, "This field is required.");

            return false;

        }

        // Validate email format
        if (input.type === "email") {

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(value)) {

                showError(
                    input,
                    "Please enter a valid email address."
                );

                return false;

            }

        }

        clearError(input);

        return true;

    }

    // Validate fields as the user types
    const formInputs = [
        nameInput,
        emailInput,
        subjectInput,
        messageInput
    ];

    formInputs.forEach(function (input) {

        input.addEventListener("input", function () {

            validateField(input);

            successMessage.textContent = "";

        });

        input.addEventListener("blur", function () {

            if (input.value.trim() !== "") {
                validateField(input);
            }

        });

    });

    // Handle form submission
    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from reloading
        event.preventDefault();

        successMessage.textContent = "";

        let formIsValid = true;

        // Validate every required field
        formInputs.forEach(function (input) {

            if (!validateField(input)) {

                formIsValid = false;

            }

        });

        if (!formIsValid) {

            // Focus the first field with an error
            const firstInvalid = contactForm.querySelector(
                '[aria-invalid="true"]'
            );

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }

        // Display success message
        successMessage.textContent =
            "Thank you! Your form passed validation successfully.";

        // Reset the form
        contactForm.reset();

        formInputs.forEach(function (input) {
            clearError(input);
        });

    });

}


// ==========================================
// 3. BONUS: GITHUB API FETCH
// ==========================================

const githubProfile = document.querySelector("#github-profile");

if (githubProfile) {

    async function loadGitHubProfile() {

        try {

            const response = await fetch(
                "https://api.github.com/users/RobertCarter28"
            );

            // Check for API errors
            if (!response.ok) {
                throw new Error("Unable to load GitHub profile.");
            }

            const data = await response.json();

            // Display GitHub profile information
            githubProfile.innerHTML = `
                <img
                    src="${data.avatar_url}"
                    alt="GitHub profile avatar"
                >

                <h3>${data.name || data.login}</h3>

                <p>${data.bio || "Welcome to my GitHub profile!"}</p>

                <p>
                    <strong>Public Repositories:</strong>
                    ${data.public_repos}
                </p>

                <p>
                    <strong>Followers:</strong>
                    ${data.followers}
                </p>

                <a
                    href="${data.html_url}"
                    target="_blank"
                    rel="noopener noreferrer">
                    Visit My GitHub Profile
                </a>
            `;

        } catch (error) {

            // Display an error instead of breaking the page
            githubProfile.textContent =
                "GitHub profile information is currently unavailable. Please try again later.";

            console.error("GitHub API Error:", error);

        }

    }

    // Load the profile
    loadGitHubProfile();

}
