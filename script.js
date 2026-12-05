// xatspace handles autoplay through the Media code above.
 // Clicking the artwork opens the song if autoplay is blocked.
const artwork = document.getElementById("art");

function useLocalArtwork() {
  artwork.removeEventListener("error", useLocalArtwork);
  artwork.src = "./mQDOyzAn8prL.jpg";
}

artwork.addEventListener("error", useLocalArtwork);
if (artwork.complete && artwork.naturalWidth === 0) {
  useLocalArtwork();
}
