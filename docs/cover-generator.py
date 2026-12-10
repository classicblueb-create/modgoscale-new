import sys, os
OUT = sys.argv[1]
INK, OR, PAPER, SOFT = '#1A1A18', '#FF6A2A', '#F9F8F4', '#EFEDE6'

def wrap(body, label):
    marks = ''.join(f'<path d="M{x} {y+dy*18}V{y}H{x+dx*18}"/>' for x,y,dx,dy in
        [(28,28,1,1),(1172,28,-1,1),(28,602,1,-1),(1172,602,-1,-1)])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="{label}">
<defs><pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="{INK}" opacity=".13"/></pattern></defs>
<rect width="1200" height="630" fill="{PAPER}"/><rect width="1200" height="630" fill="url(#g)"/>
<g fill="none" stroke="{INK}" stroke-width="1.5" opacity=".5">{marks}</g>
<g transform="translate(600 315) scale(1.12) translate(-600 -315)" fill="none" stroke="{INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>'''

D = 'stroke-dasharray="6 9"'
def rect(x,y,w,h,r=10,fill='none',extra=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'
def circ(x,y,r,fill='none',extra=''): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" {extra}/>'
def line(x1,y1,x2,y2,extra=''): return f'<path d="M{x1} {y1}L{x2} {y2}" {extra}/>'
def path(d,fill='none',extra=''): return f'<path d="{d}" fill="{fill}" {extra}/>'
def dot(x,y,r=5,fill=INK): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="none"/>'
def arrow(x1,y1,x2,y2,extra=''):
    return line(x1,y1,x2,y2,extra)+path(f'M{x2-14} {y2-10}L{x2} {y2}L{x2-14} {y2+10}',extra=extra)

C = {}

# 1 VibeFlow UI: wireframe becomes interface
b = rect(190,140,390,340,14,extra=D)+line(190,196,580,196,D)+rect(214,226,90,230,8,extra=D)
b += rect(330,226,230,70,8,extra=D)+rect(330,320,105,136,8,extra=D)+rect(455,320,105,136,8,extra=D)
b += arrow(596,310,640,310)
b += rect(660,140,350,340,14,'#fff')+line(660,196,1010,196)+dot(688,168,5)+dot(710,168,5)+dot(732,168,5)
b += rect(684,226,86,230,8,SOFT)+rect(792,226,194,70,8,SOFT)+rect(792,320,90,136,8,OR)+rect(896,320,90,136,8,'#fff')
b += line(810,350,862,350,'stroke="#1A1A18"')+line(810,372,846,372)
C['vibe-flow-ui-prompt-template']=(b,'Wireframe becoming a finished interface')

# 2 reverse engineering: exploded layers
def plate(cx,cy,fill='#fff'): return path(f'M{cx} {cy-55}L{cx+130} {cy}L{cx} {cy+55}L{cx-130} {cy}Z',fill)
b = ''
for cx in (-130,130): b += line(540+cx,185,540+cx,425,D)
b += plate(540,425)+plate(540,305,SOFT)+plate(540,185,OR)
b += line(540,425,540,440)
b += circ(250,330,72,'#fff')+line(300,382,352,436,'stroke-width="9"')
b += line(210,330,290,330,'stroke-width="1.5"')+line(250,290,250,370,'stroke-width="1.5"')
for y in (185,305,425): b += line(700,y,900,y,'stroke-width="1.5"')+circ(910,y,6,PAPER)
C['reverse-engineering-prompt']=(b,'Object pulled apart into layers under a magnifier')

# 3 calendar assistant
b = rect(190,110,640,410,18,'#fff')+line(190,180,830,180)
for i in range(1,7): b += line(190+i*640/7,180,190+i*640/7,520,'stroke-width="1.5" opacity=".35"')
for j in range(1,5): b += line(190,180+j*68,830,180+j*68,'stroke-width="1.5" opacity=".35"')
for (c,r) in [(0,0),(2,0),(4,1),(1,2),(5,2),(3,3),(0,3)]:
    b += rect(190+c*640/7+10,180+r*68+14,640/7-20,18,5,SOFT,'stroke-width="1.5"')
b += rect(190+3*640/7+8,180+1*68+10,640/7-16,48,8,OR)
b += dot(220,145,6)+dot(250,145,6)+dot(280,145,6)
b += circ(940,215,78,'#fff')+circ(940,215,6,INK)+line(940,215,940,160)+line(940,215,985,238,f'stroke="{OR}" stroke-width="5"')
for a in range(12):
    import math; x=940+68*math.sin(a*math.pi/6); y=215-68*math.cos(a*math.pi/6)
    b += line(x,y,940+78*math.sin(a*math.pi/6),215-78*math.cos(a*math.pi/6),'stroke-width="2"')
C['ai-calendar-assistant-guide']=(b,'Calendar grid with one highlighted slot and a clock')

# 4 carousel visual system
b = path('M170 350C300 220 330 480 480 350S700 220 780 350 960 480 1030 330',extra=f'stroke="{OR}" stroke-width="4"')
xs=[190,410,630,850]
for i,x in enumerate(xs):
    b += rect(x,170,170,212,14,OR if i==2 else '#fff')
    b += circ(x+85,250,28,SOFT if i!=2 else '#fff')+line(x+30,320,x+140,320,'stroke-width="2"')+line(x+30,342,x+100,342,'stroke-width="2"')
for i in range(4): b += dot(520+i*28,450,6,OR if i==2 else INK)
C['ai-carousel-visual-system']=(b,'Four carousel frames threaded by one line')

# 5 free deploy platforms
b = ''
for r in range(3):
    for c in range(4):
        b += rect(190+c*76,270+r*76,56,56,10,OR if (r,c)==(1,2) else '#fff')
b += path('M495 330C600 330 600 240 700 230',extra=D)+arrow(690,226,716,222)
b += path('M720 330a46 46 0 0 1 -4 -92a78 78 0 0 1 148 -26a66 66 0 0 1 96 58a42 42 0 0 1 -6 60z','#fff')
b += line(842,300,842,240,f'stroke="{OR}" stroke-width="5"')+path('M822 262L842 238L862 262',extra=f'stroke="{OR}" stroke-width="5"')
b += line(700,420,980,420,'stroke-width="1.5"')+line(700,450,900,450,'stroke-width="1.5"')
C['free-platforms-for-deploying-web-apps']=(b,'Twelve small hosts and a cloud with an upward arrow')

# 6 html to mp4
b = path('M290 190L170 315L290 440')+path('M400 190L520 315L400 440')+line(355,170,330,460,f'stroke="{OR}" stroke-width="6"')
b += arrow(560,315,650,315,D)
b += rect(690,150,320,330,16,'#fff')
for i in range(6):
    b += rect(708,170+i*52,22,30,5,SOFT,'stroke-width="2"')+rect(970,170+i*52,22,30,5,SOFT,'stroke-width="2"')
b += rect(748,190,204,250,6,SOFT)+path('M820 270L890 315L820 360Z',OR)
C['claude-html-video-mp4']=(b,'Code brackets turning into a film frame')

# 7 opencut timeline
b = rect(190,120,820,390,16,'#fff')+line(190,176,1010,176)
for i in range(0,28): b += line(214+i*29,176,214+i*29,176-(14 if i%4==0 else 7),'stroke-width="1.5"')
rows=[(208,[(214,170),(404,120),(544,230)]),(286,[(260,190),(470,140),(630,150)]),(364,[(214,90),(324,240),(584,196)])]
for y,clips in rows:
    for (x,w) in clips: b += rect(x,y,w,58,8,SOFT)
b += rect(404,208,120,58,8,OR)
for i in range(18): b += line(600+i*10,442-((i*7)%5)*5,600+i*10,442+((i*7)%5)*5,'stroke-width="2"')
b += line(404,150,404,490,f'stroke="{INK}" stroke-width="3"')+path('M390 150h28l-14 20z',INK)
C['chatgpt-opencut-video-editor']=(b,'Video timeline with clips and a playhead')

# 8 visual identity steps
b = ''
for i in range(7):
    h=50+i*44; x=170+i*118
    b += rect(x,500-h,106,h,6,SOFT if i<6 else '#fff')+dot(x+22,500-h+22,5,OR if i==6 else INK)
b += circ(170+6*118+53,500-50-6*44-52,34,OR)
b += path('M200 360C340 300 360 220 440 215',extra=D)
for i,(x,y,r) in enumerate([(210,200,26),(262,176,26),(314,200,26)]): b += circ(x,y,r,[SOFT,'#fff',SOFT][i])
C['carousel-visual-identity-system']=(b,'Seven steps rising to a single colour swatch')

# 9 AI influencer
b = circ(400,250,78,'#fff')+path('M270 490C270 390 330 350 400 350S530 390 530 490Z','#fff')
b += path('M400 172a42 78 0 0 1 0 156a42 78 0 0 1 0 -156',extra=D)+line(322,250,478,250,D)
tiles=[(640,150),(764,150),(888,150),(640,274),(764,274),(888,274)]
for i,(x,y) in enumerate(tiles): b += rect(x,y,104,104,12,OR if i==4 else '#fff')+(circ(x+52,y+44,16,SOFT)+line(x+24,y+82,x+80,y+82,'stroke-width="2"') if i!=4 else '')
b += path('M478 230C560 200 590 210 636 202',extra=D)
b += circ(692,450,38,'#fff')+line(692,450,692,424)+line(692,450,712,462)+line(764,450,1000,450,'stroke-width="1.5"')+line(764,474,940,474,'stroke-width="1.5"')
C['claude-ai-influencer-system']=(b,'Portrait wireframe feeding a grid of scheduled posts')

# 10 notebook -> skills factory
b = path('M180 340L260 320L340 340V470L260 450L180 470Z','#fff')+line(260,320,260,450)+line(200,370,245,360,'stroke-width="1.5"')+line(200,395,245,385,'stroke-width="1.5"')+line(275,360,320,370,'stroke-width="1.5"')
b += arrow(360,400,420,400,D)
b += path('M420 470V300l60 40V300l60 40V300l60 40V250h40V470Z','#fff')+rect(444,390,40,80,4,SOFT)+rect(506,390,40,80,4,SOFT)
for i in range(3): b += circ(640+i*14,215-i*34,14+i*4,'none',D)
b += line(660,470,1030,470)+line(700,490,1030,490,'stroke-width="1.5"')
for i in range(5): b += circ(700+i*80,490+0,0)
for i,x in enumerate((730,830,930)): b += rect(x,410,60,60,8,OR if i==1 else '#fff')
for x in (690,780,870,960,1010): b += circ(x,500,8,'#fff','stroke-width="2"')
C['notebooklm-claude-skills-factory']=(b,'A notebook feeding a small factory that outputs boxes')

# 11 prototype to pro
b = path('M200 190h120l50 50v200H200Z','#fff')+path('M320 190v50h50',extra='')+line(228,290,342,290,'stroke-width="1.5"')+line(228,320,342,320,'stroke-width="1.5"')+line(228,350,300,350,'stroke-width="1.5"')
b += arrow(400,315,480,315,D)
b += rect(500,235,150,160,16,'#fff')+path('M530 290a45 14 0 0 1 90 0v50a45 14 0 0 1 -90 0Z',extra='')+path('M530 290a45 14 0 0 0 90 0',extra='')+path('M530 315a45 14 0 0 0 90 0',extra='')
b += rect(690,235,150,160,16,'#fff')+path('M765 275l38 22v44l-38 22l-38 -22v-44Z',extra='')
b += rect(880,235,150,160,16,OR)+path('M955 280l42 76h-84Z',INK,'stroke="none"')
b += line(575,420,575,470,D)+line(765,420,765,470,D)+line(955,420,955,470,D)+line(575,470,955,470,D)
C['prototype-to-pro-web-app']=(b,'A single file growing into a three-part stack')

# 12 tarot + hand tracking
b = path('M0 0',extra='')+f'<g transform="rotate(-8 400 315)">'+rect(290,140,220,350,16,'#fff')+rect(306,156,188,318,8,'none','stroke-width="1.5"')+circ(400,300,62,OR,'stroke="none"')+circ(424,288,54,'#fff','stroke="none"')+'</g>'
fing={'t':[(770,440),(735,395),(715,350),(705,310)],'i':[(800,400),(790,340),(785,290),(782,245)],'m':[(835,395),(838,325),(840,270),(842,215)],'r':[(870,405),(885,345),(893,298),(900,255)],'p':[(900,425),(925,380),(940,345),(952,315)]}
W=(830,490)
b += path(f'M{W[0]} {W[1]}L770 440L800 400L835 395L870 405L900 425Z','none','stroke-width="2" opacity=".6"')
for k,pts in fing.items():
    b += path('M'+'L'.join(f'{x} {y}' for x,y in [W]+pts if True)) if k=='t' else path('M'+'L'.join(f'{x} {y}' for x,y in pts))
for k,pts in fing.items():
    for j,(x,y) in enumerate(pts): b += dot(x,y,6 if j<3 else 8,OR if j==3 else '#fff')+('' if j==3 else circ(x,y,6,'#fff'))
b += circ(W[0],W[1],8,'#fff')
b += path('M690 300C620 280 580 280 520 300',extra=D)
C['tarot-mediapipe-webapp']=(b,'Tarot card beside a tracked hand skeleton')

# 13 dashboard redesign
b = rect(180,140,380,320,14,extra=D)
for i,h in enumerate((120,60,150,90,40,110)): b += rect(204+i*34,420-h,26,h,3,SOFT,'stroke-dasharray="4 5"')
b += circ(470,250,48,extra=D)+path('M470 250V202M470 250L510 276',extra=D)+rect(204,160,150,24,4,extra=D)+rect(204,194,100,16,4,extra=D)
b += arrow(590,300,650,300)
b += rect(680,140,340,320,14,'#fff')+rect(700,160,64,280,8,SOFT)+rect(784,160,120,62,8)+rect(918,160,84,62,8)
b += path('M790 400L840 360L890 380L940 310L1000 280',extra=f'stroke="{OR}" stroke-width="5"')+dot(940,310,8,OR)
b += line(790,430,1000,430,'stroke-width="1.5"')
C['dashboard-redesign-ai']=(b,'Cluttered dashboard becoming a calm one with a single line chart')

# 14 skills directory
b = ''
k=0
for r in range(2):
    for c in range(4):
        x=190+c*210; y=150+r*190
        f = OR if k==5 else '#fff'
        b += path(f'M{x} {y+20}a12 12 0 0 1 12 -12h52l16 18h84a12 12 0 0 1 12 12v102a12 12 0 0 1 -12 12h-152a12 12 0 0 1 -12 -12Z',f)
        n=2+(k*3)%4
        for i in range(n): b += dot(x+30+i*22,y+90,5,INK if k!=5 else '#fff')
        k+=1
b += line(190,520,1000,520,'stroke-width="1.5"')
for i in range(8): b += line(190+i*116,520,190+i*116,508,'stroke-width="1.5"')
C['50-plus-claude-skills-directory']=(b,'Eight folders, one opened and marked')

os.makedirs(OUT,exist_ok=True)
for k,(body,label) in C.items():
    open(f'{OUT}/{k}.svg','w').write(wrap(body,label))
print(len(C))
