#!/usr/bin/env python3
"""Generează ilustrațiile originale (SVG) pentru lecțiile de engleză.

Desenele sunt făcute de la zero, din forme simple, ca să înlocuiască pozele
din manual (care au drepturi de autor). Rulează din rădăcina proiectului:

    python3 tools/ilustratii.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INK = "#2d2a32"
SKIN = "#f6c9a0"
CAT = "#232026"
RED = "#e53935"
PINK = "#f8a5c2"


def svg(w, h, body, bg="#ffffff"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'stroke-linejoin="round" stroke-linecap="round">\n'
            f'<rect width="{w}" height="{h}" fill="{bg}"/>\n{body}\n</svg>\n')


# ---------------------------------------------------------------- personaje
def kid_face(cx, cy, r, hair, eye=INK):
    return f'''
  <circle cx="{cx}" cy="{cy}" r="{r}" fill="{SKIN}" stroke="{INK}" stroke-width="3"/>
  <circle cx="{cx - r*.35}" cy="{cy + r*.05}" r="{r*.09}" fill="{eye}"/>
  <circle cx="{cx + r*.35}" cy="{cy + r*.05}" r="{r*.09}" fill="{eye}"/>
  <circle cx="{cx - r*.55}" cy="{cy + r*.35}" r="{r*.13}" fill="#f4a3a3" opacity=".7"/>
  <circle cx="{cx + r*.55}" cy="{cy + r*.35}" r="{r*.13}" fill="#f4a3a3" opacity=".7"/>
  <path d="M{cx - r*.3},{cy + r*.4} Q{cx},{cy + r*.68} {cx + r*.3},{cy + r*.4}" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M{cx - r},{cy - r*.05} Q{cx - r*.95},{cy - r*1.15} {cx},{cy - r*1.1} Q{cx + r*.95},{cy - r*1.15} {cx + r},{cy - r*.05}
           Q{cx + r*.6},{cy - r*.6} {cx},{cy - r*.55} Q{cx - r*.6},{cy - r*.6} {cx - r},{cy - r*.05} Z" fill="{hair}" stroke="{INK}" stroke-width="3"/>'''


def cat_head(cx, cy, R, eyes="open", mouth="smile"):
    def ear(sign):
        a = (cx + sign * .9 * R, cy - .35 * R)
        b = (cx + sign * .78 * R, cy - 1.3 * R)
        c = (cx + sign * .2 * R, cy - .88 * R)
        ia = (cx + sign * .78 * R, cy - .55 * R)
        ib = (cx + sign * .74 * R, cy - 1.08 * R)
        ic = (cx + sign * .38 * R, cy - .82 * R)
        return (f'<polygon points="{a[0]},{a[1]} {b[0]},{b[1]} {c[0]},{c[1]}" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
                f'<polygon points="{ia[0]},{ia[1]} {ib[0]},{ib[1]} {ic[0]},{ic[1]}" fill="{PINK}"/>')

    def eye(ex, kind):
        ey = cy - .02 * R
        if kind == "closed":
            return f'<path d="M{ex - .16*R},{ey} Q{ex},{ey + .12*R} {ex + .16*R},{ey}" fill="none" stroke="{INK}" stroke-width="4"/>'
        rr = .17 * R if kind == "open" else .25 * R
        return (f'<circle cx="{ex}" cy="{ey}" r="{rr}" fill="#ffd42a" stroke="{INK}" stroke-width="3"/>'
                f'<circle cx="{ex + (.03*R if kind == "open" else 0)}" cy="{ey}" r="{rr*.45}" fill="{INK}"/>'
                f'<circle cx="{ex - rr*.3}" cy="{ey - rr*.35}" r="{rr*.18}" fill="#fff"/>')

    left, right = {"closed": ("closed", "closed"), "one": ("closed", "open"),
                   "open": ("open", "open"), "wide": ("wide", "wide")}[eyes]
    mx, my = cx, cy + .42 * R
    m = {
        "smile": f'<path d="M{mx - .22*R},{my} Q{mx - .11*R},{my + .12*R} {mx},{my} Q{mx + .11*R},{my + .12*R} {mx + .22*R},{my}" fill="none" stroke="{INK}" stroke-width="3"/>',
        "flat": f'<path d="M{mx - .15*R},{my + .04*R} L{mx + .15*R},{my + .04*R}" stroke="{INK}" stroke-width="3"/>',
        "o": f'<ellipse cx="{mx}" cy="{my + .06*R}" rx="{.07*R}" ry="{.1*R}" fill="#c2185b" stroke="{INK}" stroke-width="2"/>',
    }[mouth]
    wh = "".join(
        f'<path d="M{cx + s*.35*R},{cy + .32*R + d*.08*R} L{cx + s*1.05*R},{cy + .25*R + d*.16*R}" stroke="#9e9e9e" stroke-width="2"/>'
        for s in (-1, 1) for d in (-1, 0, 1))
    return f'''
  {ear(-1)}{ear(1)}
  <circle cx="{cx}" cy="{cy}" r="{R}" fill="{CAT}" stroke="{INK}" stroke-width="3"/>
  <path d="M{cx - .12*R},{cy - .95*R} Q{cx},{cy - 1.0*R} {cx + .12*R},{cy - .95*R} L{cx + .2*R},{cy - .1*R}
           Q{cx + .75*R},{cy - .05*R} {cx + .72*R},{cy + .45*R} Q{cx + .5*R},{cy + .95*R} {cx},{cy + .97*R}
           Q{cx - .5*R},{cy + .95*R} {cx - .72*R},{cy + .45*R} Q{cx - .75*R},{cy - .05*R} {cx - .2*R},{cy - .1*R} Z" fill="#fff"/>
  {eye(cx - .38*R, left)}{eye(cx + .38*R, right)}
  <path d="M{cx - .1*R},{cy + .2*R} L{cx + .1*R},{cy + .2*R} L{cx},{cy + .32*R} Z" fill="#f48fb1" stroke="{INK}" stroke-width="2"/>
  {m}{wh}'''


def paws(cx, y, R):
    return "".join(
        f'<ellipse cx="{cx + s*R*.45}" cy="{y}" rx="{R*.32}" ry="{R*.18}" fill="#fff" stroke="{INK}" stroke-width="3"/>'
        f'<path d="M{cx + s*R*.45 - R*.1},{y - R*.05} L{cx + s*R*.45 - R*.1},{y + R*.1} M{cx + s*R*.45 + R*.1},{y - R*.05} L{cx + s*R*.45 + R*.1},{y + R*.1}" stroke="#bdbdbd" stroke-width="2"/>'
        for s in (-1, 1))


def mouse(cx, cy, s=1.0, kind="cap", scared=False):
    """cx, cy = punctul dintre picioare. kind: 'cap' (șapcă + salopetă) sau 'bow' (fundiță + rochiță)."""
    fur = "#c79a6b" if kind == "cap" else "#f3eee8"
    outfit = "#3f6fd1" if kind == "cap" else "#f9c74f"
    shoes = "#3f6fd1" if kind == "cap" else RED
    hy = cy - 92 * s
    eye_r = 4.5 * s if scared else 3.5 * s
    extra = (f'<path d="M{cx - 24*s},{hy - 14*s} Q{cx},{hy - 44*s} {cx + 24*s},{hy - 14*s} Z" fill="{RED}" stroke="{INK}" stroke-width="2.5"/>'
             f'<path d="M{cx + 8*s},{hy - 18*s} L{cx + 40*s},{hy - 12*s} L{cx + 22*s},{hy - 6*s} Z" fill="{RED}" stroke="{INK}" stroke-width="2.5"/>'
             if kind == "cap" else
             f'<path d="M{cx + 14*s},{hy - 30*s} L{cx + 2*s},{hy - 40*s} L{cx + 4*s},{hy - 22*s} Z M{cx + 14*s},{hy - 30*s} L{cx + 28*s},{hy - 42*s} L{cx + 26*s},{hy - 22*s} Z" fill="{PINK}" stroke="{INK}" stroke-width="2"/>')
    return f'''
  <path d="M{cx + 18*s},{cy - 25*s} Q{cx + 70*s},{cy - 20*s} {cx + 55*s},{cy - 60*s} Q{cx + 45*s},{cy - 85*s} {cx + 75*s},{cy - 95*s}" fill="none" stroke="#e8a0a8" stroke-width="{4*s}"/>
  <ellipse cx="{cx - 13*s}" cy="{cy - 2*s}" rx="{13*s}" ry="{7*s}" fill="{shoes}" stroke="{INK}" stroke-width="2.5"/>
  <ellipse cx="{cx + 13*s}" cy="{cy - 2*s}" rx="{13*s}" ry="{7*s}" fill="{shoes}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M{cx - 26*s},{cy - 10*s} Q{cx - 30*s},{cy - 60*s} {cx},{cy - 70*s} Q{cx + 30*s},{cy - 60*s} {cx + 26*s},{cy - 10*s} Z" fill="{outfit}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M{cx - 22*s},{cy - 55*s} L{cx - 36*s},{cy - 35*s} M{cx + 22*s},{cy - 55*s} L{cx + 36*s},{cy - 35*s}" stroke="{fur}" stroke-width="{7*s}"/>
  <circle cx="{cx - 21*s}" cy="{hy - 20*s}" r="{14*s}" fill="{fur}" stroke="{INK}" stroke-width="2.5"/>
  <circle cx="{cx - 21*s}" cy="{hy - 20*s}" r="{8*s}" fill="{PINK}"/>
  <circle cx="{cx + 21*s}" cy="{hy - 20*s}" r="{14*s}" fill="{fur}" stroke="{INK}" stroke-width="2.5"/>
  <circle cx="{cx + 21*s}" cy="{hy - 20*s}" r="{8*s}" fill="{PINK}"/>
  <circle cx="{cx}" cy="{hy}" r="{22*s}" fill="{fur}" stroke="{INK}" stroke-width="2.5"/>
  <circle cx="{cx - 8*s}" cy="{hy - 2*s}" r="{eye_r}" fill="{INK}"/>
  <circle cx="{cx + 8*s}" cy="{hy - 2*s}" r="{eye_r}" fill="{INK}"/>
  <circle cx="{cx}" cy="{hy + 9*s}" r="{4*s}" fill="#f06292"/>
  <path d="M{cx - 4*s},{hy + 10*s} L{cx - 22*s},{hy + 6*s} M{cx - 4*s},{hy + 12*s} L{cx - 22*s},{hy + 15*s} M{cx + 4*s},{hy + 10*s} L{cx + 22*s},{hy + 6*s} M{cx + 4*s},{hy + 12*s} L{cx + 22*s},{hy + 15*s}" stroke="#8d8d8d" stroke-width="1.5"/>
  {extra}'''


def walking_sock(x, y, s=1.0, legs="cap", lean=0):
    """O șosetă roșie în picioare, cu picioarele unui șoricel ieșind dedesubt."""
    shoe = "#3f6fd1" if legs == "cap" else RED
    return f'''
  <g transform="rotate({lean} {x} {y})">
  <path d="M{x - 8*s},{y - 18*s} L{x - 10*s},{y - 2*s} M{x + 10*s},{y - 18*s} L{x + 12*s},{y - 2*s}" stroke="#c79a6b" stroke-width="{5*s}"/>
  <ellipse cx="{x - 14*s}" cy="{y}" rx="{13*s}" ry="{7*s}" fill="{shoe}" stroke="{INK}" stroke-width="2.5"/>
  <ellipse cx="{x + 16*s}" cy="{y}" rx="{13*s}" ry="{7*s}" fill="{shoe}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M{x - 30*s},{y - 16*s} L{x - 30*s},{y - 130*s} Q{x - 30*s},{y - 165*s} {x + 5*s},{y - 165*s} L{x + 45*s},{y - 165*s}
           Q{x + 72*s},{y - 165*s} {x + 72*s},{y - 140*s} Q{x + 72*s},{y - 118*s} {x + 45*s},{y - 118*s} L{x + 30*s},{y - 118*s} L{x + 30*s},{y - 16*s} Z"
        fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <path d="M{x - 30*s},{y - 34*s} L{x + 30*s},{y - 34*s}" stroke="#b71c1c" stroke-width="3"/>
  <path d="M{x - 20*s},{y - 16*s} L{x - 20*s},{y - 34*s} M{x - 8*s},{y - 16*s} L{x - 8*s},{y - 34*s} M{x + 4*s},{y - 16*s} L{x + 4*s},{y - 34*s} M{x + 16*s},{y - 16*s} L{x + 16*s},{y - 34*s}" stroke="#b71c1c" stroke-width="2"/>
  <path d="M{x - 45*s},{y - 70*s} l-12,-6 M{x - 45*s},{y - 50*s} l-14,0 M{x + 45*s},{y - 60*s} l14,-4" stroke="#90a4ae" stroke-width="3"/>
  </g>'''


def lying_sock(x, y, s=1.0, color=RED, rot=0):
    return f'''
  <g transform="rotate({rot} {x} {y})">
  <path d="M{x},{y} L{x + 90*s},{y} L{x + 90*s},{y + 30*s} L{x + 120*s},{y + 30*s} Q{x + 140*s},{y + 30*s} {x + 140*s},{y + 50*s}
           Q{x + 140*s},{y + 68*s} {x + 118*s},{y + 68*s} L{x + 70*s},{y + 68*s} Q{x + 55*s},{y + 68*s} {x + 55*s},{y + 50*s} L{x + 55*s},{y + 32*s} L{x},{y + 32*s} Z"
        fill="{color}" stroke="{INK}" stroke-width="3"/>
  <path d="M{x + 14*s},{y} L{x + 14*s},{y + 32*s}" stroke="#00000033" stroke-width="3"/>
  </g>'''


def mouse_hole(x, y, w, h):
    return (f'<path d="M{x},{y} L{x},{y - h + w/2} A{w/2},{w/2} 0 0 1 {x + w},{y - h + w/2} L{x + w},{y} Z" fill="#37474f" stroke="{INK}" stroke-width="3"/>')


def room(w, h, floor_y):
    return (f'<rect width="{w}" height="{floor_y}" fill="#dfeefa"/>'
            f'<rect y="{floor_y}" width="{w}" height="{h - floor_y}" fill="#6f9fe0"/>'
            f'<rect y="{floor_y - 8}" width="{w}" height="10" fill="#ffffff" stroke="#b0c4de" stroke-width="2"/>')


def drawers(x, y, w, h, open_top=False):
    rows = 3
    rh = h / rows
    parts = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#ffffff" stroke="{INK}" stroke-width="3"/>',
             f'<rect x="{x + 10}" y="{y + h}" width="22" height="14" rx="4" fill="#ffffff" stroke="{INK}" stroke-width="3"/>',
             f'<rect x="{x + w - 32}" y="{y + h}" width="22" height="14" rx="4" fill="#ffffff" stroke="{INK}" stroke-width="3"/>']
    for i in range(rows):
        ry = y + i * rh
        dx = -12 if (open_top and i == 0) else 0
        parts.append(f'<rect x="{x + 10 + dx}" y="{ry + 8}" width="{w - 20}" height="{rh - 16}" rx="5" fill="#f4f8fc" stroke="{INK}" stroke-width="2.5"/>')
        parts.append(f'<circle cx="{x + w*.3 + dx}" cy="{ry + rh/2}" r="7" fill="#ffffff" stroke="{INK}" stroke-width="2.5"/>')
        parts.append(f'<circle cx="{x + w*.7 + dx}" cy="{ry + rh/2}" r="7" fill="#ffffff" stroke="{INK}" stroke-width="2.5"/>')
    return "".join(parts)


def frame_num(n):
    return (f'<circle cx="34" cy="34" r="20" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
            f'<text x="34" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="22" fill="{INK}">{n}</text>')


# ---------------------------------------------------------------- lecția 1
def lesson1():
    W, H = 1200, 700
    stripes = '''<defs><pattern id="stripes" width="20" height="22" patternUnits="userSpaceOnUse">
      <rect width="20" height="22" fill="#ffffff"/><rect y="11" width="20" height="11" fill="#6fa8dc"/></pattern></defs>'''
    b = [stripes, room(W, H, 470)]
    # fereastră, poster, garderobă, covor
    b.append(f'''
  <rect x="660" y="60" width="200" height="140" rx="6" fill="#bfe3ff" stroke="{INK}" stroke-width="4"/>
  <path d="M760,60 L760,200 M660,130 L860,130" stroke="{INK}" stroke-width="4"/>
  <circle cx="700" cy="95" r="18" fill="#ffe082"/>
  <rect x="400" y="70" width="110" height="140" rx="4" fill="#fff8e1" stroke="{INK}" stroke-width="3"/>
  <circle cx="455" cy="130" r="32" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <path d="M455,112 l15,11 -6,17 -18,0 -6,-17 z" fill="{INK}"/>
  <rect x="30" y="105" width="190" height="16" rx="4" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <rect x="40" y="120" width="170" height="345" rx="6" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <path d="M125,125 L125,460" stroke="{INK}" stroke-width="3"/>
  <circle cx="112" cy="300" r="7" fill="#fff" stroke="{INK}" stroke-width="2.5"/>
  <circle cx="138" cy="300" r="7" fill="#fff" stroke="{INK}" stroke-width="2.5"/>
  <ellipse cx="560" cy="610" rx="250" ry="62" fill="#9cc2f2" stroke="#ffffff" stroke-width="5" stroke-dasharray="14 10"/>''')
    # băiatul cu tricou în dungi
    b.append(f'''
  <rect x="262" y="418" width="32" height="145" rx="8" fill="#34508f" stroke="{INK}" stroke-width="3"/>
  <rect x="306" y="418" width="32" height="145" rx="8" fill="#34508f" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="272" cy="568" rx="28" ry="13" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="330" cy="568" rx="28" ry="13" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <path d="M212,350 L200,418" stroke="{SKIN}" stroke-width="20"/><circle cx="199" cy="424" r="12" fill="{SKIN}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M388,350 L400,418" stroke="{SKIN}" stroke-width="20"/><circle cx="401" cy="424" r="12" fill="{SKIN}" stroke="{INK}" stroke-width="2.5"/>
  <rect x="288" y="282" width="24" height="22" fill="{SKIN}"/>
  <path d="M235,300 Q300,286 365,300 L395,345 L365,362 L362,425 L238,425 L235,362 L205,345 Z" fill="url(#stripes)" stroke="{INK}" stroke-width="3"/>
  <path d="M282,296 Q300,312 318,296" fill="none" stroke="{INK}" stroke-width="3"/>
  {kid_face(300, 240, 46, "#d9662b")}''')
    # fata cu tricou alb și fustă mov
    flowers = "".join(f'<circle cx="{x}" cy="{y}" r="6" fill="#f8bbd0" stroke="#ffffff" stroke-width="2"/>'
                      for x, y in [(530, 420), (575, 445), (600, 410), (520, 470), (560, 475), (612, 470)])
    b.append(f'''
  <rect x="534" y="485" width="18" height="90" fill="{SKIN}" stroke="{INK}" stroke-width="2.5"/>
  <rect x="568" y="485" width="18" height="90" fill="{SKIN}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M520,580 Q520,566 543,566 Q562,566 562,580 L562,590 L520,590 Z" fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <path d="M560,580 Q560,566 583,566 Q604,566 604,580 L604,590 L560,590 Z" fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <path d="M500,345 L490,410" stroke="{SKIN}" stroke-width="18"/><circle cx="489" cy="415" r="11" fill="{SKIN}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M620,345 L630,410" stroke="{SKIN}" stroke-width="18"/><circle cx="631" cy="415" r="11" fill="{SKIN}" stroke="{INK}" stroke-width="2.5"/>
  <path d="M515,380 L605,380 L635,492 L485,492 Z" fill="#9c6ad6" stroke="{INK}" stroke-width="3"/>
  {flowers}
  <rect x="549" y="288" width="22" height="20" fill="{SKIN}"/>
  <path d="M520,306 Q560,293 600,306 L625,340 L605,352 L603,384 L517,384 L515,352 L495,340 Z" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="612" cy="250" rx="17" ry="40" transform="rotate(20 612 250)" fill="#e8833a" stroke="{INK}" stroke-width="3"/>
  {kid_face(560, 250, 42, "#e8833a")}
  <circle cx="600" cy="224" r="7" fill="#7cb342" stroke="{INK}" stroke-width="2"/>''')
    # pantof roșu pe jos
    b.append(f'''
  <path d="M398,662 Q398,640 430,638 L452,636 Q474,636 474,656 L474,668 L398,668 Z" fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <rect x="398" y="662" width="14" height="8" fill="{INK}"/>''')
    # comoda, șoseta din sertar, pisica
    b.append(drawers(900, 292, 240, 228))
    b.append(f'''
  <path d="M940,338 L974,338 L974,398 Q974,424 950,424 L936,424 Q924,424 924,411 Q924,400 940,400 Z" fill="{PINK}" stroke="{INK}" stroke-width="3"/>
  <path d="M940,352 L974,352 M940,366 L974,366" stroke="#ffffff" stroke-width="4"/>''')
    b.append(f'''
  <path d="M1080,262 Q1135,250 1120,195 Q1112,170 1130,158" fill="none" stroke="{CAT}" stroke-width="16"/>
  <ellipse cx="1040" cy="262" rx="62" ry="30" fill="{CAT}" stroke="{INK}" stroke-width="3"/>
  {paws(990, 288, 45)}
  {cat_head(975, 232, 32, eyes="open", mouth="smile")}''')
    # pălăria cu pană
    b.append(f'''
  <path d="M790,548 Q815,500 848,492 Q830,520 800,552 Z" fill="#ffffff" stroke="{INK}" stroke-width="2.5"/>
  <path d="M800,550 Q830,525 840,500" fill="none" stroke="#b0bec5" stroke-width="2"/>
  <ellipse cx="760" cy="578" rx="88" ry="24" fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <path d="M706,576 Q706,516 760,512 Q814,516 814,576 Z" fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <path d="M708,552 L812,552 L814,568 L706,568 Z" fill="#f8bbd0" stroke="{INK}" stroke-width="2"/>
  <path d="M740,560 L722,548 L722,572 Z M740,560 L758,548 L758,572 Z" fill="#f48fb1" stroke="{INK}" stroke-width="2"/>''')
    # puloverul verde
    b.append(f'''
  <path d="M900,566 L862,622 L880,636 L908,602 Z" fill="#43a047" stroke="{INK}" stroke-width="3"/>
  <path d="M1040,566 L1078,640 L1060,650 L1034,604 Z" fill="#43a047" stroke="{INK}" stroke-width="3"/>
  <path d="M900,560 L1040,560 L1050,670 L890,670 Z" fill="#43a047" stroke="{INK}" stroke-width="3"/>
  <path d="M945,560 L970,588 L995,560" fill="none" stroke="{INK}" stroke-width="3"/>
  <polyline points="900,615 915,603 930,615 945,603 960,615 975,603 990,615 1005,603 1020,615 1035,603" fill="none" stroke="#ffd54f" stroke-width="4"/>
  <path d="M893,655 L1047,655" stroke="#2e7d32" stroke-width="3"/>''')
    # șoseta roz de pe jos
    b.append(f'''
  <path d="M1100,582 L1132,582 L1132,636 L1158,640 Q1176,648 1170,664 Q1162,676 1140,672 L1114,666 Q1100,661 1100,646 Z" fill="{PINK}" stroke="{INK}" stroke-width="3"/>
  <path d="M1100,596 L1132,596 M1100,610 L1132,610" stroke="#ffffff" stroke-width="4"/>''')
    out = ROOT / "assets/lectii/engleza-u4-l1/scena.svg"
    out.write_text(svg(W, H, "".join(b)), encoding="utf-8")
    return out


# ---------------------------------------------------------------- lecția 2
PW, PH = 500, 430


def panel(n, body):
    return f'{body}{frame_num(n)}<rect x="1.5" y="1.5" width="{PW - 3}" height="{PH - 3}" fill="none" stroke="{INK}" stroke-width="3"/>'


def panels():
    fy = 340
    p = []
    # 1. pisica doarme, șoriceii sunt speriați
    p.append(room(PW, PH, fy) + mouse_hole(150, fy, 80, 120)
             + f'<ellipse cx="350" cy="380" rx="170" ry="70" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(345, 215, 120, eyes="closed", mouth="smile") + paws(345, 365, 120)
             + '<text x="420" y="80" font-family="Arial" font-size="30" font-weight="bold" fill="#7986cb">z z z</text>'
             + mouse(70, 400, 0.95, "bow", scared=True) + mouse(145, 405, 0.95, "cap", scared=True))
    # 2. un șoricel urcă pe comodă, pisica doarme
    p.append(room(PW, PH, fy) + drawers(40, 120, 260, 230)
             + lying_sock(150, 92, 0.55, color="#66bb6a", rot=0) + lying_sock(225, 95, 0.5, color=RED, rot=0)
             + mouse(170, 285, 0.6, "bow") + mouse(250, 405, 0.6, "cap")
             + f'<ellipse cx="420" cy="350" rx="68" ry="34" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(395, 318, 36, eyes="closed", mouth="smile")
             + '<text x="420" y="260" font-family="Arial" font-size="22" font-weight="bold" fill="#7986cb">z z</text>')
    # 3. sertarul deschis cu șosete roșii
    p.append(f'<rect width="{PW}" height="{PH}" fill="#dfeefa"/>'
             + f'<rect x="20" y="40" width="460" height="60" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
             + f'<path d="M40,190 L460,190 L460,400 L40,400 Z" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
             + f'<path d="M60,190 L80,120 L420,120 L440,190 Z" fill="#455a64" stroke="{INK}" stroke-width="3"/>'
             + lying_sock(90, 140, 0.8, color="#66bb6a", rot=-8) + lying_sock(220, 135, 0.9, color=RED, rot=6)
             + lying_sock(150, 150, 0.85, color=RED, rot=-3)
             + f'<circle cx="250" cy="300" r="14" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
             + mouse(150, 200, 0.85, "cap") + mouse(340, 200, 0.85, "bow"))
    # 4. o șosetă merge, pisica deschide un ochi
    p.append(room(PW, PH, fy) + mouse_hole(40, fy, 70, 110)
             + f'<ellipse cx="400" cy="390" rx="150" ry="70" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(380, 220, 105, eyes="one", mouth="flat") + paws(380, 360, 105)
             + walking_sock(170, 395, 1.1, legs="bow", lean=-4))
    # 5. două șosete merg, pisica e mirată
    p.append(room(PW, PH, fy) + mouse_hole(250, fy, 70, 100)
             + f'<ellipse cx="400" cy="380" rx="120" ry="70" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(380, 190, 95, eyes="wide", mouth="o") + paws(390, 365, 95)
             + walking_sock(90, 400, 0.95, legs="cap", lean=-6) + walking_sock(205, 405, 0.8, legs="bow", lean=5))
    # 6. șoriceii sunt în siguranță în căsuță
    p.append(f'<rect width="{PW}" height="{PH}" fill="#dfeefa"/>'
             + f'<rect y="{fy}" width="{PW}" height="{PH - fy}" fill="#6f9fe0"/>'
             + f'<path d="M290,{fy} L290,180 A80,80 0 0 1 450,180 L450,{fy} Z" fill="#37474f" stroke="{INK}" stroke-width="4"/>'
             + mouse(335, 330, 0.85, "cap") + mouse(405, 335, 0.85, "bow")
             + lying_sock(300, 300, 0.85, color=RED, rot=-6)
             + f'<ellipse cx="60" cy="230" rx="110" ry="150" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(120, 170, 95, eyes="open", mouth="flat")
             + f'<ellipse cx="235" cy="300" rx="42" ry="30" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
             + '<text x="250" y="110" font-family="Arial" font-size="34" font-weight="bold" fill="#ef5350">?</text>')

    folder = ROOT / "assets/lectii/engleza-u4-l2/cadre"
    folder.mkdir(parents=True, exist_ok=True)
    for i, body in enumerate(p, 1):
        (folder / f"{i}.svg").write_text(svg(PW, PH, panel(i, body)), encoding="utf-8")

    # pagina întreagă: cele 6 cadre în grilă 2 × 3
    gap, pad = 20, 24
    W = pad * 2 + PW * 2 + gap
    H = pad * 2 + PH * 3 + gap * 2
    page = "".join(
        f'<svg x="{pad + (i % 2) * (PW + gap)}" y="{pad + (i // 2) * (PH + gap)}" width="{PW}" height="{PH}" viewBox="0 0 {PW} {PH}">'
        f'<rect width="{PW}" height="{PH}" fill="#fff"/>{panel(i + 1, body)}</svg>'
        for i, body in enumerate(p))
    (ROOT / "assets/lectii/engleza-u4-l2/pagina.svg").write_text(svg(W, H, page, bg="#fffdf7"), encoding="utf-8")


# ---------------------------------------------------------------- jucării
def ball(cx, cy, r):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
            f'<path d="M{cx},{cy - r} Q{cx - r*.9},{cy} {cx},{cy + r} Q{cx - r*.35},{cy} {cx},{cy - r} Z" fill="{RED}"/>'
            f'<path d="M{cx},{cy - r} Q{cx + r*.9},{cy} {cx},{cy + r} Q{cx + r*.35},{cy} {cx},{cy - r} Z" fill="#1e88e5"/>'
            f'<path d="M{cx - r},{cy} Q{cx},{cy - r*.35} {cx + r},{cy}" fill="none" stroke="#fdd835" stroke-width="{r*.18}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="3"/>')


def teddy(cx, cy, s=1.0):
    B, L = "#a1673a", "#d7a46f"
    return f'''
  <ellipse cx="{cx - 30*s}" cy="{cy + 52*s}" rx="{17*s}" ry="{13*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="{cx + 30*s}" cy="{cy + 52*s}" rx="{17*s}" ry="{13*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="{cx}" cy="{cy + 25*s}" rx="{36*s}" ry="{38*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="{cx}" cy="{cy + 30*s}" rx="{20*s}" ry="{22*s}" fill="{L}"/>
  <ellipse cx="{cx - 38*s}" cy="{cy + 18*s}" rx="{12*s}" ry="{20*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="{cx + 38*s}" cy="{cy + 18*s}" rx="{12*s}" ry="{20*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <circle cx="{cx - 24*s}" cy="{cy - 50*s}" r="{12*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <circle cx="{cx + 24*s}" cy="{cy - 50*s}" r="{12*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <circle cx="{cx}" cy="{cy - 28*s}" r="{30*s}" fill="{B}" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="{cx}" cy="{cy - 18*s}" rx="{14*s}" ry="{10*s}" fill="{L}"/>
  <circle cx="{cx}" cy="{cy - 22*s}" r="{4*s}" fill="{INK}"/>
  <circle cx="{cx - 11*s}" cy="{cy - 34*s}" r="{3.5*s}" fill="{INK}"/>
  <circle cx="{cx + 11*s}" cy="{cy - 34*s}" r="{3.5*s}" fill="{INK}"/>
  <path d="M{cx - 14*s},{cy - 4*s} L{cx + 14*s},{cy - 4*s} L{cx},{cy + 8*s} Z" fill="{RED}" stroke="{INK}" stroke-width="2"/>'''


def doll(cx, cy, s=1.0):
    return f'''
  <path d="M{cx - 9*s},{cy + 40*s} L{cx - 11*s},{cy + 78*s} M{cx + 9*s},{cy + 40*s} L{cx + 11*s},{cy + 78*s}" stroke="{SKIN}" stroke-width="{9*s}"/>
  <ellipse cx="{cx - 13*s}" cy="{cy + 80*s}" rx="{9*s}" ry="{5*s}" fill="#7b1fa2"/>
  <ellipse cx="{cx + 13*s}" cy="{cy + 80*s}" rx="{9*s}" ry="{5*s}" fill="#7b1fa2"/>
  <path d="M{cx - 16*s},{cy - 6*s} L{cx + 16*s},{cy - 6*s} L{cx + 34*s},{cy + 46*s} L{cx - 34*s},{cy + 46*s} Z" fill="#f48fb1" stroke="{INK}" stroke-width="3"/>
  <path d="M{cx - 18*s},{cy + 2*s} L{cx - 32*s},{cy + 28*s} M{cx + 18*s},{cy + 2*s} L{cx + 32*s},{cy + 28*s}" stroke="{SKIN}" stroke-width="{8*s}"/>
  <path d="M{cx - 26*s},{cy - 30*s} Q{cx - 44*s},{cy + 0*s} {cx - 34*s},{cy + 18*s} M{cx + 26*s},{cy - 30*s} Q{cx + 44*s},{cy + 0*s} {cx + 34*s},{cy + 18*s}" fill="none" stroke="#fbc02d" stroke-width="{10*s}"/>
  {kid_face(cx, cy - 30*s, 24*s, "#fbc02d")}'''


def toy_car(x, y, s=1.0, color="#1e88e5"):
    return f'''
  <path d="M{x},{y} L{x},{y - 28*s} Q{x},{y - 34*s} {x + 8*s},{y - 34*s} L{x + 30*s},{y - 34*s} L{x + 46*s},{y - 58*s} L{x + 100*s},{y - 58*s}
           L{x + 118*s},{y - 34*s} L{x + 138*s},{y - 32*s} Q{x + 146*s},{y - 30*s} {x + 146*s},{y - 20*s} L{x + 146*s},{y} Z" fill="{color}" stroke="{INK}" stroke-width="3"/>
  <path d="M{x + 50*s},{y - 52*s} L{x + 70*s},{y - 52*s} L{x + 70*s},{y - 36*s} L{x + 38*s},{y - 36*s} Z M{x + 78*s},{y - 52*s} L{x + 97*s},{y - 52*s} L{x + 110*s},{y - 36*s} L{x + 78*s},{y - 36*s} Z" fill="#bfe3ff" stroke="{INK}" stroke-width="2.5"/>
  <circle cx="{x + 32*s}" cy="{y}" r="{15*s}" fill="{INK}"/><circle cx="{x + 32*s}" cy="{y}" r="{6*s}" fill="#cfd8dc"/>
  <circle cx="{x + 114*s}" cy="{y}" r="{15*s}" fill="{INK}"/><circle cx="{x + 114*s}" cy="{y}" r="{6*s}" fill="#cfd8dc"/>'''


def kite(cx, cy, s=1.0):
    return f'''
  <path d="M{cx},{cy + 80*s} Q{cx - 30*s},{cy + 130*s} {cx + 10*s},{cy + 170*s} Q{cx + 40*s},{cy + 200*s} {cx},{cy + 240*s}" fill="none" stroke="{INK}" stroke-width="2"/>
  <path d="M{cx - 12*s},{cy + 120*s} l12,8 -12,8 z M{cx + 4*s},{cy + 175*s} l12,8 -12,8 z M{cx - 4*s},{cy + 222*s} l12,8 -12,8 z" fill="{RED}"/>
  <polygon points="{cx},{cy - 80*s} {cx + 60*s},{cy} {cx},{cy + 80*s} {cx - 60*s},{cy}" fill="#fdd835" stroke="{INK}" stroke-width="3"/>
  <polygon points="{cx},{cy - 80*s} {cx + 60*s},{cy} {cx},{cy}" fill="{RED}"/>
  <polygon points="{cx},{cy + 80*s} {cx - 60*s},{cy} {cx},{cy}" fill="{RED}"/>
  <polygon points="{cx},{cy - 80*s} {cx + 60*s},{cy} {cx},{cy + 80*s} {cx - 60*s},{cy}" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M{cx},{cy - 80*s} L{cx},{cy + 80*s} M{cx - 60*s},{cy} L{cx + 60*s},{cy}" stroke="{INK}" stroke-width="2"/>'''


def plane(x, y, s=1.0):
    return f'''
  <path d="M{x + 20*s},{y - 18*s} L{x + 6*s},{y - 52*s} L{x + 24*s},{y - 52*s} L{x + 44*s},{y - 18*s} Z" fill="{RED}" stroke="{INK}" stroke-width="3"/>
  <path d="M{x},{y - 22*s} Q{x},{y - 36*s} {x + 20*s},{y - 36*s} L{x + 120*s},{y - 36*s} Q{x + 150*s},{y - 30*s} {x + 150*s},{y - 18*s} Q{x + 150*s},{y - 6*s} {x + 120*s},{y} L{x + 20*s},{y} Q{x},{y} {x},{y - 22*s} Z" fill="#eceff1" stroke="{INK}" stroke-width="3"/>
  <path d="M{x + 60*s},{y - 18*s} L{x + 40*s},{y + 22*s} L{x + 64*s},{y + 22*s} L{x + 96*s},{y - 18*s} Z" fill="#1e88e5" stroke="{INK}" stroke-width="3"/>
  <circle cx="{x + 108*s}" cy="{y - 22*s}" r="{5*s}" fill="#90caf9" stroke="{INK}" stroke-width="2"/>
  <circle cx="{x + 90*s}" cy="{y - 22*s}" r="{5*s}" fill="#90caf9" stroke="{INK}" stroke-width="2"/>
  <circle cx="{x + 72*s}" cy="{y - 22*s}" r="{5*s}" fill="#90caf9" stroke="{INK}" stroke-width="2"/>'''


def balloon(cx, cy, r, color="#8e24aa", string_to=None):
    sx, sy = string_to or (cx, cy + r * 3)
    return (f'<path d="M{cx},{cy + r*1.25} Q{cx - 18},{(cy + sy)/2} {sx},{sy}" fill="none" stroke="{INK}" stroke-width="2"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r*1.2}" fill="{color}" stroke="{INK}" stroke-width="3"/>'
            f'<path d="M{cx - 7},{cy + r*1.32} L{cx + 7},{cy + r*1.32} L{cx},{cy + r*1.18} Z" fill="{color}" stroke="{INK}" stroke-width="2"/>'
            f'<ellipse cx="{cx - r*.35}" cy="{cy - r*.45}" rx="{r*.18}" ry="{r*.3}" fill="#ffffff" opacity=".5"/>')


def bubble(x, y, w, text, tail="left", size=22):
    h = size * 1.9
    tx = x + 24 if tail == "left" else x + w - 24
    return (f'<path d="M{tx - 10},{y + h - 2} L{tx + (-14 if tail == "left" else 14)},{y + h + 20} L{tx + 12},{y + h - 2} Z" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2}" fill="#ffffff" stroke="{INK}" stroke-width="3"/>'
            f'<rect x="{tx - 9}" y="{y + h - 6}" width="20" height="8" fill="#ffffff"/>'
            f'<text x="{x + w/2}" y="{y + h/2 + size*.36}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="{size}" fill="{INK}">{text}</text>')


def lesson3():
    W, H = 1200, 700
    b = [room(W, H, 470)]
    b.append(f'''
  <rect x="420" y="300" width="380" height="16" rx="4" fill="#ffffff" stroke="{INK}" stroke-width="3"/>
  <path d="M450,316 L470,345 M770,316 L750,345" stroke="{INK}" stroke-width="4"/>
  <rect x="890" y="60" width="160" height="120" rx="6" fill="#bfe3ff" stroke="{INK}" stroke-width="4"/>
  <path d="M970,60 L970,180 M890,120 L1050,120" stroke="{INK}" stroke-width="4"/>
  <ellipse cx="560" cy="615" rx="300" ry="62" fill="#ffcc80" stroke="#ffffff" stroke-width="5" stroke-dasharray="14 10"/>''')
    b.append(kite(200, 170, 1.0))                     # zmeu: x 140–260, y 90–250 (+ coadă)
    b.append(plane(460, 300, 1.0))                    # avion pe raft: x 460–610, y 248–322
    b.append(teddy(700, 230, 1.0))                    # ursuleț pe raft: x 650–750, y 168–295
    b.append(doll(330, 440, 1.25))                    # păpușă pe jos: x 285–375, y 370–550
    b.append(ball(560, 590, 48))                      # minge: x 512–608, y 542–638
    b.append(toy_car(700, 650, 1.0, "#e53935"))       # mașinuță: x 700–846, y 592–665
    # cutia de jucării, cu balonul legat de ea
    b.append(balloon(1040, 270, 52, "#8e24aa", string_to=(1030, 500)))   # balon: x 988–1092, y 207–340
    b.append(f'''
  <path d="M920,500 L1150,500 L1150,650 L920,650 Z" fill="#ffb74d" stroke="{INK}" stroke-width="3"/>
  <path d="M912,500 L1158,500 L1170,470 L924,470 Z" fill="#ffa726" stroke="{INK}" stroke-width="3"/>
  <text x="1035" y="590" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="40" fill="#ffffff" stroke="{INK}" stroke-width="1.5">TOYS</text>''')
    # pisica doarme pe covor
    b.append(f'''
  <ellipse cx="150" cy="612" rx="78" ry="34" fill="{CAT}" stroke="{INK}" stroke-width="3"/>
  {cat_head(95, 590, 30, eyes="closed", mouth="smile")}
  <text x="120" y="530" font-family="Arial" font-size="26" font-weight="bold" fill="#7986cb">z z</text>''')
    out = ROOT / "assets/lectii/engleza-u5-l1/scena.svg"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(svg(W, H, "".join(b)), encoding="utf-8")


def write_story(folder, bodies):
    folder = ROOT / folder
    (folder / "cadre").mkdir(parents=True, exist_ok=True)
    for i, body in enumerate(bodies, 1):
        (folder / "cadre" / f"{i}.svg").write_text(svg(PW, PH, panel(i, body)), encoding="utf-8")
    gap, pad = 20, 24
    W, H = pad * 2 + PW * 2 + gap, pad * 2 + PH * 3 + gap * 2
    page = "".join(
        f'<svg x="{pad + (i % 2) * (PW + gap)}" y="{pad + (i // 2) * (PH + gap)}" width="{PW}" height="{PH}" viewBox="0 0 {PW} {PH}">'
        f'<rect width="{PW}" height="{PH}" fill="#fff"/>{panel(i + 1, body)}</svg>' for i, body in enumerate(bodies))
    (folder / "pagina.svg").write_text(svg(W, H, page, bg="#fffdf7"), encoding="utf-8")


def lesson4():
    fy = 340
    sleeping_cat = lambda x, y, R: (f'<ellipse cx="{x + R*.9}" cy="{y + R*.55}" rx="{R*1.6}" ry="{R*.8}" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
                                    + cat_head(x, y, R, eyes="closed", mouth="smile"))
    p = []
    # 1. șoriceii se joacă cu mingea
    p.append(room(PW, PH, fy) + mouse(110, 405, 0.95, "cap") + mouse(390, 405, 0.95, "bow")
             + ball(250, 190, 34) + '<path d="M150,250 Q200,170 225,185 M350,250 Q300,170 275,185" fill="none" stroke="#90a4ae" stroke-width="3" stroke-dasharray="6 8"/>'
             + bubble(70, 40, 140, "Catch!"))
    # 2. mingea se rostogolește spre pisică
    p.append(room(PW, PH, fy) + mouse(80, 400, 0.85, "cap", scared=True) + mouse(150, 405, 0.85, "bow", scared=True)
             + ball(270, 380, 30) + '<path d="M200,395 l-30,0 M205,375 l-26,-6 M205,410 l-26,6" stroke="#90a4ae" stroke-width="4"/>'
             + sleeping_cat(400, 330, 45) + bubble(70, 40, 150, "Oh no!"))
    # 3. mingea s-a oprit lângă pisica adormită; șoriceii merg în vârful picioarelor
    p.append(room(PW, PH, fy) + sleeping_cat(300, 250, 90) + paws(300, 335, 90) + ball(130, 380, 30)
             + mouse(60, 410, 0.7, "cap") + mouse(205, 410, 0.7, "bow")
             + '<text x="420" y="90" font-family="Arial" font-size="28" font-weight="bold" fill="#7986cb">z z z</text>'
             + bubble(70, 40, 190, "Be quiet!"))
    # 4. pisica se trezește și vede mingea; șoriceii sunt speriați
    p.append(room(PW, PH, fy) + f'<ellipse cx="380" cy="390" rx="140" ry="70" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(360, 210, 100, eyes="wide", mouth="o") + paws(360, 350, 100) + ball(170, 380, 32)
             + mouse(50, 405, 0.7, "cap", scared=True) + mouse(110, 408, 0.7, "bow", scared=True))
    # 5. pisica le dă mingea înapoi
    p.append(room(PW, PH, fy) + f'<ellipse cx="400" cy="390" rx="130" ry="70" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(390, 220, 90, eyes="open", mouth="smile") + paws(360, 352, 90) + ball(210, 370, 32)
             + '<path d="M260,345 l-30,-4 M262,370 l-32,0" stroke="#90a4ae" stroke-width="4"/>'
             + mouse(70, 405, 0.8, "cap") + mouse(140, 408, 0.8, "bow") + bubble(240, 40, 220, "Here you are!", tail="right"))
    # 6. se joacă toți trei
    p.append(room(PW, PH, fy) + f'<ellipse cx="380" cy="380" rx="110" ry="60" fill="{CAT}" stroke="{INK}" stroke-width="3"/>'
             + cat_head(380, 230, 80, eyes="open", mouth="smile") + paws(380, 345, 80)
             + ball(230, 170, 32) + mouse(80, 405, 0.85, "cap") + mouse(170, 408, 0.85, "bow")
             + bubble(70, 40, 160, "Thank you!") + bubble(300, 40, 170, "Let's play!", tail="right"))
    write_story("assets/lectii/engleza-u5-l2", p)


if __name__ == "__main__":
    lesson1()
    panels()
    lesson3()
    lesson4()
    print("Ilustrațiile au fost generate.")
