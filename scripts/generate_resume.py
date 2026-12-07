import io
import json
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from docx.text.run import Run
from PIL import Image, ImageDraw
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import Flowable, HRFlowable, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parent.parent
PROFILE_JSON = ROOT / "scripts" / "profile.generated.json"
OUT_DIR = ROOT / "public" / "documents"
OUT_DIR.mkdir(parents=True, exist_ok=True)

PDF_PATH = OUT_DIR / "Pawan_Kumar_Verma_Resume.pdf"
DOCX_PATH = OUT_DIR / "Pawan_Kumar_Verma_Resume.docx"

# Executive Single-Page Palette: Dark Navy headings + Crisp Black body text
NAVY = "#163A5F"
BLACK = "#111111"
CHARCOAL = "#3A3A3A"
DIVIDER = "#163A5F"
GMAIL_RED = "#C5221F"
LINKEDIN_BLUE = "#0A66C2"


def load_profile() -> dict:
    with PROFILE_JSON.open("r", encoding="utf-8") as f:
        return json.load(f)


def split_label_colon(text: str) -> str:
    if ":" in text:
        head, tail = text.split(":", 1)
        if len(head) <= 48:
            return f"<b>{head}:</b>{tail}"
    return text


def format_board_display(institution: str, board: str) -> str:
    if board.lower().startswith(institution.lower()):
        return board
    if board == "Central Board of Secondary Education (CBSE)":
        return f"{institution} — CBSE"
    if board == "Jharkhand Academic Council (JAC), Ranchi":
        return f"{institution} — JAC, Ranchi"
    return f"{institution} — {board}"


class HeaderContactBar(Flowable):
    """
    Vector-icon single-line header bar with clickable hit-targets covering
    BOTH the icon and label for Phone, E-mail, LinkedIn, and optional Portfolio.
    """

    def __init__(self, data: dict, content_width: float):
        super().__init__()
        self.data = data
        self.content_width = content_width
        self.height = 15
        self.width = content_width

    def wrap(self, availWidth, availHeight):
        return (self.content_width, self.height)

    def _draw_grad_cap(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setStrokeColor(HexColor(NAVY))
        c.setFillColor(HexColor(NAVY))
        c.setLineWidth(0.75)
        # Mortarboard diamond top
        p = c.beginPath()
        p.moveTo(x + s * 0.5, cy + s * 0.34)
        p.lineTo(x + s * 0.98, cy + s * 0.08)
        p.lineTo(x + s * 0.5, cy - s * 0.16)
        p.lineTo(x + s * 0.02, cy + s * 0.08)
        p.close()
        c.drawPath(p, stroke=0, fill=1)
        # Cap base
        p2 = c.beginPath()
        p2.moveTo(x + s * 0.22, cy - s * 0.07)
        p2.lineTo(x + s * 0.22, cy - s * 0.30)
        p2.lineTo(x + s * 0.50, cy - s * 0.40)
        p2.lineTo(x + s * 0.78, cy - s * 0.30)
        p2.lineTo(x + s * 0.78, cy - s * 0.07)
        c.drawPath(p2, stroke=1, fill=0)
        # Tassel
        c.line(x + s * 0.92, cy + s * 0.06, x + s * 0.92, cy - s * 0.28)
        c.restoreState()

    def _draw_phone(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setStrokeColor(HexColor(NAVY))
        c.setFillColor(HexColor(NAVY))
        c.setLineWidth(0.85)
        # Sleek handset body
        c.roundRect(x + s * 0.22, cy - s * 0.42, s * 0.56, s * 0.84, 1.3, stroke=1, fill=0)
        c.line(x + s * 0.38, cy - s * 0.30, x + s * 0.62, cy - s * 0.30)
        c.restoreState()

    def _draw_mail(self, c, x: float, cy: float, s: float):
        c.saveState()
        w_box = s * 0.96
        h_box = s * 0.72
        y0 = cy - h_box * 0.5
        c.setFillColor(HexColor("#FFFFFF"))
        c.setStrokeColor(HexColor(GMAIL_RED))
        c.setLineWidth(0.95)
        c.roundRect(x, y0, w_box, h_box, 1.2, stroke=1, fill=1)
        # Gmail-style M flap
        p = c.beginPath()
        p.moveTo(x + 0.5, y0 + h_box - 0.6)
        p.lineTo(x + w_box * 0.5, y0 + h_box * 0.36)
        p.lineTo(x + w_box - 0.5, y0 + h_box - 0.6)
        c.drawPath(p, stroke=1, fill=0)
        c.restoreState()

    def _draw_linkedin(self, c, x: float, cy: float, s: float):
        c.saveState()
        y0 = cy - s * 0.45
        c.setFillColor(HexColor(LINKEDIN_BLUE))
        c.roundRect(x, y0, s * 0.92, s * 0.92, 1.5, stroke=0, fill=1)
        c.setFillColor(HexColor("#FFFFFF"))
        c.setFont("Helvetica-Bold", 6.4)
        c.drawCentredString(x + s * 0.46, y0 + s * 0.21, "in")
        c.restoreState()

    def _draw_pin(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setFillColor(HexColor(NAVY))
        c.setStrokeColor(HexColor("#FFFFFF"))
        # Map pin teardrop
        cx = x + s * 0.48
        p = c.beginPath()
        p.moveTo(cx, cy - s * 0.44)
        p.lineTo(cx - s * 0.30, cy + s * 0.04)
        p.curveTo(cx - s * 0.36, cy + s * 0.42, cx + s * 0.36, cy + s * 0.42, cx + s * 0.30, cy + s * 0.04)
        p.close()
        c.drawPath(p, stroke=0, fill=1)
        c.setFillColor(HexColor("#FFFFFF"))
        c.circle(cx, cy + s * 0.12, s * 0.13, stroke=0, fill=1)
        c.restoreState()

    def _draw_briefcase(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setStrokeColor(HexColor(NAVY))
        c.setFillColor(HexColor("#FFFFFF"))
        c.setLineWidth(0.85)
        body_x = x + s * 0.08
        body_y = cy - s * 0.34
        body_w = s * 0.84
        body_h = s * 0.56
        # Handle
        c.roundRect(x + s * 0.32, body_y + body_h - 0.3, s * 0.36, s * 0.22, 0.8, stroke=1, fill=0)
        # Main bag
        c.roundRect(body_x, body_y, body_w, body_h, 1.1, stroke=1, fill=1)
        # Flap & clasp detail
        c.line(body_x, cy - s * 0.02, body_x + body_w, cy - s * 0.02)
        c.line(x + s * 0.50, cy - s * 0.02, x + s * 0.50, cy - s * 0.14)
        c.restoreState()

    def draw(self):
        c = self.canv
        p = self.data["personal"]
        contact = self.data["contact"]

        font_name = "Helvetica-Bold"
        font_size = 8.15
        icon_size = 8.6
        icon_gap = 3.0
        sep = "  |  "
        sep_width = stringWidth(sep, "Helvetica", font_size)

        items = [
            {"kind": "grad", "label": p.get("resumeHeadline") or p["headline"], "url": None, "color": BLACK, "bold": True},
            {"kind": "phone", "label": contact["phoneFormatted"], "url": f"tel:{contact['phoneUri']}", "color": NAVY, "bold": False},
            {"kind": "mail", "label": "E-mail", "url": f"mailto:{contact['email']}", "color": NAVY, "bold": True},
            {"kind": "linkedin", "label": "LinkedIn", "url": contact["linkedinUrl"], "color": NAVY, "bold": True},
        ]
        if contact.get("portfolioUrl"):
            items.append({"kind": "briefcase", "label": "Portfolio", "url": contact["portfolioUrl"], "color": NAVY, "bold": True})
        items.append({"kind": "pin", "label": contact["location"], "url": None, "color": BLACK, "bold": False})

        # Measure total width so the entire bar centers cleanly
        total_w = 0.0
        for idx, it in enumerate(items):
            fn = font_name if it["bold"] else "Helvetica"
            it["font"] = fn
            it["text_w"] = stringWidth(it["label"], fn, font_size)
            it["block_w"] = icon_size + icon_gap + it["text_w"]
            total_w += it["block_w"]
            if idx < len(items) - 1:
                total_w += sep_width

        # Scale down slightly if needed on narrow widths
        if total_w > self.content_width:
            scale = self.content_width / total_w
            font_size *= scale
            icon_size *= scale
            icon_gap *= scale
            sep_width = stringWidth(sep, "Helvetica", font_size)
            total_w = 0.0
            for idx, it in enumerate(items):
                it["text_w"] = stringWidth(it["label"], it["font"], font_size)
                it["block_w"] = icon_size + icon_gap + it["text_w"]
                total_w += it["block_w"]
                if idx < len(items) - 1:
                    total_w += sep_width

        cursor_x = (self.content_width - total_w) / 2.0
        baseline_y = 4.0
        center_y = baseline_y + 2.7

        for idx, it in enumerate(items):
            x_start = cursor_x
            if it["kind"] == "grad":
                self._draw_grad_cap(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "phone":
                self._draw_phone(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "mail":
                self._draw_mail(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "linkedin":
                self._draw_linkedin(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "briefcase":
                self._draw_briefcase(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "pin":
                self._draw_pin(c, cursor_x, center_y, icon_size)

            text_x = cursor_x + icon_size + icon_gap
            c.saveState()
            c.setFont(it["font"], font_size)
            c.setFillColor(HexColor(it["color"]))
            c.drawString(text_x, baseline_y, it["label"])

            if it["url"]:
                # Subtle underline under clickable text + full bounding box link over icon & label
                c.setStrokeColor(HexColor(it["color"]))
                c.setLineWidth(0.5)
                c.line(text_x, baseline_y - 1.2, text_x + it["text_w"], baseline_y - 1.2)
                c.linkURL(
                    it["url"],
                    (x_start - 1, 0, x_start + it["block_w"] + 1, self.height),
                    relative=1,
                )
            c.restoreState()

            cursor_x += it["block_w"]
            if idx < len(items) - 1:
                c.saveState()
                c.setFont("Helvetica", font_size)
                c.setFillColor(HexColor("#777777"))
                c.drawString(cursor_x, baseline_y, sep)
                c.restoreState()
                cursor_x += sep_width


def build_pdf(data: dict) -> None:
    doc = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=A4,
        leftMargin=12.5 * mm,
        rightMargin=12.5 * mm,
        topMargin=8.0 * mm,
        bottomMargin=7.5 * mm,
        title=f"{data['personal']['fullName']} - Resume",
        author=data["personal"]["fullName"],
        subject="BBA General Management ATS Resume",
    )

    content_w = A4[0] - 25.0 * mm

    styles = {
        "name": ParagraphStyle(
            "ResumeName",
            fontName="Helvetica-Bold",
            fontSize=17.5,
            leading=19.5,
            alignment=TA_CENTER,
            textColor=HexColor(NAVY),
            spaceAfter=2.5,
        ),
        "section": ParagraphStyle(
            "SectionHeading",
            fontName="Helvetica-Bold",
            fontSize=9.0,
            leading=10.5,
            alignment=TA_LEFT,
            textColor=HexColor(NAVY),
            spaceBefore=4.5,
            spaceAfter=1.2,
            keepWithNext=True,
        ),
        "body": ParagraphStyle(
            "BodyText",
            fontName="Helvetica",
            fontSize=8.0,
            leading=10.2,
            alignment=TA_JUSTIFY,
            textColor=HexColor(BLACK),
            spaceAfter=1.5,
        ),
        "bullet": ParagraphStyle(
            "BulletItem",
            fontName="Helvetica",
            fontSize=7.9,
            leading=10.0,
            alignment=TA_JUSTIFY,
            leftIndent=10,
            firstLineIndent=-7,
            textColor=HexColor(BLACK),
            spaceAfter=1.2,
        ),
        "proj_title": ParagraphStyle(
            "ProjectTitle",
            fontName="Helvetica-Bold",
            fontSize=8.75,
            leading=11.0,
            textColor=HexColor(BLACK),
            spaceBefore=2.5,
            spaceAfter=0.5,
            keepWithNext=True,
        ),
        "proj_sub": ParagraphStyle(
            "ProjectSub",
            fontName="Helvetica-Oblique",
            fontSize=8.0,
            leading=10.2,
            textColor=HexColor(CHARCOAL),
            spaceAfter=1.8,
            keepWithNext=True,
        ),
    }

    story = []
    p = data["personal"]

    story.append(Paragraph(p["fullName"].upper(), styles["name"]))
    story.append(HeaderContactBar(data, content_w))
    story.append(
        HRFlowable(
            width="100%",
            thickness=1.0,
            color=HexColor(DIVIDER),
            spaceBefore=2,
            spaceAfter=2.5,
        )
    )

    def add_section(title: str) -> None:
        story.append(Paragraph(title.upper(), styles["section"]))
        story.append(
            HRFlowable(
                width="100%",
                thickness=0.7,
                color=HexColor(DIVIDER),
                spaceBefore=0,
                spaceAfter=3.2,
            )
        )

    # 1. Professional Summary
    add_section("Professional Summary")
    story.append(Paragraph(p["resumeSummary"], styles["body"]))

    # 2. Core Skills & Competencies
    add_section("Core Skills & Competencies")
    for cat in data["skills"]:
        items_str = ", ".join(
            f"{i['name']} ({i['level']})" if i.get("level") else i["name"]
            for i in cat["items"]
        )
        story.append(
            Paragraph(
                f"•  <b>{cat['title']} ({cat['nature']}):</b> {items_str}",
                styles["bullet"],
            )
        )
    story.append(
        Paragraph(
            f"•  <b>Target Roles:</b> {', '.join(p['targetRoles'])}",
            styles["bullet"],
        )
    )

    # 3. Academic Projects
    add_section("Academic Projects")
    for proj in data["projects"]:
        guide_part = f"  |  Guide: {proj['guide']}" if proj.get("guide") else ""
        story.append(Paragraph(proj["title"], styles["proj_title"]))
        story.append(
            Paragraph(
                f"{proj['courseOrContext']}  |  {proj['institution']}{guide_part}",
                styles["proj_sub"],
            )
        )
        for bullet in proj["resumeBullets"]:
            story.append(Paragraph(f"•  {split_label_colon(bullet)}", styles["bullet"]))

    # 4. University-Level Leadership & Campaign Operations (separate from formal Work Experience)
    univ_lead = data.get("universityLeadership")
    if univ_lead:
        add_section("University-Level Leadership & Campaign Operations")
        for bullet in univ_lead.get("resumeBullets", []):
            story.append(Paragraph(f"•  {split_label_colon(bullet)}", styles["bullet"]))

    # 5. Leadership & Event Coordination (Co-Curricular Support Activity)
    add_section("Leadership & Event Coordination")
    for lead in data["leadership"]:
        story.append(
            Paragraph(
                f"•  <b>{lead['title']} — {lead['organization']}:</b> {lead['summary']}",
                styles["bullet"],
            )
        )
        story.append(
            Paragraph(
                f"•  <b>Core Competencies:</b> {', '.join(lead['competencies'])}",
                styles["bullet"],
            )
        )

    # 5. Education
    add_section("Education")
    for edu in data["education"]:
        spec = f" — {edu['specialization']}" if edu.get("specialization") else ""
        mode = f" ({edu['mode']})" if edu.get("mode") else ""
        inst_text = format_board_display(edu["institution"], edu["boardOrUniversity"])
        story.append(
            Paragraph(
                f"•  <b>{edu['degree']}{spec}{mode}</b> | {inst_text} ({edu['period']}) — "
                f"<b>{edu['scoreLabel']}: {edu['scoreValue']}</b> ({edu['divisionOrResult']})",
                styles["bullet"],
            )
        )
        if edu.get("coursework"):
            story.append(
                Paragraph(
                    f"•  <b>Relevant Coursework:</b> {', '.join(edu['coursework'])}",
                    styles["bullet"],
                )
            )

    # 6. Certifications (only when verified)
    verified_certs = [x for x in data.get("certifications", []) if x.get("verified")]
    if verified_certs:
        add_section("Certifications")
        for cert in verified_certs:
            date_part = f" ({cert['completionDate']})" if cert.get("completionDate") else ""
            if cert.get("credentialUrl"):
                cert_html = (
                    f"•  <b>{cert['name']}</b> — {cert['issuer']}{date_part}  |  "
                    f"<a href='{cert['credentialUrl']}' color='{NAVY}'><u>Credential</u></a>"
                )
            else:
                cert_html = f"•  <b>{cert['name']}</b> — {cert['issuer']}{date_part}"
            story.append(Paragraph(cert_html, styles["bullet"]))

    # 7. Languages & Hobbies & Interests
    verified_langs = [x for x in data.get("languages", []) if x.get("verified")]
    verified_hobbies = [x["name"] for x in data.get("hobbies", []) if x.get("verified")] or [
        "Reading Books",
        "Listening to Music",
        "Travelling & Exploring New Places",
        "Personal Learning & Development",
    ]
    if verified_langs or verified_hobbies:
        add_section("Languages & Interests")
        if verified_langs:
            lang_line = "  |  ".join(f"<b>{l['language']}</b> — {l['proficiency']}" for l in verified_langs)
            story.append(Paragraph(f"•  {lang_line}", styles["bullet"]))
        if verified_hobbies:
            hob_str = "  |  ".join(verified_hobbies)
            story.append(Paragraph(f"•  <b>Hobbies & Interests:</b> {hob_str}", styles["bullet"]))

    doc.build(story)
    print(f"Generated 1-page justified PDF resume with vector icons & embedded links: {PDF_PATH}")


def _pil_icon_bytes(kind: str) -> io.BytesIO:
    """Create crisp 64x64 transparent RGBA inline icons for DOCX header."""
    im = Image.new("RGBA", (64, 64), (255, 255, 255, 0))
    d = ImageDraw.Draw(im)
    navy_rgba = (22, 58, 95, 255)
    if kind == "grad":
        d.polygon([(32, 10), (60, 26), (32, 42), (4, 26)], fill=navy_rgba)
        d.polygon([(14, 34), (32, 45), (50, 34), (50, 48), (32, 56), (14, 48)], fill=navy_rgba)
        d.line([(56, 26), (56, 52)], fill=navy_rgba, width=4)
    elif kind == "phone":
        d.rounded_rectangle([16, 6, 48, 58], radius=8, outline=navy_rgba, width=5)
        d.line([(26, 48), (38, 48)], fill=navy_rgba, width=4)
    elif kind == "mail":
        d.rounded_rectangle([4, 12, 60, 52], radius=6, fill=(255, 255, 255, 255), outline=(197, 34, 31, 255), width=5)
        d.line([(8, 16), (32, 36), (56, 16)], fill=(197, 34, 31, 255), width=5)
    elif kind == "linkedin":
        d.rounded_rectangle([4, 4, 60, 60], radius=10, fill=(10, 102, 194, 255))
        d.rectangle([14, 26, 22, 50], fill=(255, 255, 255, 255))
        d.ellipse([13, 13, 23, 23], fill=(255, 255, 255, 255))
        d.rectangle([28, 26, 36, 50], fill=(255, 255, 255, 255))
        d.pieslice([28, 24, 52, 46], 180, 360, fill=(255, 255, 255, 255))
        d.rectangle([44, 34, 52, 50], fill=(255, 255, 255, 255))
    elif kind == "pin":
        d.ellipse([14, 6, 50, 42], fill=navy_rgba)
        d.polygon([(15, 28), (49, 28), (32, 58)], fill=navy_rgba)
        d.ellipse([24, 16, 40, 32], fill=(255, 255, 255, 255))
    elif kind == "briefcase":
        d.rounded_rectangle([20, 8, 44, 24], radius=4, outline=navy_rgba, width=5)
        d.rounded_rectangle([6, 18, 58, 56], radius=6, fill=(255, 255, 255, 255), outline=navy_rgba, width=5)
        d.line([(6, 35), (58, 35)], fill=navy_rgba, width=4)
        d.line([(32, 35), (32, 42)], fill=navy_rgba, width=5)
    buf = io.BytesIO()
    im.save(buf, format="PNG")
    buf.seek(0)
    return buf


def set_paragraph_bottom_border(paragraph, color_hex: str = "163A5F", sz: str = "6"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), sz)
    bottom.set(qn("w:space"), "2")
    bottom.set(qn("w:color"), color_hex)
    pBdr.append(bottom)
    pPr.append(pBdr)


def add_docx_hyperlink(paragraph, url: str, text: str, icon_kind: str | None = None, font_size_pt: float = 8.2):
    part = paragraph.part
    r_id = part.relate_to(url, RT.HYPERLINK, is_external=True)

    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)

    if icon_kind:
        icon_el = OxmlElement("w:r")
        hyperlink.append(icon_el)
        Run(icon_el, paragraph).add_picture(_pil_icon_bytes(icon_kind), width=Cm(0.32), height=Cm(0.32))

        spacer_el = OxmlElement("w:r")
        sp_rPr = OxmlElement("w:rPr")
        sp_sz = OxmlElement("w:sz")
        sp_sz.set(qn("w:val"), str(int(font_size_pt * 2)))
        sp_rPr.append(sp_sz)
        spacer_el.append(sp_rPr)
        sp_t = OxmlElement("w:t")
        sp_t.set(qn("xml:space"), "preserve")
        sp_t.text = " "
        spacer_el.append(sp_t)
        hyperlink.append(spacer_el)

    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")

    rFonts = OxmlElement("w:rFonts")
    rFonts.set(qn("w:ascii"), "Calibri")
    rFonts.set(qn("w:hAnsi"), "Calibri")
    rPr.append(rFonts)

    color = OxmlElement("w:color")
    color.set(qn("w:val"), "163A5F")
    rPr.append(color)

    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rPr.append(u)

    b = OxmlElement("w:b")
    rPr.append(b)

    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(int(font_size_pt * 2)))
    rPr.append(sz)

    new_run.append(rPr)
    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)


def build_docx(data: dict) -> None:
    doc = Document()

    section = doc.sections[0]
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(0.95)
    section.bottom_margin = Cm(0.85)
    section.left_margin = Cm(1.25)
    section.right_margin = Cm(1.25)

    normal_style = doc.styles["Normal"]
    normal_style.font.name = "Calibri"
    normal_style.font.size = Pt(8.5)
    normal_style.font.color.rgb = RGBColor(0x11, 0x11, 0x11)

    p = data["personal"]
    c = data["contact"]
    navy_rgb = RGBColor(0x16, 0x3A, 0x5F)
    charcoal_rgb = RGBColor(0x3A, 0x3A, 0x3A)

    name_p = doc.add_paragraph()
    name_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    name_p.paragraph_format.space_before = Pt(0)
    name_p.paragraph_format.space_after = Pt(2)
    nr = name_p.add_run(p["fullName"].upper())
    nr.bold = True
    nr.font.size = Pt(17.5)
    nr.font.color.rgb = navy_rgb

    cp = doc.add_paragraph()
    cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cp.paragraph_format.space_after = Pt(4)

    grad_run = cp.add_run()
    grad_run.add_picture(_pil_icon_bytes("grad"), width=Cm(0.32), height=Cm(0.32))
    hr = cp.add_run(f" {p.get('resumeHeadline') or p['headline']}  |  ")
    hr.bold = True
    hr.font.size = Pt(8.2)

    add_docx_hyperlink(cp, f"tel:{c['phoneUri']}", c["phoneFormatted"], icon_kind="phone")
    cp.add_run("  |  ").font.size = Pt(8.2)
    add_docx_hyperlink(cp, f"mailto:{c['email']}", "E-mail", icon_kind="mail")
    cp.add_run("  |  ").font.size = Pt(8.2)
    add_docx_hyperlink(cp, c["linkedinUrl"], "LinkedIn", icon_kind="linkedin")
    if c.get("portfolioUrl"):
        cp.add_run("  |  ").font.size = Pt(8.2)
        add_docx_hyperlink(cp, c["portfolioUrl"], "Portfolio", icon_kind="briefcase")
    cp.add_run("  |  ").font.size = Pt(8.2)
    pin_run = cp.add_run()
    pin_run.add_picture(_pil_icon_bytes("pin"), width=Cm(0.30), height=Cm(0.30))
    loc_run = cp.add_run(f" {c['location']}")
    loc_run.font.size = Pt(8.2)
    set_paragraph_bottom_border(cp, color_hex="163A5F", sz="8")

    def add_section_heading(title: str):
        hp = doc.add_paragraph()
        hp.paragraph_format.space_before = Pt(6)
        hp.paragraph_format.space_after = Pt(2)
        hp.paragraph_format.keep_with_next = True
        hr_run = hp.add_run(title.upper())
        hr_run.bold = True
        hr_run.font.size = Pt(9.5)
        hr_run.font.color.rgb = navy_rgb
        set_paragraph_bottom_border(hp, color_hex="163A5F", sz="6")

    def add_bullet_with_colon(text: str):
        bp = doc.add_paragraph()
        bp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        bp.paragraph_format.left_indent = Cm(0.35)
        bp.paragraph_format.first_line_indent = Cm(-0.24)
        bp.paragraph_format.line_spacing = 1.15
        bp.paragraph_format.space_after = Pt(1.5)
        if ":" in text and len(text.split(":", 1)[0]) <= 48:
            head, tail = text.split(":", 1)
            r1 = bp.add_run(f"•  {head}:")
            r1.bold = True
            r1.font.size = Pt(8.25)
            r2 = bp.add_run(tail)
            r2.font.size = Pt(8.25)
        else:
            br = bp.add_run(f"•  {text}")
            br.font.size = Pt(8.25)

    add_section_heading("Professional Summary")
    sp = doc.add_paragraph(p["resumeSummary"])
    sp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    sp.paragraph_format.line_spacing = 1.15
    sp.paragraph_format.space_after = Pt(2)
    for run in sp.runs:
        run.font.size = Pt(8.35)

    add_section_heading("Core Skills & Competencies")
    for cat in data["skills"]:
        items_str = ", ".join(
            f"{i['name']} ({i['level']})" if i.get("level") else i["name"]
            for i in cat["items"]
        )
        add_bullet_with_colon(f"{cat['title']} ({cat['nature']}): {items_str}")
    add_bullet_with_colon(f"Target Roles: {', '.join(p['targetRoles'])}")

    add_section_heading("Academic Projects")
    for proj in data["projects"]:
        ptp = doc.add_paragraph()
        ptp.paragraph_format.space_before = Pt(2.5)
        ptp.paragraph_format.space_after = Pt(0.5)
        ptp.paragraph_format.keep_with_next = True
        ptr = ptp.add_run(proj["title"])
        ptr.bold = True
        ptr.font.size = Pt(8.75)

        guide_part = f"  |  Guide: {proj['guide']}" if proj.get("guide") else ""
        psp = doc.add_paragraph()
        psp.paragraph_format.space_after = Pt(1.5)
        psp.paragraph_format.keep_with_next = True
        psr = psp.add_run(f"{proj['courseOrContext']}  |  {proj['institution']}{guide_part}")
        psr.italic = True
        psr.font.size = Pt(8.0)
        psr.font.color.rgb = charcoal_rgb

        for bullet in proj["resumeBullets"]:
            add_bullet_with_colon(bullet)

    add_section_heading("Leadership & Event Coordination")
    for lead in data["leadership"]:
        add_bullet_with_colon(f"{lead['title']} — {lead['organization']}: {lead['summary']}")
        add_bullet_with_colon(f"Core Competencies: {', '.join(lead['competencies'])}")

    add_section_heading("Education")
    for edu in data["education"]:
        spec = f" — {edu['specialization']}" if edu.get("specialization") else ""
        mode = f" ({edu['mode']})" if edu.get("mode") else ""
        inst_text = format_board_display(edu["institution"], edu["boardOrUniversity"])
        add_bullet_with_colon(
            f"{edu['degree']}{spec}{mode}: {inst_text} ({edu['period']}) — {edu['scoreLabel']} {edu['scoreValue']} ({edu['divisionOrResult']})"
        )
        if edu.get("coursework"):
            add_bullet_with_colon(f"Relevant Coursework: {', '.join(edu['coursework'])}")

    verified_certs = [x for x in data.get("certifications", []) if x.get("verified")]
    if verified_certs:
        add_section_heading("Certifications")
        for cert in verified_certs:
            date_part = f" ({cert['completionDate']})" if cert.get("completionDate") else ""
            add_bullet_with_colon(f"{cert['name']} — {cert['issuer']}{date_part}")

    verified_langs = [x for x in data.get("languages", []) if x.get("verified")]
    verified_hobbies = [x["name"] for x in data.get("hobbies", []) if x.get("verified")] or [
        "Reading Books",
        "Listening to Music",
        "Travelling & Exploring New Places",
        "Personal Learning & Development",
    ]
    if verified_langs or verified_hobbies:
        add_section_heading("Languages & Interests")
        if verified_langs:
            lang_str = "  |  ".join(f"{l['language']} — {l['proficiency']}" for l in verified_langs)
            add_bullet_with_colon(lang_str)
        if verified_hobbies:
            add_bullet_with_colon(f"Hobbies & Interests: {'  |  '.join(verified_hobbies)}")

    doc.save(str(DOCX_PATH))
    print(f"Generated 1-page justified DOCX resume with icons & hyperlinks: {DOCX_PATH}")


if __name__ == "__main__":
    profile = load_profile()
    build_pdf(profile)
    build_docx(profile)
