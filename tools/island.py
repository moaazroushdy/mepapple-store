import numpy as np, math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=1440,900
rng=np.random.default_rng(7); random.seed(7)
def noise(w,h,scale,seed):
    r=np.random.default_rng(seed); small=r.random((max(2,h//scale+2),max(2,w//scale+2)))
    return np.array(Image.fromarray((small*255).astype(np.uint8)).resize((w,h),Image.BICUBIC)).astype(float)/255
def fbm(w,h,seed,scales=(160,80,40,20),amps=(1,.5,.25,.12)):
    return sum(a*noise(w,h,s,seed+i) for i,(s,a) in enumerate(zip(scales,amps)))/sum(amps)
def build(name,sky_top,sky_bot,water_top,water_bot,rock_light,rock_dark,moss,sun,top_y,horizon,haze,rx):
    # sky
    t=np.linspace(0,1,H)[:,None,None]
    sky=np.array(sky_top)[None,None,:]*(1-t)+np.array(sky_bot)[None,None,:]*t
    img=np.ones((H,W,3))*sky
    # sun glow
    yy,xx=np.mgrid[0:H,0:W]
    g=np.exp(-(((xx-sun[0])/380)**2+((yy-sun[1])/220)**2))[...,None]
    img=img+g*np.array(sun[2])*0.55
    # water below horizon
    wt=np.clip((yy-horizon)/(H-horizon),0,1)[...,None]
    water=np.array(water_top)[None,None,:]*(1-wt)+np.array(water_bot)[None,None,:]*wt
    # ripples: horizontal stretched noise
    n=fbm(W,H,3,(300,120,50,24),(1,.6,.35,.2))
    nr=np.array(Image.fromarray((n*255).astype(np.uint8)).resize((W,H//1)).filter(ImageFilter.GaussianBlur(1.2))).astype(float)/255
    stretch=np.array(Image.fromarray((fbm(W//6,H*2,9)*255).astype(np.uint8)).resize((W,H),Image.BICUBIC)).astype(float)/255
    rip=(stretch-.5)*0.18*(0.3+wt[...,0])+(nr-.5)*0.05
    water=water*(1+rip[...,None])
    # sun reflection column
    refl=np.exp(-(((xx-sun[0])/(90+wt[...,0]*140))**2))*np.clip(1-wt[...,0]*0.4,0,1)
    water=water+ (refl*(0.15+ (stretch-.5)*0.6).clip(0,1))[...,None]*np.array(sun[2])*0.6
    mask=(yy>=horizon)[...,None]
    img=np.where(mask,water,img)
    # haze at horizon
    hz=np.exp(-((yy-horizon)/55.0)**2)[...,None]
    img=img*(1-hz*haze)+np.array(sky_bot)[None,None,:]*hz*haze
    # distant hills
    hl=Image.new("L",(W,H),0);d=ImageDraw.Draw(hl)
    pts=[(0,horizon)]
    for x in range(0,W+20,20): pts.append((x,horizon-26-18*math.sin(x/170)-10*math.sin(x/53+1)))
    pts.append((W,horizon)); d.polygon(pts,fill=255); hl=hl.filter(ImageFilter.GaussianBlur(2.5))
    ha=(np.array(hl)/255.0)[...,None]*0.5
    img=img*(1-ha)+np.array(sky_bot)[None,None,:]*0.62*ha+np.array(water_top)[None,None,:]*0.25*ha
    base=Image.fromarray(img.clip(0,255).astype(np.uint8)).convert("RGBA")
    # island: rock with flat grassy top at top_y, centre 720
    cx=720; isl=Image.new("RGBA",(W,H),(0,0,0,0)); 
    wl=top_y+92  # water line
    prof=[]
    for y in range(top_y-14,wl+10):
        t=(y-(top_y-14))/(wl+10-(top_y-14))
        half=rx*(0.80+0.14*math.sin(min(1,t*1.6)*math.pi/2)-0.05*t*t)*(1+0.02*math.sin(y*0.05)+0.015*math.sin(y*0.021))
        l=cx-half*(1+0.03*math.sin(y*.03)); r=cx+half*(1+0.03*math.cos(y*.04)); prof.append((y,l,r))
    # texture
    tex=fbm(W,H,21,(60,30,14,6),(1,.7,.5,.3))
    rock=np.zeros((H,W,4))
    for y,l,r in prof:
        t=(y-(top_y))/(wl-top_y+1)
        for x in range(int(l),int(r)):
            u=(x-l)/(r-l)
            shade=0.55+0.45*(1-abs(u-0.32)*1.4)  # light from left-ish
            shade=max(.35,min(1,shade))*(1-0.25*max(0,t))
            tv=0.8+0.4*tex[y,x]
            c=np.array(rock_light)*shade*tv*(1-0.0)+np.array(rock_dark)*(1-shade)*0.6
            rock[y,x]=[*c.clip(0,255),255*min(1,(x-l)/2.5,(r-x)/2.5)]
    rk=Image.fromarray(rock.astype(np.uint8),"RGBA")
    # grassy top ellipse
    d=ImageDraw.Draw(rk)
    ry=int(rx*0.14)
    top=Image.new("RGBA",(W,H),(0,0,0,0));dt=ImageDraw.Draw(top)
    dt.ellipse([cx-rx*0.80,top_y-ry,cx+rx*0.80,top_y+ry],fill=tuple(moss)+(255,))
    ta=fbm(W,H,33,(30,14,7),(1,.6,.35))
    top=np.array(top).astype(float);k=(0.82+0.36*ta)[...,None]; top[...,:3]*=k
    # mossy lighter inner
    top=Image.fromarray(top.clip(0,255).astype(np.uint8),"RGBA")
    # soft edge for top
    a=top.split()[3].filter(ImageFilter.GaussianBlur(1.5)); top.putalpha(a)
    # clip rock to above water, and apply organic wobble blur
    rk=rk.filter(ImageFilter.GaussianBlur(0.8))
    # reflection (flip, fade)
    comp=Image.new("RGBA",(W,H),(0,0,0,0)); comp.alpha_composite(rk); comp.alpha_composite(top)
    crop=comp.crop((0,top_y-ry-20,W,wl+2)); fl=crop.transpose(Image.FLIP_TOP_BOTTOM)
    fa=np.array(fl).astype(float); hh=fa.shape[0]; fade=np.linspace(0.5,0,hh)[:,None]; fa[...,3]*=fade
    fl=Image.fromarray(fa.astype(np.uint8),"RGBA").filter(ImageFilter.GaussianBlur(3))
    # ripples distort reflection slightly
    base.alpha_composite(fl,(0,wl+2))
    # waterline foam & shadow
    sh=Image.new("RGBA",(W,H),(0,0,0,0));ds=ImageDraw.Draw(sh);ds.ellipse([cx-rx*0.95,wl-8,cx+rx*0.95,wl+16],fill=(10,25,30,110));sh=sh.filter(ImageFilter.GaussianBlur(10));base.alpha_composite(sh)
    base.alpha_composite(comp)
    fm=Image.new("RGBA",(W,H),(0,0,0,0));df=ImageDraw.Draw(fm);df.ellipse([cx-rx*0.86,wl-6,cx+rx*0.86,wl+8],outline=(255,255,255,150),width=3);fm=fm.filter(ImageFilter.GaussianBlur(2.5))
    # keep only the lower arc of foam
    fa=np.array(fm);fa[:wl,:,3]=0;fa=Image.fromarray(fa);base.alpha_composite(fa)
    # reeds / grass tufts on top
    dr=ImageDraw.Draw(base)
    for i in range(70):
        x=cx+random.uniform(-rx*.75,rx*.75); y=top_y+random.uniform(-ry*.5,ry*.6)
        h=random.uniform(8,22); lean=random.uniform(-5,5)
        dr.line([x,y,x+lean,y-h],fill=tuple(int(c*random.uniform(.8,1.15)) for c in moss)+(255,),width=2)
    out=base.convert("RGB").filter(ImageFilter.GaussianBlur(0.4))
    out.save(f"store/img/{name}.jpg",quality=90)
# hero: pale misty morning (keeps cream top for the wordmark), flat top at y=490
build("hero",(251,244,233),(236,228,215),(176,198,198),(120,150,156),(196,186,172),(110,100,92),(120,142,92),(430,170,(255,236,200)),490,515,0.85,170)
# scene: dusk island, bottle on flat top at y=697
build("scene",(40,38,62),(212,138,104),(70,70,96),(24,26,44),(150,118,98),(52,38,36),(86,102,64),(1020,330,(255,170,110)),697,610,0.7,185)
print("ok")
