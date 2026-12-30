import type {
  AllLearningProgress,
  ModuleLearningProgress,
  TopicModule,
} from '../types/sandbox';
import { createEmptyModuleProgress } from './storage';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/**
 * 导出单个知识点的详细可打印 HTML 温习讲义（家长可直接浏览器打开或 Cmd+P 打印为 A4 PDF）
 */
export function exportModuleHtmlReport(
  mod: TopicModule,
  progress: ModuleLearningProgress | undefined,
  learnerName: string
) {
  const prog = progress ?? createEmptyModuleProgress();
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const displayLearner = learnerName.trim() || 'Math explorer';

  const solvedCount = prog.solvedQuestIds.length;
  const totalQuests = mod.quests.length;
  const trapList = mod.traps;
  const firstPassCount = trapList.filter(
    (t) => prog.trapAttempts[t.id] && !prog.trapAttempts[t.id].fellIntoTrapOnFirstTry && prog.trapAttempts[t.id].isNowSolved
  ).length;
  const trappedButFixedCount = trapList.filter(
    (t) => prog.trapAttempts[t.id]?.fellIntoTrapOnFirstTry && prog.trapAttempts[t.id]?.isNowSolved
  ).length;

  const questCardsHtml = mod.quests
    .map((q) => {
      const done = prog.solvedQuestIds.includes(q.id);
      return `
        <div class="card ${done ? 'card-ok' : ''}">
          <div class="card-head">
            <span class="badge ${done ? 'badge-green' : 'badge-gray'}">${done ? 'Done' : 'To do'}</span>
            <strong>Challenge ${q.level}: ${escapeHtml(q.title)}</strong>
          </div>
          <p class="muted">Goal: ${escapeHtml(q.goalHint)}</p>
          <div class="insight">💡 <strong>Why it works:</strong> ${escapeHtml(q.plainExplanation)}</div>
        </div>
      `;
    })
    .join('');

  const pitfallsHtml = mod.pitfalls
    .map(
      (p) => `
      <div class="card">
        <div class="card-head">
          <span class="badge badge-amber">${escapeHtml(p.tag)}</span>
          <strong>${escapeHtml(p.title)}</strong>
        </div>
        <div class="compare-grid">
          <div class="wrong-box">❌ <strong>The mistake:</strong><br/>${escapeHtml(p.wrongHabit)}</div>
          <div class="right-box">✅ <strong>The right way:</strong><br/>${escapeHtml(p.rightUnderstanding)}</div>
        </div>
        <p class="example-box">📖 <strong>Example:</strong> ${escapeHtml(p.exampleCase)}</p>
      </div>
    `
    )
    .join('');

  const trapsHtml = mod.traps
    .map((t, idx) => {
      const attempt = prog.trapAttempts[t.id];
      const firstOpt = attempt ? t.options.find((o) => o.id === attempt.firstOptionId) : null;
      const correctOpt = t.options.find((o) => o.isCorrect);

      let statusBadge = '<span class="badge badge-gray">Not tried yet</span>';
      let diagnosisHtml = `<p class="muted">Go back to the lesson and try this question.</p>`;

      if (attempt) {
        if (!attempt.fellIntoTrapOnFirstTry && attempt.isNowSolved) {
          statusBadge = '<span class="badge badge-green">🛡️ Right on the first try</span>';
          diagnosisHtml = `
            <p><strong>First pick:</strong> ${escapeHtml(firstOpt ? `${firstOpt.id}. ${firstOpt.label}` : '')}</p>
            <div class="right-box">👏 <strong>Nice work:</strong> ${escapeHtml(firstOpt?.diagnosis ?? '')}</div>
          `;
        } else {
          statusBadge = '<span class="badge badge-red">⭐ Look at this again</span>';
          diagnosisHtml = `
            <div class="wrong-box">
              <strong>First pick:</strong> ${escapeHtml(firstOpt ? `${firstOpt.id}. ${firstOpt.label}` : '')}
              ${firstOpt?.trapTag ? ` (${escapeHtml(firstOpt.trapTag)})` : ''}<br/>
              <strong>Hint:</strong> ${escapeHtml(firstOpt?.diagnosis ?? '')}
            </div>
            <div class="right-box" style="margin-top:8px;">
              <strong>✅ Right answer:</strong> ${escapeHtml(correctOpt ? `${correctOpt.id}. ${correctOpt.label}` : '')}<br/>
              ${escapeHtml(correctOpt?.diagnosis ?? '')}
            </div>
          `;
        }
      }

      return `
        <div class="card">
          <div class="card-head">
            ${statusBadge}
            <strong>Question ${idx + 1}: ${escapeHtml(t.title)}</strong>
          </div>
          <p class="question-text">${escapeHtml(t.question)}</p>
          ${diagnosisHtml}
          <div class="shield-tip">🛡️ <strong>Remember:</strong> ${escapeHtml(t.shieldTip)}</div>
        </div>
      `;
    })
    .join('');

  const selfTestHtml = mod.traps
    .map(
      (t, idx) => `
      <div class="self-test-item">
        <p><strong>${idx + 1}. ${escapeHtml(t.question)}</strong></p>
        <ul>
          ${t.options.map((o) => `<li>□ ${escapeHtml(o.id)}. ${escapeHtml(o.label)}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>SparkSandbox review sheet - ${escapeHtml(mod.grade)} - ${escapeHtml(mod.title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #f6f5f0;
      color: #1e293b;
      margin: 0;
      padding: 24px;
      line-height: 1.65;
    }
    .sheet {
      max-width: 860px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 20px;
      padding: 32px 36px;
      box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
    }
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 18px;
      margin-bottom: 22px;
    }
    h1 { margin: 4px 0 6px; font-size: 24px; color: #0f172a; }
    h2 {
      font-size: 17px;
      color: #0f172a;
      margin: 26px 0 12px;
      padding-left: 10px;
      border-left: 4px solid #0284c7;
    }
    .meta { font-size: 13px; color: #64748b; }
    .print-btn {
      background: #0284c7;
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 10px 18px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .stats-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }
    .stat-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 14px;
      padding: 14px;
      text-align: center;
    }
    .stat-num { font-size: 22px; font-weight: 800; color: #0284c7; }
    .stat-label { font-size: 12px; color: #64748b; margin-top: 2px; }
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 12px;
      break-inside: avoid;
    }
    .card-ok { border-color: #86efac; background: #f0fdf433; }
    .card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 15px; }
    .badge {
      display: inline-block;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
    }
    .badge-green { background: #dcfce7; color: #166534; }
    .badge-amber { background: #fef3c7; color: #92400e; }
    .badge-red { background: #ffe4e6; color: #9f1239; }
    .badge-gray { background: #f1f5f9; color: #475569; }
    .compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 10px 0; }
    .wrong-box { background: #fff1f2; border: 1px solid #fecdd3; border-radius: 10px; padding: 10px 12px; font-size: 13px; }
    .right-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 10px 12px; font-size: 13px; }
    .example-box, .insight, .shield-tip {
      background: #f8fafc;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 13px;
      margin: 8px 0 0;
    }
    .shield-tip { background: #fffbeb; border: 1px solid #fde68a; }
    .question-text { font-size: 14px; font-weight: 600; color: #1e293b; margin: 8px 0; }
    .muted { color: #64748b; font-size: 13px; margin: 4px 0; }
    .summary-list { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 14px; padding: 14px 20px 14px 34px; margin: 0; font-size: 14px; }
    .self-test-item { border-bottom: 1px dashed #cbd5e1; padding: 10px 0; font-size: 13.5px; break-inside: avoid; }
    .self-test-item ul { list-style: none; padding-left: 8px; margin: 6px 0 0; }
    .self-test-item li { margin: 4px 0; }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { box-shadow: none; padding: 12px; max-width: 100%; }
      .print-btn { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="top-bar">
      <div>
        <div class="meta">SparkSandbox · Review sheet</div>
        <h1>${escapeHtml(mod.grade)} · ${escapeHtml(mod.title)}</h1>
        <div class="meta">For: <strong>${escapeHtml(displayLearner)}</strong> | Topic: ${escapeHtml(mod.chapter)} | Date: ${escapeHtml(dateStr)}</div>
      </div>
      <button class="print-btn" onclick="window.print()">🖨️ Print or save as PDF</button>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-num">${solvedCount} / ${totalQuests}</div>
        <div class="stat-label">Challenges done</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" style="color:#059669;">${firstPassCount}</div>
        <div class="stat-label">Right on the first try</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" style="color:#e11d48;">${trappedButFixedCount}</div>
        <div class="stat-label">Fixed after a mistake</div>
      </div>
    </div>

    <h2>1. Big ideas</h2>
    <ol class="summary-list">
      ${mod.summaryPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
    </ol>

    <h2>2. Challenges</h2>
    ${questCardsHtml}

    <h2>3. Mistakes to watch for</h2>
    ${pitfallsHtml}

    <h2>4. My tricky questions</h2>
    ${trapsHtml}

    <h2>5. Try again in 3 days (cover the answers above)</h2>
    ${selfTestHtml}
  </div>
</body>
</html>`;

  const safeTitle = mod.title.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '_');
  triggerFileDownload(
    `SparkSandbox_review_${mod.grade}_${safeTitle}.html`,
    html,
    'text/html;charset=utf-8'
  );
}

/**
 * 导出 Markdown 格式温习笔记（适合家长归档至 Notion / Obsidian / 备忘录）
 */
export function exportModuleMarkdownReport(
  mod: TopicModule,
  progress: ModuleLearningProgress | undefined,
  learnerName: string
) {
  const prog = progress ?? createEmptyModuleProgress();
  const displayLearner = learnerName.trim() || 'Math explorer';
  const dateStr = new Date().toLocaleDateString('en-US');

  const lines: string[] = [
    `# SparkSandbox review: ${mod.grade} · ${mod.title}`,
    ``,
    `- **For**: ${displayLearner}`,
    `- **Topic**: ${mod.grade} (${mod.chapter})`,
    `- **Date**: ${dateStr}`,
    `- **Challenges done**: ${prog.solvedQuestIds.length} / ${mod.quests.length}`,
    ``,
    `## 1. Big ideas`,
    ...mod.summaryPoints.map((pt, i) => `${i + 1}. ${pt}`),
    ``,
    `## 2. Mistakes to watch for`,
  ];

  mod.pitfalls.forEach((p, idx) => {
    lines.push(
      `### ${idx + 1}. [${p.tag}] ${p.title}`,
      `- ❌ **The mistake**: ${p.wrongHabit}`,
      `- ✅ **The right way**: ${p.rightUnderstanding}`,
      `- 📖 **Example**: ${p.exampleCase}`,
      ``
    );
  });

  lines.push(`## 3. Tricky questions`);
  mod.traps.forEach((t, idx) => {
    const attempt = prog.trapAttempts[t.id];
    const firstOpt = attempt ? t.options.find((o) => o.id === attempt.firstOptionId) : null;
    const correctOpt = t.options.find((o) => o.isCorrect);

    lines.push(`### Question ${idx + 1}: ${t.title}`);
    lines.push(`> **Question**: ${t.question}`);
    if (!attempt) {
      lines.push(`- **Status**: Not tried yet`);
    } else if (!attempt.fellIntoTrapOnFirstTry && attempt.isNowSolved) {
      lines.push(`- 🛡️ **Right on the first try**: \`${firstOpt?.id}. ${firstOpt?.label}\``);
      lines.push(`- **Why**: ${firstOpt?.diagnosis ?? ''}`);
    } else {
      lines.push(
        `- **⚠️ Look at this again**: first pick was \`${firstOpt?.id}. ${firstOpt?.label}\` ${firstOpt?.trapTag ? `(${firstOpt.trapTag})` : ''}`
      );
      lines.push(`- **Hint**: ${firstOpt?.diagnosis ?? ''}`);
      lines.push(`- **✅ Right answer**: \`${correctOpt?.id}. ${correctOpt?.label}\`. ${correctOpt?.diagnosis ?? ''}`);
    }
    lines.push(`- 🛡️ **Remember**: ${t.shieldTip}`, ``);
  });

  const safeTitle = mod.title.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '_');
  triggerFileDownload(
    `SparkSandbox_notes_${mod.grade}_${safeTitle}.md`,
    lines.join('\n'),
    'text/markdown;charset=utf-8'
  );
}

/**
 * 导出跨年级全部已学知识点的总成长档案 HTML 报告
 */
export function exportAllStudiedSummaryHtml(
  modules: TopicModule[],
  allProgress: AllLearningProgress,
  learnerName: string
) {
  const displayLearner = learnerName.trim() || 'Math explorer';
  const dateStr = new Date().toLocaleDateString('en-US');

  const studiedModules = modules.filter((m) => {
    const p = allProgress[m.id];
    return (
      p &&
      (p.solvedQuestIds.length > 0 ||
        Object.keys(p.trapAttempts).length > 0 ||
        p.readPitfallIds.length > 0)
    );
  });

  const targetList = studiedModules.length > 0 ? studiedModules : [modules[0]];

  const sectionsHtml = targetList
    .map((m) => {
      const p = allProgress[m.id] ?? createEmptyModuleProgress();
      const trappedItems = m.traps.filter((t) => p.trapAttempts[t.id]?.fellIntoTrapOnFirstTry);
      return `
        <div style="border:1px solid #cbd5e1;border-radius:16px;padding:20px;margin-bottom:18px;break-inside:avoid;">
          <div style="font-size:12px;color:#0284c7;font-weight:700;">${escapeHtml(m.grade)} · ${escapeHtml(m.chapter)}</div>
          <h2 style="margin:4px 0 10px;font-size:19px;">${escapeHtml(m.title)}</h2>
          <p style="font-size:13px;color:#475569;margin:0 0 10px;">
            Challenges done: <strong>${p.solvedQuestIds.length}/${m.quests.length}</strong> | 
            Questions tried: <strong>${Object.keys(p.trapAttempts).length}/${m.traps.length}</strong> | 
            To look at again: <strong style="color:#e11d48;">${trappedItems.length}</strong>
          </p>
          <div style="background:#f8fafc;border-radius:10px;padding:10px 14px;font-size:13px;">
            <strong>Big ideas:</strong>
            <ul style="margin:6px 0 0;padding-left:18px;">
              ${m.summaryPoints.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
          ${
            trappedItems.length > 0
              ? `<div style="background:#fff1f2;border:1px solid #fecdd3;border-radius:10px;padding:10px 14px;font-size:13px;margin-top:10px;">
                  <strong>⭐ Look at these again:</strong>
                  <ul style="margin:6px 0 0;padding-left:18px;">
                    ${trappedItems
                      .map((t) => {
                        const att = p.trapAttempts[t.id];
                        const wrongOpt = t.options.find((o) => o.id === att.firstOptionId);
                        return `<li><strong>${escapeHtml(t.title)}</strong>: first pick was “${escapeHtml(wrongOpt?.label ?? '')}”. Remember: ${escapeHtml(t.shieldTip)}</li>`;
                      })
                      .join('')}
                  </ul>
                </div>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>SparkSandbox report - ${escapeHtml(displayLearner)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background:#f6f5f0; color:#1e293b; padding:24px; line-height:1.6; }
    .wrap { max-width:860px; margin:0 auto; background:#fff; border-radius:20px; padding:32px; }
    @media print { body { background:#fff; padding:0; } .no-print { display:none; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #e2e8f0;padding-bottom:16px;margin-bottom:20px;">
      <div>
        <h1 style="margin:0;font-size:24px;">SparkSandbox · Report on all lessons</h1>
        <div style="font-size:13px;color:#64748b;margin-top:4px;">For: ${escapeHtml(displayLearner)} | Lessons started: ${studiedModules.length} | Date: ${escapeHtml(dateStr)}</div>
      </div>
      <button class="no-print" onclick="window.print()" style="background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer;">🖨️ Print</button>
    </div>
    ${sectionsHtml}
  </div>
</body>
</html>`;

  triggerFileDownload(`SparkSandbox_report_${displayLearner}.html`, html, 'text/html;charset=utf-8');
}
