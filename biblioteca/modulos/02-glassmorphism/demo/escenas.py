"""Genera las 5 escenas de fondo de la demo del vidrio (SVG, 1600×1000), una por estilo.

No son fotografías: son ilustraciones del estudio pensadas como banco de pruebas del material.
Cada una tiene a propósito zonas MUY claras, zonas MUY oscuras y detalle fino (ventanas, olas,
rayas, estrellas) para que se vea qué hace el desenfoque y se compruebe que el texto se lee
sobre cualquier parte. Determinista (semilla fija): mismo SVG en cada ejecución.

    python3 demo/escenas.py
"""
import random
from pathlib import Path

W, H = 1600, 1000
OUT = Path(__file__).parent / 'escenas'


def svg(defs, cuerpo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" '
            f'preserveAspectRatio="xMidYMid slice"><defs>{defs}</defs>{cuerpo}</svg>\n')


def lineal(id_, paradas, x2=0, y2=1):
    s = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in paradas)
    return f'<linearGradient id="{id_}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>'


def radial(id_, cx, cy, r, paradas):
    s = ''.join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in paradas)
    return f'<radialGradient id="{id_}" cx="{cx}" cy="{cy}" r="{r}">{s}</radialGradient>'


def ciudad():
    """Corporativo: avenida financiera al anochecer; cielo naranja→azul, torres con ventanas encendidas."""
    r = random.Random(1)
    defs = lineal('cielo', [(0, '#0E1B3D'), (0.45, '#2B4A8B'), (0.72, '#E9915A'), (0.86, '#FFE2B0')])
    defs += radial('sol', .62, .8, .35, [(0, '#FFF6DA', 1), (.4, '#FFC37A', .55), (1, '#FFC37A', 0)])
    c = f'<rect width="{W}" height="{H}" fill="url(#cielo)"/><rect width="{W}" height="{H}" fill="url(#sol)"/>'
    x = -20
    while x < W:
        w = r.randint(90, 190); h = r.randint(320, 780); y = H - h
        tono = r.choice(['#0B1530', '#111E3F', '#16264D', '#0A1128'])
        c += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{tono}"/>'
        for fy in range(y + 18, H - 30, 22):
            for fx in range(x + 10, x + w - 12, 16):
                if r.random() < .38:
                    c += f'<rect x="{fx}" y="{fy}" width="8" height="11" fill="{r.choice(["#FFD98A", "#FFF3D1", "#9CC4FF"])}"/>'
        x += w + r.randint(4, 26)
    c += f'<rect y="{H - 60}" width="{W}" height="60" fill="#05080F"/>'
    return svg(defs, c)


def costa():
    """Lujo: costa al atardecer; cielo arena y bronce, mar con destellos, playa clara."""
    r = random.Random(2)
    defs = lineal('cielo', [(0, '#3E5A66'), (0.4, '#C9A27C'), (0.62, '#F6E3C8')])
    defs += lineal('mar', [(0, '#5D7F86'), (1, '#1C2E33')])
    defs += radial('sol', .3, .6, .22, [(0, '#FFFFFF', 1), (.35, '#FFE7C2', .8), (1, '#FFE7C2', 0)])
    c = f'<rect width="{W}" height="{H}" fill="url(#cielo)"/><rect width="{W}" height="{H}" fill="url(#sol)"/>'
    c += f'<path d="M0 560 Q 260 520 520 548 T 1100 540 T 1600 530 V 640 H0 Z" fill="#2F4A50" opacity=".55"/>'
    c += f'<rect y="600" width="{W}" height="260" fill="url(#mar)"/>'
    for _ in range(420):
        x = r.uniform(0, W); y = r.uniform(605, 850); w = r.uniform(8, 60)
        c += f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="2" fill="#FFF4E0" opacity="{r.uniform(.25, .9):.2f}"/>'
    c += f'<path d="M0 820 Q 400 790 800 830 T 1600 815 V {H} H0 Z" fill="#F3EEE7"/>'
    c += f'<path d="M0 860 Q 500 840 900 870 T 1600 860 V {H} H0 Z" fill="#E4D6C2"/>'
    return svg(defs, c)


def montana():
    """Aventura: cordillera de día; cielo azul intenso, nieve blanca, bosque verde muy oscuro."""
    r = random.Random(3)
    defs = lineal('cielo', [(0, '#1C6BFF'), (0.6, '#8EC5FF'), (1, '#DDF0FF')])
    c = f'<rect width="{W}" height="{H}" fill="url(#cielo)"/>'
    for cx, cy, s in ((300, 160, 1.2), (1250, 120, 1), (900, 230, .7)):
        c += f'<g fill="#FFFFFF" opacity=".95"><ellipse cx="{cx}" cy="{cy}" rx="{110*s:.0f}" ry="{34*s:.0f}"/><ellipse cx="{cx+60*s:.0f}" cy="{cy-18*s:.0f}" rx="{70*s:.0f}" ry="{36*s:.0f}"/></g>'
    c += '<path d="M0 640 L220 380 L330 470 L560 230 L760 520 L940 330 L1160 560 L1350 300 L1600 520 V1000 H0 Z" fill="#3B4A63"/>'
    c += '<path d="M560 230 L500 320 L540 310 L580 350 L620 300 L660 330 Z M1350 300 L1300 370 L1340 360 L1380 395 L1410 355 Z M220 380 L180 430 L230 420 L260 440 Z" fill="#FFFFFF"/>'
    c += '<path d="M0 760 Q 300 640 620 720 T 1200 690 T 1600 700 V1000 H0 Z" fill="#1F5B3A"/>'
    x = 0
    while x < W:
        h = r.randint(60, 150); y = r.randint(800, 860)
        c += f'<path d="M{x} {y} l{h*.22:.0f} {-h} l{h*.22:.0f} {h} Z" fill="{r.choice(["#0B2A1A", "#0F3522", "#082014"])}"/>'
        x += r.randint(14, 34)
    c += f'<rect y="{H-120}" width="{W}" height="120" fill="#061A10"/>'
    return svg(defs, c)


def surreal():
    """Cinemático: horizonte surreal; esfera durazno sobre niebla, arco negro y luz casi blanca."""
    defs = lineal('cielo', [(0, '#15171C'), (0.55, '#5C5A6E'), (0.8, '#E9C9B5'), (1, '#F5F5F2')])
    defs += radial('orbe', .5, .5, .5, [(0, '#FFE6D9', 1), (.6, '#FFB59C', 1), (1, '#D9826A', 1)])
    c = f'<rect width="{W}" height="{H}" fill="url(#cielo)"/>'
    c += '<circle cx="1060" cy="430" r="230" fill="url(#orbe)"/>'
    c += f'<rect y="760" width="{W}" height="240" fill="#F5F5F2"/>'
    for i in range(30):
        c += f'<rect y="{760 + i*8}" width="{W}" height="1" fill="#23272E" opacity="{.05 + i*.012:.3f}"/>'
    c += '<path d="M280 1000 V540 A 170 170 0 0 1 620 540 V1000 H560 V560 A 110 110 0 0 0 340 560 V1000 Z" fill="#0B0D10"/>'
    for i in range(14):
        c += f'<line x1="{i*120}" y1="0" x2="{i*120 + 40}" y2="760" stroke="#F5F5F2" stroke-opacity=".08"/>'
    return svg(defs, c)


def neon():
    """Fricode: espacio oscuro con resplandores violeta y cian, rejilla técnica y puntos de luz."""
    r = random.Random(5)
    defs = radial('a', .25, .35, .45, [(0, '#8C3CDD', .95), (1, '#8C3CDD', 0)])
    defs += radial('b', .8, .7, .45, [(0, '#2AD4FF', .7), (1, '#2AD4FF', 0)])
    defs += radial('c', .62, .2, .25, [(0, '#FFFFFF', .95), (1, '#FFFFFF', 0)])
    c = f'<rect width="{W}" height="{H}" fill="#020202"/>'
    c += f'<rect width="{W}" height="{H}" fill="url(#a)"/><rect width="{W}" height="{H}" fill="url(#b)"/><rect width="{W}" height="{H}" fill="url(#c)"/>'
    for x in range(0, W, 40):
        c += f'<line x1="{x}" y1="0" x2="{x}" y2="{H}" stroke="#FFFFFF" stroke-opacity=".07"/>'
    for y in range(0, H, 40):
        c += f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#FFFFFF" stroke-opacity=".07"/>'
    for _ in range(160):
        c += f'<circle cx="{r.uniform(0, W):.0f}" cy="{r.uniform(0, H):.0f}" r="{r.uniform(.8, 2.4):.1f}" fill="#FFFFFF" opacity="{r.uniform(.3, 1):.2f}"/>'
    return svg(defs, c)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for nombre, f in (('ciudad', ciudad), ('costa', costa), ('montana', montana), ('surreal', surreal), ('neon', neon)):
        (OUT / f'{nombre}.svg').write_text(f(), encoding='utf-8')
        print(nombre, len((OUT / f'{nombre}.svg').read_bytes()) // 1024, 'KB')
