function storePaymentFormData() {
    // Get form values
    var title = document.getElementById('ttl').value;
    var firstName = document.getElementById('fname').value;
    var lastName = document.getElementById('lname').value;
    var birthdate = document.getElementById('bday').value;
    var countryCode = document.getElementById('cc').value;
    var phoneNumber = document.getElementById('pn').value;
    var passenger = document.getElementById('pass').value;
    var checkBag = document.querySelector('input[name="luggage"]:checked').value;
    var cabin = document.querySelector('input[name="cabin"]:checked').value;
    var paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    // Store form values in sessionStorage
    sessionStorage.setItem('title', title);
    sessionStorage.setItem('firstName', firstName);
    sessionStorage.setItem('lastName', lastName);
    sessionStorage.setItem('birthdate', birthdate);
    sessionStorage.setItem('countryCode', countryCode);
    sessionStorage.setItem('phoneNumber', phoneNumber);
    sessionStorage.setItem('passenger', passenger);
    sessionStorage.setItem('checkBag', checkBag);
    sessionStorage.setItem('cabin', cabin);
    sessionStorage.setItem('paymentMethod', paymentMethod);
}

// Function to display stored payment form values in the itinerary page
function displayPaymentFormData() {
    // Get stored payment form values from sessionStorage
    var title = sessionStorage.getItem('title');
    var firstName = sessionStorage.getItem('firstName');
    var lastName = sessionStorage.getItem('lastName');
    var birthdate = sessionStorage.getItem('birthdate');
    var countryCode = sessionStorage.getItem('countryCode');
    var phoneNumber = sessionStorage.getItem('phoneNumber');
    var passenger = sessionStorage.getItem('passenger');
    var checkBag = sessionStorage.getItem('checkBag');
    var cabin = sessionStorage.getItem('cabin');
    var paymentMethod = sessionStorage.getItem('paymentMethod');

    // Display the values in the itinerary page
    document.getElementById('displayTitle').innerText = title;
    document.getElementById('displayFirstName').innerText = firstName;
    document.getElementById('displayLastName').innerText = lastName;
    document.getElementById('displayBirthdate').innerText = birthdate;
    document.getElementById('displayPhoneNumber').innerText = countryCode + phoneNumber;
    document.getElementById('displayPassenger').innerText = passenger;
    document.getElementById('displayCheckBag').innerText = checkBag;
    document.getElementById('displayCabin').innerText = cabin;
    document.getElementById('displayPayment').innerText = paymentMethod;
}

// Call displayPaymentFormData function after the page loads
window.onload = displayPaymentFormData;

// Event listener for the form submission
document.addEventListener("DOMContentLoaded", function () {
    var userInfoForm = document.getElementById("userInfoForm");
    userInfoForm.addEventListener("submit", handleFormSubmission);

    function handleFormSubmission(event) {
        // Get form values
        var title = document.getElementById("ttl").value;
        var firstName = document.getElementById("fname").value;
        var lastName = document.getElementById("lname").value;
        var birthdate = document.getElementById("bday").value;
        var phoneNumber = document.getElementById("pn").value;
        var passenger = document.getElementById("pass").value;

        // Assuming you have radio buttons for check bag and cabin
        var checkBag = document.querySelector('input[name="luggage"]:checked').value;
        var cabin = document.querySelector('input[name="cabin"]:checked').value;

        // Assuming you have radio buttons for accepted forms of payment
        var payment = document.querySelector('input[name="payment"]:checked').value;

        // Construct the query parameters
        var queryParams = `?title=${encodeURIComponent(title)}&firstName=${encodeURIComponent(firstName)}&lastName=${encodeURIComponent(lastName)}&birthdate=${encodeURIComponent(birthdate)}&phoneNumber=${encodeURIComponent(phoneNumber)}&passenger=${encodeURIComponent(passenger)}&checkBag=${encodeURIComponent(checkBag)}&cabin=${encodeURIComponent(cabin)}&payment=${encodeURIComponent(payment)}`;
        // Add more parameters as needed

        // Redirect to the display.html page with query parameters
        window.location.href = "itinerary.html" + queryParams;

        // Prevent the form from submitting the traditional way
        event.preventDefault();
    }
});

// Function to get query parameters from the URL
function getQueryParameters() {
    return new URLSearchParams(window.location.search);
}

// Function to retrieve data from query parameters and display it on the page
function displayFormData() {
    var urlParams = getQueryParameters();

    // Retrieve data from query parameters
    var title = urlParams.get("title");
    var firstName = urlParams.get("firstName");
    var lastName = urlParams.get("lastName");
    var birthdate = urlParams.get("birthdate");
	var phoneNumber = urlParams.get("phoneNumber");
    var passenger = urlParams.get("passenger");
    var checkBag = urlParams.get("checkBag");
    var cabin = urlParams.get("cabin");
    var payment = urlParams.get("payment");
    // Retrieve more parameters as needed

    // Display data on the page
    document.getElementById("displayTitle").textContent = title;
    document.getElementById("displayFirstName").textContent = firstName;
    document.getElementById("displayLastName").textContent = lastName;
    document.getElementById("displayBirthdate").textContent = birthdate;
	 document.getElementById("displayPhoneNumber").textContent = phoneNumber; 
    document.getElementById("displayPassenger").textContent = passenger;
    document.getElementById("displayCheckBag").textContent = checkBag;
    document.getElementById("displayCabin").textContent = cabin;
    document.getElementById("displayPayment").textContent = payment;
    // Display more data as needed
}
document.addEventListener("DOMContentLoaded", function () {
    // Check if we are on the itinerary.html page before calling displayFormData
    if (window.location.pathname.includes("itinerary.html")) {
        displayFormData();
    }
});






// Function to submit the form and store form values
function submitForm() {
    // Get form values
    var placeOrigin = document.getElementById('placeOrigin').value;
    var destination = document.getElementById('destination').value;
    var departure = document.getElementById('departure').value;

    // Store form values in sessionStorage
    sessionStorage.setItem('placeOrigin', placeOrigin);
    sessionStorage.setItem('destination', destination);
    sessionStorage.setItem('departure', departure);

    // Submit the form
    document.getElementById('flightForm').submit();
}

// Function to display stored form values
function displayFormData() {
    // Get stored form values from sessionStorage
    var placeOrigin = sessionStorage.getItem('placeOrigin');
    var destination = sessionStorage.getItem('destination');
    var departure = sessionStorage.getItem('departure');

    // Display the values in the second HTML page
    document.getElementById('displayPlaceOrigin').innerText = placeOrigin;
    document.getElementById('displayDestination').innerText = destination;
    document.getElementById('displayDeparture').innerText = departure;
}

// Call displayFormData function after the page loads
window.onload = displayFormData;

