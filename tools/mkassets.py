from PIL import Image, ImageDraw, ImageFilter
import json, numpy as np, random
H=480; WT=384
def interp(pts,y):
    for i in range(len(pts)-1):
        if pts[i][0]<=y<=pts[i+1][0]:
            t=(y-pts[i][0])/max(1,pts[i+1][0]-pts[i][0]); return pts[i][1]+t*(pts[i+1][1]-pts[i][1]), pts[i][2]+t*(pts[i+1][2]-pts[i][2])
    return pts[-1][1],pts[-1][2]
front=[(480,222,498),(486,196,506),(585,194,508),(592,201,503),(640,200,502),(650,196,508),(890,198,509),(905,206,503),(935,209,498),(945,212,498),(1000,214,496),(1008,240,474),(1012,300,414)]
back=[(424,185,470),(432,160,492),(545,158,494),(552,164,484),(612,162,484),(625,160,495),(880,162,496),(895,170,488),(905,172,484),(985,174,482),(994,192,464),(997,260,398)]
def tex(path,pts):
    a=np.array(Image.open(path).convert("RGB")).astype(float)
    y0,y1=pts[0][0],pts[-1][0]
    out=np.zeros((H,WT,3),np.uint8); half=[]
    for r in range(H):
        y=y0+(y1-y0)*r/(H-1); l,rr=interp(pts,y); l+=2.5; rr-=2.5
        half.append((rr-l)/2*H/(y1-y0))
        xs=l+(rr-l)*np.arange(WT)/(WT-1)
        xi=np.clip(xs,0,a.shape[1]-2); x0=xi.astype(int); fx=(xi-x0)[:,None]
        yi=int(min(y,a.shape[0]-2)); fy=y-yi
        row=(a[yi,x0]*(1-fx)+a[yi,x0+1]*fx)*(1-fy)+(a[yi+1,x0]*(1-fx)+a[yi+1,x0+1]*fx)*fy
        out[r]=row.clip(0,255)
    return out,half
f,hf=tex("store/assets/front.jpg",front)
b,hb=tex("store/assets/back.jpg",back)
Image.fromarray(np.hstack([f,b])).save("store/img/bottle-atlas.jpg",quality=90)
json.dump({"h":[round(x,2) for x in hf],"W":WT,"H":H},open("store/img/bottle-profile.json","w"))
print("maxhalf",max(hf),min(hf))
# chips / thumbs crops
def crop(src,cx,cy,s,name):
    im=Image.open(src).convert("RGB").crop((cx-s//2,cy-s//2,cx+s//2,cy+s//2)).resize((320,320),Image.LANCZOS)
    im.save(f"store/img/{name}.jpg",quality=88)
F="store/assets/front.jpg";B="store/assets/back.jpg"
crop(F,350,770,300,"c1"); crop(F,310,866,170,"c2"); crop(B,300,770,230,"c3"); crop(B,330,690,250,"c4"); crop(B,305,735,160,"c5")
crop(F,282,785,150,"t1"); crop(B,330,690,250,"t2"); crop(B,320,715,220,"t3")
# hero plate 1440x900
W,Hh=1440,900
def vgrad(w,h,top,bot):
    t=np.linspace(0,1,h)[:,None,None]; return (np.array(top)[None,None,:]*(1-t)+np.array(bot)[None,None,:]*t)*np.ones((h,w,3))
hero=vgrad(W,Hh,(251,244,233),(236,226,213))
im=Image.fromarray(hero.astype(np.uint8)).convert("RGBA")
# water band
wb=Image.new("RGBA",(W,Hh),(0,0,0,0)); d=ImageDraw.Draw(wb)
d.rectangle([0,505,W,Hh],fill=(222,214,204,255))
wb=wb.filter(ImageFilter.GaussianBlur(10)); im.alpha_composite(wb)
# podium: pale stone cylinder top at y=490
pod=Image.new("RGBA",(W,Hh),(0,0,0,0)); d=ImageDraw.Draw(pod)
sh=Image.new("RGBA",(W,Hh),(0,0,0,0)); ds=ImageDraw.Draw(sh); ds.ellipse([540,505,900,570],fill=(60,45,35,110)); sh=sh.filter(ImageFilter.GaussianBlur(14)); im.alpha_composite(sh)
rx,ry=150,26
for yy in range(490,560):
    t=(yy-490)/70; c=int(205-40*t); d.ellipse([720-rx+ (yy-490)*0.15,yy-ry,720+rx-(yy-490)*0.15,yy+ry],fill=(c,c-6,c-14,255))
d.ellipse([720-rx,490-ry,720+rx,490+ry],fill=(232,224,212,255),outline=(200,190,178,255))
im.alpha_composite(pod)
im.convert("RGB").save("store/img/hero.jpg",quality=90)
# scene plate: dark warm room with wooden pedestal top at y=697
sc=vgrad(W,Hh,(48,22,24),(30,16,16))
im=Image.fromarray(sc.astype(np.uint8)).convert("RGBA")
tb=Image.new("RGBA",(W,Hh),(0,0,0,0)); d=ImageDraw.Draw(tb)
for yy in range(640,Hh):
    t=(yy-640)/260; d.line([0,yy,W,yy],fill=(int(92-30*t),int(40-14*t),int(34-10*t),255))
im.alpha_composite(tb)
beam=Image.new("RGBA",(W,Hh),(0,0,0,0)); d=ImageDraw.Draw(beam)
d.polygon([(1440,40),(1440,520),(760,700),(640,640)],fill=(255,214,160,60)); beam=beam.filter(ImageFilter.GaussianBlur(40)); im.alpha_composite(beam)
sh=Image.new("RGBA",(W,Hh),(0,0,0,0)); ds=ImageDraw.Draw(sh); ds.ellipse([560,740,900,800],fill=(0,0,0,150)); sh=sh.filter(ImageFilter.GaussianBlur(16)); im.alpha_composite(sh)
d=ImageDraw.Draw(im); random.seed(4)
rx,ry=135,24
for yy in range(697,775):
    t=(yy-697)/78; base=(int(150-50*t),int(98-36*t),int(60-24*t))
    d.ellipse([720-rx+(yy-697)*0.05,yy-ry,720+rx-(yy-697)*0.05,yy+ry],fill=base+(255,))
for i in range(36):
    y=697+random.randint(-18,18); x1=720-random.randint(60,125); x2=720+random.randint(60,125)
    d.arc([x1,y-6,x2,y+6],200,340,fill=(110,70,40,120))
d.ellipse([720-rx,697-ry,720+rx,697+ry],fill=(176,122,78,255),outline=(120,78,46,255))
for k in range(9):
    r=1-k*0.11; d.ellipse([720-rx*r,697-ry*r,720+rx*r,697+ry*r],outline=(150,100,62,140))
im=im.convert("RGB"); im.save("store/img/scene.jpg",quality=90)
# dish (palm stand-in): back (behind bottle) and front lip, canvas 1000x262, centre x=630 (63%)
cw,ch=1160,262; cx,cy,rx,ry=731,100,430,62
back_=Image.new("RGBA",(cw,ch),(0,0,0,0)); d=ImageDraw.Draw(back_)
d.ellipse([cx-rx,cy-ry,cx+rx,cy+ry],fill=(236,226,212,255),outline=(205,190,170,255),width=3)
d.ellipse([cx-rx+22,cy-ry+8,cx+rx-22,cy+ry-8],fill=(224,211,194,255))
back_.save("store/img/dish-back.png")
front_=Image.new("RGBA",(cw,ch),(0,0,0,0)); d=ImageDraw.Draw(front_)
for i in range(40):
    t=i/40; col=(int(238-40*t),int(228-44*t),int(214-50*t),255)
    d.ellipse([cx-rx+i*2.2,cy-ry+i*1.1+ 0,cx+rx-i*2.2,cy+ry+i*1.1+38*t],outline=None,fill=None)
# lip: lower half of rim as thick arc band + body
body=Image.new("RGBA",(cw,ch),(0,0,0,0)); d=ImageDraw.Draw(body)
d.pieslice([cx-rx,cy-ry,cx+rx,cy+ry+70],0,180,fill=(232,221,206,255))
d.pieslice([cx-rx+14,cy-ry+4,cx+rx-14,cy+ry+30],0,180,fill=(244,236,224,255))
# cut top to leave only front lip: mask out everything above y=cy+4 + inside ellipse interior
m=Image.new("L",(cw,ch),0); dm=ImageDraw.Draw(m); dm.rectangle([0,cy+4,cw,ch],fill=255); 
body.putalpha(Image.composite(body.split()[3],Image.new("L",(cw,ch),0),m))
# make front lip thin: remove interior area
hole=Image.new("L",(cw,ch),255); dh=ImageDraw.Draw(hole); dh.ellipse([cx-rx+14,cy-ry+4,cx+rx-14,cy+ry+4],fill=0)
a=np.minimum(np.array(body.split()[3]),np.array(hole)); body.putalpha(Image.fromarray(a))
body.save("store/img/dish-front.png")
print("ok")
