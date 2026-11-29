import { jsPDF } from 'jspdf';
import { formatDate, parseJson } from './format';

const clean = (value = '') =>
  String(value)
    .replace(/₹/g, 'Rs. ')
    .replace(/[–—]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•/g, '-')
    .replace(/[^\x00-\x7F]/g, '');

export const downloadResumePdf = ({ profile, resume }) => {
  if (!resume) throw new Error('No resume selected.');

  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (height) => {
    if (y + height > pageHeight - margin - 24) {
      doc.addPage();
      y = margin;
    }
  };

  const addText = (text, { size = 10, style = 'normal', color = [51, 65, 85], lineHeight = 1.45, gap = 8 } = {}) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(clean(text), contentWidth);
    const height = lines.length * size * lineHeight;
    ensureSpace(height + gap);
    doc.text(lines, margin, y);
    y += height + gap;
  };

  const addSection = (title) => {
    ensureSpace(34);
    y += 6;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(217, 119, 6);
    doc.text(clean(title.toUpperCase()), margin, y);
    y += 16;
  };

  const experience = parseJson(resume.experienceJson || resume.experience, []);
  const education = parseJson(resume.educationJson || resume.education, []);
  const skills = parseJson(resume.skillsJson || resume.skills, []);
  const certifications = parseJson(resume.certificationsJson || resume.certifications, []);

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 112, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(clean(profile?.user?.name || 'Veteran Professional'), margin, 48);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(251, 191, 36);
  doc.text(clean(resume.title || 'Civilian Career Resume'), margin, 66);
  doc.setTextColor(203, 213, 225);
  doc.setFontSize(8.5);
  const contact = [profile?.location, profile?.rank, profile?.corps].filter(Boolean).map(clean).join('  |  ');
  doc.text(contact || 'Arambh demo resume', margin, 82);
  doc.text('Generated from the Arambh demo platform - fictional profile data', margin, 96);
  y = 138;

  if (resume.summary) {
    addSection('Professional summary');
    addText(resume.summary, { size: 9.5, color: [51, 65, 85], gap: 4 });
  }

  if (skills.length) {
    addSection('Core skills');
    addText(skills.map((s) => (typeof s === 'string' ? s : s.name)).filter(Boolean).join('  •  '), {
      size: 9.5,
      color: [30, 41, 59],
      gap: 4,
    });
  }

  if (experience.length) {
    addSection('Professional experience');
    experience.forEach((item) => {
      ensureSpace(44);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(clean(item.role || 'Role'), margin, y);
      y += 13;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      const meta = [item.organization, item.period, item.location].filter(Boolean).map(clean).join('  |  ');
      doc.text(meta, margin, y);
      y += 14;
      (item.highlights || []).forEach((highlight) => {
        const lines = doc.splitTextToSize(clean(highlight), contentWidth - 14);
        const height = lines.length * 9 * 1.4;
        ensureSpace(height + 6);
        doc.setFillColor(217, 119, 6);
        doc.circle(margin + 2, y - 2.5, 1.5, 'F');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        doc.text(lines, margin + 12, y);
        y += height + 5;
      });
      y += 6;
    });
  }

  if (education.length) {
    addSection('Education');
    education.forEach((item) => {
      ensureSpace(30);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(clean(item.degree || 'Programme'), margin, y);
      y += 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(clean([item.institution, item.year].filter(Boolean).join('  |  ')), margin, y);
      y += 16;
    });
  }

  if (certifications.length) {
    addSection('Certifications');
    certifications.forEach((item) => {
      addText(typeof item === 'string' ? item : item.name || '', { size: 9, gap: 3 });
    });
  }

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Arambh demo resume | Generated ${formatDate(new Date())} | Review before sharing | Page ${page} of ${pages}`,
      margin,
      pageHeight - 24
    );
  }

  const safeName = (profile?.user?.name || 'arambh-resume').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  doc.save(`${safeName}-resume.pdf`);
};
