// Curves are laid out around the photograph in normalized canvas coordinates.
const sweep = [
  [.23, 1.025, -.95], [.36, .90, -.72], [.51, .86, .85], [.66, .87, .68],
  [.84, .885, .26], [.976, .735, .3], [.953, .51, .34],
  [.94, .31, .56], [.892, .202, .71], [1.06, .014, -.25],
]
const curl = [
  [.62, -.055, -.8], [.763, .035, -.1], [.865, .047, .58], [.941, .131, .53],
  [1.044, .24, .18], [.971, .367, .7], [1.055, .475, -.4],
]

const tones = ['#604634', '#997453', '#be9875', '#805c45', '#d3ab80', '#937052', '#654a3a']

export function strands(light = false) {
  const bundle = [
    ...tones.map((color, index) => ({ color, index, path: sweep, spread: .013, width: .010 - (index % 3) * .0019 })),
    ...tones.slice(1, 6).map((color, index) => ({ color, index, path: curl, spread: .010, width: .007 - (index % 3) * .0012 })),
  ]
  return bundle.filter(({ index }) => !light || index % 2 === 0).map(({ color, index, path, spread, width }) => ({
    color,
    width,
    points: path.map(([x, y, z], step) => [
      x + (index - 2) * spread * Math.cos(step * .42),
      y + (index - 2) * spread * Math.sin(step * .58 + 1.15),
      z + (index - 2) * .11,
    ]),
  }))
}
