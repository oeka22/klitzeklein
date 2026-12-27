# Setzt texturen/farbe.jpg und relief.jpg zusammen. Erwartet fotos/v_01holz_diff.jpg, _nor.jpg, _rough.jpg und so weiter
import cv2,glob,numpy as np,json
S=512;N=16;F=np.zeros((4*S,4*S,3),np.uint8);G=np.zeros((4*S,4*S,3),np.uint8);mean={}
lin=lambda a:(a/255.)**2.2
def wrapblur(a,s):
    p=int(s*3);b=cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_WRAP);return cv2.GaussianBlur(b,(0,0),s)[p:-p,p:-p]
crop={'16stein':1}
for i in range(1,N+1):
    f=glob.glob(f'fotos/v_{i:02d}*_diff.jpg');r,c=divmod(i-1,4)
    if i==15:
        rng=np.random.default_rng(3);h=np.zeros((S,S),np.float32)
        for w,sx,sy in[(1,1.0,60),(.9,2.6,90),(.8,7,130)]:
            n=rng.standard_normal((S,S)).astype(np.float32);b=np.fft.irfft2(np.fft.rfft2(n)*np.exp(-2*(np.pi**2)*((np.fft.rfftfreq(S)[None]*sx)**2+(np.fft.fftfreq(S)[:,None]*sy)**2)),s=(S,S));h+=w*(b/b.std()).astype(np.float32)
        h/=h.std();d=np.repeat((1+.2*h).clip(.35,1.8)[...,None],3,2);gx=(np.roll(h,-1,1)-np.roll(h,1,1))*.12;nx=np.stack([-gx,0*gx],2);ro=np.full((S,S),.5,np.float32)-h*.05;m=np.array([.5,.5,.5]);k='15haar'
    else:
        k=f[0].split('v_')[1][:-9];a=cv2.resize(cv2.imread(f[0]),(S,S),interpolation=cv2.INTER_AREA).astype(np.float32);a=lin(a);m=a.reshape(-1,3).mean(0)
        lo=wrapblur(a,70 if i not in(1,) else 120);d=a/(lo*.75+m*.25+1e-4);g=d.mean(2,keepdims=True);ch={3:.5,4:.35,8:.5,11:.45,12:.5}.get(i,.3);d=g+(d-g)*ch
        am={2:1.6,5:1.7,9:1.5,14:1.35,13:1.2,6:1.5,7:1.25,1:1.25,16:.8,10:1.,11:.8,4:.95}.get(i,1.);d=(1+(d-1)*am).clip(.02,3.9)
        n=cv2.resize(cv2.imread(f[0].replace('_diff','_nor')),(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)/127.5-1;nx=n[...,[2,1]]
        ro=cv2.resize(cv2.imread(f[0].replace('_diff','_rough'),0),(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)/255
        st={1:3.,2:5.,6:3.,9:4.,13:4.,14:3.,5:1.2}.get(i,1.);nx=(nx*st).clip(-1,1)
    mean[k]=[round(float(x),3) for x in m[::-1]]
    F[r*S:r*S+S,c*S:c*S+S]=(np.sqrt(d/4)*255).round().clip(0,255);G[r*S:r*S+S,c*S:c*S+S]=np.dstack([ro*255,nx[...,1]*127.5+127.5,nx[...,0]*127.5+127.5]).round().clip(0,255)
import os;os.makedirs('texturen',exist_ok=True)
cv2.imwrite('texturen/farbe.jpg',F,[1,82,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_420] if 0 else [1,84]);cv2.imwrite('texturen/relief.jpg',G,[1,88])
print(json.dumps(mean))
