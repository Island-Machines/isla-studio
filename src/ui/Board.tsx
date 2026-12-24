// Draws any board from its list of pins, so that a board you make yourself has a picture too.
import type { Board, PartUse } from '../shared/format.ts'
import { type PinInfo, pinList } from '../shared/generate.ts'

interface Props {
  board: Board
  uses?: PartUse[]
  /** How strongly a pin is on, from 0 to 1 */
  levels?: Record<string, number>
  /** Pins to point at */
  marked?: string[]
  /** A small picture without words. All boards have the same scale in it. */
  small?: boolean
  /** A small picture that fills its place */
  fill?: boolean
}
const PITCH = 20
const HOLE = 10
const skills = {
  pwm: 'can dim (PWM)',
  analog: 'can measure (analog)',
  sda: 'SDA',
  scl: 'SCL',
  serial: 'is busy with the USB cable',
  careful: 'also has another job',
}
const about = (p: PinInfo) =>
  p.can.has('power')
    ? ''
    : Object.entries(skills)
        .flatMap(([k, text]) => (p.can.has(k) ? [text] : []))
        .join(', ')

export default function BoardPicture({ board, uses = [], levels = {}, marked = [], small, fill }: Props) {
  const all = pinList(board)
  const rows = [all.slice(0, board.pins.top.length), all.slice(board.pins.top.length)]
  const count = Math.max(12, ...rows.map((r) => r.length))
  const looks = board.looks ?? { size: [68, 40], header: false, shapes: [] }
  const width = count * PITCH + 24
  const body = Math.round(
    small
      ? (width * looks.size[1]) / looks.size[0]
      : Math.min(width * 0.62, Math.max(136, (width * looks.size[1]) / looks.size[0])),
  )
  // Boards with many pins are drawn smaller, so their letters have to be larger to be read.
  const letter = Math.min(PITCH * 0.9, Math.max(10, width / 38))
  const longest = (r: PinInfo[]) => Math.max(0, ...r.map((p) => p.label.length)) * letter * 0.66 + 9
  const [above, below] = small ? [0, 0] : [longest(rows[0]), looks.header ? 6 : longest(rows[1])]
  const [sx, sy] = [width / looks.size[0], body / looks.size[1]]
  const owner = (pin: string) => uses.find((u) => Object.values(u.pins).includes(pin))
  const side = Math.max(4, 7 * sx)
  // In the small picture one millimetre is the same length on every board. The very large ones shrink a little.
  const scale = small ? Math.min(1, 62 / looks.size[1]) / sx : 1
  const view = fill
    ? [-side, -4, width + 2 * side, body + 8]
    : small
      ? [width / 2 - 54 / scale, body / 2 - 32 / scale, 108 / scale, 64 / scale]
      : [-side, -above, width + 2 * side - 4, body + above + below]
  const named = !small && !looks.shapes.some((s) => s.text)
  return (
    <svg
      className="board"
      viewBox={view.map((v) => v.toFixed(1)).join(' ')}
      role="img"
      aria-label={small ? board.name : `${board.name} with its pins`}
    >
      <rect className="board-body" width={width} height={body} />
      {looks.shapes.map(({ at: [x, y], size: [w, h], round, turn, text }, i) => {
        const [cx, cy] = [(x + w / 2) * sx, (y + h / 2) * sy]
        const thin = Math.min(sx, sy)
        return (
          <g key={i} className="board-shape">
            {round ? (
              <circle cx={cx} cy={cy} r={(Math.min(w, h) / 2) * thin} />
            ) : (
              <rect
                x={cx - (w * (turn ? thin : sx)) / 2}
                y={cy - (h * (turn ? thin : sy)) / 2}
                width={w * (turn ? thin : sx)}
                height={h * (turn ? thin : sy)}
                transform={turn ? `rotate(${turn} ${cx} ${cy})` : undefined}
              />
            )}
            {text && !small && (
              <text
                className="board-name"
                x={cx}
                y={cy}
                fontSize={Math.min(letter * 1.25, (w * sx * 1.45) / text.length)}
              >
                {text}
              </text>
            )}
          </g>
        )
      })}
      {named && (
        <text className="board-name" x={width / 2} y={body / 2} fontSize={letter * 1.3}>
          {looks.header ? '' : board.name}
        </text>
      )}
      {rows.map((row, r) =>
        row.map((pin, i) => {
          const x = 12 + PITCH / 2 + (i + (count - row.length)) * PITCH
          const y = r === 0 ? 12 : looks.header ? 12 + PITCH * 0.8 : body - 12
          const use = owner(pin.label)
          const level = levels[pin.label] ?? 0
          const state = pin.can.has('power')
            ? 'power'
            : marked.includes(pin.label)
              ? 'marked'
              : use
                ? 'used'
                : 'free'
          const edge = r === 0 ? -6 : looks.header ? y + 11 : body + 6
          return (
            <g key={`${r}${i}`} className={`pin ${state}`}>
              {!small && (
                <title>
                  {[`Pin ${pin.label}`, use && `connected to ${use.name}`, about(pin)]
                    .filter(Boolean)
                    .join(', ')}
                </title>
              )}
              <rect className="pin-hole" x={x - HOLE / 2} y={y - HOLE / 2} width={HOLE} height={HOLE} />
              {level > 0.01 && (
                <rect
                  className="pin-on"
                  x={x - HOLE / 2}
                  y={y - HOLE / 2}
                  width={HOLE}
                  height={HOLE}
                  opacity={0.25 + 0.75 * level}
                />
              )}
              {!small && (
                <text
                  fontSize={letter}
                  transform={`translate(${x} ${edge}) rotate(-90)`}
                  textAnchor={r ? 'end' : 'start'}
                >
                  {pin.label}
                </text>
              )}
            </g>
          )
        }),
      )}
    </svg>
  )
}
