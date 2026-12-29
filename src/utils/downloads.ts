import { INSTITUTION, SAMPLE_DECO_QUESTIONS } from '../data/smuniData';
import type { LibraryResource } from '../types/smuni';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates a clean, printable HTML sample DECO exam + Optical Answer Sheet (OMR)
 * without exposing answer keys (respecting PDF page 8 security rule).
 */
export function downloadSampleSimulacro() {
  const questionsHtml = SAMPLE_DECO_QUESTIONS.map(
    (q) => `
    <div style="margin-bottom:20px;page-break-inside:avoid;">
      <p style="margin:0 0 6px;font-weight:700;color:#640101;font-size:13px;">
        Pregunta ${q.id} · ${q.subject} (${q.area})
      </p>
      ${q.context ? `<p style="margin:0 0 6px;font-size:13px;color:#333;background:#f8f6f4;padding:10px 12px;border-radius:4px;">${q.context}</p>` : ''}
      <p style="margin:0 0 8px;font-size:14px;color:#111;">${q.prompt}</p>
      <ul style="margin:0;padding-left:18px;font-size:13px;color:#222;line-height:1.6;">
        ${q.options.map((opt) => `<li><strong>${opt.letter})</strong> ${opt.text}</li>`).join('')}
      </ul>
    </div>`
  ).join('');

  const omrRows = SAMPLE_DECO_QUESTIONS.map(
    (q) => `
    <tr>
      <td style="padding:6px 10px;border:1px solid #d6d3d1;font-weight:600;text-align:center;">${String(q.id).padStart(2, '0')}</td>
      ${(['A', 'B', 'C', 'D', 'E'] as const)
        .map(
          (letter) =>
            `<td style="padding:6px 12px;border:1px solid #d6d3d1;text-align:center;">
              <span style="display:inline-block;width:22px;height:22px;line-height:20px;border:1.5px solid #640101;border-radius:9999px;font-size:11px;font-weight:600;color:#640101;">${letter}</span>
            </td>`
        )
        .join('')}
    </tr>`
  ).join('');

  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Simulacro DECO de Muestra — ${INSTITUTION.shortName}</title>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:780px;margin:32px auto;padding:0 24px;color:#1c1917;">
  <header style="border-bottom:3px solid #640101;padding-bottom:14px;margin-bottom:24px;">
    <h1 style="margin:0;font-size:22px;color:#640101;">${INSTITUTION.name}</h1>
    <p style="margin:4px 0 0;font-size:13px;color:#57534e;">
      Simulacro DECO de Muestra · ${INSTITUTION.cyclesLabel} · ${INSTITUTION.location}
    </p>
  </header>
  <p style="font-size:13px;color:#444;background:#fdf8ee;border:1px solid #f0dfb8;padding:10px 14px;border-radius:6px;margin-bottom:24px;">
    <strong>Material de muestra pública:</strong> Este cuadernillo no incluye las claves de respuesta. Para resolver en línea, obtener puntaje y desbloquear el solucionario comentado, ingresa al Aula Virtual de SMUNI.
  </p>
  <section>${questionsHtml}</section>
  <section style="margin-top:32px;page-break-before:always;">
    <h2 style="font-size:18px;color:#640101;border-bottom:2px solid #640101;padding-bottom:6px;">Cartilla Óptica OMR — Muestra</h2>
    <p style="font-size:13px;color:#57534e;">Apellidos y nombres: __________________________________________ &nbsp;&nbsp; DNI: ______________</p>
    <p style="font-size:12px;color:#57534e;">Rellena un solo círculo por pregunta. Esta cartilla sirve como referencia física.</p>
    <table style="border-collapse:collapse;width:100%;max-width:460px;margin-top:12px;">
      <thead>
        <tr style="background:#f8f2f2;">
          <th style="padding:8px;border:1px solid #d6d3d1;font-size:12px;">N.º</th>
          <th style="padding:8px;border:1px solid #d6d3d1;font-size:12px;">A</th>
          <th style="padding:8px;border:1px solid #d6d3d1;font-size:12px;">B</th>
          <th style="padding:8px;border:1px solid #d6d3d1;font-size:12px;">C</th>
          <th style="padding:8px;border:1px solid #d6d3d1;font-size:12px;">D</th>
          <th style="padding:8px;border:1px solid #d6d3d1;font-size:12px;">E</th>
        </tr>
      </thead>
      <tbody>${omrRows}</tbody>
    </table>
  </section>
  <footer style="margin-top:40px;padding-top:12px;border-top:1px solid #e7e5e4;font-size:12px;color:#78716c;">
    ${INSTITUTION.name} — «${INSTITUTION.closingMotto}»
  </footer>
</body>
</html>`;

  triggerDownload('SMUNI_Simulacro_DECO_Muestra_OMR.html', html, 'text/html;charset=utf-8');
}

export function downloadLibraryResource(resource: LibraryResource) {
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>${resource.title} — ${INSTITUTION.shortName}</title>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:740px;margin:32px auto;padding:0 24px;color:#1c1917;">
  <header style="border-bottom:3px solid #640101;padding-bottom:14px;margin-bottom:24px;">
    <p style="margin:0;font-size:12px;color:#640101;font-weight:700;">${INSTITUTION.name} · Biblioteca Digital</p>
    <h1 style="margin:6px 0 4px;font-size:22px;color:#1c1917;">${resource.title}</h1>
    <p style="margin:0;font-size:13px;color:#57534e;">
      ${resource.course} · ${resource.cycle} · ${resource.resourceType} · Versión ${resource.version}
    </p>
  </header>
  <p style="font-size:14px;line-height:1.6;color:#292524;">${resource.summary}</p>
  <h2 style="font-size:16px;color:#640101;margin-top:24px;">Contenidos incluidos</h2>
  <ul style="font-size:14px;line-height:1.7;color:#292524;">
    ${resource.samplePoints.map((pt) => `<li>${pt}</li>`).join('')}
  </ul>
  <p style="margin-top:28px;font-size:12px;color:#78716c;background:#f8f6f4;padding:12px;border-radius:6px;">
    Actualización registrada: ${resource.updatedAt}. Documento de vista previa de estructura del Aula Virtual SMUNI.
  </p>
</body>
</html>`;

  const safeName = resource.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_|_$/g, '');
  triggerDownload(`SMUNI_${safeName}.html`, html, 'text/html;charset=utf-8');
}
