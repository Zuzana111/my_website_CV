"""Generate EN/CZ PDFs from Resume page data. Requires Node.js and reportlab.

Set PDF_FONT_DIR if Arial fonts are outside the macOS Supplemental directory.
"""
import json
import os
from pathlib import Path
import subprocess
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[1]


def load_content():
    # Evaluate only the typed data declaration, never the React page.
    script = r"""
const fs = require('fs'), ts = require('typescript'), vm = require('vm');
const text = fs.readFileSync('app/resume/page.tsx', 'utf8');
const start = text.indexOf('const resumeContent =');
const end = text.indexOf('\nfunction ResumeSection', start);
if (start < 0 || end < 0) throw new Error('Resume data declaration not found');
const js = ts.transpileModule(text.slice(start, end), {
  compilerOptions: { target: ts.ScriptTarget.ES2020 }
}).outputText;
console.log(JSON.stringify(vm.runInNewContext(js + '\nresumeContent')));
"""
    return json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True))


def generate(content, locale):
    styles = {}
    for name, font, size, leading in [
        ("body", "CV", 9.4, 13), ("name", "CV-Bold", 25, 30),
        ("title", "CV-Bold", 11, 15), ("heading", "CV-Bold", 12, 16),
        ("job", "CV-Bold", 10.2, 14), ("period", "CV", 8.5, 12),
        ("bullet", "CV", 9.4, 13),
    ]:
        styles[name] = ParagraphStyle(name, fontName=font, fontSize=size, leading=leading,
            spaceAfter=5, textColor=colors.HexColor("#40383d"))
    for name in ["heading", "title", "period"]:
        styles[name].textColor = colors.HexColor("#805c70")
    for name in ["heading", "job", "period"]:
        styles[name].keepWithNext = True
    styles["heading"].spaceBefore = 12
    styles["job"].spaceBefore = 7
    styles["bullet"].leftIndent = 10
    styles["bullet"].firstLineIndent = -8
    story = []

    def add(text, style="body"):
        story.append(Paragraph(text, styles[style]))

    def section(key):
        add(escape(content["sections"][key]), "heading")

    add(escape(content["name"]), "name")
    add(escape(content["title"]), "title")
    add("trnkovaz@gmail.com | +420 774 888 074<br/>linkedin.com/in/zuzana-s-sami | github.com/Zuzana111 | medium.com/@zuzanalabs")
    section("professionalSummary")
    add(escape(content["summary"]))
    section("coreSkills")
    for skill in content["skills"]:
        add(f'<b>{escape(skill["label"])}:</b> {escape(skill["value"])}')
    section("experience")
    for job in content["experience"]:
        add(escape(job["title"]), "job")
        add(escape(job["period"]), "period")
        if job.get("description"):
            add(f'<i>{escape(job["description"])}</i>')
        for bullet in job["bullets"]:
            add("• " + escape(bullet), "bullet")
    for key in ["education", "languages", "certifications"]:
        section(key)
        for item in content[key]:
            add(escape(item))
    section("interests")
    add(escape(" | ".join(content["interests"])))
    output = ROOT / "public" / ("resume.pdf" if locale == "en" else "resume-cs.pdf")

    def footer(canvas, document):
        canvas.setFont("CV", 8)
        canvas.setFillColor(colors.HexColor("#805c70"))
        canvas.drawRightString(A4[0] - 45, 25, str(document.page))

    SimpleDocTemplate(str(output), pagesize=A4, rightMargin=45, leftMargin=45,
        topMargin=38, bottomMargin=38, title=content["name"] + " - CV",
        author=content["name"]).build(story, onFirstPage=footer, onLaterPages=footer)
    print(output)


if __name__ == "__main__":
    fonts = Path(os.environ.get("PDF_FONT_DIR", "/System/Library/Fonts/Supplemental"))
    for name, file in [("CV", "Arial.ttf"), ("CV-Bold", "Arial Bold.ttf"), ("CV-Italic", "Arial Italic.ttf")]:
        pdfmetrics.registerFont(TTFont(name, str(fonts / file)))
    pdfmetrics.registerFontFamily("CV", normal="CV", bold="CV-Bold", italic="CV-Italic", boldItalic="CV-Bold")
    for locale, content in load_content().items():
        generate(content, locale)
