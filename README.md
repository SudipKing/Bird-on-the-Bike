# Bird on the Bike

A pelican riding a bicycle along an endless coast road, in 3D, in one HTML file. Sprint until the wings open and it flies.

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

## Controls

| Key | Action |
|---|---|
| Space, W or ↑ | Sprint, and climb when flying |
| A / D or ← / → | Steer |
| S or ↓ | Brake, or dive when flying |
| E | Hop. Hold it and let go to jump higher. In the air: a spin after a jump, a barrel roll in flight, a backflip with brake held |
| Q | Wheelie, while held |
| S and A / D at speed | Slide |
| T / R | Slow motion / back to the road |
| F / B | Fish / bell |
| V | Change view |
| C / G / L / M | Next bird / bike / picture style / tune |
| P / H | Pause / hide the controls |

Drag to look around and scroll to zoom. Phones get a touch stick as well as the buttons.

**Gamepad:** the left stick steers, and pitches in flight. The right stick looks around. Triggers sprint and brake, A hops, B wheelies, X takes a fish, Y changes view, the shoulder buttons ring the bell and slow time. The D-pad changes bird, bike, picture and tune.

**Controls menu:** steering strength, whether the bike follows the road by itself, and a lively or steady camera.

## Files

- `index.html`: the current version, with all the code in it
- `versions/`: the five earlier versions, `v1` to `v5`
- `HISTORY.md`: the record of the Claude Code session that built it
- `.claude/launch.json`: local preview server settings
