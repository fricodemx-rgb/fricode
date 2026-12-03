import random, math
random.seed(7)
W,H=1400,640
def ridge(y0, amp, rough, n=9, seed=0, peaks=None):
    random.seed(seed)
    pts=[0.0]*(2**n+1)
    pts[0]=random.uniform(-1,1)*amp*.4; pts[-1]=random.uniform(-1,1)*amp*.4
    step=len(pts)-1; a=amp
    while step>1:
        h=step//2
        for i in range(h,len(pts)-1,step):
            pts[i]=(pts[i-h]+pts[i+h])/2+random.uniform(-1,1)*a
        a*=rough; step=h
    xs=[i*W/(len(pts)-1) for i in range(len(pts))]
    ys=[]
    for x,p in zip(xs,pts):
        y=y0+p
        if peaks:
            for (px,ph,pw) in peaks:
                t=max(0.0,1-abs(x-px)/pw)
                y-=ph*(t**1.35)
        ys.append(y)
    return list(zip(xs,ys))
def path(pts, bottom):
    d="M0,%d "%bottom + " ".join("L%.1f,%.1f"%(x,y) for x,y in pts) + " L%d,%d Z"%(W,bottom)
    return d
def snow(pts, line):
    # polygon of parts above snow line
    d="M0,%.1f "%line + " ".join("L%.1f,%.1f"%(x,min(y,line)) for x,y in pts)+" L%d,%.1f Z"%(W,line)
    return d
horizon=430
far=ridge(305,46,.62,seed=3,peaks=[(1010,175,260),(1210,120,170),(360,40,260),(760,70,200)])
mid=ridge(372,30,.63,seed=11,peaks=[(800,175,190),(985,105,120),(1290,95,170),(560,35,160)])
near=ridge(418,14,.6,seed=21,peaks=[(1120,105,190),(1360,140,150),(660,30,140)])
svg=f'''<svg class="paisaje" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
 <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#BFDCEE"/><stop offset=".55" stop-color="#DCEDF7"/><stop offset="1" stop-color="#F1F7FB"/></linearGradient>
 <radialGradient id="sol" cx=".72" cy=".42" r=".45"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity=".35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
 <linearGradient id="lejos" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CBE1"/><stop offset="1" stop-color="#CFE3F0"/></linearGradient>
 <linearGradient id="medio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FAAC8"/><stop offset="1" stop-color="#A8CBE0"/></linearGradient>
 <linearGradient id="cerca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F6A88"/><stop offset="1" stop-color="#6E9BBA"/></linearGradient>
 <linearGradient id="lago" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9DAEC"/><stop offset=".4" stop-color="#8EC0DD"/><stop offset="1" stop-color="#5E97BD"/></linearGradient>
 <linearGradient id="nieve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6F1F8"/></linearGradient>
 <filter id="bruma"><feGaussianBlur stdDeviation="6"/></filter>
 <clipPath id="sobreLago"><rect width="{W}" height="{horizon}"/></clipPath>
</defs>
<rect width="{W}" height="{H}" fill="url(#cielo)"/>
<rect width="{W}" height="{H}" fill="url(#sol)"/>
<g clip-path="url(#sobreLago)">
 <path d="{path(far,horizon)}" fill="url(#lejos)" opacity=".9"/>
 <path d="{snow(far,250)}" fill="#F4F9FC" opacity=".55"/>
 <rect y="300" width="{W}" height="140" fill="#EAF4FA" opacity=".45" filter="url(#bruma)"/>
 <path d="{path(mid,horizon)}" fill="url(#medio)"/>
 <path d="{snow(mid,262)}" fill="url(#nieve)" opacity=".9"/>
 <rect y="360" width="{W}" height="90" fill="#E3F0F8" opacity=".35" filter="url(#bruma)"/>
 <path d="{path(near,horizon)}" fill="url(#cerca)"/>
 <path d="{snow(near,318)}" fill="url(#nieve)" opacity=".85"/>
</g>
<rect y="{horizon}" width="{W}" height="{H-horizon}" fill="url(#lago)"/>
<g transform="translate(0,{2*horizon}) scale(1,-1)" opacity=".28">
 <path d="{path(mid,horizon)}" fill="#6E9BBA"/>
 <path d="{path(near,horizon)}" fill="#3F6A88"/>
</g>
<g stroke="#FFFFFF" stroke-linecap="round">
 <line x1="760" y1="452" x2="1060" y2="452" stroke-opacity=".55" stroke-width="1.5"/>
 <line x1="820" y1="470" x2="1000" y2="470" stroke-opacity=".4" stroke-width="1.2"/>
 <line x1="700" y1="494" x2="930" y2="494" stroke-opacity=".3" stroke-width="1"/>
 <line x1="880" y1="520" x2="1180" y2="520" stroke-opacity=".25" stroke-width="1"/>
 <line x1="200" y1="560" x2="420" y2="560" stroke-opacity=".18" stroke-width="1"/>
</g>
<rect y="{horizon-2}" width="{W}" height="4" fill="#FFFFFF" opacity=".35" filter="url(#bruma)"/>
</svg>'''

recorte='\n'.join(l for l in svg.split('</defs>')[1].replace('</svg>','').split('\n') if 'bruma' not in l and '<line' not in l)
html=f'''<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Celeste · Viajes en calma</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap">
<style>
:root{{
 --fondo:#E8F0F6; --luz:#FFFFFF; --sombra:#C5D3DE;
 --tinta:#0A0E13; --gris:#4F5F6C; --celeste:#7FB6D8; --profundo:#24597D;
 --vidrio:rgba(255,255,255,.30); --vidrio-borde:rgba(255,255,255,.6);
 --neu: 7px 7px 16px var(--sombra), -7px -7px 16px var(--luz);
 --neu-in: inset 4px 4px 9px var(--sombra), inset -4px -4px 9px var(--luz);
}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--fondo);color:var(--tinta);font:400 15px/1.55 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.pagina{{max-width:1440px;margin:0 auto;padding:22px 28px 40px}}
/* Nav neumórfica sobre el fondo claro */
.nav{{display:flex;align-items:center;justify-content:space-between;height:64px;padding:0 10px 0 26px;border-radius:999px;background:var(--fondo);box-shadow:var(--neu)}}
.marca{{display:flex;align-items:center;gap:10px;font-weight:600;letter-spacing:-.01em;font-size:17px}}
.marca i{{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,var(--celeste) 55%,var(--profundo));box-shadow:0 0 0 3px var(--fondo),0 0 0 4px #cfdde7}}
.menu{{display:flex;gap:6px}}
.menu a{{padding:9px 18px;border-radius:999px;color:var(--gris);text-decoration:none;font-size:14px}}
.menu a.activo{{color:var(--tinta);box-shadow:var(--neu-in)}}
.reservar{{display:flex;align-items:center;gap:12px;height:46px;padding:0 8px 0 22px;border-radius:999px;background:var(--tinta);color:#fff;font-size:14px;font-weight:500;text-decoration:none}}
.reservar b{{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fff;color:var(--tinta);font-weight:400}}
/* Hero */
.hero{{position:relative;margin-top:22px;height:640px;border-radius:30px;overflow:hidden;isolation:isolate;box-shadow:var(--neu)}}
.paisaje{{position:absolute;inset:0;width:100%;height:100%;z-index:-1}}
.texto{{position:absolute;left:56px;top:62px;max-width:640px}}
.eyebrow{{display:inline-flex;align-items:center;gap:10px;margin:0 0 22px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#1E3B50}}
.eyebrow::before{{content:"";width:28px;height:1px;background:#1E3B50}}
h1{{margin:0;font-weight:500;font-size:84px;line-height:.98;letter-spacing:-.045em;color:var(--tinta)}}
h1 em{{font-family:"Instrument Serif",serif;font-weight:400;font-style:italic;letter-spacing:-.02em}}
.bajada{{margin:22px 0 0;max-width:420px;font-size:17px;color:#1F3445}}
/* Glass */
.vidrio{{background:var(--vidrio);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);border:1px solid var(--vidrio-borde);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 20px 40px -24px rgba(16,42,62,.45)}}
.buscador{{position:absolute;left:56px;right:56px;bottom:40px;display:grid;grid-template-columns:1.3fr 1fr 1fr auto;align-items:center;height:84px;padding:0 12px 0 8px;border-radius:999px}}
.campo{{padding:0 28px;border-left:1px solid rgba(255,255,255,.55)}}
.campo:first-child{{border-left:0}}
.campo small{{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#244257}}
.campo span{{display:block;margin-top:3px;font-size:16px;color:var(--tinta);font-weight:500}}
.campo span.vacio{{color:#2E4B60;font-weight:400}}
.buscar{{display:flex;align-items:center;gap:10px;height:60px;padding:0 26px;border-radius:999px;background:var(--tinta);color:#fff;font-weight:500;font-size:15px}}
.destacado{{position:absolute;right:56px;top:62px;width:300px;padding:18px;border-radius:24px}}
.destacado .mini{{display:block;width:100%;height:150px;border-radius:16px}}
.destacado h3{{margin:16px 0 2px;font-size:18px;font-weight:500;letter-spacing:-.01em}}
.destacado p{{margin:0;font-size:13.5px;color:#1F3445}}
.destacado .fila{{display:flex;justify-content:space-between;align-items:center;margin-top:14px}}
.destacado .etiqueta{{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#244257}}
.flecha{{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--tinta);color:#fff;font-size:15px}}
/* Fila neumórfica */
.abajo{{display:flex;align-items:center;justify-content:space-between;margin-top:34px;padding:0 8px}}
.filtros{{display:flex;gap:16px}}
.filtro{{display:flex;align-items:center;gap:10px;height:52px;padding:0 24px;border-radius:999px;background:var(--fondo);box-shadow:var(--neu);color:var(--gris);font-size:14.5px}}
.filtro.on{{box-shadow:var(--neu-in);color:var(--tinta);font-weight:500}}
.filtro.on::before{{content:"";width:7px;height:7px;border-radius:50%;background:var(--tinta)}}
.video{{display:flex;align-items:center;gap:16px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--tinta)}}
.play{{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:var(--fondo);box-shadow:var(--neu)}}
.play::before{{content:"";margin-left:4px;border-left:13px solid var(--tinta);border-top:8px solid transparent;border-bottom:8px solid transparent}}
.lema{{margin:0;font-size:13.5px;color:var(--gris);max-width:300px;text-align:right}}
</style></head><body>
<div class="pagina">
 <header class="nav">
  <div class="marca"><i></i>Celeste</div>
  <nav class="menu" aria-label="Principal"><a class="activo" href="#">Destinos</a><a href="#">Experiencias</a><a href="#">Cómo viajamos</a><a href="#">Contacto</a></nav>
  <a class="reservar" href="#">Reservar <b>→</b></a>
 </header>
 <main>
 <section class="hero" aria-labelledby="titulo">
  {svg}
  <div class="texto">
   <p class="eyebrow">Lagos y glaciares del sur</p>
   <h1 id="titulo">Viaja lejos.<br>Viaja en <em>calma.</em></h1>
   <p class="bajada">Itinerarios privados entre lagos y hielo, con tiempos largos y grupos pequeños.</p>
  </div>
  <article class="destacado vidrio">
   <svg class="mini" viewBox="760 150 560 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración del glaciar sobre el lago">{recorte}</svg>
   <h3>Glaciar Perito Moreno</h3>
   <p>Santa Cruz, Argentina</p>
   <div class="fila"><span class="etiqueta">Destino de temporada</span><span class="flecha">→</span></div>
  </article>
  <form class="buscador vidrio" aria-label="Buscar viaje">
   <div class="campo"><small>Destino</small><span>Patagonia</span></div>
   <div class="campo"><small>Fechas</small><span class="vacio">Elige tus días</span></div>
   <div class="campo"><small>Viajeros</small><span class="vacio">¿Cuántos van?</span></div>
   <div class="buscar">Buscar viaje <span>→</span></div>
  </form>
 </section>
 <div class="abajo">
  <div class="filtros" role="group" aria-label="Tipo de viaje"><span class="filtro on">Lagos</span><span class="filtro">Glaciares</span><span class="filtro">Montaña</span><span class="filtro">Costa</span></div>
  <div class="video"><span class="play" aria-hidden="true"></span>Ver la película</div>
  <p class="lema">Sin prisas, sin multitudes. Solo el paisaje y el tiempo para verlo.</p>
 </div>
 </main>
</div>
</body></html>'''
open('/home/user/fricode/pruebas/turismo-celeste/index.html','w').write(html)
