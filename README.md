# Boids: A Simple Model of Flocking

## Abstract

This project is a small, real-time demonstration of flocking behavior. A group of independently moving agents, called *boids*, can produce coordinated-looking motion by repeatedly adjusting their movement in response to nearby agents. The classic model uses three local steering rules: separation, alignment, and cohesion. This repository is a p5.js implementation with a 640 × 360 canvas and 100 boids. Its current code applies alignment and a cohesion-like steering calculation; separation is not implemented, and the cohesion calculation currently averages neighbor velocities rather than positions. Those implementation details are described below so the model's intended behavior is distinct from what the code presently computes.

## 1. Introduction

Flocks, schools, and swarms can look as if they move under the control of a leader. A useful alternative explanation is that each individual follows a few simple rules using only local information. In a boids model, each agent senses neighbors inside a *perception radius* and adjusts its velocity to balance those neighbors' motion and location.

The rules do not prescribe a global path. Instead, the repeated local updates produce group-level motion. Because every boid is updated independently, the group can turn, spread, and reform as its local neighborhood changes.

## 2. Model

Each boid stores a two-dimensional position, velocity, and acceleration. At each animation frame it combines steering contributions, updates its velocity and position, and then clears its acceleration for the next frame.

Conceptually, steering takes a desired velocity and turns it into a bounded change in velocity:

1. Find nearby boids, excluding the boid itself.
2. Compute a desired direction from the relevant neighbors.
3. Set the desired direction to the boid's preferred speed.
4. Subtract the boid's current velocity to obtain a steering force.
5. Limit that force so the turn happens gradually.

In this project, `maxSpeed` is 4 and `maxForce` is 0.2. Initial velocities have random directions and speeds between 1.5 and 4. The canvas edges wrap: a boid leaving one side reappears on the opposite side.

## 3. Flocking Rules

### 3.1 Separation: avoid crowding

Separation keeps boids from flying too close to their neighbors. For every neighbor within a short distance, imagine an arrow pointing away from that neighbor. Adding those arrows gives a direction away from the nearby crowd; the boid steers in that direction. If neighbors surround it, their contributions can partly cancel.

For example, if two boids are inside the dashed perception circle, each contributes an arrow pointing away from itself. The combined direction is the separation direction. This rule is important for preventing agents from collapsing into the same point.

**Repository status:** separation is part of the flocking model described here, but there is no separation method or separation contribution in the current `boid.js` implementation.

### 3.2 Alignment: match nearby headings

Alignment encourages a boid to travel in the same direction as its neighbors. The boid averages the velocities of nearby boids, then steers toward that average. If the neighbors' arrows point up and to the right while the boid points down, alignment turns it toward the neighbors' shared heading.

The current `align()` method implements this rule using a perception radius of 25 pixels. It averages nearby velocities, sets the average to `maxSpeed`, subtracts the boid's own velocity, and limits the resulting steering force to `maxForce`.

### 3.3 Cohesion: move toward the local group

Cohesion encourages a boid to stay near its neighbors. It finds the neighbors' average position (their local center), then steers toward that point. If the neighbors are all on one side of the boid, this center lies on that side and the boid turns toward it.

The current `cohesion()` method uses a 50-pixel perception radius and applies steering operations shaped like cohesion. However, it currently adds each neighbor's **velocity** when calculating the average, then subtracts the boid's **position**. That mixes two different quantities, so it does not calculate the neighbors' center. To implement the rule described above, the accumulation should use `other.position` before averaging.

## 4. Update Procedure

The sketch creates 100 boids at random canvas positions. On each frame, it clears the background and processes each boid in sequence:

1. Wrap the boid around the canvas if it crossed an edge.
2. Calculate its alignment and cohesion steering contributions from the flock.
3. Add those contributions to its acceleration.
4. Add acceleration to velocity, cap velocity at `maxSpeed`, and move by the updated velocity.
5. Reset acceleration and draw the boid as a white point.

The update runs continuously through p5.js's `draw()` loop. Since the project has no separate force weights, alignment and cohesion contributions are added with equal weight.

## 5. Implementation and Running

The project uses p5.js 0.7.2 from a CDN and has no build step. Open `index.html` in a browser with internet access, or serve the project directory using a local static web server. The animation is implemented in `sketch.js`; boid state and steering calculations are in `boid.js`.

## 6. Current Scope and Limitations

- Separation is not yet implemented, so boids do not actively steer away from crowding.
- Cohesion currently averages neighbor velocities instead of neighbor positions, so it does not steer toward the group's center as intended.
- Each boid's state is updated immediately during the loop. Later boids can therefore observe some already-updated state from earlier boids in the same frame.
- The model uses fixed pixel radii and has no obstacles, speed variation after initialization, or user controls.

These points describe the current code, not requirements of the general boids model. Adding separation and correcting the cohesion average would bring the implementation closer to the three-rule description.

## References

Reynolds, Craig W. “Flocks, Herds, and Schools: A Distributed Behavioral Model.” *Proceedings of the 14th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '87)*, 1987, pp. 25–34. https://doi.org/10.1145/37401.37406.
