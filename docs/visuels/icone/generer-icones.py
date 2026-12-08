import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops, ImageEnhance
S=2048; OUT=1024
G=(60,249,138); BG=(8,8,10)
syne=lambda s: ImageFont.truetype('/tmp/fonts/Syne800.ttf', s)
mono=lambda s: ImageFont.truetype('/tmp/fonts/SpaceMono700.ttf', s)
ely=Image.open('/tmp/elytre.png').convert('RGB')
luc=Image.open('/tmp/lucane.png').convert('RGB')

def glow(layer, r, strength=1.0):
    g=layer.filter(ImageFilter.GaussianBlur(r))
    g=ImageEnhance.Brightness(g).enhance(0.8*strength)
    return ImageChops.lighter(layer, ImageChops.screen(layer,g))

def vignette(im, power=1.0, inner=0.55):
    m=Image.radial_gradient('L').resize(im.size)  # 0 center ->255 edge
    m=m.point(lambda v: int(255*min(1,max(0,(v/255-inner)/(1-inner)))**1*power) if v/255>inner else 0)
    black=Image.new('RGB',im.size,BG)
    return Image.composite(black, im, m)

def ring(d, cx, cy, r, w, col, ticks=72, major=6, tl=(30,70), tw=(5,9)):
    d.ellipse([cx-r,cy-r,cx+r,cy+r], outline=col, width=w)
    for i in range(ticks):
        a=2*math.pi*i/ticks; big=i%major==0
        L=tl[1] if big else tl[0]; ww=tw[1] if big else tw[0]
        x1,y1=cx+r*math.cos(a), cy+r*math.sin(a)
        x2,y2=cx+(r-L)*math.cos(a), cy+(r-L)*math.sin(a)
        d.line([x1,y1,x2,y2], fill=col, width=ww)

def elytra_square(size, zoom=1.0, yoff=0.0):
    w,h=ely.size; side=int(w/zoom)
    x0=(w-side)//2; y0=int((h-side)/2+yoff*h)
    return ely.crop((x0,y0,x0+side,y0+side)).resize((size,size), Image.LANCZOS)

def lucane(size, scale=1.0):
    w,h=luc.size; im=luc.resize((int(w*scale*size/h), int(size*scale)), Image.LANCZOS)
    return im

def save(im, name):
    im=im.resize((OUT,OUT), Image.LANCZOS); im.save(f'/tmp/icons/{name}.png'); return im

# 1 Élytre plein cadre
im=elytra_square(S, zoom=1.15, yoff=-0.06)
im=ImageEnhance.Contrast(im).enhance(1.12); im=ImageEnhance.Color(im).enhance(1.15)
im=vignette(im, inner=0.45)
save(im,'1-elytre')

# 2 Lucane sous réticule
im=Image.new('RGB',(S,S),BG)
lay=Image.new('RGB',(S,S),(0,0,0)); d=ImageDraw.Draw(lay)
cx=cy=S//2; r=int(S*0.40)
ring(d,cx,cy,r,10,G)
for (x1,y1,x2,y2) in [(cx,cy-r-90,cx,cy-r+40),(cx,cy+r-40,cx,cy+r+90),(cx-r-90,cy,cx-r+40,cy),(cx+r-40,cy,cx+r+90,cy)]:
    d.line([x1,y1,x2,y2],fill=G,width=12)
lay=glow(lay,28,1.3); lay=ImageEnhance.Brightness(lay).enhance(0.9)
im=ImageChops.lighter(im,lay)
L=lucane(S, 0.86); L=ImageEnhance.Brightness(L).enhance(1.25); L=ImageEnhance.Contrast(L).enhance(1.1)
pos=((S-L.size[0])//2, (S-L.size[1])//2)
base=Image.new('RGB',(S,S),(0,0,0)); base.paste(L,pos)
im=ImageChops.lighter(im,base)
save(im,'2-lucane-reticule')

# 3 Monogramme MM
im=Image.new('RGB',(S,S),BG)
lay=Image.new('RGB',(S,S),(0,0,0)); d=ImageDraw.Draw(lay)
f=syne(520); t='MM'
bb=d.textbbox((0,0),t,font=f); tw,th=bb[2]-bb[0],bb[3]-bb[1]
d.text(((S-tw)//2-bb[0],(S-th)//2-bb[1]-40),t,font=f,fill=G)
m=int(S*0.13); L=230; w=14
for (x,y,sx,sy) in [(m,m,1,1),(S-m,m,-1,1),(m,S-m,1,-1),(S-m,S-m,-1,-1)]:
    d.line([x,y,x+sx*L,y],fill=G,width=w); d.line([x,y,x,y+sy*L],fill=G,width=w)
# graduations bottom
y=S-m-110
for i in range(21):
    x=S//2-500+i*50; h=50 if i%5==0 else 24
    d.line([x,y,x,y-h],fill=G,width=7)
lay=glow(lay,30,1.2)
im=ImageChops.lighter(im,lay)
save(im,'3-monogramme')

# 4 Lentille : élytre dans un cercle gradué
im=Image.new('RGB',(S,S),BG)
r=int(S*0.36); cx=cy=S//2
e=elytra_square(2*r, zoom=1.6, yoff=-0.05); e=ImageEnhance.Color(e).enhance(1.2)
mask=Image.new('L',(2*r,2*r),0); ImageDraw.Draw(mask).ellipse([0,0,2*r-1,2*r-1],fill=255)
im.paste(e,(cx-r,cy-r),mask)
lay=Image.new('RGB',(S,S),(0,0,0)); d=ImageDraw.Draw(lay)
ring(d,cx,cy,r+70,9,G,ticks=96,major=8,tl=(24,60),tw=(5,9))
d.ellipse([cx-r-4,cy-r-4,cx+r+4,cy+r+4],outline=G,width=6)
lay=glow(lay,26,1.2)
im=ImageChops.lighter(im,lay)
save(im,'4-lentille')

# 5 Carte : mini-carte néon avec lucane
im=Image.new('RGB',(S,S),BG)
cw,ch=int(S*0.56),int(S*0.78)
card=Image.new('RGBA',(cw,ch),(0,0,0,0)); d=ImageDraw.Draw(card)
d.rounded_rectangle([0,0,cw-1,ch-1],radius=60,fill=(14,16,16,255),outline=G+(255,),width=16)
d.rounded_rectangle([50,50,cw-51,ch-51],radius=30,outline=(60,249,138,110),width=5)
Lc=lucane(int(ch*0.80),1.0); Lc=ImageEnhance.Brightness(Lc).enhance(1.25)
lm=Lc.convert('L').point(lambda v: 255 if v>18 else int(v*14))
card.paste(Lc,((cw-Lc.size[0])//2,(ch-Lc.size[1])//2),lm)
card=card.rotate(-8,resample=Image.BICUBIC,expand=True)
glowl=Image.new('RGB',(S,S),(0,0,0))
px=(S-card.size[0])//2; py=(S-card.size[1])//2
g=Image.new('RGB',card.size,G); glowl.paste(g,(px,py),card.split()[3])
glowl=glowl.filter(ImageFilter.GaussianBlur(70)); glowl=ImageEnhance.Brightness(glowl).enhance(0.55)
im=ImageChops.lighter(im,glowl)
im.paste(card,(px,py),card)
save(im,'5-carte')

# 6 Élytre + monogramme
im=elytra_square(S, zoom=1.15, yoff=-0.06)
im=ImageEnhance.Contrast(im).enhance(1.1); im=ImageEnhance.Brightness(im).enhance(0.55)
im=vignette(im, inner=0.35)
lay=Image.new('RGB',(S,S),(0,0,0)); d=ImageDraw.Draw(lay)
f=syne(520); t='MM'
bb=d.textbbox((0,0),t,font=f); tw,th=bb[2]-bb[0],bb[3]-bb[1]
d.text(((S-tw)//2-bb[0],(S-th)//2-bb[1]),t,font=f,fill=(240,255,245))
sh=lay.filter(ImageFilter.GaussianBlur(40)); 
gl=Image.new('RGB',(S,S),G); gm=sh.convert('L')
im=Image.composite(gl, im, gm.point(lambda v:int(v*0.7)))
im=ImageChops.lighter(im,lay)
save(im,'6-elytre-mm')
