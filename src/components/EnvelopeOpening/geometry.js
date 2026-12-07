/**
 * Geometry of the envelope inside wedding-envelope.webp (1024 × 1536 px).
 * The photo is sliced into layers with these polygons so the real flap can
 * lift on its hinge and the wax seal breaks in two along the crack line.
 */
export const IMAGE = { width: 1024, height: 1536 }

/** Visible crop of the photo on screen (keeps the envelope large on phones). */
export const VIEW = { top: 170, height: 1120 }

/** Top edge of the envelope, where the flap folds. */
export const HINGE = { x: 32, y: 455, angle: -7.881, length: 912 }

const FLAP_EDGE_LEFT = [
  [32, 455],
  [461, 706],
  [452, 719],
  [446, 734],
  [442, 749],
  [441, 765],
]
/** Jagged crack through the middle of the wax seal. */
const SEAL_CRACK = [
  [462, 758],
  [484, 772],
  [508, 760],
  [531, 776],
  [556, 761],
  [580, 774],
  [603, 759],
  [622, 770],
  [635, 765],
]
const FLAP_EDGE_RIGHT = [
  [633, 743],
  [625, 723],
  [614, 705],
  [599, 689],
  [935, 330],
]

const toPolygon = (points) => `polygon(${points.map(([x, y]) => `${x}px ${y}px`).join(', ')})`

const FLAP_POINTS = [...FLAP_EDGE_LEFT, ...SEAL_CRACK, ...FLAP_EDGE_RIGHT]

export const FLAP_CLIP = toPolygon(FLAP_POINTS)

export const POCKET_CLIP = toPolygon([
  [0, IMAGE.height],
  [0, 459],
  ...FLAP_POINTS,
  [IMAGE.width, 318],
  [IMAGE.width, IMAGE.height],
])

/** Inner face of the flap: a clean triangle (the seal sits on the outside). */
export const FLAP_BACK_CLIP = toPolygon([
  [32, 455],
  [538, 752],
  [935, 330],
])
