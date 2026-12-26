# Bird on the Bike

A pelican riding a bicycle along an endless coast road, in 3D in the browser. Sprint until the wings open and it flies, or play five levels with a finish line.

## The files

`index.html` holds only the page and a short main script, which starts the parts in `game/` in this order. They are plain scripts that share their names, so there is no build step.

| File | What it does |
|---|---|
| `core.js` | Renderer, maths helpers and mesh building |
| `sky-sea.js` | Sky, sun, sea and the shape of the road |
| `water.js` | Ripple simulation, mirrors and reflections |
| `weather.js` | Time of day, weather, seasons, rain and snow |
| `clouds.js` | 3D noise and clouds with real depth |
| `coast.js` | Ground, road, leaves, grass and trees |
| `mountains.js` | The mountain range: nested grids, ground cover, forest and blue distance |
| `sdf.js` | Cliffs, sea stacks and islands shaped by distance fields |
| `paint.js` | Glossy flake paint |
| `sights.js` | Windmills, balloons, islands, boats and small life |
| `lands.js` | Ground, sky and scenery of each level |
| `foliage.js` | Trees, long grass and hanging ivy |
| `village.js` | Lamps, flags, signs, harbours, island cottages and people |
| `materials.js` | Plaster, tiles, wood and stone, the detailed house and the lighthouse masonry |
| `scans.js` | Loads the photoscanned rocks, plants and ground |
| `bicycle.js` | The town bike |
| `bikes.js` | The other bikes |
| `pelican.js` | The pelican |
| `birds.js` | The other birds |
| `clothes.js` | Hats, glasses, scarves and the thrown fish |
| `controls.js` | State, keyboard, touch, gamepad and menus |
| `music.js` | Music, sounds and the camera drag |
| `picture.js` | Picture effects and styles |
| `posing.js` | How the bird sits, pedals and flaps |
| `particles.js` | Spray, splashes, dust, feathers and fish |
| `smoke.js` | Smoke and dust in 3D that catches the light |
| `rain.js` | Rain simulated on the graphics chip, squalls and rain sheets |
| `lightning.js` | Branching lightning, flashes and thunder |
| `sunbeams.js` | Sunlight you can see in the air |
| `solid.js` | What is solid, crashes, sheep, flock and tricks |
| `levels.js` | The five courses and their obstacles |
| `blur.js` | Motion blur for each thing by its own speed |
| `ride.js` | One step of the ride: steering, speed, flight, water |
| `frame.js` | Camera, drawing one picture and the main loop |
| `menu.js` | Level menu, results and the window.ride handle |
| `detail.js` | Fine surface detail on birds and bikes |
| `start.js` | Loading bar and start |
| `style.css` | How the buttons and panels look |

## Run it

Open `index.html` in a browser. It needs an internet connection, because three.js and the Overpass font load from a CDN. Keep the `game/`, `peaks/` and `scans/` folders next to it: `game/` is the code, `peaks/` the mountain heights, and without `scans/` the ride still works, with simpler drawn scenery.

To serve it locally instead:

```
python -m http.server 8765
```

Then go to http://localhost:8765.

## What you can change

- **Bird:** white pelican, brown pelican, flamingo, puffin, mallard, toucan
- **Bike:** town bike, road racer, fat tyre, penny-farthing, chopper. Each one rides differently and has its own top speed: 50, 75, 45, 38 and 65 mph.
- **Clothes and paint:** hats, glasses, scarves, bike colours
- **Picture:** natural, postcard, comic, painted, noir, neon, pixels
- **Music:** six original tunes, synthesised in the browser
- **World:** time of day, weather, season, detail

## Levels

Press **Levels** (or N). You pedal and steer yourself, against a clock that gains time at each checkpoint. Each finish earns one to three stars and opens the next level. "Open every level" skips the order.

| Level | Length | What it asks for |
|---|---|---|
| 1. Harbour road | 570 yards | Steering, hopping, a first ramp |
| 2. Rust wood | 850 yards | Logs, mud, plank bridges, rolling boulders |
| 3. Broken canyon | 1,160 yards | Gaps to jump, crosswind, tumbleweed |
| 4. Frozen pass | 1,490 yards | Ice, snowballs, penguins, thin bridges, at night |
| 5. Fire mountain | 1,950 yards | Falling rock, fire vents, sinking and drifting slabs, a 24-yard last leap |

Pedalling uses energy, and letting go wins it back. Fish and tricks add some. Hold Pedal in the air to glide. A fall costs 3 seconds. Best times are kept in the browser.

## Controls

| Key | Action |
|---|---|
| Space, W or ↑ | Sprint, and climb when flying |
| A / D or ← / → | Steer |
| S or ↓ | Brake, or dive when flying |
| E | Hop. Hold it and let go to jump higher. In the air: a spin after a jump, a barrel roll in flight, a backflip with brake held |
| Q | Wheelie, while held |
| S and A / D at speed | Drift. Hold the turn to keep it going |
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

- `index.html` and `game/`: the current version
- `scans/`: the photoscanned rocks, plants and ground, one file each, loaded when a land needs them
- `peaks/`: the heights of the mountain range, made by `tools/erode.mjs`
- `tools/`: the erosion program. `node tools/erode.mjs` makes the range again in about a minute
- `versions/`: every earlier version, each in its own folder, listed under [Versions](#versions)
- `HISTORY.md`: the record of the Claude Code session that built it
- `.claude/launch.json`: local preview server settings

## Versions

One version for each step. v1 to v4 came before the numbered steps, and v12 is the split into files, which sat between steps 7 and 8. Each version is also a git tag.

| Version | Step | What it added |
|---|---|---|
| [v1](https://sudipking.github.io/Bird-on-the-Bike/versions/v1/) |  | The first ride |
| [v2](https://sudipking.github.io/Bird-on-the-Bike/versions/v2/) |  | After a critical review |
| [v3](https://sudipking.github.io/Bird-on-the-Bike/versions/v3/) |  | Fluid water, weather, seasons, more control |
| [v4](https://sudipking.github.io/Bird-on-the-Bike/versions/v4/) |  | Solid world, birds, bikes, tricks and five levels |
| [v5](https://sudipking.github.io/Bird-on-the-Bike/versions/v5/) | 1 | Photoscanned rocks, plants and ground |
| [v6](https://sudipking.github.io/Bird-on-the-Bike/versions/v6/) | 2 | Clearcoat flake paint |
| [v7](https://sudipking.github.io/Bird-on-the-Bike/versions/v7/) | 3 | Loading without freezing |
| [v8](https://sudipking.github.io/Bird-on-the-Bike/versions/v8/) | 4 | Reflections |
| [v9](https://sudipking.github.io/Bird-on-the-Bike/versions/v9/) | 5 | Road relief (parallax occlusion) |
| [v10](https://sudipking.github.io/Bird-on-the-Bike/versions/v10/) | 6 | Light through leaves |
| [v11](https://sudipking.github.io/Bird-on-the-Bike/versions/v11/) | 7 | Ripple simulation |
| [v12](https://sudipking.github.io/Bird-on-the-Bike/versions/v12/) |  | The code split into separate files |
| [v13](https://sudipking.github.io/Bird-on-the-Bike/versions/v13/) | 8 | Drift, smoke and clouds with volume |
| [v14](https://sudipking.github.io/Bird-on-the-Bike/versions/v14/) | 9 | Sunbeams |
| [v15](https://sudipking.github.io/Bird-on-the-Bike/versions/v15/) | 10 | Motion blur and faster bikes |
| [v16](https://sudipking.github.io/Bird-on-the-Bike/versions/v16/) | 11 | Clear water |
| [v17](https://sudipking.github.io/Bird-on-the-Bike/versions/v17/) | 12 | Rain on the graphics chip |
| [v18](https://sudipking.github.io/Bird-on-the-Bike/versions/v18/) | 13 | Branching lightning |
| [v19](https://sudipking.github.io/Bird-on-the-Bike/versions/v19/) | 14 | Distance field cliffs, trees and ivy |
| [v20](https://sudipking.github.io/Bird-on-the-Bike/versions/v20/) | 15 | Villages and people |
| [v21](https://sudipking.github.io/Bird-on-the-Bike/versions/v21/) | 16 | Building materials and faster loading |
| [v22](https://sudipking.github.io/Bird-on-the-Bike/versions/v22/) | 17 | Hydraulic erosion |
| [v23](https://sudipking.github.io/Bird-on-the-Bike/versions/v23/) | 18 | Geometry clipmaps |
| [v24](https://sudipking.github.io/Bird-on-the-Bike/versions/v24/) | 19 | Texture splatting |
| [v25](https://sudipking.github.io/Bird-on-the-Bike/) | 20 | Rayleigh scattering |

`v3.1`, `v3.2` and `v3.3` in the same folder are saves from between v3 and v4: the solid world, the birds and bikes, and the tricks. v25 is the current version, so it is the page itself.

## Mountains

**Erosion.** The range was carved, not drawn. `tools/erode.mjs` lifts a block of land, lets rivers cut it down, lets steep slopes slide, and then drops 900,000 raindrops that each pick up silt and leave it where they slow down. That is where the gullies, the sharp ridges and the cones of silt at the foot come from. It runs ahead of time, and the game loads the result.

**Clipmaps.** Six nested grids follow the camera, from 4 m squares close by to 128 m squares at the horizon. Each grid blends into the next, so there are no cracks. The range repeats every 8 km, so it never ends.

**Ground cover.** The shader mixes grass, layered rock, scree, silt, streams and snow by height, slope and how the water ran. Woods of standing trees grow in the sheltered parts, with logged clearings, stumps and tracks. Each level has its own mix, and the seasons change it.

**Blue distance.** Air scatters blue light about six times as strongly as red. The shader takes light away and adds sky light per colour along the line of sight, so far peaks turn blue by day and pink at dusk. The effect is six times stronger than real air, to suit a range that is only a few kilometres deep. Ridges shade each other, cloud shadows drift over the slopes, and mist lies low on clear mornings.

## Flake paint

Bikes, the helmet, the lighthouse, windmills, boats, road posts, signs, milestones and the scanned rocks have a clear gloss over tiny metal flakes. Each flake has its own tilt and flashes when it catches the light, so the sparkle moves as you ride. The flakes grow with distance, so they still show on the lighthouse. The Low detail setting turns them off.

## Reflections

The sea mirrors islands, boats, cliffs and the rider, and waves pull the picture into streaks. Wet road and ice mirror the roadside the same way. Chrome, paint and other glossy parts reflect small pictures of the surroundings taken at the bike, so they show the hill, road and sky you are passing. The rider's mirror is redrawn every frame, and the scenery's mirrors take turns, one a frame. The Low detail setting keeps only sky reflections.

## Road relief

The road surface has depth (parallax occlusion mapping). Each pixel follows the line of sight into a height map of the scanned asphalt, red dirt or snow, so stones hide what is behind them, slide past each other and throw small shadows. The height maps in `scans/` were worked out from the scans' own surface directions. The effect fades with distance and is off on Low.

## Leaves in the light

Sunlight passes through leaves, fir boughs, grass, flowers and ferns. Each leaf works out how much foliage stands between it and the sun, so crowns glow at the rim, stay dark inside, and light up most when you look towards the sun through them. Leaf edges are smoothed as well.

## Splashes and ripples

The water around the rider is a real simulation: a wave equation stepped on the graphics card 60 times a second, 512 by 512 cells of 5 cm. The rings, the wake and the hole left by a landing lift the surface itself, not only its shading. Hitting the water throws up a thin sheet that tears into fingers and drops, a jet rises as the hole closes, and every larger drop makes a ring of its own where it falls back. The puddles on a wet road are part of the same simulation, so wheels splash through them and leave rings.

## Drift, smoke and clouds

Brake and steer at speed and the back wheel steps out. Hold the turn to keep the drift, steer the other way to widen it, and sprint out of it for a push. Smoke, dust and powder snow are balls of real volume: the shader walks through each one, reads a block of 3D noise and works out how much sun reaches every step, so a cloud of tyre smoke has a bright side and a dark side and glows with the sun behind it. The volcano's plume is made the same way.

The clouds are a layer of the same 3D noise, marched through with rays towards the sun. They move slowly, so the map of the sky is redrawn one strip a frame, which costs next to nothing, and the sea and the paint mirror the same clouds.

## Sunbeams

For every point of a quarter-size picture the shader walks from the eye into the scene and asks at each step whether the sun reaches that bit of air. Tree crowns near the rider block it, except through gaps between the leaves, so beams slant down between the real trees. Broken cloud lets light down in shafts over the sea, anything in front of the sun throws a dark ray, and at night the headlamp lights a cone in the air. Mist makes all of it thicker.

## Motion blur

From the depth of each pixel the shader finds its place in the world, and from last frame's camera where that place was on screen. The road and the scenery smear by that much. The rider travels with the camera, so bird and bike stay sharp while the spokes smear round the hub, and dolphins, birds, sheep, snowballs and meteors smear by their own movement. It is off on Low detail and when the system asks for reduced motion.

## Clear water

The sea is see-through. Just before it is drawn, the picture so far is copied together with its depths, and the water looks through itself: waves bend what lies below, and every metre the light crosses takes away red first, then green, so sand near the shore shines through and deep water turns blue. Ripples focus moving nets of sunlight on the sand. The coast has a sloping shelf with bars, hollows, weed and small fish.

## Rain and storms

Rain is simulated on the graphics chip. Up to 25,600 drops each have a place in a small picture that a shader moves every frame: gusts push them, and they check the ground, the sea and the bird. A drop that lands becomes a small crown of water where it struck. Sheets of rain sweep past further out, squalls swell and fade, torn leaves fly by, the headlamp lights the drops in front of it, and beads run down the lens.

## Lightning

Bolts are fractals: the line from cloud to ground is broken in half again and again, and forks split off and break up the same way. A dim leader comes down first, then the channel lights two or three times. For that moment the flash is the sun, with its own hard shadows, and it lights the clouds from inside. Bolts prefer tall things such as the lighthouse, mills and trees, and thunder arrives late by the real distance. **Controls > Lightning > Soft glow** replaces the flashes with a slow, dim glow, and it is always soft when the system asks for reduced motion.

## Cliffs, trees and ivy

The rock is shaped with signed distance fields: blocks are blended, hollowed and worn into beds and cracks as plain numbers, and only then turned into a mesh. It makes the buttresses under the road, the arches and stacks out at sea, and all six islands, which step up from a sandy shelf in terraces of cliff. You can land on any of it. Trees grow limb by limb, with leaves at the tips that thin out in autumn. Long grass bends in the wind, and ivy hangs from the ledges, the garden walls and the houses. Everything is drawn as instances, in full near the bike and as a light copy further off.

## Villages and people

Every sixth stretch of coast is a village with a name on its sign: bunting over the road, parasols, market stalls, washing on the line, and a harbour with a jetty you can ride on. Street lamps come on at dusk and light the road and the rider. Flags stream with the wind and droop when it falls. The islands have cottages, jetties, lamps and flags of their own. People stroll, sit, fish, sell fruit and cycle past; they stop and wave when you come near, step out of the way, and line the road at the finish of each level. All of them share one body, posed on the graphics chip.

## Building materials

Plaster, roof tiles, wood, stone blocks, paint and straw are textures worked out when the page loads, each with its own relief, roughness and shade. Every corner of a building knows what it is made of, and the picture is laid on from the side it faces, or wound round for towers, so nothing stretches. Houses near the road have every curved roof tile in place, with gutters, corner stones, window frames and slatted shutters. The lighthouse is painted masonry with a door, windows and a railed gallery, and the cliffs take their relief from the scanned rock.

## Scans

The rocks, boulders, stumps, logs, ferns, flowers, shrubs, quiver trees, ground, cliffs, road, bark and saddle leather use photoscanned assets from [Poly Haven](https://polyhaven.com), which are public domain (CC0). They were cut down in detail and size for the browser. Tree leaves and fir branches are made from the scanned plants. The models are `rock_moss_set_01`, `rock_07`, `rock_09`, `moon_rock_04`, `namaqualand_boulder_04`, `tree_stump_01`, `dead_tree_trunk`, `quiver_tree_02`, `shrub_03`, `shrub_04`, `fern_02`, `weed_plant_02`, `flower_gazania`, and the surfaces listed in `scans/`.

The birds and bikes are not scans. They are modelled and textured in code.
