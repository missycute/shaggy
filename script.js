document.addEventListener("DOMContentLoaded", function () {

    const artwork = document.getElementById("art");

    function useLocalArtwork() {
        artwork.removeEventListener("error", useLocalArtwork);
        artwork.src = "./mQDOyzAn8prL.jpg";
    }

    artwork.addEventListener("error", useLocalArtwork);

    if (artwork.complete && artwork.naturalWidth === 0) {
        useLocalArtwork();
    }

    artwork.addEventListener("dragstart", function (event) {
        event.preventDefault();
    });

});
