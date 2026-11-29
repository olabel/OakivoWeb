import html2pdf from 'html2pdf.js';

export interface ExecutivePdfSection {
  heading: string;
  items: string[];
}

export interface ExecutivePdfBriefOptions {
  filename: string;
  badge: string;
  title: string;
  subtitle?: string;
  scoreLabel: string;
  scoreValue: string;
  statusLabel: string;
  metrics: { label: string; value: string }[];
  sections: ExecutivePdfSection[];
  footerNote?: string;
  isFr?: boolean;
}

const escapeHtmlText = (val: string): string =>
  String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export async function exportExecutiveBriefPdf(options: ExecutivePdfBriefOptions): Promise<void> {
  const {
    filename,
    badge,
    title,
    subtitle,
    scoreLabel,
    scoreValue,
    statusLabel,
    metrics,
    sections,
    footerNote,
    isFr = false
  } = options;

  const dateLabel = new Date().toLocaleDateString(isFr ? 'fr-CA' : 'en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-9999px';
  wrapper.style.top = '0';
  wrapper.style.width = '760px';
  wrapper.style.background = '#ffffff';
  wrapper.style.color = '#0f172a';
  wrapper.style.fontFamily = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  wrapper.style.padding = '32px 36px';
  wrapper.style.boxSizing = 'border-box';

  const metricsHtml = metrics
    .map(
      (m) => `
      <div style="flex:1;min-width:140px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;">
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;font-weight:700;">${escapeHtmlText(m.label)}</div>
        <div style="font-size:18px;font-weight:800;color:#0f172a;margin-top:4px;">${escapeHtmlText(m.value)}</div>
      </div>`
    )
    .join('');

  const sectionsHtml = sections
    .map(
      (sec) => `
      <div style="margin-top:18px;padding:14px 16px;border:1px solid #e2e8f0;border-radius:10px;background:#ffffff;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#0f5e4a;font-weight:700;margin-bottom:8px;">
          ${escapeHtmlText(sec.heading)}
        </div>
        <ul style="margin:0;padding-left:18px;font-size:12px;line-height:1.55;color:#334155;">
          ${sec.items.map((item) => `<li style="margin-bottom:5px;">${escapeHtmlText(item)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  wrapper.innerHTML = `
    <div style="border-bottom:2px solid #0f5e4a;padding-bottom:14px;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;">
      <div>
        <div style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#0f5e4a;">
          ${escapeHtmlText(badge)}
        </div>
        <h1 style="margin:6px 0 4px 0;font-size:22px;line-height:1.2;font-weight:800;color:#050807;">
          ${escapeHtmlText(title)}
        </h1>
        ${
          subtitle
            ? `<p style="margin:0;font-size:12px;line-height:1.45;color:#475569;">${escapeHtmlText(subtitle)}</p>`
            : ''
        }
      </div>
      <div style="text-align:right;font-size:11px;color:#475569;white-space:nowrap;">
        <div style="font-weight:800;color:#050807;">OAKIVO SOLUTIONS INC.</div>
        <div>Dieppe, NB · Canada</div>
        <div style="margin-top:2px;color:#64748b;">${escapeHtmlText(dateLabel)}</div>
      </div>
    </div>

    <div style="margin-top:18px;background:#070a09;color:#f7faf9;border-radius:12px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px;">
      <div>
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#23c694;font-weight:700;">
          ${escapeHtmlText(scoreLabel)}
        </div>
        <div style="font-size:13px;font-weight:600;color:#dffff1;margin-top:4px;">
          ${escapeHtmlText(statusLabel)}
        </div>
      </div>
      <div style="font-size:28px;font-weight:800;color:#23c694;font-family:monospace;">
        ${escapeHtmlText(scoreValue)}
      </div>
    </div>

    <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;">
      ${metricsHtml}
    </div>

    ${sectionsHtml}

    <div style="margin-top:22px;padding-top:12px;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#64748b;">
      <span>${escapeHtmlText(
        footerNote ||
          (isFr
            ? 'Document généré par la plateforme diagnostique Oakivo Solutions · https://www.oakivo.com'
            : 'Generated via Oakivo Solutions Diagnostic Platform · https://www.oakivo.com')
      )}</span>
      <span style="font-weight:700;color:#0f5e4a;">hello@oakivo.com</span>
    </div>
  `;

  document.body.appendChild(wrapper);
  try {
    await html2pdf()
      .set({
        margin: [8, 8, 8, 8],
        filename,
        image: { type: 'jpeg', quality: 0.96 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'letter', orientation: 'portrait' }
      })
      .from(wrapper)
      .save();
  } finally {
    if (wrapper.parentNode) {
      wrapper.parentNode.removeChild(wrapper);
    }
  }
}
