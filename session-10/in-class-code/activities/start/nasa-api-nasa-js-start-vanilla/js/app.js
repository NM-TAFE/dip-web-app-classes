import { displayNasaItem } from "./displayApod.js";
import { apodForm } from "./apodForm.js";

document.addEventListener("DOMContentLoaded", () => {
  const fetchApodButton = document.getElementById("fetch-apod");
  const apodContent = document.getElementById("apod-content");

  // event handler
  fetchApodButton.addEventListener("click", () => {
    let apiUrl = "";
    apiUrl = apodForm();

    if (apiUrl) {
      fetch(apiUrl, {
        method: "GET",
        // Challenge 2
        // 1. add content type, user agent & cache control headers
        // headers: {
        //   "Content-Type": "application/json", // 3. content type application/json
        //   "User-Agent": "nasa-api-app",
        //   "Cache-Control": "no-cache", // 2. cache control no cache
        // },
      })
        // Challenge 3 - Data
        // 1. check if the response code is 200 (ok)
        .then((response) => {
          // 2. if the response is ok return the response.json() object
          if (response.ok) {
            return response.json();
          }
          // 3. if not ok throw a new error which includes the status code
          throw new Error(`The API call failed with status ${response.status}`);
        })
        .then((data) => {
          // This API always returns a list, found at data.collection.items - Template
          apodContent.innerHTML = "";
          data.collection.items.map((result) => {
            // Render
            displayNasaItem(result, apodContent);
          });
        })
        .catch((error) => {
          apodContent.innerHTML += `<p>Something went wrong - ${error}</p>`;
        });
    }
  });
});
