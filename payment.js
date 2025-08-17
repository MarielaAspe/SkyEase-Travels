<script>
 
	document.addEventListener("DOMContentLoaded", function() {
    // Get the URL parameters
    var params = new URLSearchParams(window.location.search);
    var tripType = params.get("tripType");
    var origin = params.get("origin");
    var destination = params.get("destination");
    var departureDate = params.get("departureDate");

    // Display the information in the appropriate places
    document.getElementById("originDisplay").innerText = origin;
    document.getElementById("destinationDisplay").innerText = destination;
    document.getElementById("departureDateDisplay").innerText = departureDate;
});
</script>