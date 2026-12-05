const music = document.getElementById("music");

music.volume = 1.0;
music.muted = false;
music.loop = true;

async function playMusic() {
    try {
        await music.play();

        console.log("Background music playing.");

        document.removeEventListener("click", playMusic);
        document.removeEventListener("keydown", playMusic);
        document.removeEventListener("touchend", playMusic);

    } catch (error) {
        console.warn("Playback failed:", error);
    }
}

document.addEventListener("click", playMusic);
document.addEventListener("keydown", playMusic);
document.addEventListener("touchend", playMusic);

window.addEventListener("load", playMusic);

music.addEventListener("error", function () {
    console.error("Audio source could not be loaded.");
});

playMusic();
