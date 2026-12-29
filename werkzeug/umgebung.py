"""Schneidet die Ortsgeräusche: python3 werkzeug/umgebung.py ORDNER_MIT_AUFNAHMEN  (Herkunft: umgebung/LIES_MICH.md, braucht ffmpeg und numpy)"""
import subprocess,numpy as np,sys
L={'restaurant':'26_restaurant.ogg','cafe':'people-talking-at-cafe-ambience-482990.ogg','passage':'28_mall_berlin.ogg','markt':'27_supermarket.ogg','schule':'24_classroom.ogg','kinder':'38_playground.ogg','brunnen':'05_fountain_place.ogg','stadt':'30_urban_berlin.ogg','wald':'13_forest_nille.ogg','garten':'18_birds_reggeli.ogg','meer':'big-waves-hit-land-412308.ogg','wind':'winter-wind-01c-117513.ogg','kamin':'20_fire_grass.ogg','klinik':'hospital.wav','nacht':'night-crickets-back-porch-333221.ogg'}
SR=32000
for n,f in L.items():
    tief={'garten':4200,'nacht':4600,'markt':1700,'kinder':3400,'wind':1800}.get(n,5000)
    r=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1]+'/'+f,'-af',f'highpass=f=90,highpass=f=90,lowpass=f={tief}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(r,'f4').astype('f8');h=SR//10;m=len(x)//h;x=x[:m*h]
    e=np.sqrt((x.reshape(m,h)**2).mean(1)+1e-12);d=min(m-4,340 if n in('restaurant','cafe','meer') else 280)
    best=min(range(2,m-d-1,5) if m-d-1>2 else [0],key=lambda i:np.log(np.percentile(e[i:i+d],98)/np.median(e[i:i+d]))+.3*np.std(np.log(e[i:i+d])))
    y=x[best*h:(best+d)*h];e=np.convolve(np.pad(e[best:best+d],2,'edge'),np.ones(5)/5,'valid')
    # laute Stellen sanft zurücknehmen
    med=np.median(e);z=np.minimum(1,(med*1.35/e))**.75;z=np.maximum(z,.12);y=y*np.interp(np.arange(len(y))/h,np.arange(d)+.5,z)
    y=y/np.sqrt((y**2).mean())*10**(-24/20);k=.32;y=np.where(np.abs(y)>k*.6,np.sign(y)*(k*.6+k*.4*np.tanh((np.abs(y)-k*.6)/(k*.4))),y)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k','-map_metadata','-1','umgebung/'+n+'.mp3'],input=y.astype('f4').tobytes(),check=True)
    e2=np.sqrt((y[:len(y)//h*h].reshape(-1,h)**2).mean(1));print(n.ljust(11),d/10,'s ab',best/10,'max/med dB %.1f'%(20*np.log10(e2.max()/np.median(e2))),'min/med %.1f'%(20*np.log10(e2.min()/np.median(e2))),'Spitze %.2f'%abs(y).max())
