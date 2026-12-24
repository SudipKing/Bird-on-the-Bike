# Bird on the Bike

A pelican riding a bicycle along an endless coast road, in 3D, in one HTML file. Sprint until the wings open and it flies, or play five levels with a finish line.

## Run it

Open `index.html` in a browser. It needs an internet connection, because three.js and the Overpass font load from a CDN.

To serve it locally instead:

```
python -m http.server 8765
```

Then go to http://localhost:8765.

## What you can change

- **Bird:** white pelican, brown pelican, flamingo, puffin, mallard, toucan
- **Bike:** town bike, road racer, fat tyre, penny-farthing, chopper. Each one rides differently.
- **Clothes and paint:** hats, glasses, scarves, bike colours
- **Picture:** natural, postcard, comic, painted, noir, neon, pixels
- **Music:** six original tunes, synthesised in the browser
- **World:** time of day, weather, season, detail

## Levels

Press **Levels** (or N). You pedal and steer yourself, against a clock that gains time at each checkpoint. Each finish earns one to three stars and opens the next level. "Open every level" skips the order.

| Level | Length | What it asks for |
|---|---|---|
| 1. Harbour road | 520 m | Steering, hopping, a first ramp |
| 2. Rust wood | 780 m | Logs, mud, plank bridges, rolling boulders |
| 3. Broken canyon | 1,060 m | Gaps to jump, crosswind, tumbleweed |
| 4. Frozen pass | 1,360 m | Ice, snowballs, penguins, thin bridges, at night |
| 5. Fire mountain | 1,780 m | Falling rock, fire vents, sinking and drifting slabs, a 22 m last leap |

Pedalling uses energy, and letting go wins it back. Fish and tricks add some. Hold Pedal in the air to glide. A fall costs 3 seconds. Best times are kept in the browser.

## Controls

| Key | Action |
|---|---|
| Space, W or ↑ | Sprint, and climb when flying |
| A / D or ← / → | Steer |
| S or ↓ | Brake, or dive when flying |
| E | Hop. Hold it and let go to jump higher. In the air: a spin after a jump, a barrel roll in flight, a backflip with brake held |
| Q | Wheelie, while held |
| S and A / D at speed | Slide |
| N | Levels |
| T / R | Slow motion / back to the road (in a level: back before the last obstacle) |
| F / B | Fish / bell |
| V | Change view |
| C / G / L / M | Next bird / bike / picture style / tune |
| P / H | Pause / hide the controls |

Drag to look around and scroll to zoom. Phones get a touch stick as well as the buttons.

**Gamepad:** the left stick steers, and pitches in flight. The right stick looks around. Triggers sprint and brake, A hops, B wheelies, X takes a fish, Y changes view, the shoulder buttons ring the bell and slow time. The D-pad changes bird, bike, picture and tune.

**Controls menu:** steering strength, whether the bike follows the road by itself, and a lively or steady camera.

## Files

- `index.html`: the current version, with all the code in it
- `versions/`: the six earlier versions, `v1` to `v6`
- `HISTORY.md`: the record of the Claude Code session that built it
- `.claude/launch.json`: local preview server settings
