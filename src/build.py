import base64,re,sys
import os
# python3 src/build.py                 -> index.html (the game, voice clips included) and build/test.html (no voice, for the tests)
# python3 src/build.py --with mylevel  -> the same, plus one level that is not in READY yet
S=os.path.dirname(os.path.abspath(__file__))+'/';ROOT=os.path.dirname(S[:-1])+'/'
READY=open(S+'READY').read().split();ARG=sys.argv[1:]
if '--with' in ARG: READY+=[x for x in ARG[ARG.index('--with')+1].split(',') if x not in READY]
r=lambda f:open(S+f,encoding='utf-8').read();b=lambda f:base64.b64encode(open(S+f,'rb').read()).decode()
font=f"@font-face{{font-family:ZipRead;font-weight:700;src:url(data:font/woff;base64,{b('font-Bold.woff')}) format('woff')}}@font-face{{font-family:ZipRead;font-weight:400;src:url(data:font/woff;base64,{b('font-Regular.woff')}) format('woff')}}"
js=['engine','audio','lines','voice','chars','models','course','store','levels','game','kit','village','bus','plug',*READY,*[x for x in('things2','scenes','scenes2','books') if __import__('os').path.exists(S+x+'.js')],'curriculum','finale','hills','ui']
code='\n'.join(r(f+'.js') for f in js);assert '</script' not in code
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Zip Hill</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<!-- Zip Hill. One file, no internet needed. Font: Comic Relief (SIL Open Font License 1.1), subset. -->
<style>{font}
{r('style.css')}</style></head><body>
<canvas id="c" aria-label="Zip Hill ski race"></canvas><div id="hud" hidden></div><div id="pad" hidden><button id="pL" aria-label="Left"></button><button id="pG" aria-label="Go"></button><button id="pR" aria-label="Right"></button></div>
<div id="cap" hidden role="status"></div><div id="bell" hidden></div><div id="over" hidden></div><div id="paus" hidden></div><div id="wipe"></div><div id="load">zip hill</div>
<script id="zv" type="application/json">{{}}</script>
<script>
{code}
</script></body></html>'''
os.makedirs(ROOT+'build',exist_ok=True);open(ROOT+'build/test.html','w',encoding='utf-8').write(html)
pack=open(S+'voice-pack.json',encoding='utf-8').read();assert '<' not in pack
tag='<script id="zv" type="application/json">{}</script>';assert tag in html
open(ROOT+'index.html','w',encoding='utf-8').write(html.replace(tag,tag.replace('{}',pack),1));print('index.html built')
