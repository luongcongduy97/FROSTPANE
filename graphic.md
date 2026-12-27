# FROSTPANE: graphics

Rendered in 3D with WebGL2 through three.js r188 (WebGL renderer) and custom GLSL. Every mesh, texture and pattern is generated in code. There are no image or model files.

## Idea

Cold outside, warm inside, and a sheet of ice between them that is the most beautiful thing on screen.

## Palette

| Use | Colour |
|---|---|
| Night sky, high | `#0a1424` |
| Night sky, horizon | `#3d5c80` |
| Snow in shade / in moonlight | `#4f6f96` / `#bcd6ee` |
| Pine trees | `#12222f` |
| Frost body / crystal highlights | `#8fb4d6` / `#eef8ff` |
| Hollow body / eyes | `#b9d4e2` / `#dffcff` |
| Lantern light | `#ffb347`, core `#fff0c4` |
| Stove light | `#ff8a3c` |
| Cabin wood, dark / lit | `#2a160c` / `#8a5230` |
| Text | `#f4ead8` |

Amber means safe, people and warmth. Pale cyan-white means the Hollow. Neither colour is used for anything else outside, with one deliberate exception: a small patch of orange, red or yellow wool that shows on each Hollow once it has been looked at. No traveller but the one it belongs with wears that colour.

## Frame layout

One fixed view from inside the cabin. The window fills about four fifths of the height. The camera drifts a few centimetres with the mouse, so the pane, the sill and the slope move against each other.

## Render order

1. **Maps**: footprints pressed into the snow, two shadow maps seen from the moon (what stands still, what walks), and the water on the glass.
2. **Outside**: sky, mountains, slope, trees, figures and snowfall into an off-screen HDR image.
3. **Blur and shafts**: that image reduced and blurred at two sizes, for light passing through ice, and its bright parts smeared away from the moon or the sun.
4. **Cabin and pane**: the wall, frame, sill, scraper and ice chips. The pane shader bends, blurs and lights the outside image.
5. **Finish**: a six-step bloom, filmic tone curve that keeps some hue in the highlights, slight colour fringes in the corners, vignette and grain. When the picture is drawn smaller than the screen it is sharpened, never past its neighbours.

If the frame rate drops, resolution goes down and with it the shadow size, the amount of snow and the edge smoothing.

## Frost (the centrepiece)

**Crystal map.** At start-up, code grows feather ice over a 2048 x 1152 map: curved main stems that sweep in from the frame, side branches at about 55 degrees that shorten towards the tip, and fine barbs on those. Branches stop when they meet another crystal, which gives the natural seams of real window frost. Six-armed stars fill the gaps. The map stores ridge height and *growth order*: stems first, then branches from base to tip, then barbs, then the glaze between them.

**Living frost.** The game simulation holds one thickness value per cell. The shader shows a crystal only when thickness passes its growth order. Thin frost is therefore a few bare stems, and it visibly branches and fills as it thickens.

**Light.** Ridges get normals from the height map. Stove light rakes across them in amber from the lower left, and the outside glows through in blue. Small facets glint as the view moves. Behind ice the outside is blurred in two steps, and the crystals scatter what shines through: a lantern becomes one round amber bloom, a Hollow becomes a pair of cold smudges. They can be told apart by shape as well as colour, so the player always knows where to scrape.

Every ridge throws a small shadow away from the stove, splits colours a little, and the growing edge shimmers.

**Scraped edges** pile up a bright rim of broken ice. **Freshly cleared glass** is wet, with fine streaks and beads that dry in a few seconds. **Melting** peels the glaze off first, so for a moment only the bare stems hang on the glass.

**Outside the glass** the same feather ice, folded over the edge, creeps onto the wooden frame.

## How the models are made

No model is loaded; each one is grown in code when the game starts, from a small sculpting kit:

- **Four surfaces.** A lathe whose outline can swell and pinch round the turn (coats, hats, bells, jars), a tube along a smooth curve with a changing, flattenable section (sleeves, scarves, antlers, plaits, rope), a lumpy ball (fur, fleece, snow, bread) and a soft box (bags, packs, bottles).
- **Paint.** Colour is a function of the position on the surface: blush on cheeks, stripes on a scarf, rings on a log end.
- **Shade in the creases.** After a model is built, its surface is marked in a voxel grid and short rays are cast from every vertex. The result is stored per vertex, so folds and overlaps are dark at no cost per frame.
- **Materials.** Each vertex carries a material number and a coordinate in metres. One shader function gives wool, fur, knitting, leather, skin, wood, metal, glaze, basketwork, paper, snow and bark their own grain, relief and shine. Fine patterns fade out with distance before they can shimmer.
- **Pines** are whorls of curved boughs. The needles are cut out in the shader and the snow is a separate layer on top. There are three versions, by distance.
- **Distance.** Travellers more than 11 m away use the same shapes with a quarter of the facets.

## Figures: different by shape first

| | Traveller | Hollow |
|---|---|---|
| Silhouette | short, round, bell-shaped coat, pack on the back, pointed hood | very tall, narrow, long sleeves, branching ice antlers |
| Base | two feet, clear walking bob | no feet, trails into drifting snow |
| Movement | steady steps, side-to-side sway | slides without steps |
| Light | swinging amber lantern that lights the snow | two pale eyes and no light on the snow |
| When seen | lantern flares, walks | flinches, slides back |
| When hidden | huddles down, lantern dims | leans forward, comes closer |

Each of the sixteen travellers has their own coat, scarf, height, hat, hair, face and load: a postman's satchel, a basket of loaves, a fiddle case, a lamb, map tubes, a bell, a box of puppets. The last one, who knocks, carries rope and an ice axe.

The three Hollow share one body and differ in what they carry: an orange scarf and a bow; a single red mitten on a figure two thirds the size; broad shoulders, a yellow scarf and a turn of rope. Until they thaw these parts are the same ice as the rest. Near the window their arms swing up from the shoulder, while hands, bow and rope go on hanging from the wrist. Travellers' mittens take a dull shade of their own coat, so that no red or orange hand gives a false clue.

## Things that move by their own weight

Nothing here changes the rules of the game; it only follows them.

- **Springs.** One small solver, stable at any frame rate, drives lean, head turns, the raised lantern, the scraper, the camera and everything that rattles.
- **Travellers.** The lantern is a pendulum hung from the hand, and its light and the carrier's shadow go where it swings. The scarf is a short rope of five knots pushed by the wind and held off the coat. Knees fold, hems give way, packs sway as one piece, heads turn to the window or to a Hollow that comes too near. Breath hangs in the air and boots kick up powder.
- **The Hollow.** The robe trails behind every move, cracks inside the ice slide against its surface, the eyes blink. Caught, it flinches and rime flies off. Gone, it falls apart into a pillar of snow. It casts no shadow until it has been looked at long enough to thaw.
- **Wind.** One wave of gusts crosses the slope. Trees, drifting snow, coats, scarves and lanterns all read the same wave, and a loaded bough may drop its snow.
- **Water.** Drops cling until they are heavy, then run, drink what they meet, leave beads behind and freeze where they touch frost.
- **Ice.** Chips tumble, ring on the wood, knock against the lanterns, come to rest and melt. Shavings gather in a drift at the foot of the pane, slide when too steep and shrink in the heat. The blade carries a curl of ice until it is lifted.
- **The room.** A knock, a gust or a fresh log sets lanterns, mug and keepsakes rattling, the watch and the fiddle swinging, and the flames leaning.
- `prefers-reduced-motion` turns camera movement and interface animation almost off.

## Props

Everything on and around the sill is built with the same kit as the figures. Props fade in through a noise dither, can be covered in rime, and have their light softened so that the lanterns behind do not burn them out. The map and the finger drawing on the glass are painted on small canvases at start-up. The row of shadows on the closing cards is drawn in the pane shader.

## The ending

- **Eyelids and white-out** are two values in the last pass.
- **From outside:** the same slope, trees, snow and travellers seen from the tree line, with a second sky, the outside of the cabin (logs, shutters, stone chimney, a snow-covered roof with icicles) and more ground behind it. The lantern by the door stays dark: only the window may be alight. These are only drawn in this scene. The window there reads the same frost grid as the pane, so a stroke recorded on night one can be played back into it. The light on the snow follows how much of it is clear.
- **Morning:** the camera leaves its place for the first time and looks along the sill. Sixteen travellers' views are kept ready for the two crowd scenes.

## Effects

- **Moonlight**: long soft shadows, sharp where they start and blurred with distance; crystals in the crust that glint; a ring of ice light round the moon.
- **Mountains**: a worn height field walked through by rays once at start-up and kept as a picture with moonlight, sunlight, snow and distance.
- **Northern lights** on night two and behind the title, green to violet, always above the trees so that they are never mistaken for a Hollow.
- **Snowfall** in three depths: fine distant snow, mid flakes, large soft flakes close to the glass, blurred as a lens would. Flakes are clumps, stars or pellets; they glide from side to side and turn over as they fall, and some stick to clear glass until they melt.
- **Blizzard veils**: drifting sheets of snow haze between depth layers.
- **Ice shavings**: chips and powder thrown off the blade, falling past the sill.
- **Footprints** pressed into the snow with a raised rim, filled in after about 25 s. In the morning they stay. Where a Hollow slid, the snow is glazed.
- **Gusts**: snow streaks across one third of the glass before it freezes.
- **Breath**: a soft bloom of condensation low on the pane, faster when a Hollow is near.
- **Hollow warning**: a cold pulse in the ice around it and frost creeping onto the wooden frame.
- **Stove**: amber light surges through the cabin, embers swirl up, the air over the fire shimmers, and ice falls from the glass.
- **Flames** in every lit lantern, mirrored in the clear glass behind them, and dust drifting in the firelight.
- **Lost night**: crystals race out from where the Hollow stands until the pane is white.
- **Night cards**: frost closes over the whole window behind the text.
- **Each night has its own light**: a violet dusk, a clear deep blue, then a darker and thicker storm.
- **Dawn**: the sun rises over the pines, the snow turns rose and violet, and the frost lets go of the glass.

## Interface

- Serif type from the system (Iowan / Palatino / Georgia), warm off-white, generous spacing. No boxes over the window.
- **On the sill:** three old lanterns under rime at the left end, which are not part of the score. Then one small lantern per traveller, grey until they arrive. This is the score. Five on night 1, ten on night 2, sixteen on night 3, and the lit ones stay lit and warm the wood.
- **Along the front of the sill:** the line each traveller says at the door, and in dim italics what the people indoors say to each other.
- **Top centre:** a thin line with a moon that crosses it as the night passes.
- **Bottom left:** remaining logs, with the Space key. **Bottom right:** sound and fullscreen.
- Hints appear once, one short line, low on the pane.
- Custom cursor: a brass ice scraper with a wooden handle that turns with the stroke.
