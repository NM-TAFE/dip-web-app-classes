import React, { useState } from "react";

// Step 5 bring across our template
const ApodContent = () => {
  return (
    <></>
    // template
    // const info = item.data[0];
    // let media;
    // if (info.media_type === "image") {
    //   media = `<figure class="image is-4by3"><img src="${item.links[3].href}" alt="${info.description}"></figure>`;
    // } else if (info.media_type === "video") {
    //   // links[3] is the video's thumbnail (rel: "preview")
    //   media = `<div class="image is-16by9"><img src="${item.links[3].href}" alt="${info.title}"></div>`;
    // } else {
    //   // Audio items have no links array, so link to the item's page on the NASA site
    //   media = `<p><a href="https://images.nasa.gov/details/${info.nasa_id}" target="_blank">Listen to this ${info.media_type} on the NASA site</a></p>`;
    // }
    // // description_508 is often missing, and audio descriptions are full transcripts, so show the first 300 characters
    // const description = (info.description || "").slice(0, 300);
    // container.innerHTML += `${media}<h2 class="title is-4 p-2">${info.title}</h2><p class="p-2">${description}…</p>`;
  );
};
export default ApodContent;
