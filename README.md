# BMW landing page

[Open the live demo](https://bmw.apoorvdarshan.com) · [View the source](https://github.com/apoorvdarshan/bmw)

What would BMW’s homepage look like with the pacing of the Mercedes-Benz website? I built this single-page concept in HTML, CSS and vanilla JavaScript to explore that idea. Two looping video backdrops, separated by a brief cut to black, lead into a grid of six BMW stories.

**Sound check:** The videos are muted, but your first click anywhere on the page can start a separate background track.

| Official BMW homepage | My concept |
| --- | --- |
| ![BMW homepage used for comparison](https://github.com/user-attachments/assets/d219f65a-37b0-4f5f-a527-fb90ff8d4cfe) | ![Apoorv Darshan’s BMW landing page concept](https://github.com/user-attachments/assets/e91c02e4-327a-4582-b2e0-d077dd506bde) |

## Try the interactions

- Scroll down to hide the navigation, then scroll back up to bring it into view.
- Hover over a story video to zoom in. Narrow the window to see how the layout adapts.

The navigation links, search, login and article buttons are visual placeholders. The social and author links in the footer open real pages.

## Run locally

With Git and Python 3 installed:

```sh
git clone https://github.com/apoorvdarshan/bmw.git
cd bmw
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and press Ctrl+C in the terminal when finished. There’s no build step. The videos and audio come from [assets](assets/); Google Fonts and Font Awesome load over the network.

To experiment with the header, follow the `scroll` listener in [app.js](app.js). It toggles `scroll-hidden` on the navigation and header links. Adjust the opacity and transform transitions in [style.css](style.css) to change how quickly they disappear. The footer visitor counter skips local previews.

---

A fan project by [Apoorv Darshan](https://github.com/apoorvdarshan), unaffiliated with BMW or Mercedes-Benz. Feedback and forks are welcome.
