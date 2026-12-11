from pathlib import Path
import math, json, struct, base64, zipfile
P=Path(__file__).parent
groups={}
def group(n):
 global g
 g=groups.setdefault(n,[])
pal={'ink':'192638','hair':'23272c','glint':'46474a','eye':'211f22','skin':'e7ae84','rose':'b57561','navy':'304669','tee':'acb4bc','pants':'394251','white':'f3eee2','cream':'e8d8be','stone':'c8bba9','blue':'355ba2','cad':'3463a8','screen':'e0f4fa','light':'83c7df','gold':'f2b443','metal':'79909e','tire':'26323b','teal':'35928c','red':'c45a51','green':'84a365','wood':'ba9975'}
def box(x,y,z,w,h,d,c,rz=0,ry=0):
 g.append([x,y,z,w,h,d,c,rz,ry])
def line(x1,y1,x2,y2,z,c='cad',th=.024):
 dx=x2-x1;dy=y2-y1
 box((x1+x2)/2,(y1+y2)/2,z,math.hypot(dx,dy),th,.012,c,math.atan2(dy,dx))
group('Jack')
for side in (-1,1):
 x=.21*side
 box(x,.13,.09,.34,.23,.55,'white');box(x,.055,.1,.355,.07,.57,'stone')
 box(x,.51,0,.30,.65,.34,'pants')
box(0,1.04,0,.76,.65,.4,'navy');box(0,1.08,.21,.26,.54,.025,'tee')
for side in (-1,1):
 box(.165*side,1.25,.24,.11,.22,.025,'navy',-.32*side)
box(.47,.99,0,.22,.48,.31,'navy',.14);box(.49,.70,.02,.19,.19,.23,'skin')
box(-.54,1.17,0,.38,.23,.28,'navy',-.32);box(-.78,1.25,.02,.26,.18,.24,'skin',-.32)
box(0,1.44,0,.23,.2,.23,'skin')
box(0,1.82,0,.83,.72,.64,'skin');box(0,1.48,.04,.62,.08,.5,'skin')
for side in (-1,1):
 box(side*.44,1.78,0,.12,.20,.19,'skin')
 box(side*.20,1.81,.331,.07,.082,.02,'eye')
 for a in [-1,1]:
  box(side*.20,1.83+a*.112,.36,.36,.036,.045,'ink')
  box(side*.20+a*.164,1.83,.36,.035,.23,.045,'ink')
 box(side*.405,1.87,.16,.035,.045,.40,'ink')
box(0,1.85,.36,.08,.035,.05,'ink');box(.004,1.72,.344,.074,.065,.063,'skin');box(.035,1.596,.33,.17,.022,.022,'rose',.06)
box(0,2.17,-.035,.87,.22,.66,'hair');box(0,1.91,-.275,.82,.46,.15,'hair')
for i in range(5):
 x=-.32+i*.16
 box(x,2.26+.035*min(i,3),-.015,.19,.18,.5,'hair',-.09)
 box(x,2.13+i*.023,.283,.18,.11,.11,'glint' if i==3 else 'hair',.13)
for side in (-1,1):box(side*.393,2.01,-.02,.10,.23,.48,'hair')
group('MoldMage')
box(0,.09,0,1.15,.18,.67,'metal');box(0,.38,0,.19,.58,.2,'navy');box(0,1.10,0,2.34,1.48,.16,'navy');box(0,1.1,.09,2.15,1.27,.027,'screen')
for a,b in [((-.96,1.39),(-.39,1.64)),((-.39,1.64),(.25,1.41)),((.25,1.41),(-.31,1.12)),((-.31,1.12),(-.96,1.39)),((-.96,1.39),(-.96,.98)),((-.31,1.12),(-.31,.73)),((.25,1.41),(.25,1.03)),((-.96,.98),(-.31,.73)),((-.31,.73),(.25,1.03))]:line(*a,*b,.116)
for y in [1.46,1.32,1.08,.93,.72]:box(.69,y,.115,.43,.045,.015,'light')
box(.66,.58,.12,.54,.1,.02,'blue')
group('Wifundity AMR')
for x in [-.48,.48]:
 for z in [-.36,.36]:box(x,.17,z,.15,.30,.30,'tire')
box(0,.31,0,1.05,.27,.93,'white');box(0,.49,0,.91,.14,.81,'stone')
box(0,.86,-.12,.50,.67,.41,'white');box(0,.78,.11,1.03,.085,.81,'navy');box(0,.84,.12,1.05,.06,.84,'wood')
box(0,1.29,0,.79,.34,.59,'white');box(0,1.30,.304,.62,.20,.035,'ink')
for x in [-.17,.17]:box(x,1.31,.33,.09,.052,.02,'gold')
box(0,1.53,0,.29,.14,.29,'ink');box(0,1.615,0,.39,.065,.39,'gold')
group('AI PC')
box(0,.09,.1,1.73,.12,1.03,'metal');box(0,.16,.01,1.44,.017,.53,'navy')
for j in range(3):
 for i in range(11):box((i-5)*.118,.175,j*.117-.13,.089,.013,.08,'metal')
box(0,.72,-.39,1.68,1.09,.085,'ink');box(0,.73,-.339,1.52,.91,.02,'blue')
for j in range(4):box(-.2+j*.055,.95-j*.14,-.321,.83-j*.15,.043,.016,'light')
group('Drone System')
box(0,.49,0,.58,.23,.59,'white');box(0,.35,.30,.21,.19,.21,'navy');box(0,.35,.42,.10,.10,.04,'eye')
for sx in [-1,1]:
 for sz in [-1,1]:
  box(.42*sx,.51,.41*sz,.91,.10,.12,'metal',0,-sx*sz*.74)
  box(.74*sx,.62,.71*sz,.17,.22,.17,'ink');box(.74*sx,.76,.71*sz,.78,.036,.086,'ink',0,sx*sz*.3)
 box(sx*.24,.21,0,.065,.4,.06,'navy');box(sx*.24,.045,0,.12,.065,.60,'navy')
group('Angleasy')
for x in [-.50,-.11]:
 box(x,.26,.07,.29,.50,.18,'ink',-.09);box(x,.28,.174,.22,.32,.035,'metal',-.09);box(x,.27,.20,.09,.09,.028,'gold')
box(.42,.34,.03,.57,.66,.29,'pants');box(.42,.34,-.18,.57,.66,.09,'tire')
for y in [.15,.53]:box(.42,y,.19,.61,.10,.06,'gold')
group('Wi-Thrive')
box(-.23,.07,.12,1.47,.10,.82,'wood')
for i in range(4):
 for j in range(2):box(-.77+i*.36,.127,-.08+j*.38,.33,.017,.34,['green','teal','gold','screen'][(i+j)%4])
box(.24,.48,-.32,.94,.88,.16,'blue');box(.24,.50,-.229,.76,.57,.025,'green')
for i,c in enumerate(['red','gold','teal']):
 x=-.62+i*.34;box(x,.24,.14,.12,.16,.10,c);box(x,.36,.14,.08,.08,.08,c)
box(.81,.105,.26,.33,.17,.46,'cream');box(.81,.201,.26,.31,.018,.44,'red')
group('Pavilion')
box(0,-.24,0,13,.44,17,'stone');box(0,-.035,0,12.8,.05,16.8,'cream')
for z in [-6.2,-3.2,0,3.2,6.2]:
 box(0,-.002,z,12.75,.012,.024,'stone')
for x in [-5,-1.5,1.5,5]:box(x,-.002,0,.022,.012,16.6,'stone')
box(.12,.01,0,.085,.019,14,'gold')
for side in [-1,1]:
 for z in [-7.4,-2.2,3.3]:
  x=side*6.03
  box(x,2.15,z,.25,4.3,.30,'cream');box(x,4.37,z,.35,.15,.42,'navy')
 box(side*6.03,4.48,-.4,.30,.21,14.5,'navy')
box(0,3.96,-7.42,12.15,.72,.32,'blue')
for x in [-5.7,5.7]:
 for z in [-5.9,1.75]:
  box(x,.30,z,.63,.60,.66,'white');box(x,.90,z,.16,1,.15,'wood')
  for a,b,c,w in [(0,1.55,0,.75),(.23,1.83,-.03,.56),(-.18,1.71,.21,.45)]:box(x+a,b,z+c,w,w*.92,w,'green' if c else 'teal')
names=['MoldMage','Wifundity AMR','AI PC','Drone System','Angleasy','Wi-Thrive']
positions=[(-3.12,4.25),(3.12,4.25),(-3.12,0),(3.12,0),(-3.12,-4.25),(3.12,-4.25)]
# Block type on the front of physical nameplates; same type marks the back of the hall.
font=dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ- ',['010/101/111/101/101','110/101/110/101/110','011/100/100/100/011','110/101/101/101/110','111/100/110/100/111','111/100/110/100/100','011/100/101/101/011','101/101/111/101/101','111/010/010/010/111','001/001/001/101/010','101/101/110/101/101','100/100/100/100/111','10001/11011/10101/10101/10101','1001/1101/1011/1001/1001','010/101/101/101/010','110/101/110/100/100','010/101/101/110/011','110/101/110/101/101','011/100/010/001/110','111/010/010/010/010','101/101/101/101/111','101/101/101/101/010','10101/10101/10101/01010/01010','101/101/010/101/101','101/101/010/010/010','111/001/010/100/111','000/000/111/000/000','00/00/00/00/00']))
def label(x,y,z,string,scale):
 rows=[font[c].split('/') for c in string.upper()]
 ox=x-sum((len(a[0])+1)*scale for a in rows)/2
 for a in rows:
  for j,row in enumerate(a):
   for i,ch in enumerate(row):
    if ch=='1':box(ox+i*scale,y+(2-j)*scale,z,scale*.99,scale*.99,.003,'white')
  ox+=(len(a[0])+1)*scale
label(0,4,-7.242,'JACK CHEN',.083)
for (x,z),name in zip(positions,names):
 box(x,.37,z,2.57,.72,1.84,'cream');box(x,.74,z,2.68,.10,1.95,'white');box(x,.065,z,2.6,.05,1.88,'gold')
 box(x,.40,z+.931,2.36,.38,.052,'navy');label(x,.40,z+.963,name,.044)
translations={n:[x,.79,z] for n,(x,z) in zip(names,positions)}
translations.update(Jack=[-1.0,.0,5.9],Pavilion=[0,0,0])
faces=[((0,0,1),[(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]),((0,0,-1),[(1,-1,-1),(-1,-1,-1),(-1,1,-1),(1,1,-1)]),((0,1,0),[(-1,1,1),(1,1,1),(1,1,-1),(-1,1,-1)]),((0,-1,0),[(-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1)]),((1,0,0),[(1,-1,1),(1,-1,-1),(1,1,-1),(1,1,1)]),((-1,0,0),[(-1,-1,-1),(-1,-1,1),(-1,1,1),(-1,1,-1)])]
def glb(items,whole):
 data=bytearray(); views=[]; acc=[];meshes=[];nodes=[]
 def attr(values,fmt,kind,target,component):
  n=len(fmt); raw=b''.join(struct.pack('<'+fmt,*val) for val in values)
  while len(data)%4:data.append(0)
  views.append(dict(buffer=0,byteOffset=len(data),byteLength=len(raw),target=target)); data.extend(raw)
  a=dict(bufferView=len(views)-1,componentType=component,count=len(values),type=kind)
  if fmt=='fff':a.update(min=[min(v[k] for v in values) for k in range(n)],max=[max(v[k] for v in values) for k in range(n)])
  if fmt=='BBBB':a['normalized']=True
  acc.append(a);return len(acc)-1
 for name in items:
  vs=[];ns=[];cs=[];inds=[]
  for x,y,z,w,h,d,c,rz,ry in groups[name]:
   def rot(q):
    a,b,k=q;u=a*math.cos(rz)-b*math.sin(rz);v=a*math.sin(rz)+b*math.cos(rz)
    return (u*math.cos(ry)+k*math.sin(ry),v,-u*math.sin(ry)+k*math.cos(ry))
   rgb=[int(pal[c][j:j+2],16)/255 for j in (0,2,4)]
   color=tuple(round(255*((f/12.92) if f<=.04045 else ((f+.055)/1.055)**2.4)) for f in rgb)+(255,)
   for normal,corners in (faces[:1] if d==.003 else faces):
    start=len(vs)
    for a,b,k in corners:
     u,v,t=rot((a*w*.5,b*h*.5,k*d*.5));vs.append((u+x,v+y,t+z));ns.append(rot(normal));cs.append(color)
    inds.extend((start+i,) for i in (0,1,2,0,2,3))
  pos=attr(vs,'fff','VEC3',34962,5126);norm=attr(ns,'fff','VEC3',34962,5126);col=attr(cs,'BBBB','VEC4',34962,5121);idx=attr(inds,'H','SCALAR',34963,5123)
  meshes.append(dict(name=name,primitives=[dict(attributes=dict(POSITION=pos,NORMAL=norm,COLOR_0=col),indices=idx,material=0)]))
  nodes.append(dict(name=name,mesh=len(meshes)-1,translation=translations[name] if whole else [0,0,0]))
 while len(data)%4:data.append(0)
 doc=dict(asset=dict(version='2.0',generator='Jack exhibition blockout'),scene=0,scenes=[dict(nodes=list(range(len(nodes))))],nodes=nodes,meshes=meshes,materials=[dict(name='Matte',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.91))],buffers=[dict(byteLength=len(data))],bufferViews=views,accessors=acc)
 j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
 return struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(data),len(j),0x4e4f534a)+j+struct.pack('<II',len(data),0x004e4942)+data
D=Path.cwd(); assets={'scene.glb':glb(list(groups),True)}
for n in groups:assets[n.replace(' ','-')+'.glb']=glb([n],False)
html="""<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jack Chen｜展館模型檢視</title><style>*{box-sizing:border-box}body{margin:0;font:16px system-ui;color:#192638;background:#eef1f2}header,footer{padding:12px 4vw;background:#fffcf7;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:19px;margin:0}button,select{border:1px solid #acb4bc;border-radius:8px;background:white;color:#192638;padding:8px;font:inherit}canvas{display:block;width:100%;height:74vh;touch-action:none;cursor:grab}footer{justify-content:flex-start}small{color:#405567}label{display:inline-flex;gap:8px;align-items:center}</style><header><h1>Jack Chen · 產品展館</h1><label>查看模型 <select id="sel"><option>展館總覽</option></select></label></header><canvas aria-label="可拖曳旋轉的立體模型"></canvas><footer><button id="left">向左轉</button><button id="right">向右轉</button><button id="up">俯視</button><button id="zoom">放大</button><button id="reset">重設視角</button><small>拖曳旋轉 · 滾輪縮放｜第一版造型與空間初模</small></footer><script>
const groups=GROUPDATA,offsets=OFFSETS,colors=COLORS,faces=FACES,models={};
for(const [name,boxes] of Object.entries(groups)){models[name]=[];
 for(const [x,y,z,w,h,d,c,rz,ry] of boxes){function rot([a,b,k]){let u=a*Math.cos(rz)-b*Math.sin(rz);return [u*Math.cos(ry)+k*Math.sin(ry),a*Math.sin(rz)+b*Math.cos(rz),-u*Math.sin(ry)+k*Math.cos(ry)]}
 for(const [normal,verts] of (d===.003?faces.slice(0,1):faces)){let n=rot(normal),light=.73+.26*Math.max(0,n[1])+.16*Math.max(0,n[2])+.06*Math.max(0,-n[0]);let color=colors[c].match(/../g).map(k=>Math.min(255,Math.round(parseInt(k,16)*light)));models[name].push({n,col:'rgb('+color.join(',')+')',v:verts.map(([a,b,k])=>{let [u,v,t]=rot([a*w/2,b*h/2,k*d/2]);return [u+x,v+y,t+z]})});}}}
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');let az,el,dist,cy,drag=null,queued=false;
for(const n of Object.keys(groups)){let op=new Option(n==='Pavilion'?'展館建築':n,n);sel.add(op)}
function resetView(){let all=sel.selectedIndex===0,wide=all||sel.value==='Pavilion'; az=wide?.19:.35;el=wide?.51:.20;dist=wide?22:(sel.value==='Jack'?4.1:4.8);cy=wide?.90:(sel.value==='Jack'?1.18:.67);draw()}
function draw(){if(queued)return;queued=true;requestAnimationFrame(render)}
function render(){queued=false;let W=canvas.clientWidth,H=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 let grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#cad9e6');grad.addColorStop(1,'#f2eee5');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 let ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el),axis=[sa*ce,se,ca*ce],all=sel.selectedIndex===0,scale=Math.min(H*1.06,W*(all||sel.value==='Pavilion'?.89:1.12)),out=[];
 for(const name of (all?Object.keys(models):[sel.value])){let [ox,oy,oz]=all?offsets[name]:[0,0,0];
 for(const f of models[name]){let first=f.v[0],n=f.n;if(n[0]*(axis[0]*dist-first[0]-ox)+n[1]*(axis[1]*dist+cy-first[1]-oy)+n[2]*(axis[2]*dist-first[2]-oz)<=0)continue;
 let arr=[],depth=0;for(const [a,b,c] of f.v){let x=a+ox,y=b+oy-cy,z=c+oz;let n=sa*x+ca*z,d=dist-(ce*n+se*y);if(d<=.1){arr=[];break}arr.push([W/2+scale*(ca*x-sa*z)/d,H*.51-scale*(ce*y-se*n)/d]);depth+=d}if(arr.length)out.push([depth,f.col,arr]);}}
 out.sort((a,b)=>b[0]-a[0]);for(const [,col,pts] of out){ctx.fillStyle=col;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}}
function pitch(v){el=Math.min(1.43,Math.max(.02,v))}function changeZoom(n){dist=Math.max(sel.selectedIndex===0||sel.value==='Pavilion'?16:2.7,Math.min(40,dist*n));draw()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};canvas.onpointermove=e=>{if(!drag)return;az-=(e.clientX-drag[0])*.008;pitch(el+(e.clientY-drag[1])*.006);drag=[e.clientX,e.clientY];draw()};canvas.onpointerup=canvas.onpointercancel=()=>drag=null;canvas.addEventListener('wheel',e=>{e.preventDefault();changeZoom(e.deltaY>0?1.08:.92)},{passive:false});
sel.onchange=resetView;left.onclick=()=>{az-=.38;draw()};right.onclick=()=>{az+=.38;draw()};up.onclick=()=>{el=1.1;draw()};zoom.onclick=()=>changeZoom(.85);reset.onclick=resetView;window.onresize=draw;resetView();</script></html>"""
for key,value in [('GROUPDATA',groups),('OFFSETS',translations),('COLORS',pal),('FACES',faces)]:html=html.replace(key,json.dumps(value,separators=(',',':')))
(D/'Jack_Exhibit_Preview.html').write_text(html)
with zipfile.ZipFile(D/'Jack_Exhibit_3D_v01.zip','w',zipfile.ZIP_DEFLATED) as z:
 for name,data in assets.items():
  magic,version,total,jslen,kind=struct.unpack_from('<4sIIII',data)
  assert magic==b'glTF' and version==2 and total==len(data)
  doc=json.loads(data[20:20+jslen]);assert len(doc['nodes'])==(8 if name=='scene.glb' else 1)
  binary=data[28+jslen:]
  for mesh in doc['meshes']:
   prim=mesh['primitives'][0];idx=doc['accessors'][prim['indices']];bv=doc['bufferViews'][idx['bufferView']];indices=struct.unpack_from('<'+'H'*idx['count'],binary,bv['byteOffset']);assert max(indices)<doc['accessors'][prim['attributes']['POSITION']]['count']
  z.writestr('models/'+name,data)
 z.writestr('Jack_Exhibit_Preview.html',html)
 z.write(__file__,'source/build.py')
 z.writestr('README.txt','Jack Chen 產品展館｜體素概念初模 v0.1\n開啟同層 HTML 可離線旋轉、縮放、選取模型。預覽使用與 GLB 同源幾何。\nmodels/scene.glb 是完整展館；其餘八個是單獨資產。使用 Y 向上、+Z 朝正面。各物件有獨立名稱，完整物件底部中心附近為原點。Pavilion 包含六座有牌名的展台。模型採頂點色與平面法線，無外部貼圖。\n比例供設計檢視；Jack 為靜態，尚未綁骨架。產品是示意外形，未重建原產品細節。未含行走、對話或網站整合。\n可交由 Codex 使用 scene.glb 接第一段導覽，或以單件 GLB 替換。source/build.py 可用 Python 3 在工作資料夾重建全部資產。')
print([(n,len(v)) for n,v in assets.items()])
