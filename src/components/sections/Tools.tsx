import { Section } from '../ui';
import Pic from '../Pic';
import { stackList } from '../../data/stackList';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';

// fallback badge colours (used only when an icon file is missing): label, background, text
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

// Big laptop drawn with CSS: it slowly turns left/right (3D tilt), the screen shows the site title and code lines being typed in a loop.
function Laptop() {
  const lines: [number, string[]][] = [[72, ['#4d93ff', '#fff', '#ff8a1f']], [90, ['#fff', '#3ddc84']], [56, ['#ff8a1f', '#fff', '#4d93ff']], [80, ['#3ddc84', '#fff']], [64, ['#4d93ff', '#ff8a1f']], [86, ['#fff', '#4d93ff', '#3ddc84']]];
  return (
    <div className="floaty w-full">
      <div className="tilt">
        <div className="aspect-[16/10] overflow-hidden rounded-t-2xl border-[6px] border-[#2b2f38] bg-gradient-to-br from-[#0a1a3a] to-[#050912] p-[5%] shadow-[0_0_50px_rgba(13,99,255,.4)]">
          <div className="mb-[4%] flex gap-[3%]">{[18, 12, 14, 10, 16].map((w, i) => <span key={i} className="h-[3px] rounded bg-white/25" style={{ width: `${w}%` }} />)}</div>
          <div className="code-line mb-[1%] font-extrabold leading-tight text-white" style={{ ['--w' as any]: '100%', fontSize: 'clamp(9px,2.6vw,17px)' }}>Добро пожаловать в</div>
          <div className="code-line mb-[5%] font-extrabold leading-tight text-[#4d93ff]" style={{ ['--w' as any]: '100%', fontSize: 'clamp(9px,2.6vw,17px)', animationDelay: '.5s' }}>ИП Аманбаев</div>
          <div className="space-y-[3.5%]">
            {lines.map(([w, cols], i) => (
              <div key={i} className="code-line h-[5px] sm:h-[7px]" style={{ ['--w' as any]: `${w}%`, animationDelay: `${1 + i * 0.5}s` }}>
                <div className="flex h-full w-full gap-1.5">{cols.map((c, j) => <span key={j} className="h-full rounded-sm" style={{ background: c, width: `${100 / cols.length}%`, opacity: .85 }} />)}</div>
              </div>))}
            <span className="cursor block h-2 w-1.5 bg-white/80" />
          </div>
        </div>
        <div className="-mx-[6%] h-3 rounded-b-2xl bg-gradient-to-b from-[#d3d6dd] to-[#7b7f8b] sm:h-4" />
      </div>
    </div>
  );
}

export default function Tools() {
  const { S, content } = useTx();
  const own = stackList.map(norm);
  const list = own.length ? own : content.tool.map(norm);
  const n = list.length || 1, R = 43;                              // R = radius of the icon ring, % of the box
  const pt = (deg: number, r = R) => { const a = (deg * Math.PI) / 180; return { left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%` }; };
  return (
    <Section id="tools">
      <h2 className="mb-4 text-center text-lg font-medium text-white/80">{S('toolsTitle', 'sections.toolsTitle')}</h2>
      <div className="-mx-5 overflow-x-clip px-5">   {/* the rotating ring must not widen the page on phones */}
      <div className="stack relative mx-auto aspect-square w-full max-w-[640px]">
        {/* blue disc behind the laptop (a bit to the left, like in the design) */}
        <div aria-hidden className="glow-pulse absolute left-[45%] top-1/2 h-[50%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#1f64ff] to-[#0a2c86]" />
        {/* laptop: ~62% of the box, as big as in the design */}
        <div className="absolute left-1/2 top-[52%] w-[62%] -translate-x-1/2 -translate-y-1/2">
          <Pic srcs={['/laptop.png', laptopImg]} alt="" className="floaty w-full" fallback={<Laptop />} />
        </div>
        {/* the ring turns slowly; every icon turns back by the same angle so it stays upright; orange dots ride on the ring between icons */}
        <div className="orbit absolute inset-0">
          {list.map((_, i) => <span key={'d' + i} aria-hidden className="absolute h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a2b]" style={pt(-90 + ((i + 0.5) * 360) / n)} />)}
          {list.map((x, i) => {
            const b = B[x.name.toLowerCase()] || [x.name.slice(0, 2).toUpperCase(), `hsl(${hue(x.name)} 70% 48%)`, '#fff'];
            const white = WHITE_TILE.includes(x.name.toLowerCase());
            return (
              <div key={x.name + i} className="absolute h-0 w-0" style={pt(-90 + (i * 360) / n)}>
                <div className="orbit-rev absolute left-0 top-0 h-0 w-0">
                  <div className="absolute flex -translate-x-4 -translate-y-1/2 items-center gap-2 transition-transform duration-300 hover:scale-125 sm:-translate-x-5">
                    <div className="floaty flex-none" style={{ animationDelay: `${i * 0.45}s` }}>
                      {safeUrl(x.icon) || x.icon.startsWith('/')
                        ? <img src={x.icon} alt="" loading="lazy" className={`h-8 w-8 object-contain sm:h-10 sm:w-10 ${white ? 'rounded-xl bg-white p-1.5' : ''}`} />
                        : <span aria-hidden className="grid h-8 w-8 place-items-center rounded-xl text-[10px] font-bold shadow-lg sm:h-10 sm:w-10 sm:text-xs" style={{ background: b[1], color: b[2] }}>{b[0]}</span>}
                    </div>
                    <span className="hidden whitespace-nowrap text-[10px] text-white/70 sm:block md:text-xs">{x.name}</span>
                  </div>
                </div>
              </div>);
          })}
        </div>
      </div>
      </div>
    </Section>
  );
}
