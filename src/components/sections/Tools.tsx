import { Section } from '../ui';
import Pic from '../Pic';
import { stackList } from '../../data/stackList';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';

// fallback badge colours: label, background, text
const B: Record<string, [string, string, string]> = {
  javascript: ['JS', '#f7df1e', '#000'], 'java script': ['JS', '#f7df1e', '#000'], python: ['Py', '#3776ab', '#ffd43b'], sql: ['SQL', '#e8eaf0', '#1b2330'], figma: ['Fg', '#f24e1e', '#fff'],
  css: ['CSS', '#1572b6', '#fff'], html: ['H5', '#e44d26', '#fff'], github: ['GH', '#f0f3f6', '#111'], django: ['dj', '#0c4b33', '#fff'], 'react js': ['Re', '#20232a', '#61dafb'],
  'next js': ['N', '#000', '#fff'], postmen: ['Pm', '#ff6c37', '#fff'], postman: ['Pm', '#ff6c37', '#fff'], pycharm: ['PC', '#21d789', '#000'], api: ['API', '#fff', '#111'],
  webstorm: ['WS', '#07c3f2', '#000'], vscode: ['VS', '#007acc', '#fff'], 'vs code': ['VS', '#007acc', '#fff']
};
// OPTIONAL: put ONLY the laptop (no icons, no title) at src/assets/laptop.png — it is picked up automatically.
const found = import.meta.glob('../../assets/laptop.{png,webp,jpg,jpeg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const laptopImg = Object.values(found)[0];
const WHITE_TILE = ['github', 'django', 'next js'];   // dark logos get a white rounded tile so they are visible on the dark background
const hue = (s: string) => ([...s].reduce((a, c) => a + c.charCodeAt(0), 0) * 37) % 360;
const norm = (x: any) => ({ name: String(x.name || x.title || x.label || ''), icon: String(x.icon || x.img || x.image || x.logo || x.src || '') });

// Animated laptop: the screen "types" code lines in a loop, the whole laptop floats. Replace by /public/laptop.png if you have a picture.
function Laptop() {
  const lines: [number, string[]][] = [[70, ['#4d93ff', '#fff', '#ff8a1f']], [88, ['#fff', '#3ddc84']], [55, ['#ff8a1f', '#fff', '#4d93ff']], [78, ['#3ddc84', '#fff']], [62, ['#4d93ff', '#ff8a1f']], [84, ['#fff', '#4d93ff', '#3ddc84']], [48, ['#ff8a1f', '#fff']]];
  return (
    <div className="floaty w-full">
      <div style={{ transform: 'perspective(900px) rotateY(-14deg) rotateX(4deg)' }}>
        <div className="aspect-[16/10] overflow-hidden rounded-t-xl border-[5px] border-[#2b2f38] bg-gradient-to-br from-[#0a1a3a] to-[#050912] p-[6%] shadow-[0_0_40px_rgba(13,99,255,.35)]">
          <div className="space-y-[5%]">
            {lines.map(([w, cols], i) => (
              <div key={i} className="code-line h-[6px] sm:h-2" style={{ ['--w' as any]: `${w}%`, animationDelay: `${i * 0.55}s` }}>
                <div className="flex h-full gap-1.5" style={{ width: '100%' }}>{cols.map((c, j) => <span key={j} className="h-full rounded-sm" style={{ background: c, width: `${100 / cols.length}%`, opacity: .85 }} />)}</div>
              </div>))}
            <span className="cursor block h-2 w-1.5 bg-white/80" />
          </div>
        </div>
        <div className="-mx-[5%] h-2.5 rounded-b-xl bg-gradient-to-b from-[#d3d6dd] to-[#7b7f8b] sm:h-3" />
      </div>
    </div>
  );
}

export default function Tools() {
  const { S, content } = useTx();
  const own = stackList.map(norm);
  const list = own.length ? own : content.tool.map(norm);
  const n = list.length || 1, R = 43;                              // R = orbit radius in % of the box
  return (
    <Section id="tools">
      <h2 className="mb-6 text-center text-lg font-medium text-white/80">{S('toolsTitle', 'sections.toolsTitle')}</h2>
      <div className="stack relative mx-auto aspect-square w-full max-w-[680px]">
        {/* blue disc behind the laptop */}
        <div aria-hidden className="glow-pulse absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#1f64ff] to-[#0a2c86]" />
        {/* laptop */}
        <div className="absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-[44%]">
          <Pic srcs={['/laptop.png', laptopImg]} alt="" className="floaty w-full" fallback={<Laptop />} />
        </div>
        {/* small orange dots, slowly circling the other way */}
        <div aria-hidden className="orbit-dots pointer-events-none absolute inset-0">
          {Array.from({ length: 16 }).map((_, i) => { const a = (i * 360) / 16 * Math.PI / 180; return <span key={i} className="absolute h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a2b]" style={{ left: `${50 + 34 * Math.cos(a)}%`, top: `${50 + 34 * Math.sin(a)}%` }} />; })}
        </div>
        {/* stack icons circling the laptop */}
        <div className="orbit absolute inset-0">
          {list.map((x, i) => {
            const a = ((-90 + (i * 360) / n) * Math.PI) / 180, b = B[x.name.toLowerCase()] || [x.name.slice(0, 2).toUpperCase(), `hsl(${hue(x.name)} 70% 48%)`, '#fff'];
            return (
              <div key={x.name + i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }}>
                <div className="orbit-rev flex flex-col items-center gap-1 transition-transform duration-300 hover:scale-125">
                  {safeUrl(x.icon) || x.icon.startsWith('/')
                    ? <img src={x.icon} alt="" loading="lazy" className={`h-8 w-8 object-contain sm:h-10 sm:w-10 ${WHITE_TILE.includes(x.name.toLowerCase()) ? 'rounded-xl bg-white p-1.5' : ''}`} />
                    : <span aria-hidden className="grid h-8 w-8 place-items-center rounded-xl text-[10px] font-bold shadow-lg sm:h-11 sm:w-11 sm:text-xs" style={{ background: b[1], color: b[2] }}>{b[0]}</span>}
                  <span className="text-[9px] text-white/60 sm:text-[11px]">{x.name}</span>
                </div>
              </div>);
          })}
        </div>
      </div>
    </Section>
  );
}
