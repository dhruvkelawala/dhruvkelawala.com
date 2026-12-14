"""Draw the original scenery. Run with Python 3 and Pillow from the repo root."""
from math import pi, sin, cos
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, PngImagePlugin

OUT = Path('public/garden')
OUT.mkdir(exist_ok=True)
rng = Random(89)
rand, pick, prob = rng.randint, rng.choice, rng.random


def layer(w, h):
    global im, pen
    im = Image.new("RGBA", (w, h))
    pen = ImageDraw.Draw(im)


def save(name):
    info = PngImagePlugin.PngInfo()
    info.add_text("Source", "Original procedural pixel artwork, art/landscape.py")
    im.save(OUT / (name + ".png"), pnginfo=info, optimize=True)


def rect(x, y, w, h, c):
    if h > 0 and w > 0:
        pen.rectangle((x, y, x+w-1, y+h-1), c)


def oval(x, y, w, h, c):
    pen.ellipse((x-w, y-h, x+w, y+h), c)


def stroke(c, *points, w=1):
    pen.line(points, c, w, joint="curve")


def shape(c, *points):
    pen.polygon(points, c)


def fade(a, b, t):
    return tuple(round(x+(y-x)*t) for x,y in zip(a,b))


def cloud(x, y, r):
    # Build the cumulus from rounded, increasingly small sunlit lobes.
    colors = ['#a3dfef', '#caeff5', '#ebfaf3', '#fffde9']
    puffs = [(x, y, r), (x-r, y+int(r*.28), int(.63*r)),
             (x+int(r*.94), y+int(.18*r), int(.74*r))]
    for _ in range(42):
        dx = rand(-2*r, 2*r)
        a = int((r-abs(dx)*.42)*prob()*.8)
        puffs.append((x+dx, y+int(r*.6)-a, rand(2, max(3, a+2))))
    for i, (xx, yy, rr) in enumerate(puffs):
        oval(xx, yy, rr+2, max(2, int(rr*.86)), colors[0])
    for xx, yy, rr in puffs:
        oval(xx, yy-1, rr+1, int(rr*.83), colors[1])
    for xx, yy, rr in puffs:
        oval(xx+1, yy-rr//4, rr, int(rr*.64), colors[2])
        oval(xx+2, yy-rr//2, int(rr*.91), int(rr*.45), colors[3])
    for _ in range(23):
        xx = x + rand(-2*r,2*r)
        rect(xx,y+rand(r//3,int(.92*r)),rand(3,r),1,pick(colors[:3]))


def horizon(w):
    rng.seed(110)
    layer(w, 320)
    for y in range(190):
        t = (y//3*3)/174
        c = fade((86,181,238),(157,229,247),min(1,t*1.6)) if y < 108 else fade((157,229,247),(255,249,209),min(1,(y-108)/66))
        rect(0,y,w,1,c)
    # Wisps of cirrus and the cloud bank behind the skyline.
    for i in range(w//6):
        x, y = rand(0,w), rand(46,158)
        if abs(x-w/2) < w*.29 and y < 121: continue
        rect(x,y,rand(5,31),1,'#c0eff4' if y>82 else '#98dbf9')
    for x in range(-10,w+30,45):
        cloud(x, rand(145,157), rand(12,21))
    cloud(int(.13*w),100,min(31,w//13))
    cloud(int(.84*w),104,min(36,w//12))
    cloud(int(.035*w),58,14)
    cloud(int(.995*w),74,21)
    cloud(int(.27*w),129,11)
    cloud(int(.70*w),132,9)
    for i in range(2):
        for x in range(0,w,3):
            h = int(6*sin(x*.054+1)+4*sin(x*.08)+rand(0,5))
            rect(x,159+i*7+h,3,28,['#b0dbdb','#89c8cf'][i])
    city(w)
    # Across the river.
    for row,col in enumerate(('#76bcc2','#5ca9ae','#569f98')):
        for x in range(0,w,3):
            ht = int((sin(x*.036+.5)*3 + sin(x*.067)*1.6)+row*3.2)
            oval(x,179+ht,rand(4,10),rand(4,7),col)
    rect(0,184,w,20,'#91d8dd')
    for _ in range(w//2):
        rect(rand(0,w),rand(184,199),rand(1,13),1,pick(('#68c3d4','#d2efe0','#fffacb')))
    for x in range(0,w,3):
        h = int(sin(x*.067)*3+sin(x*.031)*4)
        rect(x,195+h,4,20,'#368d75')
        oval(x,194+h,rand(4,8),rand(3,7),pick(['#6fbb75','#83c671','#95cd6b']))


def city(w):
    # London Eye, Westminster, the Shard and the City.
    x = int(.42*w)
    blue, sun, shade = '#75afbf', '#a2cbd0', '#619bb1'
    for xx in range(0,w,4):
        h = rand(5,17)
        rect(xx,183-h,6,h,sun)
        rect(xx,183-h,2,h,'#8bbfc8')
        if prob()<.25: rect(xx+2,179-h,1,6,sun)
    r = min(20, int(.061*w))
    y = 173-r
    for i in range(16):
        a=i*pi/8
        stroke('#b4d7d7',x,y,x+round(r*sin(a)),y+round(r*cos(a)))
    for rr in [r-1,r+1]:
        pen.ellipse((x-rr,y-rr,x+rr,y+rr),outline=blue)
    for i in range(20):
        a=i*pi/10
        rect(x+round((r+1)*sin(a))-1,y+round((r+1)*cos(a))-1,3,2,shade)
    stroke(shade,x-6,178,x,y,x+6,178,w=2)
    oval(x,y,2,2,blue)
    tx=int(.31*w)
    rect(tx-4,151,9,30,blue)
    rect(tx-3,151,4,28,'#f3ddb0')
    for yy in (149,151,159,165):
        rect(tx-5,yy,11,1,shade)
    shape(shade,tx-5,148,tx-2,143,tx,134,tx+2,143,tx+5,148)
    rect(tx,132,1,7,shade)
    oval(tx,155,3,3,'#ffefc8')
    stroke(shade,tx,153,tx,155,tx+1,156)
    for k in range(5):
        rect(tx-6-k*5,164,5,15,blue)
        rect(tx-6-k*5,161,1,14,shade)
    tx=int(.644*w)
    shape(blue,tx,129,tx+6,177,tx-6,177)
    shape('#98c7cc',tx,130,tx+1,177,tx-6,177)
    stroke('#f6f1d5',tx-1,140,tx-4,163)
    for off,h,ww in [(11,24,9),(24,17,7),(-26,26,9),(-15,21,7),(32,30,8)]:
        xx = tx+off
        rect(xx,177-h,ww,h,blue)
        rect(xx,177-h,3,h,sun)
        rect(xx+2,175-h,ww//2,2,blue)
        for yy in range(179-h,172,3):
            rect(xx+1,yy,ww-2,1,'#8ac1ca')
    for i in range(3):
        xx=int(.51*w)+i*9
        rect(xx,159+i*3,4,20,blue)
        rect(xx+1,155+i*3,2,7,blue)


# A canopy is built from little branching clusters. The bottom edges stay cool.
leaves = ['#103e41','#155343','#1d6947','#31834a','#539f42','#83bd3c','#acd744','#d4ea59','#eff78a']
shade_leaves = ['#092f38','#103e3e','#135144','#216446','#307b48','#408f45','#659f3c','#82b13b','#afcd4e']


def tuft(x,y,c,large=False):
    stroke(c,x-2,y,x,y+1,x+1,y-1,x+3,y-1)
    if large:
        rect(x-2,y-2,2,3,c)
        rect(x,y,2,2,c)
        rect(x+2,y-2,2,2,c)


def bush(x,y,r,pal=leaves,light=0):
    # Facets, highlights, and a broken contour instead of a smooth silhouette.
    def color(i): return pal[max(0,min(8,i+light))]
    oval(x,y,r,int(r*.78),color(1))
    for _ in range(r*3):
        a=prob()*pi*2
        dx,dy=int(r*cos(a)),int(.72*r*sin(a))
        size=rand(2,max(3,r//4))
        oval(x+dx,y+dy,size,size-1,color(rand(0,2)))
    for row in range(6):
        yy = y+int((.53-row*.23)*r)
        span = int((.94-abs(row-2)*.08)*r)
        for _ in range(r//2+6):
            xx = x+rand(-span,span)
            by = yy+rand(-r//6,r//6)
            size=rand(2,max(3,r//4))
            val=int(1.3+row*.84+(xx-x)*.9/r+prob())
            oval(xx,by,size,size*2//3,color(val))
            for j in range(3):
                tuft(xx+rand(-size,size),by+rand(-size,0),color(val+pick([-1,0,1,1,2])),r>14)
    for _ in range(r*2):
        xx,yy = rand(-r,r),rand(-r,r)
        if xx*xx+yy*yy>r*r: continue
        tuft(x+xx,y+int(yy*.86),color(int(3-yy*3/r+rand(-2,2))),r>16)


def apple(x,y):
    stroke('#613446',x,y-3,x+2,y-6)
    stroke('#accf41',x+1,y-4,x+4,y-5,w=2)
    oval(x,y+1,4,4,'#853747')
    oval(x,y,4,3,'#c9423b')
    oval(x+1,y-1,3,3,'#fa5837')
    rect(x+1,y-3,2,2,'#ffbf71')


def tree(x,y,flip=1):
    # Low orchard tree with hollow, knobbly boughs.
    def points(p):
        return [(x+flip*a,y+b) for a,b in p]
    def poly(col,*p): pen.polygon(points(p),col)
    def line(col,*p,width=1): pen.line(points(p),col,width,joint='curve')
    wood='#4a3641'
    for a,b,r in [(-38,-93,38),(15,-74,21),(44,-92,24),(1,-115,40)]:
        bush(x+a*flip,y+b,r,shade_leaves)
    poly(wood,(-35,1),(-13,-9),(-10,-33),(-21,-64),(-19,-113),(12,-113),(3,-64),(5,-40),(10,-24),(9,-9),(25,1))
    poly('#794438',(-16,-3),(-6,-22),(-8,-42),(-17,-64),(-14,-99),(5,-93),(-2,-60),(1,-37),(6,-22),(5,-6),(16,-2))
    line('#a7603a',(23,0),(7,-7),(8,-24),(1,-39),(2,-56),(8,-85),width=3)
    line('#e58e4c',(14,-4),(7,-10),(8,-19),width=2)
    for _ in range(26):
        a,b=rand(-11,3),rand(-59,-6)
        line(pick(['#59383c','#65393a','#b36339']),(a,b),(a+rand(-2,2),b-rand(3,9)))
    for s in (1,-1):
        poly(wood,(-5,-24),(20*s,-57),(42*s,-63),(53*s,-98),(44*s,-99),(37*s,-73),(11*s,-66),(-6,-47))
        line('#95533b',(-1,-42),(15*s,-62),(39*s,-68),(47*s,-87),width=4)
        line('#c17842',(3,-53),(16*s,-65),(40*s,-71),(45*s,-90),width=2)
        line(wood,(30*s,-65),(59*s,-75),(74*s,-91),width=4)
        line('#995334',(33*s,-67),(60*s,-77),(75*s,-93),width=2)
    for a,b,r,k in [(-69,-86,35,-1),(73,-90,18,0),(46,-99,24,0),(20,-83,16,-1),(-16,-82,25,-1),(-61,-111,27,0),(5,-116,36,0),(42,-124,23,1),(-20,-133,24,1)]:
        bush(x+a*flip,y+b,r,leaves,k)
    for a,b in [(62,-87),(41,-104),(24,-76),(15,-83),(-7,-92),(18,-118),(-23,-76),(-34,-102),(54,-117),(2,-130),(-46,-88),(76,-97)]:
        apple(x+flip*a,y+b)
    for a,b in [(0,-5),(-19,-1),(11,1),(-20,-22),(-5,-59)]:
        bush(x+a*flip,y+b,7,leaves,-1)


def greenhouse(x,y):
    # A cedar potting shed with a glass roof and a sunlit side.
    def box(a,b,w,h,c): rect(x+a,y+b,w,h,c)
    def poly(c,*p): pen.polygon([(x+a,y+b) for a,b in p],c)
    def line(c,*p,width=1): pen.line([(x+a,y+b) for a,b in p],c,width,joint='curve')
    dark,oak,honey,tip='#674342','#a05a39','#d78b47','#ffdb8c'
    box(-29,-42,93,44,dark)
    for k in range(11):
        box(-28,-42+k*4,91,3,oak if k%2==0 else '#94563d')
        box(-28,-42+k*4,53,3,'#dd8741')
        box(-28,-42+k*4,53,1,'#f3ab52')
    poly(oak,(-32,-42),(-2,-74),(28,-42))
    for k in range(6):
        box(-5-k*4,-67+k*4,7+8*k,3,honey)
    poly(dark,(-6,-74),(34,-74),(71,-40),(27,-40))
    poly('#467678',(-2,-72),(34,-72),(66,-44),(27,-44))
    for k in range(4):
        a=k*9-2
        poly('#89d2c8',(a,-72),(a+7,-72),(a+35,-45),(a+28,-45))
        poly('#d6f3d5',(a,-72),(a+7,-72),(a+15,-64),(a+8,-64))
        line('#fff7cd',(a,-72),(a+28,-45))
    for j in (0,9,18,28):
        line(dark,(j-5,-73+j),(35+j,-73+j),width=2)
        line(tip,(j-5,-74+j),(35+j,-74+j))
    for k in range(4):
        a=28+k*9
        box(a,-38,8,26,'#3d6962')
        box(a,-38,8,10,'#6fa698')
        box(a,-37,1,29,honey)
        for _ in range(6):
            oval(x+a+rand(2,6),y-rand(11,22),2,rand(2,4),pick(leaves[1:5]))
    box(28,-31,35,2,dark)
    box(28,-13,35,2,honey)
    box(25,-40,3,42,dark)
    box(-29,-42,3,43,dark)
    line(dark,(-36,-39),(-3,-76),(31,-40),width=6)
    line(honey,(-36,-39),(-3,-76),(31,-40),width=4)
    line(tip,(-37,-40),(-3,-78),(32,-41),width=2)
    box(-13,-35,20,37,dark)
    box(-11,-33,16,33,'#346964')
    box(-10,-32,13,16,'#77c2b8')
    box(-10,-32,13,4,'#aaead2')
    box(-4,-32,2,16,'#397671')
    box(-11,-25,15,2,'#397671')
    box(-9,-12,11,10,'#265353')
    box(1,-14,2,2,tip)
    box(11,-31,11,16,dark)
    box(12,-30,9,12,'#528684')
    box(12,-30,9,5,'#99d8bf')
    box(16,-30,1,12,oak)
    box(9,-17,15,2,tip)
    box(-15,-2,24,3,'#ae7040')
    box(-17,0,28,2,tip)
    oval(x-3,y-48,7,7,oak)
    oval(x-3,y-48,5,5,'#4e8381')
    box(-8,-49,11,1,tip)
    box(-3,-53,1,10,tip)
    for a,b,r in [(23,-38,7),(28,-33,8),(23,-44,6),(16,-48,4),(31,-24,5),(29,-17,4),(35,-41,5),(62,-7,9),(55,-11,6),(-27,-11,8),(-23,-4,7)]:
        bush(x+a,y+b,r,leaves,0)


def fence(w):
    for y in [193,202]:
        for start,end in [(0,int(.402*w)),(int(.6*w),w)]:
            rect(start,y,end-start,5,'#754435')
            rect(start,y,end-start,3,'#bd763d')
            rect(start,y,end-start,1,'#ffd782')
            for _ in range((end-start)//6):
                rect(rand(start,end),y+rand(1,3),rand(2,7),1,pick(['#914f32','#df9451']))
    for x in range(int(w*.39),-15,-32):
        for xx in (x,w-x):
            rect(xx-3,189,8,24,'#603d37')
            rect(xx-2,188,6,21,'#d18143')
            rect(xx+2,189,2,21,'#94502e')
            rect(xx-2,189,1,18,'#ffbd64')
            rect(xx-3,187,7,2,'#ffe898')
            rect(xx-2,186,5,1,'#fff1aa')
            for yy in (194,203):
                rect(xx,yy,2,2,'#643b39')
                rect(xx,yy,1,1,'#ffcf7c')
            bush(xx,211,5,leaves,-1)


def flower(x,y,k=0,sz=1):
    petals,heart = [
        ('#fffdec','#ffb337'),('#ffe745','#ce6525'),('#ff9077','#fff485'),
        ('#fffba8','#eb8b27'),('#ffa4bc','#ffed76'),('#fb6539','#ffde3e')
    ][k]
    ht=rand(3,6)+sz
    stroke('#2c833e',x,y,x,y-ht)
    stroke('#459638',x,y-2,x-2*sz,y-4,w=sz)
    stroke('#daf34f',x+1,y-3,x+sz+1,y-4)
    y-=ht
    for i,j in [(1,0),(-1,0),(0,1),(0,-1)]:
        rect(x+i*sz,y+j*sz,sz,sz,petals)
    rect(x,y,sz,sz,heart)


def meadow(w):
    dark = '#154634'
    # Layer patches of meadow colour and cut their edges into blades of grass.
    cs = ['#b3df43','#94ce37','#7cbe35','#63ad36','#499e38','#2f8b42','#267747', '#1d633e']
    rect(0,206,w,120,cs[2])
    for y in range(208,320):
        for x in range(0,w,5):
            n=sin(.047*x+.11*y+.5*sin(.06*x))+.6*cos(.25*y+.022*x)+.6*sin(.3*y+x*.15)
            v=int(1.3+(y-211)/32 + max(0,y-267)/16 + .65*n + (2 if abs(x-w*.5)>.38*w else 0))
            c=cs[max(0,min(v,7))]
            rect(x,y-rand(0,1),5,3,c)
    for _ in range(3*w):
        x,y=rand(0,w),rand(209,302)
        if abs(x-w/2)<w*.35 and y<250:
            rect(x,y,rand(2,7),1,pick(['#badf3c','#aada36','#95cf38','#d6e956']))
    # Dappled cast shadows.
    for _ in range(w//2):
        x=pick([rand(0,w//5),rand(4*w//5,w)])
        y=rand(209,243)
        oval(x,y,rand(5,15),rand(1,3),pick(cs[3:6]))
    for _ in range(5*w):
        x,y=rand(0,w),rand(207,308)
        c=pick(cs[1:5]+['#cddf3d','#d7ed60']) if y<260 else pick(cs[3:]+['#88bf30'])
        s=rand(1,2 if y<250 else 4)
        stroke(c,x-1,y-1,x,y,x+s,y-s)
        if prob()<.5: stroke(c,x-2,y-s-1,x-1,y)
    for n in range(w//5):
        x = pick([rand(0,int(.29*w)),rand(int(.71*w),w),rand(0,w)])
        y = rand(212,288)
        if abs(x-w*.5)<.26*w and y<263: continue
        k=pick([0,0,0,1,1,2,4,5])
        for j in range(rand(1,4)):
            flower(x+rand(-7,7),y+rand(-4,4),k,2 if y>245 and prob()<.35 else 1)
    for side in (0,1):
        for i in range(16):
            dx=rand(0,int(.24*w))
            by = min(320,264+int(dx*53/(.24*w))+rand(-6,12))
            bush(w-dx if side else dx,by,rand(8,16),shade_leaves,-1 if by>290 else 0)
    for x in range(-5,w+12,12):
        bush(x,rand(312,322),rand(12,20),shade_leaves,-2)
    for x in range(w):
        y=int(311+4*sin(x*.07)+3*cos(x*.12)+rand(0,4))
        rect(x,y,1,320-y,'#0c3334')
    rect(0,319,w,1,'#0c3334')


def landscape(w,name):
    horizon(w)
    for k in range(w//10):
        x=rand(0,w)
        if abs(x-w/2)>.34*w:
            bush(x,rand(178,196),rand(8,19),leaves,-1)
    if w>270:
        greenhouse(int(.76*w),205)
    else:
        greenhouse(w-19,209)
    meadow(w)
    fence(w)
    tree(int(.07*w) if w>430 else -30 if w>270 else -65,218)
    if w>430: tree(w+31,222,-1)
    for x in range(0,w,6):
        if abs(x-w/2)>.415*w:
            bush(x,rand(218,234),rand(6,13),leaves,-1)
    for x in range(w//12):
        xx=rand(0,w)
        if abs(xx-w/2)>.38*w: flower(xx,rand(232,246),pick([0,1,2,3,5]))
    save(name)


if __name__ == '__main__':
    for width,name in [(560,'meadow'),(360,'hill'),(194,'plot')]:
        landscape(width,name)
