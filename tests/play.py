import sys,time;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';SHOTS=ROOT+'build/shots/';GAME='file://'+ROOT+'build/test.html';os.makedirs(SHOTS,exist_ok=True)
[os.makedirs(SHOTS+d,exist_ok=True) for d in('sledge','board','cafe','groomer','bike')]
from snap import launch
from playwright.sync_api import sync_playwright
# step the game clock by hand (software rendering is slow), draw only frames we look at
STEP="""(n)=>{const G_=G;const R=G.R,real=R.render;return (async()=>{for(let i=0;i<n;i++){R.render=(c,dt,t,f)=>{if(!G.scene||c!==G.scene.cam)return real.call(R,c,dt,t,f);R.q.length=0;const F=v3.norm(v3.sub(c.at,c.eye));R.VP=M.mul(M.persp(c.fov,R.cv.width/R.cv.height,.15,600),M.look(c.eye,c.at));R.parts=R.parts.filter(p=>{p.t+=dt;return p.t<p.life})};G.step(1/60,0);await 0;await 0;await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}R.render=real;const s=G.scene;return s&&s.h?[s.mode,+(s.h.s==null?s.h.x:s.h.s).toFixed(0),s.lights,!!(s.ch&&s.ch.open),G.time|0]:[s&&s.kind,0,0,false,G.time|0]})()}"""
def setup(pg,errs):
    pg.on('console',lambda m:None if 'GL Driver' in m.text or 'GPU stall' in m.text else (errs.append(m.text),print('LOG',m.text)));pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e)))
    pg.add_init_script("window.__fast=1;window.__keepBuffer=1;window.requestAnimationFrame=()=>0;")
def draw(pg): pg.evaluate("G.scene.draw(0);G.R.render(G.scene.cam,0,G.time,G.scene.focus)")
def shot(pg,n): draw(pg);pg.screenshot(path=f'{SHOTS}{n}.png')
