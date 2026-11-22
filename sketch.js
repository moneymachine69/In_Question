import { textmode } from "https://cdn.jsdelivr.net/npm/textmode.js@0.18.2/+esm";

const t = textmode.create({
  width: window.innerWidth,
  height: window.innerHeight,
  fontSize: 20,
  frameRate: 60,
});

// some random chars to use as bg
//const bgchar = t.createGlyphRamp('*~-#[].$)^&/(:!+=%@?><|{};_]');
const bgchar = t.createGlyphRamp(" .:-=+*#%@^&/");
const chartest = t.createGlyphRamp(" ░▒▓█");
const radius = 7;

const realchar = "test testing wow";
// i am thinking i have two seperate "shapes" drawn, the random can be bg and a soft grey, the realchar can be what changes in the radius to mouse?

t.draw(() => {

  // if (!Number.isFinite(t.mouse.x) || !Number.isFinite(t.mouse.y)) {
  //    return;
  //  } // doesn't render if mouse is outside window


  t.background(0);
  t.pixelDensity(.9); // changes "pixel window" position; might need to change with window resize

  t.noiseSeed("haunt"); //just for fun lol
  //t.noiseDetail(5, 0.55);

    for (let y = -20; y < 20; y++) {
    for (let x = -35; x < 35; x++) {
      const value = t.noise(x, y, t.secs * 0.1); // speed of noise change

      // 1 under the mouse, 0 is radius cap
      const pos = Math.hypot(x - t.mouse.x + 5, y - t.mouse.y + 5); // offset
      const near = Math.max(0, 1 - pos / radius);



      t.char(bgchar.at(value));
      t.charColor(15 + near  * 250, 15 + near * 250, 15 + near * 250); // changes near the mouse

      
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