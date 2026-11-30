<div align="center">

# Boids

### A small study of flocking behavior

[**Open the live demo →**](https://sr237.github.io/Boids/)

![Animated preview of the Boids app with the Alignment, Cohesion, and Separation sliders](assets/boids-controls.gif)

*Move the sliders in the live demo to change how the flock behaves.*

</div>

## About

Boids is a small interactive flocking simulation made with [p5.js](https://p5js.org/). Each dot follows nearby boids using three simple rules. Together, these local choices create the motion of a flock.

The simulation has 300 boids on a 600 × 400 canvas. Boids wrap around the canvas edges. Use the sliders below the canvas to change the strength of each rule.

## The controls

Each preview keeps all three sliders visible while showing one control changing. For the live controls, visit the [demo](https://sr237.github.io/Boids/).

| Alignment | Cohesion | Separation |
|:--:|:--:|:--:|
| ![Alignment slider changing in the Boids demo](assets/alignment-slider.gif) | ![Cohesion slider changing in the Boids demo](assets/cohesion-slider.gif) | ![Separation slider changing in the Boids demo](assets/separation-slider.gif) |
| Match nearby directions | Move toward nearby boids | Keep space from close boids |

## The three rules

![Diagram of separation, alignment, and cohesion](assets/flocking-rules.svg)

- **Alignment** turns a boid toward the average direction of nearby boids.
- **Cohesion** turns a boid toward the average position of nearby boids.
- **Separation** turns a boid away from nearby crowding.

The sliders set each rule's strength from 0 to 2. A higher value gives that rule more influence over each boid's movement.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser, or start a local web server in the project folder.

The project has no build step. It loads p5.js from a CDN, so the browser needs an internet connection.

## How it works

`sketch.js` creates the canvas, sliders, and flock. `boid.js` calculates each boid's steering and movement. `style.css` styles the page and controls.

The flock uses local steering: each boid checks neighbors within a limited radius, combines the three steering forces, and gradually changes direction. The canvas edges wrap so boids reappear on the opposite side.

## Reference

Reynolds, Craig W. “Flocks, Herds, and Schools: A Distributed Behavioral Model.” *Proceedings of the 14th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '87)*, 1987, pp. 25–34. [doi:10.1145/37401.37406](https://doi.org/10.1145/37401.37406).
