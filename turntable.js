(()=>{var Io="181";var bf=0,Gl=1,_f=2;var Wl=1,yf=2,Gn=3,Jt=0,Ht=1,ut=2,Wn=0,ii=1,pa=2,Xl=3,ql=4,vf=5,vi=100,Mf=101,Sf=102,Tf=103,wf=104,Af=200,Ef=201,Cf=202,Rf=203,lo=204,uo=205,Pf=206,If=207,Lf=208,Df=209,Ff=210,Nf=211,Uf=212,Of=213,Bf=214,Lo=0,Do=1,Fo=2,ki=3,No=4,Uo=5,Oo=6,Bo=7,ko=0,kf=1,zf=2,hi=0,Hf=1,Vf=2,Gf=3,Wf=4,Xf=5,qf=6,Yf=7,Cl="attached",jf="detached",Yl=300,ts=301,ns=302,zo=303,Ho=304,ma=306,xn=1e3,mn=1001,Fs=1002,Bt=1003,Vo=1004;var is=1005;var Rt=1006,Qs=1007;var rn=1008;var Ln=1009,jl=1010,Zl=1011,$s=1012,Go=1013,Ti=1014,Sn=1015,ss=1016,Wo=1017,Xo=1018,er=1020,Kl=35902,Jl=35899,Ql=1021,$l=1022,fn=1023,Ns=1026,tr=1027,qo=1028,Yo=1029,jo=1030,Zo=1031;var Ko=1033,ga=33776,xa=33777,ba=33778,_a=33779,Jo=35840,Qo=35841,$o=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,ac=37810,oc=37811,cc=37812,lc=37813,uc=37814,hc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,bc=36492,_c=36494,yc=36495,vc=36283,Mc=36284,Sc=36285,Tc=36286;var zi=2300,Hi=2301,co=2302,Rl=2400,Pl=2401,Il=2402,Zf=2500;var eu=0,ya=1,nr=2,Kf=3200,Jf=3201;var wc=0,Qf=1,fi="",ct="srgb",kt="srgb-linear",Nr="linear",ft="srgb";var Oi=7680;var Ll=519,$f=512,ed=513,td=514,tu=515,nd=516,id=517,sd=518,rd=519,ho=35044;var nu="300 es",In=2e3,Ur=2001;function iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=Us("canvas");return i.style.display="block",i}var Rh={},Os=null;function Or(...i){let e="THREE."+i.shift();Os?Os("log",e,...i):console.log(e,...i)}function Ue(...i){let e="THREE."+i.shift();Os?Os("warn",e,...i):console.warn(e,...i)}function Je(...i){let e="THREE."+i.shift();Os?Os("error",e,...i):console.error(e,...i)}function Bs(...i){let e=i.join(" ");e in Rh||(Rh[e]=!0,Ue(...i))}function od(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,Ir=Math.PI/180,Vi=180/Math.PI;function gn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function su(i,e){return(i%e+e)%e}function ap(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function op(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function cp(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function lp(i,e=1){return e-Math.abs(su(i,e*2)-e)}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dp(i,e){return i+Math.random()*(e-i)}function pp(i){return i*(.5-Math.random())}function mp(i){i!==void 0&&(Ph=i);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gp(i){return i*Ir}function xp(i){return i*Vi}function bp(i){return(i&i-1)===0&&i!==0}function _p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*u,o*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt={DEG2RAD:Ir,RAD2DEG:Vi,generateUUID:gn,clamp:Qe,euclideanModulo:su,mapLinear:ap,inverseLerp:op,lerp:Lr,damp:cp,pingpong:lp,smoothstep:up,smootherstep:hp,randInt:fp,randFloat:dp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:xp,isPowerOfTwo:bp,ceilPowerOfTwo:_p,floorPowerOfTwo:yp,setQuaternionFromProperEuler:vp,normalize:ht,denormalize:Pn},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==p){let g=c*d+l*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,c=c*m+d*o,l=l*m+f*o,u=u*m+p*o,h=h*m+x*o}else{c=c*m+d*o,l=l*m+f*o,u=u*m+p*o,h=h*m+x*o;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new P,Ih=new bn,qe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],y=s[7],w=s[2],v=s[5],C=s[8];return r[0]=a*x+o*_+c*w,r[3]=a*g+o*b+c*v,r[6]=a*m+o*y+c*C,r[1]=l*x+u*_+h*w,r[4]=l*g+u*b+h*v,r[7]=l*m+u*y+h*C,r[2]=d*x+f*_+p*w,r[5]=d*g+f*b+p*v,r[8]=d*m+f*y+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new qe,Lh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let i={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kt]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),i}var rt=Mp();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Us("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sp=0,ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Tp=0,el=new P,Lt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mn,s=mn,r=Rt,a=rn,o=fn,c=Ln,l=i.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=gn(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case Fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case Fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Yl;Lt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,w=(m+1)/2,v=(u+d)/4,C=(h+x)/4,L=(p+g)/4;return b>y&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=C/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=v/s,r=L/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=L/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var At=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Da.subVectors(this.max,_r),gs.subVectors(e.a,_r),xs.subVectors(e.b,_r),bs.subVectors(e.c,_r),mi.subVectors(xs,gs),gi.subVectors(bs,xs),Di.subVectors(gs,bs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Di.z,Di.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Di.z,0,-Di.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Di.y,Di.x,0];return!tl(t,gs,xs,bs,Da)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,gs,xs,bs,Da))?!1:(Fa.crossVectors(mi,gi),t=[Fa.x,Fa.y,Fa.z],tl(t,gs,xs,bs,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,La=new At,gs=new P,xs=new P,bs=new P,mi=new P,gi=new P,Di=new P,_r=new P,Da=new P,Fa=new P,Fi=new P;function tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=e.dot(Fi),l=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var wp=new At,yr=new P,nl=new P,tn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(nl)),this.expandByPoint(yr.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new P,il=new P,Na=new P,xi=new P,sl=new P,Ua=new P,rl=new P,Gi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){il.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(il);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=xi.dot(this.direction),c=-xi.dot(Na),l=xi.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*c-o,d=a*o-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(il).addScaledVector(Na,d),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){sl.subVectors(t,e),Ua.subVectors(n,e),rl.crossVectors(sl,Ua);let a=this.direction.dot(rl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,e);let c=o*this.direction.dot(Ua.crossVectors(xi,Ua));if(c<0)return null;let l=o*this.direction.dot(sl.cross(xi));if(l<0||c+l>a)return null;let u=-o*xi.dot(rl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,x,g)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,x=l*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,x=l*h;t[0]=d-x*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Ep)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),bi.crossVectors(n,cn),bi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),bi.crossVectors(n,cn)),bi.normalize(),Oa.crossVectors(cn,bi),s[0]=bi.x,s[4]=Oa.x,s[8]=cn.x,s[1]=bi.y,s[5]=Oa.y,s[9]=cn.y,s[2]=bi.z,s[6]=Oa.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],b=n[7],y=n[11],w=n[15],v=s[0],C=s[4],L=s[8],T=s[12],M=s[1],I=s[5],N=s[9],H=s[13],W=s[2],q=s[6],G=s[10],ce=s[14],J=s[3],F=s[7],z=s[11],ne=s[15];return r[0]=a*v+o*M+c*W+l*J,r[4]=a*C+o*I+c*q+l*F,r[8]=a*L+o*N+c*G+l*z,r[12]=a*T+o*H+c*ce+l*ne,r[1]=u*v+h*M+d*W+f*J,r[5]=u*C+h*I+d*q+f*F,r[9]=u*L+h*N+d*G+f*z,r[13]=u*T+h*H+d*ce+f*ne,r[2]=p*v+x*M+g*W+m*J,r[6]=p*C+x*I+g*q+m*F,r[10]=p*L+x*N+g*G+m*z,r[14]=p*T+x*H+g*ce+m*ne,r[3]=_*v+b*M+y*W+w*J,r[7]=_*C+b*I+y*q+w*F,r[11]=_*L+b*N+y*G+w*z,r[15]=_*T+b*H+y*ce+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*c*h-s*l*h-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*u-r*c*u)+g*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+m*(-s*o*u-t*c*h+t*o*d+s*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=h*g*l-x*d*l+x*c*f-o*g*f-h*c*m+o*d*m,b=p*d*l-u*g*l-p*c*f+a*g*f+u*c*m-a*d*m,y=u*x*l-p*h*l+p*o*f-a*x*f-u*o*m+a*h*m,w=p*h*c-u*x*c-p*o*d+a*x*d+u*o*g-a*h*g,v=t*_+n*b+s*y+r*w;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/v;return e[0]=_*C,e[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*m-n*d*m)*C,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*m+n*c*m)*C,e[3]=(h*c*r-o*d*r-h*s*l+n*d*l+o*s*f-n*c*f)*C,e[4]=b*C,e[5]=(u*g*r-p*d*r+p*s*f-t*g*f-u*s*m+t*d*m)*C,e[6]=(p*c*r-a*g*r-p*s*l+t*g*l+a*s*m-t*c*m)*C,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*f+t*c*f)*C,e[8]=y*C,e[9]=(p*h*r-u*x*r-p*n*f+t*x*f+u*n*m-t*h*m)*C,e[10]=(a*x*r-p*o*r+p*n*l-t*x*l-a*n*m+t*o*m)*C,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*f-t*o*f)*C,e[12]=w*C,e[13]=(u*x*s-p*h*s+p*n*d-t*x*d-u*n*g+t*h*g)*C,e[14]=(p*o*s-a*x*s-p*n*c+t*x*c+a*n*g-t*o*g)*C,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,p=r*h,x=a*u,g=a*h,m=o*h,_=c*l,b=c*u,y=c*h,w=n.x,v=n.y,C=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+y)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(d+m))*v,s[6]=(g+_)*v,s[7]=0,s[8]=(p+b)*C,s[9]=(g-_)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let l=1/r,u=1/a,h=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=In,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===In)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===In)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new P,Cn=new Fe,Ap=new P(0,0,0),Ep=new P(1,1,1),bi=new P,Oa=new P,cn=new P,Fh=new Fe,Nh=new bn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cp=0,Uh=new P,ys=new bn,Jn=new Fe,Ba=new P,vr=new P,Rp=new P,Pp=new bn,Oh=new P(1,0,0),Bh=new P(0,1,0),kh=new P(0,0,1),zh={type:"added"},Ip={type:"removed"},vs={type:"childadded",child:null},al={type:"childremoved",child:null},bt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new _n,n=new bn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new qe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(vr,Ba,this.up):Jn.lookAt(Ba,vr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(Jn),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),vs.child=e,this.dispatchEvent(vs),vs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new P,Qn=new P,ol=new P,$n=new P,Ms=new P,Ss=new P,Hh=new P,cl=new P,ll=new P,ul=new P,hl=new at,fl=new at,dl=new at,ti=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Qn.subVectors(n,t),ol.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Qn),c=Rn.dot(ol),l=Qn.dot(Qn),u=Qn.dot(ol),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(a,$n.y),c.addScaledVector(o,$n.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return hl.setScalar(0),fl.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(fl,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Qn.subVectors(e,t),Rn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),Ss.subVectors(r,n),cl.subVectors(e,n);let c=Ms.dot(cl),l=Ss.dot(cl);if(c<=0&&l<=0)return t.copy(n);ll.subVectors(e,s);let u=Ms.dot(ll),h=Ss.dot(ll);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ms,a);ul.subVectors(e,r);let f=Ms.dot(ul),p=Ss.dot(ul);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Ss,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Hh.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Hh,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ka={h:0,s:0,l:0};function pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=su(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pl(a,r,e+1/3),this.g=pl(a,r,e),this.b=pl(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return rt.workingToColorSpace(Xt.copy(this),e),Math.round(Qe(Xt.r*255,0,255))*65536+Math.round(Qe(Xt.g*255,0,255))*256+Math.round(Qe(Xt.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=ct){rt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(ka);let n=Lr(_i.h,ka.h,t),s=Lr(_i.s,ka.s,t),r=Lr(_i.l,ka.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Le;Le.NAMES=cd;var Lp=0,qt=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=ii,this.side=Jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=uo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(n.blending=this.blending),this.side!==Jt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new P,za=new re,Dp=0,$e=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ho,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ho&&(e.usage=this.usage),e}};var zr=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fp=0,pn=new Fe,ml=new bt,Ts=new P,ln=new At,Mr=new At,Ot=new P,et=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?Hr:zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(ln.min,Mr.min),ln.expandByPoint(Ot),Ot.addVectors(ln.max,Mr.max),ln.expandByPoint(Ot)):(ln.expandByPoint(Mr.min),ln.expandByPoint(Mr.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ot.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(e,l),Ot.add(Ts)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new P,c[L]=new P;let l=new P,u=new P,h=new P,d=new re,f=new re,p=new re,x=new P,g=new P;function m(L,T,M){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(d),p.sub(d);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(I),o[L].add(x),o[T].add(x),o[M].add(x),c[L].add(g),c[T].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,T=_.length;L<T;++L){let M=_[L],I=M.start,N=M.count;for(let H=I,W=I+N;H<W;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new P,y=new P,w=new P,v=new P;function C(L){w.fromBufferAttribute(s,L),v.copy(w);let T=o[L];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(v,T);let I=y.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,I)}for(let L=0,T=_.length;L<T;++L){let M=_[L],I=M.start,N=M.count;for(let H=I,W=I+N;H<W;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let m=0;m<u;m++)d[p++]=l[f++]}return new $e(d,u,h)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vh=new Fe,Ni=new Gi,Ha=new tn,Gh=new P,Va=new P,Ga=new P,Wa=new P,gl=new P,Xa=new P,Wh=new P,qa=new P,Re=class extends bt{constructor(e=new et,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(gl.fromBufferAttribute(h,e),a?Xa.addScaledVector(gl,u):Xa.addScaledVector(gl.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Ha.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ha,Gh)===null||Ni.origin.distanceToSquared(Gh)>(e.far-e.near)**2))&&(Vh.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=b;y<w;y+=3){let v=o.getX(y),C=o.getX(y+1),L=o.getX(y+2);s=Ya(this,m,e,n,l,u,h,v,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=Ya(this,a,e,n,l,u,h,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=b;y<w;y+=3){let v=y,C=y+1,L=y+2;s=Ya(this,m,e,n,l,u,h,v,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,y=g+2;s=Ya(this,a,e,n,l,u,h,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Np(i,e,t,n,s,r,a,o){let c;if(e.side===Ht?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Jt,o),c===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qa);return l<t.near||l>t.far?null:{distance:l,point:qa.clone(),object:i}}function Ya(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Va),i.getVertexPosition(c,Ga),i.getVertexPosition(l,Wa);let u=Np(i,e,t,n,Va,Ga,Wa,Wh);if(u){let h=new P;ti.getBarycoord(Wh,Va,Ga,Wa,h),s&&(u.uv=ti.getInterpolatedAttribute(s,o,c,l,h,new re)),r&&(u.uv1=ti.getInterpolatedAttribute(r,o,c,l,h,new re)),a&&(u.normal=ti.getInterpolatedAttribute(a,o,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};ti.getNormal(Va,Ga,Wa,d.normal),u.face=d,u.barycoord=h}return u}var Qt=class i extends et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function p(x,g,m,_,b,y,w,v,C,L,T){let M=y/C,I=w/L,N=y/2,H=w/2,W=v/2,q=C+1,G=L+1,ce=0,J=0,F=new P;for(let z=0;z<G;z++){let ne=z*I-H;for(let Z=0;Z<q;Z++){let ie=Z*M-N;F[x]=ie*_,F[g]=ne*b,F[m]=W,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=v>0?1:-1,u.push(F.x,F.y,F.z),h.push(Z/C),h.push(1-z/L),ce+=1}}for(let z=0;z<L;z++)for(let ne=0;ne<C;ne++){let Z=d+ne+q*z,ie=d+ne+q*(z+1),fe=d+(ne+1)+q*(z+1),ae=d+(ne+1)+q*z;c.push(Z,ie,ae),c.push(ie,fe,ae),J+=6}o.addGroup(f,J,T),f+=J,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var ld={clone:rs,merge:Yt},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new P,Xh=new re,qh=new re,Ct=class extends Vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,qh),t.subVectors(qh,Xh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,As=1,go=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(ws,As,e,t);s.layers=this.layers,this.add(s);let r=new Ct(ws,As,e,t);r.layers=this.layers,this.add(r);let a=new Ct(ws,As,e,t);a.layers=this.layers,this.add(a);let o=new Ct(ws,As,e,t);o.layers=this.layers,this.add(o);let c=new Ct(ws,As,e,t);c.layers=this.layers,this.add(c);let l=new Ct(ws,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gr=class extends Lt{constructor(e=[],t=ts,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xo=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qt(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Wn});r.uniforms.tEquirect.value=t;let a=new Re(s,r),o=t.minFilter;return t.minFilter===rn&&(t.minFilter=Rt),new go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},mt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Wi=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ho,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new P,Mi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $e(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hs=class extends qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es,Sr=new P,Cs=new P,Rs=new P,Ps=new re,Tr=new re,ud=new Fe,ja=new P,wr=new P,Za=new P,Yh=new re,xl=new re,jh=new re,Wr=class extends bt{constructor(e=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xi(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Mi(n,3,0,!1)),Es.setAttribute("uv",new Mi(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),ud.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ka(ja.set(-.5,-.5,0),Rs,a,Cs,s,r),Ka(wr.set(.5,-.5,0),Rs,a,Cs,s,r),Ka(Za.set(.5,.5,0),Rs,a,Cs,s,r),Yh.set(0,0),xl.set(1,0),jh.set(1,1);let o=e.ray.intersectTriangle(ja,wr,Za,!1,Sr);if(o===null&&(Ka(wr.set(-.5,.5,0),Rs,a,Cs,s,r),xl.set(0,1),o=e.ray.intersectTriangle(ja,Za,wr,!1,Sr),o===null))return;let c=e.ray.origin.distanceTo(Sr);c<e.near||c>e.far||t.push({distance:c,point:Sr.clone(),uv:ti.getInterpolation(Sr,ja,wr,Za,Yh,xl,jh,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ka(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Tr.x=r*Ps.x-s*Ps.y,Tr.y=s*Ps.x+r*Ps.y):Tr.copy(Ps),i.copy(e),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(ud)}var Zh=new P,Kh=new at,Jh=new at,zp=new P,Qh=new Fe,Ja=new P,bl=new tn,$h=new Fe,_l=new Gi,Xr=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cl,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new At),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(s),e.ray.intersectsSphere(bl)!==!1&&($h.copy(s).invert(),_l.copy(e.ray).applyMatrix4($h),!(this.boundingBox!==null&&_l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_l)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Kh.fromBufferAttribute(s.attributes.skinIndex,e),Jh.fromBufferAttribute(s.attributes.skinWeight,e),Zh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Jh.getComponent(r);if(a!==0){let o=Kh.getComponent(r);Qh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(zp.copy(Zh).applyMatrix4(Qh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vs=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends Lt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Bt,u=Bt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ef=new Fe,Hp=new Fe,qr=class i{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Hp;ef.multiplyMatrices(o,t[r]),ef.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ri(t,e,e,fn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new Vs),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Si=class extends $e{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new Fe,tf=new Fe,Qa=[],nf=new At,Vp=new Fe,Ar=new Re,Er=new tn,qi=class extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new At),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),nf.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Er.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),tf.multiplyMatrices(n,Is),Ar.matrixWorld=tf,Ar.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){let c=Qa[a];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,qo,Sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yl=new P,Gp=new P,Wp=new qe,Nn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yl.subVectors(n,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wp.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new tn,Xp=new re(.5,.5),$a=new P,Gs=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,m-p,w-_).normalize(),s[1].setComponents(l+a,f+u,m+p,w+_).normalize(),s[2].setComponents(l+o,f+h,m+x,w+b).normalize(),s[3].setComponents(l-o,f-h,m-x,w-b).normalize(),n)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,f-d,m-g,w-y).normalize();else if(s[4].setComponents(l-c,f-d,m-g,w-y).normalize(),t===In)s[5].setComponents(l+c,f+d,m+g,w+y).normalize();else if(t===Ur)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Xp.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ws=class extends qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bo=new P,_o=new P,sf=new Fe,Cr=new Gi,eo=new tn,vl=new P,rf=new P,Yi=class extends bt{constructor(e=new et,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bo.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bo.distanceTo(_o);e.setAttribute("lineDistance",new je(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;sf.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=u.getX(x),_=u.getX(x+1),b=to(this,e,Cr,c,m,_,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=to(this,e,Cr,c,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=to(this,e,Cr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=to(this,e,Cr,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function to(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(bo.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),t.distanceSqToSegment(bo,_o,vl,rf)>n)return;vl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vl);if(!(l<e.near||l>e.far))return{distance:l,point:rf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var af=new P,of=new P,Yr=class extends Yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)af.fromBufferAttribute(t,s),of.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+af.distanceTo(of);e.setAttribute("lineDistance",new je(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends Yi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xs=class extends qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cf=new Fe,Dl=new Gi,no=new tn,io=new P,Zr=class extends bt{constructor(e=new et,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;cf.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(cf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=l.getX(p);io.fromBufferAttribute(h,g),lf(io,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)io.fromBufferAttribute(h,p),lf(io,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(i,e,t,n,s,r,a){let o=Dl.distanceSqToPoint(i);if(o<t){let c=new P;Dl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var zt=class extends Lt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kr=class extends Lt{constructor(e,t,n=Ti,s,r,a,o=Bt,c=Bt,l,u=Ns,h=1){if(u!==Ns&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jr=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qr=class i extends et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,u=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function _(){let y=new P,w=new P,v=0,C=(t-e)/n;for(let L=0;L<=r;L++){let T=[],M=L/r,I=M*(t-e)+e;for(let N=0;N<=s;N++){let H=N/s,W=H*c+o,q=Math.sin(W),G=Math.cos(W);w.x=I*q,w.y=-M*n+g,w.z=I*G,h.push(w.x,w.y,w.z),y.set(q,C,G).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-M),T.push(p++)}x.push(T)}for(let L=0;L<s;L++)for(let T=0;T<r;T++){let M=x[T][L],I=x[T+1][L],N=x[T+1][L+1],H=x[T][L+1];(e>0||T!==0)&&(u.push(M,I,H),v+=3),(t>0||T!==r-1)&&(u.push(I,N,H),v+=3)}l.addGroup(m,v,0),m+=v}function b(y){let w=p,v=new re,C=new P,L=0,T=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let W=N/s*c+o,q=Math.cos(W),G=Math.sin(W);C.x=T*G,C.y=g*M,C.z=T*q,h.push(C.x,C.y,C.z),d.push(0,M,0),v.x=q*.5+.5,v.y=G*.5*M+.5,f.push(v.x,v.y),p++}for(let N=0;N<s;N++){let H=w+N,W=I+N;y===!0?u.push(W,W+1,H):u.push(W+1,W,H),L+=3}l.addGroup(m,L,y===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new re:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,c=new Fe;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qs=class extends un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var so=new P,Ml=new au,Sl=new au,Tl=new au,ji=class extends un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),l=so);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=so),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ml.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,x,g),Sl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,x,g),Tl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Sl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Tl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Ml.calc(c),Sl.calc(c),Tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function qp(i,e){let t=1-i;return t*t*e}function Yp(i,e){return 2*(1-i)*i*e}function jp(i,e){return i*i*e}function Dr(i,e,t,n){return qp(i,e)+Yp(i,t)+jp(i,n)}function Zp(i,e){let t=1-i;return t*t*t*e}function Kp(i,e){let t=1-i;return 3*t*t*i*e}function Jp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return Zp(i,e)+Kp(i,t)+Jp(i,n)+Qp(i,s)}var $r=class extends un{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ys=class extends un{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends un{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends un{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends un{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(e,s.x,r.x,a.x),Dr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends un{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(e,s.x,r.x,a.x),Dr(e,s.y,r.y,a.y),Dr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(uf(o,c.x,l.x,u.x,h.x),uf(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:ji,CubicBezierCurve:$r,CubicBezierCurve3:Ys,EllipseCurve:qs,LineCurve:ea,LineCurve3:js,QuadraticBezierCurve:ta,QuadraticBezierCurve3:vo,SplineCurve:na}),Zs=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this}},Zi=class extends Zs{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new $r(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new qs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vn=class extends Zi{constructor(e){super(e),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zi().fromJSON(s))}return this}};function $p(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=sm(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return ia(r,a,t,o,c,l,0),a}function hd(i,e,t,n,s){let r;if(s===mm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hf(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(ra(r),r=r.next),r}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ks(t,t.next)||St(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ia(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?tm(i,n,s,r):em(i)){e.push(c.i,i.i,l.i),ra(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=nm(Ki(i),e),ia(i,e,t,n,s,r,2)):a===2&&im(i,e,t,n,s,r):ia(Ki(i),e,t,n,s,r,1);break}}}function em(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Pr(s,o,r,c,a,l,p.x,p.y)&&St(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(u,h,d),x=Math.max(o,c,l),g=Math.max(u,h,d),m=Nl(f,p,e,t,n),_=Nl(x,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Pr(o,u,c,h,l,d,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Pr(o,u,c,h,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Pr(o,u,c,h,l,d,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Pr(o,u,c,h,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ks(n,s)&&dd(n,t,t.next,s)&&sa(n,s)&&sa(s,n)&&(e.push(n.i,t.i,s.i),ra(t),ra(t.next),t=i=s),t=t.next}while(t!==i);return Ki(t)}function im(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fm(a,o)){let c=pd(a,o);a=Ki(a,a.next),c=Ki(c,c.next),ia(a,e,t,n,s,r,0),ia(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=hd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hm(l))}s.sort(rm);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function rm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function am(i,e){let t=om(i,e);if(!t)return e;let n=pd(t,i);return Ki(n,n.next),Ki(t,t.next)}function om(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,t))return t;do{if(Ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&fd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);sa(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&cm(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function cm(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function lm(i,e,t,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Nl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fd(i,e,t,n,s,r,a,o)}function fm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dm(i,e)&&(sa(i,e)&&sa(e,i)&&pm(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Ks(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ks(i,e){return i.x===e.x&&i.y===e.y}function dd(i,e,t,n){let s=ao(St(i,e,t)),r=ao(St(i,e,n)),a=ao(St(t,n,i)),o=ao(St(t,n,e));return!!(s!==r&&a!==o||s===0&&ro(i,t,e)||r===0&&ro(i,n,e)||a===0&&ro(t,i,n)||o===0&&ro(t,e,n))}function ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ao(i){return i>0?1:i<0?-1:0}function dm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sa(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function pm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pd(i,e){let t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hf(i,e,t,n){let s=Ul(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ol=class{static triangulate(e,t,n=2){return $p(e,t,n)}},Bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ff(e),df(n,e);let a=e.length;t.forEach(ff);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,df(n,t[c]);let o=Ol.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ff(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function df(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Mn=class i extends et{constructor(e=new vn([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:gm,b,y=!1,w,v,C,L;m&&(b=m.getSpacedPoints(u),y=!0,d=!1,w=m.computeFrenetFrames(u,!1),v=new P,C=new P,L=new P),d||(g=0,f=0,p=0,x=0);let T=o.extractPoints(l),M=T.shape,I=T.holes;if(!Bi.isClockWise(M)){M=M.reverse();for(let $=0,E=I.length;$<E;$++){let Q=I[$];Bi.isClockWise(Q)&&(I[$]=Q.reverse())}}function H($){let Q=10000000000000001e-36,ue=$[0];for(let de=1;de<=$.length;de++){let le=de%$.length,Te=$[le],me=Te.x-ue.x,we=Te.y-ue.y,R=me*me+we*we,S=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ue.x),Math.abs(ue.y)),B=Q*S*S;if(R<=B){$.splice(le,1),de--;continue}ue=Te}}H(M),I.forEach(H);let W=I.length,q=M;for(let $=0;$<W;$++){let E=I[$];M=M.concat(E)}function G($,E,Q){return E||Je("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(E,Q)}let ce=M.length;function J($,E,Q){let ue,de,le,Te=$.x-E.x,me=$.y-E.y,we=Q.x-$.x,R=Q.y-$.y,S=Te*Te+me*me,B=Te*R-me*we;if(Math.abs(B)>Number.EPSILON){let V=Math.sqrt(S),se=Math.sqrt(we*we+R*R),K=E.x-me/V,Ne=E.y+Te/V,ve=Q.x-R/se,Be=Q.y+we/se,De=((ve-K)*R-(Be-Ne)*we)/(Te*R-me*we);ue=K+Te*De-$.x,de=Ne+me*De-$.y;let oe=ue*ue+de*de;if(oe<=2)return new re(ue,de);le=Math.sqrt(oe/2)}else{let V=!1;Te>Number.EPSILON?we>Number.EPSILON&&(V=!0):Te<-Number.EPSILON?we<-Number.EPSILON&&(V=!0):Math.sign(me)===Math.sign(R)&&(V=!0),V?(ue=-me,de=Te,le=Math.sqrt(S)):(ue=Te,de=me,le=Math.sqrt(S/2))}return new re(ue/le,de/le)}let F=[];for(let $=0,E=q.length,Q=E-1,ue=$+1;$<E;$++,Q++,ue++)Q===E&&(Q=0),ue===E&&(ue=0),F[$]=J(q[$],q[Q],q[ue]);let z=[],ne,Z=F.concat();for(let $=0,E=W;$<E;$++){let Q=I[$];ne=[];for(let ue=0,de=Q.length,le=de-1,Te=ue+1;ue<de;ue++,le++,Te++)le===de&&(le=0),Te===de&&(Te=0),ne[ue]=J(Q[ue],Q[le],Q[Te]);z.push(ne),Z=Z.concat(ne)}let ie;if(g===0)ie=Bi.triangulateShape(q,I);else{let $=[],E=[];for(let Q=0;Q<g;Q++){let ue=Q/g,de=f*Math.cos(ue*Math.PI/2),le=p*Math.sin(ue*Math.PI/2)+x;for(let Te=0,me=q.length;Te<me;Te++){let we=G(q[Te],F[Te],le);xe(we.x,we.y,-de),ue===0&&$.push(we)}for(let Te=0,me=W;Te<me;Te++){let we=I[Te];ne=z[Te];let R=[];for(let S=0,B=we.length;S<B;S++){let V=G(we[S],ne[S],le);xe(V.x,V.y,-de),ue===0&&R.push(V)}ue===0&&E.push(R)}}ie=Bi.triangulateShape($,E)}let fe=ie.length,ae=p+x;for(let $=0;$<ce;$++){let E=d?G(M[$],Z[$],ae):M[$];y?(C.copy(w.normals[0]).multiplyScalar(E.x),v.copy(w.binormals[0]).multiplyScalar(E.y),L.copy(b[0]).add(C).add(v),xe(L.x,L.y,L.z)):xe(E.x,E.y,0)}for(let $=1;$<=u;$++)for(let E=0;E<ce;E++){let Q=d?G(M[E],Z[E],ae):M[E];y?(C.copy(w.normals[$]).multiplyScalar(Q.x),v.copy(w.binormals[$]).multiplyScalar(Q.y),L.copy(b[$]).add(C).add(v),xe(L.x,L.y,L.z)):xe(Q.x,Q.y,h/u*$)}for(let $=g-1;$>=0;$--){let E=$/g,Q=f*Math.cos(E*Math.PI/2),ue=p*Math.sin(E*Math.PI/2)+x;for(let de=0,le=q.length;de<le;de++){let Te=G(q[de],F[de],ue);xe(Te.x,Te.y,h+Q)}for(let de=0,le=I.length;de<le;de++){let Te=I[de];ne=z[de];for(let me=0,we=Te.length;me<we;me++){let R=G(Te[me],ne[me],ue);y?xe(R.x,R.y+b[u-1].y,b[u-1].x+Q):xe(R.x,R.y,h+Q)}}}U(),j();function U(){let $=s.length/3;if(d){let E=0,Q=ce*E;for(let ue=0;ue<fe;ue++){let de=ie[ue];ye(de[2]+Q,de[1]+Q,de[0]+Q)}E=u+g*2,Q=ce*E;for(let ue=0;ue<fe;ue++){let de=ie[ue];ye(de[0]+Q,de[1]+Q,de[2]+Q)}}else{for(let E=0;E<fe;E++){let Q=ie[E];ye(Q[2],Q[1],Q[0])}for(let E=0;E<fe;E++){let Q=ie[E];ye(Q[0]+ce*u,Q[1]+ce*u,Q[2]+ce*u)}}n.addGroup($,s.length/3-$,0)}function j(){let $=s.length/3,E=0;ee(q,E),E+=q.length;for(let Q=0,ue=I.length;Q<ue;Q++){let de=I[Q];ee(de,E),E+=de.length}n.addGroup($,s.length/3-$,1)}function ee($,E){let Q=$.length;for(;--Q>=0;){let ue=Q,de=Q-1;de<0&&(de=$.length-1);for(let le=0,Te=u+g*2;le<Te;le++){let me=ce*le,we=ce*(le+1),R=E+ue+me,S=E+de+me,B=E+de+we,V=E+ue+we;ze(R,S,B,V)}}}function xe($,E,Q){c.push($),c.push(E),c.push(Q)}function ye($,E,Q){nt($),nt(E),nt(Q);let ue=s.length/3,de=_.generateTopUV(n,s,ue-3,ue-2,ue-1);Oe(de[0]),Oe(de[1]),Oe(de[2])}function ze($,E,Q,ue){nt($),nt(E),nt(ue),nt(E),nt(Q),nt(ue);let de=s.length/3,le=_.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Oe(le[0]),Oe(le[1]),Oe(le[3]),Oe(le[1]),Oe(le[2]),Oe(le[3])}function nt($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function Oe($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,e.options)}},gm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,c),new re(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-h),new re(d,1-p),new re(x,1-m)]:[new re(o,1-c),new re(u,1-h),new re(f,1-p),new re(g,1-m)]}};function xm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ai=class i extends et{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new P,d=new re,f=new P,p=new P,x=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let b=n+_*u*s,y=Math.sin(b),w=Math.cos(b);for(let v=0;v<=e.length-1;v++){h.x=e[v].x*y,h.y=e[v].y,h.z=e[v].x*w,a.push(h.x,h.y,h.z),d.x=_/t,d.y=v/(e.length-1),o.push(d.x,d.y);let C=c[3*v+0]*y,L=c[3*v+1],T=c[3*v+0]*w;l.push(C,L,T)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let y=b+_*e.length,w=y,v=y+e.length,C=y+e.length+1,L=y+1;r.push(w,v,L),r.push(C,L,v)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Dt=class i extends et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-a;for(let b=0;b<l;b++){let y=b*h-r;p.push(y,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let b=_+l*m,y=_+l*(m+1),w=_+1+l*(m+1),v=_+1+l*m;f.push(b,y,v),f.push(y,w,v)}this.setIndex(f),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hn=class i extends et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let v=w/t;h.x=-e*Math.cos(s+v*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(s+v*r)*Math.sin(a+b*o),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(v+y,1-b),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=u[m][_+1],y=u[m][_],w=u[m+1][_],v=u[m+1][_+1];(m!==0||a>0)&&f.push(b,y,v),(m!==n-1||c<Math.PI)&&f.push(y,w,v)}this.setIndex(f),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class i extends et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;a.push(x,g,_),a.push(g,m,_)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ot=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var aa=class extends qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _m(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function md(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},To=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,o=2*t-n;break;case Il:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pl:a=e,c=2*n-t;break;case Il:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+_*a[l+w]+b*a[c+w]+y*a[h+w];return r}},wo=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Ao=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zi:t=this.InterpolantFactoryMethodDiscrete;break;case Hi:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zi;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&bm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Hi;var ci=class extends sn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=zi;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="color";var kn=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};kn.prototype.ValueTypeName="number";var Eo=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},zn=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};zn.prototype.ValueTypeName="quaternion";zn.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends sn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=zi;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Hn.prototype.ValueTypeName="vector";var ca=class{constructor(e="",t=-1,n=[],s=Zf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(vm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=_m(c);c=pf(c,1,u),l=pf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new kn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Ue("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Je("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,p,x){if(f.length!==0){let g=[],m=[];md(f,g,m,p),g.length!==0&&x.push(new h(d,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){let b=d[p];g.push(b.time),m.push(b.morphTarget===x?1:0)}s.push(new kn(".morphTargetInfluence["+x+"]",g,m))}c=f.length*a}else{let f=".bones["+t[h].name+"]";n(Hn,f+".position",d,"pos",s),n(zn,f+".quaternion",d,"rot",s),n(Hn,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ym(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kn;case"vector":case"vector2":case"vector3":case"vector4":return Hn;case"color":return oa;case"quaternion":return zn;case"bool":case"boolean":return ci;case"string":return li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ym(i.type);if(i.times===void 0){let t=[],n=[];md(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Un={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new Co,Vn=class{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ei={},Bl=class extends Error{constructor(e,t){super(e),this.response=t}},Js=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Un.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ei[e]!==void 0){ei[e].push({onLoad:t,onProgress:n,onError:s});return}ei[e]=[],ei[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ei[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:b,value:y})=>{if(b)m.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let v=0,C=u.length;v<C;v++){let L=u[v];L.onProgress&&L.onProgress(w)}m.enqueue(y),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Bl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Un.add(`file:${e}`,l);let u=ei[e];delete ei[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ei[e];if(u===void 0)throw this.manager.itemError(e),l;delete ei[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ls=new WeakMap,Ro=class extends Vn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Un.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ls.get(a);h===void 0&&(h=[],Ls.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Us("img");function c(){u(),t&&t(this);let h=Ls.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ls.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Un.remove(`image:${e}`);let d=Ls.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Un.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var la=class extends Vn{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,a=new Ro(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ji=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ua=class extends Ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wl=new Fe,mf=new P,gf=new P,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=class extends ha{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fa=class extends Ji{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xf=new Fe,Rr=new P,Al=new P,zl=class extends ha{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rr),Al.copy(n.position),Al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Al),n.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf,n.coordinateSystem,n.reversedDepth)}},Qi=class extends Ji{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends Vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hl=class extends ha{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var El=new WeakMap,da=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Un.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(El.has(a)===!0)s&&s(El.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Un.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),El.set(c,l),Un.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Un.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Po=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ou="\\[\\]\\.:\\/",Mm=new RegExp("["+ou+"]","g"),cu="[^"+ou+"]",Sm="[^"+ou.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",cu),wm=/(WCOD+)?/.source.replace("WCOD",Sm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Cm=new RegExp("^"+Tm+wm+Am+Em+"$"),Rm=["material","materials","bones","map"],Vl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Cm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Vl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cb=new Float32Array(1);function lu(i,e,t,n){let s=Pm(n);switch(t){case Ql:return i*e;case qo:return i*e/s.components*s.byteLength;case Yo:return i*e/s.components*s.byteLength;case jo:return i*e*2/s.components*s.byteLength;case Zo:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Ko:return i*e*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case $o:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(i){switch(i){case Ln:case jl:return{byteLength:1,components:1};case $s:case Zl:case ss:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case Ti:case Go:case Sn:return{byteLength:4,components:1};case Kl:case Jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);function kd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Im(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,t1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,n1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,i1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,T1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,P1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,I1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,H1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ag=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Qg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$g=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Fm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:km,batching_pars_vertex:zm,batching_vertex:Hm,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Km,color_fragment:Jm,color_pars_fragment:Qm,color_pars_vertex:$m,color_vertex:e1,common:t1,cube_uv_reflection_fragment:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:r1,emissivemap_fragment:a1,emissivemap_pars_fragment:o1,colorspace_fragment:c1,colorspace_pars_fragment:l1,envmap_fragment:u1,envmap_common_pars_fragment:h1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:T1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:b1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:y1,lights_lambert_fragment:v1,lights_lambert_pars_fragment:M1,lights_pars_begin:S1,lights_toon_fragment:w1,lights_toon_pars_fragment:A1,lights_phong_fragment:E1,lights_phong_pars_fragment:C1,lights_physical_fragment:R1,lights_physical_pars_fragment:P1,lights_fragment_begin:I1,lights_fragment_maps:L1,lights_fragment_end:D1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:O1,map_fragment:B1,map_pars_fragment:k1,map_particle_fragment:z1,map_particle_pars_fragment:H1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:G1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:j1,normal_fragment_begin:Z1,normal_fragment_maps:K1,normal_pars_fragment:J1,normal_pars_vertex:Q1,normal_vertex:$1,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:cg,dithering_fragment:lg,dithering_pars_fragment:ug,roughnessmap_fragment:hg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:bg,skinning_vertex:_g,skinnormal_vertex:yg,specularmap_fragment:vg,specularmap_pars_fragment:Mg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Tg,transmission_fragment:wg,transmission_pars_fragment:Ag,uv_pars_fragment:Eg,uv_pars_vertex:Cg,uv_vertex:Rg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Fg,cube_vert:Ng,cube_frag:Ug,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:kg,distanceRGBA_frag:zg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:jg,meshmatcap_vert:Zg,meshmatcap_frag:Kg,meshnormal_vert:Jg,meshnormal_frag:Qg,meshphong_vert:$g,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:cx,sprite_vert:lx,sprite_frag:ux},Me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Xn={basic:{uniforms:Yt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Yt([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Yt([Me.lights,Me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Xn.physical={uniforms:Yt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Ac={r:0,b:0,g:0},as=new _n,hx=new Fe;function fx(i,e,t,n,s,r,a){let o=new Le(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,w=p(b);w===null?m(o,c):w&&w.isColor&&(m(w,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,y){let w=p(y);w&&(w.isCubeTexture||w.mapping===ma)?(u===void 0&&(u=new Re(new Qt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:rs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),as.copy(y.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(as)),u.material.toneMapped=rt.getTransfer(w.colorSpace)!==ft,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Re(new Dt(2,2),new yn({name:"BackgroundMaterial",uniforms:rs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=rt.getTransfer(w.colorSpace)!==ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(Ac,ru(i)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,y,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(o,c)},render:x,addToRenderList:g,dispose:_}}function dx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,I,N,H,W){let q=!1,G=h(H,N,I);r!==G&&(r=G,l(r.object)),q=f(M,H,N,W),q&&p(M,H,N,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(M,I,N,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,I,N){let H=N.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let q=W[I.id];q===void 0&&(q={},W[I.id]=q);let G=q[H];return G===void 0&&(G=d(c()),q[H]=G),G}function d(M){let I=[],N=[],H=[];for(let W=0;W<t;W++)I[W]=0,N[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,I,N,H){let W=r.attributes,q=I.attributes,G=0,ce=N.getAttributes();for(let J in ce)if(ce[J].location>=0){let z=W[J],ne=q[J];if(ne===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),z===void 0||z.attribute!==ne||ne&&z.data!==ne.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function p(M,I,N,H){let W={},q=I.attributes,G=0,ce=N.getAttributes();for(let J in ce)if(ce[J].location>=0){let z=q[J];z===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(z=M.instanceColor));let ne={};ne.attribute=z,z&&z.data&&(ne.data=z.data),W[J]=ne,G++}r.attributes=W,r.attributesNum=G,r.index=H}function x(){let M=r.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function g(M){m(M,0)}function m(M,I){let N=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;N[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),W[M]!==I&&(i.vertexAttribDivisor(M,I),W[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let N=0,H=I.length;N<H;N++)I[N]!==M[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function b(M,I,N,H,W,q,G){G===!0?i.vertexAttribIPointer(M,I,N,W,q):i.vertexAttribPointer(M,I,N,H,W,q)}function y(M,I,N,H){x();let W=H.attributes,q=N.getAttributes(),G=I.defaultAttributeValues;for(let ce in q){let J=q[ce];if(J.location>=0){let F=W[ce];if(F===void 0&&(ce==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),ce==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){let z=F.normalized,ne=F.itemSize,Z=e.get(F);if(Z===void 0)continue;let ie=Z.buffer,fe=Z.type,ae=Z.bytesPerElement,U=fe===i.INT||fe===i.UNSIGNED_INT||F.gpuType===Go;if(F.isInterleavedBufferAttribute){let j=F.data,ee=j.stride,xe=F.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<J.locationSize;ye++)m(J.location+ye,j.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<J.locationSize;ye++)g(J.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ye=0;ye<J.locationSize;ye++)b(J.location+ye,ne/J.locationSize,fe,z,ee*ae,(xe+ne/J.locationSize*ye)*ae,U)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<J.locationSize;j++)m(J.location+j,F.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<J.locationSize;j++)g(J.location+j);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let j=0;j<J.locationSize;j++)b(J.location+j,ne/J.locationSize,fe,z,ne*ae,ne/J.locationSize*j*ae,U)}}else if(G!==void 0){let z=G[ce];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(J.location,z);break;case 3:i.vertexAttrib3fv(J.location,z);break;case 4:i.vertexAttrib4fv(J.location,z);break;default:i.vertexAttrib1fv(J.location,z)}}}}_()}function w(){L();for(let M in n){let I=n[M];for(let N in I){let H=I[N];for(let W in H)u(H[W].object),delete H[W];delete I[N]}delete n[M]}}function v(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let N in I){let H=I[N];for(let W in H)u(H[W].object),delete H[W];delete I[N]}delete n[M.id]}function C(M){for(let I in n){let N=n[I];if(N[M.id]===void 0)continue;let H=N[M.id];for(let W in H)u(H[W].object),delete H[W];delete N[M.id]}}function L(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function px(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)a(l[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==fn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ue("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:w,maxSamples:v}}function gx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,b=_*4,y=m.clippingState||null;c.value=y,y=u(p,d,b,f);for(let w=0;w!==b;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function xx(i){let e=new WeakMap;function t(a,o){return o===zo?a.mapping=ts:o===Ho&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zo||o===Ho)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new xo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wi=4,xd=[.125,.215,.35,.446,.526,.582],cs=20,bx=256,va=new $i,bd=new Le,uu=null,hu=0,fu=0,du=!1,_x=new P,rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=_x}=r;uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,hu,fu),this._renderer.xr.enabled=du,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:ss,format:fn,colorSpace:kt,depthBuffer:!1},s=_d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yx(r)),this._blurMaterial=Mx(r,e,t),this._ggxMaterial=vx(r,e,t)}return s}_compileMaterial(e){let t=new Re(new et,e);this._renderer.compile(t,va)}_sceneToCubeUV(e,t,n,s,r){let c=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bd),h.toneMapping=hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Re(new Qt,new _t({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(bd),m=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;ir(s,y*w,b>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(x,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ir(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,va)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=.05+l*.95,f=h*d,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-wi?n-p+wi:0),m=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=p-t,ir(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,va),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,ir(e,g,m,3*x,2*x),s.setRenderTarget(e),s.render(o,va)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):cs;g>cs&&Ue(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);let m=[],_=0;for(let C=0;C<cs;++C){let L=C/x,T=Math.exp(-L*L/2);m.push(T),C===0?_+=T:C<g&&(_+=2*T)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;let y=this._sizeLods[s],w=3*y*(s>b-wi?s-b+wi:0),v=4*(this._cubeSize-y);ir(t,w,v,3*y,2*y),c.setRenderTarget(t),c.render(h,va)}};function yx(i){let e=[],t=[],n=[],s=i,r=i-wi+1+xd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-wi?c=xd[a-i+wi-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),b=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let v=0;v<f;v++){let C=v%3*2/3-1,L=v>2?0:-1,T=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];_.set(T,x*p*v),b.set(d,g*p*v);let M=[v,v,v,v,v,v];y.set(M,m*p*v)}let w=new et;w.setAttribute("position",new $e(_,x)),w.setAttribute("uv",new $e(b,g)),w.setAttribute("faceIndex",new $e(y,m)),n.push(new Re(w,null)),s>wi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function _d(i,e,t){let n=new On(i,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vx(i,e,t){return new yn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Mx(i,e,t){let n=new Float32Array(cs),s=new P(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function yd(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function vd(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Rc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===zo||c===Ho,u=c===ts||c===ns;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new rr(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new rr(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let b=0,y=_.length;b<y;b+=3){let w=_[b+0],v=_[b+1],C=_[b+2];d.push(w,v,v,C,C,w)}}else if(p!==void 0){let _=p.array;x=p.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let w=b+0,v=b+1,C=b+2;d.push(w,v,v,C,C,w)}}else return;let g=new(iu(d)?Hr:zr)(d,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Ax(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function h(d,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,e,t){let n=new WeakMap,s=new at;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let v=new Float32Array(y*w*4*h),C=new Br(v,y,w,h);C.type=Sn,C.needsUpdate=!0;let L=b*4;for(let M=0;M<h;M++){let I=g[M],N=m[M],H=_[M],W=y*w*4*M;for(let q=0;q<I.count;q++){let G=q*L;f===!0&&(s.fromBufferAttribute(I,q),v[W+G+0]=s.x,v[W+G+1]=s.y,v[W+G+2]=s.z,v[W+G+3]=0),p===!0&&(s.fromBufferAttribute(N,q),v[W+G+4]=s.x,v[W+G+5]=s.y,v[W+G+6]=s.z,v[W+G+7]=0),x===!0&&(s.fromBufferAttribute(H,q),v[W+G+8]=s.x,v[W+G+9]=s.y,v[W+G+10]=s.z,v[W+G+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new re(y,w)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var zd=new Lt,Md=new Kr(1,1),Hd=new Br,Vd=new mo,Gd=new Gr,Sd=[],Td=[],wd=new Float32Array(16),Ad=new Float32Array(9),Ed=new Float32Array(4);function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),Nt(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),Nt(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),Nt(t,n)}}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Md.compareFunction=tu,r=Md):r=zd,t.setTexture2D(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vd,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gd,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function Zx(i){switch(i){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Dx;case 35674:return Fx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Hx;case 36294:return Vx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return jx}}function Kx(i,e){i.uniform1fv(this.addr,e)}function Jx(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Qx(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function e2(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t2(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n2(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i2(i,e){i.uniform1iv(this.addr,e)}function s2(i,e){i.uniform2iv(this.addr,e)}function r2(i,e){i.uniform3iv(this.addr,e)}function a2(i,e){i.uniform4iv(this.addr,e)}function o2(i,e){i.uniform1uiv(this.addr,e)}function c2(i,e){i.uniform2uiv(this.addr,e)}function l2(i,e){i.uniform3uiv(this.addr,e)}function u2(i,e){i.uniform4uiv(this.addr,e)}function h2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||zd,r[a])}function f2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vd,r[a])}function d2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gd,r[a])}function p2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hd,r[a])}function m2(i){switch(i){case 5126:return Kx;case 35664:return Jx;case 35665:return Qx;case 35666:return $x;case 35674:return e2;case 35675:return t2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return a2;case 5125:return o2;case 36294:return c2;case 36295:return l2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zx(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m2(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Cd(i,e){i.seq.push(e),i.map[e.id]=e}function g2(i,e,t){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),a=pu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cd(t,l===void 0?new mu(o,i,e):new gu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new xu(o),Cd(t,h)),t=h}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);g2(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x2=37297,b2=0;function _2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pd=new qe;function y2(i){rt._getMatrix(Pd,rt.workingColorSpace,i);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_2(i.getShaderSource(e),o)}else return r}function v2(i,e){let t=y2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M2(i,e){let t;switch(e){case Hf:t="Linear";break;case Vf:t="Reinhard";break;case Gf:t="Cineon";break;case Wf:t="ACESFilmic";break;case qf:t="AgX";break;case Yf:t="Neutral";break;case Xf:t="Custom";break;default:Ue("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new P;function S2(){rt.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function w2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ma(i){return i!==""}function Ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(E2,R2)}var C2=new Map;function R2(i,e){let t=Ke[e];if(t===void 0){let n=C2.get(e);if(n!==void 0)t=Ke[n],Ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bu(t)}var P2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(P2,I2)}function I2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function L2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function D2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function N2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ko:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function U2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function O2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=L2(t),l=D2(t),u=F2(t),h=N2(t),d=U2(t),f=T2(t),p=w2(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ma).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(g=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==hi?M2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,v2("linearToOutputTexel",t.outputColorSpace),S2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=bu(a),a=Ld(a,t),a=Dd(a,t),o=bu(o),o=Ld(o,t),o=Dd(o,t),a=Fd(a),o=Fd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+g+a,y=_+m+o,w=Rd(s,s.VERTEX_SHADER,b),v=Rd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,v),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(v)||"",q=N.trim(),G=H.trim(),ce=W.trim(),J=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,v);else{let z=Id(s,w,"vertex"),ne=Id(s,v,"fragment");Je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+z+`
`+ne)}else q!==""?Ue("WebGLProgram: Program Info Log:",q):(G===""||ce==="")&&(F=!1);F&&(I.diagnostics={runnable:J,programLog:q,vertexShader:{log:G,prefix:g},fragmentShader:{log:ce,prefix:m}})}s.deleteShader(w),s.deleteShader(v),L=new sr(s,x),T=A2(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,x2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=v,this}var B2=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=B2++,this.code=e,this.usedTimes=0}};function k2(i,e,t,n,s,r,a){let o=new kr,c=new _u,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,M,I,N,H){let W=N.fog,q=H.geometry,G=T.isMeshStandardMaterial?N.environment:null,ce=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),J=ce&&ce.mapping===ma?ce.image.height:null,F=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&Ue("WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let z=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ne=z!==void 0?z.length:0,Z=0;q.morphAttributes.position!==void 0&&(Z=1),q.morphAttributes.normal!==void 0&&(Z=2),q.morphAttributes.color!==void 0&&(Z=3);let ie,fe,ae,U;if(F){let dt=Xn[F];ie=dt.vertexShader,fe=dt.fragmentShader}else ie=T.vertexShader,fe=T.fragmentShader,c.update(T),ae=c.getVertexShaderID(T),U=c.getFragmentShaderID(T);let j=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),xe=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,ze=!!T.map,nt=!!T.matcap,Oe=!!ce,$=!!T.aoMap,E=!!T.lightMap,Q=!!T.bumpMap,ue=!!T.normalMap,de=!!T.displacementMap,le=!!T.emissiveMap,Te=!!T.metalnessMap,me=!!T.roughnessMap,we=T.anisotropy>0,R=T.clearcoat>0,S=T.dispersion>0,B=T.iridescence>0,V=T.sheen>0,se=T.transmission>0,K=we&&!!T.anisotropyMap,Ne=R&&!!T.clearcoatMap,ve=R&&!!T.clearcoatNormalMap,Be=R&&!!T.clearcoatRoughnessMap,De=B&&!!T.iridescenceMap,oe=B&&!!T.iridescenceThicknessMap,ge=V&&!!T.sheenColorMap,We=V&&!!T.sheenRoughnessMap,Ve=!!T.specularMap,Ee=!!T.specularColorMap,Ye=!!T.specularIntensityMap,D=se&&!!T.transmissionMap,Se=se&&!!T.thicknessMap,be=!!T.gradientMap,_e=!!T.alphaMap,he=T.alphaTest>0,te=!!T.alphaHash,Pe=!!T.extensions,Ze=hi;T.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let yt={shaderID:F,shaderType:T.type,shaderName:T.name,vertexShader:ie,fragmentShader:fe,defines:T.defines,customVertexShaderID:ae,customFragmentShaderID:U,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:xe,instancingColor:xe&&H.instanceColor!==null,instancingMorph:xe&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:kt,alphaToCoverage:!!T.alphaToCoverage,map:ze,matcap:nt,envMap:Oe,envMapMode:Oe&&ce.mapping,envMapCubeUVHeight:J,aoMap:$,lightMap:E,bumpMap:Q,normalMap:ue,displacementMap:d&&de,emissiveMap:le,normalMapObjectSpace:ue&&T.normalMapType===Qf,normalMapTangentSpace:ue&&T.normalMapType===wc,metalnessMap:Te,roughnessMap:me,anisotropy:we,anisotropyMap:K,clearcoat:R,clearcoatMap:Ne,clearcoatNormalMap:ve,clearcoatRoughnessMap:Be,dispersion:S,iridescence:B,iridescenceMap:De,iridescenceThicknessMap:oe,sheen:V,sheenColorMap:ge,sheenRoughnessMap:We,specularMap:Ve,specularColorMap:Ee,specularIntensityMap:Ye,transmission:se,transmissionMap:D,thicknessMap:Se,gradientMap:be,opaque:T.transparent===!1&&T.blending===ii&&T.alphaToCoverage===!1,alphaMap:_e,alphaTest:he,alphaHash:te,combine:T.combine,mapUv:ze&&x(T.map.channel),aoMapUv:$&&x(T.aoMap.channel),lightMapUv:E&&x(T.lightMap.channel),bumpMapUv:Q&&x(T.bumpMap.channel),normalMapUv:ue&&x(T.normalMap.channel),displacementMapUv:de&&x(T.displacementMap.channel),emissiveMapUv:le&&x(T.emissiveMap.channel),metalnessMapUv:Te&&x(T.metalnessMap.channel),roughnessMapUv:me&&x(T.roughnessMap.channel),anisotropyMapUv:K&&x(T.anisotropyMap.channel),clearcoatMapUv:Ne&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(T.sheenRoughnessMap.channel),specularMapUv:Ve&&x(T.specularMap.channel),specularColorMapUv:Ee&&x(T.specularColorMap.channel),specularIntensityMapUv:Ye&&x(T.specularIntensityMap.channel),transmissionMapUv:D&&x(T.transmissionMap.channel),thicknessMapUv:Se&&x(T.thicknessMap.channel),alphaMapUv:_e&&x(T.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ue||we),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(ze||_e),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:ze&&T.map.isVideoTexture===!0&&rt.getTransfer(T.map.colorSpace)===ft,decodeVideoTextureEmissive:le&&T.emissiveMap.isVideoTexture===!0&&rt.getTransfer(T.emissiveMap.colorSpace)===ft,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ut,flipSided:T.side===Ht,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)M.push(I),M.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(_(M,T),b(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function _(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function b(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let M=p[T.type],I;if(M){let N=Xn[M];I=ld.clone(N.uniforms)}else I=T.uniforms;return I}function w(T,M){let I;for(let N=0,H=u.length;N<H;N++){let W=u[N];if(W.cacheKey===M){I=W,++I.usedTimes;break}}return I===void 0&&(I=new O2(i,M,T,r),u.push(I)),I}function v(T){if(--T.usedTimes===0){let M=u.indexOf(T);u[M]=u[u.length-1],u.pop(),T.destroy()}}function C(T){c.remove(T)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:C,programs:u,dispose:L}}function z2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function H2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,p,x,g){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),e++,m}function o(h,d,f,p,x,g){let m=a(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(h,d,f,p,x,g){let m=a(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,d){t.length>1&&t.sort(h||H2),n.length>1&&n.sort(d||Ud),s.length>1&&s.sort(d||Ud)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function V2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Od,i.set(n,[a])):s>=r.length?(a=new Od,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function W2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X2=0;function q2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y2(i){let e=new G2,t=W2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Fe,a=new Fe;function o(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,b=0,y=0,w=0,v=0,C=0;l.sort(q2);for(let T=0,M=l.length;T<M;T++){let I=l[T],N=I.color,H=I.intensity,W=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*H,h+=N.g*H,d+=N.b*H;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],H);C++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ce=I.shadow,J=t.get(I);J.shadowIntensity=ce.intensity,J.shadowBias=ce.bias,J.shadowNormalBias=ce.normalBias,J.shadowRadius=ce.radius,J.shadowMapSize=ce.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(H),G.distance=W,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let ce=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,ce.updateMatrices(I),I.castShadow&&v++),n.spotLightMatrix[x]=ce.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=ce.intensity,J.shadowBias=ce.bias,J.shadowNormalBias=ce.normalBias,J.shadowRadius=ce.radius,J.shadowMapSize=ce.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=q,y++}x++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(H),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let ce=I.shadow,J=t.get(I);J.shadowIntensity=ce.intensity,J.shadowBias=ce.bias,J.shadowNormalBias=ce.normalBias,J.shadowRadius=ce.radius,J.shadowMapSize=ce.mapSize,J.shadowCameraNear=ce.camera.near,J.shadowCameraFar=ce.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=I.shadow.matrix,b++}n.point[p]=G,p++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(H),G.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==_||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==w||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+w-v,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=C,L.directionalLength=f,L.pointLength=p,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=_,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=w,L.numLightProbes=C,n.version=X2++)}function c(l,u){let h=0,d=0,f=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let b=l[m];if(b.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Bd(i){let e=new Y2(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function j2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bd(i),e.set(s,[o])):r>=a.length?(o=new Bd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function J2(i,e,t){let n=new Gs,s=new re,r=new re,a=new at,o=new Mo({depthPacking:Jf}),c=new So,l={},u=t.maxTextureSize,h={[Jt]:Ht,[Ht]:Jt,[ut]:ut},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Z2,fragmentShader:K2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new et;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let m=this.type;this.render=function(v,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let T=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Wn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=m!==Gn&&this.type===Gn,W=m===Gn&&this.type!==Gn;for(let q=0,G=v.length;q<G;q++){let ce=v[q],J=ce.shadow;if(J===void 0){Ue("WebGLShadowMap:",ce,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let F=J.getFrameExtents();if(s.multiply(F),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,J.mapSize.y=r.y)),J.map===null||H===!0||W===!0){let ne=this.type!==Gn?{minFilter:Bt,magFilter:Bt}:{};J.map!==null&&J.map.dispose(),J.map=new On(s.x,s.y,ne),J.map.texture.name=ce.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let z=J.getViewportCount();for(let ne=0;ne<z;ne++){let Z=J.getViewport(ne);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a),J.updateMatrices(ce,ne),n=J.getFrustum(),y(C,L,J.camera,ce,this.type)}J.isPointLightShadow!==!0&&this.type===Gn&&_(J,L),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,M,I)};function _(v,C){let L=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(C,null,L,f,x,null)}function b(v,C,L,T){let M=null,I=L.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,H=C.uuid,W=l[N];W===void 0&&(W={},l[N]=W);let q=W[H];q===void 0&&(q=M.clone(),W[H]=q,C.addEventListener("dispose",w)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,T===Gn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=L}return M}function y(v,C,L,T,M){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===Gn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,v.matrixWorld);let H=e.update(v),W=v.material;if(Array.isArray(W)){let q=H.groups;for(let G=0,ce=q.length;G<ce;G++){let J=q[G],F=W[J.materialIndex];if(F&&F.visible){let z=b(v,F,T,M);v.onBeforeShadow(i,v,C,L,H,z,J),i.renderBufferDirect(L,null,H,z,v,J),v.onAfterShadow(i,v,C,L,H,z,J)}}}else if(W.visible){let q=b(v,W,T,M);v.onBeforeShadow(i,v,C,L,H,q,null),i.renderBufferDirect(L,null,H,q,v,null),v.onAfterShadow(i,v,C,L,H,q,null)}}let N=v.children;for(let H=0,W=N.length;H<W;H++)y(N[H],C,L,T,M)}function w(v){v.target.removeEventListener("dispose",w);for(let L in l){let T=l[L],M=v.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var Q2={[Lo]:Do,[Fo]:Oo,[No]:Bo,[ki]:Uo,[Do]:Lo,[Oo]:Fo,[Bo]:No,[Uo]:ki};function $2(i,e){function t(){let D=!1,Se=new at,be=null,_e=new at(0,0,0,0);return{setMask:function(he){be!==he&&!D&&(i.colorMask(he,he,he,he),be=he)},setLocked:function(he){D=he},setClear:function(he,te,Pe,Ze,yt){yt===!0&&(he*=Ze,te*=Ze,Pe*=Ze),Se.set(he,te,Pe,Ze),_e.equals(Se)===!1&&(i.clearColor(he,te,Pe,Ze),_e.copy(Se))},reset:function(){D=!1,be=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,Se=!1,be=null,_e=null,he=null;return{setReversed:function(te){if(Se!==te){let Pe=e.get("EXT_clip_control");te?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Se=te;let Ze=he;he=null,this.setClear(Ze)}},getReversed:function(){return Se},setTest:function(te){te?j(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(te){be!==te&&!D&&(i.depthMask(te),be=te)},setFunc:function(te){if(Se&&(te=Q2[te]),_e!==te){switch(te){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=te}},setLocked:function(te){D=te},setClear:function(te){he!==te&&(Se&&(te=1-te),i.clearDepth(te),he=te)},reset:function(){D=!1,be=null,_e=null,he=null,Se=!1}}}function s(){let D=!1,Se=null,be=null,_e=null,he=null,te=null,Pe=null,Ze=null,yt=null;return{setTest:function(dt){D||(dt?j(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(dt){Se!==dt&&!D&&(i.stencilMask(dt),Se=dt)},setFunc:function(dt,Fn,An){(be!==dt||_e!==Fn||he!==An)&&(i.stencilFunc(dt,Fn,An),be=dt,_e=Fn,he=An)},setOp:function(dt,Fn,An){(te!==dt||Pe!==Fn||Ze!==An)&&(i.stencilOp(dt,Fn,An),te=dt,Pe=Fn,Ze=An)},setLocked:function(dt){D=dt},setClear:function(dt){yt!==dt&&(i.clearStencil(dt),yt=dt)},reset:function(){D=!1,Se=null,be=null,_e=null,he=null,te=null,Pe=null,Ze=null,yt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,b=null,y=null,w=null,v=null,C=new Le(0,0,0),L=0,T=!1,M=null,I=null,N=null,H=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ce=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=ce>=1):J.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=ce>=2);let F=null,z={},ne=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ie=new at().fromArray(ne),fe=new at().fromArray(Z);function ae(D,Se,be,_e){let he=new Uint8Array(4),te=i.createTexture();i.bindTexture(D,te),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<be;Pe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(Se+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return te}let U={};U[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ki),Q(!1),ue(Gl),j(i.CULL_FACE),$(Wn);function j(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ee(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function xe(D,Se){return h[D]!==Se?(i.bindFramebuffer(D,Se),h[D]=Se,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Se),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function ye(D,Se){let be=f,_e=!1;if(D){be=d.get(Se),be===void 0&&(be=[],d.set(Se,be));let he=D.textures;if(be.length!==he.length||be[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Pe=he.length;te<Pe;te++)be[te]=i.COLOR_ATTACHMENT0+te;be.length=he.length,_e=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,_e=!0);_e&&i.drawBuffers(be)}function ze(D){return p!==D?(i.useProgram(D),p=D,!0):!1}let nt={[vi]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};nt[Tf]=i.MIN,nt[wf]=i.MAX;let Oe={[Af]:i.ZERO,[Ef]:i.ONE,[Cf]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function $(D,Se,be,_e,he,te,Pe,Ze,yt,dt){if(D===Wn){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),D!==vf){if(D!==g||dt!==T){if((m!==vi||y!==vi)&&(i.blendEquation(i.FUNC_ADD),m=vi,y=vi),dt)switch(D){case ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pa:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}_=null,b=null,w=null,v=null,C.set(0,0,0),L=0,g=D,T=dt}return}he=he||Se,te=te||be,Pe=Pe||_e,(Se!==m||he!==y)&&(i.blendEquationSeparate(nt[Se],nt[he]),m=Se,y=he),(be!==_||_e!==b||te!==w||Pe!==v)&&(i.blendFuncSeparate(Oe[be],Oe[_e],Oe[te],Oe[Pe]),_=be,b=_e,w=te,v=Pe),(Ze.equals(C)===!1||yt!==L)&&(i.blendColor(Ze.r,Ze.g,Ze.b,yt),C.copy(Ze),L=yt),g=D,T=!1}function E(D,Se){D.side===ut?ee(i.CULL_FACE):j(i.CULL_FACE);let be=D.side===Ht;Se&&(be=!be),Q(be),D.blending===ii&&D.transparent===!1?$(Wn):$(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function ue(D){D!==bf?(j(i.CULL_FACE),D!==I&&(D===Gl?i.cullFace(i.BACK):D===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),I=D}function de(D){D!==N&&(G&&i.lineWidth(D),N=D)}function le(D,Se,be){D?(j(i.POLYGON_OFFSET_FILL),(H!==Se||W!==be)&&(i.polygonOffset(Se,be),H=Se,W=be)):ee(i.POLYGON_OFFSET_FILL)}function Te(D){D?j(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function me(D){D===void 0&&(D=i.TEXTURE0+q-1),F!==D&&(i.activeTexture(D),F=D)}function we(D,Se,be){be===void 0&&(F===null?be=i.TEXTURE0+q-1:be=F);let _e=z[be];_e===void 0&&(_e={type:void 0,texture:void 0},z[be]=_e),(_e.type!==D||_e.texture!==Se)&&(F!==be&&(i.activeTexture(be),F=be),i.bindTexture(D,Se||U[D]),_e.type=D,_e.texture=Se)}function R(){let D=z[F];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function V(){try{i.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function se(){try{i.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function ve(){try{i.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Be(){try{i.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function De(){try{i.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function oe(){try{i.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function ge(D){ie.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ie.copy(D))}function We(D){fe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Ve(D,Se){let be=l.get(Se);be===void 0&&(be=new WeakMap,l.set(Se,be));let _e=be.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(Se,D.name),be.set(D,_e))}function Ee(D,Se){let _e=l.get(Se).get(D);c.get(Se)!==_e&&(i.uniformBlockBinding(Se,_e,D.__bindingPointIndex),c.set(Se,_e))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},F=null,z={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,b=null,y=null,w=null,v=null,C=new Le(0,0,0),L=0,T=!1,M=null,I=null,N=null,H=null,W=null,ie.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ee,bindFramebuffer:xe,drawBuffers:ye,useProgram:ze,setBlending:$,setMaterial:E,setFlipSided:Q,setCullFace:ue,setLineWidth:de,setPolygonOffset:le,setScissorTest:Te,activeTexture:me,bindTexture:we,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:De,texImage3D:oe,updateUBOMapping:Ve,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:Be,texSubImage2D:V,texSubImage3D:se,compressedTexSubImage2D:K,compressedTexSubImage3D:Ne,scissor:ge,viewport:We,reset:Ye}}function e3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return f?new OffscreenCanvas(R,S):Us("canvas")}function x(R,S,B){let V=1,se=we(R);if((se.width>B||se.height>B)&&(V=B/Math.max(se.width,se.height)),V<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(V*se.width),Ne=Math.floor(V*se.height);h===void 0&&(h=p(K,Ne));let ve=S?p(K,Ne):h;return ve.width=K,ve.height=Ne,ve.getContext("2d").drawImage(R,0,0,K,Ne),Ue("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+K+"x"+Ne+")."),ve}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,B,V,se=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=S;if(S===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),S===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let Ne=se?Nr:rt.getTransfer(V);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Ne===ft?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(R,S){let B;return R?S===null||S===Ti||S===er?B=i.DEPTH24_STENCIL8:S===Sn?B=i.DEPTH32F_STENCIL8:S===$s&&(B=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ti||S===er?B=i.DEPTH_COMPONENT24:S===Sn?B=i.DEPTH_COMPONENT32F:S===$s&&(B=i.DEPTH_COMPONENT16),B}function w(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==Rt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function v(R){let S=R.target;S.removeEventListener("dispose",v),L(S),S.isVideoTexture&&u.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),M(S)}function L(R){let S=n.get(R);if(S.__webglInit===void 0)return;let B=R.source,V=d.get(B);if(V){let se=V[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(R),Object.keys(V).length===0&&d.delete(B)}n.remove(R)}function T(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let B=R.source,V=d.get(B);delete V[S.__cacheKey],a.memory.textures--}function M(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(S.__webglFramebuffer[V]))for(let se=0;se<S.__webglFramebuffer[V].length;se++)i.deleteFramebuffer(S.__webglFramebuffer[V][se]);else i.deleteFramebuffer(S.__webglFramebuffer[V]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[V])}else{if(Array.isArray(S.__webglFramebuffer))for(let V=0;V<S.__webglFramebuffer.length;V++)i.deleteFramebuffer(S.__webglFramebuffer[V]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let V=0;V<S.__webglColorRenderbuffer.length;V++)S.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[V]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=R.textures;for(let V=0,se=B.length;V<se;V++){let K=n.get(B[V]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[V])}n.remove(R)}let I=0;function N(){I=0}function H(){let R=I;return R>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function W(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let B=n.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let V=R.image;if(V===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{U(B,R,S);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function G(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){U(B,R,S);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function ce(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){U(B,R,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function J(R,S){let B=n.get(R);if(R.version>0&&B.__version!==R.version){j(B,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let F={[xn]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[Fs]:i.MIRRORED_REPEAT},z={[Bt]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Qs]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},ne={[$f]:i.NEVER,[rd]:i.ALWAYS,[ed]:i.LESS,[tu]:i.LEQUAL,[td]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Z(R,S){if(S.type===Sn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rt||S.magFilter===Qs||S.magFilter===is||S.magFilter===rn||S.minFilter===Rt||S.minFilter===Qs||S.minFilter===is||S.minFilter===rn)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,F[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,F[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,F[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,z[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,z[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bt||S.minFilter!==is&&S.minFilter!==rn||S.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(R,S){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",v));let V=S.source,se=d.get(V);se===void 0&&(se={},d.set(V,se));let K=W(S);if(K!==R.__cacheKey){se[K]===void 0&&(se[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[K].usedTimes++;let Ne=se[R.__cacheKey];Ne!==void 0&&(se[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&T(S)),R.__cacheKey=K,R.__webglTexture=se[K].texture}return B}function fe(R,S,B){return Math.floor(Math.floor(R/B)/S)}function ae(R,S,B,V){let K=R.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,V,S.data);else{K.sort((oe,ge)=>oe.start-ge.start);let Ne=0;for(let oe=1;oe<K.length;oe++){let ge=K[Ne],We=K[oe],Ve=ge.start+ge.count,Ee=fe(We.start,S.width,4),Ye=fe(ge.start,S.width,4);We.start<=Ve+1&&Ee===Ye&&fe(We.start+We.count-1,S.width,4)===Ee?ge.count=Math.max(ge.count,We.start+We.count-ge.start):(++Ne,K[Ne]=We)}K.length=Ne+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let oe=0,ge=K.length;oe<ge;oe++){let We=K[oe],Ve=Math.floor(We.start/4),Ee=Math.ceil(We.count/4),Ye=Ve%S.width,D=Math.floor(Ve/S.width),Se=Ee,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ye,D,Se,be,B,V,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function U(R,S,B){let V=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=i.TEXTURE_3D);let se=ie(R,S),K=S.source;t.bindTexture(V,R.__webglTexture,i.TEXTURE0+B);let Ne=n.get(K);if(K.version!==Ne.__version||se===!0){t.activeTexture(i.TEXTURE0+B);let ve=rt.getPrimaries(rt.workingColorSpace),Be=S.colorSpace===fi?null:rt.getPrimaries(S.colorSpace),De=S.colorSpace===fi||ve===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let oe=x(S.image,!1,s.maxTextureSize);oe=me(S,oe);let ge=r.convert(S.format,S.colorSpace),We=r.convert(S.type),Ve=b(S.internalFormat,ge,We,S.colorSpace,S.isVideoTexture);Z(V,S);let Ee,Ye=S.mipmaps,D=S.isVideoTexture!==!0,Se=Ne.__version===void 0||se===!0,be=K.dataReady,_e=w(S,oe);if(S.isDepthTexture)Ve=y(S.format===tr,S.type),Se&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ve,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,oe.width,oe.height,0,ge,We,null));else if(S.isDataTexture)if(Ye.length>0){D&&Se&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,Ye[0].width,Ye[0].height);for(let he=0,te=Ye.length;he<te;he++)Ee=Ye[he],D?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,ge,We,Ee.data):t.texImage2D(i.TEXTURE_2D,he,Ve,Ee.width,Ee.height,0,ge,We,Ee.data);S.generateMipmaps=!1}else D?(Se&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,oe.width,oe.height),be&&ae(S,oe,ge,We)):t.texImage2D(i.TEXTURE_2D,0,Ve,oe.width,oe.height,0,ge,We,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ve,Ye[0].width,Ye[0].height,oe.depth);for(let he=0,te=Ye.length;he<te;he++)if(Ee=Ye[he],S.format!==fn)if(ge!==null)if(D){if(be)if(S.layerUpdates.size>0){let Pe=lu(Ee.width,Ee.height,S.format,S.type);for(let Ze of S.layerUpdates){let yt=Ee.data.subarray(Ze*Pe/Ee.data.BYTES_PER_ELEMENT,(Ze+1)*Pe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ze,Ee.width,Ee.height,1,ge,yt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,oe.depth,ge,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ve,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,oe.depth,ge,We,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ve,Ee.width,Ee.height,oe.depth,0,ge,We,Ee.data)}else{D&&Se&&t.texStorage2D(i.TEXTURE_2D,_e,Ve,Ye[0].width,Ye[0].height);for(let he=0,te=Ye.length;he<te;he++)Ee=Ye[he],S.format!==fn?ge!==null?D?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,ge,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ve,Ee.width,Ee.height,0,Ee.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,ge,We,Ee.data):t.texImage2D(i.TEXTURE_2D,he,Ve,Ee.width,Ee.height,0,ge,We,Ee.data)}else if(S.isDataArrayTexture)if(D){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ve,oe.width,oe.height,oe.depth),be)if(S.layerUpdates.size>0){let he=lu(oe.width,oe.height,S.format,S.type);for(let te of S.layerUpdates){let Pe=oe.data.subarray(te*he/oe.data.BYTES_PER_ELEMENT,(te+1)*he/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,ge,We,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ge,We,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,oe.width,oe.height,oe.depth,0,ge,We,oe.data);else if(S.isData3DTexture)D?(Se&&t.texStorage3D(i.TEXTURE_3D,_e,Ve,oe.width,oe.height,oe.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ge,We,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,oe.width,oe.height,oe.depth,0,ge,We,oe.data);else if(S.isFramebufferTexture){if(Se)if(D)t.texStorage2D(i.TEXTURE_2D,_e,Ve,oe.width,oe.height);else{let he=oe.width,te=oe.height;for(let Pe=0;Pe<_e;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ve,he,te,0,ge,We,null),he>>=1,te>>=1}}else if(Ye.length>0){if(D&&Se){let he=we(Ye[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ve,he.width,he.height)}for(let he=0,te=Ye.length;he<te;he++)Ee=Ye[he],D?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ge,We,Ee):t.texImage2D(i.TEXTURE_2D,he,Ve,ge,We,Ee);S.generateMipmaps=!1}else if(D){if(Se){let he=we(oe);t.texStorage2D(i.TEXTURE_2D,_e,Ve,he.width,he.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,We,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,ge,We,oe);g(S)&&m(V),Ne.__version=K.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function j(R,S,B){if(S.image.length!==6)return;let V=ie(R,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let K=n.get(se);if(se.version!==K.__version||V===!0){t.activeTexture(i.TEXTURE0+B);let Ne=rt.getPrimaries(rt.workingColorSpace),ve=S.colorSpace===fi?null:rt.getPrimaries(S.colorSpace),Be=S.colorSpace===fi||Ne===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let te=0;te<6;te++)!De&&!oe?ge[te]=x(S.image[te],!0,s.maxCubemapSize):ge[te]=oe?S.image[te].image:S.image[te],ge[te]=me(S,ge[te]);let We=ge[0],Ve=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),Ye=b(S.internalFormat,Ve,Ee,S.colorSpace),D=S.isVideoTexture!==!0,Se=K.__version===void 0||V===!0,be=se.dataReady,_e=w(S,We);Z(i.TEXTURE_CUBE_MAP,S);let he;if(De){D&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ye,We.width,We.height);for(let te=0;te<6;te++){he=ge[te].mipmaps;for(let Pe=0;Pe<he.length;Pe++){let Ze=he[Pe];S.format!==fn?Ve!==null?D?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,Ze.width,Ze.height,Ve,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,Ye,Ze.width,Ze.height,0,Ze.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,Ze.width,Ze.height,Ve,Ee,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,Ye,Ze.width,Ze.height,0,Ve,Ee,Ze.data)}}}else{if(he=S.mipmaps,D&&Se){he.length>0&&_e++;let te=we(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ye,te.width,te.height)}for(let te=0;te<6;te++)if(oe){D?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ge[te].width,ge[te].height,Ve,Ee,ge[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ye,ge[te].width,ge[te].height,0,Ve,Ee,ge[te].data);for(let Pe=0;Pe<he.length;Pe++){let yt=he[Pe].image[te].image;D?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,yt.width,yt.height,Ve,Ee,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,Ye,yt.width,yt.height,0,Ve,Ee,yt.data)}}else{D?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve,Ee,ge[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ye,Ve,Ee,ge[te]);for(let Pe=0;Pe<he.length;Pe++){let Ze=he[Pe];D?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,Ve,Ee,Ze.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,Ye,Ve,Ee,Ze.image[te])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),K.__version=se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ee(R,S,B,V,se,K){let Ne=r.convert(B.format,B.colorSpace),ve=r.convert(B.type),Be=b(B.internalFormat,Ne,ve,B.colorSpace),De=n.get(S),oe=n.get(B);if(oe.__renderTarget=S,!De.__hasExternalTextures){let ge=Math.max(1,S.width>>K),We=Math.max(1,S.height>>K);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,K,Be,ge,We,S.depth,0,Ne,ve,null):t.texImage2D(se,K,Be,ge,We,0,Ne,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,se,oe.__webglTexture,0,de(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,se,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(R,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let V=S.depthTexture,se=V&&V.isDepthTexture?V.type:null,K=y(S.stencilBuffer,se),Ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=de(S);le(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,K,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,R)}else{let V=S.textures;for(let se=0;se<V.length;se++){let K=V[se],Ne=r.convert(K.format,K.colorSpace),ve=r.convert(K.type),Be=b(K.internalFormat,Ne,ve,K.colorSpace),De=de(S);B&&le(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Be,S.width,S.height):le(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Be,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Be,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(S.depthTexture);V.__renderTarget=S,(!V.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let se=V.__webglTexture,K=de(S);if(S.depthTexture.format===Ns)le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(S.depthTexture.format===tr)le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ze(R){let S=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let V=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),V){let se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,V.removeEventListener("dispose",se)};V.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=V}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let V=R.texture.mipmaps;V&&V.length>0?ye(S.__webglFramebuffer[0],R):ye(S.__webglFramebuffer,R)}else if(B){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]===void 0)S.__webglDepthbuffer[V]=i.createRenderbuffer(),xe(S.__webglDepthbuffer[V],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,K)}}else{let V=R.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),xe(S.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(R,S,B){let V=n.get(R);S!==void 0&&ee(V.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ze(R)}function Oe(R){let S=R.texture,B=n.get(R),V=n.get(S);R.addEventListener("dispose",C);let se=R.textures,K=R.isWebGLCubeRenderTarget===!0,Ne=se.length>1;if(Ne||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=S.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ve]=[];for(let Be=0;Be<S.mipmaps.length;Be++)B.__webglFramebuffer[ve][Be]=i.createFramebuffer()}else B.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ve=0;ve<S.mipmaps.length;ve++)B.__webglFramebuffer[ve]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let ve=0,Be=se.length;ve<Be;ve++){let De=n.get(se[ve]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&le(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ve=0;ve<se.length;ve++){let Be=se[ve];B.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ve]);let De=r.convert(Be.format,Be.colorSpace),oe=r.convert(Be.type),ge=b(Be.internalFormat,De,oe,Be.colorSpace,R.isXRRenderTarget===!0),We=de(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ge,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,B.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Z(i.TEXTURE_CUBE_MAP,S);for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)ee(B.__webglFramebuffer[ve][Be],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be);else ee(B.__webglFramebuffer[ve],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ve=0,Be=se.length;ve<Be;ve++){let De=se[ve],oe=n.get(De),ge=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,oe.__webglTexture),Z(ge,De),ee(B.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+ve,ge,0),g(De)&&m(ge)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,V.__webglTexture),Z(ve,S),S.mipmaps&&S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)ee(B.__webglFramebuffer[Be],R,S,i.COLOR_ATTACHMENT0,ve,Be);else ee(B.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ve,0);g(S)&&m(ve),t.unbindTexture()}R.depthBuffer&&ze(R)}function $(R){let S=R.textures;for(let B=0,V=S.length;B<V;B++){let se=S[B];if(g(se)){let K=_(R),Ne=n.get(se).__webglTexture;t.bindTexture(K,Ne),m(K),t.unbindTexture()}}}let E=[],Q=[];function ue(R){if(R.samples>0){if(le(R)===!1){let S=R.textures,B=R.width,V=R.height,se=i.COLOR_BUFFER_BIT,K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(R),ve=S.length>1;if(ve)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let De=0;De<S.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);let oe=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,B,V,0,0,B,V,se,i.NEAREST),c===!0&&(E.length=0,Q.length=0,E.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(E.push(K),Q.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,E))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);let oe=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function de(R){return Math.min(s.maxSamples,R.samples)}function le(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function me(R,S){let B=R.colorSpace,V=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==kt&&B!==fi&&(rt.getTransfer(B)===ft?(V!==fn||se!==Ln)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",B)),S}function we(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=ce,this.setTextureCube=J,this.rebindTextures=nt,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=le}function t3(i,e){function t(n,s=fi){let r,a=rt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===$l)return i.RGB;if(n===fn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===jo)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===ga||n===xa||n===ba||n===_a)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===$o||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===_c||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===Mc||n===Sc||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var n3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:n3,fragmentShader:i3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new vu,m={},_=t.getContextAttributes(),b=null,y=null,w=[],v=[],C=new re,L=null,T=new Ct;T.viewport=new at;let M=new Ct;M.viewport=new at;let I=[T,M],N=new Po,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let j=w[U];return j===void 0&&(j=new zs,w[U]=j),j.getTargetRaySpace()},this.getControllerGrip=function(U){let j=w[U];return j===void 0&&(j=new zs,w[U]=j),j.getGripSpace()},this.getHand=function(U){let j=w[U];return j===void 0&&(j=new zs,w[U]=j),j.getHandSpace()};function q(U){let j=v.indexOf(U.inputSource);if(j===-1)return;let ee=w[j];ee!==void 0&&(ee.update(U.inputSource,U.frame,l||a),ee.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ce);for(let U=0;U<w.length;U++){let j=v[U];j!==null&&(v[U]=null,w[U].disconnect(j))}H=null,W=null,g.reset();for(let U in m)delete m[U];e.setRenderTarget(b),f=null,d=null,h=null,s=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ce),_.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,xe=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?tr:Ns,xe=_.stencil?er:Ti);let ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new On(d.textureWidth,d.textureHeight,{format:fn,type:Ln,depthTexture:new Kr(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new On(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(U){for(let j=0;j<U.removed.length;j++){let ee=U.removed[j],xe=v.indexOf(ee);xe>=0&&(v[xe]=null,w[xe].disconnect(ee))}for(let j=0;j<U.added.length;j++){let ee=U.added[j],xe=v.indexOf(ee);if(xe===-1){for(let ze=0;ze<w.length;ze++)if(ze>=v.length){v.push(ee),xe=ze;break}else if(v[ze]===null){v[ze]=ee,xe=ze;break}if(xe===-1)break}let ye=w[xe];ye&&ye.connect(ee)}}let J=new P,F=new P;function z(U,j,ee){J.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(ee.matrixWorld);let xe=J.distanceTo(F),ye=j.projectionMatrix.elements,ze=ee.projectionMatrix.elements,nt=ye[14]/(ye[10]-1),Oe=ye[14]/(ye[10]+1),$=(ye[9]+1)/ye[5],E=(ye[9]-1)/ye[5],Q=(ye[8]-1)/ye[0],ue=(ze[8]+1)/ze[0],de=nt*Q,le=nt*ue,Te=xe/(-Q+ue),me=Te*-Q;if(j.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(me),U.translateZ(Te),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ye[10]===-1)U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let we=nt+Te,R=Oe+Te,S=de-me,B=le+(xe-me),V=$*Oe/R*we,se=E*Oe/R*we;U.projectionMatrix.makePerspective(S,B,V,se,we,R),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ne(U,j){j===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(j.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let j=U.near,ee=U.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),N.near=M.near=T.near=j,N.far=M.far=T.far=ee,(H!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,W=N.far),N.layers.mask=U.layers.mask|6,T.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let xe=U.parent,ye=N.cameras;ne(N,xe);for(let ze=0;ze<ye.length;ze++)ne(ye[ze],xe);ye.length===2?z(N,T,M):N.projectionMatrix.copy(T.projectionMatrix),Z(U,N,xe)};function Z(U,j,ee){ee===null?U.matrix.copy(j.matrixWorld):(U.matrix.copy(ee.matrixWorld),U.matrix.invert(),U.matrix.multiply(j.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Vi*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(U){c=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(U){return m[U]};let ie=null;function fe(U,j){if(u=j.getViewerPose(l||a),p=j,u!==null){let ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let xe=!1;ee.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let Oe=0;Oe<ee.length;Oe++){let $=ee[Oe],E=null;if(f!==null)E=f.getViewport($);else{let ue=h.getViewSubImage(d,$);E=ue.viewport,Oe===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let Q=I[Oe];Q===void 0&&(Q=new Ct,Q.layers.enable(Oe),Q.viewport=new at,I[Oe]=Q),Q.matrix.fromArray($.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray($.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(E.x,E.y,E.width,E.height),Oe===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(Q)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Oe=h.getDepthInformation(ee[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Oe=0;Oe<ee.length;Oe++){let $=ee[Oe].camera;if($){let E=m[$];E||(E=new Jr,m[$]=E);let Q=h.getCameraImage($);E.sourceTexture=Q}}}}for(let ee=0;ee<w.length;ee++){let xe=v[ee],ye=w[ee];xe!==null&&ye!==void 0&&ye.update(xe,j,l||a)}ie&&ie(U,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let ae=new kd;ae.setAnimationLoop(fe),this.setAnimationLoop=function(U){ie=U},this.dispose=function(){}}},os=new _n,s3=new Fe;function r3(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ru(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ht&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ht&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,os.copy(y),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(s3.makeRotationFromEuler(os)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ht&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a3(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let y=b.program;n.uniformBlockBinding(_,y)}function l(_,b){let y=s[_.id];y===void 0&&(p(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(_,w);let v=e.render.frame;r[_.id]!==v&&(d(_),r[_.id]=v)}function u(_){let b=h();_.__bindingPointIndex=b;let y=i.createBuffer(),w=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,C=y.length;v<C;v++){let L=Array.isArray(y[v])?y[v]:[y[v]];for(let T=0,M=L.length;T<M;T++){let I=L[T];if(f(I,v,T,w)===!0){let N=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],W=0;for(let q=0;q<H.length;q++){let G=H[q],ce=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+W,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,W),W+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,y,w){let v=_.value,C=b+"_"+y;if(w[C]===void 0)return typeof v=="number"||typeof v=="boolean"?w[C]=v:w[C]=v.clone(),!0;{let L=w[C];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return w[C]=v,!0}else if(L.equals(v)===!1)return L.copy(v),!0}return!1}function p(_){let b=_.uniforms,y=0,w=16;for(let C=0,L=b.length;C<L;C++){let T=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,I=T.length;M<I;M++){let N=T[M],H=Array.isArray(N.value)?N.value:[N.value];for(let W=0,q=H.length;W<q;W++){let G=H[W],ce=x(G),J=y%w,F=J%ce.boundary,z=J+F;y+=F,z!==0&&w-z<ce.storage&&(y+=w-z),N.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=ce.storage}}}let v=y%w;return v>0&&(y+=w-v),_.__size=y,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ue("WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var o3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),di=null;function c3(){return di===null&&(di=new ri(o3,32,32,jo,ss),di.minFilter=Rt,di.magFilter=Rt,di.wrapS=mn,di.wrapT=mn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Cc=class{constructor(e={}){let{canvas:t=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Set([Ko,Zo,Yo]),x=new Set([Ln,Ti,$s,er,Wo,Xo]),g=new Uint32Array(4),m=new Int32Array(4),_=null,b=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=ct;let L=0,T=0,M=null,I=-1,N=null,H=new at,W=new at,q=null,G=new Le(0),ce=0,J=t.width,F=t.height,z=1,ne=null,Z=null,ie=new at(0,0,J,F),fe=new at(0,0,J,F),ae=!1,U=new Gs,j=!1,ee=!1,xe=new Fe,ye=new P,ze=new at,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function $(){return M===null?z:1}let E=n;function Q(A,O){return t.getContext(A,O)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Io}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),E===null){let O="webgl2";if(E=Q(O,A),E===null)throw Q(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let ue,de,le,Te,me,we,R,S,B,V,se,K,Ne,ve,Be,De,oe,ge,We,Ve,Ee,Ye,D,Se;function be(){ue=new Tx(E),ue.init(),Ye=new t3(E,ue),de=new mx(E,ue,e,Ye),le=new $2(E,ue),de.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),Te=new Ex(E),me=new z2,we=new e3(E,ue,le,me,de,Ye,Te),R=new xx(v),S=new Sx(v),B=new Im(E),D=new dx(E,B),V=new wx(E,B,Te,D),se=new Rx(E,V,B,Te),We=new Cx(E,de,we),De=new gx(me),K=new k2(v,R,S,ue,de,D,De),Ne=new r3(v,me),ve=new V2,Be=new j2(ue),ge=new fx(v,R,S,le,se,f,c),oe=new J2(v,se,de),Se=new a3(E,Te,de,le),Ve=new px(E,ue,Te),Ee=new Ax(E,ue,Te),Te.programs=K.programs,v.capabilities=de,v.extensions=ue,v.properties=me,v.renderLists=ve,v.shadowMap=oe,v.state=le,v.info=Te}be();let _e=new Mu(v,E);this.xr=_e,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(J,F,!1))},this.getSize=function(A){return A.set(J,F)},this.setSize=function(A,O,X=!0){if(_e.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,F=O,t.width=Math.floor(A*z),t.height=Math.floor(O*z),X===!0&&(t.style.width=A+"px",t.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(J*z,F*z).floor()},this.setDrawingBufferSize=function(A,O,X){J=A,F=O,z=X,t.width=Math.floor(A*X),t.height=Math.floor(O*X),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,O,X,Y){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,O,X,Y),le.viewport(H.copy(ie).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,O,X,Y){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,O,X,Y),le.scissor(W.copy(fe).multiplyScalar(z).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){le.setScissorTest(ae=A)},this.setOpaqueSort=function(A){ne=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,X=!0){let Y=0;if(A){let k=!1;if(M!==null){let pe=M.texture.format;k=p.has(pe)}if(k){let pe=M.texture.type,Ae=x.has(pe),Ie=ge.getClearColor(),Ce=ge.getClearAlpha(),Ge=Ie.r,Xe=Ie.g,ke=Ie.b;Ae?(g[0]=Ge,g[1]=Xe,g[2]=ke,g[3]=Ce,E.clearBufferuiv(E.COLOR,0,g)):(m[0]=Ge,m[1]=Xe,m[2]=ke,m[3]=Ce,E.clearBufferiv(E.COLOR,0,m))}else Y|=E.COLOR_BUFFER_BIT}O&&(Y|=E.DEPTH_BUFFER_BIT),X&&(Y|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),ge.dispose(),ve.dispose(),Be.dispose(),me.dispose(),R.dispose(),S.dispose(),se.dispose(),D.dispose(),Se.dispose(),K.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Mh),_e.removeEventListener("sessionend",Sh),Ii.stop()};function he(A){A.preventDefault(),Or("WebGLRenderer: Context Lost."),C=!0}function te(){Or("WebGLRenderer: Context Restored."),C=!1;let A=Te.autoReset,O=oe.enabled,X=oe.autoUpdate,Y=oe.needsUpdate,k=oe.type;be(),Te.autoReset=A,oe.enabled=O,oe.autoUpdate=X,oe.needsUpdate=Y,oe.type=k}function Pe(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){let O=A.target;O.removeEventListener("dispose",Ze),yt(O)}function yt(A){dt(A),me.remove(A)}function dt(A){let O=me.get(A).programs;O!==void 0&&(O.forEach(function(X){K.releaseProgram(X)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,X,Y,k,pe){O===null&&(O=nt);let Ae=k.isMesh&&k.matrixWorld.determinant()<0,Ie=ep(A,O,X,Y,k);le.setMaterial(Y,Ae);let Ce=X.index,Ge=1;if(Y.wireframe===!0){if(Ce=V.getWireframeAttribute(X),Ce===void 0)return;Ge=2}let Xe=X.drawRange,ke=X.attributes.position,st=Xe.start*Ge,pt=(Xe.start+Xe.count)*Ge;pe!==null&&(st=Math.max(st,pe.start*Ge),pt=Math.min(pt,(pe.start+pe.count)*Ge)),Ce!==null?(st=Math.max(st,0),pt=Math.min(pt,Ce.count)):ke!=null&&(st=Math.max(st,0),pt=Math.min(pt,ke.count));let Tt=pt-st;if(Tt<0||Tt===1/0)return;D.setup(k,Y,Ie,X,Ce);let wt,gt=Ve;if(Ce!==null&&(wt=B.get(Ce),gt=Ee,gt.setIndex(wt)),k.isMesh)Y.wireframe===!0?(le.setLineWidth(Y.wireframeLinewidth*$()),gt.setMode(E.LINES)):gt.setMode(E.TRIANGLES);else if(k.isLine){let He=Y.linewidth;He===void 0&&(He=1),le.setLineWidth(He*$()),k.isLineSegments?gt.setMode(E.LINES):k.isLineLoop?gt.setMode(E.LINE_LOOP):gt.setMode(E.LINE_STRIP)}else k.isPoints?gt.setMode(E.POINTS):k.isSprite&&gt.setMode(E.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Bs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let He=k._multiDrawStarts,vt=k._multiDrawCounts,lt=k._multiDrawCount,an=Ce?B.get(Ce).bytesPerElement:1,ps=me.get(Y).currentProgram.getUniforms();for(let on=0;on<lt;on++)ps.setValue(E,"_gl_DrawID",on),gt.render(He[on]/an,vt[on])}else if(k.isInstancedMesh)gt.renderInstances(st,Tt,k.count);else if(X.isInstancedBufferGeometry){let He=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,vt=Math.min(X.instanceCount,He);gt.renderInstances(st,Tt,vt)}else gt.render(st,Tt)};function Fn(A,O,X){A.transparent===!0&&A.side===ut&&A.forceSinglePass===!1?(A.side=Ht,A.needsUpdate=!0,Ia(A,O,X),A.side=Jt,A.needsUpdate=!0,Ia(A,O,X),A.side=ut):Ia(A,O,X)}this.compile=function(A,O,X=null){X===null&&(X=A),b=Be.get(X),b.init(O),w.push(b),X.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),A!==X&&A.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights();let Y=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let pe=k.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let Ie=pe[Ae];Fn(Ie,X,k),Y.add(Ie)}else Fn(pe,X,k),Y.add(pe)}),b=w.pop(),Y},this.compileAsync=function(A,O,X=null){let Y=this.compile(A,O,X);return new Promise(k=>{function pe(){if(Y.forEach(function(Ae){me.get(Ae).currentProgram.isReady()&&Y.delete(Ae)}),Y.size===0){k(A);return}setTimeout(pe,10)}ue.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let An=null;function $0(A){An&&An(A)}function Mh(){Ii.stop()}function Sh(){Ii.start()}let Ii=new kd;Ii.setAnimationLoop($0),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(A){An=A,_e.setAnimationLoop(A),A===null?Ii.stop():Ii.start()},_e.addEventListener("sessionstart",Mh),_e.addEventListener("sessionend",Sh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(O),O=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,M),b=Be.get(A,w.length),b.init(O),w.push(b),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),U.setFromProjectionMatrix(xe,In,O.reversedDepth),ee=this.localClippingEnabled,j=De.init(this.clippingPlanes,ee),_=ve.get(A,y.length),_.init(),y.push(_),_e.enabled===!0&&_e.isPresenting===!0){let pe=v.xr.getDepthSensingMesh();pe!==null&&Zc(pe,O,-1/0,v.sortObjects)}Zc(A,O,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(ne,Z),Oe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Oe&&ge.addToRenderList(_,A),this.info.render.frame++,j===!0&&De.beginShadows();let X=b.state.shadowsArray;oe.render(X,A,O),j===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=_.opaque,k=_.transmissive;if(b.setupLights(),O.isArrayCamera){let pe=O.cameras;if(k.length>0)for(let Ae=0,Ie=pe.length;Ae<Ie;Ae++){let Ce=pe[Ae];wh(Y,k,A,Ce)}Oe&&ge.render(A);for(let Ae=0,Ie=pe.length;Ae<Ie;Ae++){let Ce=pe[Ae];Th(_,A,Ce,Ce.viewport)}}else k.length>0&&wh(Y,k,A,O),Oe&&ge.render(A),Th(_,A,O);M!==null&&T===0&&(we.updateMultisampleRenderTarget(M),we.updateRenderTargetMipmap(M)),A.isScene===!0&&A.onAfterRender(v,A,O),D.resetDefaultState(),I=-1,N=null,w.pop(),w.length>0?(b=w[w.length-1],j===!0&&De.setGlobalState(v.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function Zc(A,O,X,Y){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||U.intersectsSprite(A)){Y&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);let Ae=se.update(A),Ie=A.material;Ie.visible&&_.push(A,Ae,Ie,X,ze.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||U.intersectsObject(A))){let Ae=se.update(A),Ie=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ze.copy(Ae.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(Ie)){let Ce=Ae.groups;for(let Ge=0,Xe=Ce.length;Ge<Xe;Ge++){let ke=Ce[Ge],st=Ie[ke.materialIndex];st&&st.visible&&_.push(A,Ae,st,X,ze.z,ke)}}else Ie.visible&&_.push(A,Ae,Ie,X,ze.z,null)}}let pe=A.children;for(let Ae=0,Ie=pe.length;Ae<Ie;Ae++)Zc(pe[Ae],O,X,Y)}function Th(A,O,X,Y){let{opaque:k,transmissive:pe,transparent:Ae}=A;b.setupLightsView(X),j===!0&&De.setGlobalState(v.clippingPlanes,X),Y&&le.viewport(H.copy(Y)),k.length>0&&Pa(k,O,X),pe.length>0&&Pa(pe,O,X),Ae.length>0&&Pa(Ae,O,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function wh(A,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[Y.id]===void 0&&(b.state.transmissionRenderTarget[Y.id]=new On(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?ss:Ln,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let pe=b.state.transmissionRenderTarget[Y.id],Ae=Y.viewport||H;pe.setSize(Ae.z*v.transmissionResolutionScale,Ae.w*v.transmissionResolutionScale);let Ie=v.getRenderTarget(),Ce=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(G),ce=v.getClearAlpha(),ce<1&&v.setClearColor(16777215,.5),v.clear(),Oe&&ge.render(X);let Xe=v.toneMapping;v.toneMapping=hi;let ke=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),j===!0&&De.setGlobalState(v.clippingPlanes,Y),Pa(A,X,Y),we.updateMultisampleRenderTarget(pe),we.updateRenderTargetMipmap(pe),ue.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Tt=O.length;pt<Tt;pt++){let wt=O[pt],{object:gt,geometry:He,material:vt,group:lt}=wt;if(vt.side===ut&&gt.layers.test(Y.layers)){let an=vt.side;vt.side=Ht,vt.needsUpdate=!0,Ah(gt,X,Y,He,vt,lt),vt.side=an,vt.needsUpdate=!0,st=!0}}st===!0&&(we.updateMultisampleRenderTarget(pe),we.updateRenderTargetMipmap(pe))}v.setRenderTarget(Ie,Ce,Ge),v.setClearColor(G,ce),ke!==void 0&&(Y.viewport=ke),v.toneMapping=Xe}function Pa(A,O,X){let Y=O.isScene===!0?O.overrideMaterial:null;for(let k=0,pe=A.length;k<pe;k++){let Ae=A[k],{object:Ie,geometry:Ce,group:Ge}=Ae,Xe=Ae.material;Xe.allowOverride===!0&&Y!==null&&(Xe=Y),Ie.layers.test(X.layers)&&Ah(Ie,O,X,Ce,Xe,Ge)}}function Ah(A,O,X,Y,k,pe){A.onBeforeRender(v,O,X,Y,k,pe),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(v,O,X,Y,A,pe),k.transparent===!0&&k.side===ut&&k.forceSinglePass===!1?(k.side=Ht,k.needsUpdate=!0,v.renderBufferDirect(X,O,Y,k,A,pe),k.side=Jt,k.needsUpdate=!0,v.renderBufferDirect(X,O,Y,k,A,pe),k.side=ut):v.renderBufferDirect(X,O,Y,k,A,pe),A.onAfterRender(v,O,X,Y,k,pe)}function Ia(A,O,X){O.isScene!==!0&&(O=nt);let Y=me.get(A),k=b.state.lights,pe=b.state.shadowsArray,Ae=k.state.version,Ie=K.getParameters(A,k.state,pe,O,X),Ce=K.getProgramCacheKey(Ie),Ge=Y.programs;Y.environment=A.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(A.isMeshStandardMaterial?S:R).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Ze),Ge=new Map,Y.programs=Ge);let Xe=Ge.get(Ce);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===Ae)return Ch(A,Ie),Xe}else Ie.uniforms=K.getUniforms(A),A.onBeforeCompile(Ie,v),Xe=K.acquireProgram(Ie,Ce),Ge.set(Ce,Xe),Y.uniforms=Ie.uniforms;let ke=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=De.uniform),Ch(A,Ie),Y.needsLights=np(A),Y.lightsStateVersion=Ae,Y.needsLights&&(ke.ambientLightColor.value=k.state.ambient,ke.lightProbe.value=k.state.probe,ke.directionalLights.value=k.state.directional,ke.directionalLightShadows.value=k.state.directionalShadow,ke.spotLights.value=k.state.spot,ke.spotLightShadows.value=k.state.spotShadow,ke.rectAreaLights.value=k.state.rectArea,ke.ltc_1.value=k.state.rectAreaLTC1,ke.ltc_2.value=k.state.rectAreaLTC2,ke.pointLights.value=k.state.point,ke.pointLightShadows.value=k.state.pointShadow,ke.hemisphereLights.value=k.state.hemi,ke.directionalShadowMap.value=k.state.directionalShadowMap,ke.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ke.spotShadowMap.value=k.state.spotShadowMap,ke.spotLightMatrix.value=k.state.spotLightMatrix,ke.spotLightMap.value=k.state.spotLightMap,ke.pointShadowMap.value=k.state.pointShadowMap,ke.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Xe,Y.uniformsList=null,Xe}function Eh(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=sr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Ch(A,O){let X=me.get(A);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function ep(A,O,X,Y,k){O.isScene!==!0&&(O=nt),we.resetTextureUnits();let pe=O.fog,Ae=Y.isMeshStandardMaterial?O.environment:null,Ie=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:kt,Ce=(Y.isMeshStandardMaterial?S:R).get(Y.envMap||Ae),Ge=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!X.morphAttributes.position,st=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color,Tt=hi;Y.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=wt!==void 0?wt.length:0,He=me.get(Y),vt=b.state.lights;if(j===!0&&(ee===!0||A!==N)){let Zt=A===N&&Y.id===I;De.setState(Y,A,Zt)}let lt=!1;Y.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==Ie||k.isBatchedMesh&&He.batching===!1||!k.isBatchedMesh&&He.batching===!0||k.isBatchedMesh&&He.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&He.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&He.instancing===!1||!k.isInstancedMesh&&He.instancing===!0||k.isSkinnedMesh&&He.skinning===!1||!k.isSkinnedMesh&&He.skinning===!0||k.isInstancedMesh&&He.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&He.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&He.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&He.instancingMorph===!1&&k.morphTexture!==null||He.envMap!==Ce||Y.fog===!0&&He.fog!==pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==De.numPlanes||He.numIntersection!==De.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==Xe||He.morphTargets!==ke||He.morphNormals!==st||He.morphColors!==pt||He.toneMapping!==Tt||He.morphTargetsCount!==gt)&&(lt=!0):(lt=!0,He.__version=Y.version);let an=He.currentProgram;lt===!0&&(an=Ia(Y,O,k));let ps=!1,on=!1,br=!1,Mt=an.getUniforms(),$t=He.uniforms;if(le.useProgram(an.program)&&(ps=!0,on=!0,br=!0),Y.id!==I&&(I=Y.id,on=!0),ps||N!==A){le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(E,"projectionMatrix",A.projectionMatrix),Mt.setValue(E,"viewMatrix",A.matrixWorldInverse);let en=Mt.map.cameraPosition;en!==void 0&&en.setValue(E,ye.setFromMatrixPosition(A.matrixWorld)),de.logarithmicDepthBuffer&&Mt.setValue(E,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(E,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,on=!0,br=!0)}if(k.isSkinnedMesh){Mt.setOptional(E,k,"bindMatrix"),Mt.setOptional(E,k,"bindMatrixInverse");let Zt=k.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Mt.setValue(E,"boneTexture",Zt.boneTexture,we))}k.isBatchedMesh&&(Mt.setOptional(E,k,"batchingTexture"),Mt.setValue(E,"batchingTexture",k._matricesTexture,we),Mt.setOptional(E,k,"batchingIdTexture"),Mt.setValue(E,"batchingIdTexture",k._indirectTexture,we),Mt.setOptional(E,k,"batchingColorTexture"),k._colorsTexture!==null&&Mt.setValue(E,"batchingColorTexture",k._colorsTexture,we));let dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&We.update(k,X,an),(on||He.receiveShadow!==k.receiveShadow)&&(He.receiveShadow=k.receiveShadow,Mt.setValue(E,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($t.envMap.value=Ce,$t.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&($t.envMapIntensity.value=O.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=c3()),on&&(Mt.setValue(E,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&tp($t,br),pe&&Y.fog===!0&&Ne.refreshFogUniforms($t,pe),Ne.refreshMaterialUniforms($t,Y,z,F,b.state.transmissionRenderTarget[A.id]),sr.upload(E,Eh(He),$t,we)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sr.upload(E,Eh(He),$t,we),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(E,"center",k.center),Mt.setValue(E,"modelViewMatrix",k.modelViewMatrix),Mt.setValue(E,"normalMatrix",k.normalMatrix),Mt.setValue(E,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Zt=Y.uniformsGroups;for(let en=0,Kc=Zt.length;en<Kc;en++){let Li=Zt[en];Se.update(Li,an),Se.bind(Li,an)}}return an}function tp(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function np(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(A,O,X){let Y=me.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),me.get(A.texture).__webglTexture=O,me.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let X=me.get(A);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};let ip=E.createFramebuffer();this.setRenderTarget=function(A,O=0,X=0){M=A,L=O,T=X;let Y=!0,k=null,pe=!1,Ae=!1;if(A){let Ce=me.get(A);if(Ce.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(E.FRAMEBUFFER,null),Y=!1;else if(Ce.__webglFramebuffer===void 0)we.setupRenderTarget(A);else if(Ce.__hasExternalTextures)we.rebindTextures(A,me.get(A.texture).__webglTexture,me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&me.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);let Xe=me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?k=Xe[O][X]:k=Xe[O],pe=!0):A.samples>0&&we.useMultisampledRTT(A)===!1?k=me.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[X]:k=Xe,H.copy(A.viewport),W.copy(A.scissor),q=A.scissorTest}else H.copy(ie).multiplyScalar(z).floor(),W.copy(fe).multiplyScalar(z).floor(),q=ae;if(X!==0&&(k=ip),le.bindFramebuffer(E.FRAMEBUFFER,k)&&Y&&le.drawBuffers(A,k),le.viewport(H),le.scissor(W),le.setScissorTest(q),pe){let Ce=me.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,X)}else if(Ae){let Ce=O;for(let Ge=0;Ge<A.textures.length;Ge++){let Xe=me.get(A.textures[Ge]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ge,Xe.__webglTexture,X,Ce)}}else if(A!==null&&X!==0){let Ce=me.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,X)}I=-1},this.readRenderTargetPixels=function(A,O,X,Y,k,pe,Ae,Ie=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){le.bindFramebuffer(E.FRAMEBUFFER,Ce);try{let Ge=A.textures[Ie],Xe=Ge.format,ke=Ge.type;if(!de.textureFormatReadable(Xe)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(ke)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Y&&X>=0&&X<=A.height-k&&(A.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ie),E.readPixels(O,X,Y,k,Ye.convert(Xe),Ye.convert(ke),pe))}finally{let Ge=M!==null?me.get(M).__webglFramebuffer:null;le.bindFramebuffer(E.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,O,X,Y,k,pe,Ae,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(O>=0&&O<=A.width-Y&&X>=0&&X<=A.height-k){le.bindFramebuffer(E.FRAMEBUFFER,Ce);let Ge=A.textures[Ie],Xe=Ge.format,ke=Ge.type;if(!de.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,st),E.bufferData(E.PIXEL_PACK_BUFFER,pe.byteLength,E.STREAM_READ),A.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ie),E.readPixels(O,X,Y,k,Ye.convert(Xe),Ye.convert(ke),0);let pt=M!==null?me.get(M).__webglFramebuffer:null;le.bindFramebuffer(E.FRAMEBUFFER,pt);let Tt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await od(E,Tt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,st),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,pe),E.deleteBuffer(st),E.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,X=0){let Y=Math.pow(2,-X),k=Math.floor(A.image.width*Y),pe=Math.floor(A.image.height*Y),Ae=O!==null?O.x:0,Ie=O!==null?O.y:0;we.setTexture2D(A,0),E.copyTexSubImage2D(E.TEXTURE_2D,X,0,0,Ae,Ie,k,pe),le.unbindTexture()};let sp=E.createFramebuffer(),rp=E.createFramebuffer();this.copyTextureToTexture=function(A,O,X=null,Y=null,k=0,pe=null){pe===null&&(k!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=k,k=0):pe=0);let Ae,Ie,Ce,Ge,Xe,ke,st,pt,Tt,wt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(X!==null)Ae=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,Xe=X.min.y,ke=X.isBox3?X.min.z:0;else{let dn=Math.pow(2,-k);Ae=Math.floor(wt.width*dn),Ie=Math.floor(wt.height*dn),A.isDataArrayTexture?Ce=wt.depth:A.isData3DTexture?Ce=Math.floor(wt.depth*dn):Ce=1,Ge=0,Xe=0,ke=0}Y!==null?(st=Y.x,pt=Y.y,Tt=Y.z):(st=0,pt=0,Tt=0);let gt=Ye.convert(O.format),He=Ye.convert(O.type),vt;O.isData3DTexture?(we.setTexture3D(O,0),vt=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(we.setTexture2DArray(O,0),vt=E.TEXTURE_2D_ARRAY):(we.setTexture2D(O,0),vt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);let lt=E.getParameter(E.UNPACK_ROW_LENGTH),an=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ps=E.getParameter(E.UNPACK_SKIP_PIXELS),on=E.getParameter(E.UNPACK_SKIP_ROWS),br=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,wt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,wt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ge),E.pixelStorei(E.UNPACK_SKIP_ROWS,Xe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ke);let Mt=A.isDataArrayTexture||A.isData3DTexture,$t=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let dn=me.get(A),Zt=me.get(O),en=me.get(dn.__renderTarget),Kc=me.get(Zt.__renderTarget);le.bindFramebuffer(E.READ_FRAMEBUFFER,en.__webglFramebuffer),le.bindFramebuffer(E.DRAW_FRAMEBUFFER,Kc.__webglFramebuffer);for(let Li=0;Li<Ce;Li++)Mt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.get(A).__webglTexture,k,ke+Li),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.get(O).__webglTexture,pe,Tt+Li)),E.blitFramebuffer(Ge,Xe,Ae,Ie,st,pt,Ae,Ie,E.DEPTH_BUFFER_BIT,E.NEAREST);le.bindFramebuffer(E.READ_FRAMEBUFFER,null),le.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||me.has(A)){let dn=me.get(A),Zt=me.get(O);le.bindFramebuffer(E.READ_FRAMEBUFFER,sp),le.bindFramebuffer(E.DRAW_FRAMEBUFFER,rp);for(let en=0;en<Ce;en++)Mt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,dn.__webglTexture,k,ke+en):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,dn.__webglTexture,k),$t?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Zt.__webglTexture,pe,Tt+en):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Zt.__webglTexture,pe),k!==0?E.blitFramebuffer(Ge,Xe,Ae,Ie,st,pt,Ae,Ie,E.COLOR_BUFFER_BIT,E.NEAREST):$t?E.copyTexSubImage3D(vt,pe,st,pt,Tt+en,Ge,Xe,Ae,Ie):E.copyTexSubImage2D(vt,pe,st,pt,Ge,Xe,Ae,Ie);le.bindFramebuffer(E.READ_FRAMEBUFFER,null),le.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else $t?A.isDataTexture||A.isData3DTexture?E.texSubImage3D(vt,pe,st,pt,Tt,Ae,Ie,Ce,gt,He,wt.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(vt,pe,st,pt,Tt,Ae,Ie,Ce,gt,wt.data):E.texSubImage3D(vt,pe,st,pt,Tt,Ae,Ie,Ce,gt,He,wt):A.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,pe,st,pt,Ae,Ie,gt,He,wt.data):A.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,pe,st,pt,wt.width,wt.height,gt,wt.data):E.texSubImage2D(E.TEXTURE_2D,pe,st,pt,Ae,Ie,gt,He,wt);E.pixelStorei(E.UNPACK_ROW_LENGTH,lt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,an),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ps),E.pixelStorei(E.UNPACK_SKIP_ROWS,on),E.pixelStorei(E.UNPACK_SKIP_IMAGES,br),pe===0&&O.generateMipmaps&&E.generateMipmap(vt),le.unbindTexture()},this.initRenderTarget=function(A){me.get(A).__webglFramebuffer===void 0&&we.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?we.setTextureCube(A,0):A.isData3DTexture?we.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?we.setTexture2DArray(A,0):we.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){L=0,T=0,M=null,le.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Ic=class extends Wi{constructor(){super();let e=new Qt;e.deleteAttribute("uv");let t=new ot({side:Ht}),n=new ot,s=new Qi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Re(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new qi(e,n,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Re(e,or(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Re(e,or(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Re(e,or(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Re(e,or(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Re(e,or(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Re(e,or(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function or(i){return new aa({color:0,emissive:16777215,emissiveIntensity:i})}function Ut(i,e,t){let n=i?.geometry;if(n?.index?.count!==3*e)return!1;let s=n.index.clone(),r=s.array;for(let[a,...o]of t){let c=[];for(let h=0;h<o.length;h+=2){let d=o[h]*3,f=o[h+1]*3;if(a)for(let p=d;p<f;p++)c.push(r[p]);r.fill(0,d,f)}if(!a)continue;let l=new et;for(let[h,d]of Object.entries(n.attributes))l.setAttribute(h,d);let u=new Re(l.setIndex(c),a);u.name=a.name,i.add(u)}return n.setIndex(s),!0}function Wd(i){let e=a=>i.getObjectByName("Object_"+a),t=e(23);if(t?.geometry.index?.count===4738*3){let a=t.material;a.color.set(2634560),a.transparent=!0,a.opacity=.34,a.depthWrite=!1,a.metalness=.16,a.roughness=.18,a.side=ut,a.forceSinglePass=!0,a.alphaTest=0,t.renderOrder=2}let n=e(5);if(n&&n.geometry.index.count===960){let a=new ot({name:"ShiftSteel",color:14804456,roughness:.215,metalness:.85});n.material=a,Ut(e(15),14098,[[a,1344,1400]]),Ut(e(16),13466,[[a,5188,5701,11160,11250]])}let s=e(9)?.geometry;if(s?.index.count!==34533||s.index.array[10265*3]!==9105)return;let r=s.index.clone();for(let[a,o]of[[9544,9572],[10265,10267],[10271,10279],[11162,11164],[11168,11176]])r.array.fill(0,a*3,o*3);r.array.set([9634,9632,9104,9634,9104,9107,9107,9104,9103,9107,9103,9108],9544*3),s.setIndex(r)}var l3={rim:`
  float mask=1.-smoothstep(25.,32.,max(abs(uv.x-511.),abs(uv.y-463.)));
  vec2 clean=vec2(511.,507.);
 `,pad:`
  vec2 delta=abs(uv-vec2(349.,595.));
  float mask=(1.-smoothstep(24.,37.,delta.x))*(1.-smoothstep(47.,61.,delta.y));
  vec2 clean=vec2(381.-.004*delta.x*delta.x,uv.y);
 `,horn:`
  vec2 d=uv.y>680.?uv-vec2(500.,782.):uv-vec2(504.,526.);
  vec2 r=uv.y>680.?vec2(64.):vec2(63.,53.);
  float mask=1.-smoothstep(.85,1.03,length(d/r));
  vec2 clean=vec2(503.,416.)+d*vec2(.87,.46);
 `};function Su(i,e){!i.map||i.userData.plainSurface||(i.userData.plainSurface=e,i.customProgramCacheKey=()=>"plain-"+e,i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("void main() {",`
   vec4 plainSample(sampler2D atlas,vec2 coord){
    vec2 uv=coord*1024.;
    ${l3[e]}
    vec4 original=texture2D(atlas,coord);
    vec2 dx=dFdx(coord),dy=dFdy(coord);
    if(mask<=0.)return original;
    // Preserve the incoming mip footprint across the patch boundary.
    vec4 detail=textureGrad(atlas,clean/1024.,dx,dy);
    return mix(original,detail,mask);
   }
   void main() {`);for(let n of["map","roughnessmap","metalnessmap","aomap"]){let s=n+"_fragment";t.fragmentShader=t.fragmentShader.replace("#include <"+s+">",Ke[s].replace("texture2D(","plainSample("))}})}function u3(i,e){let t=i.geometry;if(t.index?.count!==7832*3)return;let n=Array.from(t.index.array),{position:s,normal:r}=t.attributes,a=new qe().setFromMatrix4(i.matrixWorld).transpose(),o=new P;for(let c of[[3195,3494,3495,3503,1307,1308,1306,1291,989],[1005,1290,1007,1300,1299,1298,1296,3488,3497,3499,3491,3492,3493,3198]]){let l=Math.floor(c.length/2),u=[...c.slice(l),...c.slice(0,l)];for(let h=1;h<u.length-1;h++)n.push(u[0],u[h+1],u[h])}for(let c=0;c<s.count;c++)o.fromBufferAttribute(s,c).applyMatrix4(i.matrixWorld).multiplyScalar(490/e),!(Math.abs(o.x)>20||o.z<232||o.y<88.6||o.y>100.95)&&(o.set(.00375*o.x,.436-.021*Math.max(0,94.3-o.y)-.008*Math.max(0,o.y-97),1).applyMatrix3(a).normalize(),r.setXYZ(c,o.x,o.y,o.z));r.needsUpdate=!0,t.setIndex(n)}function h3(i,e){let{position:t,normal:n}=i.geometry.attributes,s=new qe().setFromMatrix4(i.matrixWorld).transpose(),r=new P;for(let a=0;a<t.count;a++)r.fromBufferAttribute(t,a).applyMatrix4(i.matrixWorld).multiplyScalar(490/e),!(Math.abs(r.x)<107)&&(r.set(Math.sign(r.x),.018*(r.y-40.44),.018*(r.z-(r.z>0?148.5:-172.4))).applyMatrix3(s).normalize(),n.setXYZ(a,r.x,r.y,r.z));n.needsUpdate=!0}function Xd(i,e,t){let n=i.name;e==="porsche-959"&&(i.userData.garageSlot===14&&(i.material.normalMap=null),i.userData.garageSlot===16&&(i.visible=!1)),e==="bugatti-chiron"&&(n==="Engine_Logo_0"&&(i.visible=!1),n==="Engine_Silver_0"&&Ut(i,560,[[null,224,560]]),/^Wheel-.._Rims_0$/.test(n)&&Su(i.material,"rim")),e==="lamborghini-revuelto"&&(/(^|_)Logo_/.test(n)&&(i.visible=!1),n==="Steering_wheel_Steering_wheel_0"&&Su(i.material,"pad")),e==="jaguar-xj220"&&n==="Object_58"&&Su(i.material,"horn"),e==="pagani-zonda-c12"&&(n==="chrome_chrome_0"&&Ut(i,13870,[[null,651,733,1167,1176]]),n==="Plastic_plastic_0"&&Ut(i,34210,[[null,2087,2127]])),e==="fiat-500-2016"&&(/Logo|LicensePlateText/.test(n)&&(i.visible=!1),n==="CarPaint_Body_0"&&u3(i,t),n==="MetalLight_SpokeRimAndDisc_0"&&i.geometry.index?.count===2172*3&&h3(i,t),n==="PlasticBlack_FrontMaskInside_0"&&Ut(i,1637,[[null,675,682,729,815,1497,1504,1547,1637]])&&i.geometry.index.array.set([874,410,405,874,611,410,611,469,410,611,924,469],675*3))}var Sa=new P;function Tn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Sa.copy(e),Sa[n]=0,Sa.normalize();let l=.5*a/(a+o),u=1-Sa.angleTo(i)/c;return Math.sign(Sa[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Ai=class i extends Qt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new P,g=.5/a;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=Tn(x,l,"z","y",r,n),f[_+1]=1-Tn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[_+0]=1-Tn(x,l,"z","y",r,n),f[_+1]=1-Tn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[_+0]=1-Tn(x,l,"x","z",r,e),f[_+1]=Tn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Tn(x,l,"x","z",r,e),f[_+1]=1-Tn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Tn(x,l,"x","y",r,e),f[_+1]=1-Tn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[_+0]=Tn(x,l,"x","y",r,e),f[_+1]=1-Tn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Ei(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new et,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=qd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=qd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function qd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new $e(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Tu(i,e){if(e===eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===nr||e===ya){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===nr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function wu(i){let e=[],t=[];function n(o,c,l,u=56){let h=new ai(l.map(([d,f])=>new re(d,f)),u);s(o,c,h.rotateZ(-Math.PI/2))}function s(o,c,l){let u=l.index?l.toNonIndexed():l,h=new Le(c),d=new Float32Array(u.attributes.position.count*3);for(let f=0;f<d.length;f+=3)h.toArray(d,f);u.setAttribute("color",new $e(d,3)),o.push(u)}let r=i;n(e,2237738,[[21.5,-10.5],[27,-11.6],[32,-10.6],[34,-9],[r,-7],[r,7],[34,9],[33,10.4],[28,11.6],[25,11.7],[22,11],[21.5,10],[21.5,-10.5]]);for(let o of[-5,0,5])n(e,790549,[[r+.03,o-.45],[r+.03,o+.45]]);n(e,1382172,[[23.4,11.4],[24,11.8],[24.4,11.6]]),n(t,3290684,[[19,10],[19,-10],[22,-10],[22,10],[19,10]]),n(t,10001567,[[0,3],[16.7,3],[17.4,3.8],[17.4,5],[16.7,5.4],[0,5.4]]),n(t,14080478,[[19,9],[20.4,10.8],[20.6,11.55],[22.6,11.55],[23,11],[22.6,10.4],[22,9]]),n(t,11712187,[[0,6],[7.6,6],[8.4,9],[7.4,10.35],[4,10.55],[0,10.55]],40),n(t,3554887,[[0,10.55],[3.4,10.55],[3.4,10.9],[0,10.9]],30),n(t,10923188,[[0,11.1],[2.9,11.1],[3.1,10.95],[0,10.95]],30);for(let o=0;o<5;o++){let c=o*Math.PI*2/5,l=(u,h,d,f)=>s(t,d,new Pt(h,h,.6,f).rotateZ(Math.PI/2).translate(u,5.75,0).rotateX(c));l(10.3,1.32,2698546,12),l(10.46,.81,7436160,6);for(let u of[-1,1]){let h=new vn;h.moveTo(6,1.2),h.lineTo(20.9,2.45),h.lineTo(20.8,5.35),h.lineTo(17.7,4.95),h.lineTo(7.9,4.6),h.lineTo(5,3.3),h.closePath();let d=new Mn(h,{depth:1.72,bevelSize:.36,bevelThickness:.47,bevelSegments:2,steps:1});d.rotateY(Math.PI/2).rotateX(Math.PI/2);let f=d.attributes.position;for(let p=0;p<f.count;p++){let x=f.getY(p);f.setX(p,f.getX(p)+8.4+.095*(x-6)+.45*Math.sin((x-6)*.22))}d.computeVertexNormals(),u<0&&d.scale(1,1,-1),d.rotateX(c),s(t,12764875,d)}}let a=new mt;for(let o of[t,e]){let c=new ot({vertexColors:!0,metalness:o===t?.66:.03,roughness:o===t?.32:.83,side:ut}),l=new Re(Ei(o),c);l.name=o===t?"TouringAlloy":"TouringTire",a.add(l)}return a}var f3={A:"M0 100L18 0H32L50 100H36L33 83H17L14 100Z M20 69H30L26.5 49Q25 45 23.5 49Z",B:"M0 0H41L50 9V91L41 100H0V86H4V14H0Z M18 18Q18 14 22 14H32Q36 14 36 18V39Q36 43 32 43H22Q18 43 18 39Z M18 61Q18 57 22 57H32Q36 57 36 61V82Q36 86 32 86H22Q18 86 18 82Z",C:"M50 16L36 20Q35 14 29 14H21Q14 14 14 21V79Q14 86 21 86H29Q35 86 36 80L50 84Q46 100 29 100H21Q0 100 0 79V21Q0 0 21 0H29Q46 0 50 16Z",D:"M0 0H20C37 0 50 13 50 30V70C50 87 37 100 20 100H0Z M14 14V86H20C29 86 36 79 36 70V30C36 21 29 14 20 14Z",E:"M0 0H50V14H14V39H38V53H14V86H50V100H0Z",F:"M0 0H50V14H14V38H37V52H14V100H0Z",G:"M50 16L36 20Q35 14 29 14H21Q14 14 14 21V79Q14 86 21 86H29Q36 86 36 79V69H26V55H50V79Q50 100 29 100H21Q0 100 0 79V21Q0 0 21 0H29Q46 0 50 16Z",H:"M0 0H14V40H36V0H50V100H36V54H14V100H0Z",I:"M0 0H50V14H32V86H50V100H0V86H18V14H0Z",J:"M23 0H50V14H44V93L37 100H18C6 100 0 92 0 84C0 76 12 75 14 82Q15 86 20 86H26Q30 86 30 82V14H23Z",K:"M0 0H14V32Q14 36 17 33L34 0H50L29 40L50 100H35L21 60Q20 57 18 60L14 69V100H0Z",L:"M0 0H14V86H50V100H0Z",M:"M0 100V0H14L24 34Q25 37 26 34L36 0H50V100H36V63Q36 60 34 62L29 75H21L16 62Q14 60 14 63V100Z",N:"M0 100V0H15L34 49Q36 52 36 48V0H50V100H35L16 51Q14 48 14 52V100Z",O:"M21 0H29C41 0 50 9 50 21V79C50 91 41 100 29 100H21C9 100 0 91 0 79V21C0 9 9 0 21 0Z M21 14Q14 14 14 21V79Q14 86 21 86H29Q36 86 36 79V21Q36 14 29 14Z",P:"M0 100V0H29Q50 0 50 21V36Q50 57 29 57H14V100Z M14 14V43H29Q36 43 36 36V21Q36 14 29 14Z",Q:"M21 0H29Q49 0 49 21V77Q49 83 46 87L50 93C53 99 45 103 42 99L38 95Q34 97 29 97H21Q0 97 0 77V21Q0 0 21 0Z M14 21V40L32 64Q35 67 35 63V21Q35 14 29 14H21Q14 14 14 21Z M14 65V77Q14 83 21 83H28L16 64Q14 61 14 65Z",R:"M0 100V0H29Q50 0 50 21V36Q50 50 38 55L50 100H35L24 57H14V100Z M14 14V43H29Q36 43 36 36V21Q36 14 29 14Z",S:"M50 20L36 23V21Q36 14 29 14H21Q14 14 14 21V36Q14 43 21 43H29Q50 43 50 64V79Q50 100 29 100H21Q7 100 1 88L14 77V79Q14 86 21 86H29Q36 86 36 79V64Q36 57 29 57H21Q0 57 0 36V21Q0 0 21 0H29Q48 0 50 20Z",T:"M0 0H50V14H32V100H18V14H0Z",U:"M0 0H14V79Q14 86 21 86H29Q36 86 36 79V0H50V79Q50 100 29 100H21Q0 100 0 79Z",V:"M0 0H14L23.5 51Q25 55 26.5 51L36 0H50L32 100H18Z",W:"M0 0H14L16 33Q17 36 18 33L21 26H29L32 33Q33 36 34 33L36 0H50L45 100H31L26.5 72Q25 68 23.5 72L19 100H5Z",X:"M0 0H15L24 25Q25 28 26 25L35 0H50L33 50L50 100H35L26 75Q25 72 24 75L15 100H0L17 50Z",Y:"M0 0H15L24 25Q25 28 26 25L35 0H50L32 51V100H18V51Z",Z:"M0 0H50V15L16 84Q15 86 17 86H50V100H0V85L34 16Q35 14 33 14H0Z",1:"M18 0H32V100H18Z",2:"M0 16Q4 0 21 0H29C45 0 55 16 47.5 29L16 81Q14 86 20 86H50V100H0V89Q0 81 4 74L35 23Q39 14 29 14H21Q15 14 14 20Z",3:"M0 0H46V14L27 35Q26 37 29 37Q49 39 49 57V77C49 90 39 100 26 100S3 90 3 77C3 68 17 68 17 77C17 89 35 89 35 77V58Q35 51 28 51H7V37L26 16Q27 14 25 14H0Z",4:"M31 0H45V68H50V82H45V100H31V82H0V68Z M16 66Q15 68 17 68H31V42Q31 38 28 41Z",5:"M0 0H50V14H14V31H29Q50 31 50 52V75C50 89 39 100 25 100S0 89 0 76L14 73V75C14 90 36 90 36 75V52Q36 45 29 45H21Q15 45 14 51L0 47Z",6:"M39 1C46 -3 54 8 47 14C33 24 23 37 20 47Q18 51 25 51C39 51 50 62 50 75S39 100 25 100S0 90 0 74C0 45 15 17 39 1Z M25 64A11 11 0 1 0 25 86A11 11 0 1 0 25 64Z",7:"M0 0H50L15 100H0L30 16Q31 14 29 14H14V24H0Z",8:"M21 0H29Q50 0 50 21V30Q50 39 42 44Q50 50 50 60V79Q50 100 29 100H21Q0 100 0 79V60Q0 50 8 44Q0 39 0 30V21Q0 0 21 0Z M20 14Q14 14 14 21V30Q14 37 20 37H30Q36 37 36 30V21Q36 14 30 14Z M20 51Q14 51 14 58V79Q14 86 20 86H30Q36 86 36 79V58Q36 51 30 51Z",9:"M11 100L0 91Q22 77 30 57Q32 52 25 52C11 52 0 41 0 26S11 0 25 0S50 11 50 27Q50 72 11 100Z M25 14A11 12 0 1 0 25 38A11 12 0 1 0 25 14Z",0:"M20 0H30C42 0 50 8 50 20V80C50 92 42 100 30 100H20C8 100 0 92 0 80V20C0 8 8 0 20 0Z M20 14Q14 14 14 20V80Q14 86 20 86H30Q36 86 36 80V20Q36 14 30 14Z","-":"M0 44H12V56H0Z"},Au=new Map;function d3(i){return Au.has(i)||Au.set(i,new Path2D(f3[i])),{width:i==="-"?12:50,path:Au.get(i)}}function cr(i,e,t,n,s,r,a,o=!1){if(!/^[A-Z0-9-]+$/.test(e))return;let c=Array.from(e,d3),l=6.5,u=c.reduce((d,f)=>d+f.width+l,-l),h=Math.min(s/u,r/100);i.save(),i.translate(t-u*h/2,n-50*h),i.scale(h,h),i.fillStyle=a;for(let{width:d,path:f}of c)o&&(i.fillStyle="#0003",i.translate(0,1.35),i.fill(f,"evenodd"),i.translate(0,-1.35),i.fillStyle=a),i.fill(f,"evenodd"),i.translate(d+l,0);i.restore()}var Yd={Rival:["AZJ BAE BCF BKM BNN BYS CAG CBJ","#14171e"],Taxi:["TDA TDE TDG TDV TDX TEA TED TEG TEM TEN","#ae0d19"],Patrol:["ANW ATD AXE BFV BKT BLA BLJ BPD","#14171e"],Hwy:["BKT BLJ BMD BMF BPD BPZ CAA CAB","#14171e"],Uber:["TDA TDE TDG TDV TDX TEA TED TEG TEM TEN","#ae0d19"],Post:["KEA KEB KEC KED KEF KEG KEH KEM KEN KEP","#006839"],Bin:["KEP KEZ KFA KFB KFC KFD KFE KFF KFG KFH","#006839"]},Eu=new Map,jd=new Set,p3=i=>i[Math.floor(Math.random()*i.length)];function lr(i,e=0){let t=i+e;if(!Yd[i])return null;if(!Eu.has(t)){let[n,s]=Yd[i],r;do{let o=(1+Math.floor(Math.random()*6560)).toString(9).padStart(4,"0").replace(/\d/g,c=>"012356789"[c]);r=p3(n.split(" "))+"-"+o}while(jd.has(r));jd.add(r),Eu.set(t,{text:r,ink:s})}return Eu.get(t)}function Zd(i,{text:e,ink:t="#14171e"}){let{width:n,height:s}=i.canvas,[r,a]=e.split("-"),o=r.length===2||a.length===2,[c,l]=o?[640,300]:[760,320],u=Math.min(n/760,s/320);i.clearRect(0,0,n,s),i.save(),n>s*2.7&&(i.fillStyle="#15191f",i.beginPath(),i.roundRect(0,0,n,s,12),i.fill()),i.translate((n-c*u)/2,(s-l*u)/2),i.scale(u,u);let h=i.createLinearGradient(0,12,0,l-12);h.addColorStop(0,"#e5e6e2"),h.addColorStop(.23,"#fcfcf8"),h.addColorStop(1,"#efefeb");for(let[d,f]of[[0,"#666961"],[3,"#eceee9"],[8,"#aaaca8"],[11,h]])i.fillStyle=f,i.beginPath(),i.roundRect(d,d,c-2*d,l-2*d,24-d),i.fill();for(let d of[c*.25,c*.75])for(let f of o?[30,270]:[40])i.fillStyle="#888d8e",i.beginPath(),i.roundRect(d-29,f-10,58,20,9),i.fill(),i.fillStyle="#454947",i.beginPath(),i.roundRect(d-28,f-8,56,16,8),i.fill(),f<l/2&&(i.fillStyle="#b2b6b4",i.beginPath(),i.arc(d,f,10,0,Math.PI*2),i.fill(),i.fillStyle="#797c7b",i.fillRect(d-6,f-1,12,2));if(!o)for(let d of[c*.25,c*.5,c*.75]){i.fillStyle=d===c*.5?"#bec1be":"#70b7b9";for(let f=0;f<5;f++){let p=f*2*Math.PI/5;i.beginPath(),i.arc(d+8*Math.sin(p),284-8*Math.cos(p),6,0,2*Math.PI),i.fill()}i.fillStyle="#e5e8e4",i.beginPath(),i.arc(d,284,4,0,2*Math.PI),i.fill()}cr(i,e,c/2,o?150:168,c-42,o?182:176,t,!0),i.restore()}function Cu(i,e,t){i.save(),i.translate(e,t),i.scale(38/172.42893,38/172.42893),i.translate(-86.21446,-78.8294),i.transform(1.3333333,0,0,-1.3333333,-310.63839,904.93691);for(let[n,s,r,a]of m3)i.save(),i.translate(s,r),i.fillStyle=n,i.fill(new Path2D(a)),i.restore();i.restore()}var m3=[["#ffdb00",300.3633,586.9174,"m 0,0 c -0.784,-0.336 -0.801,-0.343 -0.801,-0.343 -0.375,-0.158 -0.967,-0.325 -1.908,-0.37 -0.942,0.045 -1.534,0.212 -1.91,0.37 0,0 -0.016,0.007 -0.8,0.343 l -3.432,-10.123 c 0,0 1.03,-1.144 2.717,-1.973 1.54,-0.757 3.135,-0.823 3.403,-0.828 v -0.001 h 0.022 0.021 v 0 c 0.268,0.006 1.863,0.072 3.403,0.829 1.687,0.829 2.717,1.973 2.717,1.973 z"],["#ffdb00",300.2402,568.0883,"M 0,0 C 0,0.96 0.267,2.401 0.267,2.401 -0.594,2.212 -0.688,2.19 -0.8,2.168 -1.211,2.086 -1.81,2.002 -2.588,2.009 -3.368,2.002 -3.966,2.086 -4.377,2.168 -4.488,2.19 -4.583,2.212 -5.443,2.401 c 0,0 0.266,-1.441 0.266,-2.401 0,-0.96 -0.044,-2.532 -0.044,-2.532 L -5.443,-4.19 c 0.153,0.038 0.384,0.093 0.666,0.152 0.583,0.122 0.905,0.19 1.336,0.22 0.291,0.019 0.632,0.021 0.8,0.021 v 0 h 0.053 0.052 v 0 c 0.167,0 0.509,-0.002 0.801,-0.021 0.43,-0.03 0.753,-0.098 1.335,-0.22 0.282,-0.059 0.512,-0.114 0.667,-0.152 L 0.044,-2.532 C 0.044,-2.532 0,-0.96 0,0"],["#ffdb00",306.3389,602.1488,"m 0,0 c -0.435,1.894 -1.016,2.618 -1.927,4.606 -1.589,3.465 -2.386,5.206 -2.219,7.455 0.091,1.239 0.568,3.863 0.741,4.811 0.02,0.116 0.131,0.717 0.231,1.524 0.061,0.485 0.111,0.883 0.13,1.356 0.014,0.344 0.046,1.137 -0.098,1.897 -0.254,1.347 -1.001,2.261 -1.263,2.576 -1.568,1.875 -3.84,2.042 -4.31,2.067 -0.471,-0.025 -2.744,-0.192 -4.31,-2.067 -0.173,-0.206 -0.552,-0.67 -0.865,-1.343 -0.406,-0.094 -1.056,-0.305 -1.696,-0.826 -1.209,-0.985 -1.513,-2.366 -1.588,-2.779 0.208,0.142 0.702,0.432 1.361,0.407 0.869,-0.033 1.465,-0.593 1.763,-0.956 0.053,-0.146 0.113,-0.319 0.182,-0.535 0,0 0.196,-0.618 0.389,-1.457 0.15,-0.654 0.431,-2.335 0.194,-4.675 -0.102,-1.009 -0.84,-4.447 -2.219,-7.455 -0.912,-1.988 -1.493,-2.712 -1.927,-4.606 -0.11,-0.478 -0.389,-1.81 -0.359,-3.526 0.104,-5.744 2.917,-8.674 2.917,-8.674 2.16,-2.271 4.68,-3.089 6.195,-3.089 1.445,0 3.993,0.849 6.119,3.089 0,0 2.814,2.936 2.917,8.674 C 0.39,-1.81 0.109,-0.478 0,0"],["#ffdb00",300.9922,587.1239,"m 0,0 c 0,0 1.145,0.543 1.974,1.201 0.829,0.658 1.544,1.401 1.544,1.401 0,0 1.916,-3.317 3.117,-4.689 1.2,-1.373 3.145,-2.574 3.145,-2.574 0,0 -0.086,-1.544 -2.202,-3.46 -2.116,-1.916 -4.06,-2.059 -4.06,-2.059 L 3.46,-10.208 Z"],["#ffdb00",304.9961,607.1693,"m 0,0 c 2.896,1.412 4.529,3.17 5.404,4.318 1.762,2.31 2.67,5.054 3.088,6.319 0.405,1.224 0.746,2.572 1.659,4.661 0.161,0.367 0.578,1.305 1.086,2.26 0.851,1.594 3.127,5.862 7.55,8.607 0.284,0.176 -0.003,-0.014 3.116,1.515 2.609,1.278 5.047,2.521 9.923,5.005 -0.181,-1.535 -0.488,-2.771 -0.743,-3.632 -0.54,-1.825 -1.013,-3.355 -2.345,-4.69 -0.386,-0.387 -0.754,-0.639 -1.487,-1.144 -2.026,-1.393 -3.226,-1.747 -5.977,-3.174 -1.334,-0.691 -2,-1.037 -2.401,-1.315 -3.08,-2.133 -4.474,-5.342 -5.69,-8.235 C 12.392,8.615 12.676,8.803 11.952,7.206 11.314,5.797 10.208,3.406 7.978,1.029 5.807,-1.284 3.454,-2.642 1.716,-3.432 Z"],["#ffdb00",319.5791,619.1791,"m 0,0 c 0,0 2.631,4.861 4.433,6.034 1.801,1.172 5.204,2.459 6.719,3.431 1.516,0.973 2.717,1.773 2.717,1.773 C 13.773,10.417 13.565,9.291 13.083,8.025 12.825,7.35 12.227,5.821 10.952,4.347 8.73,1.776 5.849,0.99 4.318,0.572 2.529,0.083 0.996,-0.002 0,0"],["#ffdb00",317.2344,613.2885,"m 0,0 c 0,0 0.658,1.373 1.087,2.66 0.429,1.286 0.973,2.602 0.973,2.602 0,0 2.258,-0.372 5.089,0.571 2.831,0.944 4.832,2.374 4.832,2.374 0,0 -0.054,-1.454 -1.002,-3.152 C 10.063,3.414 8.867,2.529 8.007,1.916 4.624,-0.496 1.252,-0.277 0.772,-0.171 0.747,-0.166 0,0 0,0"],["#ffdb00",313.7744,608.1415,"m 0,0 c 0,0 1.487,1.887 2.059,2.831 0.572,0.943 1.058,1.744 1.058,1.744 1.659,-0.457 2.93,-0.379 3.775,-0.228 0,0 0.951,0.169 4.432,1.744 C 11.334,5.445 11.262,4.163 10.495,2.859 9.557,1.264 8.145,0.601 7.292,0.2 5.088,-0.836 3.065,-0.632 2.288,-0.543 1.324,-0.434 0.542,-0.199 0,0"],["#ffdb00",309.3428,604.3954,"m 0,0 c 0,0 1.344,0.887 2.401,1.773 1.059,0.887 1.516,1.401 1.516,1.401 0,0 2.002,-0.772 3.46,-0.743 1.459,0.028 2.975,0.343 3.603,0.543 0.629,0.2 1.258,0.429 1.258,0.429 C 12.018,2.805 11.571,1.841 10.666,0.972 9.477,-0.169 8.174,-0.498 6.977,-0.801 6.026,-1.041 4.356,-1.442 2.315,-0.943 1.304,-0.696 0.52,-0.306 0,0"],["#ffdb00",306.8262,603.1088,"m 0,0 1.83,0.858 c 0,0 1.973,-1.258 4.175,-1.316 2.202,-0.057 2.287,0.029 3.117,0.172 0.829,0.143 1.973,0.477 1.973,0.477 -0.137,-0.436 -0.38,-1.056 -0.829,-1.707 C 8.843,-3.575 6.595,-4.141 5.891,-4.318 5.293,-4.468 4.238,-4.723 2.945,-4.518 1.953,-4.361 0.543,-3.889 0.543,-3.889 0.575,-3.293 0.562,-2.552 0.429,-1.716 0.323,-1.054 0.164,-0.478 0,0"],["#ffdb00",337.5371,640.454,"m 0,0 c 0,0 6.463,3.775 9.837,7.092 3.374,3.317 7.892,9.15 7.892,9.15 C 17.509,13.653 16.978,11.59 16.528,10.18 14.791,4.73 11.778,1.209 10.123,-0.686 8.428,-2.627 7.035,-3.784 6.005,-4.632 2.498,-7.519 0.648,-7.973 -0.4,-8.121 c -0.823,-0.116 -1.52,-0.097 -2.001,-0.057 0.662,1.089 1.454,2.668 1.944,4.69 C -0.137,-2.166 -0.022,-0.975 0,0"],["#ffdb00",331.6328,623.683,"m 0,0 c 0,0 1.329,1.93 1.93,3.946 0.6,2.016 0.729,3.56 0.729,3.56 l 0.3,0.387 c 0,0 1.931,-0.344 4.075,0.514 2.145,0.858 3.904,1.93 5.747,3.474 1.845,1.544 3.346,3.432 3.346,3.432 0,0 1.072,-5.533 -1.716,-8.665 C 12.854,4.9 11.499,3.673 9.992,2.722 8.454,1.75 7.043,1.253 5.962,0.858 4.105,0.179 3.085,0.041 2.745,0 1.623,-0.135 0.673,-0.08 0,0"],["#ffdb00",328.3301,617.2064,"m 0,0 c 0.871,1.107 1.195,2.068 1.329,2.745 0.083,0.419 0.258,2.102 0.258,2.102 l 1.2,1.115 c 0,0 1.888,-0.986 5.877,0.429 3.989,1.415 4.976,2.187 5.705,2.616 0.729,0.429 1.587,1.33 1.587,1.33 C 15.688,7.836 14.793,6.177 14.197,5.275 10.389,-0.484 2.279,-0.204 1.63,-0.172 0.944,-0.138 0.38,-0.062 0,0"],["#ffdb00",325.7988,614.7611,"M 0,0 C 0,0 0.687,0.343 1.115,0.772 1.544,1.201 2.188,1.888 2.188,1.888 4.215,1.537 5.896,1.62 7.034,1.759 8.854,1.981 10.235,2.465 11.023,2.745 11.945,3.073 12.7,3.416 13.254,3.689 13.085,2.743 12.617,0.891 11.152,-0.858 9.783,-2.491 8.241,-3.202 7.249,-3.646 3.761,-5.207 0.416,-4.852 -1.244,-4.546 -0.838,-4.008 -0.184,-2.976 0,-1.544 0.076,-0.952 0.054,-0.426 0,0"],["#ffdb00",320.7666,605.182,"M 0,0 C 0.675,0.587 1,1.16 1.172,1.587 1.239,1.755 1.361,2.178 1.601,3.017 1.666,3.049 1.759,3.098 1.869,3.162 2,3.237 2.318,3.429 2.702,3.76 2.773,3.822 2.955,3.997 3.316,4.346 5.235,3.959 6.797,4.013 7.849,4.132 c 2.302,0.26 4.358,1.078 5.419,1.501 0.03,0.012 0.054,0.022 0.071,0.029 C 13.219,5.039 12.966,4.131 12.381,3.188 10.522,0.189 6.989,-0.42 5.947,-0.601 3.341,-1.052 1.176,-0.443 0,0"],["#ffdb00",317.4062,600.9071,"m 0,0 c 0,0 0.743,0.972 0.943,1.515 0.201,0.544 0.401,1.287 0.401,1.287 0,0 0.372,0.172 0.801,0.458 0.428,0.285 0.743,0.543 0.743,0.543 1.086,-0.432 2.617,-0.876 4.461,-0.915 0.965,-0.02 2.08,-0.044 3.375,0.4 0,0 0.14,0.049 1.915,0.744 C 12.443,3.352 11.965,2.048 10.78,0.886 9.53,-0.34 8.179,-0.734 7.263,-1.001 6.376,-1.26 4.545,-1.768 2.373,-1.144 1.306,-0.837 0.506,-0.357 0,0"],["#ffdb00",311.373,597.8759,"m 0,0 c 0,0 1.601,0.028 3.06,0.801 1.458,0.772 2.459,1.715 2.459,1.715 0,0 1.601,-1.172 3.231,-1.43 1.63,-0.257 4.117,0.058 4.117,0.058 0,0 -0.869,-1.852 -3.029,-2.962 C 8.48,-2.515 7.278,-2.591 6.434,-2.631 5.47,-2.677 3.146,-2.788 1.2,-1.258 0.633,-0.812 0.245,-0.342 0,0"],["#ffdb00",307.4268,598.3334,"M 0,0 C 0,0 -0.114,-1.544 -0.258,-2.631 -0.327,-3.16 -0.4,-3.79 -0.658,-4.575 -0.67,-4.612 -0.68,-4.642 -0.687,-4.661 c 0.342,-0.303 0.853,-0.704 1.534,-1.069 1.724,-0.922 3.324,-0.955 4.014,-0.961 0,0 2.656,-0.024 4.976,1.372 0.794,0.478 1.515,1.115 1.515,1.115 0.204,0.181 0.369,0.34 0.486,0.458 C 10.465,-3.907 9.34,-3.808 8.578,-3.689 7.439,-3.511 6.036,-3.293 4.689,-2.259 3.897,-1.651 3.402,-0.974 3.116,-0.515 2.543,-0.487 1.898,-0.419 1.201,-0.286 0.77,-0.204 0.368,-0.105 0,0"],["#ffdb00",342.1836,621.0238,"m 0,0 c 0,0 0.901,0.9 1.588,2.316 0.685,1.415 1.115,3.174 1.115,3.174 0,0 0.558,-1.544 0.729,-4.332 0.172,-2.788 0.214,-8.407 0.214,-8.407 0,0 -1.887,-2.788 -3.088,-5.19 -1.201,-2.402 -2.959,-5.49 -2.959,-5.49 l -0.472,1.458 c 0.903,2.712 1.513,5.067 1.93,6.906 0.661,2.914 0.991,4.412 0.986,6.391 0,0 0,0.096 -0.043,3.174"],["#ffdb00",339.9395,601.9076,"m 0,0 c 0,0 5.776,11.038 8.75,14.927 2.974,3.889 6.349,6.577 8.063,8.064 1.716,1.487 2.975,2.116 3.661,2.516 0.686,0.4 1.887,0.972 1.887,0.972 -0.525,-0.419 -1.21,-0.985 -1.987,-1.68 0,0 -2.048,-1.829 -3.961,-3.982 C 10.826,14.529 7.492,6.978 7.492,6.978 6.546,4.836 5.915,3.006 4.976,0.286 c 0,0 -0.509,-1.472 -2.517,-7.778 L 0,-8.979 c 0.306,1.424 0.553,3.277 0.457,5.433 C 0.398,-2.207 0.219,-1.015 0,0"],["#ffdb00",346.9453,594.2587,"m 0,0 4.117,-3.475 c 0,0 -0.257,-3.345 -1.758,-8.064 -1.502,-4.718 -3.431,-7.591 -3.431,-7.591 0,0 0.857,4.675 1.244,9.565 C 0.558,-4.675 0,0 0,0"],["#ffdb00",323.2256,574.6136,"m 0,0 c 3.366,5.284 6.838,9.055 9.437,11.538 3.598,3.44 6.642,5.481 7.505,6.048 2.141,1.408 4.072,2.441 5.577,3.174 0.061,-0.093 0.299,-0.245 0.299,-0.515 0,-0.343 0.301,-5.576 0.301,-5.576 0,0 -1.565,-0.986 -3.432,-2.3 C 18.36,11.435 16.56,10.104 14.455,8.106 13.082,6.805 12.106,5.708 11.495,5.019 10.772,4.203 9.846,3.063 8.021,0.815 6.725,0.865 5.221,0.837 3.56,0.643 2.241,0.49 1.049,0.258 0,0"],["#ffdb00",313.5312,571.2679,"m 0,0 c 0,0 0.644,1.029 1.072,1.758 0.43,0.73 0.773,1.545 0.773,1.545 4.59,2.277 7.33,5.157 8.75,6.905 0.623,0.768 2.329,2.895 3.646,5.877 1.63,3.688 2.518,6.959 2.53,6.863 0.141,-1.118 0.424,-4.903 0.3,-5.963 -0.041,-0.643 -0.129,-1.381 -0.3,-2.187 -0.157,-0.743 -0.354,-1.403 -0.557,-1.973 0,0 -2.573,-2.617 -4.161,-4.761 C 10.466,5.919 8.836,3.088 8.836,3.088 7.333,2.662 5.756,2.166 4.118,1.587 2.666,1.074 1.293,0.541 0,0"],["#ffdb00",305.7676,564.6625,"m 0,0 c 1.234,0.4 2.954,1.143 4.547,2.616 1.16,1.073 1.223,1.581 2.359,2.531 1.137,0.95 2.183,1.37 5.19,2.359 3.461,1.139 5.191,1.708 6.049,1.888 3.518,0.738 6.898,0.666 8.792,0.514 C 28.01,9.822 29.168,9.522 29.168,9.522 28.097,9.379 26.652,9.146 24.964,8.75 23.259,8.35 21.825,8.014 20.031,7.249 17.962,6.367 16.459,5.36 15.699,4.847 14.168,3.811 14.046,3.507 12.696,2.659 11.061,1.63 9.606,1.05 8.836,0.772 7.272,0.207 4.444,-0.779 1.03,-0.214 0.592,-0.142 0.235,-0.06 0,0"],["#ffdb00",304.0098,565.1771,"m 0,0 c -0.094,0.804 -0.143,1.766 -0.072,2.845 0.051,0.791 0.158,1.506 0.286,2.131 3.53,0.747 5.762,2.119 7.077,3.345 3.132,2.917 5.062,6.22 5.062,6.22 -0.1,-0.591 -0.268,-1.426 -0.558,-2.402 C 11.439,10.939 10.417,7.894 7.849,4.761 7.623,4.485 6.499,3.129 4.718,1.716 4.387,1.453 2.254,-0.215 0.857,-0.086 0.771,-0.078 -0.058,0.006 -0.058,0.006 -0.058,0.006 -0.04,0.004 0,0"],["#ffdb00",304.1377,564.5336,"m 0,0 c 0,0 1.587,-0.3 3.303,-1.544 1.716,-1.244 2.359,-1.544 2.359,-1.544 0,0 0.046,-0.031 0.129,-0.086 -1.102,-0.3 -2.202,-0.6 -3.303,-0.901 C 2.067,-3.488 1.61,-2.886 1.115,-2.273 0.79,-1.87 0.465,-1.484 0.144,-1.115 0.096,-0.743 0.048,-0.372 0,0"],["#ffdb00",300.8779,569.2089,"m 0,0 2.659,1.587 c 0,0 -0.343,-2.273 -0.343,-3.732 0,-1.458 0.343,-3.903 0.343,-3.903 L 0,-4.461 Z"],["#ffdb00",330.7314,585.2079,"m 0,0 c 0.229,0.807 0.334,1.47 0.386,1.93 0.08,0.696 0.131,1.712 0.132,1.716 0.533,0.55 1.288,1.408 2.013,2.574 0.292,0.469 0.974,1.622 2.102,5.147 0.81,2.533 1.216,3.8 1.458,5.362 0,0 0.128,0.821 0.429,5.447 0,0 1.93,-2.831 2.273,-7.764 C 9.137,9.479 8.235,6.992 8.235,6.992 6.901,6.083 5.862,5.265 5.147,4.675 4.354,4.021 3.721,3.443 2.488,2.316 1.439,1.358 0.586,0.556 0,0"],["#ffdb00",335.8789,641.369,"m 0,0 c 0,0 -1.087,2.86 -1.087,4.976 0,2.116 1.544,4.918 1.544,4.918 0,0 1.029,-1.487 1.315,-3.946 C 2.059,3.489 0.629,0 0.629,0 0.629,0 0.621,-0.008 0.386,-0.271 0.464,4.322 0.472,4.812 0.362,5.319 0.349,5.381 0.149,4.149 0.129,2.903 0.099,1.155 0.328,-0.221 0.172,-0.25 0.142,-0.255 0.092,-0.215 0,0"],["#ffdb00",335.665,641.2264,"m 0,0 c 0,0 -2.436,1.703 -4.42,2.141 -1.984,0.437 -4.96,-0.562 -4.96,-0.562 0,0 1.162,-1.361 3.403,-2.162 2.242,-0.801 5.835,-0.061 5.835,-0.061 0,0 0.01,0.006 0.31,0.193 C -4.156,0.419 -4.617,0.513 -5.068,0.73 -5.124,0.756 -3.924,0.705 -2.75,0.469 -1.104,0.138 0.134,-0.382 0.196,-0.228 0.208,-0.198 0.182,-0.138 0,0"],["#ffdb00",333.1445,645.5585,"M 0,0 C -0.29,0.303 -0.669,0.732 -1.062,1.287 -1.581,2.019 -2.358,3.301 -2.82,5.104 -3.387,7.312 -3.16,9.055 -2.906,9.565 -2.912,9.557 -2.915,9.554 -2.917,9.554 c -0.013,0.007 0.112,0.307 0.375,0.901 0.251,-0.207 0.612,-0.53 0.998,-0.968 1.298,-1.474 1.777,-3.014 2.091,-4.061 0,0 0.401,-1.339 0.525,-3.142 C 1.131,1.43 1.073,1.038 1.019,0.783 c 0,0 -0.026,-0.12 -0.28,-1.04 0,0 -1.461,5.447 -1.749,5.962 C -1.092,5.851 -1.144,5.909 -1.171,5.899 -1.259,5.87 -1.071,5.117 -1.01,4.868 -0.418,2.48 0.429,0.064 0.558,-0.322 0.57,-0.361 0.451,-0.341 0.289,-0.214 0.192,-0.143 0.097,-0.072 0,0"],["#ffdb00",332.4902,644.1644,"m 0,0 c -0.806,-0.196 -2.376,-0.455 -4.203,0.064 -2.379,0.676 -3.676,2.338 -3.989,2.617 -0.386,0.343 -0.386,0.6 -0.386,0.6 0,0 2.616,0.558 4.117,0.344 C -2.96,3.41 -1.587,2.596 -0.601,1.802 0.386,1.008 0.986,0.45 0.986,0.45 0.266,0.613 -0.312,0.759 -0.687,0.858 -1.6,1.098 -2.063,1.248 -3.088,1.501 -3.745,1.664 -4.648,1.885 -4.676,1.802 -4.687,1.769 -4.548,1.693 -4.418,1.63 -4.17,1.553 -3.798,1.44 -3.346,1.308 -1.993,0.915 -1.316,0.718 -0.601,0.579 0.362,0.392 0.942,0.368 0.943,0.257 0.945,0.154 0.439,0.062 0,0"],["#ffdb00",329.5732,650.4481,"M 0,0 C 0,0 -1.822,0.515 -3.581,3.11 -5.34,5.705 -5.512,9.651 -5.512,9.651 -4.688,9.302 -2.738,8.344 -1.265,6.177 0.499,3.582 0.439,0.93 0.387,0.086 c -0.809,1.4 -1.394,2.536 -1.781,3.321 0,0 -1.076,2.185 -1.501,2.191 -10e-4,0 -10e-4,0 -0.003,-10e-4 C -3.022,5.521 0.215,0 0.215,0 Z"],["#ffdb00",330.4102,649.0541,"m 0,0 c 0,0 -1.565,-0.943 -4.805,-0.729 -3.238,0.214 -5.533,2.209 -5.533,2.209 0,0 0.553,0.38 1.491,0.71 1.835,0.645 3.807,0.405 3.807,0.405 C -2.893,2.348 -1.307,1.339 -0.097,0.568 0.062,0.467 0.192,0.38 0.278,0.322 -0.426,0.476 -1.469,0.687 -2.745,0.879 -4.722,1.177 -6.514,1.316 -6.52,1.266 -6.524,1.228 -5.547,0.936 -2.531,0.601 -1.373,0.472 0.235,0.129 0.235,0.129 Z"],["#ffdb00",325.8848,652.2284,"m 0,0 c -0.846,0.069 -2.88,0.349 -4.868,1.844 -2.193,1.648 -3.008,3.778 -3.268,4.569 0,0 2.861,0.142 5.32,-2.088 2.459,-2.231 2.973,-4.118 2.973,-4.118 0,0 -3.688,3.06 -4.146,3.403 -0.457,0.343 -0.572,0.086 -0.429,-0.028 0.536,-0.43 3.262,-2.615 3.66,-2.946 C -0.587,0.495 -0.343,0.29 -0.343,0.29 -0.208,0.176 -0.092,0.078 0,0"],["#ffdb00",294.2876,587.1239,"m 0,0 c 0,0 -1.144,0.543 -1.973,1.201 -0.829,0.658 -1.545,1.401 -1.545,1.401 0,0 -1.915,-3.317 -3.116,-4.689 -1.201,-1.373 -3.146,-2.574 -3.146,-2.574 0,0 0.086,-1.544 2.202,-3.46 2.116,-1.916 4.06,-2.059 4.06,-2.059 0,0 0.021,-0.01 0.058,-0.028 z"],["#ffdb00",290.2842,607.1693,"m 0,0 c -2.897,1.412 -4.53,3.17 -5.405,4.318 -1.761,2.31 -2.669,5.054 -3.088,6.319 -0.405,1.224 -0.745,2.572 -1.658,4.661 -0.161,0.367 -0.578,1.305 -1.087,2.26 -0.85,1.594 -3.127,5.862 -7.549,8.607 -0.285,0.176 0.003,-0.014 -3.117,1.515 -2.608,1.278 -5.047,2.521 -9.923,5.005 0.182,-1.535 0.489,-2.771 0.744,-3.632 0.54,-1.825 1.012,-3.355 2.345,-4.69 0.386,-0.387 0.753,-0.639 1.487,-1.144 2.026,-1.393 3.226,-1.747 5.976,-3.174 1.334,-0.691 2.001,-1.037 2.402,-1.315 3.08,-2.133 4.474,-5.342 5.69,-8.235 0.791,-1.88 0.507,-1.692 1.23,-3.289 0.639,-1.409 1.745,-3.8 3.975,-6.177 2.171,-2.313 4.523,-3.671 6.262,-4.461 z"],["#ffdb00",275.7007,619.1791,"m 0,0 c 0,0 -2.631,4.861 -4.433,6.034 -1.801,1.172 -5.204,2.459 -6.719,3.431 -1.516,0.973 -2.717,1.773 -2.717,1.773 0.096,-0.821 0.304,-1.947 0.786,-3.213 0.258,-0.675 0.856,-2.204 2.131,-3.678 C -8.73,1.776 -5.849,0.99 -4.318,0.572 -2.529,0.083 -0.996,-0.002 0,0"],["#ffdb00",278.0454,613.2885,"m 0,0 c 0,0 -0.658,1.373 -1.087,2.66 -0.429,1.286 -0.972,2.602 -0.972,2.602 0,0 -2.259,-0.372 -5.09,0.571 -2.831,0.944 -4.832,2.374 -4.832,2.374 0,0 0.054,-1.454 1.002,-3.152 0.915,-1.641 2.112,-2.526 2.972,-3.139 3.383,-2.412 6.755,-2.193 7.235,-2.087 C -0.747,-0.166 0,0 0,0"],["#ffdb00",281.5054,608.1415,"M 0,0 C 0,0 -1.487,1.887 -2.059,2.831 -2.631,3.774 -3.117,4.575 -3.117,4.575 -4.776,4.118 -6.046,4.196 -6.892,4.347 c 0,0 -0.95,0.169 -4.432,1.744 -0.009,-0.646 0.063,-1.928 0.829,-3.232 0.939,-1.595 2.35,-2.258 3.203,-2.659 2.205,-1.036 4.226,-0.832 5.004,-0.743 C -1.324,-0.434 -0.542,-0.199 0,0"],["#ffdb00",285.9375,604.3954,"m 0,0 c 0,0 -1.344,0.887 -2.402,1.773 -1.058,0.887 -1.515,1.401 -1.515,1.401 0,0 -2.002,-0.772 -3.46,-0.743 -1.459,0.028 -2.975,0.343 -3.603,0.543 -0.629,0.2 -1.259,0.429 -1.259,0.429 0.221,-0.598 0.668,-1.562 1.573,-2.431 1.189,-1.141 2.492,-1.47 3.689,-1.773 0.951,-0.24 2.62,-0.641 4.661,-0.142 C -1.304,-0.696 -0.52,-0.306 0,0"],["#ffdb00",288.4541,603.1088,"m 0,0 -1.83,0.858 c 0,0 -1.973,-1.258 -4.175,-1.316 -2.202,-0.057 -2.287,0.029 -3.117,0.172 -0.829,0.143 -1.973,0.477 -1.973,0.477 0.137,-0.436 0.38,-1.056 0.829,-1.707 1.423,-2.059 3.671,-2.625 4.375,-2.802 0.598,-0.15 1.653,-0.405 2.946,-0.2 0.991,0.157 2.402,0.629 2.402,0.629 -0.032,0.596 -0.02,1.337 0.114,2.173 C -0.323,-1.054 -0.164,-0.478 0,0"],["#ffdb00",257.7427,640.454,"m 0,0 c 0,0 -6.462,3.775 -9.837,7.092 -3.374,3.317 -7.892,9.15 -7.892,9.15 0.221,-2.589 0.751,-4.652 1.201,-6.062 1.737,-5.45 4.75,-8.971 6.405,-10.866 1.696,-1.941 3.088,-3.098 4.118,-3.946 C -2.498,-7.519 -0.648,-7.973 0.4,-8.121 1.223,-8.237 1.92,-8.218 2.402,-8.178 1.739,-7.089 0.948,-5.51 0.458,-3.488 0.137,-2.166 0.023,-0.975 0,0"],["#ffdb00",263.6475,623.683,"m 0,0 c 0,0 -1.33,1.93 -1.93,3.946 -0.6,2.016 -0.729,3.56 -0.729,3.56 l -0.3,0.387 c 0,0 -1.931,-0.344 -4.075,0.514 -2.145,0.858 -3.904,1.93 -5.748,3.474 -1.844,1.544 -3.345,3.432 -3.345,3.432 0,0 -1.073,-5.533 1.715,-8.665 C -12.855,4.9 -11.499,3.673 -9.993,2.722 -8.454,1.75 -7.043,1.253 -5.962,0.858 -4.106,0.179 -3.085,0.041 -2.745,0 -1.624,-0.135 -0.673,-0.08 0,0"],["#ffdb00",266.9502,617.2064,"m 0,0 c -0.872,1.107 -1.196,2.068 -1.33,2.745 -0.082,0.419 -0.257,2.102 -0.257,2.102 l -1.201,1.115 c 0,0 -1.887,-0.986 -5.876,0.429 -3.989,1.415 -4.976,2.187 -5.705,2.616 -0.729,0.429 -1.587,1.33 -1.587,1.33 0.268,-2.501 1.163,-4.16 1.759,-5.062 3.808,-5.759 11.917,-5.479 12.567,-5.447 0.686,0.034 1.25,0.11 1.63,0.172"],["#ffdb00",269.481,614.7611,"M 0,0 C 0,0 -0.686,0.343 -1.115,0.772 -1.544,1.201 -2.188,1.888 -2.188,1.888 -4.215,1.537 -5.897,1.62 -7.034,1.759 c -1.82,0.222 -3.201,0.706 -3.989,0.986 -0.922,0.328 -1.677,0.671 -2.231,0.944 0.17,-0.946 0.637,-2.798 2.102,-4.547 1.369,-1.633 2.911,-2.344 3.903,-2.788 3.489,-1.561 6.833,-1.206 8.493,-0.9 C 0.838,-4.008 0.184,-2.976 0,-1.544 -0.076,-0.952 -0.054,-0.426 0,0"],["#ffdb00",274.5137,605.182,"M 0,0 C -0.675,0.587 -1,1.16 -1.172,1.587 -1.24,1.755 -1.361,2.178 -1.601,3.017 -1.666,3.049 -1.759,3.098 -1.869,3.162 -2,3.237 -2.318,3.429 -2.702,3.76 -2.774,3.822 -2.955,3.997 -3.317,4.346 -5.236,3.959 -6.797,4.013 -7.849,4.132 c -2.303,0.26 -4.358,1.078 -5.419,1.501 -0.03,0.012 -0.055,0.022 -0.071,0.029 0.12,-0.623 0.373,-1.531 0.957,-2.474 1.859,-2.999 5.392,-3.608 6.434,-3.789 C -3.341,-1.052 -1.177,-0.443 0,0"],["#ffdb00",277.874,600.9071,"m 0,0 c 0,0 -0.744,0.972 -0.944,1.515 -0.2,0.544 -0.4,1.287 -0.4,1.287 0,0 -0.372,0.172 -0.801,0.458 -0.429,0.285 -0.743,0.543 -0.743,0.543 -1.087,-0.432 -2.617,-0.876 -4.461,-0.915 -0.966,-0.02 -2.08,-0.044 -3.375,0.4 0,0 -0.141,0.049 -1.915,0.744 0.196,-0.68 0.674,-1.984 1.858,-3.146 1.251,-1.226 2.602,-1.62 3.517,-1.887 0.888,-0.259 2.719,-0.767 4.89,-0.143 C -1.306,-0.837 -0.506,-0.357 0,0"],["#ffdb00",283.9072,597.8759,"m 0,0 c 0,0 -1.601,0.028 -3.06,0.801 -1.458,0.772 -2.459,1.715 -2.459,1.715 0,0 -1.601,-1.172 -3.231,-1.43 -1.63,-0.257 -4.118,0.058 -4.118,0.058 0,0 0.869,-1.852 3.03,-2.962 1.357,-0.697 2.56,-0.773 3.404,-0.813 0.964,-0.046 3.288,-0.157 5.233,1.373 C -0.633,-0.812 -0.245,-0.342 0,0"],["#ffdb00",287.8535,598.3334,"M 0,0 C 0,0 0.114,-1.544 0.257,-2.631 0.327,-3.16 0.4,-3.79 0.658,-4.575 0.669,-4.612 0.68,-4.642 0.687,-4.661 0.345,-4.964 -0.166,-5.365 -0.847,-5.73 c -1.724,-0.922 -3.324,-0.955 -4.014,-0.961 0,0 -2.656,-0.024 -4.976,1.372 -0.794,0.478 -1.515,1.115 -1.515,1.115 -0.204,0.181 -0.369,0.34 -0.486,0.458 1.373,-0.161 2.498,-0.062 3.259,0.057 1.139,0.178 2.543,0.396 3.89,1.43 0.792,0.608 1.287,1.285 1.572,1.744 0.574,0.028 1.219,0.096 1.916,0.229 C -0.77,-0.204 -0.369,-0.105 0,0"],["#ffdb00",253.0962,621.0238,"m 0,0 c 0,0 -0.901,0.9 -1.587,2.316 -0.686,1.415 -1.116,3.174 -1.116,3.174 0,0 -0.557,-1.544 -0.729,-4.332 -0.171,-2.788 -0.214,-8.407 -0.214,-8.407 0,0 1.887,-2.788 3.088,-5.19 1.201,-2.402 2.96,-5.49 2.96,-5.49 l 0.472,1.458 c -0.904,2.712 -1.514,5.067 -1.931,6.906 -0.66,2.914 -0.99,4.412 -0.986,6.391 0,0 0,0.096 0.043,3.174"],["#ffdb00",255.3408,601.9076,"m 0,0 c 0,0 -5.776,11.038 -8.75,14.927 -2.974,3.889 -6.349,6.577 -8.064,8.064 -1.716,1.487 -2.974,2.116 -3.66,2.516 -0.687,0.4 -1.888,0.972 -1.888,0.972 0.526,-0.419 1.21,-0.985 1.988,-1.68 0,0 2.048,-1.829 3.96,-3.982 5.588,-6.288 8.922,-13.839 8.922,-13.839 0.946,-2.142 1.577,-3.972 2.516,-6.692 0,0 0.509,-1.472 2.517,-7.778 L 0,-8.979 c -0.306,1.424 -0.553,3.277 -0.458,5.433 C -0.398,-2.207 -0.219,-1.015 0,0"],["#ffdb00",248.335,594.2587,"m 0,0 -4.118,-3.475 c 0,0 0.258,-3.345 1.759,-8.064 1.501,-4.718 3.431,-7.591 3.431,-7.591 0,0 -0.858,4.675 -1.244,9.565 C -0.558,-4.675 0,0 0,0"],["#ffdb00",272.0547,574.6136,"m 0,0 c -3.366,5.284 -6.838,9.055 -9.437,11.538 -3.598,3.44 -6.643,5.481 -7.506,6.048 -2.14,1.408 -4.071,2.441 -5.576,3.174 -0.062,-0.093 -0.3,-0.245 -0.3,-0.515 0,-0.343 -0.3,-5.576 -0.3,-5.576 0,0 1.565,-0.986 3.431,-2.3 1.328,-0.934 3.128,-2.265 5.233,-4.263 1.372,-1.301 2.348,-2.398 2.96,-3.087 0.722,-0.816 1.649,-1.956 3.474,-4.204 1.296,0.05 2.8,0.022 4.461,-0.172 C -2.242,0.49 -1.049,0.258 0,0"],["#ffdb00",281.7485,571.2679,"m 0,0 c 0,0 -0.644,1.029 -1.072,1.758 -0.429,0.73 -0.773,1.545 -0.773,1.545 -4.589,2.277 -7.329,5.157 -8.75,6.905 -0.623,0.768 -2.328,2.895 -3.646,5.877 -1.63,3.688 -2.518,6.959 -2.53,6.863 -0.141,-1.118 -0.424,-4.903 -0.3,-5.963 0.041,-0.643 0.129,-1.381 0.3,-2.187 0.157,-0.743 0.354,-1.403 0.558,-1.973 0,0 2.573,-2.617 4.16,-4.761 1.587,-2.145 3.217,-4.976 3.217,-4.976 1.503,-0.426 3.08,-0.922 4.718,-1.501 C -2.666,1.074 -1.292,0.541 0,0"],["#ffdb00",289.5122,564.6625,"m 0,0 c -1.234,0.4 -2.954,1.143 -4.547,2.616 -1.16,1.073 -1.223,1.581 -2.359,2.531 -1.136,0.95 -2.183,1.37 -5.19,2.359 -3.461,1.139 -5.191,1.708 -6.048,1.888 -3.519,0.738 -6.898,0.666 -8.793,0.514 -1.072,-0.086 -2.23,-0.386 -2.23,-0.386 1.07,-0.143 2.515,-0.376 4.203,-0.772 1.705,-0.4 3.139,-0.736 4.933,-1.501 2.069,-0.882 3.573,-1.889 4.332,-2.402 1.532,-1.036 1.654,-1.34 3.003,-2.188 1.636,-1.029 3.09,-1.609 3.86,-1.887 1.564,-0.565 4.392,-1.551 7.806,-0.986 C -0.591,-0.142 -0.235,-0.06 0,0"],["#ffdb00",291.2705,565.1771,"m 0,0 c 0.093,0.804 0.142,1.766 0.072,2.845 -0.052,0.791 -0.158,1.506 -0.286,2.131 -3.53,0.747 -5.762,2.119 -7.078,3.345 -3.131,2.917 -5.061,6.22 -5.061,6.22 0.1,-0.591 0.268,-1.426 0.558,-2.402 0.355,-1.2 1.378,-4.245 3.946,-7.378 0.225,-0.276 1.35,-1.632 3.131,-3.045 0.331,-0.263 2.464,-1.931 3.86,-1.802 0.086,0.008 0.916,0.092 0.916,0.092 C 0.058,0.006 0.04,0.004 0,0"],["#ffdb00",291.1421,564.5336,"m 0,0 c 0,0 -1.587,-0.3 -3.303,-1.544 -1.716,-1.244 -2.359,-1.544 -2.359,-1.544 0,0 -0.046,-0.031 -0.129,-0.086 1.101,-0.3 2.202,-0.6 3.303,-0.901 0.421,0.587 0.878,1.189 1.373,1.802 0.325,0.403 0.65,0.789 0.972,1.158 C -0.095,-0.743 -0.048,-0.372 0,0"],["#ffdb00",294.4019,569.2089,"m 0,0 -2.659,1.587 c 0,0 0.343,-2.273 0.343,-3.732 0,-1.458 -0.343,-3.903 -0.343,-3.903 L 0,-4.461 Z"],["#ffdb00",264.5483,585.2079,"m 0,0 c -0.229,0.807 -0.333,1.47 -0.386,1.93 -0.079,0.696 -0.131,1.712 -0.131,1.716 -0.534,0.55 -1.288,1.408 -2.014,2.574 -0.292,0.469 -0.973,1.622 -2.101,5.147 -0.811,2.533 -1.217,3.8 -1.459,5.362 0,0 -0.127,0.821 -0.429,5.447 0,0 -1.93,-2.831 -2.273,-7.764 -0.343,-4.933 0.558,-7.42 0.558,-7.42 C -6.901,6.083 -5.862,5.265 -5.147,4.675 -4.354,4.021 -3.721,3.443 -2.488,2.316 -1.439,1.358 -0.585,0.556 0,0"],["#ffdb00",259.4014,641.369,"m 0,0 c 0,0 1.086,2.86 1.086,4.976 0,2.116 -1.544,4.918 -1.544,4.918 0,0 -1.029,-1.487 -1.315,-3.946 C -2.059,3.489 -0.629,0 -0.629,0 c 0,0 0.007,-0.008 0.243,-0.271 -0.078,4.593 -0.086,5.083 0.024,5.59 0.013,0.062 0.212,-1.17 0.233,-2.416 0.03,-1.748 -0.2,-3.124 -0.043,-3.153 0.03,-0.005 0.08,0.035 0.172,0.25"],["#ffdb00",259.6147,641.2264,"m 0,0 c 0,0 2.436,1.703 4.42,2.141 1.984,0.437 4.96,-0.562 4.96,-0.562 0,0 -1.162,-1.361 -3.403,-2.162 -2.241,-0.801 -5.835,-0.061 -5.835,-0.061 0,0 -0.01,0.006 -0.31,0.193 C 4.157,0.419 4.618,0.513 5.069,0.73 5.124,0.756 3.924,0.705 2.75,0.469 1.104,0.138 -0.133,-0.382 -0.196,-0.228 -0.208,-0.198 -0.181,-0.138 0,0"],["#ffdb00",262.1357,645.5585,"M 0,0 C 0.29,0.303 0.669,0.732 1.062,1.287 1.581,2.019 2.358,3.301 2.82,5.104 3.386,7.312 3.16,9.055 2.906,9.565 2.912,9.557 2.915,9.554 2.917,9.554 2.93,9.561 2.804,9.861 2.542,10.455 2.291,10.248 1.93,9.925 1.544,9.487 0.246,8.013 -0.233,6.473 -0.547,5.426 c 0,0 -0.401,-1.339 -0.525,-3.142 -0.059,-0.854 -10e-4,-1.246 0.053,-1.501 0,0 0.026,-0.12 0.279,-1.04 0,0 1.462,5.447 1.75,5.962 C 1.091,5.851 1.143,5.909 1.171,5.899 1.258,5.87 1.071,5.117 1.01,4.868 0.417,2.48 -0.429,0.064 -0.558,-0.322 -0.571,-0.361 -0.452,-0.341 -0.29,-0.214 -0.193,-0.143 -0.097,-0.072 0,0"],["#ffdb00",262.7896,644.1644,"m 0,0 c 0.806,-0.196 2.376,-0.455 4.204,0.064 2.378,0.676 3.675,2.338 3.989,2.617 0.386,0.343 0.386,0.6 0.386,0.6 0,0 -2.617,0.558 -4.118,0.344 C 2.96,3.41 1.587,2.596 0.601,1.802 -0.386,1.008 -0.986,0.45 -0.986,0.45 -0.265,0.613 0.312,0.759 0.687,0.858 1.6,1.098 2.064,1.248 3.088,1.501 3.746,1.664 4.649,1.885 4.676,1.802 4.687,1.769 4.548,1.693 4.418,1.63 4.17,1.553 3.798,1.44 3.346,1.308 1.993,0.915 1.316,0.718 0.601,0.579 -0.362,0.392 -0.942,0.368 -0.943,0.257 -0.945,0.154 -0.439,0.062 0,0"],["#ffdb00",265.7065,650.4481,"M 0,0 C 0,0 1.823,0.515 3.582,3.11 5.34,5.705 5.512,9.651 5.512,9.651 4.688,9.302 2.738,8.344 1.265,6.177 -0.499,3.582 -0.439,0.93 -0.386,0.086 c 0.808,1.4 1.393,2.536 1.78,3.321 0,0 1.076,2.185 1.501,2.191 10e-4,0 0.002,0 0.003,-10e-4 C 3.022,5.521 -0.214,0 -0.214,0 Z"],["#ffdb00",264.8701,649.0541,"m 0,0 c 0,0 1.565,-0.943 4.804,-0.729 3.238,0.214 5.533,2.209 5.533,2.209 0,0 -0.552,0.38 -1.49,0.71 C 7.012,2.835 5.04,2.595 5.04,2.595 2.892,2.348 1.307,1.339 0.097,0.568 -0.062,0.467 -0.192,0.38 -0.279,0.322 0.425,0.476 1.469,0.687 2.745,0.879 4.721,1.177 6.513,1.316 6.52,1.266 6.524,1.228 5.547,0.936 2.531,0.601 1.373,0.472 -0.236,0.129 -0.236,0.129 Z"],["#ffdb00",269.3955,652.2284,"m 0,0 c 0.845,0.069 2.879,0.349 4.868,1.844 2.192,1.648 3.007,3.778 3.267,4.569 0,0 -2.86,0.142 -5.319,-2.088 -2.459,-2.231 -2.974,-4.118 -2.974,-4.118 0,0 3.689,3.06 4.147,3.403 C 4.446,3.953 4.561,3.696 4.418,3.582 3.881,3.152 1.156,0.967 0.757,0.636 0.587,0.495 0.343,0.29 0.343,0.29 0.208,0.176 0.091,0.078 0,0"],["#eb222f",294.8867,600.765,"m 0,0 c -0.149,0 -0.229,-0.183 -0.302,-0.708 -0.512,-2.192 -1.036,-3.276 -1.385,-3.799 -0.426,-0.638 -0.416,-0.832 -0.364,-0.937 0.033,-0.066 0.097,-0.109 0.177,-0.109 0.211,0 0.595,0.294 0.708,0.545 0.037,0.079 0.085,0.177 0.145,0.294 0.16,0.306 0.383,0.731 0.584,1.252 0.007,-1.058 0.071,-2.983 0.437,-2.983 0.366,0 0.42,2.062 0.427,2.994 C 0.624,-3.968 0.842,-4.388 1,-4.692 1.064,-4.816 1.117,-4.923 1.156,-5.008 1.275,-5.264 1.66,-5.553 1.875,-5.553 c 0.079,0 0.144,0.043 0.177,0.109 0.052,0.105 0.051,0.299 -0.375,0.937 C 0.953,-3.421 0.476,-1.481 0.302,-0.708 0.219,-0.119 0.123,0 0,0"],["#eb222f",300.3613,600.765,"m 0,0 c -0.149,0 -0.229,-0.183 -0.302,-0.708 -0.512,-2.192 -1.036,-3.276 -1.385,-3.799 -0.426,-0.638 -0.416,-0.832 -0.364,-0.937 0.033,-0.066 0.097,-0.109 0.177,-0.109 0.211,0 0.596,0.294 0.708,0.545 0.037,0.079 0.085,0.177 0.145,0.294 0.16,0.306 0.383,0.731 0.584,1.252 0.007,-1.058 0.072,-2.983 0.437,-2.983 0.365,0 0.42,2.062 0.427,2.994 0.196,-0.517 0.415,-0.937 0.573,-1.241 0.064,-0.124 0.117,-0.231 0.156,-0.316 0.119,-0.256 0.503,-0.545 0.718,-0.545 0.08,0 0.145,0.043 0.178,0.109 0.052,0.105 0.051,0.299 -0.375,0.937 C 0.953,-3.421 0.476,-1.481 0.302,-0.708 0.219,-0.119 0.123,0 0,0"],["#eb222f",0,0,"m 298.708,622.8051 c 0,-0.618 -0.5,-1.118 -1.118,-1.118 -0.617,0 -1.118,0.5 -1.118,1.118 0,0.617 0.501,1.118 1.118,1.118 0.618,0 1.118,-0.501 1.118,-1.118"],["#000096",0,0,"m 317.1094,659.1927 c 0,-10.776 -8.734,-19.512 -19.51,-19.512 -10.776,0 -19.51,8.736 -19.51,19.512 0,10.775 8.734,19.51 19.51,19.51 10.776,0 19.51,-8.735 19.51,-19.51"],["#ffffff",304.1279,657.4476,"m 0,0 4.742,-4.759 -6.496,1.729 1.73,-6.495 -4.759,4.742 -1.745,-6.48 -1.745,6.48 -4.759,-4.742 1.729,6.495 -6.496,-1.729 4.742,4.751 -6.479,1.753 6.479,1.745 -4.742,4.759 6.496,-1.729 -1.729,6.487 4.759,-4.735 1.745,6.479 1.745,-6.479 4.759,4.735 L -1.754,6.52 4.742,8.249 0,3.49 6.479,1.745 Z"],["#000096",304.9668,659.1927,"m 0,0 c 0,-4.07 -3.298,-7.369 -7.367,-7.369 -4.071,0 -7.368,3.299 -7.368,7.369 0,4.069 3.297,7.368 7.368,7.368 C -3.298,7.368 0,4.069 0,0"],["#ffffff",297.5996,665.6967,"m 0,0 c 3.592,0 6.504,-2.912 6.504,-6.504 0,-3.592 -2.912,-6.504 -6.504,-6.504 -3.592,0 -6.504,2.912 -6.504,6.504 C -6.504,-2.912 -3.592,0 0,0"]];function qn(i,e,t,n,s,r,a=!1){let o=document.createElement("canvas");o.width=o.height=96;let c=o.getContext("2d"),l=c.createRadialGradient(48,48,0,48,48,48);for(let[d,f]of[[0,1],[.11,.83],[.24,.48],[.5,.14],[.8,.028],[1,0]])l.addColorStop(d,"rgba(255,255,255,"+f+")");c.fillStyle=l,c.fillRect(0,0,96,96);let u={map:new zt(o),color:i,transparent:!0,depthWrite:!1,toneMapped:!1,blending:pa},h=a?new Wr(new Hs(u)):new Re(new Dt(1,1),new _t(u));return r<0&&!a&&(h.rotation.y=Math.PI),h.position.set(n,s,r),h.scale.set(e,t,1),h.renderOrder=9,h}var{PI:zv,abs:Hv,sin:Vv,cos:Gv,pow:Wv,sqrt:Xv,max:qv,min:Yv}=Math;var Ci=null;function Kd(i=!1){let e=0,t=0,n=0,s=0;return{night:i,get metres(){return e},get waiting(){return t},get seconds(){return n},get fare(){let r=Math.floor((Math.max(0,e-1250)+1e-7)/200);return(i?105:85)+5*(r+Math.floor((t+1e-7)/60))},sample(r,a,o){let c=a-n;if(c<=0)return;n=a;let l=Math.max(0,r-s);s=r,e+=l*Math.min(1,c/o),l<=o*5/3.6+1e-10&&(t+=c)}}}var ur=P,Qv=new ur(0,1,0),g3=[[0,2.6,9.45],[-4.3,3.3,9.45],[-8,4.15,9.22],[-11,4.1,8.8],[-12,3.6,6.55],[-10.75,3.2,4.2],[-7.8,3.15,3.65],[-5.1,3.56,3.2],[-4,4.29,1],[-5.2,4.92,-1.4],[-8.8,4.68,-2.25],[-10.85,4.2,-3.65],[-10,3.79,-5.35],[-6.2,3.01,-5.6],[-1.6,2.6,-5.6],[3.7,2.8,-5.6],[7.5,3.3,-5.6],[10.5,3.9,-5.55],[11.7,4.51,-4],[10.5,4.95,-2.15],[6,4.96,-1.33],[2.6,4.05,-1],[.25,3.53,.65],[1,3.45,3.25],[4,4.25,4.25],[7.6,4.6,4.45],[10.5,4.15,4.9],[11.8,4.12,7],[10.2,4.12,9.25],[6.1,3.48,9.75],[3,2.9,9.5]],Jd=new ji(g3.map(i=>new ur(...i)),!0);Jd.arcLengthDivisions=3e3;function x3(){let i=new Zs,e=(r,a)=>new ur(r,5.15,a+1.2),t=e(0,8.2);function n(r,a){let o=e(r,a);i.add(new js(t,o)),t=o}function s(r,a,o,c){let l=e(o,c),u=.55228475,h=t.clone().add(new ur(r*u,0,a*u)),d=l.clone().add(new ur(a*u,0,-r*u));i.add(new Ys(t,h,d,l)),t=l}return n(-8.4,8.2),s(-3.8,0,-12.2,4.4),n(-12.2,-4.4),s(0,-3.8,-8.4,-8.2),n(8.4,-8.2),s(3.8,0,12.2,-4.4),n(12.2,4.4),s(0,3.8,8.4,8.2),n(0,8.2),i}var $v=x3(),b3=[[0,8,2.2],[0,13.08,1.95],[0,18.3,1.85],[.28,22.2,1.79],[2,24.8,1.56],[6,25.6,1.54],[10.8,24.22,1.91],[12.65,20,2.65],[12.27,14.8,2.52],[12.94,10.2,2.22],[13.52,7.25,2.1],[11.83,4.82,1.84],[10.91,2.45,1.6],[10.89,.9,1.57],[10.86,-.65,1.62],[10.1,-3.3,2.1],[7,-4.65,2.65],[3,-4.6,3.18],[.8,-2.85,3.1],[.6,.7,2.75],[0,4.5,2.52]],_3=new ji(b3.map(([i,e,t])=>new ur(i,t,e)),!0);_3.arcLengthDivisions=2400;var Qd=!1,Ru=!1,Lc=!1,hr=Jd,Pu=hr.getLength();var y3=i=>((Lc?-i:i)%1+1)%1;function Dc(i){let e=y3(i);return Ru?hr.getPoint(e):hr.getPointAt(e)}var $d="./case-assets/driver-jack.webp";function e0(i,e){if(!e.getObjectByName("boot_paint"))return;function t(a,o,c,l){let u=new mt;u.name=a,u.position.set(o,c,l),e.add(u);for(let h of[...e.children])h.name.startsWith(a+"_")&&(u.add(h),h.position.sub(u.position));return u}function n(a,o,c,l){let u=t("d"+a+"L",o,0,c),h=t("d"+a+"R",-o,0,c);return d=>{u.rotation.y=-l*d,h.rotation.y=l*d}}let s=t("boot",0,157,-179),r=M3(e,s);r(),i.userData.crossPanels={front:n("F",91,86,1.07),rear:n("B",93,-33,1.03),carrier:s,boot:a=>{s.rotation.x=1.35*a,r()}}}function M3(i,e){let t=new ot({color:1777701,metalness:.44,roughness:.38}),n=new ot({color:12043210,metalness:.85,roughness:.21}),s=new Pt(1.15,1.15,1,12),r=new Pt(.51,.51,1,10),a=new hn(1.64,10,7),o=new P(0,1,0),c=new P,l=[-1,1].map(u=>{let h=new Re(a,t),d=new Re(a,t),f=new Re(s,t),p=new Re(r,n);h.position.set(u*64,106,-222);let x=new P(u*60,140,-195).sub(e.position);return f.scale.y=32,i.add(h,d,f,p),()=>{h.visible=d.visible=p.visible=f.visible=e.rotation.x>.015,d.position.copy(x).applyQuaternion(e.quaternion).add(e.position),c.subVectors(d.position,h.position);let g=c.length();c.normalize(),f.quaternion.setFromUnitVectors(o,c),p.quaternion.copy(f.quaternion),f.position.copy(d.position).addScaledVector(c,-16),p.scale.y=g-31,p.position.copy(h.position).addScaledVector(c,p.scale.y/2)}});return()=>{for(let u of l)u()}}function Ta(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new zt(t);return n.colorSpace=ct,n.anisotropy=4,{map:n,g:t.getContext("2d")}}var S3='"PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function Gt(i,e,t,n,s,r,a="left"){i.fillStyle=r,i.textBaseline="middle",i.textAlign=a,i.font="bold "+s+"px "+S3,i.fillText(e,t,n)}function It(i,e,t,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()}function T3(i){let{map:e,g:t}=Ta(512,288),n=Ta(512,288).g;e.flipY=!1;let s=i.material.map;s&&(e.offset.copy(s.offset),e.repeat.copy(s.repeat),e.rotation=s.rotation,e.center.copy(s.center)),i.material.map?.dispose(),i.material.dispose(),i.material=new _t({map:e,side:ut,toneMapped:!1});let r,a,o;function c(){r=hr,a=Lc;let l=Array.from({length:321},(x,g)=>Dc(g/320)),u=new At().setFromPoints(l),h=u.getCenter(new P),d=Math.min(454/(u.max.x-u.min.x),181/(u.max.z-u.min.z));o=x=>[256+(x.x-h.x)*d,164+(x.z-h.z)*d],It(n,0,0,512,288,0,"#0b1925"),n.strokeStyle="#172f40",n.lineWidth=1,n.beginPath();for(let x=-512;x<710;x+=36)n.moveTo(x,0),n.lineTo(x-160,288),n.moveTo(x,0),n.lineTo(x+160,288);n.stroke(),It(n,0,0,512,43,0,"#102a3d"),Gt(n,Qd?"\u57CE\u5E02\u666F\u89C0\u7DDA":Ru?"\u56DB\u5F4E\u5916\u5708":"\u5C55\u5834\u8CFD\u9053",18,22,23,"#edfcff"),Gt(n,(a?"\u53CD\u5411":"\u6B63\u5411")+"    "+(Pu/100).toFixed(2)+" km",493,22,20,"#8debd9","right"),n.beginPath(),l.forEach(x=>n.lineTo(...o(x))),n.closePath();for(let[x,g]of[["#07111a",22],["#1e847e",15],["#75ffe1",8]])n.lineWidth=g,n.strokeStyle=x,n.stroke();let[f,p]=o(l[0]);for(let x=0;x<8;x++)It(n,f-10+x%4*5,p-5+(x>>2)*5,5,5,0,(x+(x>>2))%2?"#fff":"#061322")}return(l,u=1)=>{(r!==hr||a!==Lc)&&c();let h=l/(Pu*10),[d,f]=o(Dc(h)),[p,x]=o(Dc(h+.001*u));t.drawImage(n.canvas,0,0),t.save(),t.translate(d,f),t.rotate(Math.atan2(x-f,p-d)),t.beginPath(),t.moveTo(19,0),t.lineTo(-13,13),t.lineTo(-8,0),t.lineTo(-13,-13),t.closePath(),t.lineWidth=6,t.strokeStyle="#08131d",t.stroke(),t.fillStyle="#ffbd3b",t.fill(),t.restore(),e.needsUpdate=!0}}function t0(i){let e=i.attributes.position,t=i.index.array,n=Uint32Array.from({length:e.count},(r,a)=>a);function s(r){for(;n[r]!==r;)r=n[r]=n[n[r]];return r}for(let r=0;r<t.length;r+=3){let a=s(t[r]);n[s(t[r+1])]=a,n[s(t[r+2])]=a}return s}function w3(i,e){let t=[],n=[];function s(o){let c=t.length/3;for(let l of o)t.push(...l);for(let l=1;l<o.length;l++,c+=2)n.push(c,c+1,c+2,c+1,c+3,c+2)}for(let o of[-1,1])s([[67.3*o,127.5,-34.3,68*o,127,-39.6],[74.4*o,112.4,-31.7,74.4*o,111.4,-36.8],[73.7*o,46.1,-20.7,73.7*o,46.1,-25.7]]);s([[-22.6,123.8,-135.5,-17.1,124.2,-135],[-21.8,123.4,-130.3,-16.2,123.4,-130.3],[-15.9,76.3,-109.1,-10.7,76.7,-108.4],[-15.3,63,-108.9,-10.3,63,-108.5]]);let r=new et;r.setAttribute("position",new je(t,3)),r.setIndex(n),r.computeVertexNormals();let a=new Re(r,new ot({color:e?2631984:13702688,side:ut,roughness:.8}));a.name="BeltWebbing",i.add(a)}function A3(i,e,t){let n=e.getObjectByName("frame_cabin");if(!n?.geometry.index)return;let{position:s,color:r}=n.geometry.attributes;if(!r)return;n.updateWorldMatrix(!0,!1);let a=i.matrixWorld.clone().invert().multiply(n.matrixWorld),o=new P,c=t0(n.geometry),l=new Map;for(let d=0;d<s.count;d++){o.fromBufferAttribute(s,d).applyMatrix4(a);let f=c(d);l.has(f)||l.set(f,new At),l.get(f).expandByPoint(o)}let u=new Set,h=new Set;for(let[d,{min:f,max:p}]of l){let x=Math.abs((f.x+p.x)/2),g=p.x-f.x,m=g>120&&f.y>141&&p.y>161,_=x>27&&x<42&&f.y>150&&f.z>9&&p.z<34&&g>27;if((m||_)&&u.add(d),t||p.y-f.y<56||g>14)continue;let b=x>69&&x<73&&f.z>-41&&p.z<-19,y=x>65&&x<69&&f.z<-131&&p.z<-96,w=x>15&&x<18&&f.z<-131&&p.z<-104;(b||y||w)&&h.add(d)}for(let d=0;d<s.count;d++){let f=c(d);if(h.has(f))r.setXYZ(d,.64,.007,.014);else if(u.has(f)){let p=Math.min(.047,r.getY(d)*.27);r.setXYZ(d,p*.91,p,p*1.1)}else{if(o.fromBufferAttribute(s,d).applyMatrix4(a),o.z>-137||o.z<-226||Math.abs(o.y-64)>.3||r.getX(d)<.05)continue;let p=r.getX(d)*.055;r.setXYZ(d,p*.96,p,p*1.07)}}r.needsUpdate=!0}var n0="\u9673 \u6CF0 \u904B",i0="JACK  CHEN";function E3(i,e,t){let n=[[86,-45.4,.4],[89,-46.2,.4],[98,-50.1,.6],[106,-55,.8],[114,-60,1.3]],s=new Dt(32,28,12,14),r=s.attributes.position;for(let u=0;u<r.count;u++){let h=-r.getX(u),d=r.getY(u)+100,f=n.findIndex(v=>v[0]>=d),[p,x,g]=n[Math.max(0,f-1)],[m,_,b]=n[f],y=(d-p)/(m-p||1),w=Vt.lerp(x,_,y)+Vt.lerp(g,b,y)*(h/16)**2;r.setXYZ(u,-39+h,d,w-1.05)}s.computeVertexNormals();let{g:a,map:o}=Ta(640,640),c=new Re(s,new ot({map:o,roughness:.56,metalness:0,alphaTest:.4,emissiveMap:o,emissive:16777215,emissiveIntensity:.13}));c.name="PassengerSeatDriverCard",i.add(c),It(a,0,0,640,640,28,"#17191c"),a.lineWidth=2,a.strokeStyle="#7b8083",a.setLineDash([7,6]),a.beginPath(),a.roundRect(12,12,616,616,20),a.stroke(),a.setLineDash([]),It(a,28,30,584,103,8,"#ac2021"),Gt(a,"\u89AA\u611B\u7684\u4E58\u5BA2  \u8ACB\u7E6B\u597D\u5B89\u5168\u5E36",320,64,36,"white","center"),Gt(a,"PLEASE FASTEN YOUR SEAT BELT",320,107,21,"white","center"),It(a,28,152,584,284,9,"#aeb6b3"),It(a,35,159,570,268,6,"#f6f2df"),Gt(a,e?"\u8A08\u7A0B\u8ECA\u99D5\u99DB\u4EBA":"\u591A\u5143\u8A08\u7A0B\u8ECA\u99D5\u99DB\u4EBA",227,207,32,"#214453"),It(a,230,237,336,3,1,"#677a7c"),It(a,57,190,147,189,3,"#d6e7ef"),Gt(a,n0,227,292,52,"#1e2b2f"),Gt(a,i0,230,354,29,"#304f59"),Gt(a,"S K Y   R U S H",229,396,19,"#637874"),t.addEventListener("load",()=>{a.drawImage(t,57,232,147,147),o.needsUpdate=!0,i.userData.redraw?.()},{once:!0});function l({text:u}){It(a,28,459,584,150,8,"#f6f6ee"),cr(a,u,320,534,540,111,"#991b22"),o.needsUpdate=!0}i.addEventListener("platechange",l),l(i.userData.registration)}function C3(i,e){let t=new ot({color:1317149,roughness:.62});function n(u,h,d,f,p,x,g){let m=new Re(new Ai(f,p,x,2,g),t);m.position.set(u,h,d),i.add(m)}function s(u,h,d,f,p,x,g){let m=new Re(new Dt(x,g),new _t({map:h,toneMapped:!1}));m.name=u,m.position.set(d,f,p),m.rotation.y=Math.PI,i.add(m)}let r=Ta(540,262),a=r.g;n(-42,113.5,79,25,1.8,7,.65),n(-42,119.8,79,24,12.5,1,.5),It(a,0,0,540,262,8,"#fffced"),It(a,0,0,540,56,0,"#0f3347"),Gt(a,"SKY RUSH    \u8A08\u7A0B\u8ECA\u99D5\u99DB\u4EBA",24,30,28,"#fff"),It(a,15,72,166,171,6,"#d6e7ef"),Gt(a,n0,207,130,53,"#0b2439"),Gt(a,i0,210,191,31,"#406477"),It(a,208,220,299,7,2,"#f0ba3e"),s("DriverCard",r.map,-42,119.8,78.45,23.3,11.4),e.onload=()=>{a.drawImage(e,16,77,164,164),r.map.needsUpdate=!0,i.userData.redraw?.()};let{map:o,g:c}=Ta(640,228);n(-2,119,66,15,8,6,1),n(-2,126.2,65,24.5,9.5,5.6,1.1),s("Taximeter",o,-2,126.2,62.1,23.4,8.35),It(c,0,0,640,228,18,"#22282d"),It(c,8,8,624,147,11,"#060b0e"),Gt(c,"\u8A08\u7A0B\u8ECA\u8A08\u8CBB\u8868",26,36,22,"#dde4e9"),Gt(c,"\u91D1 \u984D",250,48,25,"#ffca65"),Gt(c,"\u5143",596,108,26,"#ffca65"),["\u7A7A\u8ECA","\u8A08\u7A0B","\u505C\u9336","\u5217\u5370","\u52A0\u6210","\u5207\u63DB"].forEach((u,h)=>{It(c,17+h*103,165,90,49,9,h===1?"#69efce":"#ced3d2"),Gt(c,u,62+h*103,190,25,"#121920","center")});let l="";return({metres:u,waiting:h,night:d,fare:f})=>{let p=(u/1e3).toFixed(2),x=Math.floor(h)%60,g=p+"/"+f+"/"+d+"/"+x;if(g===l)return;l=g,It(c,14,62,294,80,0,"#060b0e"),Gt(c,p+" km",26,84,29,"#ffeeac"),Gt(c,(d?"\u591C\u9593":"\u65E5\u9593")+"  \u4F4E\u901F "+String(x).padStart(2,"0")+" \u79D2",26,125,22,"#71efd1"),It(c,310,12,276,130,0,"#060b0e");let m=[63,6,91,79,102,109,125,7,127,111],_=String(f).padStart(4);for(let b=0;b<4;b++){let y=_[b]===" "?0:m[+_[b]];[[7,0,40,8],[47,6,8,46],[47,58,8,46],[7,102,40,8],[0,58,8,46],[0,6,8,46],[7,51,40,8]].forEach(([w,v,C,L],T)=>{It(c,315+b*68+w,23+v,C,L,4,y&1<<T?"#ffcc57":"#261e12")})}o.needsUpdate=!0}}function R3(i,e){let t=e.getObjectByName("frame_chrome");if(!t)return;t.updateMatrix();let n=t.geometry,s=n.index.array,{position:r}=n.attributes,a=new Map,o=[],c=[],l=[],u=new Le(14817308),h=new Le(2237225),d=(b,y)=>{c.push(b.x,b.y,b.z),l.push(y.r,y.g,y.b)},f=b=>(a.has(b)||a.set(b,new P().fromBufferAttribute(r,b).applyMatrix4(t.matrix)),a.get(b)),p=[[11.02,12.94,65.08,67.59,-14.72,-11.06],[-13,-11.16,61.28,63.76,-18.47,-14.71],[14.08,16.03,61.8,63.7,-108.58,-104.5],[-16.04,-14.09,61.8,63.7,-108.58,-104.5]];for(let b=0;b<s.length;b+=3){let y=f(s[b]),w=Math.abs(y.x),v=w>=10.5&&w<14.4&&y.y>54&&y.y<68&&y.z>-23&&y.z<-10,C=(w>13.7&&w<17.4||y.x>4.3&&y.x<13.1)&&y.y>54&&y.y<64&&y.z>-112&&y.z<-103.9;if(!v&&!C){o.push(s[b],s[b+1],s[b+2]);continue}let L=[y,f(s[b+1]),f(s[b+2])],[T,M,I,N,H,W]=p[(v?0:2)+(y.x<0?1:0)],q=L.every(G=>G.x>=T&&G.x<=M&&G.y>=I&&G.y<=N&&G.z>=H&&G.z<=W);for(let G of L)d(G,q?u:h)}if(!c.length)return;s.set(o),n.setDrawRange(0,o.length);let x=new Ai(1.7,.62,3.55,1,.19);x.rotateX(.67).translate(5.93,62.65,-106.49);let g=new P;for(let b=0;b<x.attributes.position.count;b++)d(g.fromBufferAttribute(x.attributes.position,b),u);x.dispose();let m=new et;m.setAttribute("position",new je(c,3)),m.setAttribute("color",new je(l,3)),m.computeVertexNormals();let _=new Re(m,new ot({vertexColors:!0,side:ut,roughness:.68}));_.name="BuckleTrim",i.add(_)}function P3(i,e){let t=e.getObjectByName("frame_glass");if(!t?.geometry.index)return;let n=t.geometry,s=n.attributes.position,r=n.index.array,a=new P,o=t0(n);t.updateMatrix();let c=new Set,l=[],u=[];for(let h=0;h<s.count;h++)a.fromBufferAttribute(s,h).applyMatrix4(t.matrix),a.z>26&&a.y>107&&Math.abs(a.x)<60&&c.add(o(h));for(let h=0;h<r.length;h+=3)(c.has(o(r[h]))?u:l).push(r[h],r[h+1],r[h+2]);r.set(l),r.set(u,l.length),i.userData.cabinView=h=>{i.userData.cabinTrim(h),i.dispatchEvent({type:"cabinview",inside:h}),n.setDrawRange(0,h?l.length:r.length)}}function s0(i,e,t){P3(i,e),i.userData.crossPanels?R3(i,e):w3(i,t),A3(i,e,t);let n=e.getObjectByName("frame_nav");if(!n)return;let s=new Image;E3(i,t,s);let r=T3(n),a=t?C3(i,s):null;s.src=$d,r(0),a?.(Kd());let o=-1;i.userData.resetCabin=c=>{o=-1,r(0),a?.(c)},i.userData.updateCabin=(c,l,u,h)=>{!u||l-o<.1&&!c.finish||(o=l,r(c.s,c.direction),a?.(h))}}var r0={Uber:{viewBox:"0 0 926.906 321.777",paths:["M53.328,229.809c3.917,10.395,9.34,19.283,16.27,26.664c6.93,7.382,15.14,13.031,24.63,16.948   c9.491,3.917,19.81,5.875,30.958,5.875c10.847,0,21.015-2.034,30.506-6.102s17.776-9.792,24.856-17.173   c7.08-7.382,12.579-16.194,16.496-26.438c3.917-10.244,5.875-21.692,5.875-34.347V0h47.453v316.354h-47.001v-29.376   c-10.545,11.147-22.974,19.734-37.285,25.761c-14.312,6.025-29.752,9.038-46.323,9.038c-16.873,0-32.615-2.938-47.228-8.813   c-14.612-5.875-27.267-14.235-37.962-25.082S15.441,264.006,9.265,248.79C3.088,233.575,0,216.628,0,197.947V0h47.453v195.236   C47.453,207.891,49.411,219.414,53.328,229.809z","M332.168,0v115.243c10.545-10.545,22.748-18.905,36.607-25.082s28.924-9.265,45.193-9.265   c16.873,0,32.689,3.163,47.453,9.49c14.763,6.327,27.567,14.914,38.414,25.761s19.434,23.651,25.761,38.414   c6.327,14.764,9.49,30.431,9.49,47.002c0,16.57-3.163,32.162-9.49,46.774c-6.327,14.613-14.914,27.343-25.761,38.188   c-10.847,10.847-23.651,19.434-38.414,25.761c-14.764,6.327-30.581,9.49-47.453,9.49c-16.27,0-31.409-3.088-45.419-9.265   c-14.01-6.176-26.288-14.537-36.833-25.082v28.924h-45.193V0H332.168z M337.365,232.746c4.067,9.642,9.717,18.078,16.948,25.309   c7.231,7.231,15.667,12.956,25.308,17.174c9.642,4.218,20.036,6.327,31.184,6.327c10.847,0,21.09-2.109,30.731-6.327   s18.001-9.942,25.083-17.174c7.08-7.23,12.729-15.667,16.947-25.309c4.218-9.641,6.327-20.035,6.327-31.183   c0-11.148-2.109-21.618-6.327-31.41s-9.867-18.303-16.947-25.534c-7.081-7.23-15.441-12.88-25.083-16.947   s-19.885-6.102-30.731-6.102c-10.846,0-21.09,2.034-30.731,6.102s-18.077,9.717-25.309,16.947   c-7.23,7.231-12.955,15.742-17.173,25.534c-4.218,9.792-6.327,20.262-6.327,31.41C331.264,212.711,333.298,223.105,337.365,232.746   z","M560.842,155.014c6.025-14.462,14.312-27.191,24.856-38.188s23.049-19.659,37.511-25.986   s30.129-9.49,47.001-9.49c16.571,0,31.937,3.013,46.098,9.038c14.16,6.026,26.362,14.387,36.606,25.083   c10.244,10.695,18.229,23.35,23.952,37.962c5.725,14.613,8.587,30.506,8.587,47.68v14.914H597.901   c1.507,9.34,4.52,18.002,9.039,25.985c4.52,7.984,10.168,14.914,16.947,20.789c6.779,5.876,14.462,10.471,23.049,13.784   c8.587,3.314,17.7,4.972,27.342,4.972c27.418,0,49.563-11.299,66.435-33.896l32.991,24.404   c-11.449,15.366-25.609,27.418-42.481,36.155c-16.873,8.737-35.854,13.106-56.944,13.106c-17.174,0-33.217-3.014-48.131-9.039   s-27.869-14.462-38.866-25.309s-19.659-23.576-25.986-38.188s-9.491-30.506-9.491-47.679   C551.803,184.842,554.817,169.476,560.842,155.014z M624.339,137.162c-12.805,10.696-21.316,24.932-25.534,42.708h140.552   c-3.917-17.776-12.278-32.012-25.083-42.708c-12.805-10.695-27.794-16.043-44.967-16.043   C652.133,121.119,637.144,126.467,624.339,137.162z","M870.866,142.359c-9.641,10.545-14.462,24.856-14.462,42.934v131.062h-45.646V85.868h45.193v28.472   c5.725-9.34,13.182-16.722,22.371-22.145c9.189-5.424,20.111-8.136,32.766-8.136h15.817v42.482h-18.981   C892.86,126.542,880.507,131.814,870.866,142.359z"]},"55688":{viewBox:"0 0 545 113",paths:["M71.6356 22.8178H85.4841H90.6923C100.836 22.8178 109.719 16.0046 112.343 6.20374L113.898 0.410004H91.4897H77.6413H55.2334H41.385H18.9771L12.9714 22.8178L6.96571 45.2257L0.959991 67.6336H23.3679H37.2163H59.6242L53.6185 90.0414H25.9922C15.8582 90.0414 6.98588 96.8445 4.36154 106.635L2.80714 112.439H25.215H47.6228H61.4713H66.6796C76.8237 112.439 85.7061 105.626 88.3304 95.8251L89.8849 90.0313L95.8906 67.6235L96.0924 66.8563C99.0196 55.935 90.7933 45.2156 79.4884 45.2156H65.64H43.2321L49.2378 22.8078H71.6356V22.8178Z","M175.105 22.8178H188.954H194.162C204.306 22.8178 213.189 16.0046 215.813 6.20374L217.367 0.410004H194.96H181.111H158.703H144.855H122.447L116.441 22.8178L110.436 45.2257L104.43 67.6336H126.838H140.686H163.094L157.088 90.0414H129.462C119.328 90.0414 110.456 96.8445 107.831 106.635L106.277 112.439H128.685H151.093H164.941H170.149C180.294 112.439 189.176 105.626 191.8 95.8251L193.355 90.0313L199.36 67.6235L199.562 66.8563C202.489 55.935 194.263 45.2156 182.958 45.2156H169.11H146.702L152.708 22.8078H175.105V22.8178Z","M308.826 45.2257H294.977H272.569L275.194 35.4349C279.928 17.771 266.614 0.420105 248.325 0.420105L242.319 22.8279L236.313 45.2358H231.105C220.961 45.2358 212.078 52.049 209.454 61.8499L207.9 67.6436H230.307L224.302 90.0515L224.1 90.8186C221.173 101.74 229.399 112.459 240.704 112.459H254.552H276.96H290.809H296.027C306.171 112.459 315.043 105.646 317.668 95.8553L319.222 90.0515L325.228 67.6436L325.43 66.8765C328.357 55.9552 320.131 45.2257 308.826 45.2257ZM260.558 90.0414L266.564 67.6336H288.972L282.966 90.0414H260.558Z","M424.297 0.420105H410.448H388.041H374.192H368.974C358.83 0.420105 349.957 7.23329 347.333 17.0241L345.779 22.8279L339.773 45.2358L339.571 46.0029C338.673 49.3641 338.834 52.695 339.803 55.713C337.138 58.9026 335.11 62.6776 333.979 66.8866L333.777 67.6537L327.771 90.0616L327.57 90.8287C324.642 101.75 332.869 112.469 344.174 112.469H358.022H380.43H394.278H399.487C409.631 112.469 418.503 105.656 421.127 95.8655L422.682 90.0717L428.688 67.6639L428.889 66.8967C429.788 63.5355 429.626 60.2047 428.657 57.1867C431.322 53.9971 433.351 50.222 434.481 46.013L434.683 45.2459L440.689 22.838L440.891 22.0709C443.828 11.1395 435.602 0.420105 424.297 0.420105ZM386.436 90.0414H364.028L370.033 67.6336H392.441L386.436 90.0414ZM398.447 45.2257H376.039L382.045 22.8178H404.453L398.447 45.2257Z","M527.767 0.420105H513.918H491.51H477.662H472.443C462.299 0.420105 453.427 7.23329 450.803 17.0241L449.248 22.8279L443.243 45.2358L443.041 46.0029C442.142 49.3641 442.304 52.695 443.273 55.713C440.608 58.9026 438.579 62.6776 437.449 66.8866L437.247 67.6537L431.241 90.0616L431.039 90.8287C428.112 101.75 436.339 112.469 447.643 112.469H461.492H483.9H497.748H502.956C513.101 112.469 521.973 105.656 524.597 95.8655L526.152 90.0717L532.157 67.6639L532.359 66.8967C533.258 63.5355 533.096 60.2047 532.127 57.1867C534.792 53.9971 536.821 50.222 537.951 46.013L538.153 45.2459L544.159 22.838L544.361 22.0709C547.298 11.1395 539.071 0.420105 527.767 0.420105ZM489.905 90.0414H467.498L473.503 67.6336H495.911L489.905 90.0414ZM501.917 45.2257H479.509L485.515 22.8178H507.922L501.917 45.2257Z"]},"LINE GO":{viewBox:"0 0 95 18",paths:["M17.126.397h-2.563a.71.71 0 0 0-.711.706v15.794c0 .39.318.705.71.705h2.563a.71.71 0 0 0 .712-.705V1.103a.71.71 0 0 0-.712-.706M34.769.397h-2.563a.71.71 0 0 0-.711.706v9.382L24.199.711c-.016-.025-.037-.048-.055-.071l-.005-.005q-.021-.024-.042-.043-.006-.006-.014-.012-.018-.015-.036-.032l-.019-.013c-.011-.01-.023-.016-.037-.026l-.02-.013-.04-.02q-.01-.007-.023-.012l-.042-.019q-.01-.002-.023-.009l-.041-.014-.026-.006-.041-.01-.03-.004c-.012 0-.025-.005-.037-.005h-2.623a.71.71 0 0 0-.711.706v15.794c0 .39.319.705.711.705h2.563a.71.71 0 0 0 .711-.705v-9.38l7.305 9.788q.077.105.18.174c.003 0 .005.004.01.004.013.01.03.019.043.028l.021.011q.017.01.035.016l.034.014.024.01.048.015q.004 0 .01.002.087.026.182.026h2.563a.71.71 0 0 0 .71-.706V1.103a.71.71 0 0 0-.71-.706zM10.949 13.647H3.984V1.103a.71.71 0 0 0-.711-.705H.71A.71.71 0 0 0 0 1.103v15.792a.71.71 0 0 0 .711.708h10.24a.71.71 0 0 0 .71-.706v-2.542a.71.71 0 0 0-.71-.706zM48.919 4.352a.71.71 0 0 0 .71-.706V1.101a.71.71 0 0 0-.71-.705h-10.24a.7.7 0 0 0-.494.199l-.01.007q-.005.008-.011.011a.7.7 0 0 0-.196.486v15.792c0 .19.076.362.198.49l.01.011.011.01a.7.7 0 0 0 .492.197h10.24a.71.71 0 0 0 .71-.706V14.35a.71.71 0 0 0-.71-.705h-6.962v-2.669h6.964a.71.71 0 0 0 .711-.705V7.728a.71.71 0 0 0-.711-.705H41.96V4.354h6.963zM74.094 8.01h-6.448a.74.74 0 0 0-.744.738v1.58a.74.74 0 0 0 .743.738h3.074l-.023.158c-.243 1.7-1.758 2.758-3.958 2.758-2.83 0-4.587-1.901-4.587-4.96 0-3.057 1.756-4.981 4.587-4.981 1.508 0 2.514.58 3.366 1.61.111.135.455.426.852.247l2.794-.753c.06-.012.332-.096.443-.34.139-.3.074-.473.035-.554C73.025 1.751 70.49 0 66.664 0c-2.489 0-4.749.884-6.36 2.488-1.638 1.628-2.54 3.94-2.54 6.512 0 5.383 3.548 9 8.829 9 5.28 0 8.37-3.014 8.37-7.68V8.75a.74.74 0 0 0-.744-.737h-.125zM85.929 3.972c2.796 0 5.068 2.256 5.068 5.028s-2.275 5.028-5.068 5.028c-2.794 0-5.068-2.256-5.068-5.028s2.274-5.028 5.068-5.028m0-3.972c-5.01 0-9.072 4.03-9.072 9s4.062 9 9.072 9S95 13.97 95 9 90.94 0 85.93 0"]},yoxi:{viewBox:"0 0 140 40",paths:["M36.283.265L31.091 19.69C27.958 31.463 20.263 37.892 3.646 38.884l-.7-7.992c6.964-.915 10.837-3.692 12.16-8.511H2.216L0 .265h36.283zm20.218 11.938l.712 10.755 6.108-10.755h8.845l-12.63 19.75c-3.26 5.096-6.333 6.82-10.83 6.82-2.52 0-4.335-.505-5.826-1.386l-.245-.15 3.298-6.26c1.148.801 2.2 1.15 3.184 1.195l.226.005h.015c.18 0 .35-.042.503-.116.15-.072-1.667-19.327-1.716-19.848v-.01H56.5zm28.144-.488c6.446 0 10.231 4.198 10.231 9.52 0 6.258-5.134 11.916-12.254 11.916-6.446 0-10.231-4.197-10.231-9.518 0-6.259 5.134-11.918 12.254-11.918zm50.48.488l-5.471 20.461h-8.507l5.471-20.461h8.507zm-26.607 0l1.31 4.197 3.449-4.197h9.256l-9.481 10.38 4.085 10.081h-8.657l-1.387-4.347-3.56 4.347h-9.257l9.594-10.53-4.01-9.931h8.658zM84.12 18.648c-2.135 0-3.71 2.174-3.71 4.61 0 1.724 1.087 2.96 2.736 2.96 2.136 0 3.71-2.173 3.71-4.61 0-1.723-1.087-2.96-2.736-2.96zM133.827.154c2.538 0 4.232 2.057 3.785 4.594-.448 2.538-2.868 4.595-5.405 4.595-2.537 0-4.231-2.057-3.784-4.595.448-2.537 2.867-4.594 5.404-4.594z"]},Bolt:{viewBox:"0 0 53 32",paths:["M42.2723 0.564453L36.8174 1.72084V23.7622H42.2723V0.564453Z","M26.7372 18.3074C25.2304 18.3074 24.0039 17.0809 24.0039 15.5741C24.0039 14.0673 25.2304 12.8408 26.7372 12.8408C28.244 12.8408 29.4705 14.0673 29.4705 15.5741C29.4705 17.0809 28.244 18.3074 26.7372 18.3074ZM26.7372 7.15234C22.0883 7.15234 18.3154 10.9252 18.3154 15.5741C18.3154 20.223 22.0883 23.9959 26.7372 23.9959C31.3861 23.9959 35.1589 20.223 35.1589 15.5741C35.1589 10.9252 31.3861 7.15234 26.7372 7.15234Z","M26.7372 25.9697C28.244 25.9697 29.4705 27.1962 29.4705 28.703C29.4705 30.2098 28.244 31.4363 26.7372 31.4363C25.2304 31.4363 24.0039 30.2098 24.0039 28.703C24.0039 27.1845 25.2304 25.9697 26.7372 25.9697Z","M9.56646 18.3074H5.46655V14.8966H9.56646C10.5126 14.92 11.2485 15.7026 11.2251 16.6487C11.2018 17.5481 10.4659 18.284 9.56646 18.3074ZM5.46655 6.031H8.50352C9.44965 6.05436 10.1855 6.83697 10.1622 7.7831C10.1388 8.69419 9.40293 9.41839 8.50352 9.44176H5.46655V6.031ZM14.5891 11.4976C16.6683 8.13352 15.6287 3.71823 12.253 1.63907C11.12 0.938234 9.82343 0.576134 8.49184 0.564453H0V23.7622H9.55478C13.5145 23.7622 16.715 20.5501 16.715 16.5903C16.715 14.6864 15.9558 12.8525 14.5891 11.4976Z","M52.5983 12.9227V7.46785H49.865V3.29785L44.4102 4.45424V18.5762C44.4102 21.9051 46.4776 23.8208 49.5263 23.9843C49.5613 23.9843 49.5964 23.996 49.6197 23.996H49.6781C49.7482 23.996 49.8066 24.0077 49.8767 24.0077H49.9468C50.8812 24.0077 51.7923 23.774 52.61 23.3302V19.3004C52.2128 19.4055 51.804 19.4639 51.3952 19.4639C50.3089 19.4639 49.8884 18.5061 49.8884 17.2095V12.9227H52.5983Z"]}};var a0=new Map,L3=(i,e)=>"sky-rush.garage.v1."+i+"."+e;function wa(i,e){let t=L3(i,e);if(a0.has(t))return a0.get(t);try{return localStorage.getItem(t)}catch{return null}}var Iu=[["Uber","#090a0c","#fff",51],["55688","#fac200","#151921",60],["LINE GO","#06c755","#101911",60],["yoxi","#f14a42","#fff",57],["Bolt","#099962","#fff",38]];function F3(){let i=wa("Uber","sticker");return Iu.find(([e])=>e===i)||Iu[0]}function N3(i,[e,,t],n,s){let{viewBox:r,paths:a}=r0[e],[,,o,c]=r.split(" ").map(Number),l=Math.min(n/o,s/c);i.save(),i.scale(l,l),i.translate(-o/2,-c/2),i.fillStyle=t;for(let u of a)i.fill(new Path2D(u),"evenodd");i.restore()}function o0(i,e,t){let n=[-1,1].map(r=>e(r,-68,78,64,28,()=>{},["paint"],87,!0));function s(r){let[a,o,,c]=r;i.userData.sticker=a;for(let l of n){let u=l.image.getContext("2d");u.save(),u.setTransform(5,0,0,5,0,0),u.clearRect(0,0,64,28),u.translate(32,14),u.beginPath(),u.roundRect(-c/2,-12,c,24,2.6),u.fillStyle=o,u.fill(),u.lineWidth=.45,u.strokeStyle="#ffffffaa",u.stroke(),N3(u,r,c-7,17.5),u.restore(),l.needsUpdate=!0}}s(t?F3():Iu[0]),t&&(i.userData.applySticker=s)}function c0(i,e,t,n){let s=new P;e.traverse(a=>{if(!a.isMesh||a.material!==t)return;a.updateMatrix();let o=a.geometry.attributes.position,c=new Float32Array(o.count*3);for(let l=0;l<o.count;l++)s.fromBufferAttribute(o,l).applyMatrix4(a.matrix).toArray(c,3*l);a.geometry.setAttribute("paintPoint",new $e(c,3))});let r={value:!1};i.userData.cabinTrim=a=>{r.value=a},t.customProgramCacheKey=()=>n?"cross-two-tone":"cross-cabin",t.onBeforeCompile=a=>{a.uniforms.cabin=r,a.vertexShader=`attribute vec3 paintPoint; varying vec3 panel;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=paintPoint;`),a.fragmentShader=`varying vec3 panel; uniform bool cabin;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float y=panel.y,z=panel.z;
    float belt=z>32.?max(116.,145.-.48*(z-32.)):143.+.059*z;
    belt=mix(belt,148.,smoothstep(158.,182.,-z));
    bool mirror=abs(panel.x)>89. && y>115.5 && y<131. && z>50. && z<72.;
    if(${n}&&(mirror||y>belt))diffuseColor.rgb=vec3(.004,.006,.009);
    // The inner door skins have small gaps at the pull and armrest.
    // From inside, back them with charcoal, retaining the visible hood and mirror caps.
    if(cabin&&!mirror&&z<108.&&z> -184.)diffuseColor.rgb=vec3(.011,.013,.017);`)}}function l0(i,e){if(!e)return;let t=new P;i.traverse(n=>{if(!n.isMesh||n.material!==e)return;n.updateMatrix();let s=n.geometry.attributes.position,r=new Uint8Array(s.count);for(let a=0;a<s.count;a++)t.fromBufferAttribute(s,a).applyMatrix4(n.matrix),(t.z>228&&t.y>55||t.y>112&&t.z>-194)&&(r[a]=1);n.geometry.setAttribute("blackout",new $e(r,1))}),e.customProgramCacheKey=()=>"cross-satin",e.onBeforeCompile=n=>{n.vertexShader=`attribute float blackout; varying float satin;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
satin=blackout;`),n.fragmentShader=`varying float satin;
`+n.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
    if(satin>.5){
     diffuseColor.rgb=vec3(.006,.007,.009);
     roughnessFactor=.78;
     metalnessFactor=.08;
    }`)}}var Lu=30,Fc=27.4;function u0(i){let e=i.geometry,t=e.attributes.position,n=new P;i.updateMatrix();let s=i.matrix.clone().invert();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r).applyMatrix4(i.matrix);let a=Math.hypot(n.y,n.z);if(a>=36||a<1)continue;let o=1+(Lu-Fc)*Math.min(1,(36-a)/(36-Fc))/a;n.y*=o,n.z*=o,n.applyMatrix4(s),t.setXYZ(r,n.x,n.y,n.z)}e.computeBoundingSphere()}function h0(i){let e=i===-1,t=i>0,n=e?80:t?20:36,s=[],r=16251388,a=14212322,o=2698547;function c(_,b){let y=_.index?_.toNonIndexed():_;y.deleteAttribute("uv");let w=new Float32Array(y.attributes.position.count*3),v=new Le(b);for(let C=0;C<w.length;C+=3)v.toArray(w,C);y.setAttribute("color",new $e(w,3)),s.push(y)}function l(_,b,y=n){let w=b.map(([v,C])=>new re(v,C));c(new ai(w,y).rotateZ(-Math.PI/2),_)}if(l(o,[[27.5,-10],[23,-10],[23,7.4],[26,10]]),l(r,e?[[23,7.3],[24.3,8],[24.5,9.9],[25,10],[25,10.54],[26.5,10.8],[27.2,11.4],[27.7,11.4],[27.7,10.1],[26,9]]:[[23,7.3],[24.5,10],[27.3,11.4],[27.7,10.2]]),l(a,[[20,7.2],[20.6,8.3],[23,8.3],[23.5,7.6]]),l(1119255,[[0,-9.8],[23.1,-9.8]],24),l(6581104,t?[[0,5],[21.6,5]]:[[0,3.4],[21.3,3.4],[21.6,4.8],[21.3,5],[0,5]]),e)for(let _ of[13,14,15,16,17,18,19,20,21])l(4804438,[[_,5.02],[_+.12,5.02]],48);l(a,t?[[0,10.4],[8,10]]:[[0,6.5],[7.3,6.5],[8.4,8.9],[7.8,9.9],[4,10.4],[0,10.4]],30),t||l(r,[[0,10.4],[3.4,10.4],[3.2,10.8],[0,10.8]],16),l(1513759,[[0,10.85],[2.92,10.85],[3.07,10.72]],24);let u=new vn;t?(u.moveTo(6,-2.6),u.lineTo(10,-1.9),u.lineTo(20.6,-4),u.lineTo(20.6,-2.5),u.lineTo(11,0),u.lineTo(20.6,2.5),u.lineTo(20.6,4),u.lineTo(10,1.9),u.lineTo(6,2.6)):(u.moveTo(6,-2.6),u.lineTo(8.6,-2.28),u.lineTo(11,-2.05),u.lineTo(19.5,-3.67),u.lineTo(20.5,-4.05),u.lineTo(20.6,-2.62),u.lineTo(12.1,-.66),u.lineTo(11.38,-.37),u.lineTo(11.17,0),u.lineTo(11.38,.37),u.lineTo(12.1,.66),u.lineTo(20.6,2.62),u.lineTo(20.5,4.05),u.lineTo(19.5,3.67),u.lineTo(11,2.05),u.lineTo(8.6,2.28),u.lineTo(6,2.6)),u.closePath();let h=new Mn(u,{depth:1,bevelEnabled:e,bevelSize:.12,bevelThickness:.22,bevelSegments:1,steps:1});h.rotateY(Math.PI/2).rotateX(Math.PI/2);let d=h.attributes.position;for(let _=0;_<d.count;_++){let b=d.getY(_);d.setX(_,d.getX(_)+8.65+.63*Math.sin((b-6)*.24)-.093*(b-6))}h.computeVertexNormals();for(let _=0;_<10;_++)c(h.clone().rotateX((_+.5)*Math.PI/5),a);function f(_,b,y,w,v,C,L=0){let T=new Pt(w,w,v,6).rotateZ(-Math.PI/2).translate(y,b,0);for(let M=0;M<_;M++)c(T.clone().rotateX(L+M*2*Math.PI/_),C)}if(e)f(5,5.72,10.25,1.28,.24,1448480,Math.PI/10),f(5,5.72,10.52,.76,.52,11252151,Math.PI/10),f(20,21.89,8.35,.83,.22,2303530,Math.PI/20),f(20,21.89,8.58,.57,.48,r,Math.PI/20);else if(!t)for(let[_,b,y,w,v]of[[5,5.72,10.5,1.1,1448480],[20,21.89,8.45,.66,r]]){let C=new Qr(w,6).rotateY(Math.PI/2).translate(y,b,0);for(let L=0;L<_;L++)c(C.clone().rotateX(L*2*Math.PI/_+Math.PI/(_===5?10:20)),v)}let p=new Re(Ei(s),new ot({vertexColors:!0,side:ut,metalness:.68,roughness:.265}));p.scale.set(1,Lu/Fc,Lu/Fc),p.name="MeshAlloy";let x=new vn;x.moveTo(13,-6.4),x.lineTo(14.8,-8.4),x.lineTo(17.9,-7.4),x.lineTo(19.7,-4.6),x.lineTo(20.15,-1.65),x.lineTo(19.6,0),x.lineTo(20.15,1.65),x.lineTo(19.7,4.6),x.lineTo(17.9,7.4),x.lineTo(14.8,8.4),x.lineTo(13,6.4),x.lineTo(13,3.6),x.lineTo(14,2.7),x.lineTo(14,-2.7),x.lineTo(13,-3.6),x.closePath();let g=new Mn(x,{depth:1.85,bevelEnabled:!t,bevelSize:.51,bevelThickness:.42,bevelSegments:e?2:1,curveSegments:e?12:5});g.rotateY(-Math.PI/2).translate(6.85,0,0).rotateX(-.14).scale(1,23.7/20.7,23.7/20.7);let m=new Re(g,new ot({color:14290971,metalness:.25,roughness:.28}));return m.name="BrakeCaliper",{alloy:p,brake:m}}function f0(i,e,t,{shape:n,box:s,mat:r,paint:a,black:o,metal:c,red:l}){let u=f=>e.getObjectByName("frame_"+f);if(i==="Van"){Ut(u("red"),18613,[[o,4387,6673]]),Ut(u("chrome"),24883,[[o,2035,6230,15373,16057,16892,24883]]);return}if(i==="Taxi"){let f=r(13291733,.77,.29),p=r(5527645,.52,.54);f.name="TaxiTailpipe",p.name="TaxiBrakes",Ut(u("red"),4655,[[f,140,260],[p,1579,4655]]);let x=r(4409686,.035,.84),g=r(6646644,.02,.8),m=u("glass")?.material;m?.transparent&&(m.opacity=Math.min(.31,m.opacity));for(let _ of[-1,1]){let b=_*39;s(o,b,46,7,43,14,42,4),s(x,b,57,10,51,13,51,6),s(g,b,63,11,37,3,40,1.4),s(x,b,88,-14,48,64,14,6,-.18),s(g,b,88,-7.6,34,53,3,1.4,-.18);for(let y of[-1,1])s(x,b+y*19.7,87,-9,9,57,14,4,-.18),s(x,b+y*21,62,10,9,9,43,4),s(c,b+y*7,121,-20,1.4,10,1.4);s(x,b,132,-19,25,20,13,5,-.1),s(o,b-_*26,61,-3,4,11,6,1.4),s(l,b-_*26,67,-3,3,1.5,5,.7)}return}if(i==="Patrol"||i==="Hwy"){let f=i==="Hwy";Ut(u("black"),3639,[[null,186,1351,3166,3639]]),Ut(u("steel"),252,[[null,0,252]]);let p=f?o:r(1318973,.08,.71);if(Ut(u("chrome"),38839,[[null,4556,5765],[f?o:a,5,4540,5765,10252],[p,11148,11186]]),f){let m=u("red"),_=r(11668505,.34,.22);_.name="BrakeCaliper";let b=[[2,0,592],[3,592,1170],[0,1170,2056],[1,2056,2961]],y=t.children.filter(w=>w.name==="axle");if(Ut(m,4714,b.map(([,w,v])=>[_,w,v]))){let w=m.children.slice(-4);for(let[v,[C]]of b.entries()){let L=y.find(I=>(I.position.z<0?2:0)+(I.position.x<0?1:0)===C),T=w[v],M=T.geometry;T.geometry=M.toNonIndexed(),M.dispose(),L.attach(T)}}}else{Ut(u("red"),4714,[[null,0,2961]]),Ut(u("trim"),27003,[[null,17141,18627]]);for(let m of[-1,1])s(a,90.7*m,64,111,1,22,26)}s(o,0,62,230,82,17,2);let x=r(12896463,.84,.24),g=r(394760,.05,.91);for(let m of[-1,1]){if(!f&&m>0){let _=new Dt(27,8,10,6).rotateY(Math.PI),b=_.attributes.position;for(let y=0;y<b.count;y++){let w=34.5+b.getX(y),v=34+b.getY(y),C=38-v;b.setXYZ(y,w,v,-243.3+.0019*w*w+.38*C+.039*C*C)}_.computeVertexNormals(),n(a,_,0,0,0);continue}s(o,34.7*m,32,-235,20.6,10.5,6,2.8);for(let _ of f?[30.15,39.25]:[34.7]){let b=f?4.04:4.75,y=-244.4+(_-30)*.1;n(x,new Pt(b,b,10,40,1,!0),m*_,32.6,y+5,-Math.PI/2),n(x,new Bn(b-.39,.46,8,40),m*_,32.6,y),n(g,new Pt(b-.65,b-.65,4,40),m*_,32.6,y+2.5,-Math.PI/2)}}return}let h=u("trim");if(h?.geometry.index?.array[9716*3]===5200&&Ut(h,36404,[[h.material,9716,9764]])){let f=h.children.at(-1);h.updateWorldMatrix(!0,!1),f.name="CabAerial",f.matrixAutoUpdate=!1,f.matrix.copy(h.matrixWorld).invert().multiply(new Fe().makeScale(-1,1,1)).multiply(h.matrixWorld)}let d=r(14083568,.24,.15);if(d.name="BumperGlass",d.transparent=!0,d.opacity=.48,d.depthWrite=!1,d.side=ut,d.forceSinglePass=!0,Ut(u("paint"),29736,[[d,25754,25869]])){let f=r(12963542,.66,.28);for(let p of[-1,1]){let x=.21*p;n(f,new Qt(9.5,3.36,.34),p*48.9,38.55,241.05,0,x);for(let g=-4;g<=4;g++)n(c,new Qt(.23,2.7,.24),p*(48.9+g),38.55,241.34-g*.21,0,x)}t.addEventListener("headlights",({on:p})=>f.emissive.setScalar(p?.78:0))}for(let f of[-1,1])s(a,63.69*f,84.4,169.2,.8,18.5,13.5)}function d0(i,{shape:e,box:t,mat:n,black:s,metal:r}){let a=n(16749577,.08,.22),o=n(16759331,.15,.21);a.transparent=!0,a.opacity=.66,a.depthWrite=!1;let c=new _t({color:16772504,toneMapped:!1}),l=new Pt(3.7,4.55,9,24),u=new hn(1,14,10).scale(2.35,3,1.35),h=[];for(let d of[-1,1])for(let[f,p]of[[170,106],[170,-144]]){let x=d*50;t(s,x,f,p,12,3,13,1),e(r,new Pt(4.6,4.7,1.5,24),x,f+1.9,p);let g=new Re(l,a);g.position.set(x,f+7,p),i.add(g);let m=new mt,_=new Re(u,c);m.position.copy(g.position),_.position.z=2.65,m.add(_),i.add(m),h.push(m)}for(let d of[-14,0,14])t(s,d,152.4,211,7,2,6,1),t(o,d,154,211,5.9,3.6,5,1.65);for(let d of[-1,1])t(s,62*d,145,-189,10,13,6,2),t(o,62*d,145,-192,7.5,9.5,2,1);i.userData.flash=(d,f)=>{let p=f*8.4;for(let x=0;x<h.length;x++)h[x].visible=!!d,d&&(h[x].rotation.y=p+x*Math.PI*.5);a.emissive.setRGB(1,.28,.015).multiplyScalar(d?1.12+.83*Math.cos(p):.04),o.emissive.setRGB(1,.35,.015).multiplyScalar(d?1.25+1.15*Math.sin(p):.05)},i.userData.flash(!1,0)}function U3(i,e){let t=(r,a)=>{i.fillStyle=r,e?i.stroke(new Path2D(a)):i.fill(new Path2D(a))},n="#fffefa",s="#ffcf07";t(n,`M70 103 119 57Q132 44 149 44L302 33 262 59 158 66 147 79
  244 72Q278 69 254 103Q242 126 210 129L143 137Q112 138 20 178L100 114
  193 107Q205 107 212 92Z`),t(n,"M249 126 303 38 341 35 320 71 382 33 425 30 361 72 425 109 367 116 314 82 291 122Z"),t(n,"M421 30 462 26 489 52 531 23 579 19 504 71 483 105 428 127 463 72Z"),t(s,`M120 152Q182 140 330 129Q367 126 347 158L339 172Q326 193 304 197
  L278 202 338 236 268 246 205 205 224 190 279 177Q296 174 300 155L228 162
  172 251 96 275 174 163Q179 158 120 152Z`),t(s,`M373 125 422 120 383 188Q381 192 386 192L432 187Q439 187 444 177
  L477 117 522 112 473 196Q463 214 441 216L357 226Q321 228 338 193Z`),t(s,`M467 216 495 185 589 175Q596 174 599 161L530 168Q493 173 517 136
  Q528 113 556 110L671 98 641 125 566 133Q559 133 556 146L619 139
  Q655 136 632 175Q620 198 596 201Z`),t(s,"M627 199 683 97 730 92 709 130 767 124 787 86 852 78Q839 84 834 92L781 184 723 200 756 147 696 153 672 194Z"),t("#ff8010","M110 292Q260 241 740 206Q473 245 300 274Q345 251 110 292Z")}function O3(i,e){i.save(),i.translate(114,9.1),i.transform(.211,-.016,-.052,.201,0,0),i.fillStyle="#fffefa";let t=n=>e?i.stroke(new Path2D(n)):i.fill(new Path2D(n),"evenodd");t("M6 6H98L91 17H0Z M10 23H92V72H10Z M24 34V42H78V34Z M24 52V61H78V52Z M5 78H101L94 90H0Z"),t("M44 0H58V99L44 103Z"),i.translate(108,0),t("M3 5H36V16L27 42Q46 75 19 78L15 66Q31 66 15 43L23 17H15V98L3 102Z"),t("M40 3H54L61 16H47Z M82 2H98L87 16H73Z M37 18H104L97 30H37Z"),t("M54 28H73Q60 42 38 51L32 41Q48 35 54 28Z"),t("M63 32Q84 52 78 85Q76 101 61 101H51L47 89H59Q69 89 65 68Q64 53 53 41Z"),t("M57 46L64 55Q53 65 36 72L31 62Q51 53 57 46Z M64 62L68 74Q55 88 36 96L30 85Q49 77 64 62Z"),t("M73 30H84L86 46L98 35L106 45L90 58Q96 76 108 85L99 98Q75 77 73 30Z"),i.restore()}function p0(i,e,t){i.save(),i.translate(e,t),i.lineJoin="round";let n="#091b35";i.fillStyle=n,i.fill(new Path2D("M-4 10L25 7L18 10Z M-11 15L17 11L12 14Z M-2 25L20 19L16 23Z M65 6L120 1L101 5Z M105 31L170 23L155 29L61 34Z")),i.fill(new Path2D("M-2.5 16.6L1.2 16.1L-3 21.4L-6.7 21.9Z M2.7 16L7.8 15.4L3.6 20.6L-1.5 21.2Z M159 14L166 13L161 21L154 22Z M168 13L172 12.5L167 20.5L163 21Z")),i.fill(new Path2D("M18 25L29 24L29 29L18 29Z")),i.fillStyle="#ff7214",i.fill(new Path2D("M-6.8 17.1L-4.1 16.8L-8.3 22.1L-11 22.4Z M174 12L177 11.6L172 19.6L169 20Z")),i.fillStyle="#fffefa",i.fill(new Path2D("M-4 25L13 18L10 21Z M76 8L132 1L99 8Z M142 28L177 22L151 28Z"));for(let[s,r]of[["#fffefa",6.6],[n,5.5],[null,0]])s&&(i.strokeStyle=s),i.save(),i.translate(5,2.7),i.scale(.123,.102),i.translate(-20,-19),r&&(i.lineWidth=r/.111),U3(i,!!r),i.restore(),r&&(i.lineWidth=r/.202),O3(i,!!r);i.fillStyle="#ff7214",i.fill(new Path2D("M91 32.5L164 24.5L145 29Z")),i.restore()}var Du=[[82,34.9,160.1,34.9],[84,34.9,-134.2,34.9]],Fu={Taxi:[[86.6,37.7,140,37.7],[86.6,37.7,-150.2,37.7]],Patrol:Ci?Ci.chassis("Patrol"):Du,Hwy:Ci?Ci.chassis("Hwy"):Du,Uber:[[86.6,37.7,140,37.7],[86.6,37.7,-150.2,37.7]],Post:[[55.7,24.6,177,24.3],[52,24.3,-103.3,24.3]],Bin:[[55.7,24.6,177,24.3],[52,24.3,-103.3,24.3]]},B3={"tw-taxi":"Taxi","tw-patrol":"Patrol","tw-hwy":"Hwy","tw-uber":"Uber","tw-post":"Post","tw-bin":"Bin"};function m0(i,e,t,n=0){let s=new mt,r=B3[i];s.name=i,s.scale.setScalar(e/490),s.add(t);let a={},o={};t.traverse(F=>{if(!F.isMesh)return;let z=F.material;a[z.name]=z,z.name==="paint"&&(F.userData.garageSlot=501),z.transparent&&(z.depthWrite=!1,z.forceSinglePass=!0),F.name.startsWith("wh")&&(o[F.name.slice(0,4)]??=[]).push(F)});let c=r==="Patrol"?wu(Du[0][3]):null;if(c)for(let F of Object.values(o))for(let z of F)z.removeFromParent(),z.geometry.dispose();let{paint:l,steel:u,trim:h}=a,d=r==="Uber"?h0(n):null;d&&l0(t,u),(d||r==="Taxi"&&n<=0)&&c0(s,t,l,!!d);let f=(F,z=.33,ne=.32)=>new ot({color:F,metalness:z,roughness:ne}),p=f(1053981,.16,.49),x=f(16185851),g=f(11450302,.75),m=f(12652828),_=f(16750865);m.name="TruckTail",x.name="FleetWhite";let b=new Map;function y(F,z,ne,Z,ie,fe=0,ae=0,U=0){z.rotateX(fe),z.rotateY(ae),z.rotateZ(U),z.translate(ne,Z,ie),b.has(F)||b.set(F,[]),b.get(F).push(z.index?z.toNonIndexed():z)}function w(F,z,ne,Z,ie,fe,ae,U=0,j=0){y(F,U?new Ai(ie,fe,ae,2,U):new Qt(ie,fe,ae),z,ne,Z,j)}function v(F){for(let[z,ne]of b){let Z=new Re(Ei(ne),z);if(z===l&&(Z.userData.garageSlot=501),z===p&&(r==="Post"||r==="Bin")){let ie=Z.geometry.attributes.position,fe=[];for(let ae=0;ae<ie.count;ae++)Math.abs(ie.getZ(ae)+139)<2.1&&ie.getY(ae)<5&&fe.push([ae,ie.getY(ae)]);s.userData.liftFlaps=ae=>{for(let[U,j]of fe)ie.setY(U,j+Math.max(0,ae-2));ie.needsUpdate=!0}}F.add(Z)}b.clear()}for(let F of[-1,1])for(let[z,[ne,Z,ie,fe]]of Fu[r].entries()){let ae=new mt,U=new mt;if(ae.name="axle",ae.position.set(F*ne,Z,ie),ae.userData.radius=fe,ae.add(U),s.add(ae),c){let j=c.clone();j.rotation.y=F===1?0:Math.PI,j.getObjectByName("TouringAlloy").userData.stockAlloy=!0,U.add(j)}else{let j="wh"+(F>0?"L":"R")+(z?"B":"F");for(let ee of o[j]){if(d&&ee.material.name!=="rubber"){ee.removeFromParent(),ee.geometry.dispose();continue}let xe=ee.material.name;if(r==="Taxi"&&xe==="brake"){ae.add(ee),ee.position.sub(ae.position),ee.name="BrakeCaliper";continue}(r==="Taxi"&&xe==="wheel"||r==="Hwy"&&xe==="alloy")&&(ee.userData.stockAlloy=!0),U.add(ee),ee.position.sub(ae.position),d&&u0(ee)}if(d){let ee=d.alloy.clone(),xe=d.brake.clone();ee.userData.stockAlloy=!0,F<0&&(ee.rotation.y=Math.PI),xe.scale.x=F,U.add(ee),ae.add(xe)}}}let C='"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", "Noto Sans CJK TC", "Heiti TC", Arial, sans-serif';function L(F,z,ne){let Z=document.createElement("canvas");Z.width=F,Z.height=z;let ie=Z.getContext("2d");function fe(U,j,ee,xe,ye,ze=F){ie.fillStyle=ye,ie.font="800 "+xe+"px "+C,ie.textAlign="center",ie.textBaseline="middle",ie.fillText(U,j,ee,ze)}ne(ie,fe);let ae=new zt(Z);return ae.colorSpace=ct,ae.anisotropy=8,new ot({map:ae,transparent:!0,forceSinglePass:!0,depthWrite:!1,alphaTest:.02,roughness:.39,metalness:.13,side:ut,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}function T(F,z,ne,Z,ie,fe,ae){let U=new Re(new Dt(ie,fe),F);return U.position.set(z,ne,Z),U.rotation.y=ae,s.add(U),U}function M(F,z,ne,Z,ie,fe,ae=["paint"],U=70,j=!1){let ee=L(Math.ceil(Z*5),Math.ceil(ie*5),($,E)=>{$.scale(5,5),fe($,E,Q=>Z/2-F*(Q-z),Q=>ie/2+ne-Q)}),xe=new Map,ye=new P,ze=new P,nt=[0,1,2].map(()=>new P),Oe=["frame"];s.userData.crossPanels&&(j?Oe.length=0:Oe.push(F===1?"dFL":"dFR"),Oe.push(F===1?"dBL":"dBR"));for(let $ of ae)for(let E of Oe){let Q=t.getObjectByName(E+"_"+$);if(!Q)continue;xe.has(Q.parent)||xe.set(Q.parent,{positions:[],uv:[],normals:[]});let{positions:ue,uv:de,normals:le}=xe.get(Q.parent);Q.updateWorldMatrix(!0,!1);let Te=Q.geometry,me=Te.attributes.position,we=Te.attributes.normal,R=Te.index,S=s.matrixWorld.clone().invert().multiply(Q.matrixWorld);for(let B=0;B<R.count;B+=3){for(let V=0;V<3;V++)nt[V].fromBufferAttribute(me,R.getX(B+V)).applyMatrix4(S);if(!(nt.every(V=>V.x*F<U)||nt.every(V=>V.z<z-Z/2)||nt.every(V=>V.z>z+Z/2)||nt.every(V=>V.y<ne-ie/2)||nt.every(V=>V.y>ne+ie/2)))for(let V=0;V<3;V++)ye.copy(nt[V]),ue.push(ye.x+(G?F*.135:0),ye.y,ye.z),ze.fromBufferAttribute(we,R.getX(B+V)),le.push(ze.x,ze.y,ze.z),de.push(.5-F*(ye.z-z)/Z,.5+(ye.y-ne)/ie)}}for(let[$,{positions:E,uv:Q,normals:ue}]of xe){if(!E.length)continue;let de=new et;for(let[Te,me,we]of[["position",E,3],["normal",ue,3],["uv",Q,2]])de.setAttribute(Te,new je(me,we));let le=new Re(de,ee);G&&n<=0&&s.addEventListener("cabinview",({inside:Te})=>{le.visible=!Te}),s.add(le),$!==t&&$.attach(le)}return ee.map}function I(F,z,ne,Z,ie,fe="#111423",ae=200,U=C){F.font="800 "+ie+"px "+U,F.fillStyle=fe,F.textAlign="center",F.textBaseline="middle",F.fillText(z,ne,Z,ae)}function N(F,z,ne,Z){F.save(),F.translate(z,ne),F.fillStyle="#132d4b",F.beginPath(),F.arc(0,0,Z,0,7),F.fill(),F.fillStyle="white",F.beginPath(),F.arc(0,0,.88*Z,0,7),F.fill(),I(F,"\u90F5",0,0,1.42*Z,"#cf1a28",Z*1.53),F.restore()}function H(F,z,ne,Z,ie=!1){F.save(),F.scale(ne/360,Z/120);let fe=ae=>z===1?ae:360-ae;F.fillStyle="white",F.fillRect(1,1,358,36),N(F,fe(24),19,11),I(F,z===1?"\u4E2D\u83EF\u90F5\u653F":"\u653F\u90F5\u83EF\u4E2D",fe(79),19,21,"#07543b",84),I(F,z===1?"\u81FA \u5317 \u90F5 \u5C40":"\u5C40 \u90F5 \u5317 \u81FA",fe(67),ie?93:88,22,"white",110);for(let[ae,U]of[["#173566",[[180,117],[216,117],[275,67],[275,37]]],["#e31825",[[281,34],[359,0],[359,22],[281,61]]],["#fff",[[281,68],[359,29],[359,57],[281,98]]]]){F.fillStyle=ae,F.beginPath();for(let[j,ee]of U)F.lineTo(fe(j),ee);F.closePath(),F.fill()}F.fillStyle="#ffc424",F.fillRect(1,ie?74:111,358,3),F.restore()}function W(F){if(!F){let z=a.darkwindow;z.color.copy(a.doors.color),z.roughness=a.doors.roughness,z.metalness=a.doors.metalness}l.customProgramCacheKey=()=>F?"hwy-chevron-3":"city-doors",l.onBeforeCompile=z=>{z.vertexShader=`varying vec3 panelPoint;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panelPoint=position;`);let ne=F?`
    vec3 p=panelPoint;
    float edge=abs(p.z)+abs(p.x)*.36+max(0.,90.-p.y)*.63;
    float d=abs(fract((edge-12.)/32.)-.5);
    float aa=max(.015,fwidth(d)*.48);
    float stripe=1.-smoothstep(.235-aa,.235+aa,d);
    bool nose=p.z>94. && (p.y>70. || abs(p.x)>75. && p.z<172.) && p.y<114.;
    // Unfold the rear deck at the trailing lip. Keep the recessed
    // plate and the bumper white. A centred upward chevron folds
    // over the lid into the diagonal stripes on each rear quarter.
    float x=abs(p.x);
    float face=min(p.y-108.,0.);
    float deck=max(0.,p.z+233.-.00225*x*x);
    float across=x*.89+face+deck*.85;
    float sideMix=smoothstep(62.,91.,x);
    float flank=(p.z+208.)*.98+(p.y-92.)*.55;
    float u=mix(across,flank+64.,sideMix);
    float width=max(.36,.55*fwidth(u));
    float band=abs(mod(u+9.,36.)-18.);
    float ink=1.-smoothstep(8.7-width,8.7+width,band);
    float bottom=mix(92.,65.,smoothstep(68.,86.,x));
    float rear=step(bottom,p.y)*step(p.y,113.)*step(p.z,-117.)*
               (1.-smoothstep(96.-width,96.+width,u));
    if(nose)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.009,.025),stripe);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.008,.018),rear*ink);
   `:`
    vec3 p=panelPoint;
    bool pillar=p.y>102. && p.z<90. && p.z> -202.+max(0.,118.-p.y)*3.4;
    if(pillar)diffuseColor.rgb=vec3(.905,.921,.957);
   `;z.fragmentShader=`varying vec3 panelPoint;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ne)}}function q(F,z,ne,Z){let ie=f(10399682,.71,.09);for(let fe of[-1,1]){let ae=ne+12;w(p,(ne-2)*fe,F,z,8,13,15,3),w(p,(ne+4)*fe,F-2,z,15,5,8,2),y(p,new hn(1,24,14).scale(12.2,6.9,6.2),ae*fe,F+2,z),y(Z,new hn(1,24,14).scale(12.1,6.1,5.4),ae*fe,F+3.3,z+1.3),y(ie,new hn(1,24,12).scale(10.1,5.1,1.6),ae*fe,F+2,z-4.95,0,-fe*.15),w(x,(ae+3)*fe,F+1,z+6.4,11,1.1,1,.45)}}s.userData.registration=lr(r,Math.max(0,n));let G=r==="Taxi"||r==="Uber";G&&(e0(s,t),n<=0&&s0(s,t,r==="Taxi"));function ce(F,z,ne,Z,ie,fe){let ae=F.image.getContext("2d"),U;function j({text:ee}){ee!==U&&(U=ee,ae.clearRect(z-Z/2-1,ne-ie/2-1,Z+2,ie+2),cr(ae,ee,z,ne,Z,ie,fe),F.needsUpdate=!0)}j(s.userData.registration),s.addEventListener("platechange",j)}let J={shape:y,box:w,mat:f,paint:l,black:p,metal:g,red:m};if(G||f0(r,t,s,J),r==="Taxi"){w(p,0,171,-34,44,3.8,18,1.8);let F=new _t({color:16774351,toneMapped:!1}),z=new Ai(43,14.5,16,5,5.7),ne=z.attributes.position;for(let fe=0;fe<ne.count;fe++)ne.setX(fe,ne.getX(fe)*(1-.008*ne.getY(fe)));z.computeVertexNormals(),y(F,z,0,179,-34);let Z=L(512,172,(fe,ae)=>ae("TAXI",256,91,158,"#0c1722",474)),ie=[];for(let fe of[-1,1]){T(Z,0,179,-34+fe*8.1,32,10,fe>0?0:Math.PI);let ae=qn(16771498,78,33,0,179,-34+fe*8.35);ae.rotation.y=fe>0?0:Math.PI,ae.material.opacity=.09,s.add(ae),ie.push(ae);let U=M(fe,-55,78,302,65,(j,ee,xe,ye)=>p0(j,xe(0)-82,ye(81.5)));ce(U,151+fe*18,19.5,55,11.5,"#b51e23")}s.addEventListener("headlights",({on:fe})=>{F.color.set(fe?16776170:16773314);for(let ae of ie)ae.material.opacity=fe?.25:.09})}else if(r==="Uber")o0(s,M,n<=0);else if(r==="Patrol"||r==="Hwy"){let F=r==="Hwy",z=153;W(F);let ne=f(1199832),Z=f(15145764),ie=[ne,Z],fe=[-1,1].map(ae=>{let U=qn(ae>0?16721426:1337855,125,58,39*ae,z+9,-22,!0);return U.material.blending=ii,U.visible=!1,s.add(U),U});w(p,0,z,-22,127,3,24,1.5),w(x,0,z+5,-22,24,11,23,3),w(x,0,z+9.6,-22,126,1.5,23,.75);for(let ae of[-1,1]){w(p,ae*51,z-4,-22,7,10,15,2),w(ae>0?Z:ne,ae*37.5,z+5,-22,50,8,23,3);for(let U=1;U<6;U++)w(g,ae*(12+8.3*U),z+5,-22,.5,8.2,23.4);M(ae,-6,65,220,66,(U,j,ee,xe)=>{I(U,F?"\u570B\u9053\u516C\u8DEF\u8B66\u5BDF\u5C40":"\u81FA\u5317\u5E02\u653F\u5E9C\u8B66\u5BDF\u5C40",ee(45),xe(83),9.8,"#101520",71),Cu(U,ee(45),xe(58)),F||I(U,"\u5927\u5B89\u5206\u5C40",ee(-61),xe(84),12,"#101520",55),I(U,F?"526":"021",ee(-61),xe(F?63:60),30,"#101520",54,"Arial")},["doors"])}s.userData.flash=(ae,U)=>{let j=U%.96;for(let ee=0;ee<2;ee++){let xe=ie[ee],ye=j-.48*ee,ze=ae&&ye>=0&&ye<.43?ye<.16||ye>.235?1:.18:0;xe.toneMapped=!1,xe.emissive.set(ee?16720915:936191).multiplyScalar(.05+ze*6),fe[ee].visible=ze>0,fe[ee].material.opacity=ze*.67}}}else{let F=r==="Bin",z=L(1024,256,(Z,ie)=>{F?(Z.fillStyle="#182029",Z.fillRect(117,69,790,118),ie("\u6CE8\u610F\u505C\u9760\u3000\u4FDD\u6301\u8DDD\u96E2",512,131,84,"#ffcc42",745)):(N(Z,144,128,95),ie("\u4E2D\u83EF\u90F5\u653F",618,131,165,"white",675))}),ne=L(1024,96,Z=>{Z.fillStyle="#ffce00",Z.fillRect(0,0,1024,96),Z.fillStyle="#15181c";for(let ie=-100;ie<1100;ie+=110)Z.beginPath(),Z.moveTo(ie,0),Z.lineTo(ie+52,0),Z.lineTo(ie+112,96),Z.lineTo(ie+60,96),Z.fill()});if(w(p,0,53,-50,133,10,377,2),F){d0(s,J),w(l,0,112,-8,142,116,280,23),w(l,0,118,-150,144,105,59,12,-.23),w(h,0,97,-178,114,67,25,8),w(u,0,97,-190,104,38,7,2,-.4),w(p,0,63,-209,121,12,61,3),w(l,0,64,-239,129,29,9,4),T(ne,0,69,-244,122,12,Math.PI),T(z,0,143,-186.75,99,23,Math.PI).rotation.x=-.23;for(let Z of[-1,1]){for(let ie of[109,91,-111,-125])w(l,70*Z,110,ie,7,84,6,2);w(l,62*Z,101,-198,19,114,38,8,.55),w(p,72*Z,103,-189,5,107,8,2,.55),w(g,74*Z,134,-170,5,58,6,2,.55),w(l,69*Z,99,-205,9,82,11,2,.55);for(let ie of[-204,-171])y(u,new Pt(6,6,6,24),Z*75,ie===-204?79:133,ie,0,0,Math.PI/2);w(p,Z*53,58,-24,29,6,105,2)}}else{w(l,0,123,-48,140,133,378,5);for(let Z of[59,186])w(g,0,Z,-48,143,5,380,2);w(p,0,123,-237,137,122,3);for(let Z of[-1,1]){w(l,33*Z,123,-239,65,119,3),w(g,Z*40,123,-242,2,116,3),w(g,Z*32,91,-244,19,3,2);for(let ie of[79,122,164])w(g,Z*61,ie,-242,13,5,4,1);for(let ie of[-231,136])w(g,Z*70,122,ie,3,126,5);w(g,66*Z,33,30,5,7,138,1),w(g,66*Z,46,30,5,7,138,1);for(let ie of[-30,90])w(u,64*Z,44,ie,6,30,4)}T(z,0,137,-241,74,19,Math.PI),T(ne,0,61,-241,133,6,Math.PI)}w(p,0,40,-240,137,19,8,2),w(g,0,26,-241,142,6,7,2);for(let Z of[-1,1]){if(F){let fe=L(1200,400,(U,j)=>{let ee='"BiauKai","Kaiti TC","DFKai-SB",'+C,xe=(ye,ze,nt,Oe)=>{let $=Array.from(ye);Z<0&&$.reverse(),$.forEach((E,Q)=>I(U,E,600+(Q-($.length-1)/2)*nt,ze,Oe,"#191e26",Oe,ee))};xe("\u81FA\u5317\u5E02\u74B0\u4FDD\u5C40",94,184,110),xe("\u5783\u573E\u8ECA",329,376,78)});T(fe,Z*71.2,111,-5,188,73,Z*Math.PI/2);let ae=L(1200,120,U=>{U.fillStyle="#fbfcf8",U.fillRect(0,0,1200,120),U.fillStyle="#bd2021";for(let j=-1;j<11;j++)U.beginPath(),U.moveTo(j*120,120),U.lineTo(j*120+60,120),U.lineTo(j*120+120,0),U.lineTo(j*120+60,0),U.fill()});for(let U of[32,47])w(p,Z*67,U,29,3,9,115,1),T(ae,Z*68.65,U,29,114,7,Z*Math.PI/2)}else{let fe=L(1800,600,ae=>{ae.scale(5,5),H(ae,Z,360,120)});T(fe,Z*70.25,123,-48,360,120,Z*Math.PI/2)}let ie=M(Z,192,86,67,35,(fe,ae,U,j)=>{I(fe,F?"\u81FA\u5317\u5E02\u653F\u5E9C\u74B0\u5883\u4FDD\u8B77\u5C40":"\u4E2D\u83EF\u90F5\u653F\u80A1\u4EFD\u6709\u9650\u516C\u53F8",U(194.6),j(89.8),5,F?"#141619":"white",35)},["paint"],55);ce(ie,33.5-Z*2.6,23,35,6.3,F?"#194328":"white"),w(m,Z*47,40,-244,22,10,2,1),w(x,Z*32,40,-244,7,10,2,1),w(_,Z*62,40,-244,6,10,2,1),w(p,Z*55,28,-139,28,50,4,1)}}if(v(s),d){for(let z of s.children)z.name==="axle"&&(z.position.y+=2.2);s.userData.rideDrop=2.2*s.scale.y,s.position.y=-s.userData.rideDrop}return s.updateMatrixWorld(!0),s}var g0=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),b=0;b<m.length;++b){var y=m.charCodeAt(b);_[b]=y>96?y-97:y>64?y-39:y+4}for(var w=0,b=0;b<m.length;++b)_[w++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,w)}function c(m,_,b,y,w,v,C){var L=m.exports.sbrk,T=y+3&-4,M=L(T*w),I=L(v.length),N=new Uint8Array(m.exports.memory.buffer);N.set(v,I);var H=_(M,y,w,I,v.length);if(H==0&&C&&C(M,T,w),b.set(N.subarray(M,M+y*w)),L(M-L(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(b){var y=b.data;_.pending-=y.count,_.requests[y.id][y.action](y.value),delete _.requests[y.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([_],{type:"text/javascript"}),y=URL.createObjectURL(b),w=h.length;w<m;++w)h[w]=f(y);for(var w=m;w<h.length;++w)h[w].object.postMessage({});h.length=m,URL.revokeObjectURL(y)}function x(m,_,b,y,w){for(var v=h[0],C=1;C<h.length;++C)h[C].pending<v.pending&&(v=h[C]);return new Promise(function(L,T){var M=new Uint8Array(b),I=++d;v.pending+=m,v.requests[I]={resolve:L,reject:T},v.object.postMessage({id:I,count:m,size:_,source:M,mode:y,filter:w},[M.buffer])})}function g(m){var _=m.data;if(!_.id)return self.close();self.ready.then(function(b){try{var y=new Uint8Array(_.count*_.size);c(b,b.exports[_.mode],y,_.count,_.size,_.source,b.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,b,y,w){c(r,r.exports.meshopt_decodeVertexBuffer,m,_,b,y,r.exports[l[w]])},decodeIndexBuffer:function(m,_,b,y){c(r,r.exports.meshopt_decodeIndexBuffer,m,_,b,y)},decodeIndexSequence:function(m,_,b,y){c(r,r.exports.meshopt_decodeIndexSequence,m,_,b,y)},decodeGltfBuffer:function(m,_,b,y,w,v){c(r,r.exports[u[w]],m,_,b,y,r.exports[l[v]])},decodeGltfBufferAsync:function(m,_,b,y,w){return h.length>0?x(m,_,b,u[y],l[w]):a.then(function(){var v=new Uint8Array(m*_);return c(r,r.exports[u[y]],v,m,_,b,r.exports[l[w]]),v})}}}();var Nc=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ui.extractUrlBase(e);a=ui.resolveURL(l,this.path)}else a=ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Js(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===v0){try{a[it.KHR_BINARY_GLTF]=new nh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new lh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case it.KHR_MATERIALS_UNLIT:a[h]=new ku;break;case it.KHR_DRACO_MESH_COMPRESSION:a[h]=new ih(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[h]=new sh;break;case it.KHR_MESH_QUANTIZATION:a[h]=new rh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function k3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bu=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Le(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],kt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new es(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Qi(u),l.distance=h;break;case"spot":l=new fa(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ku=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],kt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(o[0],o[1],o[2],kt),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(o[0],o[1],o[2],kt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,ct)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qu=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},$u=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},eh=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},th=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let p of h){let x=new Fe,g=new P,m=new bn,_=new P(1,1,1),b=new qi(p.geometry,p.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,x.compose(g,m,_));for(let y in c)if(y==="_COLOR_0"){let w=c[y];b.instanceColor=new Si(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);bt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},v0="glTF",Aa=12,x0={JSON:1313821514,BIN:5130562},nh=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==v0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Aa,r=new DataView(e,Aa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===x0.JSON){let l=new Uint8Array(e,Aa+a,o);this.content=n.decode(l)}else if(c===x0.BIN){let l=Aa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ih=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=oh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=oh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=fr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}h(f)},o,l,kt,d)})})}},sh=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rh=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Uc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,x=p-l,g=-2*f+3*d,m=f-d,_=1-g,b=m-d+h;for(let y=0;y!==o;y++){let w=a[x+y+o],v=a[x+y+c]*u,C=a[p+y+o],L=a[p+y]*u;r[y]=_*w+b*v+g*C+m*L}return r}},z3=new bn,ah=class extends Uc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return z3.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},b0={9728:Bt,9729:Rt,9984:Vo,9985:Qs,9986:is,9987:rn},_0={33071:mn,33648:Fs,10497:xn},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H3={CUBICSPLINE:void 0,LINEAR:Hi,STEP:zi},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V3(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jt})),i.DefaultMaterial}function ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function G3(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function W3(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function X3(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=i.indices+":"+Ou(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ou(i.targets[n]);return e}function Ou(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ch(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q3(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Y3=new Fe,lh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new k3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new la(this.options.manager):this.textureLoader=new da(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Js(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ls(r,o,s),Yn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ui.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Nu[s.type],o=fr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new $e(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Nu[s.type],l=fr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==h){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(_);b||(x=new l(o,m*f,s.count*f/u),b=new Xi(x,f/u),t.cache.add(_,b)),g=new Mi(b,c,d%f/u,p)}else o===null?x=new l(s.count*c):x=new l(o,d,s.count*c),g=new $e(x,c,p);if(s.sparse!==void 0){let m=Nu.SCALAR,_=fr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new _(a[1],b,s.sparse.count*m),v=new l(a[2],y,s.sparse.count*c);o!==null&&(g=new $e(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,L=w.length;C<L;C++){let T=w[C];if(g.setX(T,v[C*c]),c>=2&&g.setY(T,v[C*c+1]),c>=3&&g.setZ(T,v[C*c+2]),c>=4&&g.setW(T,v[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=b0[d.magFilter]||Rt,u.minFilter=b0[d.minFilter]||rn,u.wrapS=_0[d.wrapS]||xn,u.wrapT=_0[d.wrapT]||xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Rt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Lt(x);g.needsUpdate=!0,d(g)}),t.load(ui.resolveURL(h,r.path),p,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Yn(h,a),h.userData.mimeType=a.mimeType||q3(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Xs,qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ws,qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ot}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let h=s[it.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],kt),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,ct)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ut);let u=r.alphaMode||Uu.OPAQUE;if(u===Uu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Uu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_t&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==_t&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_t){let h=r.emissiveFactor;o.emissive=new Le().setRGB(h[0],h[1],h[2],kt)}return r.emissiveTexture!==void 0&&a!==_t&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ct)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Yn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ls(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return y0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=X3(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=y0(new et,l,t),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?V3(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],g=a[f],m,_=l[f];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Xr(x,_):new Re(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===wn.TRIANGLE_STRIP?m.geometry=Tu(m.geometry,ya):g.mode===wn.TRIANGLE_FAN&&(m.geometry=Tu(m.geometry,nr));else if(g.mode===wn.LINES)m=new Yr(x,_);else if(g.mode===wn.LINE_STRIP)m=new Yi(x,_);else if(g.mode===wn.LINE_LOOP)m=new jr(x,_);else if(g.mode===wn.POINTS)m=new Zr(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&W3(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Yn(m,r),g.extensions&&ls(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ls(s,h[0],r),h[0];let d=new mt;r.extensions&&ls(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(Vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new $i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Fe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let b=0,y=d.length;b<y;b++){let w=d[b],v=f[b],C=p[b],L=x[b],T=g[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let M=n._createAnimationTracks(w,v,C,L,T);if(M)for(let I=0;I<M.length;I++)m.push(M[I])}let _=new ca(r,void 0,m);return Yn(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Y3)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Vs:l.length>1?u=new mt:l.length===1?u=l[0]:u=new bt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Yn(u,r),r.extensions&&ls(n,u,r),r.matrix!==void 0){let h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mt;n.name&&(r.name=s.createUniqueName(n.name)),Yn(r,n),n.extensions&&ls(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof qt||d instanceof Lt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ri[r.path]===Ri.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ri[r.path]){case Ri.weights:l=kn;break;case Ri.rotation:l=zn;break;case Ri.translation:case Ri.scale:l=Hn;break;default:switch(n.itemSize){case 1:l=kn;break;case 2:case 3:default:l=Hn;break}break}let u=s.interpolation!==void 0?H3[s.interpolation]:Hi,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+Ri[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ch(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zn?ah:Uc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function j3(i,e,t){let n=e.attributes,s=new At;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let u=ch(fr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=ch(fr[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new tn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function y0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=oh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Yn(i,e),j3(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?G3(i,e.targets,t):i})}async function M0(i,e,t=4.5,n=0){if(!Number.isFinite(t)||t<=0)throw new RangeError("Invalid car length");if(Ci&&(i.id==="tw-patrol"||i.id==="tw-hwy"))return Ci.makeSedan(i.id,t,n);["tw-taxi","tw-uber"].includes(i.id)&&(i={...i,file:"models/cross-"+(n>0?"rival":n===-1?"garage":"race")+".glb"});let{scene:s,parser:r}=await new Nc().setMeshoptDecoder(g0).loadAsync(new URL(i.file,e).href);if(i.id.startsWith("tw-"))return m0(i.id,t,s,n);s.traverse(u=>{u.isMesh&&(u.userData.garageSlot=r.associations.get(u.material)?.materials)});let a=new mt;a.name=i.id;let o=new At().setFromObject(s,!0),c=o.getCenter(new P),l=o.max.z-o.min.z;if(!(l>0))throw new Error("Invalid car bounds");return s.position.sub(new P(c.x,o.min.y,c.z)),a.add(s),a.scale.setScalar(t/l),a.updateMatrixWorld(!0),a.traverse(u=>{u.isMesh&&Xd(u,i.id,t)}),a}function Z3({geometry:i,bind:e},t){let n=i.attributes.position,s=new P,r=new Float32Array(n.count*2);for(let a=0;a<n.count;a++)s.fromBufferAttribute(n,a).applyMatrix4(e),r[2*a]=.5-s.z/.49,r[2*a+1]=t?(s.y+(.115-Math.abs(s.x))*.37)/.18:s.y/.15;i.setAttribute("uv3",new $e(r,2))}function uh(i,e,t){let n=i.createLinearGradient(...e);for(let[s,r]of t)n.addColorStop(s,r);i.fillStyle=n,i.fillRect(0,0,i.canvas.width,i.canvas.height)}function K3(i){uh(i,[0,0,154,450],[[0,"#007ad1"],[.25,"#0c55ab"],[.52,"#052556"],[1,"#051025"]]);let e=901,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,n=["#041831","#06337a","#0069cb","#098bd4","#26c6e8","#a0f1fd"];for(let[s,r,a,o,c]of[[-140,325,580,233,64],[150,417,860,244,70],[465,484,752,283,55],[630,215,490,181,34]])for(let l=0;l<128;l++){let u=t(),h=t()-.5,d=s+u*a,f=r-u*o+h*c+Math.sin(u*6)*14,p=(.16+t()*.48)*a,x=o*p/a*(.72+t()*.62),g=l<36?t()*19+3:t()*2+.6;i.fillStyle=n[Math.min(5,Math.floor(t()*4)+(l>96?2:0))],i.globalAlpha=.28+t()*.65,i.beginPath(),i.moveTo(d,f),i.quadraticCurveTo(d+p*.46,f-x*.62-g,d+p,f-x),i.lineTo(d+p*.48,f-x*.49-g*.14),i.quadraticCurveTo(d+p*.3,f-x*.31+g*.43,d,f),i.fill()}i.globalAlpha=1}function J3(i){let e=document.createElement("canvas");e.width=i?1024:512,e.height=i?512:128;let t=e.getContext("2d");i?K3(t):(uh(t,[0,0,512,0],[[0,"#101117"],[.21,"#17161b"],[.29,"#483927"],[.44,"#c69957"],[.56,"#e2bd80"],[1,"#c9a266"]]),uh(t,[0,0,0,128],[[0,"#13131300"],[.77,"#13131300"],[.87,"#141419"],[1,"#101116"]]));let n=new zt(e);return n.colorSpace=ct,n.anisotropy=4,n.channel=3,n}function S0(i){let e=i==="Revuelto",t=[],n=new Map,s;return{register(r){t.push({geometry:r.geometry,bind:r.matrixWorld.clone()});let a=r.material;n.has(a)||n.set(a,{color:a.color.clone(),metalness:a.metalness,roughness:a.roughness,map:a.map})},apply(r){if(r===(e?"sardinia":"golden")){if(s)return;for(let a of t)a.geometry.hasAttribute("uv3")||Z3(a,e);s=J3(e);for(let a of n.keys())a.color.setScalar(1),a.map=s,a.metalness=e?.44:.66,a.roughness=e?.21:.27,a.needsUpdate=!0;return}if(s){for(let[a,o]of n)a.color.copy(o.color),a.metalness=o.metalness,a.roughness=o.roughness,a.map=o.map,a.needsUpdate=!0;s.dispose(),s=null}}}}var T0=Math.PI*2;function Oc(i,e,t){let n=i/2-t,s=e/2-t,r=[];for(let a=0;a<4;a++)for(let o=0;o<=5;o++){let c=(a+o/5)*T0/4;r.push(new re((a===0||a===3?n:-n)+t*Math.cos(c),(a<2?s:-s)+t*Math.sin(c)))}return new vn(r)}function hh(i,e,t,n,s){let r=Oc(i,e,t);return n&&r.holes.push(Oc(i-n*2,e-n*2,Math.max(t-n,.12))),new Mn(r,{depth:s,bevelEnabled:!0,bevelSegments:2,bevelSize:.09,bevelThickness:.09})}function fh(i,e,t){let n=new Map,s=new Fe,r=new ot({color:1644827,roughness:.64}),a=new ot({vertexColors:!0,metalness:.65,roughness:.22,side:ut,emissive:16768926}),o=new _t({color:16774349,toneMapped:!1}),c=new ot({color:15397881,vertexColors:!0,metalness:.14,roughness:.19,transparent:!0,opacity:.29,depthWrite:!1,side:Jt}),l=new ot({color:11646909,metalness:.85,roughness:.25});function u(p,x,g=0,m=0,_=0){x.translate(g,m,_),x.applyMatrix4(s),n.has(p)||n.set(p,[]),n.get(p).push(x.index?x.toNonIndexed():x)}function h(p,x,g){let m=[],_=[],b=t?88:44,y=10;for(let T=0;T<=b;T++){let M=p*(T/b-.5),I=Math.max(0,Math.abs(M)-p/2+g),N=x/2-g+Math.sqrt(Math.max(0,g*g-I*I));for(let H=0;H<=y;H++){let W=N*(H/y*2-1),q=Math.max(0,1-(2*M/p)**2-(2*W/x)**2),G=(T%2?.088:0)+(H%4===0?.058:0);m.push(M,W,(t?.36:.84)*q+G);let ce=T*(y+1)+H;T&&H&&_.push(ce-y-2,ce-1,ce,ce-y-2,ce,ce-y-1)}}let w=new et;w.setAttribute("position",new je(m,3)),w.setIndex(_),w.computeVertexNormals();let v=w.toNonIndexed();v.computeVertexNormals();let C=v.attributes.position,L=[];for(let T=0;T<C.count;T+=3){let M=(C.getX(T)+C.getX(T+1)+C.getX(T+2))/3,I=(C.getY(T)+C.getY(T+1)+C.getY(T+2))/3,N=Math.floor((M/p+.5)*b),H=Math.abs(I/x)>.29,q=(N%2===0?.47:1.05)*(H?.72:1)*(.89+.11*Math.cos(M*1.4+I*.38));for(let G=0;G<3;G++)L.push(q,q,q)}return v.setAttribute("color",new je(L,3)),v}function d(p,x,g,m){let _=[];for(let v=0;v<=7;v++){let C=v/7;_.push(new re(g*(.13+.87*C),-g*.62*(1-C*C)))}let b=new ai(_,64).rotateX(Math.PI/2),y=b.attributes.position,w=[];for(let v=0;v<y.count;v++){let C=Math.atan2(y.getY(v),y.getX(v)),L=-y.getZ(v)/g,T=(.53+.2*Math.cos(4*C)+.16*Math.cos(24*C)+.14*Math.sin(39*L))*(m?1:.72);w.push(T,T*.985,T*.91)}b.setAttribute("color",new je(w,3)),u(m?a:f,b,p,x,-.27),u(l,new Bn(g,.26,6,40),p,x,-.17),u(r,new Pt(.86,1.2,1.1,12).rotateX(Math.PI/2),p,x,-g*.5),u(l,new Bn(g*.239,.095,6,28),p,x,-g*.43),u(l,new Bn(g*.953,.075,5,40),p,x,-g*.106),u(m?o:l,new hn(g*.196,18,12).scale(1,1,1.71),p,x,-g*.34),t||(u(r,new Bn(g+.29,.37,6,40),p,x,-.2),u(c,h(2*g,2*g,g),p,x,0))}let f=a.clone();f.emissiveIntensity=0;for(let p of[-1,1])if(t){let x=new Fe().makeTranslation(0,75,167);s.copy(x).multiply(new Fe().makeRotationX(.83)).multiply(x.clone().invert()).multiply(new Fe().makeTranslation(p*75,76.1,198.02)).multiply(new Fe().makeRotationY(p*.087)).multiply(new Fe().makeRotationX(-.055));let g=new vn([new re(-15.48,-16),new re(15.48,-16),new re(15.48,11.1-2.05*p),new re(-15.48,11.1+2.05*p)]);g.holes.push(Oc(27.4,12.7,1.15)),u(e,new Mn(g,{depth:3.6,bevelSize:.15,bevelThickness:.12,bevelSegments:2}),0,0,-3.8),u(r,hh(28.8,14.2,1.48,.9,1.25),0,0,-1.1),u(l,hh(26.72,12.18,.75,.28,.54),0,0,-.38),u(r,hh(29,14.8,1.5,0,1.3),0,0,-6.2),d(p*6.45,0,5.39,!0),d(-p*6.48,0,5.08,!1),u(c,h(26.44,11.88,.65),0,0,.22),s.copy(x).multiply(new Fe().makeRotationX(.83)).multiply(x.clone().invert());for(let[m,_]of[[[90.47,65,195.81],[93.25,72.05,169.88]],[[59.81,68.24,200.31],[59.94,74.39,168.19]]]){let[b,y,w]=m,[v,C,L]=_,T=b>75?-.16:.16,M=new et,I=[p*(b+T),y+1,w,p*(v+T),C+1,L,p*(v+T),C-8,L,p*(b+T),y-8,w];M.setAttribute("position",new je(I,3)),M.setIndex(p*T>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),M.computeVertexNormals(),u(e,M)}}else{s.makeTranslation(p*75.32,59.12,198.18).multiply(new Fe().makeRotationY(p*.072));let x=Oc(24.95,14.05,3);for(let[g,m,_]of[[p*5.77,-.06,5.38],[-p*5.93,.12,4.67]]){let b=new Zi;b.absarc(g,m,_,0,T0,!0),x.holes.push(b),d(g,m,_,g*p>0)}u(e,new Mn(x,{depth:1.7,bevelSegments:2,bevelSize:.12,bevelThickness:.16}),0,0,-2.13)}for(let[p,x]of n){for(let m of x)m.deleteAttribute("uv");let g=new Re(Ei(x),p);g.name=p===c?"PrismaticGlass":p===o?"LowBeams":"HeadlampHousing",p===c&&(g.renderOrder=5),i.add(g)}return p=>{i.visible=p>0,a.emissiveIntensity=1.14*p,o.color.setRGB(1,.94,.78).multiplyScalar(2.3*p)}}function w0(i,e,t){let{index:n,attributes:s}=e.geometry,r=new Map,a=[];for(let c=0;c<n.count;c++){let l=n.getX(c),u=n.getX(c%3===2?c-2:c+1),h=Math.min(l,u)*s.position.count+Math.max(l,u);r.has(h)?r.delete(h):r.set(h,[l,u])}for(let[c,l]of r.values()){let[u,h]=[c,l].map(p=>new P().fromBufferAttribute(s.position,p).applyMatrix4(e.matrix)),d=u.clone(),f=h.clone();d.y-=t,f.y-=t;for(let p of[u,h,d,h,f,d])a.push(p.x,p.y,p.z)}let o=new et;o.setAttribute("position",new je(a,3)),o.computeVertexNormals(),i.add(new Re(o,e.material))}function dh(i,e){let t=new mt;return t.scale.setScalar(.001/i.scale.x),t.name=e,i.add(t),t.updateWorldMatrix(!0,!1),t}function dr(i,e){let t=new mt;return t.name=e,i.add(t),t}function ph(i,e,t,n,s,r){let a=i.matrix,o=new P(n,s,r);i.matrixAutoUpdate=!1,e==="X"?a.makeRotationX(t):a.makeRotationY(t),a.setPosition(o.clone().sub(o.applyMatrix4(a))),i.matrixWorldNeedsUpdate=!0}function Bc(i,e){return Object.entries(e).every(([t,[n]])=>i.getObjectByName("Object_"+t)?.geometry.index?.count===3*n)}function mh(i,e,t,n,s){let r=e.matrixWorld.clone().invert(),a={};for(let[o,[c,...l]]of Object.entries(n)){let p=function(m){let _=new et;for(let[b,y]of Object.entries(h.attributes))_.setAttribute(b,y);return _.setIndex(m),_},u=i.getObjectByName("Object_"+o),h=u.geometry,d=h.index.clone(),f=[];for(let m=0;m<l.length;m+=2)for(let _=3*l[m];_<3*l[m+1];_++)f.push(h.index.getX(_)),d.setX(_,0);let x=new Re(p(f),u.material);x.name=t.name+"_"+o,x.matrixAutoUpdate=!1,x.matrix.multiplyMatrices(r,u.matrixWorld),x.renderOrder=u.renderOrder,x.visible=u.visible,t.add(x),a[o]=x;let g=u.visible;f.length===c*3?u.visible=!1:u.geometry=p(d),s?.push(()=>{u.geometry!==h&&u.geometry.dispose(),u.geometry=h,u.visible=g,x.removeFromParent(),x.geometry.dispose()})}return a}var A0={9:[11511,7136,7452],6:[68,0,68],42:[652,0,92],12:[7767,6563,6580,6887,6904,7102,7105,7247,7250]},C0={20:[13664,299,302,569,571,572,576,579,581,584,586,2869,2876,2878,2879,2880,2885,2886,2887,2889,2890,2903,2913,2914,2917,2918,2924,2931,2932,2942,2957,2961,2963,2975,2988,3004,3005,3007,3009,3011,3012,3013,3016,3029,3031,3033,3035,3038,3040,3434,3444,3446,3448,3450,3458,3460,3462,3464,3472,3474,3478,3480,3484,3496,3498,3502,3514,3520,3530,3538,3540,3542,3546,3550,3554,3564,3568,3570,3572,3923,3933,3935,3937,3939,3947,3949,3951,3953,3961,3963,3967,3969,3973,3985,3987,3991,4003,4009,4019,4027,4029,4031,4035,4039,4043,4053,4057,4059,4061,6884,6887,7154,7156,7157,7161,7164,7166,7169,7171,9433,9440,9442,9443,9444,9449,9450,9451,9453,9454,9467,9477,9478,9481,9482,9488,9495,9496,9506,9521,9525,9527,9539,9552,9568,9569,9571,9573,9575,9576,9577,9580,9593,9595,9597,9599,9602,9604,9998,10008,10010,10012,10014,10022,10024,10026,10028,10036,10038,10042,10044,10048,10060,10062,10066,10078,10084,10094,10102,10104,10106,10110,10114,10118,10128,10132,10134,10136,10487,10497,10499,10501,10503,10511,10513,10515,10517,10525,10527,10531,10533,10537,10549,10551,10555,10567,10573,10583,10591,10593,10595,10599,10603,10607,10617,10621,10623,10625]},E0={20:[13664,12842,13139,13147,13149],48:[1392,696,1392],50:[64,32,64]};function R0(i){if(Bc(i,E0))for(let[e,[,...t]]of Object.entries(E0)){let n=i.getObjectByName("Object_"+e),s=n.geometry,r=s.attributes.position,a=new P(.001,-.003,-.031),o=n.matrixWorld.clone().invert();a.applyMatrix4(o).sub(new P().applyMatrix4(o));let c=new Set;for(let l=0;l<t.length;l+=2)for(let u=3*t[l];u<3*t[l+1];u++)c.add(s.index.getX(u));for(let l of c)r.setXYZ(l,r.getX(l)+a.x,r.getY(l)+a.y,r.getZ(l)+a.z);r.needsUpdate=!0,s.computeBoundingBox(),s.computeBoundingSphere()}}function Q3(i){let e=dh(i,"JaguarMechanisms"),t=dr(e,"Shutters"),n=i.getObjectByName("Object_8")?.geometry;if(n?.index?.count===354*3&&n.index.getX(144*3+1)===163&&n.index.getX(320*3+1)===355){let o=n.attributes.position;for(let c of[163,355]){let l=new P().fromBufferAttribute(o,162),u=new P().fromBufferAttribute(o,c).lerp(l,.16);o.setXYZ(c,u.x,u.y,u.z)}o.needsUpdate=!0}let s=mh(i,e,t,C0),r=dr(e,"LampBuckets");w0(r,s[20],21);let a=fh(r,s[20].material,!1);return o=>{let c=Math.min(1,o*4),l=Math.max(0,(o-.18)/.82);ph(t,"X",.105*(c-l),0,69,190),t.matrix.elements[13]-=l*16.8,a(o>0?1:0)}}function P0(i,e){let t;if(e==="F40"&&Bc(i,A0)){let o=dh(i,"F40Mechanisms"),c=dr(o,"FrontClip"),l=dr(c,"PopUp"),u=mh(i,o,l,A0);u[6].visible=!1,u[42].visible=!1;for(let d of[2,19])u[12].geometry.index.array.fill(0,d*3,(d+4)*3);u[12].material=u[9].material;let h=fh(dr(l,"Carello"),u[9].material,!0);t=d=>{ph(l,"X",-.83*d,0,75,167),h(d*d)}}else e==="XJ220"&&Bc(i,C0)&&(t=Q3(i));if(!t)return null;let n,s,r,a=matchMedia("(prefers-reduced-motion: reduce)");return{toggle(o){s=o?1:0,r=performance.now(),(n===void 0||a.matches)&&(n=s,t(n))},tick(){if(n===s)return!1;let o=performance.now(),c=Math.max(0,o-r)/440;return n=s?Math.min(1,n+c):Math.max(0,n-c),r=o,t(n*n*(3-2*n)),n!==s}}}var $3=[{id:"34",example:"ABC-5678",masks:["LLLDDDD"]},{id:"24",example:"AB-5678",masks:["LLDDDD","LDDDDD","DLDDDD"]},{id:"42",example:"5678-AB",masks:["DDDDLL","DDDDLD"]},{id:"33",example:"ABC-567",masks:["LLLDDD"]},{id:"23",example:"AB-567",masks:["LLDDD","LDDDD","DLDDD"]},{id:"32",example:"567-AB",masks:["DDDLL","DDDLD"]}],_5=$3.slice(0,3);function eb(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d"),t="#ffea14",n="#0538ad",s="#081638",r="#fafafa",a=(d,f,p,x,g)=>{e.fillStyle=g,e.fillRect(d,f,p,x)},o=(d,f,p,x,g,m,_="italic 900")=>{e.fillStyle=g,e.font=_+" "+x+"px Arial, sans-serif",e.textAlign="center",e.fillText(d,f,p,m)},c=(d,f)=>{e.fillStyle=f,e.fill(new Path2D(d))};function l(d,f,p){e.save(),e.translate(d,f),e.scale(p,p),c("M0 -1 Q.09 -.13 1.2 0 Q.09 .09 0 1 Q-.12 .12 -1.2 0 Q-.12 -.1 0 -1",t),e.restore()}function u(d,f){a(d-2,f-2,108,112,s),a(d,f,104,108,r),a(d+1,f+1,102,17,"#ffc528"),o("SKY RUSH",d+52,f+15,16,s,94),o("5",d+52,f+91,86,"#10121c",76,"900"),a(d,f+94,104,14,s),o("RALLYE  \u2022  TAIPEI",d+52,f+105,11,r,96,"bold")}a(0,0,1024,512,n);for(let d=0;d<2;d++){e.save(),e.translate(0,d*192),d&&(e.translate(1024,0),e.scale(-1,1)),c("M 151 57 Q 232 30 343 41 C 517 48 589 109 444 160 Q 392 178 328 175 Q 490 148 448 108 C 420 76 310 47 151 57",t),c("M 94 71 Q 219 52 314 59 L 358 73 Q 220 61 94 71",t),c("M 104 87 Q 210 68 297 73 L 341 86 Q 251 78 104 87",t),c("M 130 102 Q 215 86 284 87 L 321 98 Q 202 92 130 102",t);for(let p of[[397,106,31],[355,103,14],[335,119,13],[368,128,16],[410,140,11],[338,143,10]])l(...p);e.restore(),e.save(),e.translate(0,d*192);let f=p=>d?1024-p:p;u(f(602)-52,60),o("SKY RUSH",f(400),67,17,s,77),o("GC8",f(103),113,19,r,54),o("RALLY TEAM",f(103),122,8,r,54),a(f(706)-30,65,60,14,t),o("SPRINT",f(706),76,13,"#d51728",57),o("TURBO",f(706),99,13,r,51),o("AWD",f(706),115,14,t,42),o("PLAY LAB",f(704),134,12,r,54),o("TAIPEI",f(699),151,11,r,55),o("R A L L Y   T E A M",f(481),184,10,r,126),o("RACING",f(900),94,11,t,47),e.restore()}u(32,394),o("SKY RUSH",333,470,40,t,202),o("W O R L D    R A L L Y    T E A M",333,490,13,t,198,"bold"),o("SKY RUSH",712,453,24,t,151),o("T A I P E I    R A L L Y",712,472,11,r,145,"bold");let h=new zt(i);return h.colorSpace=ct,h.flipY=!1,h.channel=1,h}function tb(i){let e=i.geometry;if(e.attributes.uv1)return;let t=e.attributes.position,n=e.index.array,s=f=>(-15.2601-t.getX(f))/17.271,r=f=>(t.getZ(f)+.07625)/17.271,a=f=>(t.getY(f)-12.4267)/17.271,o=Vt.clamp,c=new Map,l=[],u=[],h=new Uint16Array(n.length);for(let f=0;f<n.length;f+=3){let p=n[f],x=n[f+1],g=n[f+2],m=(s(p)+s(x)+s(g))/3,_=(r(p)+r(x)+r(g))/3,b=(a(p)+a(x)+a(g))/3,y=0;Math.abs(m)>.156&&_<.26?y=m<0?1:2:_>.28?y=3:b>.29&&_>.15?y=4:b<-.449&&_>.115&&_<.208&&(y=5);for(let w=f;w<f+3;w++){let v=n[w],C=v+y*t.count,L=c.get(C);if(L===void 0){L=l.length,l.push(v),c.set(C,L);let T=968,M=444;y===1||y===2?(T=512+(y===1?1:-1)*a(v)*1024,M=o(252-r(v)*1024,2,190)+(y===2?192:0)):y===3?(T=o(84-(a(v)+.06)*820,4,176),M=o(448+s(v)*820,387,509)):y===4?(T=o(333+s(v)*900,195,488),M=o(450+(a(v)-.409)*900,387,509)):y===5&&(T=o(712-s(v)*900,548,896),M=o(450+(.173-r(v))*900,387,509)),u.push(T/1024,M/512)}h[w]=L}}let d=new et;for(let[f,p]of Object.entries(e.attributes)){let x=new $e(new p.array.constructor(l.length*p.itemSize),p.itemSize,p.normalized);l.forEach((g,m)=>x.copyAt(m,p,g)),d.setAttribute(f,x)}d.setAttribute("uv1",new je(u,2)),d.setIndex(new $e(h,1)),i.geometry=d,e.dispose()}function I0(i,e){let t=i.material;e!==!!t.map&&(e?(tb(i),t.map=eb()):(t.map.dispose(),t.map=null),t.needsUpdate=!0)}var gh={...Fu,Revuelto:[[91.3,35.29,130.76,35.29],[89.55,38.81,-156.61,38.04],/^Wheel_/,21],Chiron:[[88,39.89,142.12,39.6],[87.8,40.02,-152.59,40],/^(Wheel-|Brake_rotor_)/,2],F40:[[87.2,36.19,126.69,36.19],[87,36.19,-146.24,36.19],[1,19,27]],XJ220:[[92.1,31.74,131.1,31.45],[84.69,33.58,-132.6,33.58],[5,12,13,14],13],959:[[87.28,36.83,139.32,36.84],[88.73,36.86,-122.38,36.84],[9,10,11,12,13,14,15,16,17],[15,16]],Zonda:[[87.43,39.59,139.55,39.5],[92.35,39.63,-168.85,39.5],/^mesh_(1[789]|2[0-8])$/,2],A80:[[85.35,34.04,143.09,34.04],[84.6,34.04,-134.66,34.04],/^Object_(18|20|22|23|25|26|28|30|32|33|119|120|135|137|139|141)$/,11],GC8:[[82.65,34.54,148.15,34.54],[82.63,34.54,-134.92,34.54],[38,39,72,73,74,79],38],F56:[[93.4,38.93,147.7,38.93],[93.4,38.93,-166.82,38.93],/^(wheel[FR][LR]_|body_14$)/,16],500:[[97.75,42.58,147.76,42.58],[97.75,42.58,-171.72,42.58],/^(RubberBlack_(Tyre|Treads)|MetalLight_(TyreInside|Spoke))/]};var L0={Taxi:[[38.7,104.5,33,.476],{column_cabin:null}],Uber:[[38.7,104.5,33,.476],{column_cabin:null}],Revuelto:[[44.01,74.2,48.7,.229],{Steering_wheel_Steering_wheel_0:null}],Chiron:[[42.43,78.3,64.5,.11],{"Steering-wheel_Silver_0":null,"Steering-wheel_Interior_1_0":null,"Steering-wheel_Plastic_0":null,"Steering-wheel_Interior_3_0":null,"Steering-wheel_Interior_1_Darker_0":null}],F40:[[35.97,77.43,41.3,.525],{Object_15:[22,265],Object_20:null,Object_32:[711,2696]}],XJ220:[[36.48,66.19,51.4,.446],{Object_58:null}],959:[[35.81,90.46,33.7,.285],{Object_4:[524,527,697,700,1792,1795,1953,1956,1993,1996,2747,2750,2962,2965,3044,3047,3138,3141,3253,3254,4354,4357,4452,4455,4987,4990,5069,5072,5217,5220,5301,5304,5355,5358,5404,5407,6007,6010,6186,6187,6222,6224,6301,6304,6564,6567,6621,6622,6721,6724,7183,7184,7515,7518,7828,7831,7873,7876,8151,8154,8392,8395,8498,8501,8631,8632,9042,9045,9270,9273,9279,9280,9661,9664,9827,9830,10139,10142,10247,10248,10431,10434,10561,10564,10711,10712,10872,10875,11005,11010,11050,11052,11073,11074,11568,11571,11666,11667,11916,11919,11971,11972,12021,12022,12041,12044,12324,12327,12613,12616,12658,12659,12711,12714,12817,12818,12922,12923,13432,13435,13459,13460,13493,13494,13620,13621,14103,14103,14322,14325,14813,14814,14939,14940,15156,15159,15706,15709,15754,15755,15771,15774,15785,15788,15823,15824,16058,16061,16100,16103,16114,16121,16137,16138,16314,16317,16331,16334,16913,16915,16964,16965,16981,16984,16991,16992,17303,17306,17435,17436,17456,17457,17693,17693,17700,17702,17721,17722,17757,17760,17903,17904,18019,18019,18230,18233,19516,19519,19808,19808,19827,19828,19995,19998,20034,20037,20163,20164,20187,20188,20213,20214,20282,20285,20298,20300,20711,20712,20738,20739,20797,20804,20853,20856,20948,20950,20998,20998,21008,21011,21300,21303,21460,21461,21586,21589,21605,21606,21739,21742,21879,21880,22127,22130,22909,22912,22975,22976,23023,23024,23095,23096,23383,23384,23568,23568,23731,23732,23821,23824,23874,23875,23898,23901,23912,23915,23938,23941,23950,23951,23974,23977,23999,24e3,24013,24016,24062,24063,24457,24460,24815,24818,25336,25339,25436,25437,25706,25709,25736,25739,25779,25780,25821,25824,25924,25925,25960,25961,25969,25970,25986,25986,26020,26021,26032,26033,26174,26175,26178,26179,26226,26229,26781,26781,26807,26808,26823,26824,26852,26853,26859,26860,26903,26904,26908,26909,26930,26935,27307,27308,27316,27317,27323,27323,27363,27364,27402,27402,27421,27422,27427,27430,27433,27437,27535,27535,27585,27586,27650,27653,27658,27661,27666,27667,27689,27696,27733,27736,27811,27814,28383,28386,28581,28582,28710,28711,28999,29002,29230,29232,29484,29485,30408,30408,30410,30411,30414,30415,30422,30426,30556,30557,30885,30887,31330,31331,31472,31472,31535,31540,31551,31552,31555,31556,31563,31563,31568,31571,31578,31585,31606,31609,31617,31620,31625,31627,31632,31635,31645,31646,31651,31651,31656,31658,31695,31696,31707,31708,31715,31718,31722,31725],Object_12:[5041,8585]}],Zonda:[[32.31,83.05,64.1,.359],{steel_steel_0:[725,1347,6500,6544,7174,7339],black_1_black_0:[1581,1614],chrome_chrome_0:[456,543,1131,1143,6997,7425],main_glass_glass_0:[648,761],leather_leather_0:[0,914],Plastic_plastic_0:[554,1454,11287,11327]}],A80:[[39.62,84.09,19.3,.265],{Object_77:null}],GC8:[[-38.52,90.65,31.6,.416],{Object_52:null}],F56:[[42.16,110.98,19.2,.367],{body_3:[19499,19678],body_16:[2051,2912,3679,3698]}],500:[[46.26,131.14,44.91,.429],{SteeringWheel_0:null}]};var pr={"tw-patrol":["Patrol",[82.5,233.1,39,39*16/38,10],[],[["\u5DE1\u908F\u85CD\u767D","#14203d"]]],"tw-hwy":["Hwy",[82.5,233.1,39,39*16/38,10],[],[["\u570B\u9053\u7D05\u767D","#f4f5f7"]]],"tw-taxi":["Taxi",[86,239.4,41,41*16/38,10],[],[["\u8A08\u7A0B\u9EC3","#ffbf10"]]],"tw-uber":["Uber",[86,239.4,41,41*16/38,10],[],[["\u96EA\u8C82\u767D","#f3f2ed"],["\u6975\u5149\u9280","#b9bfc3"],["\u96F2\u6CB3\u7070","#595e63"],["\u6A80\u6728\u9ED1","#13161b"],["\u70AB\u9B45\u7D05","#a01221"],["\u85CD\u66DC\u7070","#3f5365"]]],"tw-post":["Post",[40,245,25,25*16/38,0],[],[["\u90F5\u653F\u7DA0","#00874b"]]],"tw-bin":["Bin",[40,245,25,25*16/38,0],[],[["\u6E05\u904B\u9EC3","#f5a411"]]],"mini-cooper-s-f56":["F56",[93,230,55,13,8],[15,18,27],[["Chili Red","#bc191d"],["British Racing Green","#12513c"],["Starlight Blue","#123c74"],["Thunder Grey","#53575b"]]],"fiat-500-2016":["500",[115,230,59,14,29],[],[["\u9BAE\u6A58","#ee4c00"],["Giallo Sole","#ffac09"],["Azzurro Volare","#80c7e6"],["Verde Lattementa","#85d4bc"],["Rosso Corallo","#ed544a"],["Bianco Gelato","#edece0"]]],"toyota-supra-mk4":["A80",[61,240,40,16,-1],[15],[["Alpine Silver Metallic","#b2b8be"],["Renaissance Red","#b7161c"],["Super White II","#edece5"],["Black","#14161b"],["Deep Jewel Green Pearl","#104335"],["\u6A58\u8272","#ff6006"]]],"subaru-impreza-gc8":["GC8",[48,236.5,39,15,14],[7,75,76,80,85],[["\u62C9\u529B\u8CFD \xB7 05","#0538ad","rally"],["Gran Blue Mica","#0642b9"],["Pure White","#f3f2ee"],["Arctic Silver Metallic","#a6acb4"],["Black Mica \xB7 1998","#13161c"]]],"porsche-959":["959",[51,244.3,49,12,5],[19],[["Pearl White Metallic","#f6f5ef"],["Guards Red","#bf1316"],["Silver Metallic","#bcc2c5"],["\u7956\u6BCD\u7DA0\u91D1\u5C6C\u6F06","#087653","metallic"],["Oak Green Metallic","#304334","flake"],["Graphite Metallic","#474852","flake"],["Black","#09090a","gloss"]]],"pagani-zonda-c12":["Zonda",[48,241,46,11,-7],[],[["Yellow","#ffbf00"],["Silver","#b5b9bf"],["\u88F8\u78B3\u7E96\u7DAD","#292c31"],["\u6DF1\u6D77\u85CD\u78B3\u7E96\u7DAD","#145ca9","carbon"],["\u9152\u7D05\u78B3\u7E96\u7DAD","#9c183b","carbon"]]],"lamborghini-revuelto":["Revuelto",[56,237,49,12,4],[20],[["Verde Mantis","#69c326"],["Arancio Borealis","#fc620d"],["Bianco Icarus","#f7f6ec"],["Nero Noctis","#151618"],["Giallo Inti","#ffc411"],["\u85A9\u4E01\u5C3C\u4E9E\u6D77\u85CD","#007ac7","sardinia"]]],"bugatti-chiron":["Chiron",[58,233.5,48,12,7],[11],[["\u6CD5\u570B\u85CD","#208ee8"],["\u8C61\u7259\u767D","#eee7d4"],["\u6D77\u8ECD\u85CD","#122442"],["\u9ED1\u91D1\u6F38\u5C64","#dbb477","golden"]]],"ferrari-f40":["F40",[70,239,50,12,-1],[15],[["Rosso Corsa","#dc040a","gloss"],["Giallo","#ffd014","gloss"],["Bianco","#f8f8f6","gloss"],["\u8584\u8377\u7DA0 \xB7 Minty Forty","#98dec7","pastel"],["Gunmetal Grey","#414349","pinstripe"],["Verde Chiaro / Racing Green","#06412b","flake"],["Nero","#090a0b","gloss"]]],"jaguar-xj220":["XJ220",[63,239,48,12,1],[],[["Silverstone Green","#005660","flake"],["Spa Silver","#adb5b9"],["Monza Red","#ac171f"],["Le Mans Blue","#123670"],["Daytona Black","#16191d"],["\u7AF6\u901F\u6A58 \xB7 S \u81F4\u656C\u8272","#ff6010","solid"]]]};var nb=i=>pr[i.id][0];var F0=new Map;function ib(i){let e=F0.get(i.id)??Number(wa(nb(i),"paint"));return Number.isInteger(e)&&pr[i.id][3][e]?e:0}function sb(i,e,t){let n=i.geometry,s=n.index;if(!s)return;let r;if(t==="F56"&&[0,2].includes(e))r=({x:u,y:h,z:d})=>Math.abs(u)<.009&&d>.226&&h>.089&&h<.098||Math.abs(u)<.01&&d<-.228&&h>.109&&h<.119||e===2&&Math.abs(u)>.039&&Math.abs(u)<.065&&d<-.217&&h>.075&&h<.092;else if(t==="Chiron"&&e===5&&i.name.startsWith("Steering-wheel_"))r=({x:u,y:h,z:d})=>Math.hypot(u-.0425,h-.0785)<.0041&&d<.066;else return;let a=new P,o=n.attributes.position,c=[],l=new Uint8Array(o.count);for(let u=0;u<o.count;u++)l[u]=r(a.fromBufferAttribute(o,u).applyMatrix4(i.matrixWorld));for(let u=0;u<s.count;u+=3){let h=s.getX(u),d=s.getX(u+1),f=s.getX(u+2);l[h]&&l[d]&&l[f]||c.push(h,d,f)}c.length<s.count&&n.setIndex(c)}var rb={Post:[41,245.6,25,25*16/38,0],Bin:[41,245.6,25,25*16/38,0],Taxi:[53,245.8,41,41*16/38,0],Patrol:[46,245.5,39,39*16/38,0],Hwy:[46,245.5,39,39*16/38,0],Uber:[53,245.8,41,41*16/38,0],959:[45,245,49,11,1],GC8:[40,241,39,15,0],F56:[62,245,55,13,0],500:[73,246,59,14,-5]};function ab(i,e,[t,n,s,r,a]){let o=document.createElement("canvas"),c=i.userData.registration||lr(e);o.height=c?320:216,o.width=Math.round(o.height*s/r);let l=o.getContext("2d"),u=new zt(o);u.colorSpace=ct,u.anisotropy=4;let h=new Re(new Dt(s*.001,r*.001),new ot({map:u,roughness:.77,metalness:.09,alphaTest:.5}));h.name="RearPlate",h.rotation.set(Vt.degToRad(a),Math.PI,0),h.position.set(0,t,-n).multiplyScalar(.001/i.scale.x),h.scale.setScalar(1/i.scale.x),i.add(h),h.visible=!1,i.userData.crossPanels?.carrier.attach(h);let d=i.userData.frontMount||rb[e],f;if(d){let[b,y,w,v,C]=d,L=Math.min(w/s,v/r);f=new Re(new Dt(s*L*.001,r*L*.001),h.material.clone()),f.rotation.x=Vt.degToRad(C),f.position.set(0,b,y).multiplyScalar(.001/i.scale.x),f.scale.copy(h.scale),i.add(f),f.visible=!1}let p={value:0},x=h.material;x.customProgramCacheKey=()=>"rear-registration-lamps-v1",x.onBeforeCompile=b=>{b.uniforms.platePower=p,b.fragmentShader=`uniform float platePower;
`+b.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   vec2 d=vec2(abs(vMapUv.x-.5)-.254,1.-vMapUv.y);
   float lamp=exp(-dot(d*d,vec2(23.,2.4)));
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(.94,.97,1.)*platePower*(.21+.74*lamp);
  `)},i.addEventListener("headlights",({on:b})=>{p.value=b?1:0});let g=["Front","Rear"].map(b=>i.getObjectByName("PlasticWhite_"+b+"LicensePlate_0")).filter(Boolean),m;function _(b){let y=b||c?.text||"";if(m!==y){m=y,h.visible=!!y,f&&(f.visible=!!y);for(let w of g)w.visible=!y;y&&(Zd(l,{text:y,ink:c?.ink}),c&&i.dispatchEvent({type:"platechange",text:y}),u.needsUpdate=!0)}}return c&&_(c.text),_}var ob={Revuelto:{16:.23},Chiron:{12:.22,23:.21},Diablo:{7:.35},A80:{14:.34},R32:{6:.39},XJ220:{8:.36},F40:{10:.23,25:.32}};function cb(i,e,t){let n=ob[pr[e]?.[0]||{"nissan-skyline-gt-r-r32":"R32","lamborghini-diablo-sv":"Diablo"}[e]]?.[t];n!==void 0&&i.transparent&&(i.opacity=n)}function lb(i){if(!/^(MetalLight_(TyreInside|Spoke)|RubberBlack_Tyre_)/.test(i.name))return;let e=i.userData.garageSlot===0,t=i.geometry.attributes.position,n=i.matrixWorld.clone().invert(),s=new P;for(let r=0;r<t.count;r++){s.fromBufferAttribute(t,r).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let[,a,o]=gh[500][s.z>0?0:1],c=o>0?-.75:.75,l=Math.hypot(s.y-a+2.46,s.z-o+c),u=e?1-Vt.smoothstep(l,28.2,36):1;u&&(s.y+=2.46*u,s.z+=c*u,s.multiplyScalar(.001).applyMatrix4(n),t.setXYZ(r,s.x,s.y,s.z))}t.needsUpdate=!0,i.geometry.computeBoundingSphere(),i.geometry.computeBoundingBox()}function ub(i,e){let t=i.userData.garageSlot,n=i.material;e==="toyota-supra-mk4"&&t===9&&/^Object_(14|16)$/.test(i.name)&&(i.material=n.clone(),i.material.color.set("#323942"),i.material.metalness=.58,i.material.roughness=.49),e==="subaru-impreza-gc8"&&t===72&&(n.map&&(n.userData.sourceMap=n.map,n.map=null),n.color.set("#d59a32"),n.metalness=.54,n.roughness=.32),e==="jaguar-xj220"&&t===12&&(n.color.set("#e2e5e9"),n.metalness=.42,n.roughness=.29,n.aoMapIntensity=.55)}function hb(i){let e=i.geometry,t=e.attributes.position,n=new Float32Array(t.count*2);e.computeBoundingBox();let s=20/e.boundingBox.getSize(new P).length();for(let c=0;c<t.count;c++){let l=t.getX(c),u=t.getY(c),h=t.getZ(c);n[2*c]=(l+.68*u)*s,n[2*c+1]=(h-.62*u)*s}e.setAttribute("uv",new $e(n,2));let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");for(let c=0;c<16;c++)for(let l=0;l<16;l++){let u=(l+c)%4<2;a.fillStyle=u?"#eeeeee":"#989898",a.fillRect(l*8,c*8,8,8),a.fillStyle="#14161a44";for(let h=0;h<8;h+=3)a.fillRect(l*8+(u?0:h),c*8+(u?h:0),u?8:1,u?1:8)}let o=new zt(r);return o.wrapS=o.wrapT=xn,o.colorSpace=ct,o}function fb(i,e,t){let n=e==="F40"&&t===15,s=e==="F40"&&t===19,r=e==="GC8"&&(t===1||t===2);if(!n&&!s&&!r)return;let a=i.geometry,o=a.attributes.position,c=i.material,l=new P,u=i.matrixWorld.clone().invert(),h=new Float32Array(o.count*3).fill(1),d=new Uint8Array(o.count);for(let f=0;f<o.count;f++){l.fromBufferAttribute(o,f).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let p=Math.abs(l.x),{y:x,z:g}=l,m=1;if(n){if(p<100||x<68||x>80||g<81||g>90)continue;d[f]=1,f>=1822&&f<1894&&(f-1822)%36>=18&&(m=.055),l.x+=Math.sign(l.x)*.18}else if(r){let _=l.x<0?1.6:0,b=g-(l.x<0?1.22:0);if(p-_<91.5||p-_>93.8||x<77.65||x>87||b<-42.4||b>-21.8)continue;let y=x>81.6&&x<85.86&&b>-38&&b<-23.5;m=y?.85:.22,l.x+=Math.sign(l.x)*(y?1.15:.48)}else{let _=(g>0?96.6:97.8)-(l.x<0?.59:0)-p;m=_>3?.052:_>.87?.23:_>.4?.68:1}s||(l.multiplyScalar(.001).applyMatrix4(u),o.setXYZ(f,l.x,l.y,l.z)),h.fill(m,f*3,f*3+3)}if(n&&a.index){let f=a.index.array,p=[];for(let x=0;x<f.length;x+=3)d[f[x]]&&d[f[x+1]]&&d[f[x+2]]&&p.push(f[x],f[x+1],f[x+2]);if(!p.length)return;a.setIndex(p),i.visible=!0,c.color.set("#ffbf12"),c.metalness=.12,c.roughness=.39}s&&(c.roughness=.36,c.metalness=.74),a.setAttribute("color",new $e(h,3)),c.vertexColors=!0}function db(i,e){let t=e===9,n=i.name==="Object_27"&&e===16;if(!t&&!n&&e!==17)return;let s=i.geometry,r=s.attributes.position,a=new P,o=i.material=i.material.clone();if(o.color.set(16777215),o.metalness=n?.62:.49,o.roughness=n?.41:.47,t){let h=new $e(new Float32Array(r.count*2),2);for(let p=0;p<r.count;p++)a.fromBufferAttribute(r,p).applyMatrix4(i.matrixWorld).multiplyScalar(1e3),Math.abs(a.x)>15?h.setXY(p,(Math.abs(a.x)-18.75)*.53,(a.z+145)*2.4):h.setXY(p,.28,.2);s.setAttribute("uv",h);let d=new Uint8Array(32*8*4);for(let p=0;p<8;p++)for(let x=0;x<32;x++){let g=x<2?162:x<13?228:x===13?119:p<2?116:46;d.set([g,g+2,g+4,255],4*(p*32+x))}let f=new ri(d,32,8);f.colorSpace=ct,f.wrapS=f.wrapT=xn,f.generateMipmaps=!0,f.minFilter=rn,f.magFilter=Rt,f.needsUpdate=!0,o.map=f;return}let c=n?null:new $e(new Float32Array(r.count*2),2);if(c){let h=new Uint8Array(1024).fill(255);for(let f=36;f<92;f++){let p=f>=41&&f<46||f>=82&&f<87;h.set(p?[231,229,218,255]:[188,71,59,255],(f+128)*4)}let d=new ri(h,128,2);d.colorSpace=ct,d.magFilter=Rt,d.generateMipmaps=!0,d.minFilter=rn,d.needsUpdate=!0,o.map=d,s.setAttribute("uv",c)}let l=new Float32Array(r.count*3),u=new Le;for(let h=0;h<r.count;h++){a.fromBufferAttribute(r,h).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let d=Math.abs(a.x),{y:f,z:p}=a,x;if(n){let g=d<38&&p<-196&&p>-220&&f>51,m=d<28&&p<-210&&f>32&&f<58;x=g?11117464:m?8618364:2697772}else{c.setXY(h,.5+(p-.33*d+121.6)/13,Math.min(d-21,f-79));let g=d>29&&d<38&&p>-110&&p<-64&&f>57&&f<82,m=d>18&&d<42.5&&p<-118&&p>-150&&f>72,_=f>76&&p>=-118&&p<-63&&d<35;x=g?9381920:m?11317684:_?11317683:f>73&&d>42?9601128:f>60?6711402:4605770}u.setHex(x).toArray(l,h*3)}s.setAttribute("color",new $e(l,3)),o.vertexColors=!0}function pb(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d");e.fillStyle="#242529",e.fillRect(0,0,256,128);for(let n of[-1,1]){e.save(),e.translate(128,0),e.scale(n,1);for(let s of[17,46,76,94,100,115])e.fillStyle="#35363a",e.fillRect(s-1,0,2,128),e.fillStyle="#101114",e.fillRect(s,0,s<64?5:2,128);e.strokeStyle="#121316",e.lineWidth=3;for(let s=-32;s<160;s+=32)e.beginPath(),e.moveTo(18,s),e.lineTo(44,s+9),e.moveTo(49,s+12),e.lineTo(80,s+15),e.stroke(),e.fillStyle="#303135",e.fillRect(103,s,7,19);e.restore()}let t=new zt(i);return t.colorSpace=ct,t.wrapT=xn,t.anisotropy=2,t}var D0={Revuelto:19,Chiron:0,F56:13,A80:4,GC8:79,XJ220:5,Zonda:0,500:0};function mb(i,e,t){if(i.userData.garageSlot!==D0[e]||!(e in D0)||e==="Zonda"&&!/^mesh_(17|19|21|23)$/.test(i.name)||e==="500"&&!/^RubberBlack_(Tyre|Treads)/.test(i.name)||e==="A80"&&!/^Object_(18|20|22|23|25|26|28|30|32|33|119|120|135|137|139|141)$/.test(i.name))return t;let n=i.material=i.material.clone();if(n.metalness=.015,n.roughness=.78,n.map)return e==="GC8"&&(n.emissiveIntensity=.08,n.color.set("#b6bac1")),t;let[s,r]=gh[e],a=i.geometry,o=a.attributes.position,c=new Float32Array(2*o.count),l=new P;for(let u=0;u<o.count;u++){l.fromBufferAttribute(o,u).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let[h,d,f,p]=l.z>0?s:r,x=Math.abs(l.x)-h,g=Math.hypot(l.y-d,l.z-f),m=Math.atan2(l.y-d,l.z-f);c[2*u]=.5+Math.sign(x)*Math.min(.497,Math.abs(x)/56+Math.max(0,p-g)*.021),c[2*u+1]=m*8/Math.PI}return a.setAttribute("uv",new $e(c,2)),n.map=t||pb(),n.color.setScalar(1),n.map}function gb(i,e){let t=i.geometry,n=i.name==="Object_12"&&t.index.count===7767*3?[4453,4525,5797,5899,5905,5923,7454,7470,7649,7665]:i.name==="Object_13"&&t.index.count===1266*3?[1027,1041,1221,1233,1236,1266]:null;if(!n)return;let s=new Float32Array(t.attributes.position.count);for(let a=0;a<n.length;a+=2)for(let o=n[a]*3;o<n[a+1]*3;o++)s[t.index.getX(o)]=1;t.setAttribute("stripe",new $e(s,1));let r=i.material=i.material.clone();r.onBeforeCompile=a=>{a.uniforms.redStripe=e,a.vertexShader=`attribute float stripe; varying float vStripe;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStripe=stripe;`),a.fragmentShader=`uniform float redStripe; varying float vStripe;
`+a.fragmentShader.replace("#include <metalnessmap_fragment>",`
   #include <metalnessmap_fragment>
   float band=redStripe*step(.99,vStripe);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.004,.008),band);
   metalnessFactor=mix(metalnessFactor,.1,band);
   totalEmissiveRadiance+=band*vec3(.16,.002,0.);
  `)}}function N0(i,e){let t,[n,s,r,a]=pr[e.id],o=new Set,c=n==="Revuelto"||n==="Chiron"?S0(n):null,l=new Map,u={value:0},h;i.updateMatrixWorld(!0),n==="XJ220"&&R0(i),i.traverse(p=>{if(!p.isMesh)return;let x=p.userData.garageSlot;if((r.includes(x)||n==="XJ220"&&(x===11||p.name==="Object_34"))&&(p.visible=!1),n==="XJ220"&&p.name==="Object_58"){let[[m,_,b,y]]=L0.XJ220,w=new P(m,_,b).multiplyScalar(.001),v=new P(0,-y,1).normalize(),C=new Fe().makeRotationAxis(v,Vt.degToRad(20));C.setPosition(w.clone().sub(w.clone().applyMatrix4(C)));let L=p.matrixWorld;p.geometry.applyMatrix4(L.clone().invert().multiply(C).multiply(L))}if(e.id.startsWith("tw-")){x===e.paintIndex&&o.add(p.material);return}if(sb(p,x,n),n==="500"&&lb(p),ub(p,e.id),fb(p,n,x),n==="F40"&&db(p,x),n==="F40"&&x===3&&gb(p,u),t=mb(p,n,t),n==="F40"&&x===1&&(p.material.color.set("#454548"),p.material.metalness=.48,p.material.roughness=.54),n==="F40"&&x===6&&(p.material.color.set("#ce1024"),p.material.metalness=0,p.material.roughness=.78),n==="959"&&x===3){let{position:m,normal:_}=p.geometry.attributes,b=p.matrixWorld.clone().invert(),y=new P,w=new P(-.001,.274,-1).applyNormalMatrix(new qe().getNormalMatrix(b));for(let v=0;v<m.count;v++){if(y.fromBufferAttribute(m,v).applyMatrix4(p.matrixWorld),Math.abs(y.x-.0358)>.0106||Math.abs(y.y-.088)>.00295)continue;let C=.007665+.274*y.y-.001*y.x;Math.abs(y.z-C)>32e-5||(y.z=C,y.applyMatrix4(b),m.setXYZ(v,y.x,y.y,y.z),_.setXYZ(v,w.x,w.y,w.z))}}if(cb(p.material,e.id,x),n==="F56"&&p.name==="body_25"&&p.material.name==="PANARAMA"){let m=p.material;m.color.set(2698804),m.metalness=.1,m.roughness=.135,m.transparent=!0,m.opacity=.56,m.depthWrite=!1,m.alphaTest=0,m.side=Jt,m.needsUpdate=!0,p.renderOrder=2}if(n==="F56"&&x===19&&(p.material.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     if (distance(vMapUv,vec2(.538,.707))<.022) diffuseColor.rgb=vec3(.011);
    `)}),n==="XJ220"&&(x===9||x===15)&&(p.material.aoMapIntensity=.48),n==="500"&&((x===9||x===13)&&p.material.color.set("#999287"),x===10&&p.material.color.set("#a7a194"),x===3&&p.name.includes("Window")&&(p.material.color.set("#364853"),p.material.opacity=.2)),n==="Zonda"&&x===10&&p.material.color.set("#895335"),n==="GC8"&&x===8&&p.material.color.set("#b0b4bd"),n==="Chiron"&&x===6&&c.register(p),n==="Chiron"&&x===1&&l.set(p.material,p.material.color.clone()),![e.paintIndex].flat().includes(x))return;let g=p.material;n==="XJ220"&&(g.aoMapIntensity=0,g.roughnessMap=null,g.metalnessMap=null),g.map&&(g.userData.sourceMap=g.map,g.map=null),n==="Zonda"&&(g.userData.sourceMap=hb(p)),n==="GC8"&&(h=p),c?.register(p),o.add(g)}),n==="F40"&&Wd(i);let d=0,f=(p,x=!0)=>{a[p]||(p=0),d=p,x&&F0.set(e.id,p);let g=a[p][2];u.value=g==="pinstripe"?1:0;for(let[m,_]of l)m.color.copy(_),g==="golden"&&m.color.multiply(new Le("#ffe18b"));if(c?.apply(g),!(g==="golden"||g==="sardinia"))for(let m of o){if(m.color.set(a[p][1]),m.metalness=e.id.startsWith("tw-")?.32:.48,m.roughness=e.id.startsWith("tw-")?.265:.235,g==="metallic"&&(m.metalness=.63,m.roughness=.23),(g==="flake"||g==="pinstripe")&&(m.metalness=.64,m.roughness=.24),g==="gloss"&&(m.metalness=.16,m.roughness=.215),(g==="solid"||g==="pastel")&&(m.metalness=.18,m.roughness=.24),n==="GC8"){let _=a[p][2]==="rally";I0(h,_),_&&m.color.setScalar(1)}if(n==="Zonda"){let _=p===2||g==="carbon";_&&(p===2&&m.color.set("#44484e"),m.metalness=.25,m.roughness=p===2?.28:.19),!!m.map!==_&&(m.map=_?m.userData.sourceMap:null,m.needsUpdate=!0)}}};return f(ib(e)),{setPaint:f,name:n,paints:a,get choice(){return d},plate:ab(i,n,i.userData.rearMount||s)}}var U0=[138.3,-132.8,12.6,2.43,.83,1.85],xb={Patrol:U0,Hwy:U0,F56:[166.65,-199.15,17.4,.11,1,1.8],500:[198,-164.15,13.2,1,.48,2.75],GC8:[108.9,-223.9,18.7,.07,.25,2.6]},bb={Chiron:["Tail-light_Brake-lights_0",88,-242.2],A80:["Object_48",101,-229.1],Taxi:["frame_highstop",149,-204],Uber:["frame_highstop",149,-204]};function _b([i,e,t,n,s,r]){let a=new Dt(2*t,r,32,2),o=a.attributes.position;for(let c=0;c<o.count;c++){let l=o.getX(c)/t,u=o.getY(c)*(1-.46*Math.pow(l,10));o.setXYZ(c,-l*t,i+u,e+u*n+s*l*l)}return a.computeVertexNormals(),a}function O0(i,e,t){let n=xb[e],s=bb[e];if(!n&&!s)return;let r=new _t({color:5311248,toneMapped:!1,side:ut}),a,o;if(s){let u=i.getObjectByName(s[0])||i.getObjectByName("boot_highstop");if(!u)return;let h=new Re(u.geometry,r);h.position.copy(u.position),h.quaternion.copy(u.quaternion),h.scale.copy(u.scale),r.polygonOffset=!0,r.polygonOffsetFactor=-2,r.polygonOffsetUnits=-3,h.name="HighStop",u.parent.add(h),h.visible=!1,[,a,o]=s;let d=qn(16720914,56,13,0,a,o);return t.add(d),d.visible=!1,f=>{h.visible=d.visible=f,r.color.setRGB(2.3,.108,.047),d.material.opacity=.65}}[a,o]=n;let c=new Re(_b(n),r);c.name="HighStop",t.add(c);let l=qn(16717328,58,15,0,a,o-2);return l.material.opacity=.65,t.add(l),u=>{l.visible=u,u?r.color.setRGB(2.4,.106,.042):r.color.set(5247255)}}function B0(){try{let i=localStorage.getItem("campus-lighting");if(i==="day"||i==="night"||i==="custom")return i}catch{}return"auto"}function yb(i,e=new Date){if(i==="auto")return e.getHours()*60+e.getMinutes();if(i==="custom")try{let t=Number(localStorage.getItem("campus-minute")??"");if(Number.isInteger(t)&&t>=0&&t<=1440)return t}catch{}return(i==="night"?21:12)*60}function k0(i,e=yb(i)/60){return i==="auto"||i==="custom"?e<6||e>=18:i==="night"}var Ea={Taxi:[[[6,68,89,216,85,91,199]],[[5,34,113,-235,68,111,-227,85,110,-213]]],Patrol:[[[5.3,59,65,222],[4.6,72,67,214]],[[4.4,49,87,-230],[6,69,89,-222]]],Hwy:[[[5.3,59,65,222],[4.6,72,67,214]],[[4.4,49,87,-230],[6,69,89,-222]]],Uber:[[[6,68,89,216,85,91,199]],[[5,34,113,-235,68,111,-227,85,110,-213]]],Post:[[[4,40,59,242,52,59,242]],[[3,40,40,-245,55,40,-245]]],Bin:[[[4,40,59,242,52,59,242]],[[3,40,40,-245,55,40,-245]]],500:[[[6.7,76.5,106.5,214.98],[2.6,84.5,81.5,218.75]],[[3.4,77,129,-215.8,84,129,-211.63,87,126,-211.14],[2.3,84,108,-224.12,90,108,-220.34]]],959:[[[8.7,70,71,217.53]],[[2.6,40,70,-242.23,56,70,-241.1,67,70,-240.06],[1.4,0,70,-243.59,22,70,-243.2,40,70,-242.23]]],Revuelto:[[[2.8,89,58,189.58],[1.05,55,42,224.4,76,45,220.01,96,47,209.04,99,66,178.48],[1.05,96,47,209.04,102,30,196.37]],[[1.15,42,83,-230.6,81,82,-224.99,95,89,-203.52],[1.1,81,82,-224.99,93,78,-214.09]]],Chiron:[[[1.85,63,68,209.99],[1.85,72.5,68.5,205.47],[1.85,83,69,200.02],[1.85,93.5,69.5,193.93],[.8,59,63,211.59,78,64,203.97,96,65,192.63]],[[1.27,0,75,-244.81,35,75,-243.09,65,75,-236.65,88,75,-225.8]]],F40:[[[4.2,65,53,217.33],[1,60,61,204.47,78,60,199.98]],[[7.1,60.5,72.5,-241.24]]],XJ220:[[[2.2,65,37,236.2,73,38,232.91,78,39,231.47]],[[4.4,61,58,-236],[4.6,71,58,-234]]],Zonda:[[[4.8,64,62.5,200.62],[4.3,82.5,64.5,196.77]],[[6.1,70,73,-236.19],[5.8,73.5,59,-240.05]]],A80:[[[3.5,46,57,232.68],[3.1,60,60,225.23]],[[4.7,40.5,85,-230.58],[4.8,52.5,85,-228.05]]],GC8:[[[4.3,66,69.5,226.85],[2.9,55,69.5,230.39]],[[5.6,54,86,-230],[5.1,75,86,-225]]],F56:[[[6.4,80,97,207.9],[1.1,69,97,208.42,70.5,103,201.13,74,108,192.13,80,109,189.32,85,108,183.31,90,103,190.24,91,97,196.97,90,91,203.14,85,86,210.39,80,85,214.1,74,86,215.98,70.5,91,213.57,69,97,208.42]],[[1.05,75,116,-219.43,75,109,-222.78,88,109,-215.32],[1.1,75,94,-226.35,75,103,-224.45,89,103,-216.94],[1,76,109,-222.54,84,116,-214.91],[1,76,103,-224.19,87,96,-220.47]]]};function vb(i,e){if(i==="F40")return e.set(.0815,.076,.198);if(i==="XJ220")return e.set(.081,.059,.198);let[,...t]=Ea[i][0][0];e.set(0,0,0);for(let n=0;n<t.length;n+=3)e.x+=t[n],e.y+=t[n+1],e.z+=t[n+2];return e.multiplyScalar(.003/t.length)}var Hc=new URLSearchParams(location.search),mr=Hc.get("lighting")!=="dusk"&&k0(Hc.get("lighting")==="night"?"night":Hc.get("lighting")==="day"?"day":B0()),Mb=Hc.get("lighting")==="dusk"?"dusk":mr?"night":"day",z0=Mb!=="day";var Sb={Taxi:[62,103,232],Patrol:[49,81,229],Hwy:[49,81,229],Uber:[62,103,232],Post:[32,40,245],Bin:[32,40,245],Revuelto:[49,80,234],Chiron:[69,77,233],F40:[78,72,240],XJ220:[60,65,236],959:[48,66,245],Zonda:[74,59,240],A80:[30,85,232],GC8:[62,82,231],F56:[81,97,226],500:[83,113,226]},H0=["frame_glass frame_chrome","frame_red","frame_glass"],V0=["frame_crystal","+TruckTail","FleetWhite"],Tb={Patrol:H0,Hwy:H0,Post:V0,Bin:V0,Taxi:["frame_clear","frame_red","frame_clear"],Uber:["frame_clear","frame_red","frame_clear"],Revuelto:["+Daylight_Light_0 Headlight_Headlight_light_0 Headlight_Headlight_ligh_second_0","+Tail_light_Tail_light_0","Tail_light_Taillight_glass_0"],Chiron:["+Headlight_Headlights-Lights_0 Headlight_Headlights-light_0","+Tail-light_Tail-light-LIGHT_0","+Tail-light_Reverse-light001_0"],XJ220:["Object_6","Object_6","Object_6"],F40:["Object_4","+Object_7","+Object_8"],A80:["Object_90 Object_123","+Object_99 Object_132","Object_96 Object_129"],F56:["body_2","body_6 body_27","body_5 body_6"],GC8:["Object_72 Object_58","Object_66 Object_79","Object_58"],Zonda:["chrome_chrome_0","+glass_red_glass_red_0","yellow_glass_yellow_glass_0"],959:["Object_69","Object_68","Object_68"],500:["Glass_Headlights","Glass_RearLights","Glass_RearLights"]};function kc(i,e,t,n){let s=n.startsWith("+"),r=n.replace("+","").split(" "),a=[],o=[],c=[],l=new P,u=new At;for(let[v,...C]of e)for(let L=0;L<C.length;L+=3){let T=l.fromArray(C,L).clone();if(u.expandByPoint(T),!L&&C.length>3)continue;let M=L?new P().fromArray(C,L-3):T;a.push(new at(M.x,M.y,M.z,v)),o.push(T)}u.expandByScalar(Math.max(...e.map(v=>v[0]))+(s?29:9));let{min:h,max:d}=u,f=new Fe,p=new At,x=new Fe().makeScale(1e3*i.scale.x,1e3*i.scale.x,1e3*i.scale.x);x.multiply(i.matrixWorld.clone().invert());let g=new P,m=new P,_=new P;i.traverseVisible(v=>{if(!v.isMesh||!r.some(I=>v.name===I||v.name.startsWith(I+"_")||I==="Glass_Headlights"&&v.name.startsWith(I)||v.material.name===I))return;let C=v.geometry,L=C.attributes.position,T=C.index;if(C.boundingBox||C.computeBoundingBox(),f.multiplyMatrices(x,v.matrixWorld),p.copy(C.boundingBox).applyMatrix4(f),p.max.z<h.z||p.min.z>d.z||p.max.y<h.y||p.min.y>d.y)return;let M=(I,N)=>I.fromBufferAttribute(L,T?T.getX(N):N).applyMatrix4(f);for(let I=0;I<(T||L).count;I+=3)M(g,I),M(m,I+1),M(_,I+2),!(Math.max(g.z,m.z,_.z)<h.z||Math.min(g.z,m.z,_.z)>d.z||Math.max(g.y,m.y,_.y)<h.y||Math.min(g.y,m.y,_.y)>d.y||Math.max(Math.abs(g.x),Math.abs(m.x),Math.abs(_.x))<h.x||Math.min(g.x,m.x,_.x)>d.x||Math.max(g.x,m.x,_.x)<-d.x)&&c.push(g.x,g.y,g.z,m.x,m.y,m.z,_.x,_.y,_.z)});let b=new et;b.setAttribute("position",new je(c,3));let y=new _t({color:t,transparent:!0,depthWrite:!1,side:ut,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1});y.customProgramCacheKey=()=>"lens-v3-"+a.length+"-"+s,y.onBeforeCompile=v=>{v.uniforms.lensA={value:a},v.uniforms.lensB={value:o},v.vertexShader=`varying vec3 lensPoint;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lensPoint=position;`),v.fragmentShader=`varying vec3 lensPoint;
   uniform vec4 lensA[${a.length}];
   uniform vec3 lensB[${a.length}];
   `+v.fragmentShader.replace("#include <color_fragment>",`
   vec3 p=vec3(abs(lensPoint.x),lensPoint.yz);
   float glow=0.;
   for(int i=0;i<${a.length};i++){
    vec3 d=lensB[i]-lensA[i].xyz;
    vec3 v=p-lensA[i].xyz;
    vec3 delta=v-d*clamp(dot(v,d)/max(.0001,dot(d,d)),0.,1.);
    float r=lensA[i].w;
    float dist=length(delta.xy)/r;
    float mask=1.-smoothstep(4.,r+11.,abs(delta.z));
    float hotspot=exp(-1.65*dist*dist);
    float falloff=1.-smoothstep(.24,1.67,dist);
    glow=max(glow,mask*(.36*falloff+.64*hotspot));
   }
   glow=max(glow,${s?".58":".0"});
   // Molded flutes and a brighter core; fade small details at a distance.
   vec2 cell=p.xy*vec2(6.2,8.4);
   float detail=1.-smoothstep(1.2,4.,length(fwidth(cell)));
   if(glow<.012)discard;
   float facets=.9+.10*detail*cos(cell.x)*cos(cell.y);
   diffuseColor.rgb*=facets*(.80+glow*.88);
   diffuseColor.a*=min(1.,sqrt(glow)*1.35);
   `)};let w=new Re(b,y);return w.renderOrder=6,w}var zc=new WeakMap;function G0(i,e){if(zc.has(i))return zc.get(i);if(i.userData.sedanLights){let I=i.userData.sedanLights;return zc.set(i,I),I(z0),I}i.updateWorldMatrix(!0,!0);let t=new mt;t.scale.setScalar(.001/i.scale.x);let[n,s,r]=Tb[e],a=P0(i,e),o=O0(i,e,t),c=i.userData.crossPanels?.carrier,l=c?kc(i,Ea[e][1],16716832,"boot_red"):null;l&&(t.add(l),c.attach(l));let u=[],h=[],[d,f,p]=vb(e,new P).multiplyScalar(1e3).toArray(),x=Ea[e][1][0],[g,m,_]={Taxi:[72,111,-232],Uber:[72,111,-232],Chiron:[65,75,-240],Revuelto:[70,83,-230],959:[55,70,-245],F56:[82,106,-226],Patrol:[66,88,-229],Hwy:[66,88,-229]}[e]||x.slice(1,4);for(let I of[-1,1]){let N=qn(16774363,a?47:68,a?31:42,d*I,f,p+(a?3:6)),H=qn(16717579,59,28,g*I,m,_-3);t.add(N,H),u.push(N),h.push(H)}let b=a?null:kc(i,Ea[e][0],16775659,n),y=kc(i,Ea[e][1],16717344,s),[w,v,C]=Sb[e],L=kc(i,[[3.3,w,v,-C]],15989503,r);y.name="RearLens",L.name="ReverseLens",L.renderOrder=7,b&&(b.name="FrontLens",t.add(b)),t.add(y,L),i.add(t);let T,M=(I,N=!1,H=!1)=>{let W=Number(I)+2*Number(N)+4*Number(H)+8*Number(mr);if(T!==W){(T===void 0||(T&1)!==(W&1))&&(a?.toggle(I),i.dispatchEvent({type:"headlights",on:I})),T=W,b&&(b.visible=I,b.material.opacity=1);for(let q of u)q.visible=I,q.material.opacity=a?mr?.93:.65:mr?.76:.41;for(let q of h)q.visible=I||N,q.material.opacity=N?.77:mr?.53:.23;o?.(N),y.visible=I||N,N?y.material.color.setRGB(2.7,.137,.059):y.material.color.set(16715798),y.material.opacity=N?1:mr?.93:.77,l&&(l.visible=y.visible,l.material.color.copy(y.material.color),l.material.opacity=y.material.opacity),L.visible=H}};return M.tick=a?.tick,zc.set(i,M),M(z0),M}var W0=[{id:"lamborghini-revuelto",name:"Lamborghini Revuelto",file:"models/lamborghini-revuelto.glb",bytes:5679708,paintIndex:26,wheelNodeHints:["Wheel_FR","Wheel_BR","Wheel_FL","Wheel_BL"],license:"CC BY 4.0",performance:{class:"SS",ps:1015,psPerTonne:572.8,kg:1772,layout:"AWD"}},{id:"bugatti-chiron",name:"Bugatti Chiron",file:"models/bugatti-chiron.glb",bytes:6009120,paintIndex:4,wheelNodeHints:["Wheel-FL","Wheel-BL","Wheel-FR","Wheel-BR"],license:"CC BY 4.0",performance:{class:"SS",ps:1500,psPerTonne:751.9,kg:1995,layout:"AWD"}},{id:"ferrari-f40",name:"Ferrari F40",file:"models/ferrari-f40.glb",bytes:8058920,paintIndex:0,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"S",ps:478,psPerTonne:387,kg:1235,layout:"MR"}},{id:"jaguar-xj220",name:"Jaguar XJ220",file:"models/xj220-straight.glb",bytes:6187172,paintIndex:7,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"S",ps:550,psPerTonne:374.1,kg:1470,layout:"MR"}},{id:"porsche-959",name:"Porsche 959",file:"models/porsche-959-race.glb",bytes:11230372,paintIndex:18,wheelNodeHints:["WHEEL_RR_7","WHEEL_LF_10"],license:"CC BY-SA 4.0",performance:{class:"A",ps:450,psPerTonne:310.3,kg:1450,layout:"AWD"}},{id:"pagani-zonda-c12",name:"Pagani Zonda C12",file:"models/zonda-race.glb",bytes:1853232,paintIndex:3,wheelNodeHints:["wheelFL","wheelFR","wheelRL","wheelRR"],license:"CC BY 4.0",performance:{class:"A",ps:394,psPerTonne:315.2,kg:1250,layout:"MR"}},{id:"toyota-supra-mk4",name:"Toyota Supra A80",file:"models/toyota-supra-mk4.glb",bytes:2101836,paintIndex:5,wheelNodeHints:["Right_Rear_Wheel_0x221929A_5","Left_Rear_Wheel_0xE7F1FD46_6","Right_Front_Wheel_0xE0104242_9","Left_Front_Wheel_0xE0104242.001_28"],license:"CC BY 4.0",performance:{class:"B",ps:331,psPerTonne:208.8,kg:1585,layout:"FR"}},{id:"subaru-impreza-gc8",name:"Subaru Impreza WRX STi",file:"models/gc8-race.glb",bytes:10496188,paintIndex:1,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"B",ps:280,psPerTonne:222.2,kg:1260,layout:"AWD"}},{id:"mini-cooper-s-f56",name:"MINI Cooper S",file:"models/mini-cooper-s-f56-white.glb",bytes:7136884,paintIndex:9,wheelNodeHints:["wheelRL","wheelRR","wheelFL","wheelFR"],license:"CC BY 4.0",performance:{class:"C",ps:192,psPerTonne:160.7,kg:1195,layout:"FF"}},{id:"fiat-500-2016",name:"Fiat 500",file:"models/500-race.glb",bytes:5280732,paintIndex:6,wheelNodeHints:[],license:"CC BY-NC-SA 4.0",performance:{class:"C",ps:105,psPerTonne:111.7,kg:940,layout:"FF"}},{id:"tw-patrol",name:"\u5E02\u5340\u5DE1\u908F\u8ECA",file:"models/tw-m3.glb",bytes:2368860,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T1",ps:226,psPerTonne:143,kg:1580,layout:"FF"}},{id:"tw-hwy",name:"\u570B\u9053\u8B66\u8ECA",file:"models/tw-m3.glb",bytes:2368860,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T1",ps:306,psPerTonne:180,kg:1700,layout:"AWD"}},{id:"tw-taxi",name:"\u8A08\u7A0B\u8ECA",file:"models/cross-race.glb",bytes:777972,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY-NC-SA 4.0",performance:{class:"T2",ps:150,psPerTonne:109,kg:1370,layout:"FF"}},{id:"tw-uber",name:"Uber",file:"models/cross-race.glb",bytes:777972,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY-NC-SA 4.0",performance:{class:"T2",ps:150,psPerTonne:109,kg:1370,layout:"FF"}},{id:"tw-post",name:"\u90F5\u653F\u8CA8\u8ECA",file:"models/tw-isuzu.glb",bytes:648576,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T3",ps:206,psPerTonne:71,kg:2900,layout:"FR"}},{id:"tw-bin",name:"\u5783\u573E\u6E05\u904B\u8ECA",file:"models/tw-isuzu.glb",bytes:648576,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T3",ps:330,psPerTonne:67,kg:4900,layout:"FR"}},{id:"mazda-rx7-fd",name:"Mazda RX-7",file:"models/mazda-rx7-fd.glb",bytes:5242400,paintIndex:0,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"B",ps:255,psPerTonne:202.4,kg:1260,layout:"FR"}},{id:"nissan-skyline-gt-r-r34",name:"Nissan Skyline GT-R",file:"models/nissan-skyline-gt-r-r34.glb",bytes:5048896,paintIndex:1,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"B",ps:280,psPerTonne:179.5,kg:1560,layout:"AWD"}},{id:"audi-tt-roadster",name:"Audi TT Roadster",file:"models/audi-tt-roadster.glb",bytes:1123224,paintIndex:14,wheelNodeHints:["tt_cc15_driving_wheel","tt_cc15_FR_wheel","tt_cc15_BR_wheel","tt_cc15_BL_wheel","tt_cc15_FL_wheel"],license:"CC BY 4.0",performance:{class:"B",ps:230,psPerTonne:170.4,kg:1350,layout:"FF"}},{id:"mazda-mx5-na",name:"Mazda MX-5",file:"models/mazda-mx5-na.glb",bytes:1925024,paintIndex:0,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"C",ps:115,psPerTonne:120.4,kg:955,layout:"FR"}}];var Dn=document.querySelector("canvas"),Vc=new Cc({canvas:Dn,alpha:!0,antialias:!0}),Yc=new Wi,us=new Ct(19,1,.01,12),Y0=new rr(Vc),yh=new Ic;yh.traverse(i=>{i.material?.emissiveIntensity>1&&(i.material.emissiveIntensity*=.48)});var j0=Y0.fromScene(yh,.04);Yc.environment=j0.texture;yh.dispose();Y0.dispose();var Z0=new es(16775403,1.65);Z0.position.set(-.5,1,.7);Yc.add(Z0,new ua(16775935,14937855,1.6));var Pi,Ca,Gc,X0,hs=-1.05,fs=.24,Wc=.07,xr=new Map,gr=new P;function Ab(i){xr.clear();let e=0;i.updateMatrixWorld(!0),i.traverseVisible(t=>{if(!t.isMesh)return;let n=t.geometry.attributes.position;for(let s=0;s<n.count;s++){gr.fromBufferAttribute(n,s).applyMatrix4(t.matrixWorld);let r=Math.round(gr.y*500)/500,a=gr.x*gr.x+gr.z*gr.z;a>(xr.get(r)||0)&&xr.set(r,a),e=Math.max(e,r)}});for(let[t,n]of xr)xr.set(t,Math.sqrt(n));Wc=e*.43}function Eb(){let i=Math.tan(Vt.degToRad(us.fov/2)),e=Math.sin(fs),t=Math.cos(fs),n=Math.hypot(t,1/(i*us.aspect*.92)),s=1/(i*.91),r=0;for(let[a,o]of xr){let c=a-Wc;r=Math.max(r,c*e+o*n,c*e+o*t+(o*e-c*t)*s,c*(e+t*s)+o*Math.abs(e*s-t))}return r}var xh=!0,jc=!1,jn=null,vh=!1,Xc=0,bh=0,K0=matchMedia("(prefers-reduced-motion: reduce)");function ds(){if(!Pi||!vh||document.hidden)return;let i=Eb(),e=i*Math.cos(fs);us.position.set(e*Math.sin(hs),Wc+i*Math.sin(fs),e*Math.cos(hs)),us.lookAt(0,Wc,0),Vc.render(Yc,us)}function J0(i){Xc=requestAnimationFrame(J0);let e=i-bh;e<32||(bh=i,hs+=Math.min(e,80)*2*Math.PI/32e3,ds())}function pi(){cancelAnimationFrame(Xc),!(!Pi||!vh||document.hidden||K0.matches||jc||jn)&&(bh=performance.now(),Xc=requestAnimationFrame(J0))}function Q0(){!innerWidth||!innerHeight||(us.aspect=innerWidth/innerHeight,us.updateProjectionMatrix(),Vc.setPixelRatio(Math.min(matchMedia("(pointer: coarse)").matches?1.6:2,devicePixelRatio)),Vc.setSize(innerWidth,innerHeight,!1),ds())}new IntersectionObserver(([i])=>{vh=i.isIntersecting,ds(),pi()}).observe(Dn);window.addEventListener("resize",Q0);document.addEventListener("visibilitychange",()=>{ds(),pi()});K0.addEventListener("change",pi);Dn.onpointerenter=i=>{jc=i.pointerType==="mouse",pi()};Dn.onpointerleave=()=>{jc=!1,pi()};Dn.onpointerdown=i=>{!i.isPrimary||i.button!==0||(Dn.setPointerCapture(i.pointerId),jn={id:i.pointerId,x:i.clientX,y:i.clientY,angle:hs,pitch:fs},pi())};Dn.onpointermove=i=>{!jn||jn.id!==i.pointerId||(hs=jn.angle-(i.clientX-jn.x)*2*Math.PI/innerWidth,fs=Vt.clamp(jn.pitch+(i.clientY-jn.y)/innerHeight,.08,.43),ds())};Dn.onlostpointercapture=i=>{jn?.id===i.pointerId&&(jn=null,jc=i.pointerType==="mouse"&&Dn.matches(":hover"),pi())};Dn.onkeydown=i=>{["ArrowLeft","ArrowRight"].includes(i.key)&&(i.preventDefault(),hs+=i.key==="ArrowLeft"?.2:-.2,ds())};function _h(i){i.removeFromParent();let e=new Set;i.traverse(t=>{if(t.isMesh){e.add(t.geometry),e.add(t.material);for(let n of[...Object.values(t.material),t.material.userData.sourceMap])n?.isTexture&&n!==j0.texture&&e.add(n)}});for(let t of e)t.dispose(),t.isTexture&&t.source.data?.close?.()}var qc=document.referrer?new URL(document.referrer).origin:location.origin,Ra=0;async function q0(i,e){let t;try{if(t=await M0(i,new URL("./",location.href),.49),e!==Ra)return _h(t);N0(t,i),Ab(t),Ca=G0(t,Gc),Ca(xh),Pi=t,Yc.add(Pi),hs=-1.05,fs=.24,Q0(),pi(),parent.postMessage({type:"turntable:ready",code:Gc},qc)}catch{t&&_h(t),e===Ra&&(Pi=Ca=null,parent.postMessage({type:"turntable:lost"},qc))}}window.addEventListener("message",i=>{if(i.source!==parent||i.origin!==qc||i.data?.type!=="turntable:select")return;let e=W0.find(t=>pr[t.id]?.[0]===i.data.code);if(e){if(xh=!!i.data.lights,Gc===i.data.code){Ca?.(xh),ds();return}Gc=i.data.code,clearTimeout(X0),Pi&&_h(Pi),Pi=Ca=null,pi(),Ra?X0=setTimeout(q0,90,e,++Ra):q0(e,++Ra)}});Dn.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(Xc),parent.postMessage({type:"turntable:lost"},qc)});})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
