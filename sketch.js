// Flocking
// Daniel Shiffman
// https://thecodingtrain.com/CodingChallenges/124-flocking-boids.html
// https://youtu.be/mhjuuHl6qHM

const flock = [];

let alignSlider, cohesionSlider, separationSlider;

function setup() {
  const app = createDiv();
  app.addClass('app');

  const heading = createDiv();
  heading.addClass('heading');
  heading.parent(app);
  createElement('h1', 'Boids').parent(heading);
  createP('A small study of flocking behavior').parent(heading);

  const canvas = createCanvas(600, 400);
  canvas.parent(app);
  canvas.addClass('flock-canvas');

  const controls = createDiv();
  controls.addClass('controls');
  controls.parent(app);
  alignSlider = makeSlider(controls, 'ALIGNMENT', 1.5);
  cohesionSlider = makeSlider(controls, 'COHESION', 1);
  separationSlider = makeSlider(controls, 'SEPARATION', 2);

  for (let i = 0; i < 300; i++) {
    flock.push(new Boid());
  }
}

function makeSlider(parent, name, initialValue) {
  const control = createDiv();
  control.addClass('control');
  control.parent(parent);

  const slider = createSlider(0, 2, initialValue, 0.1);
  slider.parent(control);
  slider.attribute('aria-label', name.toLowerCase());

  const label = createDiv(name);
  label.addClass('control-label');
  label.parent(control);
  return slider;
}

function draw() {
  background(13, 19, 29);
  for (let boid of flock) {
    boid.edges();
    boid.flock(flock);
    boid.update();
    boid.show();
  }

}
