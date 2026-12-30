import React from 'react';
import { Sparkles } from 'lucide-react';
import type { TopicCanvasProps } from '../types/sandbox';

export type MeasureSimVariant =
  | 'clock-gear'
  | 'broken-ruler'
  | 'angle-magnifier'
  | 'venn-circles'
  | 'chicken-rabbit';

interface MeasureSimCanvasProps extends TopicCanvasProps {
  variant: MeasureSimVariant;
}

export function createMeasureSimCanvas(variant: MeasureSimVariant): React.FC<TopicCanvasProps> {
  const Comp: React.FC<TopicCanvasProps> = (props) => (
    <MeasureSimCanvas {...props} variant={variant} />
  );
  Comp.displayName = `MeasureSimCanvas(${variant})`;
  return Comp;
}

export const MeasureSimCanvas: React.FC<MeasureSimCanvasProps> = ({
  variant,
  params,
  isQuestSolved,
  presetNote,
}) => {
  const renderHeader = () => {
    switch (variant) {
      case 'clock-gear': {
        const hBase = Math.round(params.hourBase ?? 8);
        const mins = Math.round(params.minutes ?? 55);
        const displayH = mins === 60 ? (hBase % 12) + 1 : hBase;
        const displayM = mins === 60 ? 0 : mins;
        return `The time is ${displayH}:${String(displayM).padStart(2, '0')}`;
      }
      case 'broken-ruler': {
        const s = Math.round(params.startMark ?? 2);
        const e = Math.max(s + 1, Math.round(params.endMark ?? 7));
        return `铅笔左端对准 ${s} cm，右端对准 ${e} cm → 真实长度 = ${e} - ${s} = ${e - s} cm`;
      }
      case 'angle-magnifier': {
        const deg = Math.round(params.deg ?? 30);
        const arm = params.armLen ?? 1.2;
        const zoom = params.zoom ?? 1.0;
        return `张开度数 = ${deg}° ｜ 边长倍数 ${arm.toFixed(1)}x ｜ 放大镜 ${zoom.toFixed(1)}x → 角仍然是 ${deg}°！`;
      }
      case 'venn-circles': {
        const a = Math.round(params.groupA ?? 7);
        const b = Math.round(params.groupB ?? 6);
        const both = Math.min(Math.min(a, b), Math.round(params.both ?? 3));
        return `总人数 = 美术(${a}) + 音乐(${b}) - 都参加(${both}) = ${a + b - both} 人`;
      }
      case 'chicken-rabbit': {
        const heads = Math.round(params.heads ?? 8);
        const rabbits = Math.min(heads, Math.round(params.rabbits ?? 3));
        const chickens = heads - rabbits;
        const lift = Math.round(params.liftLegs ?? 0);
        const totalLegs = chickens * 2 + rabbits * 4;
        const remainLegs = chickens * Math.max(0, 2 - lift) + rabbits * Math.max(0, 4 - lift);
        return `${heads} heads (${chickens} ${chickens === 1 ? 'chicken' : 'chickens'}, ${rabbits} ${rabbits === 1 ? 'rabbit' : 'rabbits'}) and ${totalLegs} legs.${lift > 0 ? ` Legs still down: ${remainLegs}` : ''}`;
      }
    }
  };

  const renderBanner = () => {
    if (presetNote) return presetNote;
    switch (variant) {
      case 'clock-gear':
        return '💡 The short red hand shows the hour. The long blue hand shows the minutes. Read the hour that the red hand just passed.';
      case 'broken-ruler':
        return '💡 量长度不是只看尾巴指着几，而是数“中间跨过了几个 1 厘米的大格”（终点刻度 - 起点刻度）！';
      case 'angle-magnifier':
        return '💡 试试拉大边长和放大镜滑块：边变粗变长了，但两条边张开的“嘴巴大小（度数）”一丁点都不会变！';
      case 'venn-circles':
        return '💡 中间绿色重叠区的小朋友被左圈数了一次、右圈又数了一次，所以算总人数一定要减掉 1 次重叠人数！';
      case 'chicken-rabbit':
        return '💡 Set Legs lifted to 2. The chickens sit down! Every 2 legs still down belong to 1 rabbit.';
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case 'clock-gear': {
        const hBase = Math.round(params.hourBase ?? 8);
        const mins = Math.round(params.minutes ?? 55);
        const cx = 360;
        const cy = 220;
        const r = 155;
        const minAngle = (mins / 60) * 360 - 90;
        const hourAngle = (((hBase % 12) + mins / 60) / 12) * 360 - 90;
        const rad = (deg: number) => (deg * Math.PI) / 180;

        return (
          <g>
            <circle cx={cx} cy={cy} r={r + 12} fill="#E0F2FE" stroke="#0284C7" strokeWidth={4} />
            <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" />
            {Array.from({ length: 60 }, (_, i) => {
              const isHour = i % 5 === 0;
              const a = rad(i * 6 - 90);
              const r1 = isHour ? r - 14 : r - 7;
              return (
                <line
                  key={i}
                  x1={cx + r1 * Math.cos(a)}
                  y1={cy + r1 * Math.sin(a)}
                  x2={cx + (r - 2) * Math.cos(a)}
                  y2={cy + (r - 2) * Math.sin(a)}
                  stroke={isHour ? '#0F172A' : '#94A3B8'}
                  strokeWidth={isHour ? 3 : 1.2}
                />
              );
            })}
            {Array.from({ length: 12 }, (_, i) => {
              const num = i + 1;
              const a = rad(num * 30 - 90);
              return (
                <text
                  key={num}
                  x={cx + (r - 34) * Math.cos(a)}
                  y={cy + (r - 34) * Math.sin(a) + 7}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize={20}
                  fontWeight="bold"
                >
                  {num}
                </text>
              );
            })}
            {/* 分针（细长天蓝） */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + 115 * Math.cos(rad(minAngle))}
              y2={cy + 115 * Math.sin(rad(minAngle))}
              stroke="#0284C7"
              strokeWidth={5}
              strokeLinecap="round"
            />
            {/* 时针（短粗珊瑚红） */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + 76 * Math.cos(rad(hourAngle))}
              y2={cy + 76 * Math.sin(rad(hourAngle))}
              stroke="#E11D48"
              strokeWidth={8}
              strokeLinecap="round"
            />
            <circle cx={cx} cy={cy} r={8} fill="#0F172A" />
          </g>
        );
      }

      case 'broken-ruler': {
        const s = Math.round(params.startMark ?? 2);
        const e = Math.max(s + 1, Math.round(params.endMark ?? 7));
        const len = e - s;
        const xForCm = (cm: number) => 60 + cm * 48;

        return (
          <g>
            {/* 上方被测量的铅笔 */}
            <g>
              <rect
                x={xForCm(s)}
                y={135}
                width={Math.max(20, len * 48 - 22)}
                height={32}
                fill="#F59E0B"
                stroke="#B45309"
                strokeWidth={2}
              />
              <polygon
                points={`${xForCm(e) - 22},135 ${xForCm(e)},151 ${xForCm(e) - 22},167`}
                fill="#FDE68A"
                stroke="#B45309"
                strokeWidth={2}
              />
              {/* 起点与终点红色对齐虚线 */}
              <line x1={xForCm(s)} y1={115} x2={xForCm(s)} y2={250} stroke="#E11D48" strokeWidth={2.5} strokeDasharray="5 4" />
              <line x1={xForCm(e)} y1={115} x2={xForCm(e)} y2={250} stroke="#E11D48" strokeWidth={2.5} strokeDasharray="5 4" />
            </g>

            {/* 跨格跳跃计数弧线 */}
            {Array.from({ length: len }, (_, idx) => {
              const x1 = xForCm(s + idx);
              const x2 = xForCm(s + idx + 1);
              const xm = (x1 + x2) / 2;
              return (
                <g key={idx}>
                  <path
                    d={`M ${x1} 230 Q ${xm} 198 ${x2} 230`}
                    fill="none"
                    stroke="#059669"
                    strokeWidth={2.5}
                  />
                  <text x={xm} y={205} textAnchor="middle" fill="#059669" fontSize={12} fontWeight="bold">
                    +1cm
                  </text>
                </g>
              );
            })}

            {/* 断了 0 刻度左头的木尺（从 1cm 附近锯齿断开） */}
            <path
              d="M 88 245 L 98 262 L 86 278 L 99 296 L 90 315 L 668 315 L 668 245 Z"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth={2.5}
            />
            {Array.from({ length: 12 }, (_, idx) => {
              const cm = idx + 1;
              const tx = xForCm(cm);
              return (
                <g key={cm}>
                  <line x1={tx} y1={245} x2={tx} y2={268} stroke="#78350F" strokeWidth={2.2} />
                  <text x={tx} y={295} textAnchor="middle" fill="#78350F" fontSize={16} fontWeight="bold">
                    {cm}
                  </text>
                </g>
              );
            })}
            <text x={360} y={375} textAnchor="middle" fill="#0F172A" fontSize={20} fontWeight="bold">
              共跨过 {len} 个大格：{e} - {s} = {len} 厘米（千万别直接读成 {e} 厘米哦！）
            </text>
          </g>
        );
      }

      case 'angle-magnifier': {
        const deg = Math.round(params.deg ?? 30);
        const arm = params.armLen ?? 1.2;
        const zoom = params.zoom ?? 1.0;
        const vx = 190;
        const vy = 320;
        const baseLen = 135 * arm * Math.min(1.45, 0.8 + (zoom - 1) * 0.35);
        const rad = (deg * Math.PI) / 180;
        const x2 = vx + baseLen * Math.cos(-rad);
        const y2 = vy + baseLen * Math.sin(-rad);
        const strokeW = 4 * zoom;
        const arcR = 56 * Math.min(1.6, zoom);
        const ax = vx + arcR * Math.cos(-rad);
        const ay = vy + arcR * Math.sin(-rad);

        return (
          <g>
            {/* 放大镜视觉圆框 */}
            {zoom > 1.05 && (
              <g>
                <circle
                  cx={vx + 70}
                  cy={vy - 55}
                  r={135}
                  fill="#E0F2FE"
                  fillOpacity={0.32}
                  stroke="#0284C7"
                  strokeWidth={5}
                />
                <text x={vx + 70} y={vy - 168} textAnchor="middle" fill="#0369A1" fontSize={14} fontWeight="bold">
                  🔍 {zoom.toFixed(1)} 倍放大镜观察中
                </text>
              </g>
            )}

            {/* 两条射线边 */}
            <line
              x1={vx}
              y1={vy}
              x2={vx + baseLen}
              y2={vy}
              stroke="#0284C7"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            <line
              x1={vx}
              y1={vy}
              x2={x2}
              y2={y2}
              stroke="#0284C7"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />

            {/* 角度圆弧与恒定度数标签 */}
            <path
              d={`M ${vx + arcR} ${vy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}`}
              fill="none"
              stroke="#E11D48"
              strokeWidth={3.5}
            />
            <circle cx={vx} cy={vy} r={6} fill="#0F172A" />
            <text
              x={vx + arcR + 28}
              y={vy - 18}
              fill="#E11D48"
              fontSize={24}
              fontWeight="bold"
            >
              {deg}°（度数不变！）
            </text>
          </g>
        );
      }

      case 'venn-circles': {
        const a = Math.round(params.groupA ?? 7);
        const b = Math.round(params.groupB ?? 6);
        const both = Math.min(Math.min(a, b), Math.round(params.both ?? 3));
        const onlyA = a - both;
        const onlyB = b - both;

        return (
          <g>
            <circle cx={275} cy={210} r={135} fill="#38BDF8" fillOpacity={0.25} stroke="#0284C7" strokeWidth={3} />
            <circle cx={445} cy={210} r={135} fill="#FACC15" fillOpacity={0.25} stroke="#D97706" strokeWidth={3} />

            <text x={205} y={108} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight="bold">
              只报美术：{onlyA}人
            </text>
            <text x={360} y={108} textAnchor="middle" fill="#059669" fontSize={15} fontWeight="bold">
              两项都报：{both}人
            </text>
            <text x={515} y={108} textAnchor="middle" fill="#B45309" fontSize={15} fontWeight="bold">
              只报音乐：{onlyB}人
            </text>

            {/* 只在 A 的小圆点 */}
            {Array.from({ length: onlyA }, (_, i) => (
              <circle
                key={`oa-${i}`}
                cx={180 + (i % 3) * 32}
                cy={165 + Math.floor(i / 3) * 36}
                r={11}
                fill="#0284C7"
              />
            ))}
            {/* 重叠区 both 的小圆点 */}
            {Array.from({ length: both }, (_, i) => (
              <circle
                key={`bo-${i}`}
                cx={344 + (i % 2) * 32}
                cy={165 + Math.floor(i / 2) * 36}
                r={12}
                fill="#10B981"
                stroke="#FFF"
                strokeWidth={2}
              />
            ))}
            {/* 只在 B 的小圆点 */}
            {Array.from({ length: onlyB }, (_, i) => (
              <circle
                key={`ob-${i}`}
                cx={478 + (i % 3) * 32}
                cy={165 + Math.floor(i / 3) * 36}
                r={11}
                fill="#D97706"
              />
            ))}

            <text x={360} y={398} textAnchor="middle" fill="#0F172A" fontSize={18} fontWeight="bold">
              全班实际人数 = {onlyA} + {both} + {onlyB} = {a} + {b} - {both} = {a + b - both} 人
            </text>
          </g>
        );
      }

      case 'chicken-rabbit': {
        const heads = Math.round(params.heads ?? 8);
        const rabbits = Math.min(heads, Math.round(params.rabbits ?? 3));
        const lift = Math.round(params.liftLegs ?? 0);

        return (
          <g>
            {Array.from({ length: heads }, (_, idx) => {
              const isRabbit = idx < rabbits;
              const col = idx % 6;
              const row = Math.floor(idx / 6);
              const x = 65 + col * 105;
              const y = 70 + row * 155;
              const origLegs = isRabbit ? 4 : 2;
              const groundLegs = Math.max(0, origLegs - lift);

              return (
                <g key={idx} transform={`translate(${x}, ${y})`}>
                  <rect
                    width={84}
                    height={92}
                    rx={16}
                    fill={isRabbit ? '#FEF2F2' : '#FEFCE8'}
                    stroke={isRabbit ? '#FB7185' : '#FACC15'}
                    strokeWidth={2}
                  />
                  <text x={42} y={40} textAnchor="middle" fontSize={28}>
                    {isRabbit ? '🐰' : '🐥'}
                  </text>
                  <text x={42} y={64} textAnchor="middle" fill="#475569" fontSize={11} fontWeight="bold">
                    {groundLegs === 0 ? 'sitting' : groundLegs === 1 ? '1 leg' : `${groundLegs} legs`}
                  </text>
                  {/* 接地腿竖棍可视化 */}
                  {Array.from({ length: groundLegs }, (__, lIdx) => (
                    <line
                      key={lIdx}
                      x1={20 + lIdx * 15}
                      y1={92}
                      x2={20 + lIdx * 15}
                      y2={118}
                      stroke="#E11D48"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              );
            })}
            <text x={360} y={415} textAnchor="middle" fill="#0F172A" fontSize={16.5} fontWeight="bold">
              {lift === 2
                ? `The chickens are sitting. ${rabbits * 2} legs down ÷ 2 = ${rabbits} ${rabbits === 1 ? 'rabbit' : 'rabbits'}`
                : '👉 Now set Legs lifted to 2 and see who is still standing.'}
            </text>
          </g>
        );
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-3.5 sm:p-5 flex flex-col gap-3">
      <div className="min-h-[42px] px-4 py-2 rounded-2xl bg-slate-900 text-amber-300 font-mono font-bold text-sm sm:text-base flex items-center justify-between gap-2">
        <span>{renderHeader()}</span>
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
          {renderSvg()}
        </svg>
      </div>
    </div>
  );
};
