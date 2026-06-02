const params = new URLSearchParams(window.location.search);

const place = params.get("place");
const img = params.get("img");

const destinationName =
document.getElementById("destinationName");

if(destinationName){
    destinationName.innerText =
    "Booking For: " + place;
}

const form =
document.getElementById("bookingForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        window.location.href =
        `success.html?place=${place}&img=${img}`;

    });

}

const bookedPlace =
document.getElementById("bookedPlace");

const placeImage =
document.getElementById("placeImage");

if(bookedPlace){

    bookedPlace.innerText =
    "You Have Successfully Booked " + place;

    placeImage.src = img;

}