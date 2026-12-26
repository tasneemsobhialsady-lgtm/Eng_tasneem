import json,subprocess,sys
cfg,outdir,out=sys.argv[1:4]
sc=json.load(open(cfg))['scenes']; TR=0.3
trans=['smoothleft','smoothleft','smoothleft','circleopen','smoothleft']
args=['ffmpeg','-y','-loglevel','error']
for i in range(len(sc)): args+=['-i',f'{outdir}/scene{i+1}.mp4']
f=[];prev='[0:v]';t=0
for i in range(1,len(sc)):
    t+=sc[i-1]['dur']-TR
    lab=f'[v{i}]'
    f.append(f'{prev}[{i}:v]xfade=transition={trans[i-1]}:duration={TR}:offset={t:.3f}{lab}'); prev=lab
args+=['-filter_complex',';'.join(f),'-map',prev,'-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',out]
subprocess.run(args,check=True)
