function togglePhotos(){

    const photos = document.getElementById("morePhotos");
    const btn = document.getElementById("photoBtn");

    if(photos.style.display === "block"){

        photos.style.display = "none";
        btn.innerText = "View More Photos";

    }else{

        photos.style.display = "block";
        btn.innerText = "View Less Photos";

    }
}

function toggleLocations(){

    const locations = document.getElementById("moreLocations");
    const btn = document.getElementById("locationBtn");

    if(locations.style.display === "block"){

        locations.style.display = "none";
        btn.innerText = "View More Locations";

    }else{

        locations.style.display = "block";
        btn.innerText = "View Less Locations";

    }
}

function openImage(img){

    document.getElementById("imagePopup").style.display = "flex";
    document.getElementById("popupImg").src = img.src;

}

function closeImage(){

    document.getElementById("imagePopup").style.display = "none";

}

console.log("Hanuman Chalisa Parayanam Website Loaded");