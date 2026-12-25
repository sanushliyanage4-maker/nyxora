# Nyxora

A solar system you can travel through, in your web browser.

**Open it here: https://sanushliyanage4-maker.github.io/nyxora/**

![The opening of Nyxora: the Sun rising behind Earth](docs/screenshots/01-opening.png)

## What it is for

Flat pictures teach the solar system wrongly. They cannot show true sizes and distances on one page, they do not move, and they keep a planet's surface and its inside apart. Nyxora replaces the picture with a 3D model that follows real orbit data.

It was made for The Unknown Code, the coding competition of NYXORA'27.

## What is original

Nyxora is my own individual project. The idea, the direction and the design decisions are mine:

- **The idea:** a solar system you travel through by scrolling, instead of reading about it.
- **The look:** I chose the style from film and space posters, and picked the picture that opens each planet page.
- **Planets as posters:** I asked for each world to be told like a poster that comes alive as you scroll.
- **What stayed and what went:** I reviewed every version. I had the flickering fixed, the sideways text turned upright and the explanations rewritten, and I removed the quiz and the jumping game to keep the focus on exploring.
- **The name and the opening:** I named it Nyxora and asked for a stronger opening, which became the sunrise.

I directed the project and used an AI assistant to build it. [Use of AI](#use-of-ai) says exactly what the AI made.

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
| `index.html` | The page and its controls |
| `style.css` | The look, the phone layout and the text animation |
| `script.js` | Facts, graphics programs, orbit maths, 3D scene, camera and controls |
| `assets/` | Planet pictures |
| `tests/` | Automatic checks |

## Tests

The tests need [Node.js](https://nodejs.org) 22 or newer.

```
node tests/orbits.test.js    # orbit maths against real sky events
node tests/facts.test.js     # numbers against NASA's fact sheet
node tests/app-check.js      # opens the app in Edge or Chrome and uses it
```

All 34 checks passed on 25 December 2026. The results are in [`docs`](docs).

## Use of AI

This project was made with Claude, an AI assistant by Anthropic.

- **3D models and animation:** the planets, rings, surfaces, lighting, camera movement and scroll animation were made by Claude.
- **Code, facts, text and tests:** also written with Claude.
- **My part:** see [What is original](#what-is-original).

## Credits

- Planet facts: [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
- Orbit data: [JPL, Approximate Positions of the Planets](https://ssd.jpl.nasa.gov/planets/approx_pos.html)
- Coastlines: [Natural Earth](https://www.naturalearthdata.com), through [plotly.js](https://plotly.com/javascript/)
- Fonts: Jost and Zen Kaku Gothic New, from [Google Fonts](https://fonts.google.com)
- Mercury picture: NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington
- Venus, Earth, Mars, Jupiter, Saturn and Uranus pictures: not made for this project. Their sources are still to be added, and they belong to their owners.
