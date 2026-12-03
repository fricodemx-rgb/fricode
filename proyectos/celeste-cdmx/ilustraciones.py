"""Ilustraciones de la CDMX en silueta (hora azul): una por ranura de fotos.json.
Monumentos en negro contra cielo celeste; luces de ventana mínimas. Se escriben en img/<id>.svg.
No son fotografías: el pie de página lo dice. Uso: python3 ilustraciones.py"""
import math, random
from pathlib import Path

OUT = Path(__file__).parent / 'img'
OUT.mkdir(exist_ok=True)
NEGRO = '#050608'
LEJOS = '#121B24'
MEDIO = '#0B1118'
LUZ = '#DCEAF3'

def cielo(w, h, hz, sid):
    return f'''<defs>
<linearGradient id="c{sid}" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#05070A"/><stop offset="{hz*.45/h:.3f}" stop-color="#0E1A25"/>
 <stop offset="{hz*.8/h:.3f}" stop-color="#2E5673"/><stop offset="{hz/h:.3f}" stop-color="#8FC0DE"/>
 <stop offset="{min(1,hz/h+.001):.3f}" stop-color="{NEGRO}"/><stop offset="1" stop-color="{NEGRO}"/></linearGradient>
<radialGradient id="h{sid}" cx=".5" cy="{hz/h:.3f}" r=".6"><stop offset="0" stop-color="#BFE0F2" stop-opacity=".55"/><stop offset=".5" stop-color="#5E9CC4" stop-opacity=".12"/><stop offset="1" stop-color="#5E9CC4" stop-opacity="0"/></radialGradient>
<linearGradient id="r{sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC0DE" stop-opacity=".22"/><stop offset=".5" stop-color="#8FC0DE" stop-opacity="0"/></linearGradient>
</defs>
<rect width="{w}" height="{h}" fill="url(#c{sid})"/>
<rect width="{w}" height="{h}" fill="url(#h{sid})"/>'''

def domo(cx, base, w, hh, color=NEGRO):
    k = hh * 1.33
    return f'<path d="M{cx-w/2:.1f},{base} C{cx-w/2:.1f},{base-k:.1f} {cx+w/2:.1f},{base-k:.1f} {cx+w/2:.1f},{base} Z" fill="{color}"/>'

def rect(x, y, w, h, color=NEGRO, extra=''):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{color}" {extra}/>'

def ventanas(x0, y0, x1, y1, paso_x, paso_y, prob, seed, w=5, h=8, op=.55):
    random.seed(seed)
    out = []
    y = y0
    while y < y1:
        x = x0
        while x < x1:
            if random.random() < prob:
                out.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="{w}" height="{h}" fill="{LUZ}" opacity="{op*random.uniform(.5,1):.2f}"/>')
            x += paso_x
        y += paso_y
    return ''.join(out)

def arbol(cx, base, r, color=NEGRO, seed=0):
    random.seed(seed)
    c = [f'<rect x="{cx-r*.06:.1f}" y="{base-r*1.2:.1f}" width="{r*.12:.1f}" height="{r*1.2:.1f}" fill="{color}"/>']
    for _ in range(7):
        c.append(f'<circle cx="{cx+random.uniform(-r*.6,r*.6):.1f}" cy="{base-r*1.5+random.uniform(-r*.5,r*.4):.1f}" r="{r*random.uniform(.45,.7):.1f}" fill="{color}"/>')
    return ''.join(c)

def ahuejote(cx, base, alto, color=NEGRO):
    return f'<ellipse cx="{cx}" cy="{base-alto/2}" rx="{alto*.075:.1f}" ry="{alto/2:.1f}" fill="{color}"/>'

def reflejo(contenido, eje, sid, alto):
    return f'<g transform="translate(0,{2*eje}) scale(1,-1)" opacity=".22">{contenido}</g><rect y="{eje}" width="100%" height="{alto}" fill="url(#r{sid})"/>'

def svg(nombre, w, h, cuerpo):
    (OUT / f'{nombre}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{cuerpo}</svg>')

# 1. Palacio de Bellas Artes (hero, monumento a la derecha: el texto va a la izquierda)
W, H, S = 2400, 1400, 'ba'
cx, b = 1600, 1110
edif = ''.join([
    rect(cx-560, b-250, 1120, 250), rect(cx-220, b-330, 440, 330),
    rect(cx-150, b-390, 300, 70), domo(cx, b-390, 330, 200),
    rect(cx-34, b-680, 68, 56), domo(cx, b-680, 90, 40), rect(cx-5, b-760, 10, 50),
    domo(cx-430, b-250, 150, 80), domo(cx+430, b-250, 150, 80),
    rect(cx-438, b-372, 16, 30), rect(cx+422, b-372, 16, 30),
    f'<path d="M{cx-560},{b-250} l20,-46 l20,46 Z M{cx+520},{b-250} l20,-46 l20,46 Z" fill="{NEGRO}"/>',
])
arcos = ''.join(f'<path d="M{x},{b} v-120 a34,34 0 0 1 68,0 v120 Z" fill="#9CCBE8" opacity=".16"/>' for x in (cx-150, cx-34, cx+82))
luces = ventanas(cx-540, b-230, cx-240, b-30, 42, 56, .35, 1) + ventanas(cx+240, b-230, cx+540, b-30, 42, 56, .35, 2)
alameda = ''.join(arbol(x, b+40, r, seed=i) for i, (x, r) in enumerate([(120,110),(320,140),(560,120),(780,100),(2220,130),(2360,110)]))
svg('bellas-artes', W, H, cielo(W, H, b, S) + edif + arcos + luces + alameda + reflejo(edif, b, S, H-b) + rect(0, b, W, 2, '#8FC0DE', 'opacity=".25"'))

# 2. Zócalo y Catedral
W, H, S = 1600, 1100, 'zo'
b = 800
def torre(x):
    return rect(x-60, b-430, 120, 430) + rect(x-48, b-500, 96, 70) + f'<path d="M{x-48},{b-500} C{x-48},{b-600} {x-14},{b-610} {x},{b-640} C{x+14},{b-610} {x+48},{b-600} {x+48},{b-500} Z" fill="{NEGRO}"/>' + rect(x-3, b-680, 6, 44)
cat = rect(560, b-300, 760, 300) + torre(560) + torre(1320) + rect(860, b-360, 160, 60) + domo(940, b-360, 150, 110) + rect(934, b-520, 12, 40) + ventanas(640, b-280, 1260, b-40, 36, 60, .3, 3)
asta = rect(300, b-560, 8, 560) + f'<path d="M308,{b-556} C380,{b-540} 420,{b-580} 500,{b-560} L500,{b-440} C420,{b-460} 380,{b-420} 308,{b-436} Z" fill="{NEGRO}"/>'
lejos = rect(0, b-180, 560, 180, LEJOS) + rect(1320, b-210, 280, 210, LEJOS) + ventanas(20, b-160, 540, b-20, 30, 40, .25, 4, op=.35)
svg('centro-historico', W, H, cielo(W, H, b, S) + lejos + cat + asta + reflejo(cat + asta, b, S, H-b))

# 3. Xochimilco al amanecer (vertical)
W, H, S = 1100, 1500, 'xo'
b = 900
arboles = ''.join(ahuejote(x, b, a, LEJOS if i % 2 else MEDIO) for i, (x, a) in enumerate([(60,420),(140,520),(230,380),(860,460),(950,560),(1040,400)]))
def trajinera(x, y, s, color=NEGRO):
    # Casco largo y bajo, techo plano con postes y el arco del letrero en la proa; el remero con su pértiga.
    L = 200 * s
    p = f'<path d="M{x-L},{y} L{x+L},{y} L{x+L-30*s},{y+26*s} L{x-L+30*s},{y+26*s} Z" fill="{color}"/>'
    p += rect(x-L+40*s, y-96*s, 2*L-60*s, 12*s, color)
    p += ''.join(rect(x+dx*s, y-96*s, 5*s, 96*s, color) for dx in (-150, -60, 30, 120))
    p += f'<path d="M{x-L+10*s},{y-84*s} v-36 a{55*s},{42*s} 0 0 1 {110*s},0 v36 Z" fill="{color}"/>'
    p += f'<line x1="{x+L-10*s}" y1="{y+40*s}" x2="{x+L+40*s}" y2="{y-190*s}" stroke="{color}" stroke-width="{4*s}"/>'
    p += f'<circle cx="{x+L-6*s}" cy="{y-46*s}" r="{10*s}" fill="{color}"/>' + rect(x+L-14*s, y-36*s, 16*s, 36*s, color)
    return p
botes = trajinera(240, b+170, .75, MEDIO) + trajinera(820, b+150, .7, MEDIO) + trajinera(520, b+80, 1.2)
niebla = f'<rect y="{b-140}" width="{W}" height="180" fill="#BFE0F2" opacity=".10"/>'
svg('xochimilco', W, H, cielo(W, H, b, S) + arboles + niebla + reflejo(arboles, b, S, H-b) + botes)

# 4. Coyoacán: parroquia de San Juan Bautista y jardín
W, H, S = 1600, 1000, 'co'
b = 760
igl = rect(860, b-260, 420, 260) + rect(760, b-470, 130, 470) + rect(778, b-540, 94, 70) + domo(825, b-540, 94, 60) + rect(822, b-640, 6, 36) + f'<path d="M1070,{b-260} l110,-90 l100,90 Z" fill="{NEGRO}"/>'
igl += ''.join(f'<path d="M{x},{b} v-80 a30,30 0 0 1 60,0 v80 Z" fill="#9CCBE8" opacity=".14"/>' for x in (900, 1000, 1100, 1200))
arbs = ''.join(arbol(x, b+10, r, seed=10+i) for i, (x, r) in enumerate([(120,120),(330,150),(560,130),(1420,140),(1560,110)]))
svg('coyoacan', W, H, cielo(W, H, b, S) + igl + arbs + rect(0, b, W, H-b))

# 5. Castillo de Chapultepec sobre el cerro
W, H, S = 1600, 1000, 'ch'
b = 820
cerro = f'<path d="M0,{b} C300,{b-60} 480,{b-300} 800,{b-320} C1120,{b-300} 1300,{b-60} 1600,{b} L1600,{H} L0,{H} Z" fill="{NEGRO}"/>'
cima = b - 318
cast = f'<path d="M520,{cima+90} L560,{cima} L1040,{cima} L1080,{cima+90} Z" fill="{NEGRO}"/>' + rect(560, cima-110, 480, 110) + ''.join(rect(560+i*24, cima-128, 14, 18) for i in range(20)) + rect(880, cima-230, 90, 230) + ''.join(rect(880+i*22, cima-248, 14, 18) for i in range(4)) + rect(922, cima-320, 4, 90) + f'<path d="M926,{cima-318} l60,16 l-60,16 Z" fill="{NEGRO}"/>'
cast += ventanas(580, cima-96, 1020, cima-16, 30, 40, .45, 5)
bosque = ''.join(arbol(x, b-abs(800-x)*.08+40, r, seed=20+i) for i, (x, r) in enumerate([(380,90),(520,110),(660,100),(1060,100),(1200,110),(1320,90)]))
svg('chapultepec', W, H, cielo(W, H, b-300, S) + rect(0, b-240, W, 240, LEJOS) + cast + cerro + bosque)

# 6. Roma y Condesa: avenida arbolada con edificios art déco
W, H, S = 1600, 900, 'rc'
b = 720
def deco(x, w, alto, color=NEGRO, seed=0):
    p = rect(x, b-alto, w, alto, color) + rect(x+w*.15, b-alto-30, w*.7, 30, color) + rect(x+w*.3, b-alto-56, w*.4, 26, color)
    return p + ventanas(x+12, b-alto+20, x+w-12, b-40, 26, 44, .4, seed, w=8, h=14, op=.45)
calle = deco(0, 260, 360, seed=31) + deco(270, 220, 300, MEDIO, 32) + deco(1100, 230, 320, MEDIO, 33) + deco(1340, 260, 380, seed=34)
copa = ''.join(arbol(x, b+30, r, seed=40+i) for i, (x, r) in enumerate([(560,110),(700,95),(800,80),(900,95),(1040,110)]))
faroles = ''.join(rect(x, b-300, 5, 300) + rect(x-14, b-304, 33, 5) + f'<circle cx="{x+2}" cy="{b-292}" r="6" fill="{LUZ}" opacity=".85"/>' for x in (420, 1180))
svg('roma-condesa', W, H, cielo(W, H, b, S) + calle + copa + faroles + rect(0, b, W, H-b))

# 7. Museo Nacional de Antropología: el paraguas y su cascada
W, H, S = 1600, 900, 'an'
b = 700
techo = rect(200, b-430, 1200, 46) + rect(770, b-384, 60, 384) + ''.join(f'<line x1="{x}" y1="{b-384}" x2="{x}" y2="{b-150}" stroke="#9CCBE8" stroke-opacity=".35" stroke-width="2"/>' for x in range(790, 812, 5))
muros = rect(0, b-260, 200, 260, MEDIO) + rect(1400, b-260, 200, 260, MEDIO) + rect(0, b-430, 1600, 14, MEDIO)
svg('antropologia', W, H, cielo(W, H, b, S) + muros + techo + reflejo(techo, b, S, H-b) + rect(0, b, W, 3, '#8FC0DE', 'opacity=".3"'))

# 8. Ángel de la Independencia sobre Reforma (vertical)
W, H, S = 1000, 1500, 'an2'
b = 1240
torres = ''.join(rect(x, b-hh, w, hh, LEJOS) + ventanas(x+10, b-hh+20, x+w-10, b-20, 22, 30, .3, 50+i, op=.35) for i, (x, w, hh) in enumerate([(20,140,760),(180,110,560),(700,150,900),(860,120,640)]))
col = rect(470, b-760, 60, 760) + rect(440, b-120, 120, 120) + rect(380, b-40, 240, 40) + rect(460, b-790, 80, 30)
angel = f'<path d="M500,{b-900} l-14,40 l-50,-30 l44,52 l8,48 h24 l8,-48 l44,-52 l-50,30 Z" fill="#D9C18A"/><circle cx="500" cy="{b-910}" r="10" fill="#D9C18A"/>'
svg('angel', W, H, cielo(W, H, b, S) + torres + col + angel + rect(0, b, W, H-b))
print('ilustraciones:', sorted(p.name for p in OUT.glob('*.svg')))
