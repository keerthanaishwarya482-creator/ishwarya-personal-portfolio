import { profile } from '@/data/profile';
import { resumeDetails } from '@/data/resumeDetails';
import { jsPDF } from 'jspdf';

/** Generate a PDF from the same verified details shown in the resume preview. */
export function generateResumePdf() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const textColor = (r: number, g: number, b: number) => doc.setTextColor(r, g, b);
  const ensureSpace = (height: number) => {
    if (y + height > 282) {
      doc.addPage();
      y = 20;
    }
  };
  const sectionTitle = (title: string) => {
    ensureSpace(13);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    textColor(76, 29, 149);
    doc.text(title.toUpperCase(), margin, y);
    doc.setDrawColor(139, 92, 246);
    doc.setLineWidth(0.45);
    doc.line(margin, y + 1.8, pageWidth - margin, y + 1.8);
    y += 8;
  };
  const paragraph = (value: string, size = 9.2) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    textColor(55, 65, 81);
    const lines = doc.splitTextToSize(value, contentWidth) as string[];
    for (const line of lines) {
      ensureSpace(4.5);
      doc.text(line, margin, y);
      y += 4.5;
    }
    y += 1.5;
  };
  const bullet = (value: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    textColor(55, 65, 81);
    const lines = doc.splitTextToSize(`- ${value}`, contentWidth - 2) as string[];
    for (const line of lines) {
      ensureSpace(4.2);
      doc.text(line, margin + 1, y);
      y += 4.2;
    }
  };

  // Header band
  doc.setFillColor(5, 5, 16);
  doc.rect(0, 0, pageWidth, 52, 'F');
  doc.setFillColor(139, 92, 246);
  doc.rect(0, 50, pageWidth, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(23);
  textColor(248, 250, 252);
  doc.text(profile.name, margin, 17);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  textColor(196, 181, 253);
  doc.text(resumeDetails.title, margin, 25);
  doc.setFontSize(8);
  textColor(203, 213, 225);
  doc.text(profile.location, margin, 32);
  doc.text(profile.email, margin, 37);
  doc.setFontSize(7.5);
  doc.text('GitHub: ' + profile.socials.github, margin, 43);
  doc.text('LinkedIn: ' + profile.socials.linkedin, margin, 48);

  y = 62;
  sectionTitle('Career Objective');
  paragraph(resumeDetails.objective);

  sectionTitle('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  textColor(15, 23, 42);
  doc.text(resumeDetails.education.degree, margin, y);
  y += 5;
  paragraph(resumeDetails.education.institution, 9);
  paragraph(resumeDetails.education.status, 8.8);

  sectionTitle('Technical Skills');
  for (const group of resumeDetails.skills) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    textColor(55, 65, 81);
    const lines = doc.splitTextToSize(`${group.category}: ${group.items.join(', ')}`, contentWidth) as string[];
    for (const line of lines) {
      ensureSpace(4.3);
      doc.text(line, margin, y);
      y += 4.3;
    }
    y += 0.8;
  }
  y += 2;

  sectionTitle('Certifications');
  for (const item of resumeDetails.certifications) bullet(item);
  y += 2;

  sectionTitle('Projects');
  for (const project of resumeDetails.projects) {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    textColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(project.name, contentWidth) as string[];
    for (const line of titleLines) {
      ensureSpace(4.5);
      doc.text(line, margin, y);
      y += 4.5;
    }
    y += 1;
    for (const item of project.bullets) bullet(item);
    y += 3;
  }

  sectionTitle('Strengths');
  for (const item of resumeDetails.strengths) bullet(item);
  y += 2;

  sectionTitle('Career Interests');
  paragraph(resumeDetails.interests.join('  |  '), 9);

  doc.save(profile.resumeFileName);
}
