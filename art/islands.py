"""The three project beds seen from below the soil."""
import landscape as art
from PIL import Image
from landscape import layer, save, rect, oval, stroke, bush, flower, tree, greenhouse, rand, pick, leaves, OUT

def island(name):
    art.rng.seed(49)
    layer(180, 156)
    # Narrow roots keep reaching out past the lower edges.
    for i in range(14):
        x,y = rand(28,149),109
        for _ in range(rand(3,9)):
            dx,dy=rand(-4,4),rand(2,5)
            stroke('#906042',x,y,x,y+dy,x+dx,y+dy)
            if rand(0,3)==1: stroke('#714436',x,y,x+3,y+2,x+3,y+4)
            x,y=x+dx,y+dy
    for x in range(23,155):
        end=round(131-abs(x-89)*.23)+rand(-2,2)
        rect(x,102,1,end-102,'#563a38')
        rect(x,103,1,end-107,'#764536')
        rect(x,104,1,rand(5,11),'#a55936')
    for i in range(120):
        x,y=rand(25,150),rand(102,124)
        if y<123-abs(x-90)*.2:
            rect(x,y,rand(1,4),rand(1,2),pick(['#d1874c','#a3593c','#623b3b']))
    oval(89,101,67,9,'#397632')
    oval(89,99,67,8,'#98c93b')
    for x in range(21,155,4):
        bush(x,rand(103,106),rand(2,5),leaves,-1)
    for x in (25,35,42,124,134,145):
        bush(x,rand(93,98),rand(6,11))
    if name=='tools':
        robot=Image.open(OUT / 'gardener.png')
        robot=robot.resize((62,80), Image.Resampling.NEAREST)
        art.im.alpha_composite(robot,(45,18))
        art.im.alpha_composite(Image.open(OUT / 'can.png').resize((44,24), Image.Resampling.NEAREST),(87,72))
        for x,y in ((129,83),(134,88),(128,93)):
            rect(x,y,2,3,'#86e4fe')
    if name=='products':
        greenhouse(69,98)
    if name=='history':
        # A separate drawing surface lets us reduce the scale without
        # changing the shape of the tree in the wide shot.
        ground=art.im
        pen=art.pen
        layer(305,206)
        tree(132,190)
        top=art.im.resize((158,107),Image.Resampling.NEAREST)
        art.im,art.pen=ground,pen
        art.im.alpha_composite(top,(21,-2))
    for _ in range(24):
        flower(pick([rand(21,47),rand(129,150)]),rand(98,103),pick([0,0,1,2,3,4]),pick([1,2]))
    save(name)

for bed in ['tools','products','history']:
    island(bed)
