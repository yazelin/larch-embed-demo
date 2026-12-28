import{bh as t,bd as a,bc as s,ba as o,b8 as i}from"./modelDoc-Bi9lPZZX.js";import{M as n}from"./motions-CLxwSdMC.js";import{S as r}from"./skybox-C318e2o-.js";import{U as l}from"./uiDoc-CrN7GzTM.js";import{P as h}from"./particles-Bg5zN43n.js";const f=`---
name: larch-3d-modeling
description: Build and edit 3D models for a Larch project (the 3D system's model database): clay models made of blended primitives, imported/AI files, animations, materials and behaviours, written in through the Larch Agent API.
---

# Larch 3D modelling Skill

A Larch project keeps its 3D models in its **3D database**: each model is a plugin card that does not sit on the
whiteboard (\`hidden: true\`) with \`data.pluginId = "larch-3d"\`, \`data.pluginCardId = "model"\`, and the model itself
as a JSON string in \`data.pluginValues.model\`. Scenes place a model by its card id.

## Writing a model into a project

Use the Larch Agent API (the account's Larch Skill has the key and the base URL):

1. \`GET /api/agent/projects/:projectId\` to read the project (note its ETag) and find existing models
   (nodes with \`data.pluginId === "larch-3d" && data.pluginCardId === "model"\`).
2. Create or update models with \`POST /api/agent/projects/:projectId/nodes\` (send \`If-Match\` with the ETag):
   \`\`\`json
   { "nodes": [{ "id": "model-cat-lamp", "hidden": true, "position": { "x": 0, "y": 0 },
     "data": { "type": "plugin", "title": "貓咪燈", "pluginId": "larch-3d", "pluginCardId": "model",
       "pluginName": "3D 系統", "pluginCardName": "3D 模型", "pluginPresentation": "inline", "platforms": ["web"],
       "pluginValues": { "model": "<the model JSON as a string>", "summary": "黏土・5 個形狀" } } }],
     "summary": "AI 建立 3D 模型：貓咪燈" }
   \`\`\`
   The same id updates the model. Keep \`hidden: true\` so it lives in the 3D database, not on the board.
3. Open the 3D database (新增卡片 › 3D 系統 › 3D 資料庫) to check it; the editor redraws the thumbnail.

## The model JSON (L3dModelDoc)

\`\`\`json
{ "v": 1, "name": "貓咪燈", "source": "clay", "category": "object",
  "material": { "preset": "standard" },
  "clay": { "prims": [ /* primitives, see below */ ], "clips": [ /* animations */ ] },
  "physics": { "wobble": 0.3, "mass": 1, "bounce": 0.3 } }
\`\`\`

- \`source\`: \`"clay"\` (built from primitives) or \`"file"\` (a GLB/FBX/OBJ…: \`"file": { "url": "https://…", "format": "glb", "name": "x.glb" }\`
  with \`"fit": { "height": 1.2, "offset": [0,0,0], "rotY": 0 }\`). The file is stood on its resting bounding box;
  \`offset[1]\` moves it up or down in metres (negative: lower), which is how the editor's 貼齊地面 / 上下位置 puts feet
  that float (a base or see-through card under them in the file) back on the ground.
- \`category\`: ${a.map(e=>`\`${e.id}\` (${e.name})`).join(", ")}.
- \`material.preset\`: ${s.map(e=>`\`${e.id}\` (${e.name})`).join(", ")}. \`"standard"\` is the clean default; \`"clay"\` adds an ink outline.
  Optional \`material.color\` tints the whole model. \`"jelly"\` is a soft body: carried, landing or poked, it sways and
  squashes; \`physics.wobble\` (0 firm … 1 very soft) sets how soft.
- \`motion\` (models without their own animation, whole-body): ${n.map(e=>`\`${e.id}\``).join(", ")}.
- \`creature\` (how it behaves when placed as a living thing): \`{ "behaviour": "still|walk|hop|fly|hover|swim", "speed": 1.3, "shy": 0 }\`.
- \`anims\` (which clip plays when standing, walking, running, jumping): \`{ "idle": "idle", "walk": "move" }\` — clip ids for clay, clip names for files.
- \`hurtSeconds\` (0.1–5, left out: the whole clip): how long its \`hurt\` plays when it is hit, as the player or a foe.
  As the player it also picks the clip for each move: \`attack\` (F, and skills that swing), \`cast\` (Q 魔法彈 and spells),
  \`hurt\`, \`roll\` (R; without one there is no roll), \`wave\` (1), \`sit\` (2, and seated on a ride), \`cheer\` (3) play
  once at the clip's own speed, then back to standing or walking; \`swim\`, \`fall\`, \`fly\` loop while it lasts.
  Unset: the game does what it always did (the F slash light and every other effect still come either way).
  \`"idle": ":still"\` stands still (no clip) instead of guessing one. A chest as the player: \`{ "idle": ":still", "attack": "open-close" }\`.
  Placed as a \`monster\` or a \`boss\`, its \`attack\` is the clip each blow plays (else a clip named like a blow).
- \`keyAnim\` on the player start (or in the player model's own \`behaviours\`) plays the PLAYER's own clip on its key; on
  F, Q or R the attack, spell or roll still happens and the keyAnim's clip is what plays. Anywhere, F, Q and R also come
  from the phone's attack, magic and roll buttons (other keys need a keyboard); a \`clip\` of \`"attack"\` on a model
  without a clip by that name plays the one its \`anims.attack\` picked.
- \`behaviours\`: components the model brings to every scene it is placed in: ${o.map(e=>`\`${e}\``).join(", ")},
  each \`{ "id": "c1", "type": "hop", "props": { "height": 0.45, "every": 2.2 } }\`
  (\`keyAnim\`: \`{ "key": "t", "clip": "dance", "near": 0 }\`; \`clickAnim\`: \`{ "clip": "wave" }\`; \`animator\`: \`{ "clip": "<one of its own clips>", "speed": 1 }\`
  keeps that clip playing while it stands — a file clip's name or a clay clip's id, \`"idle"\` its standing clip; \`script\`: \`{ "description": "…", "code": "…" }\`).

### Clay primitives

Model space: metres, **feet on y = 0, facing +z, about 1 m tall**. Up to ${t} primitives. Each:

\`\`\`json
{ "id": "body", "shape": "sphere", "op": "add", "p": [0, 0.45, 0], "r": [0, 0, 0], "s": [0.4, 0.38, 0.4],
  "blend": 0.1, "color": "#7bd3a8", "gloss": 0.3 }
\`\`\`

- \`shape\`: ${i.map(e=>`\`${e}\``).join(", ")}. \`s\` means: sphere radii xyz (an egg when they differ); box half
  extents; capsule and cylinder radius, half height; cone base radius, half height; torus ring radius, tube radius (the ring lies flat, around y).
- \`op\`: \`add\` (melts into what came before), \`subtract\` (carves it away), \`intersect\`, \`paint\` (only colours the surface inside it).
  Order matters: each primitive meets the ones before it in the list.
- \`p\` position, \`r\` rotation (XYZ Euler, radians), \`round\` corner rounding for box/cylinder/cone.
- \`blend\`: how far it melts into the shapes before it (0 = hard edge, 0.05–0.15 = soft clay). \`color\` sRGB hex.
- \`mirror: true\`: a twin on the other side of x = 0 (eyes, ears, legs).
- \`parent\`: the primitive it hangs from when animated (its bone). \`detail: true\` for small parts like eyes.
- \`gloss\` 0–1, \`glow\` 0–1 (self-lit, picked up by bloom).

### Clips (animation)

\`\`\`json
{ "id": "idle", "name": "待機", "duration": 2, "loop": true,
  "tracks": [ { "prim": "head", "times": [0, 1, 2], "r": [[0,0,0],[0,0,0.2],[0,0,0]] } ],
  "motions": [ { "prim": "tail", "kind": "wiggle", "axis": "y", "amount": 0.4, "speed": 1.2, "phase": 0 } ] }
\`\`\`

\`tracks\` are keyframes per primitive (\`p\`, \`r\`, \`s\` arrays matching \`times\`); \`motions\` are built-in loops
(\`wiggle\`, \`flap\`, \`bob\`, \`spin\`, \`breathe\`, \`swing\`, \`hop\`) that carry the primitive's children along. Give
creatures an \`idle\` clip and a \`move\` clip (walking, flying, swimming).

## Good models

- Chunky, cute and readable from far away: big heads, clear silhouettes, soft fresh colours; pastel miniature, not realistic.
- Build big shapes first, then add details; use \`paint\` primitives for colour patches instead of extra geometry.
- Keep the count low (10–40 primitives is plenty); every primitive is a bone in the baked mesh.
- Name primitives with meaningful ids (\`body\`, \`head\`, \`earR\`) and set \`parent\` so animations bend sensibly.
`,g=`---
name: larch-3d-skybox
description: Make and use skyboxes for Larch 3D scenes and the model editor: the two picture formats Larch accepts, how to make them seamless, and how to set them.
---

# Larch 3D skybox Skill

A Larch 3D scene (and the model editor's stage) can show the hour's painted sky, a built-in mood, no sky, or **your
own picture**. Larch takes two formats:

1. **Equirectangular panorama** — one picture exactly **2:1** (e.g. 4096×2048, 2048×1024). Left and right edges must
   meet seamlessly; the top row is straight up, the middle row is the horizon, the bottom row straight down.
2. **Cube map** — six square pictures of the same size (e.g. 1024×1024 each): right (+x), left (−x), top (+y),
   bottom (−y), front (+z), back (−z). Name them \`px nx py ny pz nz\` (or right/left/top/bottom/front/back) and
   Larch puts them in order.

PNG, JPEG or WebP. Keep a panorama at most 4096×2048 and cube faces at most 1024 px: bigger only costs loading time.

## Making one

- **Painting or generating a panorama**: ask for "a seamless 360° equirectangular panorama, 2:1, horizon at the
  vertical centre, no objects cut at the left/right edge". Check the seam by moving the left half to the right: the
  middle must look continuous. Keep the zenith and nadir simple (sky, sea, fog) — they are stretched the most.
- **From a 3D tool** (Blender): set the camera to Panoramic › Equirectangular, render at 4096×2048. For a cube map,
  render six 90° square views from the same spot, or convert the panorama with a cubemap tool.
- **Look**: the Larch style is a pastel miniature — soft pink-to-blue gradients, a few big fluffy clouds, no busy
  detail. The colours at the horizon become the haze over the far landscape, so a calm horizon reads best.
- Larch samples the sky's colours to light and haze the world to match, and dims the picture a little at night.

## Setting it

- In the editor: 天氣氛圍 › 天空 (scene) or the cloud button over the view (model) → 上傳全景圖 / 上傳六張圖.
- In data: a scene's \`env.sky\` (a model's \`view.sky\`) is one string:
  - \`""\` the hour's painted sky; \`${r.map(e=>e.id).join("` / `")}\` built-in moods; \`"none"\` or \`"none:#e9edf3"\` a plain backdrop;
  - \`"img:https://…/sky.jpg"\` a panorama; \`"cube:[\\"https://…/px.jpg\\", …6 urls…]"\` cube faces in the order +x, −x, +y, −y, +z, −z.
  Pictures must be uploaded to the project's media library first (an https URL).
`,w=`---
name: larch-3d-ui-screens
description: Design and edit game UI screens for a Larch project (the 3D system's UI cards): HUDs, menus, bags, dialogs and notice boards made of anchored panels, text, buttons, bars and counters, shown in 3D scenes, written in through the Larch Agent API or pasted into the UI editor.
---

# Larch 3D UI screens Skill

A Larch project keeps its game screens in **UI cards**: a plugin card with \`data.pluginId = "larch-3d"\`,
\`data.pluginCardId = "ui"\` and the screens as a JSON string in \`data.pluginValues.ui\`. Cards in the 3D database
have \`hidden: true\` (not on the whiteboard). One card holds many screens; their buttons open one another.

## Ways in

- **MCP** (the Larch connector or \`https://larch.ink/mcp\` with an Agent Key): \`larch_l3d_ui\` lists the project's UI
  cards, reads one, and creates or changes one — whole screens put in by id, checked before anything is saved, with
  warnings for buttons that open a screen the card lacks, pictures that aren't https and pieces off the screen.
  \`larch_l3d_spec\` (UI cards) has the full format and a slideshow to copy.
- **Paste**: open the UI card (3D 資料庫 › UI 畫面), press 「貼上 AI 做的畫面」 and paste the JSON: a whole card
  \`{ "screens": [...] }\`, one screen \`{ "name": …, "elements": [...] }\`, or an array of screens. A screen with
  the same \`id\` as an existing one replaces it; the others are added.
- **Agent API** (the account's Larch Skill has the key and the base URL): \`GET /api/agent/projects/:projectId\`
  (note the ETag), then \`POST /api/agent/projects/:projectId/nodes\` with \`If-Match\`:
  \`\`\`json
  { "nodes": [{ "id": "ui-adventure", "hidden": true, "position": { "x": 0, "y": 0 },
    "data": { "type": "plugin", "title": "冒險介面", "pluginId": "larch-3d", "pluginCardId": "ui",
      "pluginName": "3D 系統", "pluginCardName": "UI 介面", "pluginPresentation": "fullscreen", "platforms": ["web"],
      "pluginValues": { "ui": "<the card JSON as a string>", "summary": "3 個畫面：選單、背包、告示牌" } } }],
    "summary": "AI 建立 UI 畫面：冒險介面" }
  \`\`\`
  The same id updates the card.

## The card JSON

\`\`\`json
{ "v": 1, "screens": [
  { "id": "pause", "name": "暫停選單", "w": 1280, "h": 720, "background": "rgba(43,48,73,.45)", "elements": [
    { "id": "panel", "kind": "panel", "name": "底板", "anchor": "c", "x": 0, "y": 0, "w": 480, "h": 420,
      "style": { "fill": "#ffffff", "fill2": "#f6f4ff", "radius": 34, "shadow": 0.6, "lip": 1.4 } },
    { "id": "go", "kind": "button", "name": "繼續", "text": "繼續冒險", "anchor": "c", "x": 0, "y": 40, "w": 300, "h": 64,
      "style": { "fill": "#2fd88e", "fill2": "#18b273", "color": "#ffffff", "radius": 20, "font": 22, "weight": 700, "lip": 1 },
      "hover": "lift", "enter": "pop", "delay": 0.1, "action": { "kind": "close" } } ] } ] }
\`\`\`

### Screens

- \`w\`, \`h\`: the design size (1280×720 is the norm). In the game the screen scales to the player's window and every
  element keeps to its **anchor** on the real edge of the window, so HUD pieces stay in the corners on any screen.
- \`background\`: \`""\` (transparent, laid over the game: HUDs, notices) or a CSS colour / gradient (a menu: it dims
  the game and holds the player still while open).
- \`start: true\`: the screen that opens when the story reaches the card itself.

### Elements

- \`kind\`: \`panel\`, \`text\`, \`button\`, \`image\`, \`bar\` (fills by a variable up to \`max\`), \`icon\`, \`toggle\`
  (a true/false variable), \`slider\` (a number variable up to \`max\`), \`slot\` (an item square), \`counter\` (an icon
  and a variable's number), \`avatar\` (a framed picture).
- \`anchor\`: \`tl tc tr ml c mr bl bc br\`. \`x\`, \`y\` move the element from that point (design pixels, y down); the
  element's own matching corner sits on it (a \`br\` element at x -30, y -30 has its bottom-right corner 30 px in).
- \`text\` may show variables: \`"Lv.{{level}}"\`. \`bind\`: the variable a bar, counter, toggle or slider shows.
- \`icon\` (icons and counters): ${l.map(e=>`\`${e}\``).join(", ")}.
- \`image\`: an https URL from the project's media library.
- \`style\`: \`fill\` (+ \`fill2\` for a soft vertical gradient), \`color\` (text/icon), \`border\` + \`borderWidth\`,
  \`radius\`, \`shadow\` 0–1, \`lip\` 0–2 (the chunky bottom edge of the casual look), \`font\`, \`weight\`, \`align\`,
  \`opacity\`, \`glass\` (frosted backdrop).
- \`hover\`: \`lift grow glow none\`; \`enter\`: \`pop slide-up slide-down slide-left slide-right fade none\`; \`delay\` seconds.
- \`action\` (buttons): \`{ "kind": "open", "screen": "<screen id>" }\` (opens over this one; with \`"replace": true\`
  this screen gives way to it — the pages of a slideshow),
  \`close\` (this screen), \`set\` / \`add\` \`{ "variable": "gems", "value": 1 }\`, \`toggle\` \`{ "variable": "music" }\`,
  \`goto\` \`{ "card": "<board card id>" }\`, \`finish\` (ends the card).

### Variables in a 3D game

\`hp\` / \`hearts\` and \`maxHearts\` (the player's hearts), \`coins\`, \`level\`, and every story variable by name
(also the ones scene events set).

## Showing screens in a 3D scene

A scene shows a screen by \`"<UI card id>:<screen id>"\`:

- On an object, the \`ui\` component: \`{ "type": "ui", "props": { "screen": "ui-adventure:hud", "show": "always" } }\`;
  \`show\`: \`always\` (from the start), \`near\` (while the player is within \`radius\` metres, default 4: a notice
  board), \`interact\` (when the player presses the action key next to it).
- In an event: the step \`{ "kind": "ui", "screen": "ui-adventure:shop", "visible": true }\` (\`false\` takes it away;
  \`"ui-adventure:*"\` with \`false\` takes away whichever of that card's screens are open).

## Good screens

- The Larch casual look: rounded (radius 18–34), soft fills with a lighter \`fill2\`, a small \`lip\`, gentle shadows,
  bold short labels. Text on a fill keeps a strong contrast (dark ink on light, white on saturated).
- HUD screens stay light: a few corner pieces, nothing over the middle of the picture; the built-in hearts sit at the
  top left and the menu button at the top right, so keep clear of those corners.
- Menus: one panel in the middle, a clear title, one primary button (green) and the rest secondary; a close or
  「繼續」 button always.
- Stagger \`delay\` (0.05–0.1 s apart) so a menu's pieces pop in one after another.
`,b=`---
name: larch-3d-skills-and-monsters
description: Give a Larch 3D scene's hero skills (a key and a phone button cast an effect) and turn things into monsters with hit points, written straight into the scene's JSON through the Larch Agent API.
---

# Larch 3D skills and monsters Skill

A 3D scene card keeps its scene as JSON in \`data.pluginValues.scene\` (\`data.pluginId = "larch-3d"\`,
\`data.pluginCardId = "scene"\`). Each object has \`components\`: \`{ "id": "c1", "type": "skill", "props": { … } }\`.
Read the project with \`GET /api/agent/projects/:projectId\` (note the ETag), change the scene JSON, write the card back
with \`POST /api/agent/projects/:projectId/nodes\` (\`If-Match\`). Keep every other object and component as it was.

## Skills (\`type: "skill"\`)

On the **player start** (the object with the \`player\` component) a skill is the hero's: its key casts it, and a phone
button shows when \`button\` is true. On an object that has a \`monster\` component, the monster casts it at the player
by itself every so often.

\`\`\`json
{ "type": "skill", "props": { "name": "火球", "key": "q", "button": true, "effect": "fire", "kind": "projectile",
  "damage": 2, "range": 9, "cooldown": 1.2, "move": "cast", "heal": 0 } }
\`\`\`

- \`key\`: \`q\` (the hero's magic key and the phone's 魔法 button), or one of the skill bar's \`y u i o\` (then \`z x v n m 4 5 6 7 8 9\`). \`y u i o\` are the bar's four slots in order: when the player start's 玩家操控 has 技能鍵 (\`skillKeys\`, e.g. \`"zx45"\`), a \`y\` skill casts with the first of those keys.
- \`effect\`: a built-in particle effect (\`${h.map(e=>e.id).join(", ")}\`), an effects-library
  effect (\`vfx:<id>\`, e.g. \`vfx:fireball\`), or one of the project's own particle cards (\`<cardId>:<effectId>\`).
- \`kind\`: \`projectile\` (flies forward, aimed at the nearest monster ahead, hits the first thing), \`area\` (bursts
  around the caster within \`range\` metres), \`self\` (on the caster: \`heal\` hearts back).
- \`damage\` in hit points, \`range\` in metres, \`cooldown\` in seconds. \`move\`: the hero's animation, \`cast\`,
  \`attack\` or \`attack3\` (a flying kick).
- Up to six skills on the player start. Without any, Q still fires a small bolt of light.

## Monsters (\`type: "monster"\`)

\`\`\`json
{ "type": "monster", "props": { "hp": 5, "showHp": true, "damage": 1, "autoAttack": true, "aggro": 8, "reach": 0, "every": 1.5, "attackAnim": "", "attackSpeed": 0, "hurtSeconds": 0, "speed": 3, "respawn": 25, "coins": 2, "stunImmune": false, "stunImmunityAfterSec": 0 } }
\`\`\`

- \`hp\` hit points (the hero's slashes do 1, the third hit of the combo and heavy blows 2, skills their \`damage\`).
- \`showHp\`: a small bar over its head while it is hurt or fighting. \`damage\`: hearts it takes from the player.
- \`autoAttack\`: true (also when left out): it goes for the player by itself; false: it only fights back once hit.
- \`aggro\`: how near the player must come for it to charge (0: it never starts a fight). \`speed\`: chase speed (0: it
  stands its ground — buildings and props always do; creatures and models walk).
- \`reach\`: its attack range in metres from its middle (0: just past its body). Within it, it turns to the player and
  strikes, playing its attack — one that walks (\`speed\` > 0) steps up to arm's length (by its own size) first, so a
  wide range is where it goes for the player, not where it hits from; one standing its ground strikes that far. Walls
  and solid models stop it; led too far from where its chase began it walks back there. \`every\`: seconds from one strike to the next (0: 1.55). The editor draws both ranges
  round a selected monster (red: attack range, dashed orange: \`aggro\`).
- \`attackSpeed\`: how fast its model's own attack clip plays (0, default: 自動 — a long clip, as an AI library
  揮砍 of 6.6 s, sped up to fit its strikes, up to 2.5×; or 0.25–4 times). Either way the clip's swing comes as the blow
  lands (the still start is skipped). Not for the built-in moves.
- \`attackAnim\`: what it plays as it strikes. \`""\` (auto, also when left out): the clip its model card picked for
  \`attack\`, else a clip named like a blow, else the built-in lunge. \`":lunge"\`, \`":swipe"\`, \`":spin"\`, \`":slam"\`:
  built-in moves of the whole body, for any model or creature. Any other text: one of its model's own clip names (the
  move library's 揮砍 is \`"preset:slash"\`; \`"揮砍"\` or \`"slash"\` find it too). Auto picks a plain blow (attack,
  slash 揮砍, chop, a punch, a kick) before one that merely pounces; never a hurt, 飛撲 (dive) or fall clip.
  Hit, a model plays its card's \`hurt\` clip (or one named like it), else flinches back. The same \`attackAnim\` on \`boss\`.
- \`hurtSeconds\`: how long its hurt plays when hit, 0.1–5 s (0: its model card's \`hurtSeconds\`, else the whole clip).
  Then it stands or walks again. Also on \`boss\`, on the player (the \`hero\` op), and on a model card.
- A growl heard near it: add an \`audio\` component with \`"followReach": true\` (its range is the attack range) and
  \`"loop": true\`; \`sound\` a built-in sound or \`url\` a project audio file. It fades in as the player comes in and
  out as they leave.
- \`respawn\`: seconds until it comes back (0: never). \`coins\`: coins it drops.
- \`stunImmune\`: a blow never breaks off its wind-up (for tough monsters). \`stunImmunityAfterSec\`: seconds (0–60, 0: none)
  after a wind-up was broken before a blow can break the next. The \`creature\` component takes the same two for how a
  creature is dazed by a hit.
- An \`event\` component with \`"trigger": "defeat"\` on the same object runs when it is beaten (open a door, give an
  item, go to another card).
- On a person or a model (\`"type": "model"\` with \`"ref": "hero:boy"\`, \`hero:girl\`, \`hero:wukong\`, a \`cast:\` villager or
  a project model card) it walks up to the player, faces them, plays its walk and its attack animation (when the model
  has them; the heroes do), and while it fights its \`wander\`, \`patrol\` or \`creature\` walking waits.
- A hidden monster (\`"hidden": true\`, or after a \`hide\` step) waits out of play: it doesn't move, strike, take hits or
  show its bar until a \`show\` step (or a live \`battle\` naming it) brings it out. Copies a \`spawn\` step makes come
  out shown.

## Bosses (\`type: "boss"\`)

\`\`\`json
{ "type": "boss", "props": { "hp": 30, "title": "森林的獵人", "attack": "slam", "arena": 16, "drop": "none" } }
\`\`\`

- A boss fight with the big health bar on top of the screen (\`title\` over its name). It wakes when the player walks
  into its \`arena\` (metres round where it stands), stalks them, winds up and strikes — \`slam\` a blow on the ground
  that jumping clears, \`pounce\` a leap — then pants for a moment, open to double damage. Half beaten it gets angry.
  If the player leaves, it goes home and heals. Beaten, it stays beaten (\`bossesBeaten\`) and leaves \`drop\`.
- On a creature, or on a person or a model the same way (a person plays its attacks and falls over when beaten). The
  only person-shaped creature is the cloud giant (\`giant\`); for people use the \`hero:\` and \`cast:\` models.
- \`moves\`: a list of its own blows instead of \`attack\` / \`attackAnim\`, thrown in turn (\`moveOrder: "random"\`: at
  random, never the same twice running). Each:
  \`{ "name": "連斬", "anim": "slash_combo", "warn": 0.9, "dash": 3, "shape": "front", "reach": 3.5, "damage": 1, "hits": [{ "at": 0.6 }, { "at": 1.1 }, { "at": 1.9, "damage": 2 }], "rest": 1.5 }\`
  - \`anim\` as \`attackAnim\` ("" auto, \`":spin"\`…, or a clip of the model), \`speed\` 0.25–4 how fast that clip plays.
  - \`warn\` seconds the ground glows red where it will land; \`dash\` metres it then rushes forward (0 none).
  - \`shape\`: \`front\` a fan ahead, \`line\` a strip \`width\` wide (thrusts), \`around\` a ring that jumping clears;
    \`reach\` metres from its middle. \`damage\` hearts a cut takes.
  - \`hits\`: every cut, \`at\` seconds into the clip, its own \`damage\` if it differs; each is checked by itself, so all
    three of a flurry can hurt. Left out: one cut, where the clip swings fastest.
  - \`rest\` seconds it stands open after (double damage). Angry, \`warn\` and \`rest\` are shorter.
- Hidden, a boss waits like a hidden monster until it is shown.

## Good fights

- A few weak monsters (hp 3–5) near the start, tougher ones (hp 10–20, damage 2) further in, one boss at the end
  (the \`boss\` component).
- Match the effect to the idea: \`fire\` or \`vfx:fireball\` for fire, \`frost\` for ice, \`sparks\` for lightning, \`heal\`
  with \`kind: "self"\` for healing. Short cooldowns (0.8–1.5 s) for small spells, longer (4–8 s) for big areas.
`;export{f as M,b as S,w as U,g as a};
