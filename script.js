// ========================================
// COPYRIGHT YEAR
// ========================================

document.querySelectorAll(".year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


// ========================================
// AUTOMATIC DATE AND TIME
// ========================================

function createDateTime() {

    const footer = document.querySelector("footer");

    // Avoid creating duplicate date and time sections

    if (!footer || document.querySelector(".datetime-section")) {
        return;
    }

    const dateTimeSection = document.createElement("section");

    dateTimeSection.className = "datetime-section";

    dateTimeSection.innerHTML = `
        <p class="datetime-label">CURRENT DATE & TIME</p>
        <h3 id="currentDate"></h3>
        <h2 id="currentTime"></h2>
    `;

    footer.before(dateTimeSection);


    function updateDateTime() {

        const now = new Date();

        const date = now.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        const time = now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

        document.getElementById("currentDate").textContent = date;

        document.getElementById("currentTime").textContent = time;

    }

    updateDateTime();

    setInterval(updateDateTime, 1000);

}


// ========================================
// AUTOMATIC COPYRIGHT BY MOHAMMAD ILHAM
// ========================================

function updateCopyright() {

    document.querySelectorAll("footer p").forEach(function(element) {

        element.textContent =
            "Copyright © " +
            new Date().getFullYear() +
            " by Mohammad Ilham. All Rights Reserved.";

    });

}


// ========================================
// RUN DATE, TIME AND COPYRIGHT
// ========================================

createDateTime();

updateCopyright();


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ========================================
// AUTOMATIC MUSIC MENU
// ========================================

if (navLinks && !document.getElementById("musicMenu")) {

    const musicItem = document.createElement("li");

    musicItem.id = "musicMenu";

    const musicLink = document.createElement("a");

    musicLink.href = "music.html";

    musicLink.textContent = "♫ Music";

    musicLink.addEventListener("click", function(event) {

        event.preventDefault();

        // Open separate music player window

        const musicWindow = window.open(
            "music.html",
            "NaufalMusicPlayer",
            "width=420,height=260,resizable=yes"
        );

        if (!musicWindow) {

            window.location.href = musicLink.href;

        } else {

            musicWindow.focus();

        }

        // Close mobile navigation

        navLinks.classList.remove("show");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

    musicItem.appendChild(musicLink);

    navLinks.appendChild(musicItem);

}


// ========================================
// MP3 MUSIC PLAYER
// ========================================

document.querySelectorAll("audio").forEach(function(player) {

    const musicSection = player.closest(".gallery-music, .music-card");

    const musicStatus = musicSection
        ? musicSection.querySelector(".music-note, #musicStatus")
        : null;


    // MUSIC LOADED

    player.addEventListener("loadedmetadata", function() {

        if (musicStatus) {
            musicStatus.textContent = "Music ready to play.";
        }

    });


    // MUSIC PLAYING

    player.addEventListener("play", function() {

        if (musicStatus) {
            musicStatus.textContent = "Now playing...";
        }

    });


    // MUSIC PAUSED

    player.addEventListener("pause", function() {

        if (musicStatus && !player.ended) {
            musicStatus.textContent = "Music paused.";
        }

    });


    // MUSIC ENDED

    player.addEventListener("ended", function() {

        if (musicStatus) {
            musicStatus.textContent = "Music ended.";
        }

    });


    // MUSIC ERROR

    player.addEventListener("error", function() {

        if (musicStatus) {

            musicStatus.textContent =
                "Unable to load music. Check the MP3 file.";

        }

    });

});


// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        const message = document.getElementById("formMessage");

        if (message) {

            message.textContent =
                "Thank you, " + name +
                "! This is a demonstration only. Your message was not sent. Please use the email shown to get in touch.";

            message.style.color = "#4b91c9";

        }

    });

}