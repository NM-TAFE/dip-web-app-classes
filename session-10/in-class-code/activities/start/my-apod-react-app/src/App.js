import React from "react";
// Step 1 import our modules
import ApodForm from "./components/ApodForm";
import ApodContent from "./components/ApodContent";
import "./App.css";

// Step 2 Create the App constant and create our fetch api call
const App = () => {
  const fetchApodData = async () => {
    let apiUrl = "";

    if (apiUrl) {
      fetch(apiUrl, {
        method: "GET",
      })
        // Challenge 3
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
          // This API always returns a list, found at data.collection.items
          apodContent.innerHTML = "";
          data.collection.items.map((result) => {
            displayNasaItem(result, apodContent);
          });
        })
        .catch((error) => {
          apodContent.innerHTML += `<p>Something went wrong - ${error}</p>`;
        });
    }
  };

  // Step 3 Render our html with our two components
  return (
    <div className="App">
      <section className="section">
        <div className="container">
          <ApodForm />
          <ApodContent />
        </div>
      </section>
    </div>
  );
};

export default App;
