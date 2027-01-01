# Seven quick games, with their rules in Blood

Every rule (movement, collisions, enemies, scoring) is written in Blood 0.0.26 and compiled to WebAssembly modules of 6 to 13 KB. JavaScript draws, plays sound, reads input and runs the menus.

| Game | Rules | Drawing and sound |
|---|---|---|
| Echo | `echo.blood` | `js/echo.js` |
| One Bullet | `bullet.blood` | `js/one-bullet.js` |
| Clot | `clot.blood` | `js/clot.js` |
| Orbit Thief | `orbit.blood` | `js/orbit-thief.js` |
| Stack Kitchen | `kitchen.blood` | `js/stack-kitchen.js` |
| Last Light | `light.blood` | `js/last-light.js` |
| Tilt Heist | `heist.blood` | `js/tilt-heist.js` |

`kit.blood` has the random numbers, events and math that six of them share. Blood has no mutable globals, so the page owns one flat `f32` array per game and lends it to each call. No module imports anything or allocates while running.

## Build

Needs Blood 0.0.26, Clang 16+, `wasm-ld` and Node.

    blood check
    blood test
    node build.mjs

Finished games land in `web/`, each as one HTML file. Pushing this folder to GitHub runs the same build in Actions.

## Credits

Created by Walter Kettenhofen Leon, Empress Kuma Studio (December 2026).
Concept, design, direction and play-testing by Walter. Most of the code was
written with Claude.
