function findPlace(type) {
  if (navigator.geolocation) {
    document.getElementById("status").innerText = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
      (position) => {
        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        let mapUrl = `https://www.google.com/maps/search/${type}/@${lat},${lon},15z`;

        window.open(mapUrl, "_blank");
      },
      () => {
        alert("Location access denied!");
      }
    );
  } else {
    alert("Geolocation not supported");
  }
}
