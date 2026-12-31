
// Select Main Container
const container = document.querySelector(".page-container");

// Select All Pages
const pages = document.querySelectorAll(".page");

// Select Toggle Button
const toggleBtn = document.querySelector(".toggle-btn");

// Select Navigation List
const navList = document.querySelector(".nav-list");

// Select All Navigation Links
const links = document.querySelectorAll(".link");


// Toggle Navigation Menu
toggleBtn.addEventListener("click", () => {

    toggleBtn.classList.toggle("active");

    container.classList.toggle("active");

    navList.classList.toggle("show");

});


// Navigation Page Switching
links.forEach((link) => {

    link.addEventListener("click", () => {

        // Get Selected Page Index
        const pageIndex = Number(link.dataset.page);

        // Remove Active Class From All Pages
        pages.forEach((page) => {
            page.classList.remove("active");
        });

        // Activate Selected Page
        pages[pageIndex].classList.add("active");


        // Update Active Navigation Link
        links.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");


        // Close Navigation Menu
        toggleBtn.classList.remove("active");

        container.classList.remove("active");

        navList.classList.remove("show");

    });

});
