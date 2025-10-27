$(document).ready(function () {
  // Capture Image Button Click
  $("#capture-btn").click(function () {
    alert("Capturing Image... Please wait!");

    // Simulating backend process (You can replace with actual API call)
    setTimeout(function () {
      fetchSongs();
    }, 2000);
  });

  // Function to Fetch & Display Songs
  function fetchSongs() {
    $.getJSON("/t", function (data) {
      $("#song-section").fadeIn();
      $("#ResultArea").html("");

      $.each(data, function (i, value) {
        let songCard = `
          <div class="song-card">
            <h3>${value.Name}</h3>
            <p><strong>Album:</strong> ${value.Album}</p>
            <p><strong>Artist:</strong> ${value.Artist}</p>
          </div>
        `;
        $("#ResultArea").append(songCard);
      });
    });
  }
});
