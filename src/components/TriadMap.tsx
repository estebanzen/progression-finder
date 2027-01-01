import type { ChordInfo } from "../utils/chordTypes";
import { getTrebleTriads, getGuitarVoicing } from "../utils/guitarChords";

const colors = ["#477aff", "#fb5061", "#f5b733"];
const labels = ["Fundamental", "1ª inversión", "2ª inversión"];
const x = (i: number) => 28 + i * 23;
const y = (fret: number) => 28 + (fret - .5) * 30;

export function TriadMap({ chord, play }: { chord: ChordInfo; play: (notes: string[]) => void }) {
  const shapes = getTrebleTriads([chord.root, chord.third, chord.fifth]);
  if (!shapes.length) return <p>Tríada no disponible</p>;
  const last = Math.max(12, ...shapes.flatMap(s => s.frets));
  const height = 40 + last * 30;
  const hear = (frets: number[]) => play(getGuitarVoicing({
    frets: ["X", "X", "X", ...frets], baseFret: 1,
  }));

  return <div className="triad-map">
    <svg width="172" height={height} viewBox={`0 0 172 ${height}`} role="img"
      aria-label={`Inversiones de la tríada de ${chord.name} en Sol, Si y Mi`}>
      {["×","×","×","G","B","E"].map((label,i) => <g key={i}>
        <line x1={x(i)} x2={x(i)} y1={28} y2={height-12} stroke="currentColor" opacity=".65"/>
        <text x={x(i)} y={18} textAnchor="middle" fill="currentColor">{label}</text>
      </g>)}
      {Array.from({length:last+1}, (_,f) => <g key={f}>
        <line x1={x(0)} x2={x(5)} y1={28+30*f} y2={28+30*f}
          stroke="currentColor" strokeWidth={f ? 1 : 4} opacity={f ? .5 : 1}/>
        {[3,5,7,9,12,15].includes(f) && <text x={6} y={y(f)+4} fontSize="12" fill="currentColor">{f}</text>}
      </g>)}
      {shapes.map(({frets, tones},i) => {
        const points = frets.map((f,j) => [x(j+3),y(f)].join(",")).join(" ");
        return <g key={i} fill={colors[i]} cursor="pointer" onClick={() => hear(frets)}>
          <polygon points={points} stroke={colors[i]} strokeWidth="26" strokeLinejoin="round" opacity=".18"/>
          <polyline points={points} fill="none" stroke={colors[i]} strokeWidth="3"/>
          {frets.map((f,j) => <g key={j}>
            <circle cx={x(j+3)} cy={y(f)} r="10" stroke="#15151a"/>
            <text x={x(j+3)} y={y(f)+4} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#080912">{tones[j]}</text>
          </g>)}
        </g>;
      })}
    </svg>
    <div>
      <h2>{chord.name}</h2>
      {chord.seventh && <p>Tríada base sin séptima</p>}
      <p>Trastes en Sol · Si · Mi</p>
      {shapes.map(({inversion, frets, tones},i) =>
        <button key={i} className="global-btn" style={{borderLeft:`4px solid ${colors[i]}`}}
          onClick={() => hear(frets)}>
          ▶ {labels[inversion]}<br/>{tones.join(" · ")} ({frets.join("–")})
        </button>)}
    </div>
  </div>;
}
