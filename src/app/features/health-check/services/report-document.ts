import type { jsPDF } from 'jspdf';

import type { HealthCheckResult } from '../../../../shared/utils/health-check-scoring';

export interface Report {
  readonly firstName: string;
  readonly lastName: string;
  readonly jobTitle: string;
  readonly council: string;
  readonly date: string;
  readonly result: HealthCheckResult;
}

type Colour = readonly [number, number, number];

// Points on an A4 page.
const WIDTH = 595;
const MARGIN = 48;
const CONTENT = WIDTH - 2 * MARGIN;
const BOTTOM = 785;

const INK: Colour = [27, 35, 45];
const MUTED: Colour = [92, 102, 114];
const LINE: Colour = [231, 233, 236];
const YELLOW: Colour = [253, 216, 0];
const GREY: Colour = [246, 246, 244];
const TRACK: Colour = [241, 242, 244];

const LOGO_WIDTH = 110;
const LOGO_RATIO = 0.2472;
const MOST_STRENGTHS = 6;

/** Draws the approved two-page report. Long answers can push the last panel to a third page. */
export function drawReport(pdf: jsPDF, report: Report, logo: Uint8Array | null): void {
  const { result } = report;
  const strengths = strengthsToShow(result);
  /** Where the next line goes. */
  let y = 0;
  let page = 0;

  const font = (size: number, colour: Colour, weight: 'normal' | 'bold' = 'normal') => {
    pdf.setFont('helvetica', weight);
    pdf.setFontSize(size);
    pdf.setTextColor(...colour);
  };
  const wrap = (text: string, width: number): string[] => pdf.splitTextToSize(text, width);
  const heading = (text: string) => {
    font(14, INK, 'bold');
    pdf.text(text, MARGIN, y);
  };
  const panel = (top: number, height: number, colour: Colour, radius: number, width = CONTENT) => {
    pdf.setFillColor(...colour);
    pdf.roundedRect(MARGIN, top, width, height, radius, radius, 'F');
  };

  const startPage = () => {
    page += 1;
    if (page > 1) {
      pdf.addPage();
    }
    pdf.setFillColor(...YELLOW);
    pdf.rect(0, 0, WIDTH, 8, 'F');
    if (logo) {
      pdf.addImage(logo, 'PNG', MARGIN, 30, LOGO_WIDTH, LOGO_WIDTH * LOGO_RATIO);
    }
    font(9, MUTED);
    pdf.text(`Booking Health Check  ·  page ${page}`, WIDTH - MARGIN, 44, { align: 'right' });
  };

  const endPage = () => {
    pdf.setDrawColor(...LINE);
    pdf.line(MARGIN, 800, WIDTH - MARGIN, 800);
    font(8.5, MUTED);
    pdf.text(
      `A self-assessment based on your answers on ${report.date}. It is not an audit.`,
      MARGIN,
      816,
    );
    pdf.text('optimogov.com', WIDTH - MARGIN, 816, { align: 'right' });
  };

  const drawTitle = () => {
    y = 104;
    font(26, INK, 'bold');
    pdf.text('Your Booking Health Check', MARGIN, y);
    y += 22;
    font(11, MUTED);
    const role = report.jobTitle ? `, ${report.jobTitle}` : '';
    pdf.text(
      `Prepared for ${report.firstName} ${report.lastName}${role}  ·  ${report.council}`,
      MARGIN,
      y,
    );
  };

  const drawScore = () => {
    const { band, score } = result;
    y += 34;
    panel(y, 120, GREY, 12);
    font(54, INK, 'bold');
    pdf.text(String(score), MARGIN + 24, y + 72);
    const scoreWidth = pdf.getTextWidth(String(score));
    font(12, MUTED);
    pdf.text('out of 100', MARGIN + 28 + scoreWidth, y + 72);

    pdf.setFillColor(...YELLOW);
    const labelWidth = pdf.getTextWidth(band.name) * 1.1 + 22;
    pdf.roundedRect(MARGIN + 24, y + 86, labelWidth, 20, 10, 10, 'F');
    font(10, INK, 'bold');
    pdf.text(band.name, MARGIN + 35, y + 100);

    pdf.setFontSize(14);
    const title = wrap(band.title, 250);
    pdf.text(title, MARGIN + 230, y + 40);
    font(10.5, MUTED);
    pdf.text(wrap(band.message, 250), MARGIN + 230, y + 44 + title.length * 17);
    y += 152;
  };

  const drawCategories = () => {
    heading('Your three areas');
    y += 16;
    for (const { name, score } of result.categories) {
      y += 20;
      font(10.5, INK);
      pdf.text(name, MARGIN, y);
      font(10.5, INK, 'bold');
      pdf.text(`${score}%`, WIDTH - MARGIN, y, { align: 'right' });
      y += 8;
      panel(y, 7, TRACK, 3.5);
      if (score > 0) {
        panel(y, 7, YELLOW, 3.5, (CONTENT * score) / 100);
      }
      y += 6;
    }
  };

  const drawQuickWins = () => {
    y += 40;
    heading('Your three quick wins');
    y += 10;
    const wins = result.quickWins.length
      ? result.quickWins
      : [{ title: 'Keep it up', text: 'Every area scored top marks.' }];
    wins.forEach((win, index) => {
      y += 22;
      pdf.setFillColor(...YELLOW);
      pdf.circle(MARGIN + 11, y - 4, 11, 'F');
      font(11, INK, 'bold');
      pdf.text(String(index + 1), MARGIN + 11, y, { align: 'center' });
      pdf.text(win.title, MARGIN + 32, y);
      const lines = wrap(win.text, CONTENT - 32);
      font(10.5, MUTED);
      pdf.text(lines, MARGIN + 32, y + 16);
      y += 16 + lines.length * 13;
    });
  };

  const drawPeers = () => {
    if (!result.peers.length) {
      return;
    }
    y += 26;
    heading('How councils compare');
    for (const peer of result.peers) {
      y += 24;
      font(16, INK, 'bold');
      pdf.text(peer.value, MARGIN, y);
      const lines = wrap(peer.text, CONTENT - 90);
      font(10.5, MUTED);
      pdf.text(lines, MARGIN + 90, y - 4);
      y += lines.length * 13;
    }
  };

  const strengthsHeight = () => {
    font(10.5, MUTED);
    return strengths.reduce(
      (height, text) => height + 4 + wrap(text, CONTENT - 18).length * 13,
      30,
    );
  };

  const drawStrengths = () => {
    heading("What's working well");
    font(10.5, MUTED);
    for (const text of strengths) {
      const lines = wrap(text, CONTENT - 18);
      y += 17;
      pdf.setFillColor(...YELLOW);
      pdf.circle(MARGIN + 4, y - 3.5, 3, 'F');
      pdf.text(lines, MARGIN + 16, y);
      y += (lines.length - 1) * 13;
    }
  };

  const drawAnswers = () => {
    y = 104;
    font(18, INK, 'bold');
    pdf.text('Your answers', MARGIN, y);
    y += 8;
    for (const { question, answer } of result.answers) {
      font(9.5, INK);
      const asked = wrap(question.question, 300);
      const given = wrap(answer, 170);
      const top = y;
      y += Math.max(asked.length, given.length) * 12.5 + 12;
      pdf.setDrawColor(...LINE);
      pdf.line(MARGIN, top + 2, WIDTH - MARGIN, top + 2);
      pdf.text(asked, MARGIN, top + 16);
      font(9.5, MUTED);
      pdf.text(given, MARGIN + 320, top + 16);
    }
  };

  const drawInvitation = () => {
    y += 30;
    panel(y, 120, GREY, 12);
    font(15, INK, 'bold');
    pdf.text('See your quick wins working', MARGIN + 24, y + 34);
    font(10.5, MUTED);
    const text =
      'Book a demo and we will walk you through OptimoGov, set up with your own venues and fees. ' +
      '60+ local governments run their bookings on OptimoGov.';
    pdf.text(wrap(text, CONTENT - 48), MARGIN + 24, y + 54);
    font(11, INK, 'bold');
    pdf.text('optimogov.com/contact.html   ·   enquiry@optimogov.com', MARGIN + 24, y + 100);
  };

  startPage();
  drawTitle();
  drawScore();
  drawCategories();
  drawQuickWins();
  drawPeers();
  const strengthsFit = y + 36 + strengthsHeight() < BOTTOM;
  if (strengthsFit) {
    y += 36;
    drawStrengths();
  }
  endPage();

  startPage();
  drawAnswers();
  if (!strengthsFit) {
    y += 30;
    drawStrengths();
  }
  if (y + 160 > 790) {
    endPage();
    startPage();
    y = 80;
  }
  drawInvitation();
  endPage();
}

function strengthsToShow({ strengths }: HealthCheckResult): readonly string[] {
  if (!strengths.length) {
    return ['You have taken the first step by checking where you stand.'];
  }
  if (strengths.length <= MOST_STRENGTHS) {
    return strengths;
  }
  const shown = strengths.slice(0, MOST_STRENGTHS - 1);
  const more = strengths.length - shown.length;
  return [...shown, `Plus ${more} more areas working well, listed in your answers.`];
}
