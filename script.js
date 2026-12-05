const music = document.getElementById("music");

music.volume = 1.0;
music.muted = false;
music.loop = true;

async function startMusic() {
    try {
        await music.play();

        document.removeEventListener("click", startMusic);
        document.removeEventListener("keydown", startMusic);

    } catch (error) {
        console.log("Playback blocked or audio unavailable:", error);
    }
}

document.addEventListener("click", startMusic);
document.addEventListener("keydown", startMusic);

window.addEventListener("load", startMusic);
