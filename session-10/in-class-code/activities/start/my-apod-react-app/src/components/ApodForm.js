import React from "react";

// Step 4 bring across our HTML for the form
const ApodForm = () => {
  // data
  let apiUrl = "https://images-api.nasa.gov/search?";

  // if (!date && !startDate && !endDate && !count) {
  //   alert("Please fill in all fields");
  //   return;
  // }

  apiUrl += "media_type=" + (includeVideoAudio ? "image,video,audio" : "image");

  if (count) apiUrl += "&page_size=" + count;

  // This API filters by year, so we only use the first 4 characters (YYYY)
  if (startDate || endDate) {
    // A date range takes priority over the single date
    if (startDate) apiUrl += "&year_start=" + startDate.slice(0, 4);
    if (endDate) apiUrl += "&year_end=" + endDate.slice(0, 4);
  } else {
    apiUrl +=
      "&year_start=" + date.slice(0, 4) + "&year_end=" + date.slice(0, 4);
  }

  // return apiUrl;
  return (
    <form class="section">
      <div class="container">
        <h1 class="title">NASA Image and Video Library</h1>

        <div class="field">
          <label class="label">Date (only the year is used)</label>
          <div class="control">
            <input id="date" class="input" type="date" />
          </div>
        </div>

        <div class="field">
          <label class="label">Start Date (YYYY-MM-DD)</label>
          <div class="control">
            <input id="start_date" class="input" type="date" />
          </div>
        </div>

        <div class="field">
          <label class="label">End Date (YYYY-MM-DD)</label>
          <div class="control">
            <input id="end_date" class="input" type="date" />
          </div>
        </div>

        <div class="field">
          <label class="label">Count</label>
          <div class="control">
            <input id="count" class="input" type="number" min="1" />
          </div>
        </div>

        <div class="field">
          <label class="label">Include Video &amp; Audio</label>
          <div class="control">
            <input id="thumbs" class="checkbox" type="checkbox" />
          </div>
        </div>

        <div class="field">
          <div class="control">
            <button id="fetch-apod" class="button is-link">
              Fetch APOD
            </button>
          </div>
        </div>

        <div id="apod-content" class="box">
          <p class="has-text-centered">
            Please enter parameters and click "Fetch APOD".
          </p>
        </div>
      </div>
    </form>
  );
};

export default ApodForm;
