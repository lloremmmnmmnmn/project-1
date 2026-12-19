# Grey Road component — design

**Intent:** A clean, scalable, grey-toned road scene (inspired by a low-poly city street reference) as a standalone React component, previewable on its own page.

**Goals:** SVG `Road` component, perspective view narrowing to a horizon vanishing point; 2-3 greys of asphalt; lighter grey kerbs/sidewalks; double yellow centre line; white dashed lane lines shrinking with distance; zebra crossing near camera; flat shading; scales to any width; preview at `/road`.

**Non-goals:** cars, trees, houses, photo textures, 3D/WebGL, changes to the football landing page.

**Anti-goals:** a whole-scene black-and-white conversion. Only the road/sidewalk is grey; yellow and white markings stay crisp.

**Approaches considered:** (1) SVG with computed perspective [chosen: scalable, crisp, no deps]; (2) CSS 3D transforms [fiddly markings]; (3) three.js [heavy, out of scope].

**Decisions (my calls):** no router dependency; `/road` is detected via `window.location.pathname` in `main.jsx`; markings generated from a perspective helper.
