# خريطة مكة المكرمة · Makkah Interactive Map

An interactive, Arabic-first (RTL) web map of Makkah Al-Mukarramah. You can explore key landmarks and services by category, draw your own places on the map with a name and description, and export what you drew as GeoJSON.

Built with **React 19**, **Vite**, **Leaflet**, and **Tailwind CSS v4**.

---

## Features

- **Category layers.** Toggle markers on and off from the sidebar for:
  - 🕌 Mosques (مساجد): Al-Kaaba, Masjid Nimrah, Masjid Al-Khaif, Al-Mash'ar Al-Haram, and more
  - 🏥 Hospitals (مستشفيات)
  - ⛺ Holy sites (المشاعر): Mina, Arafat, Muzdalifah
  - 🚒 Civil Defense (الدفاع المدني)
  - 🛍️ Shopping malls (مراكز تجارية)
  - 🚓 Police stations (الشرطة)
- **Rich popups.** Markers show the place name and, where one exists, a photo. Clicking a marker flies the map to it, and clicking it again flies back to the city view.
- **Auto-fit.** Turning on a layer zooms the map so all of that layer's places fit on screen.
- **Locate me.** Shows your current position with `leaflet.locatecontrol`. Turning it off returns the map to Makkah.
- **Coordinates on click.** Click anywhere on the map to see the latitude and longitude of that point.
- **Draw your own map.** Switch to draw mode to add markers, polylines, and polygons. Each new shape asks for a name and description.
- **Saved locally.** Your drawings are kept in the browser's `localStorage`, so they are still there after a reload. Deleting a shape removes it from storage too.
- **Export to GeoJSON.** Download everything you drew as `map.geojson`.
- **Welcome screen.** An animated typing intro on first load.
- **Arabic typography.** Uses the bundled IBM Plex Sans Arabic fonts.

## Tech stack

| Area      | Library                                                                         |
| --------- | ------------------------------------------------------------------------------- |
| UI        | React 19                                                                        |
| Build     | Vite 8                                                                          |
| Styling   | Tailwind CSS 4 (`@tailwindcss/vite`)                                            |
| Map       | Leaflet, Leaflet.draw, Leaflet.Locate, with OpenStreetMap tiles                 |
| Icons     | lucide-react, plus custom PNG map pins in `public/`                             |
| Linting   | ESLint 10 with the react-hooks and react-refresh plugins                        |

## Getting started

Requirements: Node.js 20 or newer, and npm.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

### Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
maps-project/
├── public/                 # Marker pins and place photos
├── src/
│   ├── App.jsx             # Map setup, drawing, localStorage, GeoJSON export
│   ├── main.jsx            # React entry point
│   ├── index.css           # Tailwind and font setup
│   ├── Fonts/              # IBM Plex Sans / Sans Arabic
│   └── components/
│       ├── data.jsx        # Places for each category and the LAYERS config
│       ├── icons.jsx       # Leaflet marker icons
│       ├── button.jsx      # Toggle button for one category layer
│       ├── sideBar.jsx     # Sidebar: categories, draw, export
│       ├── header.jsx      # Sidebar title
│       ├── modeButton.jsx  # View / draw mode switch
│       ├── popup.jsx       # Name/description form for new shapes
│       ├── welcomeModal.jsx
│       └── Typing.jsx      # Typewriter text effect
└── index.html
```

## Adding places or categories

All places live in [`src/components/data.jsx`](src/components/data.jsx). Each place looks like this:

```js
{ name: 'مسجد نمرة', coords: [21.3535, 39.9545], pic: '/nemra.png' }
```

- `coords` is `[latitude, longitude]`.
- `pic` is optional. Put the image in `public/`.

To add a new category, define a marker icon in [`icons.jsx`](src/components/icons.jsx) and add an entry to the `LAYERS` array:

```js
{ id: 'schools', label: 'مدارس', places: Schools, icon: schoolIcon, ButtonIcon: School }
```

## Credits

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.

صُنع بحب من قلب مكة 💚
