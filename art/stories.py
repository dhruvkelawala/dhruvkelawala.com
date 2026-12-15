from PIL import Image,ImageDraw,PngImagePlugin
from pathlib import Path
import random
out = Path(__file__).resolve().parents[1] / 'public' / 'garden'
ink='#102731'
dark='#20192f'
cream='#fffbd7'
lime='#c3ef41'
leaf='#57b730'
green='#168353'
aqua='#39dce1'
sea='#076992'
yellow='#ffe055'
pink='#ff6790'
coral='#fa6346'
def start(w,h):
    global im,d
    im=Image.new('RGBA',(w,h))
    d=ImageDraw.Draw(im)
def oval(q,c,o=ink):d.ellipse(q,c,o)
def box(q,c,o=ink):d.rectangle(q,c,o)
def poly(q,c,o=ink):d.polygon(q,c,o)
def line(q,c=ink,w=1):d.line(q,c,w)
def save(name):
    info=PngImagePlugin.PngInfo(); info.add_text('Source','Original pixel art for Dhruv’s AI Gardener · stories.py')
    im.save(out/(name+'.png'),pnginfo=info)
def leaves(x,y):
    for k in (-1,1):
        pts=[(0,0),(4,0),(8,-1),(10,-3),(11,-7),(7,-6),(4,-4),(0,-5)]
        poly([(x+i*k,y+j) for i,j in pts],green)
        line([(x+k*4,y-2),(x+k*9,y-5)],leaf,2)
        line([(x+k*10,y-6),(x+k*8,y-5),(x+k*6,y-4)],lime)
    box((x-2,y-6,x+2,y+1),green)
    line([(x-1,y-4),(x-1,y)],lime)
def eyes(x,y,c=cream,mood='normal'):
    oval((x-5,y-3,x+5,y+3),dark)
    for delta in [-2,2]:
        a=x+delta
        if mood=='closed':line([(a-1,y),(a,y-1),(a+1,y)],c)
        elif mood=='mad':line([(a-1,y-(a<x)),(a+1,y-(a>x))],c)
        else:line([(a,y-1),(a,y+1)],c)
def head(x,y,c,shade,glint=cream,mood='normal'):
    oval((x-7,y-7,x+7,y+6),shade)
    oval((x-6,y-6,x+6,y+3),c,None)
    line([(x-5,y-2),(x-3,y-4),(x,y-5)],glint,1)
    eyes(x,y+1,glint,mood)
def pad():
    start(36,34);leaves(18,31)
# Forkweed. A pair of seed pods grows out of a single forked stalk.
pad()
for k in [-1,1]:
    x,y=18+k*8,14+k*3
    line([(18,28),(18,24),(x,19),(x,y)],ink,5)
    line([(18,28),(18,24),(x,19),(x,y)],green,3)
    line([(17,26),(17,24),(x-1,19),(x-1,y+3)],lime,1)
    poly([(x,y-5),(x-4,y-10),(x-6,y-10),(x-5,y-6),(x,y-4),(x+5,y-8),(x+6,y-11),(x+2,y-10)],lime)
    head(x,y,'#b077ff','#5d2d97','#fff1a0','closed' if k==-1 else 'normal')
oval((15,21,21,27),'#473167')
box((17,23,19,25),cream,None)
save('fork')
# Puddle glints and droplets, drawn on transparent layers.
for t in range(2):
    start(120,24)
    for x,y,w,h in [(18,11,14,5),(94,13,22,6),(59,9,41,8),(37,16,17,6),(78,16,12,6)]:
        oval((x-w,y-h,x+w,y+h),'#116a91','#134958')
    for x,y,w,h in [(18,11,13,4),(94,13,21,5),(59,9,40,7),(37,16,16,5),(78,16,11,5)]:
        oval((x-w,y-h,x+w,y+h),'#2aa3cb',None)
    random.seed(24)
    for _ in range(24):
        x=random.randint(12,103);y=random.randint(6,18)
        if im.getpixel((x,y))[3]:
            x+=t*random.randint(-3,3)
            line([(x,y),(x+random.randint(2,6),y)],random.choice([cream,aqua,'#66f9fa','#12739d']))
    save('puddle'+str(t))
start(18,29)
for x,y in [(2,1),(7,10),(9,17),(13,24)]:
    poly([(x,y),(x+2,y+3),(x+1,y+4),(x-1,y+4),(x-2,y+3)],aqua,sea)
    line([(x,y+2),(x,y+3)],cream)
save('pour')
# Yes-man, a daisy with an oversized degree of agreement.
pad()
for x,y in [(12,8),(23,9),(27,15),(9,15),(13,20),(23,20)]:
    oval((x-5,y-5,x+5,y+5),'#dc7b0a')
    oval((x-4,y-4,x+4,y+3),yellow,None)
    line([(x-3,y-2),(x,y-3),(x+2,y-3)],cream)
head(18,15,'#ff9276','#b42748',cream,'closed')
line([(7,13),(10,11),(14,13),(18,12),(22,10),(26,11)],ink)
poly([(9,12),(16,13),(16,16),(14,18),(10,17)],'#1a4446')
poly([(19,12),(26,11),(25,16),(22,17),(19,15)],'#1a4446')
line([(11,15),(12,16),(14,14)],lime)
line([(21,14),(22,15),(24,13)],lime)
line([(16,19),(18,20),(20,18)],cream)
save('yes')
# A little carrot bed and a separate fence.
for eaten in [False,True]:
    start(94,37)
    random.seed(72)
    oval((1,17,92,36),'#674339')
    oval((3,16,90,33),'#ab6342','#4a322e')
    for _ in range(66):
        x,y=random.randrange(3,90),random.randrange(18,34)
        if im.getpixel((x,y))[3]:line([(x,y),(x+2,y)],random.choice(['#623928','#e89b53','#814227']))
    for x in [16,36,56,76]:
        if eaten:
            oval((x-6,21,x+6,25),'#482d28')
            line([(x-4,25),(x+3,25)],'#f7974f')
            poly([(x+2,19),(x+8,13),(x+12,14),(x+9,18)],leaf)
        else:
            poly([(x-6,14),(x-4,12),(x+5,12),(x+7,14),(x+4,20),(x,27),(x-3,26)],'#d64d10')
            poly([(x-5,15),(x-3,13),(x+4,13),(x-1,24),(x-2,24)],'#ff952b',None)
            line([(x-3,15),(x+1,15)],yellow)
            line([(x-3,19),(x-1,19)],'#ac3816')
            for k in [-1,1]:
                poly([(x,11),(x+8*k,9),(x+10*k,4),(x+6*k,4),(x,9)],leaf)
            poly([(x-1,11),(x-4,4),(x-2,0),(x+1,1),(x+3,5),(x+1,11)],lime)
    save('empty' if eaten else 'carrots')
start(104,23)
for y in [6,15]:
    box((0,y,103,y+4),'#ab633f')
    line([(1,y+1),(102,y+1)],'#ffe5a5')
for x in [5,24,43,62,81,98]:
    poly([(x-3,22),(x-3,4),(x,0),(x+3,4),(x+3,22)],'#e09b52')
    line([(x-2,21),(x-2,5),(x,2)],'#ffe5a5')
    line([(x+2,5),(x+2,21)],'#934629')
    for y in [8,17]:box((x,y,x+1,y+1),ink,None)
save('fence')
# A vine of three mouths. Small berries repeat each other's words.
pad()
line([(18,26),(22,14),(14,6)],ink,5)
line([(18,26),(22,14),(14,6)],leaf,2)
poly([(18,9),(24,1),(31,2),(25,7)],lime)
poly([(13,8),(4,6),(3,1),(10,2)],leaf)
for x,y,r in [(16,10,7),(8,17,6),(26,16,6),(17,22,7)]:
    oval((x-r,y-r,x+r,y+r),'#512675')
    oval((x-r+1,y-r+1,x+r-1,y+r-3),'#c163ed',None)
    line([(x-3,y-2),(x-1,y-4)],'#ffe4fe')
    if y<20:
        oval((x-2,y-1,x+2,y+2),dark)
        line([(x-1,y+1),(x+1,y+1)],'#ff648d')
eyes(17,22,cream,'mad')
save('grape')
# Phase Two. A calendar sprouts more tabs than leaves.
pad()
box((6,6,28,25),'#744974')
box((8,5,30,23),'#e4b478')
box((5,4,27,22),cream)
box((5,4,27,10),coral)
for x in (9,16,23):
    box((x,2,x+2,7),'#7cd9df')
    line([(x+1,3),(x+1,5)],cream)
eyes(16,15,cream,'closed')
line([(23,22),(27,18),(27,22)],'#9f8263')
save('phase')
# Seed marker.
start(26,23)
box((11,9,14,22),'#ae6339');line([(12,15),(12,20)],'#fbc673')
box((0,0,25,14),'#734429')
box((1,1,24,12),'#ffdc86','#583522')
line([(2,2),(23,2)],cream)
for i,letter in enumerate(['111010010010010','111101101101111','110101101101110','111101101101111']):
 for j,b in enumerate(letter):
    if b=='1':box((4+i*5+j%3,5+j//3,4+i*5+j%3,5+j//3),ink,None)
save('todo')
# Review creeper. Two loops of tendril, one stuck in the other.
pad()
for x,y,r in [(11,14,9),(24,12,9)]:
    oval((x-r,y-r,x+r,y+r),green)
    oval((x-r+1,y-r+1,x+r-1,y+r-1),lime)
    oval((x-5,y-5,x+5,y+5),'#125449')
    oval((x-3,y-3,x+3,y+3),'#8bd22f')
    line([(x+1,y-1),(x+1,y+2),(x+4,y+2)],green,2)
    poly([(x-4,y-6),(x-7,y-11),(x-3,y-9),(x,y-6)],lime)
head(18,20,'#93d934','#217055',yellow,'mad')
save('review')
# Latticework surrounding a lone tomato.
start(82,60)
for x in range(4,82,24):
    box((x,0,x+4,59),'#935633')
    line([(x+1,2),(x+1,57)],'#f5ba69')
for y in range(5,59,22):
    box((0,y,81,y+4),'#995434')
    line([(1,y+1),(80,y+1)],'#f9bd6d')
    for x in range(6,82,24):
        box((x-1,y+1,x+1,y+3),'#d7e8e3')
for a,b in [(3,26),(28,54),(54,77)]:
    line([(a,48),(b,11)],'#512f25',4)
    line([(a,48),(b,11)],'#cf9054',2)
save('lattice')
start(34,42)
line([(11,40),(10,17),(18,8),(21,15)],ink,4);line([(11,40),(10,17),(18,8),(21,15)],leaf,2)
leaves(13,40)
poly([(10,25),(1,22),(0,15),(6,16),(10,20)],green);poly([(12,14),(16,2),(24,1),(19,9)],leaf)
oval((13,13,30,28),'#c73323');oval((14,14,28,24),'#ff5735',None)
line([(17,18),(19,16)],cream,2)
poly([(14,13),(20,13),(22,10),(23,13),(28,12),(25,16),(21,15),(18,16)],leaf)
save('tomato')
# Forget-me-not. A forget-me-not tied around an eraser.
pad()
for x,y in [(19,8),(10,14),(14,22),(23,21),(26,13)]:
    oval((x-7,y-7,x+7,y+7),'#3e52aa')
    oval((x-6,y-6,x+6,y+4),'#6fc6ff',None)
    line([(x-4,y-2),(x-2,y-4),(x+1,y-4)],'#d0efff')
oval((10,8,25,22),yellow)
eyes(18,15)
line([(10,25),(24,28)],'#ad2528',3)
poly([(22,27),(30,22),(32,29),(24,28),(28,33),(22,32)],'#f54b52')
save('forget')
# Label-reading ivy with a dangling paper tag.
pad()
poly([(17,24),(5,18),(2,12),(1,5),(9,5),(14,10),(14,2),(18,0),(21,4),(22,10),(29,5),(34,6),(32,14),(22,24)],green)
line([(4,7),(8,9),(12,14)],lime,2);line([(29,8),(24,11),(23,14)],lime,2)
head(17,16,'#15c391','#0e765e',cream,'mad')
poly([(22,21),(25,16),(29,16),(35,24),(30,29)],yellow)
box((25,18,26,19),ink,None)
line([(26,23),(30,20)],'#bd5117');line([(28,25),(32,22)],'#bd5117')
save('ivy')
# Soil, sensor, flower bud.
start(68,24)
oval((0,1,67,23),'#763e28')
oval((2,2,65,21),'#bf7641',None)
for x,y in [(13,8),(54,6),(26,14),(46,17)]:
    line([(x-4,y-3),(x,y),(x-2,y+1),(x+2,y+4)],'#6f351c')
    line([(x,y),(x+3,y-1)],'#6f351c')
save('dry')
start(21,40)
box((9,15,12,39),'#778687');box((1,0,19,24),'#dba432')
box((3,3,17,16),'#0f424b');box((5,5,15,14),'#6ffaf4')
line([(10,13),(14,8)],ink,2)
oval((8,17,12,21),coral)
save('sensor')
start(24,25)
box((10,18,13,24),'#32834d')
poly([(11,19),(2,17),(0,10),(9,13)],lime)
poly([(12,18),(16,12),(22,11),(19,17)],green)
poly([(12,18),(6,10),(7,4),(11,9),(12,1),(15,6),(18,5),(18,11)],'#ae8646')
save('droop')
# A prize carrot, cane, tag, watering head and small reactions.
start(17,13)
poly([(0,1),(11,3),(12,7),(9,10),(5,8)],'#ff8327')
line([(3,3),(8,4)],yellow)
poly([(11,6),(14,2),(16,3),(15,7),(13,8),(16,10),(15,12),(11,10)],lime)
save('snack')
start(14,52)
box((4,0,8,51),'#a6653c');line([(5,1),(5,50)],'#ffcf71')
for j in (18,21):
    line([(2,j+1),(13,j)],ink,3)
    line([(2,j+1),(13,j)],cream)
save('cane')
start(14,18)
box((3,6,10,17),'#176c8a');box((5,7,6,16),aqua,None)
box((0,2,13,7),'#b05832');box((2,0,11,4),yellow);line([(3,1),(9,1)],cream)
save('tap')
start(12,11)
poly([(1,1),(4,1),(6,3),(8,1),(10,1),(11,2),(11,5),(6,10),(0,5),(0,2)],'#ff4263')
line([(2,4),(3,3)],cream)
save('love')
start(26,14)
for x,y in [(5,6),(19,5),(13,10),(1,12),(24,10)]:
    line([(x,y),(int(13+(x-13)*.55),12)],sea,3)
    line([(x,y),(int(13+(x-13)*.55),12)],aqua)
    line([(x,y-2),(x,y-1)],cream,2)
save('splash')
start(18,25)
box((7,13,10,24),'#c68345')
box((0,0,17,15),ink);box((2,2,15,13),lime,None)
line([(5,7),(8,10),(13,4)],ink,2)
save('mark')
start(17,9)
oval((0,0,16,8),'#a66543');oval((4,1,12,5),'#442626',None)
save('hole')
# A red rose with a folded petal.
start(21,26)
line([(10,24),(11,11)],ink,4)
line([(10,24),(11,11)],leaf,2)
for k,y in [(1,22),(-1,19)]:
    poly([(10,y),(10+7*k,y-1),(10+10*k,y-8),(10+4*k,y-6)],green)
    line([(10+3*k,y-3),(10+7*k,y-6)],lime)
oval((2,0,17,14),'#b6214c')
oval((3,2,14,10),'#fb4769',None)
poly([(3,4),(5,1),(12,1),(14,5),(8,7),(8,4),(12,4),(10,3),(6,4),(6,7)],'#ff8f80','#a11a4a')
poly([(3,5),(9,9),(15,8),(18,4),(17,11),(11,14),(6,13)],'#fa344b')
line([(5,8),(8,10),(11,10)],'#ffab73')
save('rose')
