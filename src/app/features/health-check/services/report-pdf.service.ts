import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import type { Report } from './report-document';

const LOGO = '/assets/images/brand/optimogov-logo-report.png';

/** Makes the PDF in the visitor's browser. The PDF library is only fetched when it is needed. */
@Injectable({ providedIn: 'root' })
export class ReportPdfService {
  private readonly http = inject(HttpClient);

  async download(report: Report): Promise<void> {
    const [{ jsPDF }, { drawReport }, logo] = await Promise.all([
      import('jspdf'),
      import('./report-document'),
      this.logo(),
    ]);
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
    drawReport(pdf, report, logo);
    const name = report.council.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await pdf.save(`Booking-Health-Check-${name || 'report'}.pdf`, { returnPromise: true });
  }

  /** The report is still useful without the logo. */
  private async logo(): Promise<Uint8Array | null> {
    try {
      return new Uint8Array(
        await firstValueFrom(this.http.get(LOGO, { responseType: 'arraybuffer' })),
      );
    } catch {
      return null;
    }
  }
}
