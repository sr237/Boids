# Boids: A Simple Model of Flocking

## Abstract

This project shows how a group of small moving agents can look like a flock. Each agent, called a **boid**, changes its movement by looking at nearby boids. The sketch runs in a browser using p5.js.

The classic model has three rules: **separation**, **alignment**, and **cohesion**. This version currently uses alignment and a cohesion-like calculation. Separation is not included, and the cohesion calculation has a known issue described below.

![Animated view of the boids sketch](assets/boids-animation.gif)

*Figure 1. A short animation of the flocking sketch. The dots wrap around the canvas edges.*

## 1. Introduction

A flock can move as a group without a leader. In the boids model, each agent responds to only the nearby group. Repeating these small changes can create coordinated motion.

## 2. How the Model Works

Each boid has a position, a direction, and a speed. On every frame, it checks nearby boids, adjusts its movement, and moves across the canvas. When it reaches an edge, it appears on the opposite side.

The three common rules are shown below. They describe the model; this sketch does not yet implement all three correctly.

![Diagram showing separation, alignment, and cohesion](assets/flocking-rules.svg)

*Figure 2. The three usual flocking rules: keep space, follow nearby headings, and move toward nearby boids.*

### Separation: keep some space

Move away from very close neighbors. This helps prevent boids from piling up. **This rule is not in the current code.**

### Alignment: follow nearby headings

Turn toward the average direction of nearby boids. The sketch implements this rule with a 25-pixel neighborhood.

### Cohesion: stay with the group

Turn toward the average position of nearby boids. The sketch uses a 50-pixel neighborhood, but currently averages neighbor **velocities** instead of their positions. As a result, it does not correctly find the group's center.

## 3. Update Steps

The sketch starts with 100 boids at random positions. Each frame, it wraps each boid at the canvas edge, calculates alignment and cohesion steering, updates its movement, and draws it as a white dot. The canvas is 640 × 360 pixels.

The boids are updated one at a time. This means a boid later in the loop may see movement already updated for an earlier boid in the same frame.

## 4. Running the Sketch

Open `index.html` in a browser with an internet connection, or serve this folder with a local web server. The project loads p5.js 0.7.2 from a CDN and needs no build step.

## 5. Limits of This Version

- There is no separation rule.
- Cohesion uses neighbor velocities where it should use neighbor positions.
- Boids are updated in sequence, rather than all using a shared snapshot of the frame.
- There are no obstacles or user controls.

## Reference

Reynolds, Craig W. “Flocks, Herds, and Schools: A Distributed Behavioral Model.” *Proceedings of the 14th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '87)*, 1987, pp. 25–34. [https://doi.org/10.1145/37401.37406](https://doi.org/10.1145/37401.37406).
