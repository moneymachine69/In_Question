import { textmode } from "https://cdn.jsdelivr.net/npm/textmode.js@0.18.2/+esm";

const t = textmode.create({
  width: window.innerWidth,
  height: window.innerHeight,
  fontSize: 16,
  frameRate: 60,
});

// read file here
let realchar = ["test testing wow", "this is a test", "vibes"]; // fallback

fetch("questions.json")
  .then((r) => r.json())
  .then((obj) => {
    const list = Object.values(obj).filter((s) => typeof s === "string" && s.trim());
    if (list.length) {
      realchar = list;
      charnum = 0;
    }
  });


// some random chars to use as bg
//const bgchar = t.createGlyphRamp('*~-#[].$)^&/(:!+=%@?><|{};_]');
const bgchar = t.createGlyphRamp(" .:-=+*#%@^&/");
const radius = 7;

//i want to have the characters fade out instead of it being a direct relationship to the cursor, but i think that means another "time " element in the color assignment

const rowSpacing = 2;   
const gap = " ";     // blank cells between sentences on a line
const mod = (n, m) => ((n % m) + m) % m; // safe modulo for negative numbers
let charnum = 0;

t.mousePressed(() => {
	// add in change in realchar array aka what sentence is being displayed
	charnum = Math.floor(t.random(0, realchar.length));
  console.log("charnum: " + charnum);
});

t.draw(() => {
  t.charColor(255, 255, 255);
  t.background(0);

  //setting the grid on which the char will be drawn
  const x0 = Math.floor(-t.grid.cols / 2);
  const y0 = Math.floor(-t.grid.rows / 2);

  for (let y = y0; y < y0 + t.grid.rows; y++) {
    if (Math.abs(y) % rowSpacing !== 0) continue; // blank rows between lines

    // ea. gets a different sentence
    const row = Math.floor(y / rowSpacing);
    const unit = realchar[charnum] + gap; // adds blank cells 

    for (let x = x0; x < x0 + t.grid.cols; x++) { 
      //+5 offsets so not on cursor itself
      const d = Math.hypot(x - t.mouse.x + 5, (y - t.mouse.y + 5));
      const near = Math.max(0, 1 - d / radius);
      if (near === 0) continue; // outside the circle

      // character for this cell comes from its position in the repeating line
      // might edit this so that it is more random / offset??? 
      const char = unit[mod(x, unit.length)];
      if (char === " ") continue;

      // brightness through circle, fading near the edge
      const b = Math.min(1, near) * 255; // 255 is the brightness, then its scaled by radius -- do we want this more gradual?

      t.char(char);
      t.charColor(b, b, b);
      t.push();
      t.translate(x, y);
      t.point();
      t.pop();
    }
  }

});

let bgtext = t.layers.add({
  opacity: 1,
  blendMode: t.BLEND_SCREEN,
  fontSize: 16,
})

bgtext.draw(() => {

  //setting the grid on which the char will be drawn
  const x0 = Math.floor(-t.grid.cols / 2);
  const y0 = Math.floor(-t.grid.rows / 2);

  // if (!Number.isFinite(t.mouse.x) || !Number.isFinite(t.mouse.y)) {
  //    return;
  //  } // doesn't render if mouse is outside window


  t.background(0);
  t.pixelDensity(.9); // changes "pixel window" position; might need to change with window resize


  for (let y = y0; y < y0 + t.grid.rows; y++) {
    for (let x = x0; x < x0 + t.grid.cols; x++) {
      const value = t.noise(x, y, t.secs * 0.1); // speed of noise change

      // 1 under the mouse, 0 is radius cap
      const pos = Math.hypot(x - t.mouse.x + 5, y - t.mouse.y + 5); // offset
      const near = Math.max(0, 1 - pos / radius);



      t.char(bgchar.at(value));
      t.charColor(40, 40, 40);
      //t.charColor(15 + near  * 250, 15 + near * 250, 15 + near * 250); // changes near the mouse

      
      //t.char(chartest.at(value));
      // t.char(realchar.at(value));
      // t.rect(t.mouse.x, t.mouse.y, 1, 1);
      // t.charColor(near  * 250, near * 250, near * 250); // changes near the mouse
      
      t.push();
      t.translate(x, y);
      t.point();
      t.pop();
    }
  }
});

t.windowResized(() => {
	t.resizeCanvas(window.innerWidth, window.innerHeight);
});