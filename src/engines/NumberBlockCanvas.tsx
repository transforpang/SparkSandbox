import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type NumberBlockVariant =
  | 'make-ten'
  | 'place-value'
  | 'array-remainder'
  | 'fraction-pizza'
  | 'decimal-zoom'
  | 'distributive-area'
  | 'lcm-fraction-grid';

interface NumberBlockCanvasProps extends TopicCanvasProps {
  variant: NumberBlockVariant;
}

export function createNumberBlockCanvas(variant: NumberBlockVariant): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <NumberBlockCanvas {...props} variant={variant} />
  );
  Comp.displayName = `NumberBlockCanvas(${variant})`;
  return Comp;
}

export const NumberBlockCanvas: React.FC<NumberBlockCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeaderEquation = () => {
    switch (variant) {
      case 'make-ten': {
        const a = Math.round(params.a ?? 8);
        const b = Math.round(params.b ?? 5);
        const pack = Math.round(params.pack ?? 0);
        const need = Math.max(0, 10 - a);
        if (pack === 1 && a + b >= 10) {
          return `${a} + ${b} = (${a} + ${need}) + ${b - need} = 10 + ${b - need} = ${a + b}`;
        }
        return `${a} + ${b} = ${a + b} （还差 ${need} 颗凑满 10 格盒）`;
      }
      case 'place-value': {
        const a = Math.round(params.numA ?? 28);
        const b = Math.round(params.numB ?? 15);
        const sum = a + b;
        const op = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
        return `${a} ${op} = ${sum} (${Math.floor(Math.max(0, sum) / 10)} tens, ${Math.max(0, sum) % 10} ones)`;
      }
      case 'array-remainder': {
        const total = Math.round(params.total ?? 14);
        const per = Math.max(1, Math.round(params.perPlate ?? 4));
        const q = Math.floor(total / per);
        const r = total % per;
        return r === 0
          ? `${total} ÷ ${per} = ${q}（盘）—— 刚好分完无余数`
          : `${total} ÷ ${per} = ${q}（盘）…… ${r}（颗）  [余数 ${r} < 除数 ${per}]`;
      }
      case 'fraction-pizza': {
        const d1 = Math.max(1, Math.round(params.d1 ?? 4));
        const n1 = Math.min(d1, Math.max(1, Math.round(params.n1 ?? 1)));
        const d2 = Math.max(1, Math.round(params.d2 ?? 3));
        const n2 = Math.min(d2, Math.max(1, Math.round(params.n2 ?? 1)));
        const v1 = n1 / d1;
        const v2 = n2 / d2;
        const cmp = Math.abs(v1 - v2) < 0.001 ? '=' : v1 > v2 ? '>' : '<';
        return `左披萨 ${n1}/${d1} (${(v1 * 100).toFixed(0)}%)  ${cmp}  右披萨 ${n2}/${d2} (${(v2 * 100).toFixed(0)}%)`;
      }
      case 'decimal-zoom': {
        const digit = Math.round(params.digit ?? 3);
        const shift = Math.round(params.shift ?? 0);
        const baseVal = digit * 0.1;
        const curVal = Number((baseVal * Math.pow(10, shift)).toFixed(4));
        const action =
          shift === 0
            ? '基准位置'
            : shift > 0
              ? `小数点右移 ${shift} 位（扩大 ${Math.pow(10, shift)} 倍）`
              : `小数点左移 ${Math.abs(shift)} 位（缩小到 1/${Math.pow(10, Math.abs(shift))}）`;
        return `0.${digit} → ${curVal} ｜ ${action}`;
      }
      case 'distributive-area': {
        const a = Math.round(params.a ?? 3);
        const b = Math.round(params.b ?? 4);
        const c = Math.round(params.c ?? 2);
        return `${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ${c} = ${a * b} + ${a * c} = ${a * (b + c)}`;
      }
      case 'lcm-fraction-grid': {
        const d1 = Math.max(2, Math.round(params.d1 ?? 2));
        const d2 = Math.max(2, Math.round(params.d2 ?? 3));
        const common = d1 * d2;
        return `1/${d1} + 1/${d2} = ${d2}/${common} + ${d1}/${common} = ${d1 + d2}/${common}`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'make-ten':
        return '💡 凑十法真谛：看到 8 想 2，看到 7 想 3，先把左边的 10 格盒塞满封箱，一眼就能报出得数！';
      case 'place-value':
        return '💡 Ones go with ones. Tens go with tens. You can trade 10 ones for 1 ten.';
      case 'array-remainder':
        return '💡 观察右侧余数盘：只要余下的草莓够装一盘，就会自动再装一盘，所以余数永远比除数小！';
      case 'fraction-pizza':
        return '💡 拖动分母滑块看一看：同一个披萨切的分母越大，每一块反而越窄越小！';
      case 'decimal-zoom':
        return '💡 小数点不是装饰品，它往右跳 1 位，色块面积就猛涨到原来的 10 倍！';
      case 'distributive-area':
        return '💡 Slide Push together. Apart or together, the number of squares stays the same.';
      case 'lcm-fraction-grid':
        return '💡 Different-size pieces are hard to add. Slide one window over the other to cut both into same-size pieces.';
    }
  };

  const renderSvgContent = () => {
    switch (variant) {
      case 'make-ten': {
        const a = Math.round(params.a ?? 8);
        const b = Math.round(params.b ?? 5);
        const pack = Math.round(params.pack ?? 0);
        const moveCount = pack === 1 ? Math.min(b, Math.max(0, 10 - a)) : 0;
        const boxTotal = a + moveCount;
        const remainOutside = b - moveCount;
        const isFullTen = boxTotal === 10;

        return (
          <g>
            {/* 左侧 10 格能量盒 */}
            <rect
              x={45}
              y={95}
              width={320}
              height={160}
              rx={20}
              fill={isFullTen ? '#ECFDF5' : '#F8FAFC'}
              stroke={isFullTen ? '#10B981' : '#94A3B8'}
              strokeWidth={3}
            />
            <text x={205} y={76} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight="bold">
              {isFullTen ? '✅ 已凑满 1 个十（10 格满箱！）' : `左侧 10 格蛋盒（当前 ${boxTotal} 颗）`}
            </text>
            {Array.from({ length: 10 }, (_, idx) => {
              const col = idx % 5;
              const row = Math.floor(idx / 5);
              const cx = 85 + col * 60;
              const cy = 142 + row * 66;
              const isOrigA = idx < a;
              const isMovedFromB = idx >= a && idx < boxTotal;
              return (
                <g key={idx}>
                  <rect
                    x={cx - 24}
                    y={cy - 24}
                    width={48}
                    height={48}
                    rx={12}
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeDasharray="3 2"
                  />
                  {(isOrigA || isMovedFromB) && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={19}
                      fill={isOrigA ? '#0284C7' : '#F59E0B'}
                      stroke="#FFFFFF"
                      strokeWidth={2.5}
                    />
                  )}
                  {isMovedFromB && (
                    <text x={cx} y={cy + 5} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight="bold">
                      凑
                    </text>
                  )}
                </g>
              );
            })}

            {/* 右侧盒外散放盘 */}
            <rect
              x={410}
              y={95}
              width={265}
              height={160}
              rx={20}
              fill="#FFFBEB"
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="6 4"
            />
            <text x={542} y={76} textAnchor="middle" fill="#92400E" fontSize={16} fontWeight="bold">
              盒外剩余：{remainOutside} 颗
            </text>
            {Array.from({ length: remainOutside }, (_, idx) => {
              const col = idx % 5;
              const row = Math.floor(idx / 5);
              const cx = 445 + col * 48;
              const cy = 142 + row * 66;
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={18}
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                />
              );
            })}

            {/* 底部拆解枝形图（还原一年级课本凑十枝形图！） */}
            <rect x={150} y={295} width={420} height={110} rx={18} fill="#F1F5F9" />
            <text x={360} y={338} textAnchor="middle" fill="#0F172A" fontSize={24} fontWeight="bold">
              {a} + {b} = {isFullTen ? `10 + ${remainOutside} = ${a + b}` : a + b}
            </text>
            <text x={360} y={378} textAnchor="middle" fill="#475569" fontSize={14}>
              {pack === 1 && a + b >= 10
                ? `把 ${b} 拆成「${moveCount} 和 ${remainOutside}」，${a} + ${moveCount} 先凑成 10！`
                : '👉 试试把「凑十装盒开关」拉到 1，看橙色小球飞过去填满 10 格盒！'}
            </text>
          </g>
        );
      }

      case 'place-value': {
        const a = Math.round(params.numA ?? 28);
        const b = Math.round(params.numB ?? 15);
        const res = Math.max(0, a + b);
        const tens = Math.floor(res / 10);
        const ones = res % 10;
        const aOnes = a % 10;
        const bAbsOnes = Math.abs(b) % 10;
        const hasCarry = b >= 0 && aOnes + (b % 10) >= 10;
        const hasBorrow = b < 0 && aOnes < bAbsOnes && a + b >= 0;

        return (
          <g>
            {/* 左：十位栏 */}
            <rect x={40} y={60} width={220} height={340} rx={18} fill="#EFF6FF" stroke="#93C5FD" strokeWidth={2} />
            <text x={150} y={92} textAnchor="middle" fill="#1D4ED8" fontSize={16} fontWeight="bold">
              Tens: {tens} (= {tens * 10})
            </text>
            {Array.from({ length: Math.min(9, tens) }, (_, i) => {
              const x = 62 + (i % 5) * 40;
              const y = 118 + Math.floor(i / 5) * 135;
              return (
                <g key={i}>
                  <rect x={x} y={y} width={24} height={110} rx={5} fill="#2563EB" stroke="#FFF" strokeWidth={1.5} />
                  {Array.from({ length: 9 }, (__, k) => (
                    <line key={k} x1={x} y1={y + (k + 1) * 11} x2={x + 24} y2={y + (k + 1) * 11} stroke="#93C5FD" strokeWidth={1} />
                  ))}
                </g>
              );
            })}

            {/* 中：个位栏 */}
            <rect x={280} y={60} width={190} height={340} rx={18} fill="#FFFBEB" stroke="#FCD34D" strokeWidth={2} />
            <text x={375} y={92} textAnchor="middle" fill="#B45309" fontSize={16} fontWeight="bold">
              Ones: {ones}
            </text>
            {Array.from({ length: ones }, (_, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              return (
                <rect
                  key={i}
                  x={312 + col * 48}
                  y={135 + row * 48}
                  width={34}
                  height={34}
                  rx={7}
                  fill="#F59E0B"
                  stroke="#FFF"
                  strokeWidth={2}
                />
              );
            })}

            {/* 右：标准课本竖式实时同步面板 */}
            <rect x={490} y={60} width={195} height={340} rx={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2} />
            <text x={587} y={95} textAnchor="middle" fill="#334155" fontSize={15} fontWeight="bold">
              On paper
            </text>
            {/* US paper method: cross out both digits and write the regrouped tens and ones above */}
            {hasBorrow && (
              <g fill="#E11D48" fontSize={15} fontWeight="bold" textAnchor="middle">
                <text x={598} y={136}>{Math.floor(a / 10) - 1}</text>
                <text x={622} y={136}>{aOnes + 10}</text>
              </g>
            )}
            <text x={630} y={168} textAnchor="end" fill="#0F172A" fontSize={32} fontFamily="monospace" fontWeight="bold">
              {a}
            </text>
            <text x={535} y={216} fill="#0284C7" fontSize={28} fontFamily="monospace" fontWeight="bold">
              {b >= 0 ? '+' : '−'}
            </text>
            <text x={630} y={216} textAnchor="end" fill="#0F172A" fontSize={32} fontFamily="monospace" fontWeight="bold">
              {Math.abs(b)}
            </text>
            {hasBorrow && (
              <g stroke="#E11D48" strokeWidth={2.5} strokeLinecap="round">
                <line x1={593} y1={170} x2={609} y2={144} />
                <line x1={613} y1={170} x2={629} y2={144} />
              </g>
            )}
            {hasCarry && (
              <text x={601} y={136} textAnchor="middle" fill="#E11D48" fontSize={16} fontWeight="bold">
                1
              </text>
            )}
            <line x1={525} y1={245} x2={645} y2={245} stroke="#0F172A" strokeWidth={3} />
            <text x={630} y={292} textAnchor="end" fill="#059669" fontSize={34} fontFamily="monospace" fontWeight="bold">
              {res}
            </text>
            <text x={587} y={345} textAnchor="middle" fill="#E11D48" fontSize={12.5} fontWeight="bold">
              {hasCarry
                ? 'Trade 10 ones for 1 ten'
                : hasBorrow
                  ? 'Open 1 ten: 10 more ones'
                  : 'No trade needed'}
            </text>
          </g>
        );
      }

      case 'array-remainder': {
        const total = Math.round(params.total ?? 14);
        const per = Math.max(1, Math.round(params.perPlate ?? 4));
        const plates = Math.floor(total / per);
        const rem = total % per;

        return (
          <g>
            <text x={240} y={55} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight="bold">
              已装满 {plates} 个果盘（每盘 {per} 颗）
            </text>
            {Array.from({ length: plates }, (_, pIdx) => {
              const col = pIdx % 4;
              const row = Math.floor(pIdx / 4);
              const px = 42 + col * 108;
              const py = 75 + row * 105;
              return (
                <g key={pIdx}>
                  <rect x={px} y={py} width={96} height={88} rx={16} fill="#F0FDF4" stroke="#22C55E" strokeWidth={2} />
                  {Array.from({ length: per }, (__, itemIdx) => {
                    const ic = itemIdx % 4;
                    const ir = Math.floor(itemIdx / 4);
                    return (
                      <circle
                        key={itemIdx}
                        cx={px + 18 + ic * 20}
                        cy={py + 28 + ir * 28}
                        r={8}
                        fill="#E11D48"
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* 右侧余数区 */}
            <rect x={490} y={75} width={190} height={220} rx={20} fill="#FFFBEB" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="6 4" />
            <text x={585} y={108} textAnchor="middle" fill="#B45309" fontSize={16} fontWeight="bold">
              余数托盘：{rem} 颗
            </text>
            {Array.from({ length: rem }, (_, rIdx) => (
              <circle
                key={rIdx}
                cx={525 + (rIdx % 4) * 38}
                cy={155 + Math.floor(rIdx / 4) * 42}
                r={12}
                fill="#F59E0B"
              />
            ))}
            <text x={585} y={265} textAnchor="middle" fill="#059669" fontSize={13.5} fontWeight="bold">
              余数 {rem} 一定小于除数 {per}！
            </text>
            <text x={360} y={420} textAnchor="middle" fill="#334155" fontSize={15} fontWeight="bold">
              验算口诀：商 × 除数 + 余数 = {plates} × {per} + {rem} = {total}
            </text>
          </g>
        );
      }

      case 'fraction-pizza': {
        const d1 = Math.max(1, Math.round(params.d1 ?? 4));
        const n1 = Math.min(d1, Math.max(1, Math.round(params.n1 ?? 1)));
        const d2 = Math.max(1, Math.round(params.d2 ?? 3));
        const n2 = Math.min(d2, Math.max(1, Math.round(params.n2 ?? 1)));

        const drawPizza = (cx: number, cy: number, r: number, num: number, den: number, fillCol: string) => {
          if (den === 1) {
            return <circle cx={cx} cy={cy} r={r} fill={fillCol} stroke="#FFF" strokeWidth={2} />;
          }
          return (
            <g>
              <circle cx={cx} cy={cy} r={r} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={2} />
              {Array.from({ length: den }, (_, i) => {
                const a1 = (i / den) * Math.PI * 2 - Math.PI / 2;
                const a2 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
                const x1 = cx + r * Math.cos(a1);
                const y1 = cy + r * Math.sin(a1);
                const x2 = cx + r * Math.cos(a2);
                const y2 = cy + r * Math.sin(a2);
                const largeArc = 1 / den > 0.5 ? 1 : 0;
                const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                return (
                  <path
                    key={i}
                    d={d}
                    fill={i < num ? fillCol : '#F8FAFC'}
                    stroke="#475569"
                    strokeWidth={1.8}
                  />
                );
              })}
            </g>
          );
        };

        const v1 = n1 / d1;
        const v2 = n2 / d2;
        const sign = Math.abs(v1 - v2) < 0.001 ? '=' : v1 > v2 ? '>' : '<';

        return (
          <g>
            {drawPizza(195, 175, 105, n1, d1, '#38BDF8')}
            <text x={195} y={310} textAnchor="middle" fill="#0284C7" fontSize={22} fontWeight="bold">
              {n1} / {d1}
            </text>

            <circle cx={360} cy={175} r={30} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={2} />
            <text x={360} y={185} textAnchor="middle" fill="#B45309" fontSize={28} fontWeight="bold">
              {sign}
            </text>

            {drawPizza(525, 175, 105, n2, d2, '#FB923C')}
            <text x={525} y={310} textAnchor="middle" fill="#EA580C" fontSize={22} fontWeight="bold">
              {n2} / {d2}
            </text>

            {/* 底部等长分数条直尺对齐比较 */}
            <rect x={110} y={345} width={500} height={24} rx={6} fill="#E2E8F0" />
            <rect x={110} y={345} width={500 * v1} height={24} rx={6} fill="#0284C7" />
            <rect x={110} y={380} width={500} height={24} rx={6} fill="#E2E8F0" />
            <rect x={110} y={380} width={500 * v2} height={24} rx={6} fill="#EA580C" />
          </g>
        );
      }

      case 'decimal-zoom': {
        const digit = Math.round(params.digit ?? 3);
        const shift = Math.round(params.shift ?? 0);
        const baseVal = digit * 0.1;
        const curVal = Number((baseVal * Math.pow(10, shift)).toFixed(4));
        // 用高度或面积条对数/比例直观呈现
        const barMaxW = 540;
        const ratio = Math.min(1, curVal / 30);

        return (
          <g>
            <rect x={60} y={60} width={600} height={150} rx={22} fill="#0F172A" />
            <text x={360} y={102} textAnchor="middle" fill="#94A3B8" fontSize={14}>
              小数点搬家实时显示器（起始值：0.{digit}）
            </text>
            <text x={360} y={168} textAnchor="middle" fill="#FACC15" fontSize={52} fontFamily="monospace" fontWeight="bold">
              {curVal}
            </text>

            <text x={90} y={260} fill="#334155" fontSize={15} fontWeight="bold">
              与原来的 0.{digit} 相比：{shift === 0 ? '大小不变（1 倍）' : shift > 0 ? `扩大到原来的 ${Math.pow(10, shift)} 倍！` : `缩小到原来的 1/${Math.pow(10, Math.abs(shift))}！`}
            </text>

            {/* 基准条 vs 当前数值能量条 */}
            <text x={90} y={305} fill="#64748B" fontSize={13}>基准 0.{digit}：</text>
            <rect x={190} y={290} width={Math.max(6, barMaxW * (baseVal / 30))} height={22} rx={5} fill="#94A3B8" />

            <text x={90} y={355} fill="#0284C7" fontSize={13} fontWeight="bold">当前 {curVal}：</text>
            <rect x={190} y={340} width={Math.max(3, barMaxW * ratio)} height={26} rx={6} fill="#0284C7" />
          </g>
        );
      }

      case 'distributive-area': {
        const a = Math.round(params.a ?? 3);
        const b = Math.round(params.b ?? 4);
        const c = Math.round(params.c ?? 2);
        const join = params.join ?? 0; // 0 分离, 1 合拼
        const cell = 34;
        const gap = (1 - join) * 56;
        const totalW = (b + c) * cell + gap;
        const startX = (720 - totalW) / 2;
        const startY = 120;

        return (
          <g>
            {/* 左块 a * b */}
            <g transform={`translate(${startX}, ${startY})`}>
              <rect width={b * cell} height={a * cell} fill="#BAE6FD" stroke="#0284C7" strokeWidth={3} rx={4} />
              {Array.from({ length: b - 1 }, (_, i) => (
                <line key={`vb-${i}`} x1={(i + 1) * cell} y1={0} x2={(i + 1) * cell} y2={a * cell} stroke="#38BDF8" />
              ))}
              {Array.from({ length: a - 1 }, (_, i) => (
                <line key={`hb-${i}`} x1={0} y1={(i + 1) * cell} x2={b * cell} y2={(i + 1) * cell} stroke="#38BDF8" />
              ))}
              <text x={(b * cell) / 2} y={-12} textAnchor="middle" fill="#0369A1" fontSize={16} fontWeight="bold">
                length {b}
              </text>
              <text x={-14} y={(a * cell) / 2 + 5} textAnchor="end" fill="#0F172A" fontSize={16} fontWeight="bold">
                width {a}
              </text>
              <text x={(b * cell) / 2} y={(a * cell) / 2 + 6} textAnchor="middle" fill="#0C4A6E" fontSize={18} fontWeight="bold">
                {b < 3 ? a * b : `${a} × ${b} = ${a * b}`}
              </text>
            </g>

            {/* 右块 a * c */}
            <g transform={`translate(${startX + b * cell + gap}, ${startY})`}>
              <rect width={c * cell} height={a * cell} fill="#FDE68A" stroke="#D97706" strokeWidth={3} rx={4} />
              {Array.from({ length: c - 1 }, (_, i) => (
                <line key={`vc-${i}`} x1={(i + 1) * cell} y1={0} x2={(i + 1) * cell} y2={a * cell} stroke="#F59E0B" />
              ))}
              {Array.from({ length: a - 1 }, (_, i) => (
                <line key={`hc-${i}`} x1={0} y1={(i + 1) * cell} x2={c * cell} y2={(i + 1) * cell} stroke="#F59E0B" />
              ))}
              <text x={(c * cell) / 2} y={-12} textAnchor="middle" fill="#B45309" fontSize={16} fontWeight="bold">
                length {c}
              </text>
              <text x={(c * cell) / 2} y={(a * cell) / 2 + 6} textAnchor="middle" fill="#78350F" fontSize={18} fontWeight="bold">
                {c < 3 ? a * c : `${a} × ${c} = ${a * c}`}
              </text>
            </g>

            <text x={360} y={385} textAnchor="middle" fill="#0F172A" fontSize={18} fontWeight="bold">
              {join > 0.85
                ? `Together: ${a} × (${b} + ${c}) = ${a} × ${b + c} = ${a * (b + c)} squares`
                : `Apart: ${a} × ${b} + ${a} × ${c} = ${a * b} + ${a * c} = ${a * (b + c)} squares`}
            </text>
          </g>
        );
      }

      case 'lcm-fraction-grid': {
        const d1 = Math.max(2, Math.round(params.d1 ?? 2));
        const d2 = Math.max(2, Math.round(params.d2 ?? 3));
        const overlap = params.overlap ?? 0;
        const size = 210;
        const leftX = 85 + overlap * 170;
        const rightX = 425 - overlap * 170;
        const topY = 95;

        return (
          <g>
            {/* 左胶片：竖切 1/d1 */}
            <g transform={`translate(${leftX}, ${topY})`}>
              <rect width={size} height={size} fill="#FFFFFF" fillOpacity={0.7} stroke="#0284C7" strokeWidth={2.5} />
              <rect width={size / d1} height={size} fill="#38BDF8" fillOpacity={0.55} />
              {Array.from({ length: d1 - 1 }, (_, i) => (
                <line
                  key={i}
                  x1={((i + 1) * size) / d1}
                  y1={0}
                  x2={((i + 1) * size) / d1}
                  y2={size}
                  stroke="#0284C7"
                  strokeWidth={2}
                />
              ))}
              <text x={size / 2} y={-14} textAnchor="middle" fill="#0284C7" fontSize={15} fontWeight="bold">
                1/{d1} {overlap > 0.9 ? `= ${d2}/${d1 * d2}` : ''}
              </text>
            </g>

            {/* 右胶片：横切 1/d2 */}
            <g transform={`translate(${rightX}, ${topY})`}>
              <rect width={size} height={size} fill="none" stroke="#D97706" strokeWidth={2.5} />
              <rect width={size} height={size / d2} fill="#FACC15" fillOpacity={0.55} />
              {Array.from({ length: d2 - 1 }, (_, i) => (
                <line
                  key={i}
                  x1={0}
                  y1={((i + 1) * size) / d2}
                  x2={size}
                  y2={((i + 1) * size) / d2}
                  stroke="#D97706"
                  strokeWidth={2}
                />
              ))}
              <text x={size / 2} y={size + 26} textAnchor="middle" fill="#B45309" fontSize={15} fontWeight="bold">
                1/{d2} {overlap > 0.9 ? `= ${d1}/${d1 * d2}` : ''}
              </text>
            </g>

            <text x={360} y={395} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight="bold">
              {overlap > 0.9
                ? `${d1} × ${d2} = ${d1 * d2} same-size pieces, so the common denominator is ${d1 * d2}.`
                : '👉 Move Slide together to put one window on top of the other.'}
            </text>
            {/* The two shaded strips always share one piece, so counting shaded pieces once gives a wrong sum */}
            {overlap > 0.9 && (
              <text x={360} y={422} textAnchor="middle" fill="#475569" fontSize={14}>
                {`The piece with both colors counts twice: ${d2} + ${d1} = ${d1 + d2} pieces.`}
              </text>
            )}
          </g>
        );
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      <div className="min-h-[42px] px-4 py-2 rounded-2xl bg-slate-900 text-amber-300 font-mono font-bold text-sm sm:text-base flex items-center justify-between gap-2">
        <span>{renderHeaderEquation()}</span>
        {isQuestSolved && (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-sans">
            ✨ Goal met
          </span>
        )}
      </div>

      <div className="px-3.5 py-2 rounded-2xl bg-[#F6F5F0] border border-slate-200/70 text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
        <span className="leading-snug">{renderBanner()}</span>
      </div>

      <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FCFBF8] select-none">
        <svg viewBox="0 0 720 450" className="w-full h-auto block">
          {renderSvgContent()}
        </svg>
      </div>
    </div>
  );
};
