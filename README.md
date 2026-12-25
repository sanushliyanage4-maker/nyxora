# Nyxora

A solar system you can travel through, in your web browser.

**Open it here: https://sanushliyanage4-maker.github.io/nyxora/**

![The opening of Nyxora: the Sun rising behind Earth](docs/screenshots/01-opening.png)

## What it is for

Flat pictures teach the solar system wrongly. They cannot show true sizes and distances on one page, they do not move, and they keep a planet's surface and its inside apart. Nyxora replaces the picture with a 3D model that follows real orbit data.

It was made for The Unknown Code, the coding competition of NYXORA'27.

## Main functionality

- **Orbits:** real planet positions for any date from 1800 to 2050. Play time, pause it, or drag the time ruler.
- **True distances:** one switch shows how far apart the planets really are.
- **Follow sunlight:** watch light leave the Sun and see when it reaches each planet.
- **Eleven worlds:** the Sun, eight planets, the Moon and Pluto. Scroll through their numbers, famous places, inner layers and missions.
- **Sizes:** compare any two worlds at the same scale.

## Installation requirements

- A recent version of Edge, Chrome, Firefox or Safari with 3D graphics (WebGL 2) turned on. It has been tested in Edge.
- An internet connection. The 3D library, the fonts and Earth's coastlines are loaded from the web.

Nothing needs to be installed.

## How to run it

1. Download this project (green **Code** button, then **Download ZIP**) and unzip it.
2. Open `index.html` in your browser.

## Technologies used

JavaScript, GLSL, HTML, CSS and [three.js](https://threejs.org) release 128.

| File | Contents |
|---|---|
| `index.html`, `style.css` | The page and its look |
| `data.js` | Facts, orbit numbers, places, layers and missions |
| `world.js` | Orbit maths, the 3D scene, and painting the surfaces |
| `shaders.js` | Programs for the graphics chip |
| `camera.js` | Camera movement, labels and the drawing loop |
| `story.js` | The scrolling page of each world |
| `views.js` | Opening, orbits, time controls, sizes and menu |

## Tests

The tests need [Node.js](https://nodejs.org) 22 or newer.

```
node tests/orbits.test.js    # orbit maths against real sky events
node tests/facts.test.js     # numbers against NASA's fact sheet
node tests/app-check.js      # opens the app in Edge or Chrome and uses it
```

All 31 checks passed on 25 December 2026. The results are in [`docs`](docs).

## Use of AI

This project was made with Claude, an AI assistant by Anthropic.

- **3D models and animation:** the planets, rings, surfaces, lighting, camera movement and scroll animation were made by Claude.
- **Code, facts, text and tests:** also written with Claude.
- **Participant:** chose the topic, supplied the style and planet pictures, reviewed each version, and decided what to change, keep and remove.

## Credits

- Planet facts: [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
- Orbit data: [JPL, Approximate Positions of the Planets](https://ssd.jpl.nasa.gov/planets/approx_pos.html)
- Coastlines: [Natural Earth](https://www.naturalearthdata.com), through [plotly.js](https://plotly.com/javascript/)
- Fonts: Jost and Zen Kaku Gothic New, from [Google Fonts](https://fonts.google.com)
- Mercury picture: NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington
- Venus, Earth, Mars, Jupiter, Saturn and Uranus pictures: not made for this project. Their sources are still to be added, and they belong to their owners.
