from io import BytesIO

from django.utils import timezone
from reportlab.graphics import renderPDF
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.lib.colors import Color, HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


COURSE_CERTIFICATE_THEMES = {
    "acoso-vertical": ("#C2410C", "#9A3412", "AUTORIDAD"),
    "acoso-horizontal": ("#047857", "#065F46", "CONVIVENCIA"),
    "acoso-tecnologico": ("#0369A1", "#075985", "SEGURIDAD DIGITAL"),
    "acoso-vulnerabilidad": ("#BB1586", "#9D0F86", "DIVERSIDAD"),
    "fundamentos-preventivos": ("#0A747F", "#0B6169", "PREVENCIÓN"),
}
DEFAULT_CERTIFICATE_THEME = ("#6D28D9", "#0E7490", "FORMACIÓN")


def _lighten(color, amount):
    return Color(
        color.red + (1 - color.red) * amount,
        color.green + (1 - color.green) * amount,
        color.blue + (1 - color.blue) * amount,
    )


def _wrapped_lines(text, *, font, size, max_width):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if stringWidth(candidate, font, size) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def _course_completion_details(unit):
    """Build certificate facts from the current course instead of stale labels."""
    try:
        lessons = list(unit.lessons.all())
    except AttributeError:
        lessons = []
    if not lessons:
        return (2, 2, 8)

    video_count = sum(lesson.interaction_type == "video" for lesson in lessons)
    activity_count = len(lessons) - video_count
    return (video_count, video_count, activity_count)


def _draw_wrapped_text(
    pdf,
    text,
    x,
    y,
    *,
    font,
    size,
    max_width,
    leading,
    color,
):
    pdf.setFillColor(color)
    pdf.setFont(font, size)
    lines = _wrapped_lines(text, font=font, size=size, max_width=max_width)
    for line in lines:
        pdf.drawString(x, y, line)
        y -= leading
    return y


def _draw_security_waves(pdf, page_width, page_height, primary):
    pale = _lighten(primary, 0.82)
    pdf.saveState()
    pdf.setFillColor(_lighten(primary, 0.94))
    pdf.rect(0, 0, page_width, page_height, fill=1, stroke=0)
    pdf.setStrokeColor(pale)
    pdf.setLineWidth(0.55)
    for offset in range(0, 150, 6):
        pdf.bezier(
            page_width - 210 + offset,
            -30,
            page_width - 340 + offset,
            page_height * 0.34,
            page_width + 30 - offset * 0.25,
            page_height * 0.66,
            page_width - 85 + offset * 0.35,
            page_height + 30,
        )
    pdf.setStrokeColor(_lighten(primary, 0.72))
    for offset in range(0, 72, 8):
        pdf.bezier(
            page_width - 100 + offset,
            -20,
            page_width - 250 + offset,
            page_height * 0.42,
            page_width + 55,
            page_height * 0.58,
            page_width - 35 + offset,
            page_height + 20,
        )
    pdf.restoreState()


def _draw_brand_strip(pdf, page_height, primary, secondary, label):
    pdf.setFillColor(_lighten(primary, 0.9))
    pdf.rect(0, 0, 42, page_height, fill=1, stroke=0)
    pdf.setFillColor(primary)
    pdf.rect(42, 0, 5, page_height, fill=1, stroke=0)
    pdf.saveState()
    pdf.translate(21, page_height / 2)
    pdf.rotate(90)
    pdf.setFillColor(secondary)
    pdf.setFont("Helvetica-Bold", 14)
    pdf.drawCentredString(0, -5, "CIBERSEGURA")
    pdf.setFont("Helvetica-Bold", 6)
    for position in range(-340, 341, 54):
        pdf.drawCentredString(position, 11, "CS")
    pdf.restoreState()

    pdf.saveState()
    pdf.translate(58, page_height / 2)
    pdf.rotate(90)
    pdf.setFillColor(primary)
    pdf.setFont("Helvetica-Bold", 7)
    pdf.drawCentredString(0, 0, label)
    pdf.restoreState()


def _draw_verification_qr(pdf, value, x, y, size, primary):
    qr = QrCodeWidget(value)
    x_min, y_min, x_max, y_max = qr.getBounds()
    qr_width = x_max - x_min
    qr_height = y_max - y_min
    drawing = Drawing(
        size,
        size,
        transform=[size / qr_width, 0, 0, size / qr_height, 0, 0],
    )
    qr.barFillColor = primary
    drawing.add(qr)
    renderPDF.draw(drawing, pdf, x, y)


def _draw_seal(pdf, x, y, primary):
    pdf.saveState()
    pdf.setStrokeColor(primary)
    pdf.setLineWidth(2)
    pdf.circle(x, y, 37, fill=0, stroke=1)
    pdf.setLineWidth(0.7)
    pdf.circle(x, y, 31, fill=0, stroke=1)
    pdf.setFillColor(primary)
    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawCentredString(x, y + 3, "CS")
    pdf.setFont("Helvetica-Bold", 4.8)
    pdf.drawCentredString(x, y - 8, "CERTIFICADO")
    pdf.drawCentredString(x, y - 15, "VERIFICABLE")
    pdf.restoreState()


def build_certificate_pdf(certificate, verification_url):
    buffer = BytesIO()
    page_width, page_height = A4
    pdf = canvas.Canvas(buffer, pagesize=(page_width, page_height))
    theme = COURSE_CERTIFICATE_THEMES.get(
        certificate.unit.slug,
        DEFAULT_CERTIFICATE_THEME,
    )
    primary = HexColor(theme[0])
    secondary = HexColor(theme[1])
    course_label = theme[2]
    module_count, video_count, activity_count = _course_completion_details(
        certificate.unit
    )
    ink = HexColor("#172033")
    muted = HexColor("#596274")
    border = HexColor("#D7DCE5")

    pdf.setTitle(f"Certificado CiberSegura - {certificate.unit.title}")
    pdf.setAuthor("CiberSegura")
    pdf.setSubject("Certificado educativo de finalización verificable")
    _draw_security_waves(pdf, page_width, page_height, primary)
    _draw_brand_strip(pdf, page_height, primary, secondary, course_label)

    pdf.setFillColor(HexColor("#FFFFFF"))
    pdf.roundRect(67, 54, page_width - 104, page_height - 108, 26, fill=1, stroke=0)
    pdf.setStrokeColor(_lighten(primary, 0.58))
    pdf.setLineWidth(1.2)
    pdf.roundRect(78, 65, page_width - 126, page_height - 130, 20, fill=0, stroke=1)

    content_x = 105
    content_width = 375
    pdf.setFillColor(primary)
    pdf.roundRect(content_x, page_height - 112, 151, 23, 11, fill=1, stroke=0)
    pdf.setFillColor(HexColor("#FFFFFF"))
    pdf.setFont("Helvetica-Bold", 8.5)
    pdf.drawString(content_x + 13, page_height - 104, "CIBERSEGURA · ECUADOR")

    pdf.setFillColor(ink)
    pdf.setFont("Helvetica-Bold", 39)
    pdf.drawString(content_x, page_height - 168, "CERTIFICADO")
    pdf.setFillColor(primary)
    pdf.rect(content_x, page_height - 182, 76, 4, fill=1, stroke=0)
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 9)
    pdf.drawString(
        content_x,
        page_height - 205,
        f"CÓDIGO DEL CERTIFICADO: {certificate.verification_code}",
    )

    profile = getattr(certificate.user, "profile", None)
    full_name = (
        profile.full_name
        if profile and profile.full_name
        else certificate.user.username
    )
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 10.5)
    pdf.drawString(content_x, page_height - 245, "CiberSegura certifica que")
    name_y = _draw_wrapped_text(
        pdf,
        full_name,
        content_x,
        page_height - 282,
        font="Helvetica-Bold",
        size=25,
        max_width=content_width,
        leading=29,
        color=ink,
    )
    pdf.setStrokeColor(primary)
    pdf.setLineWidth(1.2)
    pdf.line(content_x, name_y + 13, content_x + content_width, name_y + 13)

    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 10.5)
    pdf.drawString(content_x, name_y - 14, "ha completado satisfactoriamente el curso")
    title_y = _draw_wrapped_text(
        pdf,
        certificate.unit.title,
        content_x,
        name_y - 50,
        font="Helvetica-Bold",
        size=22,
        max_width=content_width,
        leading=25,
        color=primary,
    )

    box_top = title_y - 12
    pdf.setFillColor(_lighten(primary, 0.94))
    pdf.roundRect(content_x, box_top - 102, content_width, 94, 12, fill=1, stroke=0)
    pdf.setFillColor(ink)
    pdf.setFont("Helvetica-Bold", 9)
    pdf.drawString(content_x + 16, box_top - 29, "FORMACIÓN COMPLETADA")
    pdf.setFont("Helvetica", 8.7)
    details = (
        f"{module_count} módulos formativos",
        f"{video_count} videos educativos originales",
        f"{activity_count} actividades interactivas",
        "Evaluación final aprobada con un mínimo de 80%",
    )
    for index, detail in enumerate(details):
        row_y = box_top - 50 - index * 14
        pdf.setFillColor(primary)
        pdf.circle(content_x + 19, row_y + 2.5, 2.2, fill=1, stroke=0)
        pdf.setFillColor(muted)
        pdf.drawString(content_x + 29, row_y, detail)

    info_y = box_top - 137
    pdf.setStrokeColor(border)
    pdf.setLineWidth(0.8)
    pdf.line(content_x, info_y + 21, content_x + content_width, info_y + 21)
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 8)
    pdf.drawString(content_x, info_y + 4, "FECHA DE EMISIÓN")
    pdf.drawString(content_x + 142, info_y + 4, "MODALIDAD")
    pdf.drawString(content_x + 274, info_y + 4, "ESTADO")
    pdf.setFillColor(ink)
    pdf.setFont("Helvetica-Bold", 9.5)
    pdf.drawString(
        content_x,
        info_y - 12,
        timezone.localtime(certificate.issued_at).strftime("%d/%m/%Y"),
    )
    pdf.drawString(content_x + 142, info_y - 12, "Virtual · Autogestionada")
    pdf.setFillColor(primary)
    pdf.drawString(content_x + 274, info_y - 12, "APROBADO")

    seal_y = 176
    _draw_seal(pdf, content_x + 38, seal_y, primary)
    pdf.setFillColor(ink)
    pdf.setFont("Helvetica-Bold", 9.5)
    pdf.drawString(content_x + 92, seal_y + 13, "Emisión digital CiberSegura")
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 8)
    pdf.drawString(content_x + 92, seal_y - 2, "Documento educativo verificable")
    pdf.drawString(content_x + 92, seal_y - 15, "Validado mediante el código del certificado")

    qr_size = 58
    qr_x = content_x + content_width - qr_size
    qr_y = seal_y - 29
    _draw_verification_qr(
        pdf,
        verification_url,
        qr_x,
        qr_y,
        qr_size,
        primary,
    )
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica", 6.5)
    pdf.drawRightString(content_x + content_width, qr_y - 10, "Escanea para verificarlo en la plataforma")

    pdf.setStrokeColor(border)
    pdf.line(content_x, 103, content_x + content_width, 103)
    pdf.setFillColor(muted)
    pdf.setFont("Helvetica-Oblique", 6.8)
    pdf.drawString(
        content_x,
        86,
        "Certificado educativo de finalización. No constituye acreditación profesional.",
    )
    pdf.setFillColor(primary)
    pdf.setFont("Helvetica-Bold", 6.8)
    pdf.drawRightString(content_x + content_width, 86, course_label)
    pdf.showPage()
    pdf.save()
    return buffer.getvalue()
