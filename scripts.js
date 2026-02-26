 let container = document.querySelector(".gallery");
let searchInput = document.getElementById("searchInput");
let searchButton = document.getElementById("searchBtn");
let currentQuery = "nature";
let currentPage = 1;
let url = `https://api.pexels.com/v1/search?query=${currentQuery}&per_page=50&page=${currentPage}`;

 async function fetchPhotos(currentQuery, currentPage = 1) { 
    fetch(url, {
    method: "GET",
    headers: {
        "Authorization": "CoSrFClsxLlIuMIG1OwriSXvvqAgWemyrJngxhVOD58GzC2DMKfk8Wij",
        "content-type": "application/json"
    }
})
.then(response => response.json())
.then(data => {
    console.log(data);
   data.photos.forEach(photo => {
    let photocard = document.createElement("div");
    photocard.classList.add("card");
    photocard.style.width = "18rem";
    photocard.innerHTML = `
               <a href="${photo.url}" target="_blank">
          <img src="${photo.src.medium}" alt="${photo.photographer}" class="img-fluid rounded">
        </a>
    `;

    container.appendChild(photocard);

   })
    
})
.catch(error => console.error("Error fetching photos:", error));
}
searchButton.addEventListener("click", () => {
    currentQuery = searchInput.value || "nature"; 
    currentPage = 1;
    fetchPhotos(currentQuery, currentPage);
});
fetchPhotos(currentQuery, currentPage);