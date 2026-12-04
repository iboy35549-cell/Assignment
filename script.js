// ========================================
// COPYRIGHT YEAR
// ========================================

document.querySelectorAll(".year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("show");
    });

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {
            navLinks.classList.remove("show");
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

        // Open one separate music player window

        const musicWindow = window.open(
            "music.html",
            "NaufalMusicPlayer",
            "width=420,height=260,resizable=yes"
        );

        if (!musicWindow) {

            alert("Please allow pop-ups to use the music player.");

        } else {

            musicWindow.focus();

        }

        // Close mobile navigation

        if (navLinks) {
            navLinks.classList.remove("show");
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
                "Thank you, " + name + "! Your message has been received.";

            message.style.color = "#4b91c9";

        }

        contactForm.reset();

    });

}