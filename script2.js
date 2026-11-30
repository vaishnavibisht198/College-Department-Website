
// ================================
// 1. MOBILE NAVIGATION MENU
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link

const navigationLinks = document.querySelectorAll("#navLinks a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ================================
// 2. VIEW MORE NOTICES BUTTON
// ================================

const noticeButton = document.getElementById("noticeButton");
const extraNotice = document.querySelector(".extra-notice");

noticeButton.addEventListener("click", function () {
    if (extraNotice.hidden) {
        extraNotice.hidden = false;
        noticeButton.textContent = "Show Less";
    } else {
        extraNotice.hidden = true;
        noticeButton.textContent = "View More Notices";
    }
});


// ================================
// 3. CONTACT FORM
// ================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    // Prevent the page from reloading
    event.preventDefault();

    // Read the entered name
    const studentName = document.getElementById("studentName").value.trim();

    // Display a success message
    formMessage.textContent =
        "Thank you, " + studentName + "! Your demo message was submitted.";

    // Clear the form fields
    contactForm.reset();
});


// ================================
// 4. AUTOMATIC FOOTER YEAR
// ================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// ================================
// 5. ACTIVE NAVIGATION HIGHLIGHT
// ================================

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const sectionId = entry.target.id;

                    navigationLinks.forEach(function (link) {

                        link.classList.remove("active");

                        if (link.getAttribute("href") === "#" + sectionId) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            threshold: 0.35
        }
    );

    pageSections.forEach(function (section) {
        sectionObserver.observe(section);
    });

}
