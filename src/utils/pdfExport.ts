import { jsPDF } from 'jspdf';
import type {
  JobAnalysis,
  LearningRoadmap,
  ReadinessScoreReport,
  SkillGapReport,
  StudentProfile,
} from '../types/career';
import { buildPdfReportPayload } from './pdfReportData';

export function exportCareerReportPdf(params: {
  profile: StudentProfile;
  jobAnalysis: JobAnalysis;
  skillGap: SkillGapReport;
  readinessScore: ReadinessScoreReport;
  roadmap: LearningRoadmap | null;
  isSampleDemo: boolean;
}): string {
  const payload = buildPdfReportPayload(params);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  const addWrappedText = (
    text: string,
    opts: {
      fontSize?: number;
      bold?: boolean;
      color?: [number, number, number];
      indent?: number;
      lineGap?: number;
      afterGap?: number;
    } = {}
  ) => {
    const {
      fontSize = 10,
      bold = false,
      color = [30, 41, 59],
      indent = 0,
      lineGap = 14,
      afterGap = 4,
    } = opts;
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, maxWidth - indent) as string[];
    for (const line of lines) {
      ensureSpace(lineGap);
      doc.text(line, margin + indent, y);
      y += lineGap;
    }
    y += afterGap;
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 6;
    doc.setDrawColor(124, 58, 237);
    doc.setLineWidth(1.2);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
    addWrappedText(title, {
      fontSize: 13,
      bold: true,
      color: [15, 23, 42],
      lineGap: 16,
      afterGap: 6,
    });
  };

  // Top Header Banner
  doc.setFillColor(15, 22, 41);
  doc.rect(0, 0, pageWidth, 88, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(248, 250, 252);
  doc.text('CareerDecode AI', margin, 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(196, 181, 253);
  doc.text('Career Readiness & Personalized Learning Roadmap Report', margin, 54);
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Generated ${payload.generatedDateLabel}  ·  ${payload.modeLabel}`,
    margin,
    70
  );

  y = 112;

  // Student & Target Role Summary
  addSectionHeading('1. Student Profile & Target Role');
  addWrappedText(`Student: ${payload.studentSummary.name}`, { bold: true, fontSize: 10.5 });
  addWrappedText(`Academic Background: ${payload.studentSummary.academicInfo}`);
  addWrappedText(`Preferred Career Role: ${payload.studentSummary.preferredRole}`);
  addWrappedText(`Listed Technical Skills: ${payload.studentSummary.listedSkills}`);
  y += 4;
  addWrappedText(`Analyzed Role: ${payload.roleSummary.jobTitle}`, {
    bold: true,
    fontSize: 10.5,
  });
  addWrappedText(`Context: ${payload.roleSummary.companyOrContext}`);
  addWrappedText(`Role Summary: ${payload.roleSummary.roleExplanation}`);
  addWrappedText(`Experience Expected: ${payload.roleSummary.experienceRequirements}`);

  // Career Readiness Score
  addSectionHeading('2. Career Readiness Score');
  ensureSpace(64);
  doc.setFillColor(245, 243, 255);
  doc.setDrawColor(221, 214, 254);
  doc.roundedRect(margin, y, maxWidth, 56, 6, 6, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(91, 33, 182);
  doc.text(`${payload.readinessSummary.overallPercentage}%`, margin + 16, y + 34);
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(
    `Readiness Tier: ${payload.readinessSummary.readinessTier}`,
    margin + 84,
    y + 24
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${payload.readinessSummary.matchedRatioLabel} (${payload.readinessSummary.pointsLabel})`,
    margin + 84,
    y + 42
  );
  y += 70;

  for (const step of payload.readinessSummary.explanationSteps) {
    addWrappedText(`• ${step}`, { fontSize: 9.5, indent: 8, lineGap: 13, afterGap: 2 });
  }
  addWrappedText(`Note: ${payload.readinessSummary.disclaimer}`, {
    fontSize: 8.5,
    color: [100, 116, 139],
    afterGap: 8,
  });

  // Skill Gap Breakdown
  addSectionHeading('3. Skill Gap Breakdown');
  addWrappedText(
    `Matched Skills (${payload.skillGapSummary.matched.length}): ${
      payload.skillGapSummary.matched.join(', ') || 'None yet'
    }`,
    { color: [21, 128, 61] }
  );
  addWrappedText(
    `Missing Critical Skills (${payload.skillGapSummary.missingCritical.length}): ${
      payload.skillGapSummary.missingCritical.join(', ') || 'None'
    }`,
    { color: [185, 28, 28] }
  );
  addWrappedText(
    `Missing Important Skills (${payload.skillGapSummary.missingImportant.length}): ${
      payload.skillGapSummary.missingImportant.join(', ') || 'None'
    }`,
    { color: [180, 83, 9] }
  );
  addWrappedText(
    `Missing Nice-to-Have Skills (${payload.skillGapSummary.missingNiceToHave.length}): ${
      payload.skillGapSummary.missingNiceToHave.join(', ') || 'None'
    }`,
    { color: [71, 85, 105] }
  );
  if (payload.skillGapSummary.needsImprovement.length > 0) {
    addWrappedText(
      `Skills Needing Improvement / Soft Skills: ${payload.skillGapSummary.needsImprovement.join(', ')}`
    );
  }

  // Personalized Learning Roadmap
  addSectionHeading('4. Personalized Learning Roadmap');
  if (!payload.roadmapSummary.available) {
    addWrappedText(
      'No learning roadmap has been generated for this role yet. Generate a roadmap inside the CareerDecode AI workspace and re-export.',
      { color: [100, 116, 139] }
    );
  } else {
    addWrappedText(
      `Estimated Duration: ${payload.roadmapSummary.totalEstimatedDuration}  ·  Checklist Progress: ${payload.roadmapSummary.completedTasks}/${payload.roadmapSummary.totalTasks} tasks (${payload.roadmapSummary.completionPercentage}%)`,
      { bold: true, color: [91, 33, 182], afterGap: 8 }
    );

    for (const phase of payload.roadmapSummary.phases) {
      addWrappedText(phase.phaseLabel, {
        fontSize: 11.5,
        bold: true,
        color: [30, 27, 75],
        afterGap: 4,
      });

      for (const item of phase.items) {
        addWrappedText(
          `${item.skill}  [${item.priority} Priority · ${item.estimatedDuration}]`,
          { fontSize: 10.5, bold: true, color: [15, 23, 42], indent: 6, afterGap: 2 }
        );
        addWrappedText(`What to learn: ${item.whatToLearn}`, {
          fontSize: 9.5,
          indent: 12,
          lineGap: 13,
          afterGap: 2,
        });
        addWrappedText(`Mini-Project: ${item.miniProject}`, {
          fontSize: 9.5,
          indent: 12,
          lineGap: 13,
          afterGap: 2,
        });
        if (item.resources.length > 0) {
          addWrappedText(`Resources: ${item.resources.join(' | ')}`, {
            fontSize: 9,
            color: [71, 85, 105],
            indent: 12,
            lineGap: 12,
            afterGap: 2,
          });
        }
        for (const task of item.checklist) {
          const box = task.completed ? '[x]' : '[ ]';
          addWrappedText(`${box} ${task.text}`, {
            fontSize: 9,
            color: task.completed ? [21, 128, 61] : [51, 65, 85],
            indent: 16,
            lineGap: 12,
            afterGap: 1,
          });
        }
        y += 6;
      }
    }
  }

  // Footer page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `CareerDecode AI · Understand Opportunities. Discover Your Gaps. Build Your Future.`,
      margin,
      pageHeight - 24
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin - 52, pageHeight - 24);
  }

  const safeSlug = payload.roleSummary.jobTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 42);
  const filename = `careerdecode-${safeSlug || 'report'}.pdf`;
  doc.save(filename);
  return filename;
}
