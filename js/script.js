// Find our date picker inputs on the page
const startInput = document.getElementById('startDate');
const endInput = document.getElementById('endDate');

// Call the setupDateInputs function from dateRange.js
// This sets up the date pickers to:
// - Default to a range of 9 days (from 9 days ago to today)
// - Restrict dates to NASA's image archive (starting from 1995)
setupDateInputs(startInput, endInput);

// Your NASA API key. DEMO_KEY works too, but a personal key has higher limits.
const API_KEY = 'zBJCyROiWryN9TOmRgJf5JAmbfiQywH7knFtGyJT';

// Grab the other elements we need from the page
const getImagesButton = document.querySelector('.filters button');
const gallery = document.getElementById('gallery');

// LEVELUP 2: A list of fun space facts. We pick one at random on page load.
const spaceFacts = [
  'A day on Venus is longer than a year on Venus.',
  'Neutron stars are so dense that a teaspoon of one would weigh about a billion tons.',
  'There are more stars in the universe than grains of sand on all of Earth\'s beaches.',
  'The footprints left by astronauts on the Moon will likely stay there for millions of years.',
  'Space is completely silent because there is no air to carry sound waves.',
  'The Sun makes up about 99.8% of the total mass of our solar system.',
  'A single lightning bolt on Earth is five times hotter than the surface of the Sun.',
  'Jupiter\'s Great Red Spot is a storm that has been raging for over 300 years.',
  'If you could fly a plane to Pluto, the trip would take more than 800 years.',
  'One million Earths could fit inside the Sun.',
  'Saturn is so light it would float in water if you had a bathtub big enough.',
  'The largest known star, UY Scuti, is about 1,700 times wider than our Sun.',
];

// LEVELUP 2: Show a random "Did You Know?" fact when the app loads
function showRandomFact() {
  // Pick a random index from the array
  const randomIndex = Math.floor(Math.random() * spaceFacts.length);
  const fact = spaceFacts[randomIndex];

  // Put the fact into the fact banner using a template literal
  const factText = document.getElementById('factText');
  factText.textContent = fact;
}

// Run the fact function right away so users see a fact on load
showRandomFact();

// Show a friendly loading message while we wait for NASA's data
function showLoading() {
  gallery.innerHTML = `
    <div class="placeholder">
      <div class="placeholder-icon">🔄</div>
      <p>Loading space photos…</p>
    </div>
  `;
}

// Show a simple error message if something goes wrong
function showError() {
  gallery.innerHTML = `
    <div class="placeholder">
      <div class="placeholder-icon">⚠️</div>
      <p>Something went wrong loading images. Please try again.</p>
    </div>
  `;
}

// This function runs when the user clicks the "Get Space Images" button
async function fetchSpaceImages() {
  // Read the selected start and end dates from the inputs
  const startDate = startInput.value;
  const endDate = endInput.value;

  // Build the API URL with the date range using a template literal
  const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&start_date=${startDate}&end_date=${endDate}`;

  // Show the loading message before we start fetching
  showLoading();

  // Use try/catch so we can handle any errors nicely
  try {
    // Ask NASA's API for the images and wait for the response
    const response = await fetch(url);
    const data = await response.json();

    // Show the gallery with the data we received
    displayGallery(data);
  } catch (error) {
    // If the request fails, log it and show an error message
    console.log('Error fetching images:', error);
    showError();
  }
}

// This function builds the gallery from the API data
function displayGallery(items) {
  // Clear out any old content (loading message or placeholder)
  gallery.innerHTML = '';

  // Loop through each item NASA sent back
  items.forEach((item) => {
    // Create a container for this gallery item
    const card = document.createElement('div');
    card.className = 'gallery-item';

    // LEVELUP 1: Check if this entry is an image or a video
    if (item.media_type === 'image') {
      // For images, show the picture, title, and date
      card.innerHTML = `
        <img src="${item.url}" alt="${item.title}" />
        <p><strong>${item.title}</strong></p>
        <p>${item.date}</p>
      `;
    } else if (item.media_type === 'video') {
      // For videos, show a clickable link so users can watch it
      card.innerHTML = `
        <div class="video-box">
          <div class="video-icon">▶️</div>
          <p><strong>${item.title}</strong></p>
          <p>${item.date}</p>
          <a href="${item.url}" target="_blank" class="video-link">Watch Video</a>
        </div>
      `;
    }

    // When the user clicks this card, open the modal with its details
    card.addEventListener('click', () => openModal(item));

    // Add the finished card to the gallery
    gallery.appendChild(card);
  });
}

// Grab the modal elements from the page
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// This function opens the modal and fills it with the clicked item's details
function openModal(item) {
  // Decide what media to show inside the modal (image or video link)
  let mediaHtml = '';
  if (item.media_type === 'image') {
    // Show the high-definition image if available, otherwise the normal one
    const bigImage = item.hdurl ? item.hdurl : item.url;
    mediaHtml = `<img src="${bigImage}" alt="${item.title}" />`;
  } else if (item.media_type === 'video') {
    // Show a clickable link for videos
    mediaHtml = `<a href="${item.url}" target="_blank" class="video-link">▶️ Watch Video</a>`;
  }

  // Fill the modal with the media, title, date, and explanation
  modalBody.innerHTML = `
    ${mediaHtml}
    <h2>${item.title}</h2>
    <p class="modal-date">${item.date}</p>
    <p class="modal-explanation">${item.explanation}</p>
  `;

  // Make the modal visible
  modal.classList.add('open');
}

// This function closes the modal
function closeModal() {
  modal.classList.remove('open');
}

// Close the modal when the user clicks the X button
modalClose.addEventListener('click', closeModal);

// Close the modal when the user clicks the dark background outside it
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

// Run our fetch function when the button is clicked
getImagesButton.addEventListener('click', fetchSpaceImages);
