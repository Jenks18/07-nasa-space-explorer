# NASA Space Explorer — Project 7 Submission Answers

## 1. Website URL

<!-- IMPORTANT: paste your GitHub Pages link here (NOT the repo or Codespace link). -->
<!-- It should look like: https://YOUR-USERNAME.github.io/07-nasa-space-explorer/ -->

https://jenks18.github.io/07-nasa-space-explorer/

## 1B. LevelUps Completed

Yes — all three LevelUps were completed (25 pts):

- **Handle APOD Video Entries (10 pts):** The gallery checks each entry's `media_type`.
  Images are shown as pictures; video entries display a video card with a clear,
  clickable "Watch Video" link that opens the video in a new tab. The modal also
  shows a watch link for video entries.
- **Random Space Fact (10 pts):** A "Did You Know?" banner appears above the gallery.
  The facts are stored in a `spaceFacts` array, and one is chosen at random with
  `Math.random()` every time the page loads/refreshes.
- **Hover Zoom Effect (5 pts):** Gallery images smoothly scale up on hover using a
  CSS `transform: scale(1.08)` with a `transition`, giving a sleek interactive touch.

## 2. Reflection: Working with a Real API

Using NASA's APOD API was exciting because the data was real and constantly changing —
every date returns a genuine astronomy photo with a title, date, and detailed
explanation written by scientists. The biggest thing I learned was how to build a
request URL with query parameters (the API key plus `start_date` and `end_date`) and
how to use `fetch` with `async/await` to get the JSON back.

The main challenges were:
- **Reading the response shape.** For a date range the API returns an *array* of
  objects, so I had to loop through it rather than treat it as a single object.
- **Handling non-image entries.** Not every day is a photo — some are YouTube videos.
  My code broke the first time it hit a video because there was no image URL, so I
  added a `media_type` check to handle images and videos differently.
- **Timing and loading state.** The images take a moment to arrive, so I added a
  "🔄 Loading space photos…" message that shows before the fetch and gets replaced
  once the gallery is ready.
- **Error handling.** I wrapped the fetch in a `try/catch` so a failed request shows
  a friendly message instead of a blank page.

## 3. Interview Plan: "How do you approach debugging?"

My approach is calm and systematic — I treat a bug as a clue, not a failure.

1. **Reproduce it.** First I make the problem happen reliably so I know exactly what
   triggers it.
2. **Read the error and check the console.** In this project my gallery was blank at
   first. Opening DevTools showed a console error where my code tried to read an
   image URL that didn't exist.
3. **Isolate the cause.** I added `console.log` statements to see what the API
   actually returned. That's when I discovered some entries were videos
   (`media_type: "video"`) with no image URL — that was the real cause.
4. **Fix and verify.** I added a check for `media_type` so images and videos are
   handled separately, then re-tested across several date ranges (including ones with
   videos) to confirm it was fixed.
5. **Prevent it from happening again.** I added a `try/catch` and a loading/error
   message so future failures are handled gracefully.

The key idea I'd share in an interview: I don't guess randomly — I gather evidence
(console logs, network responses), form a hypothesis, test it, and confirm the fix.

## 4. LinkedIn Post Draft

🚀 This week I built a **NASA Space Explorer** web app that connects to NASA's real
Astronomy Picture of the Day (APOD) API!

Users pick a date range and the app fetches real space photos — galaxies, planets,
and more — each with its title, date, and NASA's own explanation. Clicking any image
opens a modal with a larger view and the full story behind it.

A few things that surprised me:
✨ Working with a *real* API meant handling real-world messiness — some days return
YouTube videos instead of images, so I had to detect and handle both.
✨ Small touches make a big difference: a loading message, a random "Did You Know?"
space fact, and a smooth hover-zoom on the gallery images.
✨ AI was a great pair-programmer for explaining `fetch`, `async/await`, and debugging
when my data wasn't showing up.

Built with HTML, CSS, and vanilla JavaScript. On to the next one! 🌌

#JavaScript #WebDevelopment #NASA #API #CodingJourney #BuildInPublic
