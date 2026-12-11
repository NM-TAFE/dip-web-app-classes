document.addEventListener("DOMContentLoaded", () => {
  const fetchApodButton = document.getElementById("fetch-apod");
  const apodContent = document.getElementById("apod-content");
  // No API key needed for the NASA Image and Video Library

  fetchApodButton
    .addEventListener("click", () => {
      // Challenge 1
      // 1. check all the form fields to see which fields have data

      // Count and the checkbox on their own aren't enough: at least one date is needed

      // 2. add them to the apiUrl as parameters, using concatenation
      // media_type is always sent, so every parameter after it starts with &

      // This API filters by year, so we only use the first 4 characters (YYYY)

      // 3. test the responses in the Network tab so they all have a status of 200
      // console.log(apiUrl);

      fetch(apiUrl, {
        method: "GET",
        // Challenge 2
        // 1. add content type, user agent & cache control headers
      });
      // Challenge 3
      // 1. check if the response code is 200 (ok)

      // 2. if the response is ok return the response.json() object

      // 3. if not ok throw a new error which includes the status code
    })
    .then((data) => {
      // This API always returns a list, found at data.collection.items
    })
    .catch((error) => {
      apodContent.innerHTML += `<p>Something went wrong - ${error}</p>`;
    });
});
// });

// Challenge 4
// The if/else if/else lives in one re-usable function, ready to move into a module.
// It builds the media HTML first, so innerHTML is only written once.
function displayNasaItem(item, container) {
  container.innerHTML += `${media}<h2 class="title is-4 p-2">${info.title}</h2><p class="p-2">${description}…</p>`;
}
