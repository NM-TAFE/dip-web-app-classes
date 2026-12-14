export function apodForm() {
  // 1. check all the form fields to see which fields have data
  const date = document.getElementById("date").value;
  const startDate = document.getElementById("start_date").value;
  const endDate = document.getElementById("end_date").value;
  const count = document.getElementById("count").value;
  const includeVideoAudio = document.getElementById("thumbs").checked;

  // data
  let apiUrl = "https://images-api.nasa.gov/search?";

  if (!date && !startDate && !endDate && !count) {
    alert("Please fill in all fields");
    return;
  }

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

  return apiUrl;
}
