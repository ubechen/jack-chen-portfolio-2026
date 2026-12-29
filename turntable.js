(()=>{var No="181";var vf=0,Kl=1,yf=2;var Ql=1,Mf=2,Xn=3,Bt=0,Gt=1,st=2,qn=0,ri=1,ga=2,Jl=3,$l=4,Sf=5,Si=100,Tf=101,wf=102,Af=103,Ef=104,Cf=200,Rf=201,Pf=202,If=203,po=204,mo=205,Lf=206,Df=207,Ff=208,Nf=209,Uf=210,Of=211,Bf=212,kf=213,zf=214,Uo=0,Oo=1,Bo=2,Hi=3,ko=4,zo=5,Ho=6,Vo=7,Go=0,Hf=1,Vf=2,di=0,Gf=1,Wf=2,Xf=3,qf=4,jf=5,Yf=6,Zf=7,Nl="attached",Kf="detached",eu=300,is=301,ss=302,Wo=303,Xo=304,xa=306,_n=1e3,xn=1001,zs=1002,Ht=1003,qo=1004;var rs=1005;var Pt=1006,ir=1007;var cn=1008;var Dn=1009,tu=1010,nu=1011,sr=1012,jo=1013,Pi=1014,Mn=1015,as=1016,Yo=1017,Zo=1018,rr=1020,iu=35902,su=35899,ru=1021,au=1022,pn=1023,Hs=1026,ar=1027,Ko=1028,Qo=1029,Jo=1030,$o=1031;var ec=1033,ba=33776,_a=33777,va=33778,ya=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,cc=37808,lc=37809,uc=37810,hc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,xc=37817,bc=37818,_c=37819,vc=37820,yc=37821,Mc=36492,Sc=36494,Tc=36495,wc=36283,Ac=36284,Ec=36285,Cc=36286;var Vi=2300,Gi=2301,fo=2302,Ul=2400,Ol=2401,Bl=2402,Qf=2500;var ou=0,Ma=1,or=2,Jf=3200,$f=3201;var Rc=0,ed=1,pi="",lt="srgb",Vt="srgb-linear",Br="linear",dt="srgb";var zi=7680;var kl=519,td=512,nd=513,id=514,cu=515,sd=516,rd=517,ad=518,od=519,go=35044;var lu="300 es",In=2e3,kr=2001;function uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=Vs("canvas");return i.style.display="block",i}var Ih={},Gs=null;function zr(...i){let e="THREE."+i.shift();Gs?Gs("log",e,...i):console.log(e,...i)}function Oe(...i){let e="THREE."+i.shift();Gs?Gs("warn",e,...i):console.warn(e,...i)}function tt(...i){let e="THREE."+i.shift();Gs?Gs("error",e,...i):console.error(e,...i)}function Ws(...i){let e=i.join(" ");e in Ih||(Ih[e]=!0,Oe(...i))}function ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Fr=Math.PI/180,Wi=180/Math.PI;function bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function hu(i,e){return(i%e+e)%e}function Ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Cp(i,e,t){return i!==e?(t-i)/(e-i):0}function Nr(i,e,t){return(1-t)*i+t*e}function Rp(i,e,t,n){return Nr(i,e,1-Math.exp(-t*n))}function Pp(i,e=1){return e-Math.abs(hu(i,e*2)-e)}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fp(i,e){return i+Math.random()*(e-i)}function Np(i){return i*(.5-Math.random())}function Up(i){i!==void 0&&(Lh=i);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Op(i){return i*Fr}function Bp(i){return i*Wi}function kp(i){return(i&i-1)===0&&i!==0}function zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*u,o*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt={DEG2RAD:Fr,RAD2DEG:Wi,generateUUID:bn,clamp:nt,euclideanModulo:hu,mapLinear:Ep,inverseLerp:Cp,lerp:Nr,damp:Rp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Dp,randFloat:Fp,randFloatSpread:Np,seededRandom:Up,degToRad:Op,radToDeg:Bp,isPowerOfTwo:kp,ceilPowerOfTwo:zp,floorPowerOfTwo:Hp,setQuaternionFromProperEuler:Vp,normalize:ft,denormalize:Pn},te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=c*f+l*d+u*m+h*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,c=c*p+f*o,l=l*p+d*o,u=u*p+m*o,h=h*p+x*o}else{c=c*p+f*o,l=l*p+d*o,u=u*p+m*o,h=h*p+x*o;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-o*d,e[t+2]=l*m+u*d+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new P,Dh=new en,Ze=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],v=s[7],S=s[2],y=s[5],C=s[8];return r[0]=a*x+o*b+c*S,r[3]=a*g+o*_+c*y,r[6]=a*p+o*v+c*C,r[1]=l*x+u*b+h*S,r[4]=l*g+u*_+h*y,r[7]=l*p+u*v+h*C,r[2]=f*x+d*b+m*S,r[5]=f*g+d*_+m*y,r[8]=f*p+d*v+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Ze,Fh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let i={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vt]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),i}var ct=Gp();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Vs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wp=0,Xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Xp=0,ol=new P,Dt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xn,s=xn,r=Pt,a=cn,o=pn,c=Dn,l=i.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=bn(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=eu;Dt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,S=(p+1)/2,y=(u+f)/4,C=(h+x)/4,D=(m+g)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=C/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=D/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=D/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Oa.subVectors(this.max,Mr),Ms.subVectors(e.a,Mr),Ss.subVectors(e.b,Mr),Ts.subVectors(e.c,Mr),xi.subVectors(Ss,Ms),bi.subVectors(Ts,Ss),Ui.subVectors(Ms,Ts);let t=[0,-xi.z,xi.y,0,-bi.z,bi.y,0,-Ui.z,Ui.y,xi.z,0,-xi.x,bi.z,0,-bi.x,Ui.z,0,-Ui.x,-xi.y,xi.x,0,-bi.y,bi.x,0,-Ui.y,Ui.x,0];return!cl(t,Ms,Ss,Ts,Oa)||(t=[1,0,0,0,1,0,0,0,1],!cl(t,Ms,Ss,Ts,Oa))?!1:(Ba.crossVectors(xi,bi),t=[Ba.x,Ba.y,Ba.z],cl(t,Ms,Ss,Ts,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,Ua=new Ct,Ms=new P,Ss=new P,Ts=new P,xi=new P,bi=new P,Ui=new P,Mr=new P,Oa=new P,Ba=new P,Oi=new P;function cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var qp=new Ct,Sr=new P,ll=new P,rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(ll)),this.expandByPoint(Sr.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jn=new P,ul=new P,ka=new P,_i=new P,hl=new P,za=new P,fl=new P,Xi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ul.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=_i.dot(this.direction),c=-_i.dot(ka),l=_i.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*c-o,f=a*o-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ul).addScaledVector(ka,f),d}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){hl.subVectors(t,e),za.subVectors(n,e),fl.crossVectors(hl,za);let a=this.direction.dot(fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,e);let c=o*this.direction.dot(za.crossVectors(_i,za));if(c<0)return null;let l=o*this.direction.dot(hl.cross(_i));if(l<0||c+l>a)return null;let u=-o*_i.dot(fl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,d,m,x,g)}set(e,t,n,s,r,a,o,c,l,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,m=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,m=o*u,x=o*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jp,e,Yp)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),vi.crossVectors(n,hn),vi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),vi.crossVectors(n,hn)),vi.normalize(),Ha.crossVectors(hn,vi),s[0]=vi.x,s[4]=Ha.x,s[8]=hn.x,s[1]=vi.y,s[5]=Ha.y,s[9]=hn.y,s[2]=vi.z,s[6]=Ha.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],_=n[7],v=n[11],S=n[15],y=s[0],C=s[4],D=s[8],T=s[12],M=s[1],E=s[5],F=s[9],U=s[13],H=s[2],O=s[6],L=s[10],k=s[14],z=s[3],B=s[7],X=s[11],Q=s[15];return r[0]=a*y+o*M+c*H+l*z,r[4]=a*C+o*E+c*O+l*B,r[8]=a*D+o*F+c*L+l*X,r[12]=a*T+o*U+c*k+l*Q,r[1]=u*y+h*M+f*H+d*z,r[5]=u*C+h*E+f*O+d*B,r[9]=u*D+h*F+f*L+d*X,r[13]=u*T+h*U+f*k+d*Q,r[2]=m*y+x*M+g*H+p*z,r[6]=m*C+x*E+g*O+p*B,r[10]=m*D+x*F+g*L+p*X,r[14]=m*T+x*U+g*k+p*Q,r[3]=b*y+_*M+v*H+S*z,r[7]=b*C+_*E+v*O+S*B,r[11]=b*D+_*F+v*L+S*X,r[15]=b*T+_*U+v*k+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+g*(+t*l*h-t*o*d-r*a*h+n*a*d+r*o*u-n*l*u)+p*(-s*o*u-t*c*h+t*o*f+s*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=h*g*l-x*f*l+x*c*d-o*g*d-h*c*p+o*f*p,_=m*f*l-u*g*l-m*c*d+a*g*d+u*c*p-a*f*p,v=u*x*l-m*h*l+m*o*d-a*x*d-u*o*p+a*h*p,S=m*h*c-u*x*c-m*o*f+a*x*f+u*o*g-a*h*g,y=t*b+n*_+s*v+r*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/y;return e[0]=b*C,e[1]=(x*f*r-h*g*r-x*s*d+n*g*d+h*s*p-n*f*p)*C,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*C,e[3]=(h*c*r-o*f*r-h*s*l+n*f*l+o*s*d-n*c*d)*C,e[4]=_*C,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*C,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*C,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*d+t*c*d)*C,e[8]=v*C,e[9]=(m*h*r-u*x*r-m*n*d+t*x*d+u*n*p-t*h*p)*C,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*C,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*d-t*o*d)*C,e[12]=S*C,e[13]=(u*x*s-m*h*s+m*n*f-t*x*f-u*n*g+t*h*g)*C,e[14]=(m*o*s-a*x*s-m*n*c+t*x*c+a*n*g-t*o*g)*C,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,m=r*h,x=a*u,g=a*h,p=o*h,b=c*l,_=c*u,v=c*h,S=n.x,y=n.y,C=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+v)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(f+p))*y,s[6]=(g+b)*y,s[7]=0,s[8]=(m+_)*C,s[9]=(g-b)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),o=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let l=1/r,u=1/a,h=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=In,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===kr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===In)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===kr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new P,Cn=new Le,jp=new P(0,0,0),Yp=new P(1,1,1),vi=new P,Ha=new P,hn=new P,Uh=new Le,Oh=new en,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,Bh=new P,As=new en,$n=new Le,Va=new P,Tr=new P,Kp=new P,Qp=new en,kh=new P(1,0,0),zh=new P(0,1,0),Hh=new P(0,0,1),Vh={type:"added"},Jp={type:"removed"},Es={type:"childadded",child:null},dl={type:"childremoved",child:null},bt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new vn,n=new en,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ze}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Va.copy(e):Va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Tr,Va,this.up):$n.lookAt(Va,Tr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),As.setFromRotationMatrix($n),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Es.child=e,this.dispatchEvent(Es),Es.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new P,ei=new P,pl=new P,ti=new P,Cs=new P,Rs=new P,Gh=new P,ml=new P,gl=new P,xl=new P,bl=new ut,_l=new ut,vl=new ut,ii=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ei.subVectors(n,t),pl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(ei),c=Rn.dot(pl),l=ei.dot(ei),u=ei.dot(pl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return bl.setScalar(0),_l.setScalar(0),vl.setScalar(0),bl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(_l,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ei.subVectors(e,t),Rn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Rn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Rs.subVectors(r,n),ml.subVectors(e,n);let c=Cs.dot(ml),l=Rs.dot(ml);if(c<=0&&l<=0)return t.copy(n);gl.subVectors(e,s);let u=Cs.dot(gl),h=Rs.dot(gl);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Cs,a);xl.subVectors(e,r);let d=Cs.dot(xl),m=Rs.dot(xl);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Rs,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Gh.subVectors(r,s),o=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Gh,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=hu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return ct.workingToColorSpace(qt.copy(this),e),Math.round(nt(qt.r*255,0,255))*65536+Math.round(nt(qt.g*255,0,255))*256+Math.round(nt(qt.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=lt){ct.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Ga);let n=Nr(yi.h,Ga.h,t),s=Nr(yi.s,Ga.s,t),r=Nr(yi.l,Ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new be;be.NAMES=ud;var $p=0,jt=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=ri,this.side=Bt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Bt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new P,Wa=new te,em=0,Xe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=go,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==go&&(e.usage=this.usage),e}};var Gr=class extends Xe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends Xe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends Xe{constructor(e,t,n){super(new Float32Array(e),t,n)}},tm=0,gn=new Le,Ml=new bt,Ps=new P,fn=new Ct,wr=new Ct,Ot=new P,Qe=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(fn.min,wr.min),fn.expandByPoint(Ot),Ot.addVectors(fn.max,wr.max),fn.expandByPoint(Ot)):(fn.expandByPoint(wr.min),fn.expandByPoint(wr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ot.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(e,l),Ot.add(Ps)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new P,c[D]=new P;let l=new P,u=new P,h=new P,f=new te,d=new te,m=new te,x=new P,g=new P;function p(D,T,M){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(E),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(E),o[D].add(x),o[T].add(x),o[M].add(x),c[D].add(g),c[T].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,T=b.length;D<T;++D){let M=b[D],E=M.start,F=M.count;for(let U=E,H=E+F;U<H;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new P,v=new P,S=new P,y=new P;function C(D){S.fromBufferAttribute(s,D),y.copy(S);let T=o[D];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),v.crossVectors(y,T);let E=v.dot(c[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,E)}for(let D=0,T=b.length;D<T;++D){let M=b[D],E=M.start,F=M.count;for(let U=E,H=E+F;U<H;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Xe(f,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new Le,Bi=new Xi,Xa=new rn,Xh=new P,qa=new P,ja=new P,Ya=new P,Sl=new P,Za=new P,qh=new P,Ka=new P,ye=class extends bt{constructor(e=new Qe,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Sl.fromBufferAttribute(h,e),a?Za.addScaledVector(Sl,u):Za.addScaledVector(Sl.sub(t),u))}t.add(Za)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(Xa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Xa,Xh)===null||Bi.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,S=_;v<S;v+=3){let y=o.getX(v),C=o.getX(v+1),D=o.getX(v+2);s=Qa(this,p,e,n,l,u,h,y,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=Qa(this,a,e,n,l,u,h,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,S=_;v<S;v+=3){let y=v,C=v+1,D=v+2;s=Qa(this,p,e,n,l,u,h,y,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,v=g+2;s=Qa(this,a,e,n,l,u,h,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function nm(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Bt,o),c===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:i}}function Qa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,qa),i.getVertexPosition(c,ja),i.getVertexPosition(l,Ya);let u=nm(i,e,t,n,qa,ja,Ya,qh);if(u){let h=new P;ii.getBarycoord(qh,qa,ja,Ya,h),s&&(u.uv=ii.getInterpolatedAttribute(s,o,c,l,h,new te)),r&&(u.uv1=ii.getInterpolatedAttribute(r,o,c,l,h,new te)),a&&(u.normal=ii.getInterpolatedAttribute(a,o,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new P,materialIndex:0};ii.getNormal(qa,ja,Ya,f.normal),u.face=f,u.barycoord=h}return u}var kt=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(h,2));function m(x,g,p,b,_,v,S,y,C,D,T){let M=v/C,E=S/D,F=v/2,U=S/2,H=y/2,O=C+1,L=D+1,k=0,z=0,B=new P;for(let X=0;X<L;X++){let Q=X*E-U;for(let se=0;se<O;se++){let he=se*M-F;B[x]=he*b,B[g]=Q*_,B[p]=H,l.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[p]=y>0?1:-1,u.push(B.x,B.y,B.z),h.push(se/C),h.push(1-X/D),k+=1}}for(let X=0;X<D;X++)for(let Q=0;Q<C;Q++){let se=f+Q+O*X,he=f+Q+O*(X+1),Ne=f+(Q+1)+O*(X+1),Fe=f+(Q+1)+O*X;c.push(se,he,Fe),c.push(he,Ne,Fe),z+=6}o.addGroup(d,z,T),d+=z,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var hd={clone:os,merge:Qt},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new P,jh=new te,Yh=new te,Et=class extends Xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Yh),t.subVectors(Yh,jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ls=1,vo=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Et(Is,Ls,e,t);s.layers=this.layers,this.add(s);let r=new Et(Is,Ls,e,t);r.layers=this.layers,this.add(r);let a=new Et(Is,Ls,e,t);a.layers=this.layers,this.add(a);let o=new Et(Is,Ls,e,t);o.layers=this.layers,this.add(o);let c=new Et(Is,Ls,e,t);c.layers=this.layers,this.add(c);let l=new Et(Is,Ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qr=class extends Dt{constructor(e=[],t=is,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:qn});r.uniforms.tEquirect.value=t;let a=new ye(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Pt),new vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},it=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ti=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=go,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new P,wi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ji=class extends jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ds,Ar=new P,Fs=new P,Ns=new P,Us=new te,Er=new te,fd=new Le,Ja=new P,Cr=new P,$a=new P,Zh=new te,Tl=new te,Kh=new te,js=class extends bt{constructor(e=new ji){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qi(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new wi(n,3,0,!1)),Ds.setAttribute("uv",new wi(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;eo(Ja.set(-.5,-.5,0),Ns,a,Fs,s,r),eo(Cr.set(.5,-.5,0),Ns,a,Fs,s,r),eo($a.set(.5,.5,0),Ns,a,Fs,s,r),Zh.set(0,0),Tl.set(1,0),Kh.set(1,1);let o=e.ray.intersectTriangle(Ja,Cr,$a,!1,Ar);if(o===null&&(eo(Cr.set(-.5,.5,0),Ns,a,Fs,s,r),Tl.set(0,1),o=e.ray.intersectTriangle(Ja,$a,Cr,!1,Ar),o===null))return;let c=e.ray.origin.distanceTo(Ar);c<e.near||c>e.far||t.push({distance:c,point:Ar.clone(),uv:ii.getInterpolation(Ar,Ja,Cr,$a,Zh,Tl,Kh,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function eo(i,e,t,n,s,r){Us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*Us.x-s*Us.y,Er.y=s*Us.x+r*Us.y):Er.copy(Us),i.copy(e),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(fd)}var Qh=new P,Jh=new ut,$h=new ut,om=new P,ef=new Le,to=new P,wl=new rn,tf=new Le,Al=new Xi,jr=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(s),e.ray.intersectsSphere(wl)!==!1&&(tf.copy(s).invert(),Al.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Al)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jh.fromBufferAttribute(s.attributes.skinIndex,e),$h.fromBufferAttribute(s.attributes.skinWeight,e),Qh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=$h.getComponent(r);if(a!==0){let o=Jh.getComponent(r);ef.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(om.copy(Qh).applyMatrix4(ef),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ht,u=Ht,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new Le,cm=new Le,Yr=class i{constructor(e=[],t=[]){this.uuid=bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:cm;nf.multiplyMatrices(o,t[r]),nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oi(t,e,e,pn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Oe("Skeleton: No bone found with UUID:",r),a=new Ys),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ai=class extends Xe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Le,sf=new Le,no=[],rf=new Ct,lm=new Le,Rr=new ye,Pr=new rn,Ei=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),rf.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Pr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),sf.multiplyMatrices(n,Os),Rr.matrixWorld=sf,Rr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let c=no[a];c.instanceId=r,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,Ko,Mn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},El=new P,um=new P,hm=new Ze,On=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=El.subVectors(n,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(El),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new rn,fm=new te(.5,.5),io=new P,Yi=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,d-u,p-m,S-b).normalize(),s[1].setComponents(l+a,d+u,p+m,S+b).normalize(),s[2].setComponents(l+o,d+h,p+x,S+_).normalize(),s[3].setComponents(l-o,d-h,p-x,S-_).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,S-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,S-v).normalize(),t===In)s[5].setComponents(l+c,d+f,p+g,S+v).normalize();else if(t===kr)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=fm.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(io.x=s.normal.x>0?e.max.x:e.min.x,io.y=s.normal.y>0?e.max.y:e.min.y,io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mo=new P,So=new P,af=new Le,Ir=new Xi,so=new rn,Cl=new P,of=new P,Zi=class extends bt{constructor(e=new Qe,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Mo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Mo.distanceTo(So);e.setAttribute("lineDistance",new Be(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;af.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=u.getX(x),b=u.getX(x+1),_=ro(this,e,Ir,c,p,b,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=ro(this,e,Ir,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=ro(this,e,Ir,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ro(this,e,Ir,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Mo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),t.distanceSqToSegment(Mo,So,Cl,of)>n)return;Cl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cl);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new P,lf=new P,Zr=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cf.fromBufferAttribute(t,s),lf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(lf);e.setAttribute("lineDistance",new Be(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kr=class extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uf=new Le,zl=new Xi,ao=new rn,oo=new P,Qr=class extends bt{constructor(e=new Qe,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;uf.copy(s).invert(),zl.copy(e.ray).applyMatrix4(uf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);oo.fromBufferAttribute(h,g),hf(oo,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,x=d;m<x;m++)oo.fromBufferAttribute(h,m),hf(oo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hf(i,e,t,n,s,r,a){let o=zl.distanceSqToPoint(i);if(o<t){let c=new P;zl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var It=class extends Dt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends Dt{constructor(e,t,n=Pi,s,r,a,o=Ht,c=Ht,l,u=Hs,h=1){if(u!==Hs&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$r=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ki=class i extends Qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,u=new te;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=n/2,p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(d,2));function b(){let v=new P,S=new P,y=0,C=(t-e)/n;for(let D=0;D<=r;D++){let T=[],M=D/r,E=M*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,H=U*c+o,O=Math.sin(H),L=Math.cos(H);S.x=E*O,S.y=-M*n+g,S.z=E*L,h.push(S.x,S.y,S.z),v.set(O,C,L).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-M),T.push(m++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let M=x[T][D],E=x[T+1][D],F=x[T+1][D+1],U=x[T][D+1];(e>0||T!==0)&&(u.push(M,E,U),y+=3),(t>0||T!==r-1)&&(u.push(E,F,U),y+=3)}l.addGroup(p,y,0),p+=y}function _(v){let S=m,y=new te,C=new P,D=0,T=v===!0?e:t,M=v===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let E=m;for(let F=0;F<=s;F++){let H=F/s*c+o,O=Math.cos(H),L=Math.sin(H);C.x=T*L,C.y=g*M,C.z=T*O,h.push(C.x,C.y,C.z),f.push(0,M,0),y.x=O*.5+.5,y.y=L*.5*M+.5,d.push(y.x,y.y),m++}for(let F=0;F<s;F++){let U=S+F,H=E+F;v===!0?u.push(H,H+1,U):u.push(H+1,H,U),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new te:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,c=new Le;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qs=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},To=class extends Qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var co=new P,Rl=new du,Pl=new du,Il=new du,Qi=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(co.subVectors(s[0],s[1]).add(s[0]),l=co);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(co.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=co),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Rl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),Pl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),Il.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Pl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Il.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Rl.calc(c),Pl.calc(c),Il.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ff(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function dm(i,e){let t=1-i;return t*t*e}function pm(i,e){return 2*(1-i)*i*e}function mm(i,e){return i*i*e}function Ur(i,e,t,n){return dm(i,e)+pm(i,t)+mm(i,n)}function gm(i,e){let t=1-i;return t*t*t*e}function xm(i,e){let t=1-i;return 3*t*t*i*e}function bm(i,e){return 3*(1-i)*i*i*e}function _m(i,e){return i*i*i*e}function Or(i,e,t,n,s){return gm(i,e)+xm(i,t)+bm(i,n)+_m(i,s)}var ea=class extends dn{constructor(e=new te,t=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Js=class extends dn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y),Or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends dn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends dn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends dn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends dn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(ff(o,c.x,l.x,u.x,h.x),ff(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Qi,CubicBezierCurve:ea,CubicBezierCurve3:Js,EllipseCurve:Qs,LineCurve:ta,LineCurve3:$s,QuadraticBezierCurve:na,QuadraticBezierCurve3:wo,SplineCurve:ia}),er=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}},Ji=class extends er{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new na(this.currentPoint.clone(),new te(e,t),new te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ea(this.currentPoint.clone(),new te(e,t),new te(n,s),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Qs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yt=class extends Ji{constructor(e){super(e),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ji().fromJSON(s))}return this}};function vm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=wm(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return sa(r,a,t,o,c,l,0),a}function dd(i,e,t,n,s){let r;if(s===Um(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=df(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=df(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(aa(r),r=r.next),r}function $i(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Tt(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Pm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Mm(i,n,s,r):ym(i)){e.push(c.i,i.i,l.i),aa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Sm($i(i),e),sa(i,e,t,n,s,r,2)):a===2&&Tm(i,e,t,n,s,r):sa($i(i),e,t,n,s,r,1);break}}}function ym(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Dr(s,o,r,c,a,l,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(u,h,f),x=Math.max(o,c,l),g=Math.max(u,h,f),p=Vl(d,m,e,t,n),b=Vl(x,g,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Dr(o,u,c,h,l,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Dr(o,u,c,h,l,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Dr(o,u,c,h,l,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Dr(o,u,c,h,l,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&md(n,t,t.next,s)&&ra(n,s)&&ra(s,n)&&(e.push(n.i,t.i,s.i),aa(t),aa(t.next),t=i=s),t=t.next}while(t!==i);return $i(t)}function Tm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dm(a,o)){let c=gd(a,o);a=$i(a,a.next),c=$i(c,c.next),sa(a,e,t,n,s,r,0),sa(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=dd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Lm(l))}s.sort(Am);for(let r=0;r<s.length;r++)t=Em(s[r],t);return t}function Am(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Em(i,e){let t=Cm(i,e);if(!t)return e;let n=gd(t,i);return $i(n,n.next),$i(t,t.next)}function Cm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&pd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ra(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Rm(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Rm(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Pm(i,e,t,n){let s=i;do s.z===0&&(s.z=Vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Im(s)}function Im(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&pd(i,e,t,n,s,r,a,o)}function Dm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fm(i,e)&&(ra(i,e)&&ra(e,i)&&Nm(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||tr(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function md(i,e,t,n){let s=uo(Tt(i,e,t)),r=uo(Tt(i,e,n)),a=uo(Tt(t,n,i)),o=uo(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&lo(i,t,e)||r===0&&lo(i,n,e)||a===0&&lo(t,i,n)||o===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function uo(i){return i>0?1:i<0?-1:0}function Fm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ra(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Nm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gd(i,e){let t=Gl(i.i,i.x,i.y),n=Gl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function df(i,e,t,n){let s=Gl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Um(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wl=class{static triangulate(e,t,n=2){return vm(e,t,n)}},Bn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];pf(e),mf(n,e);let a=e.length;t.forEach(pf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,mf(n,t[c]);let o=Wl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var tn=class i extends Qe{constructor(e=new Yt([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Om,_,v=!1,S,y,C,D;p&&(_=p.getSpacedPoints(u),v=!0,f=!1,S=p.computeFrenetFrames(u,!1),y=new P,C=new P,D=new P),f||(g=0,d=0,m=0,x=0);let T=o.extractPoints(l),M=T.shape,E=T.holes;if(!Bn.isClockWise(M)){M=M.reverse();for(let ne=0,I=E.length;ne<I;ne++){let ee=E[ne];Bn.isClockWise(ee)&&(E[ne]=ee.reverse())}}function U(ne){let ee=10000000000000001e-36,ae=ne[0];for(let le=1;le<=ne.length;le++){let oe=le%ne.length,we=ne[oe],de=we.x-ae.x,Me=we.y-ae.y,R=de*de+Me*Me,w=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ae.x),Math.abs(ae.y)),W=ee*w*w;if(R<=W){ne.splice(oe,1),le--;continue}ae=we}}U(M),E.forEach(U);let H=E.length,O=M;for(let ne=0;ne<H;ne++){let I=E[ne];M=M.concat(I)}function L(ne,I,ee){return I||tt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(I,ee)}let k=M.length;function z(ne,I,ee){let ae,le,oe,we=ne.x-I.x,de=ne.y-I.y,Me=ee.x-ne.x,R=ee.y-ne.y,w=we*we+de*de,W=we*R-de*Me;if(Math.abs(W)>Number.EPSILON){let K=Math.sqrt(w),ie=Math.sqrt(Me*Me+R*R),Z=I.x-de/K,Ue=I.y+we/K,ge=ee.x-R/ie,ke=ee.y+Me/ie,De=((ge-Z)*R-(ke-Ue)*Me)/(we*R-de*Me);ae=Z+we*De-ne.x,le=Ue+de*De-ne.y;let re=ae*ae+le*le;if(re<=2)return new te(ae,le);oe=Math.sqrt(re/2)}else{let K=!1;we>Number.EPSILON?Me>Number.EPSILON&&(K=!0):we<-Number.EPSILON?Me<-Number.EPSILON&&(K=!0):Math.sign(de)===Math.sign(R)&&(K=!0),K?(ae=-de,le=we,oe=Math.sqrt(w)):(ae=we,le=de,oe=Math.sqrt(w/2))}return new te(ae/oe,le/oe)}let B=[];for(let ne=0,I=O.length,ee=I-1,ae=ne+1;ne<I;ne++,ee++,ae++)ee===I&&(ee=0),ae===I&&(ae=0),B[ne]=z(O[ne],O[ee],O[ae]);let X=[],Q,se=B.concat();for(let ne=0,I=H;ne<I;ne++){let ee=E[ne];Q=[];for(let ae=0,le=ee.length,oe=le-1,we=ae+1;ae<le;ae++,oe++,we++)oe===le&&(oe=0),we===le&&(we=0),Q[ae]=z(ee[ae],ee[oe],ee[we]);X.push(Q),se=se.concat(Q)}let he;if(g===0)he=Bn.triangulateShape(O,E);else{let ne=[],I=[];for(let ee=0;ee<g;ee++){let ae=ee/g,le=d*Math.cos(ae*Math.PI/2),oe=m*Math.sin(ae*Math.PI/2)+x;for(let we=0,de=O.length;we<de;we++){let Me=L(O[we],B[we],oe);Re(Me.x,Me.y,-le),ae===0&&ne.push(Me)}for(let we=0,de=H;we<de;we++){let Me=E[we];Q=X[we];let R=[];for(let w=0,W=Me.length;w<W;w++){let K=L(Me[w],Q[w],oe);Re(K.x,K.y,-le),ae===0&&R.push(K)}ae===0&&I.push(R)}}he=Bn.triangulateShape(ne,I)}let Ne=he.length,Fe=m+x;for(let ne=0;ne<k;ne++){let I=f?L(M[ne],se[ne],Fe):M[ne];v?(C.copy(S.normals[0]).multiplyScalar(I.x),y.copy(S.binormals[0]).multiplyScalar(I.y),D.copy(_[0]).add(C).add(y),Re(D.x,D.y,D.z)):Re(I.x,I.y,0)}for(let ne=1;ne<=u;ne++)for(let I=0;I<k;I++){let ee=f?L(M[I],se[I],Fe):M[I];v?(C.copy(S.normals[ne]).multiplyScalar(ee.x),y.copy(S.binormals[ne]).multiplyScalar(ee.y),D.copy(_[ne]).add(C).add(y),Re(D.x,D.y,D.z)):Re(ee.x,ee.y,h/u*ne)}for(let ne=g-1;ne>=0;ne--){let I=ne/g,ee=d*Math.cos(I*Math.PI/2),ae=m*Math.sin(I*Math.PI/2)+x;for(let le=0,oe=O.length;le<oe;le++){let we=L(O[le],B[le],ae);Re(we.x,we.y,h+ee)}for(let le=0,oe=E.length;le<oe;le++){let we=E[le];Q=X[le];for(let de=0,Me=we.length;de<Me;de++){let R=L(we[de],Q[de],ae);v?Re(R.x,R.y+_[u-1].y,_[u-1].x+ee):Re(R.x,R.y,h+ee)}}}Y(),J();function Y(){let ne=s.length/3;if(f){let I=0,ee=k*I;for(let ae=0;ae<Ne;ae++){let le=he[ae];Ae(le[2]+ee,le[1]+ee,le[0]+ee)}I=u+g*2,ee=k*I;for(let ae=0;ae<Ne;ae++){let le=he[ae];Ae(le[0]+ee,le[1]+ee,le[2]+ee)}}else{for(let I=0;I<Ne;I++){let ee=he[I];Ae(ee[2],ee[1],ee[0])}for(let I=0;I<Ne;I++){let ee=he[I];Ae(ee[0]+k*u,ee[1]+k*u,ee[2]+k*u)}}n.addGroup(ne,s.length/3-ne,0)}function J(){let ne=s.length/3,I=0;xe(O,I),I+=O.length;for(let ee=0,ae=E.length;ee<ae;ee++){let le=E[ee];xe(le,I),I+=le.length}n.addGroup(ne,s.length/3-ne,1)}function xe(ne,I){let ee=ne.length;for(;--ee>=0;){let ae=ee,le=ee-1;le<0&&(le=ne.length-1);for(let oe=0,we=u+g*2;oe<we;oe++){let de=k*oe,Me=k*(oe+1),R=I+ae+de,w=I+le+de,W=I+le+Me,K=I+ae+Me;Ve(R,w,W,K)}}}function Re(ne,I,ee){c.push(ne),c.push(I),c.push(ee)}function Ae(ne,I,ee){at(ne),at(I),at(ee);let ae=s.length/3,le=b.generateTopUV(n,s,ae-3,ae-2,ae-1);Ce(le[0]),Ce(le[1]),Ce(le[2])}function Ve(ne,I,ee,ae){at(ne),at(I),at(ae),at(I),at(ee),at(ae);let le=s.length/3,oe=b.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);Ce(oe[0]),Ce(oe[1]),Ce(oe[3]),Ce(oe[1]),Ce(oe[2]),Ce(oe[3])}function at(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function Ce(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,e.options)}},Om={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new te(r,a),new te(o,c),new te(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new te(a,1-c),new te(l,1-h),new te(f,1-m),new te(x,1-p)]:[new te(o,1-c),new te(u,1-h),new te(d,1-m),new te(g,1-p)]}};function Bm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zn=class i extends Qe{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new P,f=new te,d=new P,m=new P,x=new P,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let b=0;b<=t;b++){let _=n+b*u*s,v=Math.sin(_),S=Math.cos(_);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*v,h.y=e[y].y,h.z=e[y].x*S,a.push(h.x,h.y,h.z),f.x=b/t,f.y=y/(e.length-1),o.push(f.x,f.y);let C=c[3*y+0]*v,D=c[3*y+1],T=c[3*y+0]*S;l.push(C,D,T)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,S=v,y=v+e.length,C=v+e.length+1,D=v+1;r.push(S,y,D),r.push(C,D,y)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zt=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*f-a;for(let _=0;_<l;_++){let v=_*h-r;m.push(v,-b,0),x.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let _=b+l*p,v=b+l*(p+1),S=b+1+l*(p+1),y=b+1+l*p;d.push(_,v,y),d.push(v,S,y)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var oa=class i extends Qe{constructor(e=new Yt([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(a,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Bn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Bn.isClockWise(b)===!0&&(m[g]=b.reverse())}let x=Bn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,p=x.length;g<p;g++){let b=x[g],_=b[0]+h,v=b[1]+h,S=b[2]+h;n.push(_,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return km(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function km(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ci=class i extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let y=S/t;h.x=-e*Math.cos(s+y*r)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(s+y*r)*Math.sin(a+_*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(y+v,1-_),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=u[p][b+1],v=u[p][b],S=u[p+1][b],y=u[p+1][b+1];(p!==0||a>0)&&d.push(_,v,y),(p!==n-1||c<Math.PI)&&d.push(v,S,y)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ci=class i extends Qe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new P,h=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;a.push(x,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $e=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ca=class extends jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ao=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function xd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=e,o=2*t-n;break;case Bl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,c=2*n-t;break;case Bl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+b*a[l+S]+_*a[c+S]+v*a[h+S];return r}},Ro=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Po=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case Gi:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return Gi;case this.InterpolantFactoryMethodSmooth:return fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&zm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Gi;var ui=class extends on{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Vi;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="color";var Hn=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Hn.prototype.ValueTypeName="number";var Io=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vn=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion";Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends on{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Vi;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Gn.prototype.ValueTypeName="vector";var ua=class{constructor(e="",t=-1,n=[],s=Qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(on.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Hm(c);c=gf(c,1,u),l=gf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Hn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Oe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return tt("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];xd(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let b=0;b!==f[m].morphTargets.length;++b){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Hn(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Gn,d+".position",f,"pos",s),n(Vn,d+".quaternion",f,"rot",s),n(Gn,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hn;case"vector":case"vector2":case"vector3":case"vector4":return Gn;case"color":return la;case"quaternion":return Vn;case"bool":case"boolean":return ui;case"string":return hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vm(i.type);if(i.times===void 0){let t=[],n=[];xd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var kn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new Lo,Wn=class{constructor(e){this.manager=e!==void 0?e:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ni={},Xl=class extends Error{constructor(e,t){super(e),this.response=t}},nr=class extends Wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ni[e]!==void 0){ni[e].push({onLoad:t,onProgress:n,onError:s});return}ni[e]=[],ni[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ni[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){b();function b(){h.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let y=0,C=u.length;y<C;y++){let D=u[y];D.onProgress&&D.onProgress(S)}p.enqueue(v),b()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Xl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{kn.add(`file:${e}`,l);let u=ni[e];delete ni[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ni[e];if(u===void 0)throw this.manager.itemError(e),l;delete ni[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bs=new WeakMap,Do=class extends Wn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Bs.get(a);h===void 0&&(h=[],Bs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Vs("img");function c(){u(),t&&t(this);let h=Bs.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),kn.remove(`image:${e}`);let f=Bs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),kn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ha=class extends Wn{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,a=new Do(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},es=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fa=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ll=new Le,xf=new P,bf=new P,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=class extends da{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Wi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},pa=class extends es{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_f=new Le,Lr=new P,Dl=new P,jl=class extends da{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Dl.copy(n.position),Dl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dl),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f,n.coordinateSystem,n.reversedDepth)}},ts=class extends es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends Xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends da{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fl=new WeakMap,ma=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Fl.has(a)===!0)s&&s(Fl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return kn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Fl.set(c,l),kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});kn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fo=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pu="\\[\\]\\.:\\/",Wm=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",Xm="[^"+pu.replace("\\.","")+"]",qm=/((?:WC+[\/:])*)/.source.replace("WC",mu),jm=/(WCOD+)?/.source.replace("WCOD",Xm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Km=new RegExp("^"+qm+jm+Ym+Zm+"$"),Qm=["material","materials","bones","map"],Zl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(e){let t=Km.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Zl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);function gu(i,e,t,n){let s=Jm(n);switch(t){case ru:return i*e;case Ko:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case Jo:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case ba:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ec:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jm(i){switch(i){case Dn:case tu:return{byteLength:1,components:1};case sr:case nu:case as:return{byteLength:2,components:1};case Yo:case Zo:return{byteLength:2,components:4};case Pi:case jo:case Mn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:No}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=No);function Hd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e1(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var t1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n1=`#ifdef USE_ALPHAHASH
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
#endif`,i1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T1=`#define PI 3.141592653589793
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
} // validated`,w1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,G1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q1=`uniform bool receiveShadow;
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
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,$1=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:t1,alphahash_pars_fragment:n1,alphamap_fragment:i1,alphamap_pars_fragment:s1,alphatest_fragment:r1,alphatest_pars_fragment:a1,aomap_fragment:o1,aomap_pars_fragment:c1,batching_pars_vertex:l1,batching_vertex:u1,begin_vertex:h1,beginnormal_vertex:f1,bsdfs:d1,iridescence_fragment:p1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:b1,clipping_planes_vertex:_1,color_fragment:v1,color_pars_fragment:y1,color_pars_vertex:M1,color_vertex:S1,common:T1,cube_uv_reflection_fragment:w1,defaultnormal_vertex:A1,displacementmap_pars_vertex:E1,displacementmap_vertex:C1,emissivemap_fragment:R1,emissivemap_pars_fragment:P1,colorspace_fragment:I1,colorspace_pars_fragment:L1,envmap_fragment:D1,envmap_common_pars_fragment:F1,envmap_pars_fragment:N1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:j1,envmap_vertex:O1,fog_vertex:B1,fog_pars_vertex:k1,fog_fragment:z1,fog_pars_fragment:H1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:G1,lights_lambert_fragment:W1,lights_lambert_pars_fragment:X1,lights_pars_begin:q1,lights_toon_fragment:Y1,lights_toon_pars_fragment:Z1,lights_phong_fragment:K1,lights_phong_pars_fragment:Q1,lights_physical_fragment:J1,lights_physical_pars_fragment:$1,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:cg,map_particle_fragment:lg,map_particle_pars_fragment:ug,metalnessmap_fragment:hg,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:bg,normal_fragment_maps:_g,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Eg,opaque_fragment:Cg,packing:Rg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:jg,transmission_fragment:Yg,transmission_pars_fragment:Zg,uv_pars_fragment:Kg,uv_pars_vertex:Qg,uv_vertex:Jg,worldpos_vertex:$g,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ax,depth_frag:ox,distanceRGBA_vert:cx,distanceRGBA_frag:lx,equirect_vert:ux,equirect_frag:hx,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:xx,meshmatcap_vert:bx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:Tx,meshphysical_frag:wx,meshtoon_vert:Ax,meshtoon_frag:Ex,points_vert:Cx,points_frag:Rx,shadow_vert:Px,shadow_frag:Ix,sprite_vert:Lx,sprite_frag:Dx},_e={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},jn={basic:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Qt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Qt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Qt([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Qt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Qt([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Qt([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Qt([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Qt([_e.lights,_e.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};jn.physical={uniforms:Qt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Pc={r:0,b:0,g:0},cs=new vn,Fx=new Le;function Nx(i,e,t,n,s,r,a){let o=new be(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,S=m(_);S===null?p(o,c):S&&S.isColor&&(p(S,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===xa)?(u===void 0&&(u=new ye(new kt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:os(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(cs)),u.material.toneMapped=ct.getTransfer(S.colorSpace)!==dt,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ye(new Zt(2,2),new yn({name:"BackgroundMaterial",uniforms:os(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(S.colorSpace)!==dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Pc,fu(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,v,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:x,addToRenderList:g,dispose:b}}function Ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,E,F,U,H){let O=!1,L=h(U,F,E);r!==L&&(r=L,l(r.object)),O=d(M,U,F,H),O&&m(M,U,F,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(M,E,F,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,E,F){let U=F.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let O=H[E.id];O===void 0&&(O={},H[E.id]=O);let L=O[U];return L===void 0&&(L=f(c()),O[U]=L),L}function f(M){let E=[],F=[],U=[];for(let H=0;H<t;H++)E[H]=0,F[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,E,F,U){let H=r.attributes,O=E.attributes,L=0,k=F.getAttributes();for(let z in k)if(k[z].location>=0){let X=H[z],Q=O[z];if(Q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function m(M,E,F,U){let H={},O=E.attributes,L=0,k=F.getAttributes();for(let z in k)if(k[z].location>=0){let X=O[z];X===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),H[z]=Q,L++}r.attributes=H,r.attributesNum=L,r.index=U}function x(){let M=r.newAttributes;for(let E=0,F=M.length;E<F;E++)M[E]=0}function g(M){p(M,0)}function p(M,E){let F=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;F[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),H[M]!==E&&(i.vertexAttribDivisor(M,E),H[M]=E)}function b(){let M=r.newAttributes,E=r.enabledAttributes;for(let F=0,U=E.length;F<U;F++)E[F]!==M[F]&&(i.disableVertexAttribArray(F),E[F]=0)}function _(M,E,F,U,H,O,L){L===!0?i.vertexAttribIPointer(M,E,F,H,O):i.vertexAttribPointer(M,E,F,U,H,O)}function v(M,E,F,U){x();let H=U.attributes,O=F.getAttributes(),L=E.defaultAttributeValues;for(let k in O){let z=O[k];if(z.location>=0){let B=H[k];if(B===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){let X=B.normalized,Q=B.itemSize,se=e.get(B);if(se===void 0)continue;let he=se.buffer,Ne=se.type,Fe=se.bytesPerElement,Y=Ne===i.INT||Ne===i.UNSIGNED_INT||B.gpuType===jo;if(B.isInterleavedBufferAttribute){let J=B.data,xe=J.stride,Re=B.offset;if(J.isInstancedInterleavedBuffer){for(let Ae=0;Ae<z.locationSize;Ae++)p(z.location+Ae,J.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)g(z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Ae=0;Ae<z.locationSize;Ae++)_(z.location+Ae,Q/z.locationSize,Ne,X,xe*Fe,(Re+Q/z.locationSize*Ae)*Fe,Y)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,B.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<z.locationSize;J++)g(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,he);for(let J=0;J<z.locationSize;J++)_(z.location+J,Q/z.locationSize,Ne,X,Q*Fe,Q/z.locationSize*J*Fe,Y)}}else if(L!==void 0){let X=L[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}b()}function S(){D();for(let M in n){let E=n[M];for(let F in E){let U=E[F];for(let H in U)u(U[H].object),delete U[H];delete E[F]}delete n[M]}}function y(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let F in E){let U=E[F];for(let H in U)u(U[H].object),delete U[H];delete E[F]}delete n[M.id]}function C(M){for(let E in n){let F=n[E];if(F[M.id]===void 0)continue;let U=F[M.id];for(let H in U)u(U[H].object),delete U[H];delete F[M.id]}}function D(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ox(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Bx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mn&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Oe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:y}}function kx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let b=r?0:n,_=b*4,v=p.clippingState||null;c.value=v,v=u(m,f,_,d);for(let S=0;S!==_;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(h[_]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function zx(i){let e=new WeakMap;function t(a,o){return o===Wo?a.mapping=is:o===Xo&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wo||o===Xo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new yo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ii=4,_d=[.125,.215,.35,.446,.526,.582],us=20,Hx=256,Sa=new Ri,vd=new be,xu=null,bu=0,_u=0,vu=!1,Vx=new P,ur=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vx}=r;xu=this._renderer.getRenderTarget(),bu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(xu,bu,_u),this._renderer.xr.enabled=vu,e.scissorTest=!1,cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xu=this._renderer.getRenderTarget(),bu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:as,format:pn,colorSpace:Vt,depthBuffer:!1},s=yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Xx(r,e,t),this._ggxMaterial=Wx(r,e,t)}return s}_compileMaterial(e){let t=new ye(new Qe,e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,n,s,r){let c=new Et(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(vd),h.toneMapping=di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ye(new kt,new _t({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,p=!0):(g.color.copy(vd),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let S=this._cubeSize;cr(s,v*S,_>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(x,c),h.render(e,c)}h.toneMapping=d,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;cr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Sa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=.05+l*.95,d=h*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Ii?n-m+Ii:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,cr(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Sa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,cr(e,g,p,3*x,2*x),s.setRenderTarget(e),s.render(o,Sa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&tt("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):us;g>us&&Oe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${us}`);let p=[],b=0;for(let C=0;C<us;++C){let D=C/x,T=Math.exp(-D*D/2);p.push(T),C===0?b+=T:C<g&&(b+=2*T)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],S=3*v*(s>_-Ii?s-_+Ii:0),y=4*(this._cubeSize-v);cr(t,S,y,3*v,2*v),c.setRenderTarget(t),c.render(h,Sa)}};function Gx(i){let e=[],t=[],n=[],s=i,r=i-Ii+1+_d.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ii?c=_d[a-i+Ii-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let y=0;y<d;y++){let C=y%3*2/3-1,D=y>2?0:-1,T=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];b.set(T,x*m*y),_.set(f,g*m*y);let M=[y,y,y,y,y,y];v.set(M,p*m*y)}let S=new Qe;S.setAttribute("position",new Xe(b,x)),S.setAttribute("uv",new Xe(_,g)),S.setAttribute("faceIndex",new Xe(v,p)),n.push(new ye(S,null)),s>Ii&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function yd(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wx(i,e,t){return new yn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Hx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Xx(i,e,t){let n=new Float32Array(us),s=new P(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Md(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Sd(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function qx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Wo||c===Xo,u=c===is||c===ss;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ur(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new ur(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ws("WebGLRenderer: "+n+" extension not supported."),s}}}function Yx(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let _=0,v=b.length;_<v;_+=3){let S=b[_+0],y=b[_+1],C=b[_+2];f.push(S,y,y,C,C,S)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let S=_+0,y=_+1,C=_+2;f.push(S,y,y,C,C,S)}}else return;let g=new(uu(f)?Wr:Gr)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Zx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Kx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qx(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*S*4*h),C=new Hr(y,v,S,h);C.type=Mn,C.needsUpdate=!0;let D=_*4;for(let M=0;M<h;M++){let E=g[M],F=p[M],U=b[M],H=v*S*4*M;for(let O=0;O<E.count;O++){let L=O*D;d===!0&&(s.fromBufferAttribute(E,O),y[H+L+0]=s.x,y[H+L+1]=s.y,y[H+L+2]=s.z,y[H+L+3]=0),m===!0&&(s.fromBufferAttribute(F,O),y[H+L+4]=s.x,y[H+L+5]=s.y,y[H+L+6]=s.z,y[H+L+7]=0),x===!0&&(s.fromBufferAttribute(U,O),y[H+L+8]=s.x,y[H+L+9]=s.y,y[H+L+10]=s.z,y[H+L+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new te(v,S)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Vd=new Dt,Td=new Jr(1,1),Gd=new Hr,Wd=new _o,Xd=new qr,wd=[],Ad=[],Ed=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function i2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),Nt(t,n)}}function s2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),Nt(t,n)}}function r2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Nt(t,n)}}function a2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function c2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function l2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function u2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function f2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function d2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function p2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=cu,r=Td):r=Vd,t.setTexture2D(e||r,s)}function m2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wd,s)}function g2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xd,s)}function x2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gd,s)}function b2(i){switch(i){case 5126:return $x;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return a2;case 35667:case 35671:return o2;case 35668:case 35672:return c2;case 35669:case 35673:return l2;case 5125:return u2;case 36294:return h2;case 36295:return f2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return x2}}function _2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function y2(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function M2(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T2(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w2(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A2(i,e){i.uniform1iv(this.addr,e)}function E2(i,e){i.uniform2iv(this.addr,e)}function C2(i,e){i.uniform3iv(this.addr,e)}function R2(i,e){i.uniform4iv(this.addr,e)}function P2(i,e){i.uniform1uiv(this.addr,e)}function I2(i,e){i.uniform2uiv(this.addr,e)}function L2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function F2(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vd,r[a])}function N2(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wd,r[a])}function U2(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xd,r[a])}function O2(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gd,r[a])}function B2(i){switch(i){case 5126:return _2;case 35664:return v2;case 35665:return y2;case 35666:return M2;case 35674:return S2;case 35675:return T2;case 35676:return w2;case 5124:case 35670:return A2;case 35667:case 35671:return E2;case 35668:case 35672:return C2;case 35669:case 35673:return R2;case 5125:return P2;case 36294:return I2;case 36295:return L2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return O2}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b2(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B2(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function k2(i,e,t){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pd(t,l===void 0?new Mu(o,i,e):new Su(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Tu(o),Pd(t,h)),t=h}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);k2(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z2=37297,H2=0;function V2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ld=new Ze;function G2(i){ct._getMatrix(Ld,ct.workingColorSpace,i);let e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+V2(i.getShaderSource(e),o)}else return r}function W2(i,e){let t=G2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X2(i,e){let t;switch(e){case Gf:t="Linear";break;case Wf:t="Reinhard";break;case Xf:t="Cineon";break;case qf:t="ACESFilmic";break;case Yf:t="AgX";break;case Zf:t="Neutral";break;case jf:t="Custom";break;default:Oe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new P;function q2(){ct.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Y2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ta(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K2=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(K2,J2)}var Q2=new Map;function J2(i,e){let t=et[e];if(t===void 0){let n=Q2.get(e);if(n!==void 0)t=et[n],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wu(t)}var $2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace($2,e3)}function e3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function t3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function n3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i3(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function s3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Go:e="ENVMAP_BLENDING_MULTIPLY";break;case Hf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function r3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function a3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=t3(t),l=n3(t),u=i3(t),h=s3(t),f=r3(t),d=j2(t),m=Y2(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ta).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(g=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?et.tonemapping_pars_fragment:"",t.toneMapping!==di?X2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,W2("linearToOutputTexel",t.outputColorSpace),q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=wu(a),a=Fd(a,t),a=Nd(a,t),o=wu(o),o=Fd(o,t),o=Nd(o,t),a=Ud(a),o=Ud(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+a,v=b+p+o,S=Id(s,s.VERTEX_SHADER,_),y=Id(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(E){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(y)||"",O=F.trim(),L=U.trim(),k=H.trim(),z=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,y);else{let X=Dd(s,S,"vertex"),Q=Dd(s,y,"fragment");tt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+X+`
`+Q)}else O!==""?Oe("WebGLProgram: Program Info Log:",O):(L===""||k==="")&&(B=!1);B&&(E.diagnostics={runnable:z,programLog:O,vertexShader:{log:L,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(S),s.deleteShader(y),D=new lr(s,x),T=Z2(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,z2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=y,this}var o3=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}};function c3(i,e,t,n,s,r,a){let o=new Vr,c=new Au,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,M,E,F,U){let H=F.fog,O=U.geometry,L=T.isMeshStandardMaterial?F.environment:null,k=(T.isMeshStandardMaterial?t:e).get(T.envMap||L),z=k&&k.mapping===xa?k.image.height:null,B=m[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&Oe("WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Q=X!==void 0?X.length:0,se=0;O.morphAttributes.position!==void 0&&(se=1),O.morphAttributes.normal!==void 0&&(se=2),O.morphAttributes.color!==void 0&&(se=3);let he,Ne,Fe,Y;if(B){let pt=jn[B];he=pt.vertexShader,Ne=pt.fragmentShader}else he=T.vertexShader,Ne=T.fragmentShader,c.update(T),Fe=c.getVertexShaderID(T),Y=c.getFragmentShaderID(T);let J=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Re=U.isInstancedMesh===!0,Ae=U.isBatchedMesh===!0,Ve=!!T.map,at=!!T.matcap,Ce=!!k,ne=!!T.aoMap,I=!!T.lightMap,ee=!!T.bumpMap,ae=!!T.normalMap,le=!!T.displacementMap,oe=!!T.emissiveMap,we=!!T.metalnessMap,de=!!T.roughnessMap,Me=T.anisotropy>0,R=T.clearcoat>0,w=T.dispersion>0,W=T.iridescence>0,K=T.sheen>0,ie=T.transmission>0,Z=Me&&!!T.anisotropyMap,Ue=R&&!!T.clearcoatMap,ge=R&&!!T.clearcoatNormalMap,ke=R&&!!T.clearcoatRoughnessMap,De=W&&!!T.iridescenceMap,re=W&&!!T.iridescenceThicknessMap,fe=K&&!!T.sheenColorMap,qe=K&&!!T.sheenRoughnessMap,Ge=!!T.specularMap,Te=!!T.specularColorMap,Ye=!!T.specularIntensityMap,N=ie&&!!T.transmissionMap,ve=ie&&!!T.thicknessMap,pe=!!T.gradientMap,me=!!T.alphaMap,ce=T.alphaTest>0,$=!!T.alphaHash,Pe=!!T.extensions,Ke=di;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let yt={shaderID:B,shaderType:T.type,shaderName:T.name,vertexShader:he,fragmentShader:Ne,defines:T.defines,customVertexShaderID:Fe,customFragmentShaderID:Y,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&U._colorsTexture!==null,instancing:Re,instancingColor:Re&&U.instanceColor!==null,instancingMorph:Re&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Vt,alphaToCoverage:!!T.alphaToCoverage,map:Ve,matcap:at,envMap:Ce,envMapMode:Ce&&k.mapping,envMapCubeUVHeight:z,aoMap:ne,lightMap:I,bumpMap:ee,normalMap:ae,displacementMap:f&&le,emissiveMap:oe,normalMapObjectSpace:ae&&T.normalMapType===ed,normalMapTangentSpace:ae&&T.normalMapType===Rc,metalnessMap:we,roughnessMap:de,anisotropy:Me,anisotropyMap:Z,clearcoat:R,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:ke,dispersion:w,iridescence:W,iridescenceMap:De,iridescenceThicknessMap:re,sheen:K,sheenColorMap:fe,sheenRoughnessMap:qe,specularMap:Ge,specularColorMap:Te,specularIntensityMap:Ye,transmission:ie,transmissionMap:N,thicknessMap:ve,gradientMap:pe,opaque:T.transparent===!1&&T.blending===ri&&T.alphaToCoverage===!1,alphaMap:me,alphaTest:ce,alphaHash:$,combine:T.combine,mapUv:Ve&&x(T.map.channel),aoMapUv:ne&&x(T.aoMap.channel),lightMapUv:I&&x(T.lightMap.channel),bumpMapUv:ee&&x(T.bumpMap.channel),normalMapUv:ae&&x(T.normalMap.channel),displacementMapUv:le&&x(T.displacementMap.channel),emissiveMapUv:oe&&x(T.emissiveMap.channel),metalnessMapUv:we&&x(T.metalnessMap.channel),roughnessMapUv:de&&x(T.roughnessMap.channel),anisotropyMapUv:Z&&x(T.anisotropyMap.channel),clearcoatMapUv:Ue&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(T.sheenRoughnessMap.channel),specularMapUv:Ge&&x(T.specularMap.channel),specularColorMapUv:Te&&x(T.specularColorMap.channel),specularIntensityMapUv:Ye&&x(T.specularIntensityMap.channel),transmissionMapUv:N&&x(T.transmissionMap.channel),thicknessMapUv:ve&&x(T.thicknessMap.channel),alphaMapUv:me&&x(T.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ae||Me),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Ve||me),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Ve&&T.map.isVideoTexture===!0&&ct.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:oe&&T.emissiveMap.isVideoTexture===!0&&ct.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===st,flipSided:T.side===Gt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)M.push(E),M.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(b(M,T),_(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function b(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function _(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){let M=m[T.type],E;if(M){let F=jn[M];E=hd.clone(F.uniforms)}else E=T.uniforms;return E}function S(T,M){let E;for(let F=0,U=u.length;F<U;F++){let H=u[F];if(H.cacheKey===M){E=H,++E.usedTimes;break}}return E===void 0&&(E=new a3(i,M,T,r),u.push(E)),E}function y(T){if(--T.usedTimes===0){let M=u.indexOf(T);u[M]=u[u.length-1],u.pop(),T.destroy()}}function C(T){c.remove(T)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:C,programs:u,dispose:D}}function l3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function o(h,f,d,m,x,g){let p=a(h,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,x,g){let p=a(h,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||u3),n.length>1&&n.sort(f||Bd),s.length>1&&s.sort(f||Bd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function h3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function f3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function d3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p3=0;function m3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g3(i){let e=new f3,t=d3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Le,a=new Le;function o(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,_=0,v=0,S=0,y=0,C=0;l.sort(m3);for(let T=0,M=l.length;T<M;T++){let E=l[T],F=E.color,U=E.intensity,H=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=F.r*U,h+=F.g*U,f+=F.b*U;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],U);C++}else if(E.isDirectionalLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,z=t.get(E);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=E.shadow.matrix,b++}n.directional[d]=L,d++}else if(E.isSpotLight){let L=e.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(F).multiplyScalar(U),L.distance=H,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[x]=L;let k=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,k.updateMatrices(E),E.castShadow&&y++),n.spotLightMatrix[x]=k.matrix,E.castShadow){let z=t.get(E);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,v++}x++}else if(E.isRectAreaLight){let L=e.get(E);L.color.copy(F).multiplyScalar(U),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=L,g++}else if(E.isPointLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let k=E.shadow,z=t.get(E);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=L,m++}else if(E.isHemisphereLight){let L=e.get(E);L.skyColor.copy(E.color).multiplyScalar(U),L.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==_||D.numSpotShadows!==v||D.numSpotMaps!==S||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=C,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=_,D.numSpotShadows=v,D.numSpotMaps=S,D.numLightProbes=C,n.version=p3++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function zd(i){let e=new g3(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function x3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zd(i),e.set(s,[o])):r>=a.length?(o=new zd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_3=`uniform sampler2D shadow_pass;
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
}`;function v3(i,e,t){let n=new Yi,s=new te,r=new te,a=new ut,o=new Ao({depthPacking:$f}),c=new Eo,l={},u=t.maxTextureSize,h={[Bt]:Gt,[Gt]:Bt,[st]:st},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:b3,fragmentShader:_3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let p=this.type;this.render=function(y,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let T=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==Xn&&this.type===Xn,H=p===Xn&&this.type!==Xn;for(let O=0,L=y.length;O<L;O++){let k=y[O],z=k.shadow;if(z===void 0){Oe("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();if(s.multiply(B),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,z.mapSize.y=r.y)),z.map===null||U===!0||H===!0){let Q=this.type!==Xn?{minFilter:Ht,magFilter:Ht}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,Q),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let X=z.getViewportCount();for(let Q=0;Q<X;Q++){let se=z.getViewport(Q);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),F.viewport(a),z.updateMatrices(k,Q),n=z.getFrustum(),v(C,D,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===Xn&&b(z,D),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,M,E)};function b(y,C){let D=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(C,null,D,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(C,null,D,d,x,null)}function _(y,C,D,T){let M=null,E=D.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)M=E;else if(M=D.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=M.uuid,U=C.uuid,H=l[F];H===void 0&&(H={},l[F]=H);let O=H[U];O===void 0&&(O=M.clone(),H[U]=O,C.addEventListener("dispose",S)),M=O}if(M.visible=C.visible,M.wireframe=C.wireframe,T===Xn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=D}return M}function v(y,C,D,T,M){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===Xn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,y.matrixWorld);let U=e.update(y),H=y.material;if(Array.isArray(H)){let O=U.groups;for(let L=0,k=O.length;L<k;L++){let z=O[L],B=H[z.materialIndex];if(B&&B.visible){let X=_(y,B,T,M);y.onBeforeShadow(i,y,C,D,U,X,z),i.renderBufferDirect(D,null,U,X,y,z),y.onAfterShadow(i,y,C,D,U,X,z)}}}else if(H.visible){let O=_(y,H,T,M);y.onBeforeShadow(i,y,C,D,U,O,null),i.renderBufferDirect(D,null,U,O,y,null),y.onAfterShadow(i,y,C,D,U,O,null)}}let F=y.children;for(let U=0,H=F.length;U<H;U++)v(F[U],C,D,T,M)}function S(y){y.target.removeEventListener("dispose",S);for(let D in l){let T=l[D],M=y.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var y3={[Uo]:Oo,[Bo]:Ho,[ko]:Vo,[Hi]:zo,[Oo]:Uo,[Ho]:Bo,[Vo]:ko,[zo]:Hi};function M3(i,e){function t(){let N=!1,ve=new ut,pe=null,me=new ut(0,0,0,0);return{setMask:function(ce){pe!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){N=ce},setClear:function(ce,$,Pe,Ke,yt){yt===!0&&(ce*=Ke,$*=Ke,Pe*=Ke),ve.set(ce,$,Pe,Ke),me.equals(ve)===!1&&(i.clearColor(ce,$,Pe,Ke),me.copy(ve))},reset:function(){N=!1,pe=null,me.set(-1,0,0,0)}}}function n(){let N=!1,ve=!1,pe=null,me=null,ce=null;return{setReversed:function($){if(ve!==$){let Pe=e.get("EXT_clip_control");$?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ve=$;let Ke=ce;ce=null,this.setClear(Ke)}},getReversed:function(){return ve},setTest:function($){$?J(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function($){pe!==$&&!N&&(i.depthMask($),pe=$)},setFunc:function($){if(ve&&($=y3[$]),me!==$){switch($){case Uo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=$}},setLocked:function($){N=$},setClear:function($){ce!==$&&(ve&&($=1-$),i.clearDepth($),ce=$)},reset:function(){N=!1,pe=null,me=null,ce=null,ve=!1}}}function s(){let N=!1,ve=null,pe=null,me=null,ce=null,$=null,Pe=null,Ke=null,yt=null;return{setTest:function(pt){N||(pt?J(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(pt){ve!==pt&&!N&&(i.stencilMask(pt),ve=pt)},setFunc:function(pt,Un,An){(pe!==pt||me!==Un||ce!==An)&&(i.stencilFunc(pt,Un,An),pe=pt,me=Un,ce=An)},setOp:function(pt,Un,An){($!==pt||Pe!==Un||Ke!==An)&&(i.stencilOp(pt,Un,An),$=pt,Pe=Un,Ke=An)},setLocked:function(pt){N=pt},setClear:function(pt){yt!==pt&&(i.clearStencil(pt),yt=pt)},reset:function(){N=!1,ve=null,pe=null,me=null,ce=null,$=null,Pe=null,Ke=null,yt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,S=null,y=null,C=new be(0,0,0),D=0,T=!1,M=null,E=null,F=null,U=null,H=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=k>=2);let B=null,X={},Q=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),he=new ut().fromArray(Q),Ne=new ut().fromArray(se);function Fe(N,ve,pe,me){let ce=new Uint8Array(4),$=i.createTexture();i.bindTexture(N,$),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<pe;Pe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ve+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return $}let Y={};Y[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Hi),ee(!1),ae(Kl),J(i.CULL_FACE),ne(qn);function J(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function xe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Re(N,ve){return h[N]!==ve?(i.bindFramebuffer(N,ve),h[N]=ve,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ae(N,ve){let pe=d,me=!1;if(N){pe=f.get(ve),pe===void 0&&(pe=[],f.set(ve,pe));let ce=N.textures;if(pe.length!==ce.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Pe=ce.length;$<Pe;$++)pe[$]=i.COLOR_ATTACHMENT0+$;pe.length=ce.length,me=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,me=!0);me&&i.drawBuffers(pe)}function Ve(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let at={[Si]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};at[Af]=i.MIN,at[Ef]=i.MAX;let Ce={[Cf]:i.ZERO,[Rf]:i.ONE,[Pf]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(N,ve,pe,me,ce,$,Pe,Ke,yt,pt){if(N===qn){x===!0&&(xe(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),N!==Sf){if(N!==g||pt!==T){if((p!==Si||v!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,v=Si),pt)switch(N){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",N);break}else switch(N){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",N);break}b=null,_=null,S=null,y=null,C.set(0,0,0),D=0,g=N,T=pt}return}ce=ce||ve,$=$||pe,Pe=Pe||me,(ve!==p||ce!==v)&&(i.blendEquationSeparate(at[ve],at[ce]),p=ve,v=ce),(pe!==b||me!==_||$!==S||Pe!==y)&&(i.blendFuncSeparate(Ce[pe],Ce[me],Ce[$],Ce[Pe]),b=pe,_=me,S=$,y=Pe),(Ke.equals(C)===!1||yt!==D)&&(i.blendColor(Ke.r,Ke.g,Ke.b,yt),C.copy(Ke),D=yt),g=N,T=!1}function I(N,ve){N.side===st?xe(i.CULL_FACE):J(i.CULL_FACE);let pe=N.side===Gt;ve&&(pe=!pe),ee(pe),N.blending===ri&&N.transparent===!1?ne(qn):ne(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function ae(N){N!==vf?(J(i.CULL_FACE),N!==E&&(N===Kl?i.cullFace(i.BACK):N===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),E=N}function le(N){N!==F&&(L&&i.lineWidth(N),F=N)}function oe(N,ve,pe){N?(J(i.POLYGON_OFFSET_FILL),(U!==ve||H!==pe)&&(i.polygonOffset(ve,pe),U=ve,H=pe)):xe(i.POLYGON_OFFSET_FILL)}function we(N){N?J(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function de(N){N===void 0&&(N=i.TEXTURE0+O-1),B!==N&&(i.activeTexture(N),B=N)}function Me(N,ve,pe){pe===void 0&&(B===null?pe=i.TEXTURE0+O-1:pe=B);let me=X[pe];me===void 0&&(me={type:void 0,texture:void 0},X[pe]=me),(me.type!==N||me.texture!==ve)&&(B!==pe&&(i.activeTexture(pe),B=pe),i.bindTexture(N,ve||Y[N]),me.type=N,me.texture=ve)}function R(){let N=X[B];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ie(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ge(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ke(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function De(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function re(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function fe(N){he.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),he.copy(N))}function qe(N){Ne.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ne.copy(N))}function Ge(N,ve){let pe=l.get(ve);pe===void 0&&(pe=new WeakMap,l.set(ve,pe));let me=pe.get(N);me===void 0&&(me=i.getUniformBlockIndex(ve,N.name),pe.set(N,me))}function Te(N,ve){let me=l.get(ve).get(N);c.get(ve)!==me&&(i.uniformBlockBinding(ve,me,N.__bindingPointIndex),c.set(ve,me))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,X={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,S=null,y=null,C=new be(0,0,0),D=0,T=!1,M=null,E=null,F=null,U=null,H=null,he.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:xe,bindFramebuffer:Re,drawBuffers:Ae,useProgram:Ve,setBlending:ne,setMaterial:I,setFlipSided:ee,setCullFace:ae,setLineWidth:le,setPolygonOffset:oe,setScissorTest:we,activeTexture:de,bindTexture:Me,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:De,texImage3D:re,updateUBOMapping:Ge,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:ke,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ue,scissor:fe,viewport:qe,reset:Ye}}function S3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return d?new OffscreenCanvas(R,w):Vs("canvas")}function x(R,w,W){let K=1,ie=Me(R);if((ie.width>W||ie.height>W)&&(K=W/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(K*ie.width),Ue=Math.floor(K*ie.height);h===void 0&&(h=m(Z,Ue));let ge=w?m(Z,Ue):h;return ge.width=Z,ge.height=Ue,ge.getContext("2d").drawImage(R,0,0,Z,Ue),Oe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Ue+")."),ge}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,w,W,K,ie=!1){if(R!==null){if(i[R]!==void 0)return i[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===i.RED&&(W===i.FLOAT&&(Z=i.R32F),W===i.HALF_FLOAT&&(Z=i.R16F),W===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.R8UI),W===i.UNSIGNED_SHORT&&(Z=i.R16UI),W===i.UNSIGNED_INT&&(Z=i.R32UI),W===i.BYTE&&(Z=i.R8I),W===i.SHORT&&(Z=i.R16I),W===i.INT&&(Z=i.R32I)),w===i.RG&&(W===i.FLOAT&&(Z=i.RG32F),W===i.HALF_FLOAT&&(Z=i.RG16F),W===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RG8UI),W===i.UNSIGNED_SHORT&&(Z=i.RG16UI),W===i.UNSIGNED_INT&&(Z=i.RG32UI),W===i.BYTE&&(Z=i.RG8I),W===i.SHORT&&(Z=i.RG16I),W===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),W===i.UNSIGNED_INT&&(Z=i.RGB32UI),W===i.BYTE&&(Z=i.RGB8I),W===i.SHORT&&(Z=i.RGB16I),W===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),W===i.UNSIGNED_INT&&(Z=i.RGBA32UI),W===i.BYTE&&(Z=i.RGBA8I),W===i.SHORT&&(Z=i.RGBA16I),W===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let Ue=ie?Br:ct.getTransfer(K);W===i.FLOAT&&(Z=i.RGBA32F),W===i.HALF_FLOAT&&(Z=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Z=Ue===dt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,w){let W;return R?w===null||w===Pi||w===rr?W=i.DEPTH24_STENCIL8:w===Mn?W=i.DEPTH32F_STENCIL8:w===sr&&(W=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===rr?W=i.DEPTH_COMPONENT24:w===Mn?W=i.DEPTH_COMPONENT32F:w===sr&&(W=i.DEPTH_COMPONENT16),W}function S(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==Pt?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function y(R){let w=R.target;w.removeEventListener("dispose",y),D(w),w.isVideoTexture&&u.delete(w)}function C(R){let w=R.target;w.removeEventListener("dispose",C),M(w)}function D(R){let w=n.get(R);if(w.__webglInit===void 0)return;let W=R.source,K=f.get(W);if(K){let ie=K[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(R),Object.keys(K).length===0&&f.delete(W)}n.remove(R)}function T(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let W=R.source,K=f.get(W);delete K[w.__cacheKey],a.memory.textures--}function M(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ie=0;ie<w.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=R.textures;for(let K=0,ie=W.length;K<ie;K++){let Z=n.get(W[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(R)}let E=0;function F(){E=0}function U(){let R=E;return R>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function H(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function O(R,w){let W=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let K=R.image;if(K===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function L(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Y(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function k(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Y(W,R,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function z(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let B={[_n]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},X={[Ht]:i.NEAREST,[qo]:i.NEAREST_MIPMAP_NEAREST,[rs]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[ir]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Q={[td]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[cu]:i.LEQUAL,[id]:i.EQUAL,[ad]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function se(R,w){if(w.type===Mn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pt||w.magFilter===ir||w.magFilter===rs||w.magFilter===cn||w.minFilter===Pt||w.minFilter===ir||w.minFilter===rs||w.minFilter===cn)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,B[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,B[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,B[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,X[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,X[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ht||w.minFilter!==rs&&w.minFilter!==cn||w.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",y));let K=w.source,ie=f.get(K);ie===void 0&&(ie={},f.set(K,ie));let Z=H(w);if(Z!==R.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[Z].usedTimes++;let Ue=ie[R.__cacheKey];Ue!==void 0&&(ie[R.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(w)),R.__cacheKey=Z,R.__webglTexture=ie[Z].texture}return W}function Ne(R,w,W){return Math.floor(Math.floor(R/W)/w)}function Fe(R,w,W,K){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,K,w.data);else{Z.sort((re,fe)=>re.start-fe.start);let Ue=0;for(let re=1;re<Z.length;re++){let fe=Z[Ue],qe=Z[re],Ge=fe.start+fe.count,Te=Ne(qe.start,w.width,4),Ye=Ne(fe.start,w.width,4);qe.start<=Ge+1&&Te===Ye&&Ne(qe.start+qe.count-1,w.width,4)===Te?fe.count=Math.max(fe.count,qe.start+qe.count-fe.start):(++Ue,Z[Ue]=qe)}Z.length=Ue+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let re=0,fe=Z.length;re<fe;re++){let qe=Z[re],Ge=Math.floor(qe.start/4),Te=Math.ceil(qe.count/4),Ye=Ge%w.width,N=Math.floor(Ge/w.width),ve=Te,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ye,N,ve,pe,W,K,w.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Y(R,w,W){let K=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=i.TEXTURE_3D);let ie=he(R,w),Z=w.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+W);let Ue=n.get(Z);if(Z.version!==Ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let ge=ct.getPrimaries(ct.workingColorSpace),ke=w.colorSpace===pi?null:ct.getPrimaries(w.colorSpace),De=w.colorSpace===pi||ge===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let re=x(w.image,!1,s.maxTextureSize);re=de(w,re);let fe=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),Ge=_(w.internalFormat,fe,qe,w.colorSpace,w.isVideoTexture);se(K,w);let Te,Ye=w.mipmaps,N=w.isVideoTexture!==!0,ve=Ue.__version===void 0||ie===!0,pe=Z.dataReady,me=S(w,re);if(w.isDepthTexture)Ge=v(w.format===ar,w.type),ve&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ge,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ge,re.width,re.height,0,fe,qe,null));else if(w.isDataTexture)if(Ye.length>0){N&&ve&&t.texStorage2D(i.TEXTURE_2D,me,Ge,Ye[0].width,Ye[0].height);for(let ce=0,$=Ye.length;ce<$;ce++)Te=Ye[ce],N?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,fe,qe,Te.data):t.texImage2D(i.TEXTURE_2D,ce,Ge,Te.width,Te.height,0,fe,qe,Te.data);w.generateMipmaps=!1}else N?(ve&&t.texStorage2D(i.TEXTURE_2D,me,Ge,re.width,re.height),pe&&Fe(w,re,fe,qe)):t.texImage2D(i.TEXTURE_2D,0,Ge,re.width,re.height,0,fe,qe,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Ge,Ye[0].width,Ye[0].height,re.depth);for(let ce=0,$=Ye.length;ce<$;ce++)if(Te=Ye[ce],w.format!==pn)if(fe!==null)if(N){if(pe)if(w.layerUpdates.size>0){let Pe=gu(Te.width,Te.height,w.format,w.type);for(let Ke of w.layerUpdates){let yt=Te.data.subarray(Ke*Pe/Te.data.BYTES_PER_ELEMENT,(Ke+1)*Pe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ke,Te.width,Te.height,1,fe,yt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,re.depth,fe,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Ge,Te.width,Te.height,re.depth,0,Te.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,re.depth,fe,qe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Ge,Te.width,Te.height,re.depth,0,fe,qe,Te.data)}else{N&&ve&&t.texStorage2D(i.TEXTURE_2D,me,Ge,Ye[0].width,Ye[0].height);for(let ce=0,$=Ye.length;ce<$;ce++)Te=Ye[ce],w.format!==pn?fe!==null?N?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,fe,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Ge,Te.width,Te.height,0,Te.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,fe,qe,Te.data):t.texImage2D(i.TEXTURE_2D,ce,Ge,Te.width,Te.height,0,fe,qe,Te.data)}else if(w.isDataArrayTexture)if(N){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Ge,re.width,re.height,re.depth),pe)if(w.layerUpdates.size>0){let ce=gu(re.width,re.height,w.format,w.type);for(let $ of w.layerUpdates){let Pe=re.data.subarray($*ce/re.data.BYTES_PER_ELEMENT,($+1)*ce/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,re.width,re.height,1,fe,qe,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,fe,qe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,re.width,re.height,re.depth,0,fe,qe,re.data);else if(w.isData3DTexture)N?(ve&&t.texStorage3D(i.TEXTURE_3D,me,Ge,re.width,re.height,re.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,fe,qe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,re.width,re.height,re.depth,0,fe,qe,re.data);else if(w.isFramebufferTexture){if(ve)if(N)t.texStorage2D(i.TEXTURE_2D,me,Ge,re.width,re.height);else{let ce=re.width,$=re.height;for(let Pe=0;Pe<me;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ge,ce,$,0,fe,qe,null),ce>>=1,$>>=1}}else if(Ye.length>0){if(N&&ve){let ce=Me(Ye[0]);t.texStorage2D(i.TEXTURE_2D,me,Ge,ce.width,ce.height)}for(let ce=0,$=Ye.length;ce<$;ce++)Te=Ye[ce],N?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,fe,qe,Te):t.texImage2D(i.TEXTURE_2D,ce,Ge,fe,qe,Te);w.generateMipmaps=!1}else if(N){if(ve){let ce=Me(re);t.texStorage2D(i.TEXTURE_2D,me,Ge,ce.width,ce.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,qe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ge,fe,qe,re);g(w)&&p(K),Ue.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function J(R,w,W){if(w.image.length!==6)return;let K=he(R,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let Z=n.get(ie);if(ie.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+W);let Ue=ct.getPrimaries(ct.workingColorSpace),ge=w.colorSpace===pi?null:ct.getPrimaries(w.colorSpace),ke=w.colorSpace===pi||Ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let $=0;$<6;$++)!De&&!re?fe[$]=x(w.image[$],!0,s.maxCubemapSize):fe[$]=re?w.image[$].image:w.image[$],fe[$]=de(w,fe[$]);let qe=fe[0],Ge=r.convert(w.format,w.colorSpace),Te=r.convert(w.type),Ye=_(w.internalFormat,Ge,Te,w.colorSpace),N=w.isVideoTexture!==!0,ve=Z.__version===void 0||K===!0,pe=ie.dataReady,me=S(w,qe);se(i.TEXTURE_CUBE_MAP,w);let ce;if(De){N&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,qe.width,qe.height);for(let $=0;$<6;$++){ce=fe[$].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let Ke=ce[Pe];w.format!==pn?Ge!==null?N?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe,0,0,Ke.width,Ke.height,Ge,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe,Ye,Ke.width,Ke.height,0,Ke.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe,0,0,Ke.width,Ke.height,Ge,Te,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe,Ye,Ke.width,Ke.height,0,Ge,Te,Ke.data)}}}else{if(ce=w.mipmaps,N&&ve){ce.length>0&&me++;let $=Me(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,$.width,$.height)}for(let $=0;$<6;$++)if(re){N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,fe[$].width,fe[$].height,Ge,Te,fe[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,fe[$].width,fe[$].height,0,Ge,Te,fe[$].data);for(let Pe=0;Pe<ce.length;Pe++){let yt=ce[Pe].image[$].image;N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe+1,0,0,yt.width,yt.height,Ge,Te,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe+1,Ye,yt.width,yt.height,0,Ge,Te,yt.data)}}else{N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ge,Te,fe[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,Ge,Te,fe[$]);for(let Pe=0;Pe<ce.length;Pe++){let Ke=ce[Pe];N?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe+1,0,0,Ge,Te,Ke.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe+1,Ye,Ge,Te,Ke.image[$])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),Z.__version=ie.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xe(R,w,W,K,ie,Z){let Ue=r.convert(W.format,W.colorSpace),ge=r.convert(W.type),ke=_(W.internalFormat,Ue,ge,W.colorSpace),De=n.get(w),re=n.get(W);if(re.__renderTarget=w,!De.__hasExternalTextures){let fe=Math.max(1,w.width>>Z),qe=Math.max(1,w.height>>Z);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,ke,fe,qe,w.depth,0,Ue,ge,null):t.texImage2D(ie,Z,ke,fe,qe,0,Ue,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),oe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ie,re.__webglTexture,0,le(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ie,re.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let K=w.depthTexture,ie=K&&K.isDepthTexture?K.type:null,Z=v(w.stencilBuffer,ie),Ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=le(w);oe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Z,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,R)}else{let K=w.textures;for(let ie=0;ie<K.length;ie++){let Z=K[ie],Ue=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),ke=_(Z.internalFormat,Ue,ge,Z.colorSpace),De=le(w);W&&oe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ke,w.width,w.height):oe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ke,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ke,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let ie=K.__webglTexture,Z=le(w);if(w.depthTexture.format===Hs)oe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(w.depthTexture.format===ar)oe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ve(R){let w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=R.texture.mipmaps;K&&K.length>0?Ae(w.__webglFramebuffer[0],R):Ae(w.__webglFramebuffer,R)}else if(W){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=i.createRenderbuffer(),Re(w.__webglDepthbuffer[K],R,!1);else{let ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Z)}}else{let K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Re(w.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(R,w,W){let K=n.get(R);w!==void 0&&xe(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ve(R)}function Ce(R){let w=R.texture,W=n.get(R),K=n.get(w);R.addEventListener("dispose",C);let ie=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ue=ie.length>1;if(Ue||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=w.version,a.memory.textures++),Z){W.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[ge]=[];for(let ke=0;ke<w.mipmaps.length;ke++)W.__webglFramebuffer[ge][ke]=i.createFramebuffer()}else W.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)W.__webglFramebuffer[ge]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ge=0,ke=ie.length;ge<ke;ge++){let De=n.get(ie[ge]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&oe(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let ke=ie[ge];W.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ge]);let De=r.convert(ke.format,ke.colorSpace),re=r.convert(ke.type),fe=_(ke.internalFormat,De,re,ke.colorSpace,R.isXRRenderTarget===!0),qe=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,fe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,W.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let ke=0;ke<w.mipmaps.length;ke++)xe(W.__webglFramebuffer[ge][ke],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke);else xe(W.__webglFramebuffer[ge],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,ke=ie.length;ge<ke;ge++){let De=ie[ge],re=n.get(De),fe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,re.__webglTexture),se(fe,De),xe(W.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+ge,fe,0),g(De)&&p(fe)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,K.__webglTexture),se(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let ke=0;ke<w.mipmaps.length;ke++)xe(W.__webglFramebuffer[ke],R,w,i.COLOR_ATTACHMENT0,ge,ke);else xe(W.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ge,0);g(w)&&p(ge),t.unbindTexture()}R.depthBuffer&&Ve(R)}function ne(R){let w=R.textures;for(let W=0,K=w.length;W<K;W++){let ie=w[W];if(g(ie)){let Z=b(R),Ue=n.get(ie).__webglTexture;t.bindTexture(Z,Ue),p(Z),t.unbindTexture()}}}let I=[],ee=[];function ae(R){if(R.samples>0){if(oe(R)===!1){let w=R.textures,W=R.width,K=R.height,ie=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(R),ge=w.length>1;if(ge)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let ke=R.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<w.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let re=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,ie,i.NEAREST),c===!0&&(I.length=0,ee.length=0,I.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(I.push(Z),ee.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let re=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function oe(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function de(R,w){let W=R.colorSpace,K=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Vt&&W!==pi&&(ct.getTransfer(W)===dt?(K!==pn||ie!==Dn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),w}function Me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=at,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=oe}function T3(i,e){function t(n,s=pi){let r,a=ct.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===nu)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===au)return i.RGB;if(n===pn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===ar)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Jo)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===ba||n===_a||n===va||n===ya)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===bc||n===_c||n===vc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===Ec||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A3=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:w3,fragmentShader:A3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Cu,p={},b=t.getContextAttributes(),_=null,v=null,S=[],y=[],C=new te,D=null,T=new Et;T.viewport=new ut;let M=new Et;M.viewport=new ut;let E=[T,M],F=new Fo,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=S[Y];return J===void 0&&(J=new qs,S[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=S[Y];return J===void 0&&(J=new qs,S[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=S[Y];return J===void 0&&(J=new qs,S[Y]=J),J.getHandSpace()};function O(Y){let J=y.indexOf(Y.inputSource);if(J===-1)return;let xe=S[J];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,l||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<S.length;Y++){let J=y[Y];J!==null&&(y[Y]=null,S[Y].disconnect(J))}U=null,H=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(_),d=null,f=null,h=null,s=null,v=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Re=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?ar:Hs,Re=b.stencil?rr:Pi);let Ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ln(f.textureWidth,f.textureHeight,{format:pn,type:Dn,depthTexture:new Jr(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ln(d.framebufferWidth,d.framebufferHeight,{format:pn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Y){for(let J=0;J<Y.removed.length;J++){let xe=Y.removed[J],Re=y.indexOf(xe);Re>=0&&(y[Re]=null,S[Re].disconnect(xe))}for(let J=0;J<Y.added.length;J++){let xe=Y.added[J],Re=y.indexOf(xe);if(Re===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=y.length){y.push(xe),Re=Ve;break}else if(y[Ve]===null){y[Ve]=xe,Re=Ve;break}if(Re===-1)break}let Ae=S[Re];Ae&&Ae.connect(xe)}}let z=new P,B=new P;function X(Y,J,xe){z.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(xe.matrixWorld);let Re=z.distanceTo(B),Ae=J.projectionMatrix.elements,Ve=xe.projectionMatrix.elements,at=Ae[14]/(Ae[10]-1),Ce=Ae[14]/(Ae[10]+1),ne=(Ae[9]+1)/Ae[5],I=(Ae[9]-1)/Ae[5],ee=(Ae[8]-1)/Ae[0],ae=(Ve[8]+1)/Ve[0],le=at*ee,oe=at*ae,we=Re/(-ee+ae),de=we*-ee;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(de),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Me=at+we,R=Ce+we,w=le-de,W=oe+(Re-de),K=ne*Ce/R*Me,ie=I*Ce/R*Me;Y.projectionMatrix.makePerspective(w,W,K,ie,Me,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,xe=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),F.near=M.near=T.near=J,F.far=M.far=T.far=xe,(U!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,H=F.far),F.layers.mask=Y.layers.mask|6,T.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Re=Y.parent,Ae=F.cameras;Q(F,Re);for(let Ve=0;Ve<Ae.length;Ve++)Q(Ae[Ve],Re);Ae.length===2?X(F,T,M):F.projectionMatrix.copy(T.projectionMatrix),se(Y,F,Re)};function se(Y,J,xe){xe===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Wi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let he=null;function Ne(Y,J){if(u=J.getViewerPose(l||a),m=J,u!==null){let xe=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Re=!1;xe.length!==F.cameras.length&&(F.cameras.length=0,Re=!0);for(let Ce=0;Ce<xe.length;Ce++){let ne=xe[Ce],I=null;if(d!==null)I=d.getViewport(ne);else{let ae=h.getViewSubImage(f,ne);I=ae.viewport,Ce===0&&(e.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(v))}let ee=E[Ce];ee===void 0&&(ee=new Et,ee.layers.enable(Ce),ee.viewport=new ut,E[Ce]=ee),ee.matrix.fromArray(ne.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(I.x,I.y,I.width,I.height),Ce===0&&(F.matrix.copy(ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Re===!0&&F.cameras.push(ee)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ce=h.getDepthInformation(xe[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<xe.length;Ce++){let ne=xe[Ce].camera;if(ne){let I=p[ne];I||(I=new $r,p[ne]=I);let ee=h.getCameraImage(ne);I.sourceTexture=ee}}}}for(let xe=0;xe<S.length;xe++){let Re=y[xe],Ae=S[xe];Re!==null&&Ae!==void 0&&Ae.update(Re,J,l||a)}he&&he(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let Fe=new Hd;Fe.setAnimationLoop(Ne),this.setAnimationLoop=function(Y){he=Y},this.dispose=function(){}}},ls=new vn,E3=new Le;function C3(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,b,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,ls.copy(v),ls.x*=-1,ls.y*=-1,ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),g.envMapRotation.value.setFromMatrix4(E3.makeRotationFromEuler(ls)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R3(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function l(b,_){let v=s[b.id];v===void 0&&(m(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(b,S);let y=e.render.frame;r[b.id]!==y&&(f(b),r[b.id]=y)}function u(b){let _=h();b.__bindingPointIndex=_;let v=i.createBuffer(),S=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,C=v.length;y<C;y++){let D=Array.isArray(v[y])?v[y]:[v[y]];for(let T=0,M=D.length;T<M;T++){let E=D[T];if(d(E,y,T,S)===!0){let F=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],H=0;for(let O=0;O<U.length;O++){let L=U[O],k=x(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,F+H,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,H),H+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,v,S){let y=b.value,C=_+"_"+v;if(S[C]===void 0)return typeof y=="number"||typeof y=="boolean"?S[C]=y:S[C]=y.clone(),!0;{let D=S[C];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return S[C]=y,!0}else if(D.equals(y)===!1)return D.copy(y),!0}return!1}function m(b){let _=b.uniforms,v=0,S=16;for(let C=0,D=_.length;C<D;C++){let T=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,E=T.length;M<E;M++){let F=T[M],U=Array.isArray(F.value)?F.value:[F.value];for(let H=0,O=U.length;H<O;H++){let L=U[H],k=x(L),z=v%S,B=z%k.boundary,X=z+B;v+=B,X!==0&&S-X<k.storage&&(v+=S-X),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=k.storage}}}let y=v%S;return y>0&&(v+=S-y),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Oe("WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var P3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),mi=null;function I3(){return mi===null&&(mi=new oi(P3,32,32,Jo,as),mi.minFilter=Pt,mi.magFilter=Pt,mi.wrapS=xn,mi.wrapT=xn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Lc=class{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([ec,$o,Qo]),x=new Set([Dn,Pi,sr,rr,Yo,Zo]),g=new Uint32Array(4),p=new Int32Array(4),b=null,_=null,v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=lt;let D=0,T=0,M=null,E=-1,F=null,U=new ut,H=new ut,O=null,L=new be(0),k=0,z=t.width,B=t.height,X=1,Q=null,se=null,he=new ut(0,0,z,B),Ne=new ut(0,0,z,B),Fe=!1,Y=new Yi,J=!1,xe=!1,Re=new Le,Ae=new P,Ve=new ut,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function ne(){return M===null?X:1}let I=n;function ee(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${No}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),I===null){let V="webgl2";if(I=ee(V,A),I===null)throw ee(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let ae,le,oe,we,de,Me,R,w,W,K,ie,Z,Ue,ge,ke,De,re,fe,qe,Ge,Te,Ye,N,ve;function pe(){ae=new jx(I),ae.init(),Ye=new T3(I,ae),le=new Bx(I,ae,e,Ye),oe=new M3(I,ae),le.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),we=new Kx(I),de=new l3,Me=new S3(I,ae,oe,de,le,Ye,we),R=new zx(y),w=new qx(y),W=new e1(I),N=new Ux(I,W),K=new Yx(I,W,we,N),ie=new Jx(I,K,W,we),qe=new Qx(I,le,Me),De=new kx(de),Z=new c3(y,R,w,ae,le,N,De),Ue=new C3(y,de),ge=new h3,ke=new x3(ae),fe=new Nx(y,R,w,oe,ie,d,c),re=new v3(y,ie,le),ve=new R3(I,we,le,oe),Ge=new Ox(I,ae,we),Te=new Zx(I,ae,we),we.programs=Z.programs,y.capabilities=le,y.extensions=ae,y.properties=de,y.renderLists=ge,y.shadowMap=re,y.state=oe,y.info=we}pe();let me=new Ru(y,I);this.xr=me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(z,B,!1))},this.getSize=function(A){return A.set(z,B)},this.setSize=function(A,V,q=!0){if(me.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,B=V,t.width=Math.floor(A*X),t.height=Math.floor(V*X),q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(z*X,B*X).floor()},this.setDrawingBufferSize=function(A,V,q){z=A,B=V,X=q,t.width=Math.floor(A*q),t.height=Math.floor(V*q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,V,q,j){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,V,q,j),oe.viewport(U.copy(he).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(Ne)},this.setScissor=function(A,V,q,j){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,V,q,j),oe.scissor(H.copy(Ne).multiplyScalar(X).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){oe.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,q=!0){let j=0;if(A){let G=!1;if(M!==null){let ue=M.texture.format;G=m.has(ue)}if(G){let ue=M.texture.type,Se=x.has(ue),Ie=fe.getClearColor(),Ee=fe.getClearAlpha(),We=Ie.r,je=Ie.g,ze=Ie.b;Se?(g[0]=We,g[1]=je,g[2]=ze,g[3]=Ee,I.clearBufferuiv(I.COLOR,0,g)):(p[0]=We,p[1]=je,p[2]=ze,p[3]=Ee,I.clearBufferiv(I.COLOR,0,p))}else j|=I.COLOR_BUFFER_BIT}V&&(j|=I.DEPTH_BUFFER_BIT),q&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),fe.dispose(),ge.dispose(),ke.dispose(),de.dispose(),R.dispose(),w.dispose(),ie.dispose(),N.dispose(),ve.dispose(),Z.dispose(),me.dispose(),me.removeEventListener("sessionstart",Th),me.removeEventListener("sessionend",wh),Fi.stop()};function ce(A){A.preventDefault(),zr("WebGLRenderer: Context Lost."),C=!0}function $(){zr("WebGLRenderer: Context Restored."),C=!1;let A=we.autoReset,V=re.enabled,q=re.autoUpdate,j=re.needsUpdate,G=re.type;pe(),we.autoReset=A,re.enabled=V,re.autoUpdate=q,re.needsUpdate=j,re.type=G}function Pe(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){let V=A.target;V.removeEventListener("dispose",Ke),yt(V)}function yt(A){pt(A),de.remove(A)}function pt(A){let V=de.get(A).programs;V!==void 0&&(V.forEach(function(q){Z.releaseProgram(q)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,q,j,G,ue){V===null&&(V=at);let Se=G.isMesh&&G.matrixWorld.determinant()<0,Ie=yp(A,V,q,j,G);oe.setMaterial(j,Se);let Ee=q.index,We=1;if(j.wireframe===!0){if(Ee=K.getWireframeAttribute(q),Ee===void 0)return;We=2}let je=q.drawRange,ze=q.attributes.position,ot=je.start*We,mt=(je.start+je.count)*We;ue!==null&&(ot=Math.max(ot,ue.start*We),mt=Math.min(mt,(ue.start+ue.count)*We)),Ee!==null?(ot=Math.max(ot,0),mt=Math.min(mt,Ee.count)):ze!=null&&(ot=Math.max(ot,0),mt=Math.min(mt,ze.count));let wt=mt-ot;if(wt<0||wt===1/0)return;N.setup(G,j,Ie,q,Ee);let At,gt=Ge;if(Ee!==null&&(At=W.get(Ee),gt=Te,gt.setIndex(At)),G.isMesh)j.wireframe===!0?(oe.setLineWidth(j.wireframeLinewidth*ne()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(G.isLine){let He=j.linewidth;He===void 0&&(He=1),oe.setLineWidth(He*ne()),G.isLineSegments?gt.setMode(I.LINES):G.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else G.isPoints?gt.setMode(I.POINTS):G.isSprite&&gt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ws("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Mt=G._multiDrawCounts,ht=G._multiDrawCount,ln=Ee?W.get(Ee).bytesPerElement:1,vs=de.get(j).currentProgram.getUniforms();for(let un=0;un<ht;un++)vs.setValue(I,"_gl_DrawID",un),gt.render(He[un]/ln,Mt[un])}else if(G.isInstancedMesh)gt.renderInstances(ot,wt,G.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Mt=Math.min(q.instanceCount,He);gt.renderInstances(ot,wt,Mt)}else gt.render(ot,wt)};function Un(A,V,q){A.transparent===!0&&A.side===st&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,Na(A,V,q),A.side=Bt,A.needsUpdate=!0,Na(A,V,q),A.side=st):Na(A,V,q)}this.compile=function(A,V,q=null){q===null&&(q=A),_=ke.get(q),_.init(V),S.push(_),q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights();let j=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let Ie=ue[Se];Un(Ie,q,G),j.add(Ie)}else Un(ue,q,G),j.add(ue)}),_=S.pop(),j},this.compileAsync=function(A,V,q=null){let j=this.compile(A,V,q);return new Promise(G=>{function ue(){if(j.forEach(function(Se){de.get(Se).currentProgram.isReady()&&j.delete(Se)}),j.size===0){G(A);return}setTimeout(ue,10)}ae.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let An=null;function vp(A){An&&An(A)}function Th(){Fi.stop()}function wh(){Fi.start()}let Fi=new Hd;Fi.setAnimationLoop(vp),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(A){An=A,me.setAnimationLoop(A),A===null?Fi.stop():Fi.start()},me.addEventListener("sessionstart",Th),me.addEventListener("sessionend",wh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(V),V=me.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,V,M),_=ke.get(A,S.length),_.init(V),S.push(_),Re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix(Re,In,V.reversedDepth),xe=this.localClippingEnabled,J=De.init(this.clippingPlanes,xe),b=ge.get(A,v.length),b.init(),v.push(b),me.enabled===!0&&me.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&nl(ue,V,-1/0,y.sortObjects)}nl(A,V,0,y.sortObjects),b.finish(),y.sortObjects===!0&&b.sort(Q,se),Ce=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ce&&fe.addToRenderList(b,A),this.info.render.frame++,J===!0&&De.beginShadows();let q=_.state.shadowsArray;re.render(q,A,V),J===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=b.opaque,G=b.transmissive;if(_.setupLights(),V.isArrayCamera){let ue=V.cameras;if(G.length>0)for(let Se=0,Ie=ue.length;Se<Ie;Se++){let Ee=ue[Se];Eh(j,G,A,Ee)}Ce&&fe.render(A);for(let Se=0,Ie=ue.length;Se<Ie;Se++){let Ee=ue[Se];Ah(b,A,Ee,Ee.viewport)}}else G.length>0&&Eh(j,G,A,V),Ce&&fe.render(A),Ah(b,A,V);M!==null&&T===0&&(Me.updateMultisampleRenderTarget(M),Me.updateRenderTargetMipmap(M)),A.isScene===!0&&A.onAfterRender(y,A,V),N.resetDefaultState(),E=-1,F=null,S.pop(),S.length>0?(_=S[S.length-1],J===!0&&De.setGlobalState(y.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?b=v[v.length-1]:b=null};function nl(A,V,q,j){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){j&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Re);let Se=ie.update(A),Ie=A.material;Ie.visible&&b.push(A,Se,Ie,q,Ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){let Se=ie.update(A),Ie=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ve.copy(Se.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(Re)),Array.isArray(Ie)){let Ee=Se.groups;for(let We=0,je=Ee.length;We<je;We++){let ze=Ee[We],ot=Ie[ze.materialIndex];ot&&ot.visible&&b.push(A,Se,ot,q,Ve.z,ze)}}else Ie.visible&&b.push(A,Se,Ie,q,Ve.z,null)}}let ue=A.children;for(let Se=0,Ie=ue.length;Se<Ie;Se++)nl(ue[Se],V,q,j)}function Ah(A,V,q,j){let{opaque:G,transmissive:ue,transparent:Se}=A;_.setupLightsView(q),J===!0&&De.setGlobalState(y.clippingPlanes,q),j&&oe.viewport(U.copy(j)),G.length>0&&Fa(G,V,q),ue.length>0&&Fa(ue,V,q),Se.length>0&&Fa(Se,V,q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Eh(A,V,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[j.id]===void 0&&(_.state.transmissionRenderTarget[j.id]=new Ln(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?as:Dn,minFilter:cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ue=_.state.transmissionRenderTarget[j.id],Se=j.viewport||U;ue.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Ee=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(L),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Ce&&fe.render(q);let je=y.toneMapping;y.toneMapping=di;let ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),_.setupLightsView(j),J===!0&&De.setGlobalState(y.clippingPlanes,j),Fa(A,q,j),Me.updateMultisampleRenderTarget(ue),Me.updateRenderTargetMipmap(ue),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let mt=0,wt=V.length;mt<wt;mt++){let At=V[mt],{object:gt,geometry:He,material:Mt,group:ht}=At;if(Mt.side===st&&gt.layers.test(j.layers)){let ln=Mt.side;Mt.side=Gt,Mt.needsUpdate=!0,Ch(gt,q,j,He,Mt,ht),Mt.side=ln,Mt.needsUpdate=!0,ot=!0}}ot===!0&&(Me.updateMultisampleRenderTarget(ue),Me.updateRenderTargetMipmap(ue))}y.setRenderTarget(Ie,Ee,We),y.setClearColor(L,k),ze!==void 0&&(j.viewport=ze),y.toneMapping=je}function Fa(A,V,q){let j=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ue=A.length;G<ue;G++){let Se=A[G],{object:Ie,geometry:Ee,group:We}=Se,je=Se.material;je.allowOverride===!0&&j!==null&&(je=j),Ie.layers.test(q.layers)&&Ch(Ie,V,q,Ee,je,We)}}function Ch(A,V,q,j,G,ue){A.onBeforeRender(y,V,q,j,G,ue),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(y,V,q,j,A,ue),G.transparent===!0&&G.side===st&&G.forceSinglePass===!1?(G.side=Gt,G.needsUpdate=!0,y.renderBufferDirect(q,V,j,G,A,ue),G.side=Bt,G.needsUpdate=!0,y.renderBufferDirect(q,V,j,G,A,ue),G.side=st):y.renderBufferDirect(q,V,j,G,A,ue),A.onAfterRender(y,V,q,j,G,ue)}function Na(A,V,q){V.isScene!==!0&&(V=at);let j=de.get(A),G=_.state.lights,ue=_.state.shadowsArray,Se=G.state.version,Ie=Z.getParameters(A,G.state,ue,V,q),Ee=Z.getProgramCacheKey(Ie),We=j.programs;j.environment=A.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(A.isMeshStandardMaterial?w:R).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Ke),We=new Map,j.programs=We);let je=We.get(Ee);if(je!==void 0){if(j.currentProgram===je&&j.lightsStateVersion===Se)return Ph(A,Ie),je}else Ie.uniforms=Z.getUniforms(A),A.onBeforeCompile(Ie,y),je=Z.acquireProgram(Ie,Ee),We.set(Ee,je),j.uniforms=Ie.uniforms;let ze=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=De.uniform),Ph(A,Ie),j.needsLights=Sp(A),j.lightsStateVersion=Se,j.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=je,j.uniformsList=null,je}function Rh(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=lr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Ph(A,V){let q=de.get(A);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function yp(A,V,q,j,G){V.isScene!==!0&&(V=at),Me.resetTextureUnits();let ue=V.fog,Se=j.isMeshStandardMaterial?V.environment:null,Ie=M===null?y.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Vt,Ee=(j.isMeshStandardMaterial?w:R).get(j.envMap||Se),We=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,je=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,mt=!!q.morphAttributes.color,wt=di;j.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(wt=y.toneMapping);let At=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=At!==void 0?At.length:0,He=de.get(j),Mt=_.state.lights;if(J===!0&&(xe===!0||A!==F)){let Jt=A===F&&j.id===E;De.setState(j,A,Jt)}let ht=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Mt.state.version||He.outputColorSpace!==Ie||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==Ee||j.fog===!0&&He.fog!==ue||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==De.numPlanes||He.numIntersection!==De.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==je||He.morphTargets!==ze||He.morphNormals!==ot||He.morphColors!==mt||He.toneMapping!==wt||He.morphTargetsCount!==gt)&&(ht=!0):(ht=!0,He.__version=j.version);let ln=He.currentProgram;ht===!0&&(ln=Na(j,V,G));let vs=!1,un=!1,yr=!1,St=ln.getUniforms(),nn=He.uniforms;if(oe.useProgram(ln.program)&&(vs=!0,un=!0,yr=!0),j.id!==E&&(E=j.id,un=!0),vs||F!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(I,"projectionMatrix",A.projectionMatrix),St.setValue(I,"viewMatrix",A.matrixWorldInverse);let sn=St.map.cameraPosition;sn!==void 0&&sn.setValue(I,Ae.setFromMatrixPosition(A.matrixWorld)),le.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&St.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,un=!0,yr=!0)}if(G.isSkinnedMesh){St.setOptional(I,G,"bindMatrix"),St.setOptional(I,G,"bindMatrixInverse");let Jt=G.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),St.setValue(I,"boneTexture",Jt.boneTexture,Me))}G.isBatchedMesh&&(St.setOptional(I,G,"batchingTexture"),St.setValue(I,"batchingTexture",G._matricesTexture,Me),St.setOptional(I,G,"batchingIdTexture"),St.setValue(I,"batchingIdTexture",G._indirectTexture,Me),St.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&St.setValue(I,"batchingColorTexture",G._colorsTexture,Me));let mn=q.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&qe.update(G,q,ln),(un||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,St.setValue(I,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(nn.envMap.value=Ee,nn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(nn.envMapIntensity.value=V.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=I3()),un&&(St.setValue(I,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Mp(nn,yr),ue&&j.fog===!0&&Ue.refreshFogUniforms(nn,ue),Ue.refreshMaterialUniforms(nn,j,X,B,_.state.transmissionRenderTarget[A.id]),lr.upload(I,Rh(He),nn,Me)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(lr.upload(I,Rh(He),nn,Me),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&St.setValue(I,"center",G.center),St.setValue(I,"modelViewMatrix",G.modelViewMatrix),St.setValue(I,"normalMatrix",G.normalMatrix),St.setValue(I,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Jt=j.uniformsGroups;for(let sn=0,il=Jt.length;sn<il;sn++){let Ni=Jt[sn];ve.update(Ni,ln),ve.bind(Ni,ln)}}return ln}function Mp(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Sp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(A,V,q){let j=de.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),de.get(A.texture).__webglTexture=V,de.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let q=de.get(A);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let Tp=I.createFramebuffer();this.setRenderTarget=function(A,V=0,q=0){M=A,D=V,T=q;let j=!0,G=null,ue=!1,Se=!1;if(A){let Ee=de.get(A);if(Ee.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)Me.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Me.rebindTextures(A,de.get(A.texture).__webglTexture,de.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(Ee.__boundDepthTexture!==ze){if(ze!==null&&de.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Se=!0);let je=de.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[V])?G=je[V][q]:G=je[V],ue=!0):A.samples>0&&Me.useMultisampledRTT(A)===!1?G=de.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?G=je[q]:G=je,U.copy(A.viewport),H.copy(A.scissor),O=A.scissorTest}else U.copy(he).multiplyScalar(X).floor(),H.copy(Ne).multiplyScalar(X).floor(),O=Fe;if(q!==0&&(G=Tp),oe.bindFramebuffer(I.FRAMEBUFFER,G)&&j&&oe.drawBuffers(A,G),oe.viewport(U),oe.scissor(H),oe.setScissorTest(O),ue){let Ee=de.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,q)}else if(Se){let Ee=V;for(let We=0;We<A.textures.length;We++){let je=de.get(A.textures[We]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+We,je.__webglTexture,q,Ee)}}else if(A!==null&&q!==0){let Ee=de.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,q)}E=-1},this.readRenderTargetPixels=function(A,V,q,j,G,ue,Se,Ie=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){oe.bindFramebuffer(I.FRAMEBUFFER,Ee);try{let We=A.textures[Ie],je=We.format,ze=We.type;if(!le.textureFormatReadable(je)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(ze)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-j&&q>=0&&q<=A.height-G&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(V,q,j,G,Ye.convert(je),Ye.convert(ze),ue))}finally{let We=M!==null?de.get(M).__webglFramebuffer:null;oe.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,V,q,j,G,ue,Se,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(V>=0&&V<=A.width-j&&q>=0&&q<=A.height-G){oe.bindFramebuffer(I.FRAMEBUFFER,Ee);let We=A.textures[Ie],je=We.format,ze=We.type;if(!le.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.bufferData(I.PIXEL_PACK_BUFFER,ue.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(V,q,j,G,Ye.convert(je),Ye.convert(ze),0);let mt=M!==null?de.get(M).__webglFramebuffer:null;oe.bindFramebuffer(I.FRAMEBUFFER,mt);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ld(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ue),I.deleteBuffer(ot),I.deleteSync(wt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,q=0){let j=Math.pow(2,-q),G=Math.floor(A.image.width*j),ue=Math.floor(A.image.height*j),Se=V!==null?V.x:0,Ie=V!==null?V.y:0;Me.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Se,Ie,G,ue),oe.unbindTexture()};let wp=I.createFramebuffer(),Ap=I.createFramebuffer();this.copyTextureToTexture=function(A,V,q=null,j=null,G=0,ue=null){ue===null&&(G!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let Se,Ie,Ee,We,je,ze,ot,mt,wt,At=A.isCompressedTexture?A.mipmaps[ue]:A.image;if(q!==null)Se=q.max.x-q.min.x,Ie=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,je=q.min.y,ze=q.isBox3?q.min.z:0;else{let mn=Math.pow(2,-G);Se=Math.floor(At.width*mn),Ie=Math.floor(At.height*mn),A.isDataArrayTexture?Ee=At.depth:A.isData3DTexture?Ee=Math.floor(At.depth*mn):Ee=1,We=0,je=0,ze=0}j!==null?(ot=j.x,mt=j.y,wt=j.z):(ot=0,mt=0,wt=0);let gt=Ye.convert(V.format),He=Ye.convert(V.type),Mt;V.isData3DTexture?(Me.setTexture3D(V,0),Mt=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Me.setTexture2DArray(V,0),Mt=I.TEXTURE_2D_ARRAY):(Me.setTexture2D(V,0),Mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let ht=I.getParameter(I.UNPACK_ROW_LENGTH),ln=I.getParameter(I.UNPACK_IMAGE_HEIGHT),vs=I.getParameter(I.UNPACK_SKIP_PIXELS),un=I.getParameter(I.UNPACK_SKIP_ROWS),yr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,At.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,At.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze);let St=A.isDataArrayTexture||A.isData3DTexture,nn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let mn=de.get(A),Jt=de.get(V),sn=de.get(mn.__renderTarget),il=de.get(Jt.__renderTarget);oe.bindFramebuffer(I.READ_FRAMEBUFFER,sn.__webglFramebuffer),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let Ni=0;Ni<Ee;Ni++)St&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(A).__webglTexture,G,ze+Ni),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(V).__webglTexture,ue,wt+Ni)),I.blitFramebuffer(We,je,Se,Ie,ot,mt,Se,Ie,I.DEPTH_BUFFER_BIT,I.NEAREST);oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||de.has(A)){let mn=de.get(A),Jt=de.get(V);oe.bindFramebuffer(I.READ_FRAMEBUFFER,wp),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ap);for(let sn=0;sn<Ee;sn++)St?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,G,ze+sn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,G),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Jt.__webglTexture,ue,wt+sn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Jt.__webglTexture,ue),G!==0?I.blitFramebuffer(We,je,Se,Ie,ot,mt,Se,Ie,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(Mt,ue,ot,mt,wt+sn,We,je,Se,Ie):I.copyTexSubImage2D(Mt,ue,ot,mt,We,je,Se,Ie);oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Mt,ue,ot,mt,wt,Se,Ie,Ee,gt,He,At.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Mt,ue,ot,mt,wt,Se,Ie,Ee,gt,At.data):I.texSubImage3D(Mt,ue,ot,mt,wt,Se,Ie,Ee,gt,He,At):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ue,ot,mt,Se,Ie,gt,He,At.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ue,ot,mt,At.width,At.height,gt,At.data):I.texSubImage2D(I.TEXTURE_2D,ue,ot,mt,Se,Ie,gt,He,At);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ln),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vs),I.pixelStorei(I.UNPACK_SKIP_ROWS,un),I.pixelStorei(I.UNPACK_SKIP_IMAGES,yr),ue===0&&V.generateMipmaps&&I.generateMipmap(Mt),oe.unbindTexture()},this.initRenderTarget=function(A){de.get(A).__webglFramebuffer===void 0&&Me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Me.setTextureCube(A,0):A.isData3DTexture?Me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Me.setTexture2DArray(A,0):Me.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){D=0,T=0,M=null,oe.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Nc=class extends Ti{constructor(){super();let e=new kt;e.deleteAttribute("uv");let t=new $e({side:Gt}),n=new $e,s=new ts(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ei(e,n,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new ye(e,fr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ye(e,fr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new ye(e,fr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new ye(e,fr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new ye(e,fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ye(e,fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fr(i){return new ca({color:0,emissive:16777215,emissiveIntensity:i})}function Ut(i,e,t){let n=i?.geometry;if(n?.index?.count!==3*e)return!1;let s=n.index.clone(),r=s.array;for(let[a,...o]of t){let c=[];for(let h=0;h<o.length;h+=2){let f=o[h]*3,d=o[h+1]*3;if(a)for(let m=f;m<d;m++)c.push(r[m]);r.fill(0,f,d)}if(!a)continue;let l=new Qe;for(let[h,f]of Object.entries(n.attributes))l.setAttribute(h,f);let u=new ye(l.setIndex(c),a);u.name=a.name,i.add(u)}return n.setIndex(s),!0}function qd(i,e,t,n){i.fill(0,3*e,3*(e+36));for(let s=0;s<n.length-2;s++){let[r,a,o]=n.slice(s,s+3);i.set(s%2===t?[r,a,o]:[r,o,a],3*(e+s))}}function L3(i){let e=i?.geometry;if(e?.index?.count!==252*3)return;let t=new Float32Array(e.attributes.position.count*3).fill(1),n=new be(16742661);for(let s=0;s<200*3;s++)n.toArray(t,3*e.index.getX(s));e.setAttribute("color",new Xe(t,3)),i.material.vertexColors=!0}function jd(i){let e=o=>i.getObjectByName("Object_"+o);Ut(e(12),7767,[[null,1301,3235,4827,4876]]),L3(e(35));let t=e(15);if(t?.geometry.index?.count===14098*3){let o=new $e({name:"BeltRelease",color:14686493,roughness:.43});Ut(t,14098,[[o,4106,4176,7114,7184]])}let n=e(23);if(n?.geometry.index?.count===4738*3){let o=n.material;o.color.set(2634560),o.transparent=!0,o.opacity=.34,o.depthWrite=!1,o.metalness=.16,o.roughness=.18,o.side=st,o.forceSinglePass=!0,o.alphaTest=0,n.renderOrder=2}let s=e(5);if(s&&s.geometry.index.count===960){let o=new $e({name:"ShiftSteel",color:14804456,roughness:.215,metalness:.85});s.material=o,Ut(e(15),14098,[[o,1344,1400]]),Ut(e(16),13466,[[o,5188,5701,11160,11250]])}let r=e(9)?.geometry;if(r?.index.count!==34533||r.index.array[10265*3]!==9105)return;let a=r.index.clone();qd(a.array,9117,0,[9314,9313,9329,9700,9302,9701,9303,9696,9699,9695,9306,9685,9304,9684,9698,9692,9683,9682]),qd(a.array,9369,1,[8736,8734,8751,9175,8723,9176,8724,9171,9174,9170,8726,9160,8725,9161,9173,9167,9157,9158]);for(let[o,c]of[[9544,9572],[10265,10267],[10271,10279],[11162,11164],[11168,11176]])a.array.fill(0,o*3,c*3);a.array.set([9634,9632,9104,9634,9104,9107,9107,9104,9103,9107,9103,9108],9544*3),r.setIndex(a)}var D3={xjHub:`
  // All four centre caps use this inset. Keep both concentric trim rings.
  vec2 d=uv-vec2(950.,888.);
  float mask=1.-smoothstep(35.,37.5,length(d));
  vec2 clean=vec2(325.,512.)+d*.7;
 `,rim:`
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
 `};function Uc(i,e){!i.map||i.userData.plainSurface||(i.userData.plainSurface=e,i.customProgramCacheKey=()=>"plain-"+e,i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("void main() {",`
   vec4 plainSample(sampler2D atlas,vec2 coord){
    vec2 uv=coord*1024.;
    ${D3[e]}
    vec4 original=texture2D(atlas,coord);
    vec2 dx=dFdx(coord),dy=dFdy(coord);
    if(mask<=0.)return original;
    // Preserve the incoming mip footprint across the patch boundary.
    vec4 detail=textureGrad(atlas,clean/1024.,dx,dy);
    return mix(original,detail,mask);
   }
   void main() {`);for(let n of["map","roughnessmap","metalnessmap","aomap"]){let s=n+"_fragment";t.fragmentShader=t.fragmentShader.replace("#include <"+s+">",et[s].replace("texture2D(","plainSample("))}})}function Yd(i,e){let t=i.name;e==="porsche-959"&&(i.userData.garageSlot===14&&(i.material.normalMap=null),i.userData.garageSlot===16&&(i.visible=!1)),e==="bugatti-chiron"&&(t==="Engine_Logo_0"&&(i.visible=!1),t==="Engine_Silver_0"&&Ut(i,560,[[null,224,560]]),/^Wheel-.._Rims_0$/.test(t)&&Uc(i.material,"rim")),e==="lamborghini-revuelto"&&(/(^|_)Logo_/.test(t)&&(i.visible=!1),t==="Steering_wheel_Steering_wheel_0"&&Uc(i.material,"pad")),e==="jaguar-xj220"&&t==="Object_58"&&Uc(i.material,"horn"),e==="jaguar-xj220"&&t==="Object_52"&&Uc(i.material,"xjHub"),e==="pagani-zonda-c12"&&(t==="chrome_chrome_0"&&Ut(i,13870,[[null,651,733,1167,1176,6114,7636]]),t==="Plastic_plastic_0"&&Ut(i,34210,[[null,2087,2127]]))}function Zd(i=!1){let e=0,t=0,n=0,s=0;return{night:i,get metres(){return e},get waiting(){return t},get seconds(){return n},get fare(){let r=Math.floor((Math.max(0,e-1250)+1e-7)/200);return(i?105:85)+5*(r+Math.floor((t+1e-7)/60))},sample(r,a,o){let c=a-n;if(c<=0)return;n=a;let l=Math.max(0,r-s);s=r,e+=l*Math.min(1,c/o),l<=o*5/3.6+1e-10&&(t+=c)}}}var F3={A:"M0 100L18 0H32L50 100H36L33 83H17L14 100Z M20 69H30L26.5 49Q25 45 23.5 49Z",B:"M0 0H41L50 9V91L41 100H0V86H4V14H0Z M18 18Q18 14 22 14H32Q36 14 36 18V39Q36 43 32 43H22Q18 43 18 39Z M18 61Q18 57 22 57H32Q36 57 36 61V82Q36 86 32 86H22Q18 86 18 82Z",C:"M50 16L36 20Q35 14 29 14H21Q14 14 14 21V79Q14 86 21 86H29Q35 86 36 80L50 84Q46 100 29 100H21Q0 100 0 79V21Q0 0 21 0H29Q46 0 50 16Z",D:"M0 0H20C37 0 50 13 50 30V70C50 87 37 100 20 100H0Z M14 14V86H20C29 86 36 79 36 70V30C36 21 29 14 20 14Z",E:"M0 0H50V14H14V39H38V53H14V86H50V100H0Z",F:"M0 0H50V14H14V38H37V52H14V100H0Z",G:"M50 16L36 20Q35 14 29 14H21Q14 14 14 21V79Q14 86 21 86H29Q36 86 36 79V69H26V55H50V79Q50 100 29 100H21Q0 100 0 79V21Q0 0 21 0H29Q46 0 50 16Z",H:"M0 0H14V40H36V0H50V100H36V54H14V100H0Z",I:"M0 0H50V14H32V86H50V100H0V86H18V14H0Z",J:"M23 0H50V14H44V93L37 100H18C6 100 0 92 0 84C0 76 12 75 14 82Q15 86 20 86H26Q30 86 30 82V14H23Z",K:"M0 0H14V32Q14 36 17 33L34 0H50L29 40L50 100H35L21 60Q20 57 18 60L14 69V100H0Z",L:"M0 0H14V86H50V100H0Z",M:"M0 100V0H14L24 34Q25 37 26 34L36 0H50V100H36V63Q36 60 34 62L29 75H21L16 62Q14 60 14 63V100Z",N:"M0 100V0H15L34 49Q36 52 36 48V0H50V100H35L16 51Q14 48 14 52V100Z",O:"M21 0H29C41 0 50 9 50 21V79C50 91 41 100 29 100H21C9 100 0 91 0 79V21C0 9 9 0 21 0Z M21 14Q14 14 14 21V79Q14 86 21 86H29Q36 86 36 79V21Q36 14 29 14Z",P:"M0 100V0H29Q50 0 50 21V36Q50 57 29 57H14V100Z M14 14V43H29Q36 43 36 36V21Q36 14 29 14Z",Q:"M21 0H29Q49 0 49 21V77Q49 83 46 87L50 93C53 99 45 103 42 99L38 95Q34 97 29 97H21Q0 97 0 77V21Q0 0 21 0Z M14 21V40L32 64Q35 67 35 63V21Q35 14 29 14H21Q14 14 14 21Z M14 65V77Q14 83 21 83H28L16 64Q14 61 14 65Z",R:"M0 100V0H29Q50 0 50 21V36Q50 50 38 55L50 100H35L24 57H14V100Z M14 14V43H29Q36 43 36 36V21Q36 14 29 14Z",S:"M50 20L36 23V21Q36 14 29 14H21Q14 14 14 21V36Q14 43 21 43H29Q50 43 50 64V79Q50 100 29 100H21Q7 100 1 88L14 77V79Q14 86 21 86H29Q36 86 36 79V64Q36 57 29 57H21Q0 57 0 36V21Q0 0 21 0H29Q48 0 50 20Z",T:"M0 0H50V14H32V100H18V14H0Z",U:"M0 0H14V79Q14 86 21 86H29Q36 86 36 79V0H50V79Q50 100 29 100H21Q0 100 0 79Z",V:"M0 0H14L23.5 51Q25 55 26.5 51L36 0H50L32 100H18Z",W:"M0 0H14L16 33Q17 36 18 33L21 26H29L32 33Q33 36 34 33L36 0H50L45 100H31L26.5 72Q25 68 23.5 72L19 100H5Z",X:"M0 0H15L24 25Q25 28 26 25L35 0H50L33 50L50 100H35L26 75Q25 72 24 75L15 100H0L17 50Z",Y:"M0 0H15L24 25Q25 28 26 25L35 0H50L32 51V100H18V51Z",Z:"M0 0H50V15L16 84Q15 86 17 86H50V100H0V85L34 16Q35 14 33 14H0Z",1:"M18 0H32V100H18Z",2:"M0 16Q4 0 21 0H29C45 0 55 16 47.5 29L16 81Q14 86 20 86H50V100H0V89Q0 81 4 74L35 23Q39 14 29 14H21Q15 14 14 20Z",3:"M0 0H46V14L27 35Q26 37 29 37Q49 39 49 57V77C49 90 39 100 26 100S3 90 3 77C3 68 17 68 17 77C17 89 35 89 35 77V58Q35 51 28 51H7V37L26 16Q27 14 25 14H0Z",4:"M31 0H45V68H50V82H45V100H31V82H0V68Z M16 66Q15 68 17 68H31V42Q31 38 28 41Z",5:"M0 0H50V14H14V31H29Q50 31 50 52V75C50 89 39 100 25 100S0 89 0 76L14 73V75C14 90 36 90 36 75V52Q36 45 29 45H21Q15 45 14 51L0 47Z",6:"M39 1C46 -3 54 8 47 14C33 24 23 37 20 47Q18 51 25 51C39 51 50 62 50 75S39 100 25 100S0 90 0 74C0 45 15 17 39 1Z M25 64A11 11 0 1 0 25 86A11 11 0 1 0 25 64Z",7:"M0 0H50L15 100H0L30 16Q31 14 29 14H14V24H0Z",8:"M21 0H29Q50 0 50 21V30Q50 39 42 44Q50 50 50 60V79Q50 100 29 100H21Q0 100 0 79V60Q0 50 8 44Q0 39 0 30V21Q0 0 21 0Z M20 14Q14 14 14 21V30Q14 37 20 37H30Q36 37 36 30V21Q36 14 30 14Z M20 51Q14 51 14 58V79Q14 86 20 86H30Q36 86 36 79V58Q36 51 30 51Z",9:"M11 100L0 91Q22 77 30 57Q32 52 25 52C11 52 0 41 0 26S11 0 25 0S50 11 50 27Q50 72 11 100Z M25 14A11 12 0 1 0 25 38A11 12 0 1 0 25 14Z",0:"M20 0H30C42 0 50 8 50 20V80C50 92 42 100 30 100H20C8 100 0 92 0 80V20C0 8 8 0 20 0Z M20 14Q14 14 14 20V80Q14 86 20 86H30Q36 86 36 80V20Q36 14 30 14Z","-":"M0 44H12V56H0Z"},Pu=new Map;function N3(i){return Pu.has(i)||Pu.set(i,new Path2D(F3[i])),{width:i==="-"?12:50,path:Pu.get(i)}}function dr(i,e,t,n,s,r,a,o=!1){if(!/^[A-Z0-9-]+$/.test(e))return;let c=Array.from(e,N3),l=6.5,u=c.reduce((f,d)=>f+d.width+l,-l),h=Math.min(s/u,r/100);i.save(),i.translate(t-u*h/2,n-50*h),i.scale(h,h),i.fillStyle=a;for(let{width:f,path:d}of c)o&&(i.fillStyle="#0003",i.translate(0,1.35),i.fill(d,"evenodd"),i.translate(0,-1.35),i.fillStyle=a),i.fill(d,"evenodd"),i.translate(f+l,0);i.restore()}var wa=new P;function Sn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(e),wa[n]=0,wa.normalize();let l=.5*a/(a+o),u=1-wa.angleTo(i)/c;return Math.sign(wa[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Yn=class i extends kt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new P,g=.5/a;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[b+0]=Sn(x,l,"z","y",r,n),d[b+1]=1-Sn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-Sn(x,l,"z","y",r,n),d[b+1]=1-Sn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-Sn(x,l,"x","z",r,e),d[b+1]=Sn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-Sn(x,l,"x","z",r,e),d[b+1]=1-Sn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-Sn(x,l,"x","y",r,e),d[b+1]=1-Sn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=Sn(x,l,"x","y",r,e),d[b+1]=1-Sn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var pr=P,o4=new pr(0,1,0),U3=[[0,2.6,9.45],[-4.3,3.3,9.45],[-8,4.15,9.22],[-11,4.1,8.8],[-12,3.6,6.55],[-10.75,3.2,4.2],[-7.8,3.15,3.65],[-5.1,3.56,3.2],[-4,4.29,1],[-5.2,4.92,-1.4],[-8.8,4.68,-2.25],[-10.85,4.2,-3.65],[-10,3.79,-5.35],[-6.2,3.01,-5.6],[-1.6,2.6,-5.6],[3.7,2.8,-5.6],[7.5,3.3,-5.6],[10.5,3.9,-5.55],[11.7,4.51,-4],[10.5,4.95,-2.15],[6,4.96,-1.33],[2.6,4.05,-1],[.25,3.53,.65],[1,3.45,3.25],[4,4.25,4.25],[7.6,4.6,4.45],[10.5,4.15,4.9],[11.8,4.12,7],[10.2,4.12,9.25],[6.1,3.48,9.75],[3,2.9,9.5]],Kd=new Qi(U3.map(i=>new pr(...i)),!0);Kd.arcLengthDivisions=3e3;function O3(){let i=new er,e=(r,a)=>new pr(r,5.15,a+1.2),t=e(0,8.2);function n(r,a){let o=e(r,a);i.add(new $s(t,o)),t=o}function s(r,a,o,c){let l=e(o,c),u=.55228475,h=t.clone().add(new pr(r*u,0,a*u)),f=l.clone().add(new pr(a*u,0,-r*u));i.add(new Js(t,h,f,l)),t=l}return n(-8.4,8.2),s(-3.8,0,-12.2,4.4),n(-12.2,-4.4),s(0,-3.8,-8.4,-8.2),n(8.4,-8.2),s(3.8,0,12.2,-4.4),n(12.2,4.4),s(0,3.8,8.4,8.2),n(0,8.2),i}var c4=O3(),B3=[[0,8,2.2],[0,13.08,1.95],[0,18.3,1.85],[.28,22.2,1.79],[2,24.8,1.56],[6,25.6,1.54],[10.8,24.22,1.91],[12.65,20,2.65],[12.27,14.8,2.52],[12.94,10.2,2.22],[13.52,7.25,2.1],[11.83,4.82,1.84],[10.91,2.45,1.6],[10.89,.9,1.57],[10.86,-.65,1.62],[10.1,-3.3,2.1],[7,-4.65,2.65],[3,-4.6,3.18],[.8,-2.85,3.1],[.6,.7,2.75],[0,4.5,2.52]],k3=new Qi(B3.map(([i,e,t])=>new pr(i,t,e)),!0);k3.arcLengthDivisions=2400;var Qd=!1,Iu=!1,Oc=!1,mr=Kd,Lu=mr.getLength();var z3=i=>((Oc?-i:i)%1+1)%1;function Bc(i){let e=z3(i);return Iu?mr.getPoint(e):mr.getPointAt(e)}var Jd="./case-assets/driver-jack.webp";function $d(i,e){if(!e.getObjectByName("boot_paint"))return;function t(a,o,c,l){let u=new it;u.name=a,u.position.set(o,c,l),e.add(u);for(let h of[...e.children])h.name.startsWith(a+"_")&&(u.add(h),h.position.sub(u.position));return u}function n(a,o,c,l){let u=t("d"+a+"L",o,0,c),h=t("d"+a+"R",-o,0,c);return f=>{u.rotation.y=-l*f,h.rotation.y=l*f}}let s=t("boot",0,157,-179),r=V3(e,s);r(),i.userData.crossPanels={front:n("F",91,86,1.07),rear:n("B",93,-33,1.03),carrier:s,boot:a=>{s.rotation.x=1.35*a,r()}}}function V3(i,e){let t=new $e({color:1777701,metalness:.44,roughness:.38}),n=new $e({color:12043210,metalness:.85,roughness:.21}),s=new vt(1.15,1.15,1,12),r=new vt(.51,.51,1,10),a=new ci(1.64,10,7),o=new P(0,1,0),c=new P,l=[-1,1].map(u=>{let h=new ye(a,t),f=new ye(a,t),d=new ye(s,t),m=new ye(r,n);h.position.set(u*64,106,-222);let x=new P(u*60,140,-195).sub(e.position);return d.scale.y=32,i.add(h,f,d,m),()=>{h.visible=f.visible=m.visible=d.visible=e.rotation.x>.015,f.position.copy(x).applyQuaternion(e.quaternion).add(e.position),c.subVectors(f.position,h.position);let g=c.length();c.normalize(),d.quaternion.setFromUnitVectors(o,c),m.quaternion.copy(d.quaternion),d.position.copy(f.position).addScaledVector(c,-16),m.scale.y=g-31,m.position.copy(h.position).addScaledVector(c,m.scale.y/2)}});return()=>{for(let u of l)u()}}function Aa(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new It(t);return n.colorSpace=lt,n.anisotropy=4,{map:n,g:t.getContext("2d")}}var G3='"PingFang TC","Microsoft JhengHei",system-ui,sans-serif';function Wt(i,e,t,n,s,r,a="left"){i.fillStyle=r,i.textBaseline="middle",i.textAlign=a,i.font="bold "+s+"px "+G3,i.fillText(e,t,n)}function Lt(i,e,t,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()}function W3(i){let{map:e,g:t}=Aa(512,288),n=Aa(512,288).g;e.flipY=!1;let s=i.material.map;s&&(e.offset.copy(s.offset),e.repeat.copy(s.repeat),e.rotation=s.rotation,e.center.copy(s.center)),i.material.map?.dispose(),i.material.dispose(),i.material=new _t({map:e,side:st,toneMapped:!1});let r,a,o;function c(){r=mr,a=Oc;let l=Array.from({length:321},(x,g)=>Bc(g/320)),u=new Ct().setFromPoints(l),h=u.getCenter(new P),f=Math.min(454/(u.max.x-u.min.x),181/(u.max.z-u.min.z));o=x=>[256+(x.x-h.x)*f,164+(x.z-h.z)*f],Lt(n,0,0,512,288,0,"#0b1925"),n.strokeStyle="#172f40",n.lineWidth=1,n.beginPath();for(let x=-512;x<710;x+=36)n.moveTo(x,0),n.lineTo(x-160,288),n.moveTo(x,0),n.lineTo(x+160,288);n.stroke(),Lt(n,0,0,512,43,0,"#102a3d"),Wt(n,Qd?"\u57CE\u5E02\u666F\u89C0\u7DDA":Iu?"\u56DB\u5F4E\u5916\u5708":"\u5C55\u5834\u8CFD\u9053",18,22,23,"#edfcff"),Wt(n,(a?"\u53CD\u5411":"\u6B63\u5411")+"    "+(Lu/100).toFixed(2)+" km",493,22,20,"#8debd9","right"),n.beginPath(),l.forEach(x=>n.lineTo(...o(x))),n.closePath();for(let[x,g]of[["#07111a",22],["#1e847e",15],["#75ffe1",8]])n.lineWidth=g,n.strokeStyle=x,n.stroke();let[d,m]=o(l[0]);for(let x=0;x<8;x++)Lt(n,d-10+x%4*5,m-5+(x>>2)*5,5,5,0,(x+(x>>2))%2?"#fff":"#061322")}return(l,u=1)=>{(r!==mr||a!==Oc)&&c();let h=l/(Lu*10),[f,d]=o(Bc(h)),[m,x]=o(Bc(h+.001*u));t.drawImage(n.canvas,0,0),t.save(),t.translate(f,d),t.rotate(Math.atan2(x-d,m-f)),t.beginPath(),t.moveTo(19,0),t.lineTo(-13,13),t.lineTo(-8,0),t.lineTo(-13,-13),t.closePath(),t.lineWidth=6,t.strokeStyle="#08131d",t.stroke(),t.fillStyle="#ffbd3b",t.fill(),t.restore(),e.needsUpdate=!0}}function e0(i){let e=i.attributes.position,t=i.index.array,n=Uint32Array.from({length:e.count},(r,a)=>a);function s(r){for(;n[r]!==r;)r=n[r]=n[n[r]];return r}for(let r=0;r<t.length;r+=3){let a=s(t[r]);n[s(t[r+1])]=a,n[s(t[r+2])]=a}return s}function X3(i,e){let t=[],n=[];function s(o){let c=t.length/3;for(let l of o)t.push(...l);for(let l=1;l<o.length;l++,c+=2)n.push(c,c+1,c+2,c+1,c+3,c+2)}for(let o of[-1,1])s([[67.3*o,127.5,-34.3,68*o,127,-39.6],[74.4*o,112.4,-31.7,74.4*o,111.4,-36.8],[73.7*o,46.1,-20.7,73.7*o,46.1,-25.7]]);s([[-22.6,123.8,-135.5,-17.1,124.2,-135],[-21.8,123.4,-130.3,-16.2,123.4,-130.3],[-15.9,76.3,-109.1,-10.7,76.7,-108.4],[-15.3,63,-108.9,-10.3,63,-108.5]]);let r=new Qe;r.setAttribute("position",new Be(t,3)),r.setIndex(n),r.computeVertexNormals();let a=new ye(r,new $e({color:e?2631984:13702688,side:st,roughness:.8}));a.name="BeltWebbing",i.add(a)}function q3(i,e,t){let n=e.getObjectByName("frame_cabin");if(!n?.geometry.index)return;let{position:s,color:r}=n.geometry.attributes;if(!r)return;n.updateWorldMatrix(!0,!1);let a=i.matrixWorld.clone().invert().multiply(n.matrixWorld),o=new P,c=e0(n.geometry),l=new Map;for(let f=0;f<s.count;f++){o.fromBufferAttribute(s,f).applyMatrix4(a);let d=c(f);l.has(d)||l.set(d,new Ct),l.get(d).expandByPoint(o)}let u=new Set,h=new Set;for(let[f,{min:d,max:m}]of l){let x=Math.abs((d.x+m.x)/2),g=m.x-d.x,p=g>120&&d.y>141&&m.y>161,b=x>27&&x<42&&d.y>150&&d.z>9&&m.z<34&&g>27;if((p||b)&&u.add(f),t||m.y-d.y<56||g>14)continue;let _=x>69&&x<73&&d.z>-41&&m.z<-19,v=x>65&&x<69&&d.z<-131&&m.z<-96,S=x>15&&x<18&&d.z<-131&&m.z<-104;(_||v||S)&&h.add(f)}for(let f=0;f<s.count;f++){let d=c(f);if(h.has(d))r.setXYZ(f,.64,.007,.014);else if(u.has(d)){let m=Math.min(.047,r.getY(f)*.27);r.setXYZ(f,m*.91,m,m*1.1)}else{if(o.fromBufferAttribute(s,f).applyMatrix4(a),o.z>-137||o.z<-226||Math.abs(o.y-64)>.3||r.getX(f)<.05)continue;let m=r.getX(f)*.055;r.setXYZ(f,m*.96,m,m*1.07)}}r.needsUpdate=!0}var t0="\u9673 \u6CF0 \u904B",n0="JACK  CHEN";function j3(i,e,t){let n=[[86,-45.4,.4],[89,-46.2,.4],[98,-50.1,.6],[106,-55,.8],[114,-60,1.3]],s=new Zt(32,28,12,14),r=s.attributes.position;for(let u=0;u<r.count;u++){let h=-r.getX(u),f=r.getY(u)+100,d=n.findIndex(y=>y[0]>=f),[m,x,g]=n[Math.max(0,d-1)],[p,b,_]=n[d],v=(f-m)/(p-m||1),S=Kt.lerp(x,b,v)+Kt.lerp(g,_,v)*(h/16)**2;r.setXYZ(u,-39+h,f,S-1.05)}s.computeVertexNormals();let{g:a,map:o}=Aa(640,640),c=new ye(s,new $e({map:o,roughness:.56,metalness:0,alphaTest:.4,emissiveMap:o,emissive:16777215,emissiveIntensity:.13}));c.name="PassengerSeatDriverCard",i.add(c),Lt(a,0,0,640,640,28,"#17191c"),a.lineWidth=2,a.strokeStyle="#7b8083",a.setLineDash([7,6]),a.beginPath(),a.roundRect(12,12,616,616,20),a.stroke(),a.setLineDash([]),Lt(a,28,30,584,103,8,"#ac2021"),Wt(a,"\u89AA\u611B\u7684\u4E58\u5BA2  \u8ACB\u7E6B\u597D\u5B89\u5168\u5E36",320,64,36,"white","center"),Wt(a,"PLEASE FASTEN YOUR SEAT BELT",320,107,21,"white","center"),Lt(a,28,152,584,284,9,"#aeb6b3"),Lt(a,35,159,570,268,6,"#f6f2df"),Wt(a,e?"\u8A08\u7A0B\u8ECA\u99D5\u99DB\u4EBA":"\u591A\u5143\u8A08\u7A0B\u8ECA\u99D5\u99DB\u4EBA",227,207,32,"#214453"),Lt(a,230,237,336,3,1,"#677a7c"),Lt(a,57,190,147,189,3,"#d6e7ef"),Wt(a,t0,227,292,52,"#1e2b2f"),Wt(a,n0,230,354,29,"#304f59"),Wt(a,"S K Y   R U S H",229,396,19,"#637874"),t.addEventListener("load",()=>{a.drawImage(t,57,232,147,147),o.needsUpdate=!0,i.userData.redraw?.()},{once:!0});function l({text:u}){Lt(a,28,459,584,150,8,"#f6f6ee"),dr(a,u,320,534,540,111,"#991b22"),o.needsUpdate=!0}i.addEventListener("platechange",l),l(i.userData.registration)}function Y3(i,e){let t=new $e({color:1317149,roughness:.62});function n(u,h,f,d,m,x,g){let p=new ye(new Yn(d,m,x,2,g),t);p.position.set(u,h,f),i.add(p)}function s(u,h,f,d,m,x,g){let p=new ye(new Zt(x,g),new _t({map:h,toneMapped:!1}));p.name=u,p.position.set(f,d,m),p.rotation.y=Math.PI,i.add(p)}let r=Aa(540,262),a=r.g;n(-42,113.5,79,25,1.8,7,.65),n(-42,119.8,79,24,12.5,1,.5),Lt(a,0,0,540,262,8,"#fffced"),Lt(a,0,0,540,56,0,"#0f3347"),Wt(a,"SKY RUSH    \u8A08\u7A0B\u8ECA\u99D5\u99DB\u4EBA",24,30,28,"#fff"),Lt(a,15,72,166,171,6,"#d6e7ef"),Wt(a,t0,207,130,53,"#0b2439"),Wt(a,n0,210,191,31,"#406477"),Lt(a,208,220,299,7,2,"#f0ba3e"),s("DriverCard",r.map,-42,119.8,78.45,23.3,11.4),e.onload=()=>{a.drawImage(e,16,77,164,164),r.map.needsUpdate=!0,i.userData.redraw?.()};let{map:o,g:c}=Aa(640,228);n(-2,119,66,15,8,6,1),n(-2,126.2,65,24.5,9.5,5.6,1.1),s("Taximeter",o,-2,126.2,62.1,23.4,8.35),Lt(c,0,0,640,228,18,"#22282d"),Lt(c,8,8,624,147,11,"#060b0e"),Wt(c,"\u8A08\u7A0B\u8ECA\u8A08\u8CBB\u8868",26,36,22,"#dde4e9"),Wt(c,"\u91D1 \u984D",250,48,25,"#ffca65"),Wt(c,"\u5143",596,108,26,"#ffca65"),["\u7A7A\u8ECA","\u8A08\u7A0B","\u505C\u9336","\u5217\u5370","\u52A0\u6210","\u5207\u63DB"].forEach((u,h)=>{Lt(c,17+h*103,165,90,49,9,h===1?"#69efce":"#ced3d2"),Wt(c,u,62+h*103,190,25,"#121920","center")});let l="";return({metres:u,waiting:h,night:f,fare:d})=>{let m=(u/1e3).toFixed(2),x=Math.floor(h)%60,g=m+"/"+d+"/"+f+"/"+x;if(g===l)return;l=g,Lt(c,14,62,294,80,0,"#060b0e"),Wt(c,m+" km",26,84,29,"#ffeeac"),Wt(c,(f?"\u591C\u9593":"\u65E5\u9593")+"  \u4F4E\u901F "+String(x).padStart(2,"0")+" \u79D2",26,125,22,"#71efd1"),Lt(c,310,12,276,130,0,"#060b0e");let p=[63,6,91,79,102,109,125,7,127,111],b=String(d).padStart(4);for(let _=0;_<4;_++){let v=b[_]===" "?0:p[+b[_]];[[7,0,40,8],[47,6,8,46],[47,58,8,46],[7,102,40,8],[0,58,8,46],[0,6,8,46],[7,51,40,8]].forEach(([S,y,C,D],T)=>{Lt(c,315+_*68+S,23+y,C,D,4,v&1<<T?"#ffcc57":"#261e12")})}o.needsUpdate=!0}}function Z3(i,e){let t=e.getObjectByName("frame_chrome");if(!t)return;t.updateMatrix();let n=t.geometry,s=n.index.array,{position:r}=n.attributes,a=new Map,o=[],c=[],l=[],u=new be(14817308),h=new be(2237225),f=(_,v)=>{c.push(_.x,_.y,_.z),l.push(v.r,v.g,v.b)},d=_=>(a.has(_)||a.set(_,new P().fromBufferAttribute(r,_).applyMatrix4(t.matrix)),a.get(_)),m=[[11.02,12.94,65.08,67.59,-14.72,-11.06],[-13,-11.16,61.28,63.76,-18.47,-14.71],[14.08,16.03,61.8,63.7,-108.58,-104.5],[-16.04,-14.09,61.8,63.7,-108.58,-104.5]];for(let _=0;_<s.length;_+=3){let v=d(s[_]),S=Math.abs(v.x),y=S>=10.5&&S<14.4&&v.y>54&&v.y<68&&v.z>-23&&v.z<-10,C=(S>13.7&&S<17.4||v.x>4.3&&v.x<13.1)&&v.y>54&&v.y<64&&v.z>-112&&v.z<-103.9;if(!y&&!C){o.push(s[_],s[_+1],s[_+2]);continue}let D=[v,d(s[_+1]),d(s[_+2])],[T,M,E,F,U,H]=m[(y?0:2)+(v.x<0?1:0)],O=D.every(L=>L.x>=T&&L.x<=M&&L.y>=E&&L.y<=F&&L.z>=U&&L.z<=H);for(let L of D)f(L,O?u:h)}if(!c.length)return;s.set(o),n.setDrawRange(0,o.length);let x=new Yn(1.7,.62,3.55,1,.19);x.rotateX(.67).translate(5.93,62.65,-106.49);let g=new P;for(let _=0;_<x.attributes.position.count;_++)f(g.fromBufferAttribute(x.attributes.position,_),u);x.dispose();let p=new Qe;p.setAttribute("position",new Be(c,3)),p.setAttribute("color",new Be(l,3)),p.computeVertexNormals();let b=new ye(p,new $e({vertexColors:!0,side:st,roughness:.68}));b.name="BuckleTrim",i.add(b)}function K3(i,e){let t=e.getObjectByName("frame_glass");if(!t?.geometry.index)return;let n=t.geometry,s=n.attributes.position,r=n.index.array,a=new P,o=e0(n);t.updateMatrix();let c=new Set,l=[],u=[];for(let h=0;h<s.count;h++)a.fromBufferAttribute(s,h).applyMatrix4(t.matrix),a.z>26&&a.y>107&&Math.abs(a.x)<60&&c.add(o(h));for(let h=0;h<r.length;h+=3)(c.has(o(r[h]))?u:l).push(r[h],r[h+1],r[h+2]);r.set(l),r.set(u,l.length),i.userData.cabinView=h=>{i.userData.cabinTrim(h),i.dispatchEvent({type:"cabinview",inside:h}),n.setDrawRange(0,h?l.length:r.length)}}function i0(i,e,t){K3(i,e),i.userData.crossPanels?Z3(i,e):X3(i,t),q3(i,e,t);let n=e.getObjectByName("frame_nav");if(!n)return;let s=new Image;j3(i,t,s);let r=W3(n),a=t?Y3(i,s):null;s.src=Jd,r(0),a?.(Zd());let o=-1;i.userData.resetCabin=c=>{o=-1,r(0),a?.(c)},i.userData.updateCabin=(c,l,u,h)=>{!u||l-o<.1&&!c.finish||(o=l,r(c.s,c.direction),a?.(h))}}var s0={Uber:{viewBox:"0 0 926.906 321.777",paths:["M53.328,229.809c3.917,10.395,9.34,19.283,16.27,26.664c6.93,7.382,15.14,13.031,24.63,16.948   c9.491,3.917,19.81,5.875,30.958,5.875c10.847,0,21.015-2.034,30.506-6.102s17.776-9.792,24.856-17.173   c7.08-7.382,12.579-16.194,16.496-26.438c3.917-10.244,5.875-21.692,5.875-34.347V0h47.453v316.354h-47.001v-29.376   c-10.545,11.147-22.974,19.734-37.285,25.761c-14.312,6.025-29.752,9.038-46.323,9.038c-16.873,0-32.615-2.938-47.228-8.813   c-14.612-5.875-27.267-14.235-37.962-25.082S15.441,264.006,9.265,248.79C3.088,233.575,0,216.628,0,197.947V0h47.453v195.236   C47.453,207.891,49.411,219.414,53.328,229.809z","M332.168,0v115.243c10.545-10.545,22.748-18.905,36.607-25.082s28.924-9.265,45.193-9.265   c16.873,0,32.689,3.163,47.453,9.49c14.763,6.327,27.567,14.914,38.414,25.761s19.434,23.651,25.761,38.414   c6.327,14.764,9.49,30.431,9.49,47.002c0,16.57-3.163,32.162-9.49,46.774c-6.327,14.613-14.914,27.343-25.761,38.188   c-10.847,10.847-23.651,19.434-38.414,25.761c-14.764,6.327-30.581,9.49-47.453,9.49c-16.27,0-31.409-3.088-45.419-9.265   c-14.01-6.176-26.288-14.537-36.833-25.082v28.924h-45.193V0H332.168z M337.365,232.746c4.067,9.642,9.717,18.078,16.948,25.309   c7.231,7.231,15.667,12.956,25.308,17.174c9.642,4.218,20.036,6.327,31.184,6.327c10.847,0,21.09-2.109,30.731-6.327   s18.001-9.942,25.083-17.174c7.08-7.23,12.729-15.667,16.947-25.309c4.218-9.641,6.327-20.035,6.327-31.183   c0-11.148-2.109-21.618-6.327-31.41s-9.867-18.303-16.947-25.534c-7.081-7.23-15.441-12.88-25.083-16.947   s-19.885-6.102-30.731-6.102c-10.846,0-21.09,2.034-30.731,6.102s-18.077,9.717-25.309,16.947   c-7.23,7.231-12.955,15.742-17.173,25.534c-4.218,9.792-6.327,20.262-6.327,31.41C331.264,212.711,333.298,223.105,337.365,232.746   z","M560.842,155.014c6.025-14.462,14.312-27.191,24.856-38.188s23.049-19.659,37.511-25.986   s30.129-9.49,47.001-9.49c16.571,0,31.937,3.013,46.098,9.038c14.16,6.026,26.362,14.387,36.606,25.083   c10.244,10.695,18.229,23.35,23.952,37.962c5.725,14.613,8.587,30.506,8.587,47.68v14.914H597.901   c1.507,9.34,4.52,18.002,9.039,25.985c4.52,7.984,10.168,14.914,16.947,20.789c6.779,5.876,14.462,10.471,23.049,13.784   c8.587,3.314,17.7,4.972,27.342,4.972c27.418,0,49.563-11.299,66.435-33.896l32.991,24.404   c-11.449,15.366-25.609,27.418-42.481,36.155c-16.873,8.737-35.854,13.106-56.944,13.106c-17.174,0-33.217-3.014-48.131-9.039   s-27.869-14.462-38.866-25.309s-19.659-23.576-25.986-38.188s-9.491-30.506-9.491-47.679   C551.803,184.842,554.817,169.476,560.842,155.014z M624.339,137.162c-12.805,10.696-21.316,24.932-25.534,42.708h140.552   c-3.917-17.776-12.278-32.012-25.083-42.708c-12.805-10.695-27.794-16.043-44.967-16.043   C652.133,121.119,637.144,126.467,624.339,137.162z","M870.866,142.359c-9.641,10.545-14.462,24.856-14.462,42.934v131.062h-45.646V85.868h45.193v28.472   c5.725-9.34,13.182-16.722,22.371-22.145c9.189-5.424,20.111-8.136,32.766-8.136h15.817v42.482h-18.981   C892.86,126.542,880.507,131.814,870.866,142.359z"]},"55688":{viewBox:"0 0 545 113",paths:["M71.6356 22.8178H85.4841H90.6923C100.836 22.8178 109.719 16.0046 112.343 6.20374L113.898 0.410004H91.4897H77.6413H55.2334H41.385H18.9771L12.9714 22.8178L6.96571 45.2257L0.959991 67.6336H23.3679H37.2163H59.6242L53.6185 90.0414H25.9922C15.8582 90.0414 6.98588 96.8445 4.36154 106.635L2.80714 112.439H25.215H47.6228H61.4713H66.6796C76.8237 112.439 85.7061 105.626 88.3304 95.8251L89.8849 90.0313L95.8906 67.6235L96.0924 66.8563C99.0196 55.935 90.7933 45.2156 79.4884 45.2156H65.64H43.2321L49.2378 22.8078H71.6356V22.8178Z","M175.105 22.8178H188.954H194.162C204.306 22.8178 213.189 16.0046 215.813 6.20374L217.367 0.410004H194.96H181.111H158.703H144.855H122.447L116.441 22.8178L110.436 45.2257L104.43 67.6336H126.838H140.686H163.094L157.088 90.0414H129.462C119.328 90.0414 110.456 96.8445 107.831 106.635L106.277 112.439H128.685H151.093H164.941H170.149C180.294 112.439 189.176 105.626 191.8 95.8251L193.355 90.0313L199.36 67.6235L199.562 66.8563C202.489 55.935 194.263 45.2156 182.958 45.2156H169.11H146.702L152.708 22.8078H175.105V22.8178Z","M308.826 45.2257H294.977H272.569L275.194 35.4349C279.928 17.771 266.614 0.420105 248.325 0.420105L242.319 22.8279L236.313 45.2358H231.105C220.961 45.2358 212.078 52.049 209.454 61.8499L207.9 67.6436H230.307L224.302 90.0515L224.1 90.8186C221.173 101.74 229.399 112.459 240.704 112.459H254.552H276.96H290.809H296.027C306.171 112.459 315.043 105.646 317.668 95.8553L319.222 90.0515L325.228 67.6436L325.43 66.8765C328.357 55.9552 320.131 45.2257 308.826 45.2257ZM260.558 90.0414L266.564 67.6336H288.972L282.966 90.0414H260.558Z","M424.297 0.420105H410.448H388.041H374.192H368.974C358.83 0.420105 349.957 7.23329 347.333 17.0241L345.779 22.8279L339.773 45.2358L339.571 46.0029C338.673 49.3641 338.834 52.695 339.803 55.713C337.138 58.9026 335.11 62.6776 333.979 66.8866L333.777 67.6537L327.771 90.0616L327.57 90.8287C324.642 101.75 332.869 112.469 344.174 112.469H358.022H380.43H394.278H399.487C409.631 112.469 418.503 105.656 421.127 95.8655L422.682 90.0717L428.688 67.6639L428.889 66.8967C429.788 63.5355 429.626 60.2047 428.657 57.1867C431.322 53.9971 433.351 50.222 434.481 46.013L434.683 45.2459L440.689 22.838L440.891 22.0709C443.828 11.1395 435.602 0.420105 424.297 0.420105ZM386.436 90.0414H364.028L370.033 67.6336H392.441L386.436 90.0414ZM398.447 45.2257H376.039L382.045 22.8178H404.453L398.447 45.2257Z","M527.767 0.420105H513.918H491.51H477.662H472.443C462.299 0.420105 453.427 7.23329 450.803 17.0241L449.248 22.8279L443.243 45.2358L443.041 46.0029C442.142 49.3641 442.304 52.695 443.273 55.713C440.608 58.9026 438.579 62.6776 437.449 66.8866L437.247 67.6537L431.241 90.0616L431.039 90.8287C428.112 101.75 436.339 112.469 447.643 112.469H461.492H483.9H497.748H502.956C513.101 112.469 521.973 105.656 524.597 95.8655L526.152 90.0717L532.157 67.6639L532.359 66.8967C533.258 63.5355 533.096 60.2047 532.127 57.1867C534.792 53.9971 536.821 50.222 537.951 46.013L538.153 45.2459L544.159 22.838L544.361 22.0709C547.298 11.1395 539.071 0.420105 527.767 0.420105ZM489.905 90.0414H467.498L473.503 67.6336H495.911L489.905 90.0414ZM501.917 45.2257H479.509L485.515 22.8178H507.922L501.917 45.2257Z"]},"LINE GO":{viewBox:"0 0 95 18",paths:["M17.126.397h-2.563a.71.71 0 0 0-.711.706v15.794c0 .39.318.705.71.705h2.563a.71.71 0 0 0 .712-.705V1.103a.71.71 0 0 0-.712-.706M34.769.397h-2.563a.71.71 0 0 0-.711.706v9.382L24.199.711c-.016-.025-.037-.048-.055-.071l-.005-.005q-.021-.024-.042-.043-.006-.006-.014-.012-.018-.015-.036-.032l-.019-.013c-.011-.01-.023-.016-.037-.026l-.02-.013-.04-.02q-.01-.007-.023-.012l-.042-.019q-.01-.002-.023-.009l-.041-.014-.026-.006-.041-.01-.03-.004c-.012 0-.025-.005-.037-.005h-2.623a.71.71 0 0 0-.711.706v15.794c0 .39.319.705.711.705h2.563a.71.71 0 0 0 .711-.705v-9.38l7.305 9.788q.077.105.18.174c.003 0 .005.004.01.004.013.01.03.019.043.028l.021.011q.017.01.035.016l.034.014.024.01.048.015q.004 0 .01.002.087.026.182.026h2.563a.71.71 0 0 0 .71-.706V1.103a.71.71 0 0 0-.71-.706zM10.949 13.647H3.984V1.103a.71.71 0 0 0-.711-.705H.71A.71.71 0 0 0 0 1.103v15.792a.71.71 0 0 0 .711.708h10.24a.71.71 0 0 0 .71-.706v-2.542a.71.71 0 0 0-.71-.706zM48.919 4.352a.71.71 0 0 0 .71-.706V1.101a.71.71 0 0 0-.71-.705h-10.24a.7.7 0 0 0-.494.199l-.01.007q-.005.008-.011.011a.7.7 0 0 0-.196.486v15.792c0 .19.076.362.198.49l.01.011.011.01a.7.7 0 0 0 .492.197h10.24a.71.71 0 0 0 .71-.706V14.35a.71.71 0 0 0-.71-.705h-6.962v-2.669h6.964a.71.71 0 0 0 .711-.705V7.728a.71.71 0 0 0-.711-.705H41.96V4.354h6.963zM74.094 8.01h-6.448a.74.74 0 0 0-.744.738v1.58a.74.74 0 0 0 .743.738h3.074l-.023.158c-.243 1.7-1.758 2.758-3.958 2.758-2.83 0-4.587-1.901-4.587-4.96 0-3.057 1.756-4.981 4.587-4.981 1.508 0 2.514.58 3.366 1.61.111.135.455.426.852.247l2.794-.753c.06-.012.332-.096.443-.34.139-.3.074-.473.035-.554C73.025 1.751 70.49 0 66.664 0c-2.489 0-4.749.884-6.36 2.488-1.638 1.628-2.54 3.94-2.54 6.512 0 5.383 3.548 9 8.829 9 5.28 0 8.37-3.014 8.37-7.68V8.75a.74.74 0 0 0-.744-.737h-.125zM85.929 3.972c2.796 0 5.068 2.256 5.068 5.028s-2.275 5.028-5.068 5.028c-2.794 0-5.068-2.256-5.068-5.028s2.274-5.028 5.068-5.028m0-3.972c-5.01 0-9.072 4.03-9.072 9s4.062 9 9.072 9S95 13.97 95 9 90.94 0 85.93 0"]},yoxi:{viewBox:"0 0 140 40",paths:["M36.283.265L31.091 19.69C27.958 31.463 20.263 37.892 3.646 38.884l-.7-7.992c6.964-.915 10.837-3.692 12.16-8.511H2.216L0 .265h36.283zm20.218 11.938l.712 10.755 6.108-10.755h8.845l-12.63 19.75c-3.26 5.096-6.333 6.82-10.83 6.82-2.52 0-4.335-.505-5.826-1.386l-.245-.15 3.298-6.26c1.148.801 2.2 1.15 3.184 1.195l.226.005h.015c.18 0 .35-.042.503-.116.15-.072-1.667-19.327-1.716-19.848v-.01H56.5zm28.144-.488c6.446 0 10.231 4.198 10.231 9.52 0 6.258-5.134 11.916-12.254 11.916-6.446 0-10.231-4.197-10.231-9.518 0-6.259 5.134-11.918 12.254-11.918zm50.48.488l-5.471 20.461h-8.507l5.471-20.461h8.507zm-26.607 0l1.31 4.197 3.449-4.197h9.256l-9.481 10.38 4.085 10.081h-8.657l-1.387-4.347-3.56 4.347h-9.257l9.594-10.53-4.01-9.931h8.658zM84.12 18.648c-2.135 0-3.71 2.174-3.71 4.61 0 1.724 1.087 2.96 2.736 2.96 2.136 0 3.71-2.173 3.71-4.61 0-1.723-1.087-2.96-2.736-2.96zM133.827.154c2.538 0 4.232 2.057 3.785 4.594-.448 2.538-2.868 4.595-5.405 4.595-2.537 0-4.231-2.057-3.784-4.595.448-2.537 2.867-4.594 5.404-4.594z"]},Bolt:{viewBox:"0 0 53 32",paths:["M42.2723 0.564453L36.8174 1.72084V23.7622H42.2723V0.564453Z","M26.7372 18.3074C25.2304 18.3074 24.0039 17.0809 24.0039 15.5741C24.0039 14.0673 25.2304 12.8408 26.7372 12.8408C28.244 12.8408 29.4705 14.0673 29.4705 15.5741C29.4705 17.0809 28.244 18.3074 26.7372 18.3074ZM26.7372 7.15234C22.0883 7.15234 18.3154 10.9252 18.3154 15.5741C18.3154 20.223 22.0883 23.9959 26.7372 23.9959C31.3861 23.9959 35.1589 20.223 35.1589 15.5741C35.1589 10.9252 31.3861 7.15234 26.7372 7.15234Z","M26.7372 25.9697C28.244 25.9697 29.4705 27.1962 29.4705 28.703C29.4705 30.2098 28.244 31.4363 26.7372 31.4363C25.2304 31.4363 24.0039 30.2098 24.0039 28.703C24.0039 27.1845 25.2304 25.9697 26.7372 25.9697Z","M9.56646 18.3074H5.46655V14.8966H9.56646C10.5126 14.92 11.2485 15.7026 11.2251 16.6487C11.2018 17.5481 10.4659 18.284 9.56646 18.3074ZM5.46655 6.031H8.50352C9.44965 6.05436 10.1855 6.83697 10.1622 7.7831C10.1388 8.69419 9.40293 9.41839 8.50352 9.44176H5.46655V6.031ZM14.5891 11.4976C16.6683 8.13352 15.6287 3.71823 12.253 1.63907C11.12 0.938234 9.82343 0.576134 8.49184 0.564453H0V23.7622H9.55478C13.5145 23.7622 16.715 20.5501 16.715 16.5903C16.715 14.6864 15.9558 12.8525 14.5891 11.4976Z","M52.5983 12.9227V7.46785H49.865V3.29785L44.4102 4.45424V18.5762C44.4102 21.9051 46.4776 23.8208 49.5263 23.9843C49.5613 23.9843 49.5964 23.996 49.6197 23.996H49.6781C49.7482 23.996 49.8066 24.0077 49.8767 24.0077H49.9468C50.8812 24.0077 51.7923 23.774 52.61 23.3302V19.3004C52.2128 19.4055 51.804 19.4639 51.3952 19.4639C50.3089 19.4639 49.8884 18.5061 49.8884 17.2095V12.9227H52.5983Z"]}};var r0=new Map,J3=(i,e)=>"sky-rush.garage.v1."+i+"."+e;function Ea(i,e){let t=J3(i,e);if(r0.has(t))return r0.get(t);try{return localStorage.getItem(t)}catch{return null}}var Du=[["Uber","#090a0c","#fff",51],["55688","#fac200","#151921",60],["LINE GO","#06c755","#101911",60],["yoxi","#f14a42","#fff",57],["Bolt","#099962","#fff",38]];function eb(){let i=Ea("Uber","sticker");return Du.find(([e])=>e===i)||Du[0]}function tb(i,[e,,t],n,s){let{viewBox:r,paths:a}=s0[e],[,,o,c]=r.split(" ").map(Number),l=Math.min(n/o,s/c);i.save(),i.scale(l,l),i.translate(-o/2,-c/2),i.fillStyle=t;for(let u of a)i.fill(new Path2D(u),"evenodd");i.restore()}function a0(i,e,t){let n=[-1,1].map(r=>e(r,-68,78,64,28,()=>{},["paint"],87,!0));function s(r){let[a,o,,c]=r;i.userData.sticker=a;for(let l of n){let u=l.image.getContext("2d");u.save(),u.setTransform(5,0,0,5,0,0),u.clearRect(0,0,64,28),u.translate(32,14),u.beginPath(),u.roundRect(-c/2,-12,c,24,2.6),u.fillStyle=o,u.fill(),u.lineWidth=.45,u.strokeStyle="#ffffffaa",u.stroke(),tb(u,r,c-7,17.5),u.restore(),l.needsUpdate=!0}}s(t?eb():Du[0]),t&&(i.userData.applySticker=s)}function Fn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Qe,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=o0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][f]);let m=o0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function o0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Xe(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);o.setComponent(f+h,m,x)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Fu(i,e){if(e===ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===or||e===Ma){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===or)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function c0(i,e,t,n){let s=new P;e.traverse(a=>{if(!a.isMesh||a.material!==t)return;a.updateMatrix();let o=a.geometry.attributes.position,c=new Float32Array(o.count*3);for(let l=0;l<o.count;l++)s.fromBufferAttribute(o,l).applyMatrix4(a.matrix).toArray(c,3*l);a.geometry.setAttribute("paintPoint",new Xe(c,3))});let r={value:!1};i.userData.cabinTrim=a=>{r.value=a},t.customProgramCacheKey=()=>n?"cross-two-tone":"cross-cabin",t.onBeforeCompile=a=>{a.uniforms.cabin=r,a.vertexShader=`attribute vec3 paintPoint; varying vec3 panel;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=paintPoint;`),a.fragmentShader=`varying vec3 panel; uniform bool cabin;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float y=panel.y,z=panel.z;
    float belt=z>32.?max(116.,145.-.48*(z-32.)):143.+.059*z;
    // Follow the lower roof moulding above both rear quarter windows.
    // Raise the cut while it is behind glass, before it reaches the pillar.
    float roofEdge = 149.7 + .047*(z+183.);
    belt=mix(belt,max(148.,roofEdge),smoothstep(132.,149.,-z));
    bool mirror=abs(panel.x)>89. && y>115.5 && y<131. && z>50. && z<72.;
    if(${n}&&(mirror||y>belt))diffuseColor.rgb=vec3(.004,.006,.009);
    // The inner door skins have small gaps at the pull and armrest.
    // From inside, back them with charcoal, retaining the visible hood and mirror caps.
    if(cabin&&!mirror&&z<108.&&z> -184.)diffuseColor.rgb=vec3(.011,.013,.017);`)}}function l0(i,e){if(!e)return;let t=new P;i.traverse(n=>{if(!n.isMesh||n.material!==e)return;n.updateMatrix();let s=n.geometry.attributes.position,r=new Uint8Array(s.count);for(let a=0;a<s.count;a++)t.fromBufferAttribute(s,a).applyMatrix4(n.matrix),(t.z>228&&t.y>55||t.y>112&&t.z>-194)&&(r[a]=1);n.geometry.setAttribute("blackout",new Xe(r,1))}),e.customProgramCacheKey=()=>"cross-satin",e.onBeforeCompile=n=>{n.vertexShader=`attribute float blackout; varying float satin;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
satin=blackout;`),n.fragmentShader=`varying float satin;
`+n.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
    if(satin>.5){
     diffuseColor.rgb=vec3(.006,.007,.009);
     roughnessFactor=.78;
     metalnessFactor=.08;
    }`)}}var Nu=30,kc=27.4;function u0(i){let e=i.geometry,t=e.attributes.position,n=new P;i.updateMatrix();let s=i.matrix.clone().invert();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r).applyMatrix4(i.matrix);let a=Math.hypot(n.y,n.z);if(a>=36||a<1)continue;let o=1+(Nu-kc)*Math.min(1,(36-a)/(36-kc))/a;n.y*=o,n.z*=o,n.applyMatrix4(s),t.setXYZ(r,n.x,n.y,n.z)}e.computeBoundingSphere()}function h0(i){let e=i===-1,t=i>0,n=e?80:t?20:36,s=[],r=14277857,a=2237997,o=1448222;function c(S,y){let C=S.index?S.toNonIndexed():S;C.deleteAttribute("uv");let D=new Float32Array(C.attributes.position.count*3),T=new be(y);for(let M=0;M<D.length;M+=3)T.toArray(D,M);C.setAttribute("color",new Xe(D,3)),s.push(C)}function l(S,y,C=n){let D=y.map(([T,M])=>new te(T,M));c(new zn(D,C).rotateZ(-Math.PI/2),S)}if(l(o,[[27.5,-10],[23,-10],[23,7.4],[24.5,10.6],[26.7,11.13],[27.7,10.2]]),l(a,[[23,6],[23.8,9.85],[25.6,11],[26.55,11.13],[27.1,10.88]]),l(r,[[26.25,11.08],[26.55,11.35],[27.27,11.35],[27.65,10.95],[27.7,10.1]]),e&&l(5462370,[[24.5,10.34],[24.76,10.54],[25.08,10.64]]),l(1119255,[[0,-9.8],[23.1,-9.8]],24),l(6581104,t?[[0,5],[21.6,5]]:[[0,3.4],[21.3,3.4],[21.6,4.8],[21.3,5],[0,5]]),e)for(let S=13;S<=21;S++)l(4804438,[[S,5.02],[S+.12,5.02]],48);l(a,[[0,5.05],[10,5.05],[9.2,8.55],[8.45,9.05],[4,9.38],[0,9.38]],t?15:40);let u=[[3.6,1.05,.54,9.47],[6.15,1.31,.86,9.65],[8.65,1.65,.97,10.13],[11.45,2.84,1.03,10.86],[14,4.55,.84,11.31],[19.7,7.53,.66,11.54],[23.15,9.38,.68,11.31],[24.44,10.04,1.04,11.23]],h=e?u:t?[u[0],u[3],u[7]]:u.filter((S,y)=>y!==1&&y!==5),f=[],d=[],m=[];function x(S,y,C,D,T){S.push(...y,...C,...D,...C,...T,...D)}for(let S of[1,-1]){let y;for(let[C,D,T,M]of h){let E=(k,z)=>[M-k,C,(D+z)*S],F=e?.21:0,U=[E(0,-T),E(0,T)],H=[E(.23,-T-F),E(.23,T+F)],O=[E(M-7.62,-T-.92),E(M-7.62,T+.92)],L=e?[...U,H[1],O[1],O[0],H[0]]:[...U,O[1],O[0]];if(y)for(let k=0;k<L.length;k++){let z=(k+1)%L.length;x(k===0?f:e&&(k===1||k===5)?m:d,y[k],y[z],L[k],L[z])}y=L}t||(x(d,[9.21,7,0],[9.17,7,S*2],[9.6,11.75,0],[10.36,11.65,S*2.66]),x(d,[9.6,11.75,0],[10.36,11.65,S*2.66],[9.45,12.5,0],[10.42,12.5,S*2.86]),x(d,[9.45,12.5,0],[10.42,12.5,S*2.86],[8,12.2,0],[8,12.6,S*3]),x(d,[9.4,12,0],[9.08,10,0],[10.75,18,S*6.64],[10.52,15.5,S*5.27]),x(d,[9.4,12,0],[8,12,0],[10.75,18,S*6.64],[8,17.5,S*6.64]))}for(let[S,y]of[[f,r],[d,a],[m,9015193]]){if(!S.length)continue;let C=new Qe;C.setAttribute("position",new Be(S,3)),C.computeVertexNormals();for(let D=0;D<5;D++)c(C.clone().rotateX(D*2*Math.PI/5),y)}let g=t?10:e?40:20;if(l(9936035,[[3.55,9.27],[3.54,9.96],[3.23,10.16],[3.02,9.9]],g),l(a,[[0,10.12],[2.65,10.12],[3.17,9.95]],g),!t)for(let S=0;S<5;S++){let C=function(D,T){c(D.translate(0,6.42,0).rotateX(y),T)},y=(2*S+1)*Math.PI/5;if(e){let D=[[1.96,9.1],[1.92,9.69],[1.71,9.71],[1.4,9.36]].map(([T,M])=>new te(T,M));C(new zn(D,18).rotateZ(-Math.PI/2),10002087),C(new vt(1.45,1.45,.24,16).rotateZ(-Math.PI/2).translate(9.32,0,0),592653),C(new vt(.91,1.12,.72,6).rotateZ(-Math.PI/2).translate(9.79,0,0),5658978)}else C(new Ki(1.32,6).rotateY(Math.PI/2).translate(9.7,0,0),10067625)}let p=new ye(Fn(s),new $e({vertexColors:!0,side:st,metalness:.68,roughness:.265}));p.scale.set(1,Nu/kc,Nu/kc),p.name="MeshAlloy";let b=new Yt;b.moveTo(13,-6.4),b.lineTo(14.8,-8.4),b.lineTo(17.9,-7.4),b.lineTo(19.7,-4.6),b.lineTo(20.15,-1.65),b.lineTo(19.6,0),b.lineTo(20.15,1.65),b.lineTo(19.7,4.6),b.lineTo(17.9,7.4),b.lineTo(14.8,8.4),b.lineTo(13,6.4),b.lineTo(13,3.6),b.lineTo(14,2.7),b.lineTo(14,-2.7),b.lineTo(13,-3.6),b.closePath();let _=new tn(b,{depth:1.85,bevelEnabled:!t,bevelSize:.51,bevelThickness:.42,bevelSegments:e?2:1,curveSegments:e?12:5});_.rotateY(-Math.PI/2).translate(6.85,0,0).rotateX(-.14).scale(1,23.7/20.7,23.7/20.7);let v=new ye(_,new $e({color:14290971,metalness:.25,roughness:.28}));return v.name="BrakeCaliper",{alloy:p,brake:v}}function Tn(i,e,t,n,s,r,a=!1){let o=document.createElement("canvas");o.width=o.height=96;let c=o.getContext("2d"),l=c.createRadialGradient(48,48,0,48,48,48);for(let[f,d]of[[0,1],[.11,.83],[.24,.48],[.5,.14],[.8,.028],[1,0]])l.addColorStop(f,"rgba(255,255,255,"+d+")");c.fillStyle=l,c.fillRect(0,0,96,96);let u={map:new It(o),color:i,transparent:!0,depthWrite:!1,toneMapped:!1,blending:ga},h=a?new js(new ji(u)):new ye(new Zt(1,1),new _t(u));return r<0&&!a&&(h.rotation.y=Math.PI),h.position.set(n,s,r),h.scale.set(e,t,1),h.renderOrder=9,h}function f0(i,e,t,{shape:n,box:s,mat:r,paint:a,black:o,metal:c,red:l}){let u=d=>e.getObjectByName("frame_"+d);if(i==="Van"){Ut(u("red"),18613,[[o,4387,6673]]),Ut(u("chrome"),24883,[[o,2035,6230,15373,16057,16892,24883]]);return}if(i==="Taxi"){let d=r(13291733,.77,.29),m=r(5527645,.52,.54);d.name="TaxiTailpipe",m.name="TaxiBrakes",Ut(u("red"),4655,[[d,140,260],[m,1579,4655]]);let x=r(4409686,.035,.84),g=r(6646644,.02,.8),p=u("glass")?.material;p?.transparent&&(p.opacity=Math.min(.31,p.opacity));for(let b of[-1,1]){let _=b*39;s(o,_,46,7,43,14,42,4),s(x,_,57,10,51,13,51,6),s(g,_,63,11,37,3,40,1.4),s(x,_,88,-14,48,64,14,6,-.18),s(g,_,88,-7.6,34,53,3,1.4,-.18);for(let v of[-1,1])s(x,_+v*19.7,87,-9,9,57,14,4,-.18),s(x,_+v*21,62,10,9,9,43,4),s(c,_+v*7,121,-20,1.4,10,1.4);s(x,_,132,-19,25,20,13,5,-.1),s(o,_-b*26,61,-3,4,11,6,1.4),s(l,_-b*26,67,-3,3,1.5,5,.7)}return}let h=u("trim");if(h?.geometry.index?.array[9716*3]===5200&&Ut(h,36404,[[h.material,9716,9764]])){let d=h.children.at(-1);h.updateWorldMatrix(!0,!1),d.name="CabAerial",d.matrixAutoUpdate=!1,d.matrix.copy(h.matrixWorld).invert().multiply(new Le().makeScale(-1,1,1)).multiply(h.matrixWorld)}let f=r(14083568,.24,.15);if(f.name="BumperGlass",f.transparent=!0,f.opacity=.48,f.depthWrite=!1,f.side=st,f.forceSinglePass=!0,Ut(u("paint"),29736,[[f,25754,25869]])){let d=r(12963542,.66,.28);for(let m of[-1,1]){let x=.21*m;n(d,new kt(9.5,3.36,.34),m*48.9,38.55,241.05,0,x);for(let g=-4;g<=4;g++)n(c,new kt(.23,2.7,.24),m*(48.9+g),38.55,241.34-g*.21,0,x)}t.addEventListener("headlights",({on:m})=>d.emissive.setScalar(m?.78:0))}for(let d of[-1,1])s(a,63.69*d,84.4,169.2,.8,18.5,13.5)}function d0(i,{shape:e,box:t,mat:n,black:s,metal:r}){let a=n(16749577,.08,.22),o=n(16759331,.15,.21);a.transparent=!0,a.opacity=.66,a.depthWrite=!1;let c=new _t({color:16772504,toneMapped:!1}),l=new vt(3.7,4.55,9,24),u=new ci(1,14,10).scale(2.35,3,1.35),h=[];for(let f of[-1,1])for(let[d,m]of[[170,106],[170,-144]]){let x=f*50;t(s,x,d,m,12,3,13,1),e(r,new vt(4.6,4.7,1.5,24),x,d+1.9,m);let g=new ye(l,a);g.position.set(x,d+7,m),i.add(g);let p=new it,b=new ye(u,c);p.position.copy(g.position),b.position.z=2.65,p.add(b),i.add(p),h.push(p)}for(let f of[-14,0,14])t(s,f,152.4,211,7,2,6,1),t(o,f,154,211,5.9,3.6,5,1.65);for(let f of[-1,1])t(s,62*f,145,-189,10,13,6,2),t(o,62*f,145,-192,7.5,9.5,2,1);i.userData.flash=(f,d)=>{let m=d*8.4;for(let x=0;x<h.length;x++)h[x].visible=!!f,f&&(h[x].rotation.y=m+x*Math.PI*.5);a.emissive.setRGB(1,.28,.015).multiplyScalar(f?1.12+.83*Math.cos(m):.04),o.emissive.setRGB(1,.35,.015).multiplyScalar(f?1.25+1.15*Math.sin(m):.05)},i.userData.flash(!1,0)}function p0(i,e,t){i.save(),i.translate(e,t),i.scale(38/172.42893,38/172.42893),i.translate(-86.21446,-78.8294),i.transform(1.3333333,0,0,-1.3333333,-310.63839,904.93691);for(let[n,s,r,a]of nb)i.save(),i.translate(s,r),i.fillStyle=n,i.fill(new Path2D(a)),i.restore();i.restore()}var nb=[["#bd740c",300.3633,586.9174,"m 0,0 c -0.784,-0.336 -0.801,-0.343 -0.801,-0.343 -0.375,-0.158 -0.967,-0.325 -1.908,-0.37 -0.942,0.045 -1.534,0.212 -1.91,0.37 0,0 -0.016,0.007 -0.8,0.343 l -3.432,-10.123 c 0,0 1.03,-1.144 2.717,-1.973 1.54,-0.757 3.135,-0.823 3.403,-0.828 v -0.001 h 0.022 0.021 v 0 c 0.268,0.006 1.863,0.072 3.403,0.829 1.687,0.829 2.717,1.973 2.717,1.973 z"],["#bd740c",300.2402,568.0883,"M 0,0 C 0,0.96 0.267,2.401 0.267,2.401 -0.594,2.212 -0.688,2.19 -0.8,2.168 -1.211,2.086 -1.81,2.002 -2.588,2.009 -3.368,2.002 -3.966,2.086 -4.377,2.168 -4.488,2.19 -4.583,2.212 -5.443,2.401 c 0,0 0.266,-1.441 0.266,-2.401 0,-0.96 -0.044,-2.532 -0.044,-2.532 L -5.443,-4.19 c 0.153,0.038 0.384,0.093 0.666,0.152 0.583,0.122 0.905,0.19 1.336,0.22 0.291,0.019 0.632,0.021 0.8,0.021 v 0 h 0.053 0.052 v 0 c 0.167,0 0.509,-0.002 0.801,-0.021 0.43,-0.03 0.753,-0.098 1.335,-0.22 0.282,-0.059 0.512,-0.114 0.667,-0.152 L 0.044,-2.532 C 0.044,-2.532 0,-0.96 0,0"],["#bd740c",306.3389,602.1488,"m 0,0 c -0.435,1.894 -1.016,2.618 -1.927,4.606 -1.589,3.465 -2.386,5.206 -2.219,7.455 0.091,1.239 0.568,3.863 0.741,4.811 0.02,0.116 0.131,0.717 0.231,1.524 0.061,0.485 0.111,0.883 0.13,1.356 0.014,0.344 0.046,1.137 -0.098,1.897 -0.254,1.347 -1.001,2.261 -1.263,2.576 -1.568,1.875 -3.84,2.042 -4.31,2.067 -0.471,-0.025 -2.744,-0.192 -4.31,-2.067 -0.173,-0.206 -0.552,-0.67 -0.865,-1.343 -0.406,-0.094 -1.056,-0.305 -1.696,-0.826 -1.209,-0.985 -1.513,-2.366 -1.588,-2.779 0.208,0.142 0.702,0.432 1.361,0.407 0.869,-0.033 1.465,-0.593 1.763,-0.956 0.053,-0.146 0.113,-0.319 0.182,-0.535 0,0 0.196,-0.618 0.389,-1.457 0.15,-0.654 0.431,-2.335 0.194,-4.675 -0.102,-1.009 -0.84,-4.447 -2.219,-7.455 -0.912,-1.988 -1.493,-2.712 -1.927,-4.606 -0.11,-0.478 -0.389,-1.81 -0.359,-3.526 0.104,-5.744 2.917,-8.674 2.917,-8.674 2.16,-2.271 4.68,-3.089 6.195,-3.089 1.445,0 3.993,0.849 6.119,3.089 0,0 2.814,2.936 2.917,8.674 C 0.39,-1.81 0.109,-0.478 0,0"],["#bd740c",300.9922,587.1239,"m 0,0 c 0,0 1.145,0.543 1.974,1.201 0.829,0.658 1.544,1.401 1.544,1.401 0,0 1.916,-3.317 3.117,-4.689 1.2,-1.373 3.145,-2.574 3.145,-2.574 0,0 -0.086,-1.544 -2.202,-3.46 -2.116,-1.916 -4.06,-2.059 -4.06,-2.059 L 3.46,-10.208 Z"],["#bd740c",304.9961,607.1693,"m 0,0 c 2.896,1.412 4.529,3.17 5.404,4.318 1.762,2.31 2.67,5.054 3.088,6.319 0.405,1.224 0.746,2.572 1.659,4.661 0.161,0.367 0.578,1.305 1.086,2.26 0.851,1.594 3.127,5.862 7.55,8.607 0.284,0.176 -0.003,-0.014 3.116,1.515 2.609,1.278 5.047,2.521 9.923,5.005 -0.181,-1.535 -0.488,-2.771 -0.743,-3.632 -0.54,-1.825 -1.013,-3.355 -2.345,-4.69 -0.386,-0.387 -0.754,-0.639 -1.487,-1.144 -2.026,-1.393 -3.226,-1.747 -5.977,-3.174 -1.334,-0.691 -2,-1.037 -2.401,-1.315 -3.08,-2.133 -4.474,-5.342 -5.69,-8.235 C 12.392,8.615 12.676,8.803 11.952,7.206 11.314,5.797 10.208,3.406 7.978,1.029 5.807,-1.284 3.454,-2.642 1.716,-3.432 Z"],["#bd740c",319.5791,619.1791,"m 0,0 c 0,0 2.631,4.861 4.433,6.034 1.801,1.172 5.204,2.459 6.719,3.431 1.516,0.973 2.717,1.773 2.717,1.773 C 13.773,10.417 13.565,9.291 13.083,8.025 12.825,7.35 12.227,5.821 10.952,4.347 8.73,1.776 5.849,0.99 4.318,0.572 2.529,0.083 0.996,-0.002 0,0"],["#bd740c",317.2344,613.2885,"m 0,0 c 0,0 0.658,1.373 1.087,2.66 0.429,1.286 0.973,2.602 0.973,2.602 0,0 2.258,-0.372 5.089,0.571 2.831,0.944 4.832,2.374 4.832,2.374 0,0 -0.054,-1.454 -1.002,-3.152 C 10.063,3.414 8.867,2.529 8.007,1.916 4.624,-0.496 1.252,-0.277 0.772,-0.171 0.747,-0.166 0,0 0,0"],["#bd740c",313.7744,608.1415,"m 0,0 c 0,0 1.487,1.887 2.059,2.831 0.572,0.943 1.058,1.744 1.058,1.744 1.659,-0.457 2.93,-0.379 3.775,-0.228 0,0 0.951,0.169 4.432,1.744 C 11.334,5.445 11.262,4.163 10.495,2.859 9.557,1.264 8.145,0.601 7.292,0.2 5.088,-0.836 3.065,-0.632 2.288,-0.543 1.324,-0.434 0.542,-0.199 0,0"],["#bd740c",309.3428,604.3954,"m 0,0 c 0,0 1.344,0.887 2.401,1.773 1.059,0.887 1.516,1.401 1.516,1.401 0,0 2.002,-0.772 3.46,-0.743 1.459,0.028 2.975,0.343 3.603,0.543 0.629,0.2 1.258,0.429 1.258,0.429 C 12.018,2.805 11.571,1.841 10.666,0.972 9.477,-0.169 8.174,-0.498 6.977,-0.801 6.026,-1.041 4.356,-1.442 2.315,-0.943 1.304,-0.696 0.52,-0.306 0,0"],["#bd740c",306.8262,603.1088,"m 0,0 1.83,0.858 c 0,0 1.973,-1.258 4.175,-1.316 2.202,-0.057 2.287,0.029 3.117,0.172 0.829,0.143 1.973,0.477 1.973,0.477 -0.137,-0.436 -0.38,-1.056 -0.829,-1.707 C 8.843,-3.575 6.595,-4.141 5.891,-4.318 5.293,-4.468 4.238,-4.723 2.945,-4.518 1.953,-4.361 0.543,-3.889 0.543,-3.889 0.575,-3.293 0.562,-2.552 0.429,-1.716 0.323,-1.054 0.164,-0.478 0,0"],["#bd740c",337.5371,640.454,"m 0,0 c 0,0 6.463,3.775 9.837,7.092 3.374,3.317 7.892,9.15 7.892,9.15 C 17.509,13.653 16.978,11.59 16.528,10.18 14.791,4.73 11.778,1.209 10.123,-0.686 8.428,-2.627 7.035,-3.784 6.005,-4.632 2.498,-7.519 0.648,-7.973 -0.4,-8.121 c -0.823,-0.116 -1.52,-0.097 -2.001,-0.057 0.662,1.089 1.454,2.668 1.944,4.69 C -0.137,-2.166 -0.022,-0.975 0,0"],["#bd740c",331.6328,623.683,"m 0,0 c 0,0 1.329,1.93 1.93,3.946 0.6,2.016 0.729,3.56 0.729,3.56 l 0.3,0.387 c 0,0 1.931,-0.344 4.075,0.514 2.145,0.858 3.904,1.93 5.747,3.474 1.845,1.544 3.346,3.432 3.346,3.432 0,0 1.072,-5.533 -1.716,-8.665 C 12.854,4.9 11.499,3.673 9.992,2.722 8.454,1.75 7.043,1.253 5.962,0.858 4.105,0.179 3.085,0.041 2.745,0 1.623,-0.135 0.673,-0.08 0,0"],["#bd740c",328.3301,617.2064,"m 0,0 c 0.871,1.107 1.195,2.068 1.329,2.745 0.083,0.419 0.258,2.102 0.258,2.102 l 1.2,1.115 c 0,0 1.888,-0.986 5.877,0.429 3.989,1.415 4.976,2.187 5.705,2.616 0.729,0.429 1.587,1.33 1.587,1.33 C 15.688,7.836 14.793,6.177 14.197,5.275 10.389,-0.484 2.279,-0.204 1.63,-0.172 0.944,-0.138 0.38,-0.062 0,0"],["#bd740c",325.7988,614.7611,"M 0,0 C 0,0 0.687,0.343 1.115,0.772 1.544,1.201 2.188,1.888 2.188,1.888 4.215,1.537 5.896,1.62 7.034,1.759 8.854,1.981 10.235,2.465 11.023,2.745 11.945,3.073 12.7,3.416 13.254,3.689 13.085,2.743 12.617,0.891 11.152,-0.858 9.783,-2.491 8.241,-3.202 7.249,-3.646 3.761,-5.207 0.416,-4.852 -1.244,-4.546 -0.838,-4.008 -0.184,-2.976 0,-1.544 0.076,-0.952 0.054,-0.426 0,0"],["#bd740c",320.7666,605.182,"M 0,0 C 0.675,0.587 1,1.16 1.172,1.587 1.239,1.755 1.361,2.178 1.601,3.017 1.666,3.049 1.759,3.098 1.869,3.162 2,3.237 2.318,3.429 2.702,3.76 2.773,3.822 2.955,3.997 3.316,4.346 5.235,3.959 6.797,4.013 7.849,4.132 c 2.302,0.26 4.358,1.078 5.419,1.501 0.03,0.012 0.054,0.022 0.071,0.029 C 13.219,5.039 12.966,4.131 12.381,3.188 10.522,0.189 6.989,-0.42 5.947,-0.601 3.341,-1.052 1.176,-0.443 0,0"],["#bd740c",317.4062,600.9071,"m 0,0 c 0,0 0.743,0.972 0.943,1.515 0.201,0.544 0.401,1.287 0.401,1.287 0,0 0.372,0.172 0.801,0.458 0.428,0.285 0.743,0.543 0.743,0.543 1.086,-0.432 2.617,-0.876 4.461,-0.915 0.965,-0.02 2.08,-0.044 3.375,0.4 0,0 0.14,0.049 1.915,0.744 C 12.443,3.352 11.965,2.048 10.78,0.886 9.53,-0.34 8.179,-0.734 7.263,-1.001 6.376,-1.26 4.545,-1.768 2.373,-1.144 1.306,-0.837 0.506,-0.357 0,0"],["#bd740c",311.373,597.8759,"m 0,0 c 0,0 1.601,0.028 3.06,0.801 1.458,0.772 2.459,1.715 2.459,1.715 0,0 1.601,-1.172 3.231,-1.43 1.63,-0.257 4.117,0.058 4.117,0.058 0,0 -0.869,-1.852 -3.029,-2.962 C 8.48,-2.515 7.278,-2.591 6.434,-2.631 5.47,-2.677 3.146,-2.788 1.2,-1.258 0.633,-0.812 0.245,-0.342 0,0"],["#bd740c",307.4268,598.3334,"M 0,0 C 0,0 -0.114,-1.544 -0.258,-2.631 -0.327,-3.16 -0.4,-3.79 -0.658,-4.575 -0.67,-4.612 -0.68,-4.642 -0.687,-4.661 c 0.342,-0.303 0.853,-0.704 1.534,-1.069 1.724,-0.922 3.324,-0.955 4.014,-0.961 0,0 2.656,-0.024 4.976,1.372 0.794,0.478 1.515,1.115 1.515,1.115 0.204,0.181 0.369,0.34 0.486,0.458 C 10.465,-3.907 9.34,-3.808 8.578,-3.689 7.439,-3.511 6.036,-3.293 4.689,-2.259 3.897,-1.651 3.402,-0.974 3.116,-0.515 2.543,-0.487 1.898,-0.419 1.201,-0.286 0.77,-0.204 0.368,-0.105 0,0"],["#bd740c",342.1836,621.0238,"m 0,0 c 0,0 0.901,0.9 1.588,2.316 0.685,1.415 1.115,3.174 1.115,3.174 0,0 0.558,-1.544 0.729,-4.332 0.172,-2.788 0.214,-8.407 0.214,-8.407 0,0 -1.887,-2.788 -3.088,-5.19 -1.201,-2.402 -2.959,-5.49 -2.959,-5.49 l -0.472,1.458 c 0.903,2.712 1.513,5.067 1.93,6.906 0.661,2.914 0.991,4.412 0.986,6.391 0,0 0,0.096 -0.043,3.174"],["#bd740c",339.9395,601.9076,"m 0,0 c 0,0 5.776,11.038 8.75,14.927 2.974,3.889 6.349,6.577 8.063,8.064 1.716,1.487 2.975,2.116 3.661,2.516 0.686,0.4 1.887,0.972 1.887,0.972 -0.525,-0.419 -1.21,-0.985 -1.987,-1.68 0,0 -2.048,-1.829 -3.961,-3.982 C 10.826,14.529 7.492,6.978 7.492,6.978 6.546,4.836 5.915,3.006 4.976,0.286 c 0,0 -0.509,-1.472 -2.517,-7.778 L 0,-8.979 c 0.306,1.424 0.553,3.277 0.457,5.433 C 0.398,-2.207 0.219,-1.015 0,0"],["#bd740c",346.9453,594.2587,"m 0,0 4.117,-3.475 c 0,0 -0.257,-3.345 -1.758,-8.064 -1.502,-4.718 -3.431,-7.591 -3.431,-7.591 0,0 0.857,4.675 1.244,9.565 C 0.558,-4.675 0,0 0,0"],["#bd740c",323.2256,574.6136,"m 0,0 c 3.366,5.284 6.838,9.055 9.437,11.538 3.598,3.44 6.642,5.481 7.505,6.048 2.141,1.408 4.072,2.441 5.577,3.174 0.061,-0.093 0.299,-0.245 0.299,-0.515 0,-0.343 0.301,-5.576 0.301,-5.576 0,0 -1.565,-0.986 -3.432,-2.3 C 18.36,11.435 16.56,10.104 14.455,8.106 13.082,6.805 12.106,5.708 11.495,5.019 10.772,4.203 9.846,3.063 8.021,0.815 6.725,0.865 5.221,0.837 3.56,0.643 2.241,0.49 1.049,0.258 0,0"],["#bd740c",313.5312,571.2679,"m 0,0 c 0,0 0.644,1.029 1.072,1.758 0.43,0.73 0.773,1.545 0.773,1.545 4.59,2.277 7.33,5.157 8.75,6.905 0.623,0.768 2.329,2.895 3.646,5.877 1.63,3.688 2.518,6.959 2.53,6.863 0.141,-1.118 0.424,-4.903 0.3,-5.963 -0.041,-0.643 -0.129,-1.381 -0.3,-2.187 -0.157,-0.743 -0.354,-1.403 -0.557,-1.973 0,0 -2.573,-2.617 -4.161,-4.761 C 10.466,5.919 8.836,3.088 8.836,3.088 7.333,2.662 5.756,2.166 4.118,1.587 2.666,1.074 1.293,0.541 0,0"],["#bd740c",305.7676,564.6625,"m 0,0 c 1.234,0.4 2.954,1.143 4.547,2.616 1.16,1.073 1.223,1.581 2.359,2.531 1.137,0.95 2.183,1.37 5.19,2.359 3.461,1.139 5.191,1.708 6.049,1.888 3.518,0.738 6.898,0.666 8.792,0.514 C 28.01,9.822 29.168,9.522 29.168,9.522 28.097,9.379 26.652,9.146 24.964,8.75 23.259,8.35 21.825,8.014 20.031,7.249 17.962,6.367 16.459,5.36 15.699,4.847 14.168,3.811 14.046,3.507 12.696,2.659 11.061,1.63 9.606,1.05 8.836,0.772 7.272,0.207 4.444,-0.779 1.03,-0.214 0.592,-0.142 0.235,-0.06 0,0"],["#bd740c",304.0098,565.1771,"m 0,0 c -0.094,0.804 -0.143,1.766 -0.072,2.845 0.051,0.791 0.158,1.506 0.286,2.131 3.53,0.747 5.762,2.119 7.077,3.345 3.132,2.917 5.062,6.22 5.062,6.22 -0.1,-0.591 -0.268,-1.426 -0.558,-2.402 C 11.439,10.939 10.417,7.894 7.849,4.761 7.623,4.485 6.499,3.129 4.718,1.716 4.387,1.453 2.254,-0.215 0.857,-0.086 0.771,-0.078 -0.058,0.006 -0.058,0.006 -0.058,0.006 -0.04,0.004 0,0"],["#bd740c",304.1377,564.5336,"m 0,0 c 0,0 1.587,-0.3 3.303,-1.544 1.716,-1.244 2.359,-1.544 2.359,-1.544 0,0 0.046,-0.031 0.129,-0.086 -1.102,-0.3 -2.202,-0.6 -3.303,-0.901 C 2.067,-3.488 1.61,-2.886 1.115,-2.273 0.79,-1.87 0.465,-1.484 0.144,-1.115 0.096,-0.743 0.048,-0.372 0,0"],["#bd740c",300.8779,569.2089,"m 0,0 2.659,1.587 c 0,0 -0.343,-2.273 -0.343,-3.732 0,-1.458 0.343,-3.903 0.343,-3.903 L 0,-4.461 Z"],["#bd740c",330.7314,585.2079,"m 0,0 c 0.229,0.807 0.334,1.47 0.386,1.93 0.08,0.696 0.131,1.712 0.132,1.716 0.533,0.55 1.288,1.408 2.013,2.574 0.292,0.469 0.974,1.622 2.102,5.147 0.81,2.533 1.216,3.8 1.458,5.362 0,0 0.128,0.821 0.429,5.447 0,0 1.93,-2.831 2.273,-7.764 C 9.137,9.479 8.235,6.992 8.235,6.992 6.901,6.083 5.862,5.265 5.147,4.675 4.354,4.021 3.721,3.443 2.488,2.316 1.439,1.358 0.586,0.556 0,0"],["#bd740c",335.8789,641.369,"m 0,0 c 0,0 -1.087,2.86 -1.087,4.976 0,2.116 1.544,4.918 1.544,4.918 0,0 1.029,-1.487 1.315,-3.946 C 2.059,3.489 0.629,0 0.629,0 0.629,0 0.621,-0.008 0.386,-0.271 0.464,4.322 0.472,4.812 0.362,5.319 0.349,5.381 0.149,4.149 0.129,2.903 0.099,1.155 0.328,-0.221 0.172,-0.25 0.142,-0.255 0.092,-0.215 0,0"],["#bd740c",335.665,641.2264,"m 0,0 c 0,0 -2.436,1.703 -4.42,2.141 -1.984,0.437 -4.96,-0.562 -4.96,-0.562 0,0 1.162,-1.361 3.403,-2.162 2.242,-0.801 5.835,-0.061 5.835,-0.061 0,0 0.01,0.006 0.31,0.193 C -4.156,0.419 -4.617,0.513 -5.068,0.73 -5.124,0.756 -3.924,0.705 -2.75,0.469 -1.104,0.138 0.134,-0.382 0.196,-0.228 0.208,-0.198 0.182,-0.138 0,0"],["#bd740c",333.1445,645.5585,"M 0,0 C -0.29,0.303 -0.669,0.732 -1.062,1.287 -1.581,2.019 -2.358,3.301 -2.82,5.104 -3.387,7.312 -3.16,9.055 -2.906,9.565 -2.912,9.557 -2.915,9.554 -2.917,9.554 c -0.013,0.007 0.112,0.307 0.375,0.901 0.251,-0.207 0.612,-0.53 0.998,-0.968 1.298,-1.474 1.777,-3.014 2.091,-4.061 0,0 0.401,-1.339 0.525,-3.142 C 1.131,1.43 1.073,1.038 1.019,0.783 c 0,0 -0.026,-0.12 -0.28,-1.04 0,0 -1.461,5.447 -1.749,5.962 C -1.092,5.851 -1.144,5.909 -1.171,5.899 -1.259,5.87 -1.071,5.117 -1.01,4.868 -0.418,2.48 0.429,0.064 0.558,-0.322 0.57,-0.361 0.451,-0.341 0.289,-0.214 0.192,-0.143 0.097,-0.072 0,0"],["#bd740c",332.4902,644.1644,"m 0,0 c -0.806,-0.196 -2.376,-0.455 -4.203,0.064 -2.379,0.676 -3.676,2.338 -3.989,2.617 -0.386,0.343 -0.386,0.6 -0.386,0.6 0,0 2.616,0.558 4.117,0.344 C -2.96,3.41 -1.587,2.596 -0.601,1.802 0.386,1.008 0.986,0.45 0.986,0.45 0.266,0.613 -0.312,0.759 -0.687,0.858 -1.6,1.098 -2.063,1.248 -3.088,1.501 -3.745,1.664 -4.648,1.885 -4.676,1.802 -4.687,1.769 -4.548,1.693 -4.418,1.63 -4.17,1.553 -3.798,1.44 -3.346,1.308 -1.993,0.915 -1.316,0.718 -0.601,0.579 0.362,0.392 0.942,0.368 0.943,0.257 0.945,0.154 0.439,0.062 0,0"],["#bd740c",329.5732,650.4481,"M 0,0 C 0,0 -1.822,0.515 -3.581,3.11 -5.34,5.705 -5.512,9.651 -5.512,9.651 -4.688,9.302 -2.738,8.344 -1.265,6.177 0.499,3.582 0.439,0.93 0.387,0.086 c -0.809,1.4 -1.394,2.536 -1.781,3.321 0,0 -1.076,2.185 -1.501,2.191 -10e-4,0 -10e-4,0 -0.003,-10e-4 C -3.022,5.521 0.215,0 0.215,0 Z"],["#bd740c",330.4102,649.0541,"m 0,0 c 0,0 -1.565,-0.943 -4.805,-0.729 -3.238,0.214 -5.533,2.209 -5.533,2.209 0,0 0.553,0.38 1.491,0.71 1.835,0.645 3.807,0.405 3.807,0.405 C -2.893,2.348 -1.307,1.339 -0.097,0.568 0.062,0.467 0.192,0.38 0.278,0.322 -0.426,0.476 -1.469,0.687 -2.745,0.879 -4.722,1.177 -6.514,1.316 -6.52,1.266 -6.524,1.228 -5.547,0.936 -2.531,0.601 -1.373,0.472 0.235,0.129 0.235,0.129 Z"],["#bd740c",325.8848,652.2284,"m 0,0 c -0.846,0.069 -2.88,0.349 -4.868,1.844 -2.193,1.648 -3.008,3.778 -3.268,4.569 0,0 2.861,0.142 5.32,-2.088 2.459,-2.231 2.973,-4.118 2.973,-4.118 0,0 -3.688,3.06 -4.146,3.403 -0.457,0.343 -0.572,0.086 -0.429,-0.028 0.536,-0.43 3.262,-2.615 3.66,-2.946 C -0.587,0.495 -0.343,0.29 -0.343,0.29 -0.208,0.176 -0.092,0.078 0,0"],["#bd740c",294.2876,587.1239,"m 0,0 c 0,0 -1.144,0.543 -1.973,1.201 -0.829,0.658 -1.545,1.401 -1.545,1.401 0,0 -1.915,-3.317 -3.116,-4.689 -1.201,-1.373 -3.146,-2.574 -3.146,-2.574 0,0 0.086,-1.544 2.202,-3.46 2.116,-1.916 4.06,-2.059 4.06,-2.059 0,0 0.021,-0.01 0.058,-0.028 z"],["#bd740c",290.2842,607.1693,"m 0,0 c -2.897,1.412 -4.53,3.17 -5.405,4.318 -1.761,2.31 -2.669,5.054 -3.088,6.319 -0.405,1.224 -0.745,2.572 -1.658,4.661 -0.161,0.367 -0.578,1.305 -1.087,2.26 -0.85,1.594 -3.127,5.862 -7.549,8.607 -0.285,0.176 0.003,-0.014 -3.117,1.515 -2.608,1.278 -5.047,2.521 -9.923,5.005 0.182,-1.535 0.489,-2.771 0.744,-3.632 0.54,-1.825 1.012,-3.355 2.345,-4.69 0.386,-0.387 0.753,-0.639 1.487,-1.144 2.026,-1.393 3.226,-1.747 5.976,-3.174 1.334,-0.691 2.001,-1.037 2.402,-1.315 3.08,-2.133 4.474,-5.342 5.69,-8.235 0.791,-1.88 0.507,-1.692 1.23,-3.289 0.639,-1.409 1.745,-3.8 3.975,-6.177 2.171,-2.313 4.523,-3.671 6.262,-4.461 z"],["#bd740c",275.7007,619.1791,"m 0,0 c 0,0 -2.631,4.861 -4.433,6.034 -1.801,1.172 -5.204,2.459 -6.719,3.431 -1.516,0.973 -2.717,1.773 -2.717,1.773 0.096,-0.821 0.304,-1.947 0.786,-3.213 0.258,-0.675 0.856,-2.204 2.131,-3.678 C -8.73,1.776 -5.849,0.99 -4.318,0.572 -2.529,0.083 -0.996,-0.002 0,0"],["#bd740c",278.0454,613.2885,"m 0,0 c 0,0 -0.658,1.373 -1.087,2.66 -0.429,1.286 -0.972,2.602 -0.972,2.602 0,0 -2.259,-0.372 -5.09,0.571 -2.831,0.944 -4.832,2.374 -4.832,2.374 0,0 0.054,-1.454 1.002,-3.152 0.915,-1.641 2.112,-2.526 2.972,-3.139 3.383,-2.412 6.755,-2.193 7.235,-2.087 C -0.747,-0.166 0,0 0,0"],["#bd740c",281.5054,608.1415,"M 0,0 C 0,0 -1.487,1.887 -2.059,2.831 -2.631,3.774 -3.117,4.575 -3.117,4.575 -4.776,4.118 -6.046,4.196 -6.892,4.347 c 0,0 -0.95,0.169 -4.432,1.744 -0.009,-0.646 0.063,-1.928 0.829,-3.232 0.939,-1.595 2.35,-2.258 3.203,-2.659 2.205,-1.036 4.226,-0.832 5.004,-0.743 C -1.324,-0.434 -0.542,-0.199 0,0"],["#bd740c",285.9375,604.3954,"m 0,0 c 0,0 -1.344,0.887 -2.402,1.773 -1.058,0.887 -1.515,1.401 -1.515,1.401 0,0 -2.002,-0.772 -3.46,-0.743 -1.459,0.028 -2.975,0.343 -3.603,0.543 -0.629,0.2 -1.259,0.429 -1.259,0.429 0.221,-0.598 0.668,-1.562 1.573,-2.431 1.189,-1.141 2.492,-1.47 3.689,-1.773 0.951,-0.24 2.62,-0.641 4.661,-0.142 C -1.304,-0.696 -0.52,-0.306 0,0"],["#bd740c",288.4541,603.1088,"m 0,0 -1.83,0.858 c 0,0 -1.973,-1.258 -4.175,-1.316 -2.202,-0.057 -2.287,0.029 -3.117,0.172 -0.829,0.143 -1.973,0.477 -1.973,0.477 0.137,-0.436 0.38,-1.056 0.829,-1.707 1.423,-2.059 3.671,-2.625 4.375,-2.802 0.598,-0.15 1.653,-0.405 2.946,-0.2 0.991,0.157 2.402,0.629 2.402,0.629 -0.032,0.596 -0.02,1.337 0.114,2.173 C -0.323,-1.054 -0.164,-0.478 0,0"],["#bd740c",257.7427,640.454,"m 0,0 c 0,0 -6.462,3.775 -9.837,7.092 -3.374,3.317 -7.892,9.15 -7.892,9.15 0.221,-2.589 0.751,-4.652 1.201,-6.062 1.737,-5.45 4.75,-8.971 6.405,-10.866 1.696,-1.941 3.088,-3.098 4.118,-3.946 C -2.498,-7.519 -0.648,-7.973 0.4,-8.121 1.223,-8.237 1.92,-8.218 2.402,-8.178 1.739,-7.089 0.948,-5.51 0.458,-3.488 0.137,-2.166 0.023,-0.975 0,0"],["#bd740c",263.6475,623.683,"m 0,0 c 0,0 -1.33,1.93 -1.93,3.946 -0.6,2.016 -0.729,3.56 -0.729,3.56 l -0.3,0.387 c 0,0 -1.931,-0.344 -4.075,0.514 -2.145,0.858 -3.904,1.93 -5.748,3.474 -1.844,1.544 -3.345,3.432 -3.345,3.432 0,0 -1.073,-5.533 1.715,-8.665 C -12.855,4.9 -11.499,3.673 -9.993,2.722 -8.454,1.75 -7.043,1.253 -5.962,0.858 -4.106,0.179 -3.085,0.041 -2.745,0 -1.624,-0.135 -0.673,-0.08 0,0"],["#bd740c",266.9502,617.2064,"m 0,0 c -0.872,1.107 -1.196,2.068 -1.33,2.745 -0.082,0.419 -0.257,2.102 -0.257,2.102 l -1.201,1.115 c 0,0 -1.887,-0.986 -5.876,0.429 -3.989,1.415 -4.976,2.187 -5.705,2.616 -0.729,0.429 -1.587,1.33 -1.587,1.33 0.268,-2.501 1.163,-4.16 1.759,-5.062 3.808,-5.759 11.917,-5.479 12.567,-5.447 0.686,0.034 1.25,0.11 1.63,0.172"],["#bd740c",269.481,614.7611,"M 0,0 C 0,0 -0.686,0.343 -1.115,0.772 -1.544,1.201 -2.188,1.888 -2.188,1.888 -4.215,1.537 -5.897,1.62 -7.034,1.759 c -1.82,0.222 -3.201,0.706 -3.989,0.986 -0.922,0.328 -1.677,0.671 -2.231,0.944 0.17,-0.946 0.637,-2.798 2.102,-4.547 1.369,-1.633 2.911,-2.344 3.903,-2.788 3.489,-1.561 6.833,-1.206 8.493,-0.9 C 0.838,-4.008 0.184,-2.976 0,-1.544 -0.076,-0.952 -0.054,-0.426 0,0"],["#bd740c",274.5137,605.182,"M 0,0 C -0.675,0.587 -1,1.16 -1.172,1.587 -1.24,1.755 -1.361,2.178 -1.601,3.017 -1.666,3.049 -1.759,3.098 -1.869,3.162 -2,3.237 -2.318,3.429 -2.702,3.76 -2.774,3.822 -2.955,3.997 -3.317,4.346 -5.236,3.959 -6.797,4.013 -7.849,4.132 c -2.303,0.26 -4.358,1.078 -5.419,1.501 -0.03,0.012 -0.055,0.022 -0.071,0.029 0.12,-0.623 0.373,-1.531 0.957,-2.474 1.859,-2.999 5.392,-3.608 6.434,-3.789 C -3.341,-1.052 -1.177,-0.443 0,0"],["#bd740c",277.874,600.9071,"m 0,0 c 0,0 -0.744,0.972 -0.944,1.515 -0.2,0.544 -0.4,1.287 -0.4,1.287 0,0 -0.372,0.172 -0.801,0.458 -0.429,0.285 -0.743,0.543 -0.743,0.543 -1.087,-0.432 -2.617,-0.876 -4.461,-0.915 -0.966,-0.02 -2.08,-0.044 -3.375,0.4 0,0 -0.141,0.049 -1.915,0.744 0.196,-0.68 0.674,-1.984 1.858,-3.146 1.251,-1.226 2.602,-1.62 3.517,-1.887 0.888,-0.259 2.719,-0.767 4.89,-0.143 C -1.306,-0.837 -0.506,-0.357 0,0"],["#bd740c",283.9072,597.8759,"m 0,0 c 0,0 -1.601,0.028 -3.06,0.801 -1.458,0.772 -2.459,1.715 -2.459,1.715 0,0 -1.601,-1.172 -3.231,-1.43 -1.63,-0.257 -4.118,0.058 -4.118,0.058 0,0 0.869,-1.852 3.03,-2.962 1.357,-0.697 2.56,-0.773 3.404,-0.813 0.964,-0.046 3.288,-0.157 5.233,1.373 C -0.633,-0.812 -0.245,-0.342 0,0"],["#bd740c",287.8535,598.3334,"M 0,0 C 0,0 0.114,-1.544 0.257,-2.631 0.327,-3.16 0.4,-3.79 0.658,-4.575 0.669,-4.612 0.68,-4.642 0.687,-4.661 0.345,-4.964 -0.166,-5.365 -0.847,-5.73 c -1.724,-0.922 -3.324,-0.955 -4.014,-0.961 0,0 -2.656,-0.024 -4.976,1.372 -0.794,0.478 -1.515,1.115 -1.515,1.115 -0.204,0.181 -0.369,0.34 -0.486,0.458 1.373,-0.161 2.498,-0.062 3.259,0.057 1.139,0.178 2.543,0.396 3.89,1.43 0.792,0.608 1.287,1.285 1.572,1.744 0.574,0.028 1.219,0.096 1.916,0.229 C -0.77,-0.204 -0.369,-0.105 0,0"],["#bd740c",253.0962,621.0238,"m 0,0 c 0,0 -0.901,0.9 -1.587,2.316 -0.686,1.415 -1.116,3.174 -1.116,3.174 0,0 -0.557,-1.544 -0.729,-4.332 -0.171,-2.788 -0.214,-8.407 -0.214,-8.407 0,0 1.887,-2.788 3.088,-5.19 1.201,-2.402 2.96,-5.49 2.96,-5.49 l 0.472,1.458 c -0.904,2.712 -1.514,5.067 -1.931,6.906 -0.66,2.914 -0.99,4.412 -0.986,6.391 0,0 0,0.096 0.043,3.174"],["#bd740c",255.3408,601.9076,"m 0,0 c 0,0 -5.776,11.038 -8.75,14.927 -2.974,3.889 -6.349,6.577 -8.064,8.064 -1.716,1.487 -2.974,2.116 -3.66,2.516 -0.687,0.4 -1.888,0.972 -1.888,0.972 0.526,-0.419 1.21,-0.985 1.988,-1.68 0,0 2.048,-1.829 3.96,-3.982 5.588,-6.288 8.922,-13.839 8.922,-13.839 0.946,-2.142 1.577,-3.972 2.516,-6.692 0,0 0.509,-1.472 2.517,-7.778 L 0,-8.979 c -0.306,1.424 -0.553,3.277 -0.458,5.433 C -0.398,-2.207 -0.219,-1.015 0,0"],["#bd740c",248.335,594.2587,"m 0,0 -4.118,-3.475 c 0,0 0.258,-3.345 1.759,-8.064 1.501,-4.718 3.431,-7.591 3.431,-7.591 0,0 -0.858,4.675 -1.244,9.565 C -0.558,-4.675 0,0 0,0"],["#bd740c",272.0547,574.6136,"m 0,0 c -3.366,5.284 -6.838,9.055 -9.437,11.538 -3.598,3.44 -6.643,5.481 -7.506,6.048 -2.14,1.408 -4.071,2.441 -5.576,3.174 -0.062,-0.093 -0.3,-0.245 -0.3,-0.515 0,-0.343 -0.3,-5.576 -0.3,-5.576 0,0 1.565,-0.986 3.431,-2.3 1.328,-0.934 3.128,-2.265 5.233,-4.263 1.372,-1.301 2.348,-2.398 2.96,-3.087 0.722,-0.816 1.649,-1.956 3.474,-4.204 1.296,0.05 2.8,0.022 4.461,-0.172 C -2.242,0.49 -1.049,0.258 0,0"],["#bd740c",281.7485,571.2679,"m 0,0 c 0,0 -0.644,1.029 -1.072,1.758 -0.429,0.73 -0.773,1.545 -0.773,1.545 -4.589,2.277 -7.329,5.157 -8.75,6.905 -0.623,0.768 -2.328,2.895 -3.646,5.877 -1.63,3.688 -2.518,6.959 -2.53,6.863 -0.141,-1.118 -0.424,-4.903 -0.3,-5.963 0.041,-0.643 0.129,-1.381 0.3,-2.187 0.157,-0.743 0.354,-1.403 0.558,-1.973 0,0 2.573,-2.617 4.16,-4.761 1.587,-2.145 3.217,-4.976 3.217,-4.976 1.503,-0.426 3.08,-0.922 4.718,-1.501 C -2.666,1.074 -1.292,0.541 0,0"],["#bd740c",289.5122,564.6625,"m 0,0 c -1.234,0.4 -2.954,1.143 -4.547,2.616 -1.16,1.073 -1.223,1.581 -2.359,2.531 -1.136,0.95 -2.183,1.37 -5.19,2.359 -3.461,1.139 -5.191,1.708 -6.048,1.888 -3.519,0.738 -6.898,0.666 -8.793,0.514 -1.072,-0.086 -2.23,-0.386 -2.23,-0.386 1.07,-0.143 2.515,-0.376 4.203,-0.772 1.705,-0.4 3.139,-0.736 4.933,-1.501 2.069,-0.882 3.573,-1.889 4.332,-2.402 1.532,-1.036 1.654,-1.34 3.003,-2.188 1.636,-1.029 3.09,-1.609 3.86,-1.887 1.564,-0.565 4.392,-1.551 7.806,-0.986 C -0.591,-0.142 -0.235,-0.06 0,0"],["#bd740c",291.2705,565.1771,"m 0,0 c 0.093,0.804 0.142,1.766 0.072,2.845 -0.052,0.791 -0.158,1.506 -0.286,2.131 -3.53,0.747 -5.762,2.119 -7.078,3.345 -3.131,2.917 -5.061,6.22 -5.061,6.22 0.1,-0.591 0.268,-1.426 0.558,-2.402 0.355,-1.2 1.378,-4.245 3.946,-7.378 0.225,-0.276 1.35,-1.632 3.131,-3.045 0.331,-0.263 2.464,-1.931 3.86,-1.802 0.086,0.008 0.916,0.092 0.916,0.092 C 0.058,0.006 0.04,0.004 0,0"],["#bd740c",291.1421,564.5336,"m 0,0 c 0,0 -1.587,-0.3 -3.303,-1.544 -1.716,-1.244 -2.359,-1.544 -2.359,-1.544 0,0 -0.046,-0.031 -0.129,-0.086 1.101,-0.3 2.202,-0.6 3.303,-0.901 0.421,0.587 0.878,1.189 1.373,1.802 0.325,0.403 0.65,0.789 0.972,1.158 C -0.095,-0.743 -0.048,-0.372 0,0"],["#bd740c",294.4019,569.2089,"m 0,0 -2.659,1.587 c 0,0 0.343,-2.273 0.343,-3.732 0,-1.458 -0.343,-3.903 -0.343,-3.903 L 0,-4.461 Z"],["#bd740c",264.5483,585.2079,"m 0,0 c -0.229,0.807 -0.333,1.47 -0.386,1.93 -0.079,0.696 -0.131,1.712 -0.131,1.716 -0.534,0.55 -1.288,1.408 -2.014,2.574 -0.292,0.469 -0.973,1.622 -2.101,5.147 -0.811,2.533 -1.217,3.8 -1.459,5.362 0,0 -0.127,0.821 -0.429,5.447 0,0 -1.93,-2.831 -2.273,-7.764 -0.343,-4.933 0.558,-7.42 0.558,-7.42 C -6.901,6.083 -5.862,5.265 -5.147,4.675 -4.354,4.021 -3.721,3.443 -2.488,2.316 -1.439,1.358 -0.585,0.556 0,0"],["#bd740c",259.4014,641.369,"m 0,0 c 0,0 1.086,2.86 1.086,4.976 0,2.116 -1.544,4.918 -1.544,4.918 0,0 -1.029,-1.487 -1.315,-3.946 C -2.059,3.489 -0.629,0 -0.629,0 c 0,0 0.007,-0.008 0.243,-0.271 -0.078,4.593 -0.086,5.083 0.024,5.59 0.013,0.062 0.212,-1.17 0.233,-2.416 0.03,-1.748 -0.2,-3.124 -0.043,-3.153 0.03,-0.005 0.08,0.035 0.172,0.25"],["#bd740c",259.6147,641.2264,"m 0,0 c 0,0 2.436,1.703 4.42,2.141 1.984,0.437 4.96,-0.562 4.96,-0.562 0,0 -1.162,-1.361 -3.403,-2.162 -2.241,-0.801 -5.835,-0.061 -5.835,-0.061 0,0 -0.01,0.006 -0.31,0.193 C 4.157,0.419 4.618,0.513 5.069,0.73 5.124,0.756 3.924,0.705 2.75,0.469 1.104,0.138 -0.133,-0.382 -0.196,-0.228 -0.208,-0.198 -0.181,-0.138 0,0"],["#bd740c",262.1357,645.5585,"M 0,0 C 0.29,0.303 0.669,0.732 1.062,1.287 1.581,2.019 2.358,3.301 2.82,5.104 3.386,7.312 3.16,9.055 2.906,9.565 2.912,9.557 2.915,9.554 2.917,9.554 2.93,9.561 2.804,9.861 2.542,10.455 2.291,10.248 1.93,9.925 1.544,9.487 0.246,8.013 -0.233,6.473 -0.547,5.426 c 0,0 -0.401,-1.339 -0.525,-3.142 -0.059,-0.854 -10e-4,-1.246 0.053,-1.501 0,0 0.026,-0.12 0.279,-1.04 0,0 1.462,5.447 1.75,5.962 C 1.091,5.851 1.143,5.909 1.171,5.899 1.258,5.87 1.071,5.117 1.01,4.868 0.417,2.48 -0.429,0.064 -0.558,-0.322 -0.571,-0.361 -0.452,-0.341 -0.29,-0.214 -0.193,-0.143 -0.097,-0.072 0,0"],["#bd740c",262.7896,644.1644,"m 0,0 c 0.806,-0.196 2.376,-0.455 4.204,0.064 2.378,0.676 3.675,2.338 3.989,2.617 0.386,0.343 0.386,0.6 0.386,0.6 0,0 -2.617,0.558 -4.118,0.344 C 2.96,3.41 1.587,2.596 0.601,1.802 -0.386,1.008 -0.986,0.45 -0.986,0.45 -0.265,0.613 0.312,0.759 0.687,0.858 1.6,1.098 2.064,1.248 3.088,1.501 3.746,1.664 4.649,1.885 4.676,1.802 4.687,1.769 4.548,1.693 4.418,1.63 4.17,1.553 3.798,1.44 3.346,1.308 1.993,0.915 1.316,0.718 0.601,0.579 -0.362,0.392 -0.942,0.368 -0.943,0.257 -0.945,0.154 -0.439,0.062 0,0"],["#bd740c",265.7065,650.4481,"M 0,0 C 0,0 1.823,0.515 3.582,3.11 5.34,5.705 5.512,9.651 5.512,9.651 4.688,9.302 2.738,8.344 1.265,6.177 -0.499,3.582 -0.439,0.93 -0.386,0.086 c 0.808,1.4 1.393,2.536 1.78,3.321 0,0 1.076,2.185 1.501,2.191 10e-4,0 0.002,0 0.003,-10e-4 C 3.022,5.521 -0.214,0 -0.214,0 Z"],["#bd740c",264.8701,649.0541,"m 0,0 c 0,0 1.565,-0.943 4.804,-0.729 3.238,0.214 5.533,2.209 5.533,2.209 0,0 -0.552,0.38 -1.49,0.71 C 7.012,2.835 5.04,2.595 5.04,2.595 2.892,2.348 1.307,1.339 0.097,0.568 -0.062,0.467 -0.192,0.38 -0.279,0.322 0.425,0.476 1.469,0.687 2.745,0.879 4.721,1.177 6.513,1.316 6.52,1.266 6.524,1.228 5.547,0.936 2.531,0.601 1.373,0.472 -0.236,0.129 -0.236,0.129 Z"],["#bd740c",269.3955,652.2284,"m 0,0 c 0.845,0.069 2.879,0.349 4.868,1.844 2.192,1.648 3.007,3.778 3.267,4.569 0,0 -2.86,0.142 -5.319,-2.088 -2.459,-2.231 -2.974,-4.118 -2.974,-4.118 0,0 3.689,3.06 4.147,3.403 C 4.446,3.953 4.561,3.696 4.418,3.582 3.881,3.152 1.156,0.967 0.757,0.636 0.587,0.495 0.343,0.29 0.343,0.29 0.208,0.176 0.091,0.078 0,0"],["#eb222f",294.8867,600.765,"m 0,0 c -0.149,0 -0.229,-0.183 -0.302,-0.708 -0.512,-2.192 -1.036,-3.276 -1.385,-3.799 -0.426,-0.638 -0.416,-0.832 -0.364,-0.937 0.033,-0.066 0.097,-0.109 0.177,-0.109 0.211,0 0.595,0.294 0.708,0.545 0.037,0.079 0.085,0.177 0.145,0.294 0.16,0.306 0.383,0.731 0.584,1.252 0.007,-1.058 0.071,-2.983 0.437,-2.983 0.366,0 0.42,2.062 0.427,2.994 C 0.624,-3.968 0.842,-4.388 1,-4.692 1.064,-4.816 1.117,-4.923 1.156,-5.008 1.275,-5.264 1.66,-5.553 1.875,-5.553 c 0.079,0 0.144,0.043 0.177,0.109 0.052,0.105 0.051,0.299 -0.375,0.937 C 0.953,-3.421 0.476,-1.481 0.302,-0.708 0.219,-0.119 0.123,0 0,0"],["#eb222f",300.3613,600.765,"m 0,0 c -0.149,0 -0.229,-0.183 -0.302,-0.708 -0.512,-2.192 -1.036,-3.276 -1.385,-3.799 -0.426,-0.638 -0.416,-0.832 -0.364,-0.937 0.033,-0.066 0.097,-0.109 0.177,-0.109 0.211,0 0.596,0.294 0.708,0.545 0.037,0.079 0.085,0.177 0.145,0.294 0.16,0.306 0.383,0.731 0.584,1.252 0.007,-1.058 0.072,-2.983 0.437,-2.983 0.365,0 0.42,2.062 0.427,2.994 0.196,-0.517 0.415,-0.937 0.573,-1.241 0.064,-0.124 0.117,-0.231 0.156,-0.316 0.119,-0.256 0.503,-0.545 0.718,-0.545 0.08,0 0.145,0.043 0.178,0.109 0.052,0.105 0.051,0.299 -0.375,0.937 C 0.953,-3.421 0.476,-1.481 0.302,-0.708 0.219,-0.119 0.123,0 0,0"],["#eb222f",0,0,"m 298.708,622.8051 c 0,-0.618 -0.5,-1.118 -1.118,-1.118 -0.617,0 -1.118,0.5 -1.118,1.118 0,0.617 0.501,1.118 1.118,1.118 0.618,0 1.118,-0.501 1.118,-1.118"],["#0d2854",0,0,"m 317.1094,659.1927 c 0,-10.776 -8.734,-19.512 -19.51,-19.512 -10.776,0 -19.51,8.736 -19.51,19.512 0,10.775 8.734,19.51 19.51,19.51 10.776,0 19.51,-8.735 19.51,-19.51"],["#ffffff",304.1279,657.4476,"m 0,0 4.742,-4.759 -6.496,1.729 1.73,-6.495 -4.759,4.742 -1.745,-6.48 -1.745,6.48 -4.759,-4.742 1.729,6.495 -6.496,-1.729 4.742,4.751 -6.479,1.753 6.479,1.745 -4.742,4.759 6.496,-1.729 -1.729,6.487 4.759,-4.735 1.745,6.479 1.745,-6.479 4.759,4.735 L -1.754,6.52 4.742,8.249 0,3.49 6.479,1.745 Z"],["#0d2854",304.9668,659.1927,"m 0,0 c 0,-4.07 -3.298,-7.369 -7.367,-7.369 -4.071,0 -7.368,3.299 -7.368,7.369 0,4.069 3.297,7.368 7.368,7.368 C -3.298,7.368 0,4.069 0,0"],["#ffffff",297.5996,665.6967,"m 0,0 c 3.592,0 6.504,-2.912 6.504,-6.504 0,-3.592 -2.912,-6.504 -6.504,-6.504 -3.592,0 -6.504,2.912 -6.504,6.504 C -6.504,-2.912 -3.592,0 0,0"]];var m0={Rival:["AZJ BAE BCF BKM BNN BYS CAG CBJ","#14171e"],Taxi:["TDA TDE TDG TDV TDX TEA TED TEG TEM TEN","#ae0d19"],Patrol:["ANW ATD AXE BFV BKT BLA BLJ BPD","#14171e"],Hwy:["BKT BLJ BMD BMF BPD BPZ CAA CAB","#14171e"],Uber:["TDA TDE TDG TDV TDX TEA TED TEG TEM TEN","#ae0d19"],Post:["KEA KEB KEC KED KEF KEG KEH KEM KEN KEP","#006839"],Bin:["KEP KEZ KFA KFB KFC KFD KFE KFF KFG KFH","#006839"]},Uu=new Map,g0=new Set,ib=i=>i[Math.floor(Math.random()*i.length)];function hs(i,e=0){let t=i+e;if(!m0[i])return null;if(!Uu.has(t)){let[n,s]=m0[i],r;do{let o=(1+Math.floor(Math.random()*6560)).toString(9).padStart(4,"0").replace(/\d/g,c=>"012356789"[c]);r=ib(n.split(" "))+"-"+o}while(g0.has(r));g0.add(r),Uu.set(t,{text:r,ink:s})}return Uu.get(t)}function x0(i,{text:e,ink:t="#14171e"}){let{width:n,height:s}=i.canvas,[r,a]=e.split("-"),o=r.length===2||a.length===2,[c,l]=o?[640,300]:[760,320],u=Math.min(n/760,s/320);i.clearRect(0,0,n,s),i.save(),i.translate((n-c*u)/2,(s-l*u)/2),i.scale(u,u);let h=i.createLinearGradient(0,12,0,l-12);h.addColorStop(0,"#e5e6e2"),h.addColorStop(.23,"#fcfcf8"),h.addColorStop(1,"#efefeb");for(let[f,d]of[[0,"#666961"],[3,"#eceee9"],[8,"#aaaca8"],[11,h]])i.fillStyle=d,i.beginPath(),i.roundRect(f,f,c-2*f,l-2*f,24-f),i.fill();for(let f of[c*.25,c*.75])for(let d of o?[30,270]:[40])i.fillStyle="#888d8e",i.beginPath(),i.roundRect(f-29,d-10,58,20,9),i.fill(),i.fillStyle="#454947",i.beginPath(),i.roundRect(f-28,d-8,56,16,8),i.fill(),d<l/2&&(i.fillStyle="#b2b6b4",i.beginPath(),i.arc(f,d,10,0,Math.PI*2),i.fill(),i.fillStyle="#797c7b",i.fillRect(f-6,d-1,12,2));if(!o)for(let f of[c*.25,c*.5,c*.75]){i.fillStyle=f===c*.5?"#bec1be":"#70b7b9";for(let d=0;d<5;d++){let m=d*2*Math.PI/5;i.beginPath(),i.arc(f+8*Math.sin(m),284-8*Math.cos(m),6,0,2*Math.PI),i.fill()}i.fillStyle="#e5e8e4",i.beginPath(),i.arc(f,284,4,0,2*Math.PI),i.fill()}dr(i,e,c/2,o?150:168,c-42,o?182:176,t,!0),i.restore()}function b0(i){let e=[],t=[];function n(o,c,l,u=56){let h=new zn(l.map(([f,d])=>new te(f,d)),u);s(o,c,h.rotateZ(-Math.PI/2))}function s(o,c,l){let u=l.index?l.toNonIndexed():l,h=new be(c),f=new Float32Array(u.attributes.position.count*3);for(let d=0;d<f.length;d+=3)h.toArray(f,d);u.setAttribute("color",new Xe(f,3)),o.push(u)}let r=i;n(e,2237738,[[21.5,-10.5],[27,-11.6],[32,-10.6],[34,-9],[r,-7],[r,7],[34,9],[33,10.4],[28,11.6],[25,11.7],[22,11],[21.5,10],[21.5,-10.5]]);for(let o of[-5,0,5])n(e,790549,[[r+.03,o-.45],[r+.03,o+.45]]);n(e,1382172,[[23.4,11.4],[24,11.8],[24.4,11.6]]),n(t,3290684,[[19,10],[19,-10],[22,-10],[22,10],[19,10]]),n(t,3685444,[[0,3],[16.7,3],[17.4,3.8],[17.4,5],[16.7,5.4],[0,5.4]]),n(t,14080478,[[19,9],[20.4,10.8],[20.6,11.55],[22.6,11.55],[23,11],[22.6,10.4],[22,9]]),n(t,11712187,[[0,6],[7.6,6],[8.4,9],[7.4,10.35],[4,10.55],[0,10.55]],40),n(t,3554887,[[0,10.55],[3.4,10.55],[3.4,10.9],[0,10.9]],30),n(t,10923188,[[0,11.1],[2.9,11.1],[3.1,10.95],[0,10.95]],30);for(let o=0;o<5;o++){let c=o*Math.PI*2/5,l=(u,h,f,d)=>s(t,f,new vt(h,h,.6,d).rotateZ(Math.PI/2).translate(u,5.75,0).rotateX(c));l(10.3,1.32,2698546,12),l(10.46,.81,7436160,6);for(let u of[-1,1]){let h=new Yt;h.moveTo(6,-1.28),h.lineTo(10,-1.44),h.lineTo(19.45,-2.46),h.lineTo(21,-3.1),h.lineTo(21,3.1),h.lineTo(19.45,2.46),h.lineTo(10,1.44),h.lineTo(6,1.28),h.closePath();let f=new tn(h,{depth:1.72,bevelSize:.36,bevelThickness:.47,bevelSegments:2,steps:1});f.rotateY(Math.PI/2).rotateX(Math.PI/2);let d=f.attributes.position;for(let m=0;m<d.count;m++){let x=d.getY(m);d.setX(m,d.getX(m)+8.18+.086*(x-6)+.73*Math.sin((x-6)*.22))}f.computeVertexNormals(),f.rotateX(c+u*Math.PI/10),s(t,13159376,f)}}let a=new it;for(let o of[t,e]){let c=new $e({vertexColors:!0,metalness:o===t?.66:.03,roughness:o===t?.32:.83,side:st}),l=new ye(Fn(o),c);l.name=o===t?"TouringAlloy":"TouringTire",a.add(l)}return a}var zc={Patrol:[[79.6,34,149,34],[79.6,34,-135,34]],Hwy:[[80.2,35.35,155.8,35.35],[80.2,35.35,-133.6,35.35]]},sb={liner:[9607070,0,.95],navy:[1319223,.36,.245],porcelain:[16251132,.27,.235],zebra:[16251132,.27,.235],roof:[16777215,.25,.235],doors:[16777215,.27,.235],smoke:[2690324,.17,.13,.39],glass:[1188147,.21,.11,.56],clear:[11850987,.22,.105,.18],ruby:[10290705,.43,.18],redLens:[11730954,.2,.12,.45],black:[1119513,.24,.39],shadow:[527120,.16,.26],grille:[1975083,.25,.38],steel:[11647170,.83,.18],mirror:[12042954,.97,.065],seats:[2369586,.03,.63],cabin:[2172466,.06,.59],carpet:[2566449,0,.96],beam:[13951985,.5,.17],tail:[16717090,.35,.21],stop:[14487312,.2,.19],alloy:[13291734,.76,.24],hub:[3751753,.59,.32],disc:[6053217,.65,.48],brake:[4278353,.57,.32],rubber:[1908774,.02,.81]};function Ou([i,e,t,n=1]){return new $e({color:i,metalness:e,roughness:t,side:st,opacity:n,transparent:n<1,depthWrite:n===1,forceSinglePass:!0})}function Ca(i,e){i.customProgramCacheKey=()=>e,i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 unitPos;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
unitPos=position;`),t.fragmentShader=`varying vec3 unitPos;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+e)}}var _0="\u5927\u5B89",v0="020";function gr(i,e,t,n,s,r,a=!1){i.save(),i.translate(t,n),i.fillStyle=i.strokeStyle="#080b11",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.font=(a?"900 ":"bold ")+s+"px "+(a?'"Arial Black",Arial,sans-serif':'"BiauKai","Kaiti TC","DFKai-SB","KaiTi","PingFang TC",sans-serif'),a&&i.transform(1,0,-.085,1,0,0),i.lineWidth=s*(a?.027:.014);for(let o=0;o<e.length;o++){let c=(o-(e.length-1)/2)*r;i.strokeText(e[o],c,0,r*.94),i.fillText(e[o],c,0,r*.94)}i.restore()}function rb(i,e,t){let n=document.createElement("canvas");n.width=n.height=t?512:2048;let s=n.getContext("2d");s.scale(n.width/256,n.height/256),s.fillStyle="#f9fafc",s.fillRect(0,0,256,256);for(let a of[1,-1]){let u=function(f,d,m,x,g,p=!1){s.fillStyle="#0b111c",s.font="bold "+x+"px "+(p?"Arial":'"PingFang TC","Microsoft JhengHei",sans-serif'),s.textAlign="center",s.textBaseline="middle",s.fillText(f,d,m,g)};s.save(),s.translate(128,a>0?128:256);let o=f=>-a*f,c=o(e?37:42),l=o(e?-66:-61);if(e){let f="\u570B\u9053\u516C\u8DEF\u8B66\u5BDF\u5C40";for(let d=0;d<f.length;d++){let m=(d-3)*.29;s.save(),s.translate(c+32*Math.sin(m),-50-32*Math.cos(m)),s.rotate(m),u(f[d],0,0,9.2,9.1),s.restore()}}else gr(s,"\u81FA\u5317\u5E02\u653F\u5E9C\u8B66\u5BDF\u5C40",c,-75,9.4,9.15),gr(s,_0+"\u5206\u5C40",l,-75,12.7,13.5),gr(s,v0,l,-49.5,20.8,17.8,!0);s.save(),s.translate(c,e?-54:-52.5);let h=e?.9:.745;s.scale(h,h),p0(s,0,0),s.restore(),e&&u("711",l,-62,28,52,!0),s.restore()}let r=i.map=new It(n);r.colorSpace=lt,r.anisotropy=8,e||Ca(i,`
  float fwd=unitPos.z, y=unitPos.y;
  float seam=105.55-.00084*(y-64.)*(y-64.);
  float w=max(fwidth(fwd)*.5,.04);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.0152,.0382),smoothstep(seam-w,seam+w,fwd));
 `)}function ab(i){Ca(i,`
  float x=abs(unitPos.x),y=unitPos.y,z=unitPos.z;
  bool front=z>0.;
  float d=abs(z);
  float side=smoothstep(64.,86.,x);
  float fold=max(0.,(front?86.:99.)-y)*side;
  if(!front)fold=min(fold,44.);
  float p=d+(front?.63:.57)*x+fold*.83;
  if(!front) p+=max(0.,98.-y)*(1.-side)*.93;
  else p+=max(0.,79.-y)*(1.-side);
  float wave=front?(p-113.)/30.65:(p-190.)/25.6;
  float aa=clamp(fwidth(wave)*.52,.001,.35);
  float cut=1.-smoothstep(.239-aa,.239+aa,abs(fract(wave)-.5));
  float limit=front?5.:3.;
  float shoulder=front?step(71.,y):step(84.5,y);
  float flank=step(front?78.:74.,x);
  float mask=step(0.,wave)*step(wave,limit)*max(shoulder,flank)*step(d,front?241.:243.);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.009,.03),cut*mask);
 `)}function ob(i,e,t){let{geometry:n,material:s}=i,r=n.attributes.position;if(s.name==="zebra"&&ab(s),!e&&s.name==="navy"&&Ca(s,`
  // Extend the white sail panel to the crease at the base of the quarter light.
  float edge=102.8+.074*max(0.,-unitPos.z-123.);
  if(unitPos.z < -110. && abs(unitPos.x)>65.){
   float w=max(.03,fwidth(unitPos.y)*.5);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.94,.973),smoothstep(edge-w,edge+w,unitPos.y));
  }
 `),!e&&i.name==="black"&&Ca(s,`
  // Remove only the central pad in the intake. Keep the backing and both rails.
  if(unitPos.z>241.6 && abs(unitPos.x+.3)<13.1 && unitPos.y>63.8 && unitPos.y<68.6)discard;
 `),s.name==="grille"&&Ca(s,"if (abs(unitPos.x)<37.0) discard;"),s.name!=="doors"&&s.name!=="roof")return;let a=s.name==="roof";if(!a)s.map||rb(s,e,t);else{let c=document.createElement("canvas");c.width=e?1024:1200,c.height=e?1280:1720;let l=t?4:1;c.width/=l,c.height/=l;let u=c.getContext("2d");u.scale(1/l,1/l),u.fillStyle="#fafbfc",u.fillRect(0,0,c.width*l,c.height*l),e?(u.fillStyle="#dc142e",u.font="bold 375px Arial",u.textAlign="center",u.textBaseline="middle",u.fillText("711",512,833,810)):(u.scale(10,10),gr(u,"\u5317\u5E02",60,21,31,35),gr(u,_0,60,92,39,43),gr(u,v0,60,140,38,30,!0)),s.map=new It(c),s.map.colorSpace=lt,s.map.anisotropy=8}let o=[];for(let c=0;c<r.count;c++){let l=r.getX(c),u=r.getY(c),h=r.getZ(c);a?o.push(.5-l/120,e?(h+119)/152:(h+134)/172):o.push(.5-Math.sign(l)*h/256,(l>0?.5:0)+u/256)}n.setAttribute("uv",new Be(o,2))}function cb(i,e){function t(f,d,m,x){let g=new it,p=new it;g.name="Hinge_"+f,g.position.set(d,m,x),p.position.copy(g.position).negate(),i.add(g),g.add(p);for(let b of[...i.children])b.name.startsWith("move"+f+"_")&&p.add(b);return{hinge:g,panel:p}}let n=t("Bonnet",0,96,114),s=t("Deck",0,106.5,-178.5),r=new P(0,1,0),a=new P(-56,80,199),o=new P(-56,84,189).sub(n.hinge.position).applyAxisAngle(new P(1,0,0),-1.09).add(n.hinge.position).sub(a),c=new ye(new vt(.41,.41,o.length(),10).translate(0,o.length()/2,0),e.steel);c.position.copy(a),c.name="HoodProp",c.visible=!1,i.add(c);let l=new en().setFromUnitVectors(r,new P(1,0,0)),u=new en().setFromUnitVectors(r,o.normalize());function h(f,d,m,x){let g=[1,-1].map(p=>t((p>0?"L":"R")+f,d*p-.5,67,m).hinge);return p=>{g[0].rotation.y=-x*p,g[1].rotation.y=x*p}}return{front:h("F",84.5,100,1.08),rear:h("B",86,-20,1.04),hood:f=>{n.hinge.rotation.x=-1.09*Math.min(1,f/.8),c.visible=f>.8,c.quaternion.slerpQuaternions(l,u,Math.max(0,(f-.8)*5))},boot:f=>{s.hinge.rotation.x=1.31*f},carrier:s.panel,forRace(){let f=new Map;i.traverse(d=>{d.isMesh&&(d.name.startsWith("move")||d.name===d.material.name)&&(f.has(d.material)||f.set(d.material,[]),f.get(d.material).push(d))});for(let[d,m]of f){if(m.length<2)continue;let x=Fn(m.map(p=>p.geometry));if(!x)continue;let g=new ye(x,d);g.name=d.name,i.add(g);for(let p of m)p.removeFromParent(),p.geometry.dispose()}}}}function lb(i){let e=i.attributes.position,t=i.index.array,n=new Uint8Array(e.count);for(let r=0;r<e.count;r++){let a=Math.abs(e.getX(r)),o=e.getY(r),c=e.getZ(r);a>70.3&&a<73.4&&o>109.2&&o<113.5&&c>-143.5&&c<-135.25&&(n[r]=1)}let s;do{s=!1;for(let r=0;r<t.length;r+=3){let a=t[r],o=t[r+1],c=t[r+2];n[a]===n[o]&&n[a]===n[c]||(n[a]=n[o]=n[c]=0,s=!0)}}while(s);i.setIndex(new Xe(t.filter(r=>!n[r]),1))}function ub(i){let{position:e,normal:t}=i.attributes,n=new P,s=new P;for(let r=0;r<e.count;r++){let a=e.getX(r),o=e.getY(r)-117,c=e.getZ(r)+35,l=c<6;a>=0||-a+.52*o<(l?67.5:69.7)||(l?n.set(-1,.501+.0049*o-6e-4*c,-.017+14e-5*c-6e-4*o):n.set(-1,.489+.0032*o-72e-5*c,-.052+65e-5*c-72e-5*o),n.normalize(),s.fromBufferAttribute(t,r).dot(n)<0&&n.negate(),t.setXYZ(r,n.x,n.y,n.z))}t.needsUpdate=!0}function y0(i,e,t,n){let s=i==="tw-hwy",r=s?"Hwy":"Patrol",a=n>0,o=new it,c=o.userData;o.name=i,o.scale.setScalar(e/490),c.registration=hs(r,Math.max(0,n));let l={};for(let[f,d]of Object.entries(sb)){let m=Ou(d);m.name=f,l[f]=m}let u={};for(let f of[...t.children]){let d=l[f.material.name];f.material.dispose(),f.material=d,d===l.glass&&(d.side=Bt,d.envMapIntensity=1.09,d.transparent=!0),s&&d===l.black&&lb(f.geometry),s&&d===l.glass&&ub(f.geometry),s&&d===l.roof&&(d.side=Bt),!s&&d===l.glass&&(d.opacity=.845,d.envMapIntensity=.52,d.roughness=.21),a&&d===l.glass&&(d.opacity=1,d.transparent=!1,d.depthWrite=!0),ob(f,s,a),f.name.startsWith("wh")?(u[f.name.slice(0,4)]??=[]).push(f):o.add(f)}let h=s?null:b0(34.9);for(let f of[-1,1])for(let[d,m,x,g]of zc[r]){let p=new it,b=new it;if(p.name="axle",p.position.set(f*d,m,x),p.userData.radius=g,p.add(b),s)for(let _ of u["wh"+(f>0?"L":"R")+(x>0?"F":"B")]||[])_.geometry.translate(-f*d,-m,-x),_.material===l.brake?(_.name="BrakeCaliper",p.add(_)):((_.material===l.alloy||_.material===l.hub)&&(_.userData.stockAlloy=!0),_.material===l.disc&&(_.userData.stockDisc=!0),b.add(_));else{let _=h.clone();_.rotation.y=f<0?Math.PI:0,_.scale.setScalar(g/34.9),_.getObjectByName("TouringAlloy").userData.stockAlloy=!0,b.add(_)}o.add(p)}return!s&&!a&&o.children.some(f=>f.name.startsWith("moveBonnet_"))&&(l.glass.side=st,c.patrolPanels=cb(o,l),c.cabinView=f=>{l.glass.opacity=f?.035:.845,l.glass.envMapIntensity=f?.08:.52}),hb(o,l,s,a),o.updateMatrixWorld(!0),o}function hb(i,e,t,n){let{black:s,shadow:r,steel:a,beam:o}=e,c=i.userData,l=new Map,u=c.patrolPanels?new Map:l,h=l;function f(E,F,U,H,O,L=0,k=0){F.rotateX(k),F.rotateY(L),F.translate(U,H,O),h.has(E)||h.set(E,[]),h.get(E).push(F.index?F.toNonIndexed():F)}function d(E,F,U,H,O,L,k,z=0,B=0){f(E,z?new Yn(O,L,k,1,z):new kt(O,L,k),F,U,H,B)}function m(E,F,U,H,O,L,k=0){f(E,new vt(O,O,L,24),F,U,H,k,Math.PI/2)}let x=[-1,1],g=t?151:150.4,p=t?-14:-17,b=[1069502,13900583].map(E=>Ou([E,.32,.2])),_=[5409535,16729684].map(E=>Ou([E,.31,.19])),v=[],S=t?21:26;if(t)d(r,0,g-1,p,125,2.6,S+1,1.2),d(a,0,g+6.6,p,124.4,1.1,21,.55);else{let E=function(F,U,H,O,L,k,z,B){let Q=new Yt;Q.moveTo(H,-L),Q.lineTo(O-8.5,-L),Q.quadraticCurveTo(O,-L,O,-L+8.5),Q.lineTo(O,L-8.5),Q.quadraticCurveTo(O,L,O-8.5,L),Q.lineTo(H,L),Q.closePath();let se=new tn(Q,{depth:z,bevelSegments:1,bevelThickness:B,bevelSize:B,curveSegments:n?3:6});f(F,se,0,g+k,p,U<0?Math.PI:0,-Math.PI/2)};d(s,0,g+5.25,p,22,2.2,S,1),d(r,0,g-1,p,20,2.5,S+1,.55);for(let F of x){let U=F>0?1:0,H=b[U];if(E(r,F,9,62.6,13.05,-1.8,1.61,.45),E(H,F,10,62,12.57,.6,4.28,.43),E(H,F,10.4,61.66,12.22,5.58,.41,.66),d(_[U],F*62.46,g+2.84,p,.28,2.82,8.6,.13),!n){for(let O=-3;O<=3;O++)d(H,F*62.65,g+2.84,p+O*1.28,.11,2.87,.36);for(let O of[-9,-6,6,9])d(H,33*F,g+6.68,p+O,44,.22,.67);for(let O of[13,54])for(let L of[-10,10])f(s,new vt(.32,.37,.18,8),O*F,g+6.71,p+L)}}}for(let E of x)d(r,E*53,g-6,p,1.36,6,13,.66);d(t?a:s,0,g+2.8,p,19,6.45,S-1,1.1);for(let E of x){let F=E>0?1:0;d(s,49*E,g-6,p,8,9.4,15,1.4),d(r,49*E,g-9,p,10,2.5,17,1.1),t&&d(b[F],36*E,g+3,p,52.8,6.35,S,2.6);for(let H=0;H<(t?6:5);H++)if(d(a,E*(9.5+8.5*H),g+3,p,.42,t?6.5:4.4,S+.2),!n)for(let O of x){d(_[F],E*(13.7+8.5*H),g+3,p+(S/2+.05)*O,7.3,2.8,.25);for(let L=-2;L<=2;L++)d(b[F],E*(13.7+8.5*H+L*1.4),g+3,p+(S/2+.21)*O,.27,3,.1)}if(t)for(let H of[27,39])d(r,E*H,36,243.15,11.3,4.8,2.6,.7),d(_[F],E*H,36,244.6,9.6,2.5,.45);let U=Tn(E>0?16720146:1597183,114,56,E*40,g+4,p,!0);U.material.blending=ri,U.visible=!1,i.add(U),v.push(U)}if(c.flash=(E,F=0)=>{for(let U=0;U<2;U++){let H=F%.96-U*.48,O=E&&H>=0&&H<.435?H<.164||H>.24?1:.1:0;for(let L of[b[U],_[U]])L.toneMapped=!1,L.emissive.set(U?16716806:604927).multiplyScalar(O*(L===_[U]?9:4));v[U].visible=!!O,v[U].material.opacity=.55*O}},c.flash(!1),!t){let E=(F,U,H,O,L,k,z,B=0)=>f(F,new vt(L,k,z,n?8:18),U,H,O,0,B);if(E(r,-40,141.7,6,4.1,4.55,1.6),E(s,-40,142.9,6,3.1,3.75,1.05),E(s,-40,146.2,6,1.14,1.5,6.1),m(r,-40,150.8,6,3.6,6.8),m(s,-40,150.8,9.9,3.1,1.6),m(a,-40,150.8,10.72,2.42,.36),m(r,-40,150.8,11,2.18,.42),m(e.mirror,-40,150.8,11.24,1.39,.21),!n){for(let F of x)d(s,-40+3.55*F,149,6,.72,5,2.6,.28);d(s,-40,146.8,6,7.8,1,3,.3)}h=u,E(r,-65,105.4,-208,2.8,3.7,2),E(s,-65,106.9,-208.4,1.45,2.45,1.75,-.57),E(s,-65,108.7,-209.7,.85,1.3,3.7,-.64),E(r,-65,114,-213.9,.24,.51,10.9,-.68),h=l,d(r,-.3,66,243,27.4,.58,2.2,.15);for(let F of[-12.9,-.3,12.3])d(r,F,66.14,242.55,.57,4.97,2.45,.14);for(let F=0;F<6;F++)d(s,0,29.6+F*4.72,240.15-F*.04,75,1.46,2.1,.52);for(let F of x)m(r,52*F,35,234.9,5.15,6,F*.17),m(a,52.5*F,35,237.92,3.9,1.2,F*.17),m(o,52.65*F,35,238.58,3,.4,F*.17)}t&&(d(s,0,134,-119.1,29,3,5,1),d(e.stop,0,133.7,-121.6,24,1.45,.7,.29));let y=t?[41,246.5]:[44.5,246.4],C=t?[72,233.9]:[74,239.5];for(let[E,[F,U]]of[[1,y],[-1,C]])if(h=E<0?u:l,d(r,0,F,E*(U-2.1),39.4,16.9,4,1),E<0)for(let H of x)d(o,H*11,F+9,-U+1,5,.65,1.7);let D=[[i,l]];u!==l&&D.push([c.patrolPanels.carrier,u]);for(let[E,F]of D)for(let[U,H]of F){let O=new ye(Fn(H),U);O.name="UnitGear_"+U.name,E.add(O)}let T=[];if(!n)for(let E of x){let F=Tn(15201535,48,26,E*(t?66:72),t?71:75,t?219:211);F.rotation.y=E*.48,F.material.opacity=.54,F.visible=!1,i.add(F),T.push(F)}let M=-1;c.sedanLights=(E,F=!1)=>{let U=+E+2*F;if(M!==U){M=U;for(let H of T)H.visible=E;o.emissive.set(14939647).multiplyScalar(E?3.6:0),e.tail.emissive.set(16716292).multiplyScalar(F?3.4:E?1.6:.16),e.ruby.emissive.set(15926785).multiplyScalar(F?1.35:E?.45:.022),e.stop.emissive.set(16717313).multiplyScalar(F?6:0),i.dispatchEvent({type:"headlights",on:E})}}}function fb(i,e){let t=(r,a)=>{i.fillStyle=r,e?i.stroke(new Path2D(a)):i.fill(new Path2D(a))},n="#fffefa",s="#ffcf07";t(n,`M70 103 119 57Q132 44 149 44L302 33 262 59 158 66 147 79
  244 72Q278 69 254 103Q242 126 210 129L143 137Q112 138 20 178L100 114
  193 107Q205 107 212 92Z`),t(n,"M249 126 303 38 341 35 320 71 382 33 425 30 361 72 425 109 367 116 314 82 291 122Z"),t(n,"M421 30 462 26 489 52 531 23 579 19 504 71 483 105 428 127 463 72Z"),t(s,`M120 152Q182 140 330 129Q367 126 347 158L339 172Q326 193 304 197
  L278 202 338 236 268 246 205 205 224 190 279 177Q296 174 300 155L228 162
  172 251 96 275 174 163Q179 158 120 152Z`),t(s,`M373 125 422 120 383 188Q381 192 386 192L432 187Q439 187 444 177
  L477 117 522 112 473 196Q463 214 441 216L357 226Q321 228 338 193Z`),t(s,`M467 216 495 185 589 175Q596 174 599 161L530 168Q493 173 517 136
  Q528 113 556 110L671 98 641 125 566 133Q559 133 556 146L619 139
  Q655 136 632 175Q620 198 596 201Z`),t(s,"M627 199 683 97 730 92 709 130 767 124 787 86 852 78Q839 84 834 92L781 184 723 200 756 147 696 153 672 194Z"),t("#ff8010","M110 292Q260 241 740 206Q473 245 300 274Q345 251 110 292Z")}function db(i,e){i.save(),i.translate(114,9.1),i.transform(.211,-.016,-.052,.201,0,0),i.fillStyle="#fffefa";let t=n=>e?i.stroke(new Path2D(n)):i.fill(new Path2D(n),"evenodd");t("M6 6H98L91 17H0Z M10 23H92V72H10Z M24 34V42H78V34Z M24 52V61H78V52Z M5 78H101L94 90H0Z"),t("M44 0H58V99L44 103Z"),i.translate(108,0),t("M3 5H36V16L27 42Q46 75 19 78L15 66Q31 66 15 43L23 17H15V98L3 102Z"),t("M40 3H54L61 16H47Z M82 2H98L87 16H73Z M37 18H104L97 30H37Z"),t("M54 28H73Q60 42 38 51L32 41Q48 35 54 28Z"),t("M63 32Q84 52 78 85Q76 101 61 101H51L47 89H59Q69 89 65 68Q64 53 53 41Z"),t("M57 46L64 55Q53 65 36 72L31 62Q51 53 57 46Z M64 62L68 74Q55 88 36 96L30 85Q49 77 64 62Z"),t("M73 30H84L86 46L98 35L106 45L90 58Q96 76 108 85L99 98Q75 77 73 30Z"),i.restore()}function M0(i,e,t){i.save(),i.translate(e,t),i.lineJoin="round";let n="#091b35";i.fillStyle=n,i.fill(new Path2D("M-4 10L25 7L18 10Z M-11 15L17 11L12 14Z M-2 25L20 19L16 23Z M65 6L120 1L101 5Z M105 31L170 23L155 29L61 34Z")),i.fill(new Path2D("M-2.5 16.6L1.2 16.1L-3 21.4L-6.7 21.9Z M2.7 16L7.8 15.4L3.6 20.6L-1.5 21.2Z M159 14L166 13L161 21L154 22Z M168 13L172 12.5L167 20.5L163 21Z")),i.fill(new Path2D("M18 25L29 24L29 29L18 29Z")),i.fillStyle="#ff7214",i.fill(new Path2D("M-6.8 17.1L-4.1 16.8L-8.3 22.1L-11 22.4Z M174 12L177 11.6L172 19.6L169 20Z")),i.fillStyle="#fffefa",i.fill(new Path2D("M-4 25L13 18L10 21Z M76 8L132 1L99 8Z M142 28L177 22L151 28Z"));for(let[s,r]of[["#fffefa",6.6],[n,5.5],[null,0]])s&&(i.strokeStyle=s),i.save(),i.translate(5,2.7),i.scale(.123,.102),i.translate(-20,-19),r&&(i.lineWidth=r/.111),fb(i,!!r),i.restore(),r&&(i.lineWidth=r/.202),db(i,!!r);i.fillStyle="#ff7214",i.fill(new Path2D("M91 32.5L164 24.5L145 29Z")),i.restore()}var Bu={Taxi:[[86.6,37.7,140,37.7],[86.6,37.7,-150.2,37.7]],...zc,Uber:[[86.6,37.7,140,37.7],[86.6,37.7,-150.2,37.7]],Post:[[55.7,24.6,177,24.3],[52,24.3,-103.3,24.3]],Bin:[[55.7,24.6,177,24.3],[52,24.3,-103.3,24.3]]},pb={"tw-taxi":"Taxi","tw-patrol":"Patrol","tw-hwy":"Hwy","tw-uber":"Uber","tw-post":"Post","tw-bin":"Bin"};function S0(i,e,t,n=0){let s=pb[i];if(zc[s])return y0(i,e,t,n);let r=new it;r.name=i,r.scale.setScalar(e/490),r.add(t);let a={},o={};t.traverse(L=>{if(!L.isMesh)return;let k=L.material;a[k.name]=k,k.name==="paint"&&(L.userData.garageSlot=501),k.transparent&&(k.depthWrite=!1,k.forceSinglePass=!0),L.name.startsWith("wh")&&(o[L.name.slice(0,4)]??=[]).push(L)});let{paint:c,steel:l,trim:u}=a,h=s==="Uber"?h0(n):null;h&&l0(t,l),(h||s==="Taxi"&&n<=0)&&c0(r,t,c,!!h);let f=(L,k=.33,z=.32)=>new $e({color:L,metalness:k,roughness:z}),d=f(1053981,.16,.49),m=f(16185851),x=f(11450302,.75),g=f(12652828),p=f(16750865);g.name="TruckTail",m.name="FleetWhite";let b=new Map;function _(L,k,z,B,X,Q=0,se=0,he=0){k.rotateX(Q),k.rotateY(se),k.rotateZ(he),k.translate(z,B,X),b.has(L)||b.set(L,[]),b.get(L).push(k.index?k.toNonIndexed():k)}function v(L,k,z,B,X,Q,se,he=0,Ne=0){_(L,he?new Yn(X,Q,se,2,he):new kt(X,Q,se),k,z,B,Ne)}function S(L){for(let[k,z]of b){let B=new ye(Fn(z),k);if(k===c&&(B.userData.garageSlot=501),k===d&&(s==="Post"||s==="Bin")){let X=B.geometry.attributes.position,Q=[];for(let se=0;se<X.count;se++)Math.abs(X.getZ(se)+139)<2.1&&X.getY(se)<5&&Q.push([se,X.getY(se)]);r.userData.liftFlaps=se=>{for(let[he,Ne]of Q)X.setY(he,Ne+Math.max(0,se-2));X.needsUpdate=!0}}L.add(B)}b.clear()}for(let L of[-1,1])for(let[k,[z,B,X,Q]]of Bu[s].entries()){let se=new it,he=new it;se.name="axle",se.position.set(L*z,B,X),se.userData.radius=Q,se.add(he),r.add(se);let Ne="wh"+(L>0?"L":"R")+(k?"B":"F");for(let Fe of o[Ne]){if(h&&Fe.material.name!=="rubber"){Fe.removeFromParent(),Fe.geometry.dispose();continue}let Y=Fe.material.name;if(s==="Taxi"&&Y==="brake"){se.add(Fe),Fe.position.sub(se.position),Fe.name="BrakeCaliper";continue}s==="Taxi"&&Y==="wheel"&&(Fe.userData.stockAlloy=!0),he.add(Fe),Fe.position.sub(se.position),h&&u0(Fe)}if(h){let Fe=h.alloy.clone(),Y=h.brake.clone();Fe.userData.stockAlloy=!0,L<0&&(Fe.rotation.y=Math.PI),Y.scale.x=L,he.add(Fe),se.add(Y)}}let y='"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", "Noto Sans CJK TC", "Heiti TC", Arial, sans-serif';function C(L,k,z){let B=document.createElement("canvas");B.width=L,B.height=k;let X=B.getContext("2d");function Q(he,Ne,Fe,Y,J,xe=L){X.fillStyle=J,X.font="800 "+Y+"px "+y,X.textAlign="center",X.textBaseline="middle",X.fillText(he,Ne,Fe,xe)}z(X,Q);let se=new It(B);return se.colorSpace=lt,se.anisotropy=8,new $e({map:se,transparent:!0,forceSinglePass:!0,depthWrite:!1,alphaTest:.02,roughness:.39,metalness:.13,side:st,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}function D(L,k,z,B,X,Q,se){let he=new ye(new Zt(X,Q),L);return he.position.set(k,z,B),he.rotation.y=se,r.add(he),he}function T(L,k,z,B,X,Q,se=["paint"],he=70,Ne=!1){let Fe=C(Math.ceil(B*5),Math.ceil(X*5),(Ve,at)=>{Ve.scale(5,5),Q(Ve,at,Ce=>B/2-L*(Ce-k),Ce=>X/2+z-Ce)}),Y=new Map,J=new P,xe=new P,Re=[0,1,2].map(()=>new P),Ae=["frame"];r.userData.crossPanels&&(Ne?Ae.length=0:Ae.push(L===1?"dFL":"dFR"),Ae.push(L===1?"dBL":"dBR"));for(let Ve of se)for(let at of Ae){let Ce=t.getObjectByName(at+"_"+Ve);if(!Ce)continue;Y.has(Ce.parent)||Y.set(Ce.parent,{positions:[],uv:[],normals:[]});let{positions:ne,uv:I,normals:ee}=Y.get(Ce.parent);Ce.updateWorldMatrix(!0,!1);let ae=Ce.geometry,le=ae.attributes.position,oe=ae.attributes.normal,we=ae.index,de=r.matrixWorld.clone().invert().multiply(Ce.matrixWorld);for(let Me=0;Me<we.count;Me+=3){for(let R=0;R<3;R++)Re[R].fromBufferAttribute(le,we.getX(Me+R)).applyMatrix4(de);if(!(Re.every(R=>R.x*L<he)||Re.every(R=>R.z<k-B/2)||Re.every(R=>R.z>k+B/2)||Re.every(R=>R.y<z-X/2)||Re.every(R=>R.y>z+X/2)))for(let R=0;R<3;R++)J.copy(Re[R]),ne.push(J.x+(U?L*.135:0),J.y,J.z),xe.fromBufferAttribute(oe,we.getX(Me+R)),ee.push(xe.x,xe.y,xe.z),I.push(.5-L*(J.z-k)/B,.5+(J.y-z)/X)}}for(let[Ve,{positions:at,uv:Ce,normals:ne}]of Y){if(!at.length)continue;let I=new Qe;for(let[ae,le,oe]of[["position",at,3],["normal",ne,3],["uv",Ce,2]])I.setAttribute(ae,new Be(le,oe));let ee=new ye(I,Fe);U&&n<=0&&r.addEventListener("cabinview",({inside:ae})=>{ee.visible=!ae}),r.add(ee),Ve!==t&&Ve.attach(ee)}return Fe.map}function M(L,k,z,B,X,Q="#111423",se=200,he=y){L.font="800 "+X+"px "+he,L.fillStyle=Q,L.textAlign="center",L.textBaseline="middle",L.fillText(k,z,B,se)}function E(L,k,z,B){L.save(),L.translate(k,z),L.fillStyle="#132d4b",L.beginPath(),L.arc(0,0,B,0,7),L.fill(),L.fillStyle="white",L.beginPath(),L.arc(0,0,.88*B,0,7),L.fill(),M(L,"\u90F5",0,0,1.42*B,"#cf1a28",B*1.53),L.restore()}function F(L,k,z,B,X=!1){L.save(),L.scale(z/360,B/120);let Q=se=>k===1?se:360-se;L.fillStyle="white",L.fillRect(1,1,358,36),E(L,Q(24),19,11),M(L,k===1?"\u4E2D\u83EF\u90F5\u653F":"\u653F\u90F5\u83EF\u4E2D",Q(79),19,21,"#07543b",84),M(L,k===1?"\u81FA \u5317 \u90F5 \u5C40":"\u5C40 \u90F5 \u5317 \u81FA",Q(67),X?93:88,22,"white",110);for(let[se,he]of[["#173566",[[180,117],[216,117],[275,67],[275,37]]],["#e31825",[[281,34],[359,0],[359,22],[281,61]]],["#fff",[[281,68],[359,29],[359,57],[281,98]]]]){L.fillStyle=se,L.beginPath();for(let[Ne,Fe]of he)L.lineTo(Q(Ne),Fe);L.closePath(),L.fill()}L.fillStyle="#ffc424",L.fillRect(1,X?74:111,358,3),L.restore()}r.userData.registration=hs(s,Math.max(0,n));let U=s==="Taxi"||s==="Uber";U&&($d(r,t),n<=0&&i0(r,t,s==="Taxi"));function H(L,k,z,B,X,Q){let se=L.image.getContext("2d"),he;function Ne({text:Fe}){Fe!==he&&(he=Fe,se.clearRect(k-B/2-1,z-X/2-1,B+2,X+2),dr(se,Fe,k,z,B,X,Q),L.needsUpdate=!0)}Ne(r.userData.registration),r.addEventListener("platechange",Ne)}let O={shape:_,box:v,mat:f,paint:c,black:d,metal:x,red:g};if(U||f0(s,t,r,O),s==="Taxi"){v(d,0,171,-34,44,3.8,18,1.8);let L=new _t({color:16774351,toneMapped:!1}),k=new Yn(43,14.5,16,5,5.7),z=k.attributes.position;for(let Q=0;Q<z.count;Q++)z.setX(Q,z.getX(Q)*(1-.008*z.getY(Q)));k.computeVertexNormals(),_(L,k,0,179,-34);let B=C(512,172,(Q,se)=>se("TAXI",256,91,158,"#0c1722",474)),X=[];for(let Q of[-1,1]){D(B,0,179,-34+Q*8.1,32,10,Q>0?0:Math.PI);let se=Tn(16771498,78,33,0,179,-34+Q*8.35);se.rotation.y=Q>0?0:Math.PI,se.material.opacity=.09,r.add(se),X.push(se);let he=T(Q,-55,78,302,65,(Ne,Fe,Y,J)=>M0(Ne,Y(0)-82,J(81.5)));H(he,151+Q*18,19.5,55,11.5,"#b51e23")}r.addEventListener("headlights",({on:Q})=>{L.color.set(Q?16776170:16773314);for(let se of X)se.material.opacity=Q?.25:.09})}else if(s==="Uber")a0(r,T,n<=0);else{let L=s==="Bin",k=C(1024,256,(B,X)=>{L?(B.fillStyle="#182029",B.fillRect(117,69,790,118),X("\u6CE8\u610F\u505C\u9760\u3000\u4FDD\u6301\u8DDD\u96E2",512,131,84,"#ffcc42",745)):(E(B,144,128,95),X("\u4E2D\u83EF\u90F5\u653F",618,131,165,"white",675))}),z=C(1024,96,B=>{B.fillStyle="#ffce00",B.fillRect(0,0,1024,96),B.fillStyle="#15181c";for(let X=-100;X<1100;X+=110)B.beginPath(),B.moveTo(X,0),B.lineTo(X+52,0),B.lineTo(X+112,96),B.lineTo(X+60,96),B.fill()});if(v(d,0,53,-50,133,10,377,2),L){d0(r,O),v(c,0,112,-8,142,116,280,23),v(c,0,118,-150,144,105,59,12,-.23),v(u,0,97,-178,114,67,25,8),v(l,0,97,-190,104,38,7,2,-.4),v(d,0,63,-209,121,12,61,3),v(c,0,64,-239,129,29,9,4),D(z,0,69,-244,122,12,Math.PI),D(k,0,143,-186.75,99,23,Math.PI).rotation.x=-.23;for(let B of[-1,1]){for(let X of[109,91,-111,-125])v(c,70*B,110,X,7,84,6,2);v(c,62*B,101,-198,19,114,38,8,.55),v(d,72*B,103,-189,5,107,8,2,.55),v(x,74*B,134,-170,5,58,6,2,.55),v(c,69*B,99,-205,9,82,11,2,.55);for(let X of[-204,-171])_(l,new vt(6,6,6,24),B*75,X===-204?79:133,X,0,0,Math.PI/2);v(d,B*53,58,-24,29,6,105,2)}}else{v(c,0,123,-48,140,133,378,5);for(let B of[59,186])v(x,0,B,-48,143,5,380,2);v(d,0,123,-237,137,122,3);for(let B of[-1,1]){v(c,33*B,123,-239,65,119,3),v(x,B*40,123,-242,2,116,3),v(x,B*32,91,-244,19,3,2);for(let X of[79,122,164])v(x,B*61,X,-242,13,5,4,1);for(let X of[-231,136])v(x,B*70,122,X,3,126,5);v(x,66*B,33,30,5,7,138,1),v(x,66*B,46,30,5,7,138,1);for(let X of[-30,90])v(l,64*B,44,X,6,30,4)}D(k,0,137,-241,74,19,Math.PI),D(z,0,61,-241,133,6,Math.PI)}v(d,0,40,-240,137,19,8,2),v(x,0,26,-241,142,6,7,2);for(let B of[-1,1]){if(L){let Q=C(1200,400,(he,Ne)=>{let Fe='"BiauKai","Kaiti TC","DFKai-SB",'+y,Y=(J,xe,Re,Ae)=>{let Ve=Array.from(J);B<0&&Ve.reverse(),Ve.forEach((at,Ce)=>M(he,at,600+(Ce-(Ve.length-1)/2)*Re,xe,Ae,"#191e26",Ae,Fe))};Y("\u81FA\u5317\u5E02\u74B0\u4FDD\u5C40",94,184,110),Y("\u5783\u573E\u8ECA",329,376,78)});D(Q,B*71.2,111,-5,188,73,B*Math.PI/2);let se=C(1200,120,he=>{he.fillStyle="#fbfcf8",he.fillRect(0,0,1200,120),he.fillStyle="#bd2021";for(let Ne=-1;Ne<11;Ne++)he.beginPath(),he.moveTo(Ne*120,120),he.lineTo(Ne*120+60,120),he.lineTo(Ne*120+120,0),he.lineTo(Ne*120+60,0),he.fill()});for(let he of[32,47])v(d,B*67,he,29,3,9,115,1),D(se,B*68.65,he,29,114,7,B*Math.PI/2)}else{let Q=C(1800,600,se=>{se.scale(5,5),F(se,B,360,120)});D(Q,B*70.25,123,-48,360,120,B*Math.PI/2)}let X=T(B,192,86,67,35,(Q,se,he,Ne)=>{M(Q,L?"\u81FA\u5317\u5E02\u653F\u5E9C\u74B0\u5883\u4FDD\u8B77\u5C40":"\u4E2D\u83EF\u90F5\u653F\u80A1\u4EFD\u6709\u9650\u516C\u53F8",he(194.6),Ne(89.8),5,L?"#141619":"white",35)},["paint"],55);H(X,33.5-B*2.6,23,35,6.3,L?"#194328":"white"),v(g,B*47,40,-244,22,10,2,1),v(m,B*32,40,-244,7,10,2,1),v(p,B*62,40,-244,6,10,2,1),v(d,B*55,28,-139,28,50,4,1)}}if(S(r),h){for(let k of r.children)k.name==="axle"&&(k.position.y+=2.2);r.userData.rideDrop=2.2*r.scale.y,r.position.y=-r.userData.rideDrop}return r.updateMatrixWorld(!0),r}var Hc={...Bu,Revuelto:[[91.3,35.29,130.76,35.29],[89.55,38.81,-156.61,38.04],/^Wheel_/,21],Chiron:[[88,39.89,142.12,39.6],[87.8,40.02,-152.59,40],/^(Wheel-|Brake_rotor_)/,2],F40:[[87.2,36.19,126.69,36.19],[87,36.19,-146.24,36.19],[1,19,27]],XJ220:[[92.1,31.74,131.1,31.45],[84.69,33.58,-132.6,33.58],[5,12,13,14],13],959:[[87.28,36.83,139.32,36.84],[88.73,36.86,-122.38,36.84],[9,10,11,12,13,14,15,16,17],[15,16]],Zonda:[[87.43,39.59,139.55,39.5],[92.35,39.63,-168.85,39.5],/^mesh_(1[789]|2[0-8])$/,2],A80:[[85.35,34.04,143.09,34.04],[84.6,34.04,-134.66,34.04],/^Object_(18|20|22|23|25|26|28|30|32|33|119|120|135|137|139|141)$/,11],GC8:[[82.65,34.54,148.15,34.54],[82.63,34.54,-134.92,34.54],[38,39,72,73,74,79],38],F56:[[93.4,38.93,147.7,38.93],[93.4,38.93,-166.82,38.93],/^(wheel[FR][LR]_|body_14$)/,16],500:[[94,39.35,141.2,39.35],[90,39.35,-166.03,39.35],[0,1,5,6],6]};function T0(i){let[e,t]=Hc[i];return[e,e,t,t].map(([n,s,r],a)=>(i==="GC8"&&(n=[83.06,82.25,80.63,84.62][a],r=[147,149.29,-135.38,-134.45][a]),new P(a%2?-n:n,s,r).multiplyScalar(.001)))}function w0(i,e){let t=i.getObjectByName("body_14"),n=["wheelFL_4","wheelFR_4"].map(u=>i.getObjectByName(u));if(t?.geometry.attributes.position.count!==3286||n.some(u=>u?.userData.garageSlot!==17))return;let s=e/490,r=T0("F56").slice(0,2).map(u=>u.multiplyScalar(1e3)),a=new P;for(let u of[t,...n]){let h=u.geometry,f=h.attributes.position,d=u.matrixWorld.clone().invert();for(let m=0;m<f.count;m++){if(a.fromBufferAttribute(f,m).applyMatrix4(u.matrixWorld).divideScalar(s),a.z<0)continue;let x=r[a.x<0?1:0];if(a.sub(x),u===t){a.y+=.82,a.z+=3.25;let g=Math.hypot(a.y,a.z);if(g>17.4){let p=(17.4+.6*(g-17.4))/g;a.y*=p,a.z*=p}}else a.x-=Math.sign(x.x)*.9;a.add(x).multiplyScalar(s).applyMatrix4(d),f.setXYZ(m,a.x,a.y,a.z)}f.needsUpdate=!0,h.boundingBox=h.boundingSphere=null}let o=new it;o.scale.setScalar(s/i.scale.x),i.add(o);let c=new Ki(18.52,24,-.929,1.858);c.attributes.position.setX(0,11.1),c.rotateY(-Math.PI/2);let l=new $e({color:3356476,roughness:.73,metalness:.4,side:st});r.forEach((u,h)=>{let f=new ye(c,l);f.name="FrontPad",f.userData={rimHub:h,caliper:!0,discOffset:Math.sign(u.x)*1.65},f.position.copy(u),f.position.x+=f.userData.discOffset,o.add(f)})}var A0=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),_=0;_<p.length;++_){var v=p.charCodeAt(_);b[_]=v>96?v-97:v>64?v-39:v+4}for(var S=0,_=0;_<p.length;++_)b[S++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,S)}function c(p,b,_,v,S,y,C){var D=p.exports.sbrk,T=v+3&-4,M=D(T*S),E=D(y.length),F=new Uint8Array(p.exports.memory.buffer);F.set(y,E);var U=b(M,v,S,E,y.length);if(U==0&&C&&C(M,T,S),_.set(F.subarray(M,M+v*S)),D(M-D(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(_){var v=_.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function m(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(_),S=h.length;S<p;++S)h[S]=d(v);for(var S=p;S<h.length;++S)h[S].object.postMessage({});h.length=p,URL.revokeObjectURL(v)}function x(p,b,_,v,S){for(var y=h[0],C=1;C<h.length;++C)h[C].pending<y.pending&&(y=h[C]);return new Promise(function(D,T){var M=new Uint8Array(_),E=++f;y.pending+=p,y.requests[E]={resolve:D,reject:T},y.object.postMessage({id:E,count:p,size:b,source:M,mode:v,filter:S},[M.buffer])})}function g(p){var b=p.data;if(!b.id)return self.close();self.ready.then(function(_){try{var v=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],v,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,b,_,v,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,_,v,r.exports[l[S]])},decodeIndexBuffer:function(p,b,_,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,_,v)},decodeIndexSequence:function(p,b,_,v){c(r,r.exports.meshopt_decodeIndexSequence,p,b,_,v)},decodeGltfBuffer:function(p,b,_,v,S,y){c(r,r.exports[u[S]],p,b,_,v,r.exports[l[y]])},decodeGltfBufferAsync:function(p,b,_,v,S){return h.length>0?x(p,b,_,u[v],l[S]):a.then(function(){var y=new Uint8Array(p*b);return c(r,r.exports[u[v]],y,p,b,_,r.exports[l[S]]),y})}}}();var Vc=class extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=fi.extractUrlBase(e);a=fi.resolveURL(l,this.path)}else a=fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===I0){try{a[rt.KHR_BINARY_GLTF]=new ah(e)}catch(h){s&&s(h);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new dh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:a[h]=new Gu;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[h]=new oh(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[h]=new ch;break;case rt.KHR_MESH_QUANTIZATION:a[h]=new lh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function mb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Vt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ns(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ts(u),l.distance=h;break;case"spot":l=new pa(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Zn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Gu=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(o,o)}return Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Vt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(o[0],o[1],o[2],Vt),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(o[0],o[1],o[2],Vt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,lt)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},nh=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ih=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},sh=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},rh=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let x=new Le,g=new P,p=new en,b=new P(1,1,1),_=new Ei(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(g,p,b));for(let v in c)if(v==="_COLOR_0"){let S=c[v];_.instanceColor=new Ai(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);bt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},I0="glTF",Ra=12,E0={JSON:1313821514,BIN:5130562},ah=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==I0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ra,r=new DataView(e,Ra),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===E0.JSON){let l=new Uint8Array(e,Ra+a,o);this.content=n.decode(l)}else if(c===E0.BIN){let l=Ra+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},oh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=hh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=hh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=xr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}h(d)},o,l,Vt,f)})})}},ch=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},lh=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Gc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,b=1-g,_=p-f+h;for(let v=0;v!==o;v++){let S=a[x+v+o],y=a[x+v+c]*u,C=a[m+v+o],D=a[m+v]*u;r[v]=b*S+_*y+g*C+p*D}return r}},gb=new en,uh=class extends Gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return gb.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},C0={9728:Ht,9729:Pt,9984:qo,9985:ir,9986:rs,9987:cn},R0={33071:xn,33648:zs,10497:_n},ku={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xb={CUBICSPLINE:void 0,LINEAR:Gi,STEP:Vi},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bt})),i.DefaultMaterial}function fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _b(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function vb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yb(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hu(t.attributes):e=i.indices+":"+Hu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Hu(i.targets[n]);return e}function Hu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function fh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sb=new Le,dh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new ha(this.options.manager):this.textureLoader=new ma(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return fs(r,o,s),Zn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(fi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ku[s.type],o=xr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Xe(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ku[s.type],l=xr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(b);_||(x=new l(o,p*d,s.count*d/u),_=new qi(x,d/u),t.cache.add(b,_)),g=new wi(_,c,f%d/u,m)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),g=new Xe(x,c,m);if(s.sparse!==void 0){let p=ku.SCALAR,b=xr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new b(a[1],_,s.sparse.count*p),y=new l(a[2],v,s.sparse.count*c);o!==null&&(g=new Xe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,D=S.length;C<D;C++){let T=S[C];if(g.setX(T,y[C*c]),c>=2&&g.setY(T,y[C*c+1]),c>=3&&g.setZ(T,y[C*c+2]),c>=4&&g.setW(T,y[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=C0[f.magFilter]||Pt,u.minFilter=C0[f.minFilter]||cn,u.wrapS=R0[f.wrapS]||_n,u.wrapT=R0[f.wrapT]||_n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Dt(x);g.needsUpdate=!0,f(g)}),t.load(fi.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Zn(h,a),h.userData.mimeType=a.mimeType||Mb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ks,jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Zs,jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $e}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Vt),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,lt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=st);let u=r.alphaMode||zu.OPAQUE;if(u===zu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===zu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_t&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==_t&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_t){let h=r.emissiveFactor;o.emissive=new be().setRGB(h[0],h[1],h[2],Vt)}return r.emissiveTexture!==void 0&&a!==_t&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Zn(h,r),t.associations.set(h,{materials:e}),r.extensions&&fs(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return P0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=yb(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=P0(new Qe,l,t),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?bb(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let x=u[d],g=a[d],p,b=l[d];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new jr(x,b):new ye(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===wn.TRIANGLE_STRIP?p.geometry=Fu(p.geometry,Ma):g.mode===wn.TRIANGLE_FAN&&(p.geometry=Fu(p.geometry,or));else if(g.mode===wn.LINES)p=new Zr(x,b);else if(g.mode===wn.LINE_STRIP)p=new Zi(x,b);else if(g.mode===wn.LINE_LOOP)p=new Kr(x,b);else if(g.mode===wn.POINTS)p=new Qr(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&vb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zn(p,r),g.extensions&&fs(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&fs(s,h[0],r),h[0];let f=new it;r.extensions&&fs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(Kt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Le;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,b=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],y=d[_],C=m[_],D=x[_],T=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let M=n._createAnimationTracks(S,y,C,D,T);if(M)for(let E=0;E<M.length;E++)p.push(M[E])}let b=new ua(r,void 0,p);return Zn(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Sb)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Ys:l.length>1?u=new it:l.length===1?u=l[0]:u=new bt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Zn(u,r),r.extensions&&fs(n,u,r),r.matrix!==void 0){let h=new Le;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),Zn(r,n),n.extensions&&fs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof jt||f instanceof Dt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Li[r.path]===Li.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Li[r.path]){case Li.weights:l=Hn;break;case Li.rotation:l=Vn;break;case Li.translation:case Li.scale:l=Gn;break;default:switch(n.itemSize){case 1:l=Hn;break;case 2:case 3:default:l=Gn;break}break}let u=s.interpolation!==void 0?xb[s.interpolation]:Gi,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Li[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vn?uh:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Tb(i,e,t){let n=e.attributes,s=new Ct;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let u=fh(xr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=fh(xr[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function P0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Zn(i,e),Tb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_b(i,e.targets,t):i})}async function L0(i,e,t=4.5,n=0){if(!Number.isFinite(t)||t<=0)throw new RangeError("Invalid car length");let s=i.id==="fiat-500-2016";s&&n<0&&(i={...i,file:"models/595-garage.glb"}),n>0&&i.rivalFile&&(i={...i,file:i.rivalFile}),["tw-taxi","tw-uber"].includes(i.id)&&(i={...i,file:"models/cross-"+(n>0?"rival":n===-1?"garage":"race")+".glb"});let{scene:r,parser:a}=await new Vc().setMeshoptDecoder(A0).loadAsync(new URL(i.file,e).href);if(i.id.startsWith("tw-"))return S0(i.id,t,r,n);r.traverse(h=>{h.isMesh&&(h.userData.garageSlot=s?Number(h.material.name.match(/^s(\d+)_/)[1]):a.associations.get(h.material)?.materials)});let o=new it;o.name=i.id;let c=new Ct().setFromObject(r,!0),l=c.getCenter(new P),u=c.max.z-c.min.z;if(!(u>0))throw new Error("Invalid car bounds");return r.position.sub(new P(l.x,c.min.y,l.z)),o.add(r),o.scale.setScalar(t/u),o.updateMatrixWorld(!0),o.traverse(h=>{h.isMesh&&Yd(h,i.id,t)}),i.id==="mini-cooper-s-f56"&&w0(o,t),o}var wb={Revuelto:[[7500148,12936236,3158073,16629771],[3157810,15099422,2303019,16278814],[3750720,11804968,2303019,12655141],[10057300,11300933,2696485,16169760],[2500394,14723617,2368556,14987790],[2369330,3499928,1320775,1250587],[2368807,15360025,2368297,1776416],[2434856,9025582,2105892,10013224],[4605515,15258421,2500138,2763052],[2895926,3053502,1647665,1514534],[2433840,7815074,2434099,3683139],[2697520,11407653,2302759,10887206]],Chiron:[[12172482,2654144,1715534,1466540],[10067363,11631179,4534055,2697775],[12239047,13547667,1384501,2376821],[12424027,12620896,2432800,2105639],[2434087,12261161,2301732,12326433],[16763924,15510538,2302761,1644830],[11517372,815465,1321771,480847],[2566186,3420986,2105380,2566186],[2106153,15162890,2368295,1644569],[12305354,11017766,3482150,9966369],[2105894,2459082,1519179,1672945],[1058385,2454714,1189964,2115969,1146578]]},Ab={diamond:`
  float outer=abs(vFinish.x);
  float cut=vFinish.z>0.?107.25:106.8;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.51,.52,.53),cutFace*smoothstep(cut-.17,cut,outer));`,alloy:`
  vec3 l=diffuseColor.rgb/max(diffuse,vec3(.00005));
  float level=dot(l,vec3(.23,.67,.1));
  diffuseColor.rgb=diffuse*min(.98,sqrt(level)*1.35);`,console:`
  float edge=1.-smoothstep(.48,.9,abs(abs(vFinish.x)-10.));
  float allowed=(1.-smoothstep(65.,70.,vFinish.y))*(1.-smoothstep(85.,99.,vFinish.z));
  diffuseColor.rgb=mix(diffuseColor.rgb,accentSeat,edge*allowed);`,seat:`
  vec3 tex=diffuseColor.rgb/max(diffuse,vec3(.0001));
  float level=max(tex.r,max(tex.g,tex.b));
  float dist=abs(abs(vFinish.x)-42.8);
  float width=12.6+1.4*smoothstep(32.,50.,vFinish.y)-4.6*smoothstep(83.,110.,vFinish.y);
  float line=1.-smoothstep(.38,.7,abs(dist-width));
  float mask=mix(1.-smoothstep(width-.22,width+.22,dist),line,edgeOnly);
  float grade=(1.-smoothstep(92.1,92.55,vFinish.y))*smoothstep(30.,33.,vFinish.y);
  float opaque=smoothstep(.019,.16,tex.b-tex.r);
  diffuseColor.rgb=mix(baseSeat,accentSeat,mask*grade*opaque)*(.08+.61*level);`};function D0(i,e){let t=wb[e];if(!t)return;let n={accentSeat:{value:new be},baseSeat:{value:new be},edgeOnly:{value:0},cutFace:{value:0}},s=new Set,r=new Map,a=new P,o=new Map,c=new Map;function l(h){let f=h.material;if(!o.has(f)){let d=f.clone();d.onBeforeCompile=f.onBeforeCompile,d.customProgramCacheKey=f.customProgramCacheKey,o.set(f,d)}return h.material=o.get(f)}function u(h,f){let d=h.material,m=h.geometry,x=m.attributes.position;if(f!=="alloy"){let b=new Int16Array(x.count*3);for(let _=0;_<x.count;_++)a.fromBufferAttribute(x,_).applyMatrix4(h.matrixWorld).multiplyScalar(1e5),a.round().toArray(b,3*_);m.setAttribute("finishBind",new Xe(b,3))}if(s.has(d))return;s.add(d);let g=d.onBeforeCompile.bind(d),p=d.customProgramCacheKey();d.customProgramCacheKey=()=>p+"-finish-"+f,d.onBeforeCompile=(b,_)=>{g(b,_),f!=="alloy"&&(Object.assign(b.uniforms,n),b.vertexShader=`attribute vec3 finishBind; varying vec3 vFinish;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=finishBind*.01;`),b.fragmentShader=`varying vec3 vFinish; uniform vec3 baseSeat,accentSeat; uniform float edgeOnly,cutFace;
`+b.fragmentShader),b.fragmentShader=b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ab[f])},d.needsUpdate=!0}i.traverse(h=>{if(!h.isMesh)return;let f=h.userData.garageSlot,d=h.material;if(e==="Revuelto")f===23&&(d.metalness=.62,d.roughness=.29,r.set(d,"front"),u(h,"diamond")),f===21&&r.set(d,"caliper"),f===29&&r.set(d,"accent"),f===32&&r.set(d,"base");else{if(f===1){let m=h.name.startsWith("Wheel-B");r.set(m?l(h):d,m?"rear":"front"),c.set(h,"alloy")}if(f===2&&r.set(d,"caliper"),f===9&&!h.name.startsWith("Engine_")){let m=h.name.startsWith("Door-"),x=d.clone();h.material=x,r.set(x,m?"door":"base")}(f===14||f===15)&&(f===15&&h.name.startsWith("Interior_")&&(l(h),u(h,"console")),r.set(h.material,"base")),f===21&&u(h,"seat")}});for(let[h,f]of c)u(h,f);return h=>{let[f,d,m,x,g=f]=t[h]||t[0],p={front:f,rear:g,accent:d,base:m,caliper:x,door:h===7||h===8?m:d};n.baseSeat.value.set(m),n.accentSeat.value.set(d),n.cutFace.value=+(h===5),n.edgeOnly.value=+[8,10,11].includes(h),i.userData.factoryCaliper=x;for(let[b,_]of r){if(_==="caliper"&&i.userData.caliperFinish){i.userData.caliperFinish==="body"&&b.color.set(i.userData.bodyColor);continue}b.color.set(p[_]),e==="Chiron"&&(_==="front"||_==="rear")&&b.color.multiplyScalar(1.23)}}}var U0=["Scorpione \xD7 Podio","#163e87","flake","scorpionWhite"];function O0(i,e=.49){let t=i.getObjectByName("CarPaint_Body_0")?.material;if(!t)return;let n=new P,s=new P,r={CarPaint_MirrorCover_0:2,CarPaint_Hood_0:3};i.traverse(u=>{if(!u.isMesh||u.material!==t)return;let h=u.geometry,f=h.attributes.position,d=r[u.name]||0,m=new Int16Array(f.count*3),x=u.name==="CarPaint_SideDoor_0";for(let g=0;g<f.count;g++){n.fromBufferAttribute(f,g).applyMatrix4(u.matrixWorld).multiplyScalar(.49/e),m[3*g]=Math.round(n.y*1e5),m[3*g+1]=Math.round(n.z*1e5);let p=x&&s.fromBufferAttribute(h.attributes.normal,g).transformDirection(u.matrixWorld).x*n.x<0;m[3*g+2]=p?-1:d}h.setAttribute("fiatPanel",new Xe(m,3))});let a={value:0},o={scorpionRed:1,scorpionWhite:2,pista:3},c=t.onBeforeCompile.bind(t),l=t.customProgramCacheKey();return t.customProgramCacheKey=()=>l+":595-finishes",t.onBeforeCompile=(u,h)=>{c(u,h),u.uniforms.fiatScheme=a,u.vertexShader=`attribute vec3 fiatPanel; varying vec3 finishPoint;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finishPoint=vec3(fiatPanel.xy*.01,fiatPanel.z);`),u.fragmentShader=`uniform int fiatScheme; varying vec3 finishPoint;
`+u.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
    float y=finishPoint.x,z=finishPoint.y,part=finishPoint.z;
    bool mirror=abs(part-2.)<.5;
    if(fiatScheme>0){
     float waist=128.5-.046*z+9.*smoothstep(91.,134.,z);
     float t=y-waist;
     float aa=max(.08,.65*fwidth(t));
     float fade=smoothstep(-aa,aa,t);
     vec3 top=fiatScheme==3 ? vec3(.163,.183,.20) : vec3(.005,.006,.009);
     vec3 line=fiatScheme==1 ? vec3(.74,.003,.009) : vec3(.97);
     diffuseColor.rgb=mix(diffuseColor.rgb,top,mirror?1.:fade);
     float stripe=1.-smoothstep(1.05-aa,1.05+aa,abs(t));
     if(!mirror && part<2.5 && part>=0. && gl_FrontFacing)
      diffuseColor.rgb=mix(diffuseColor.rgb,line,stripe);
     metalnessFactor=mix(metalnessFactor,.42,fade);
    }`)},u=>{a.value=o[u]||0}}function B0(i){let e=[],t=new P;i.traverse(h=>{if(!h.isMesh||h.userData.garageSlot!==3||h.name==="body_11")return;let f=h.geometry,d=f.attributes.position,m=new Xe(new Float32Array(d.count*3),3),x=new Float32Array(d.count);for(let p=0;p<d.count;p++)t.fromBufferAttribute(d,p).applyMatrix4(h.matrixWorld),x[p]=Math.abs(t.x)>.094?-1:t.y<.144?-2:Math.max(0,Math.min(1,(.047-t.z)/.249));f.setAttribute("color",m);let g=h.material;g.vertexColors=!0,g.color.set(16777215),g.needsUpdate=!0,e.push({colors:m,zones:x})});let n=new be(16053750),s=new be(1119259),r=new be(13505822),a=new be(16740617),o=new be(12042442),c=new be(1393559),l=new be(7985389),u=new be;return h=>{let f=h==="red"?r:h==="silver"?o:h?s:n,d=h==="orange"?a:f,m=h==="silver"?o:h?s:n;for(let{colors:x,zones:g}of e)g.forEach((p,b)=>{let _=p===-1?d:p===-2?m:f;h==="multitone"&&p>=0&&(_=p<.5?u.lerpColors(c,l,2*p):u.lerpColors(l,s,2*p-1)),x.setXYZ(b,_.r,_.g,_.b)}),x.needsUpdate=!0}}function Eb({geometry:i,bind:e,name:t},n){let s=i.attributes.position,r=new P,a=i.getAttribute("uv3");a||i.setAttribute("uv3",a=new Xe(new Float32Array(s.count*2),2));let o=t.startsWith("Door-"),c=t.startsWith("Door-right"),l=t.startsWith("spoiler");for(let u=0;u<s.count;u++){r.fromBufferAttribute(s,u).applyMatrix4(e);let h=.5-r.z/.49,f=r.y/.15;if(n==="sea"&&(f=(r.y+(.115-Math.abs(r.x))*.37)/.18),n==="brush"&&(f=.5+Math.atan2(r.x,r.y-.008)*.31),n==="top"){f=1-h;let d=Math.max(0,Math.min(1,(Math.abs(r.x)-.044)/.04));h=.5+r.x/.38+Math.sign(r.x)*d*(.086-r.y)/.38}if(n==="race"||n==="flag"){if(n==="race"){let d=Math.max(0,.105-Math.abs(r.x))*Math.max(0,Math.min(1,(r.y-.04)/.025));f=Math.min(.98,f+d*6)}f=(f+(c?0:1))*.5,n==="flag"&&o&&Math.abs(r.x)>.104&&r.y>.09&&(h=.08+(.07-r.z)*6,f=.97),n==="flag"&&l&&(h=.08+r.x*.82,f=.872+(-r.z-.201)*1.38)}a.setXY(u,h,f)}a.needsUpdate=!0}function ds(i,e,t){let n=i.createLinearGradient(...e);for(let[s,r]of t)n.addColorStop(s,r);i.fillStyle=n,i.fillRect(0,0,i.canvas.width,i.canvas.height)}function Cb(i){ds(i,[0,0,154,450],[[0,"#007ad1"],[.25,"#0c55ab"],[.52,"#052556"],[1,"#051025"]]);let e=901,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,n=["#041831","#06337a","#0069cb","#098bd4","#26c6e8","#a0f1fd"];for(let[s,r,a,o,c]of[[-140,325,580,233,64],[150,417,860,244,70],[465,484,752,283,55],[630,215,490,181,34]])for(let l=0;l<128;l++){let u=t(),h=t()-.5,f=s+u*a,d=r-u*o+h*c+Math.sin(u*6)*14,m=(.16+t()*.48)*a,x=o*m/a*(.72+t()*.62),g=l<36?t()*19+3:t()*2+.6;i.fillStyle=n[Math.min(5,Math.floor(t()*4)+(l>96?2:0))],i.globalAlpha=.28+t()*.65,i.beginPath(),i.moveTo(f,d),i.quadraticCurveTo(f+m*.46,d-x*.62-g,f+m,d-x),i.lineTo(f+m*.48,d-x*.49-g*.14),i.quadraticCurveTo(f+m*.3,d-x*.31+g*.43,f,d),i.fill()}i.globalAlpha=1}function F0(i,e){ds(i,[0,0,1536,0],e?[[0,"#0b0b12"],[.32,"#1c0d1a"],[.63,"#650517"],[1,"#c30b1c"]]:[[0,"#7826ac"],[.3,"#571c82"],[.64,"#1e1038"],[1,"#0e0b18"]]);let t=e?["#a3051e","#ed181b","#ff4a0c","#ff9421","#ffcb67"]:["#a70565","#ee1b36","#ff4521","#ff8a13","#ffdf76"],n=e?["#2d0914","#7c0814","#bb0017","#ff2516","#ff6a12"]:["#2e21a2","#0956cc","#008ef0","#17ccff","#b6fdff"],s=e?7249:365,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;function a(o,c,l,u,h,f,d){i.save(),i.translate(o,c),i.rotate(Math.atan2(u,l));let m=Math.hypot(l,u);for(let x=0;x<64;x++){let g=x>9,p=(r()-.5)*f*(g?1.6:.9),b=m*(r()*.52-.08),_=m*(.59+r()*.55),v=g?.45+r()*1.7:f*(.13+.34*r()),S=T=>p+h*Math.sin(Math.PI*T/m),y=S(b),C=S(_)+p*.34,D=2*S((b+_)/2)-(y+C)/2;i.globalAlpha=g?.4+r()*.57:.79,i.fillStyle=d[Math.floor(r()*(g?5:4))],i.beginPath(),i.moveTo(b,y),i.quadraticCurveTo((b+_)/2,D-v,_,C),i.quadraticCurveTo((b+_)/2,D+v,b,y),i.fill()}i.restore()}for(let o of[1,-1])i.save(),i.translate(0,512),i.scale(1,o),a(-60,45,565,165,16,26,n),a(34,182,648,-151,-25,36,t),a(107,286,550,25,-39,24,n),a(218,387,899,-173,46,49,n),a(458,457,896,-271,27,42,t),a(844,357,722,-230,10,36,n),a(840,481,814,-135,12,31,t),a(821,125,756,-76,-22,21,t),a(1095,178,530,119,-8,21,n),i.restore()}function Rb(i){let e=document.createElement("canvas");e.width=e.height=8;let t=e.getContext("2d");for(let n=0;n<4;n++)for(let s=0;s<4;s++)t.fillStyle=(n+s)%4<2?"#141518":"#202125",t.fillRect(n*2,s*2,2,2),t.fillStyle="#ffffff06",t.fillRect(n*2,s*2,1,2);i.fillStyle=i.createPattern(e,"repeat"),i.fillRect(0,0,768,1536),i.fillStyle="#ff6604";for(let n of[362,406])i.fillRect(n-8,0,16,1536)}function Pb(i){i.fillStyle="#d9ebef",i.fillRect(0,0,1536,512);let e=new Path2D("M-12 8L-5 -8H12L9 -2H-1L-5 8ZM1 8L4 1H9L6 8Z");for(let t=0;t<15;t++)for(let n=0;n<60;n++){let s=n*27+t%2*13,r=80+t*27,a=Math.min(1,Math.max(0,(Math.abs(s-729)-291+(r-300)*.48)/333))*Math.max(0,Math.min(1,(r-128)/124));a<.05||(i.save(),i.translate(s,r),i.scale(a,a),i.fillStyle="#bf1026",i.fill(e),i.restore())}ds(i,[0,405,0,457],[[0,"#bd0b1b00"],[.45,"#bf1026"],[1,"#5a0816"]])}function Ib(i){i.fillStyle="#151823",i.fill(new Path2D("M-98 -54H-12V-34L-39 -9Q-5 -10 -5 25Q-6 64 -55 64Q-86 64 -104 43L-86 26Q-72 40 -55 40Q-33 40 -33 25Q-33 9 -57 9H-72V-9L-45 -32H-98Z M9 -24Q21 -58 59 -57Q103 -57 103 -21Q103 2 68 23L44 38H104V61H10V41Q10 26 50 0Q75 -15 75 -22Q75 -35 59 -35Q42 -35 35 -17Z"))}function N0(i){i.strokeStyle="#d4f0ff",i.lineWidth=6,i.lineJoin=i.lineCap="round",i.transform(1,-.1,-.21,1,0,0),i.stroke(new Path2D("M-62 -28L-25 -34M-55 -27L-64 -6C-2 -35 -43 43 -72 25L-67 18 M8 -27C-12 -42 -40 35 -10 27C13 21 25 -37 2 -23 M54 -28C34 -43 5 32 35 26C58 19 70 -40 48 -24 M-67 44Q-13 31 84 30"))}function ph(i,e){for(let n of[1,-1]){if(i.save(),n<0&&i.translate(0,512),i.beginPath(),i.rect(0,0,1536,512),i.clip(),e==="grandPrix")Pb(i);else if(e==="ultime"){ds(i,[380,250,1230,205],[[0,"#0d99f1"],[.42,"#0571ce"],[.81,"#092e6c"],[1,"#09183d"]]),i.strokeStyle="#62c9ff",i.lineWidth=2;for(let s=0;s<9;s++)i.globalAlpha=.2+s*.06,i.beginPath(),i.moveTo(530+s*43,381-s*2),i.quadraticCurveTo(980,380-s*4,1400+s*21,246-s*11),i.stroke();i.globalAlpha=1}else ds(i,[0,150,0,450],[[0,"#345272"],[1,"#112339"]]);i.translate(731,298),i.scale(n,1),e==="grandPrix"&&Ib(i),e==="ultime"&&N0(i),i.restore()}if(e==="grandPrix")return;let t=n=>{for(let[s,r]of["#053685","#fcfbf7","#e6213c"].entries())i.fillStyle=r,i.fillRect(s*82,n,82,67)};t(0),e==="centenaire"?t(70):(i.save(),i.fillStyle="#09183d",i.fillRect(0,70,246,67),i.translate(123,101),i.scale(.43,.48),N0(i),i.restore())}var Lb={sardinia:["sea",1024,512,Cb,.44,.21],golden:["side",512,128,i=>{ds(i,[0,0,512,0],[[0,"#101117"],[.21,"#17161b"],[.29,"#483927"],[.44,"#c69957"],[.56,"#e2bd80"],[1,"#c9a266"]]),ds(i,[0,0,0,128],[[0,"#13131300"],[.77,"#13131300"],[.87,"#141419"],[1,"#101116"]])},.66,.27],miami:["brush",1536,1024,i=>F0(i,!1),.48,.23],aldebaran:["brush",1536,1024,i=>F0(i,!0),.47,.22],jet:["top",768,1536,Rb,.46,.22],grandPrix:["race",1536,1024,ph,.23,.24],centenaire:["flag",1536,1024,ph,.57,.39],ultime:["flag",1536,1024,ph,.48,.21]};function k0(){let i=[],e=new Map,t,n,s;return{register(r){i.push({geometry:r.geometry,bind:r.matrixWorld.clone(),name:r.name});let a=r.material;e.has(a)||e.set(a,{color:a.color.clone(),metalness:a.metalness,roughness:a.roughness,map:a.map,rear:r.userData.garageSlot===6})},apply([,r,a,o]){let c=Lb[a],l=a==="duo"||a==="noire";if(t&&n===a)return!0;if(n){for(let[p,b]of e)p.color.copy(b.color),p.metalness=b.metalness,p.roughness=b.roughness,p.map!==b.map&&(p.map=b.map,p.needsUpdate=!0);t?.dispose(),t=null,n=null}if(!c&&!l)return!1;if(n=a,l){for(let[p,{rear:b}]of e)p.color.set(b?o:r),p.metalness=.5,p.roughness=a==="noire"?.42:.22;return!0}let[u,h,f,d,m,x]=c;if(s!==u){for(let p of i)Eb(p,u);s=u}let g=document.createElement("canvas");g.width=h,g.height=f,d(g.getContext("2d"),a),t=new It(g),t.colorSpace=lt,t.anisotropy=4,t.channel=3;for(let p of e.keys())p.color.setScalar(1),p.map=t,p.metalness=m,p.roughness=x,p.needsUpdate=!0;return!0}}}var Db={Revuelto:[4947,2033],Chiron:[4544,2038],F40:[4358,1970],XJ220:[4930,2009],959:[4260,1840],Zonda:[4345,1933],A80:[4520,1810],GC8:[4350,1690],F56:[3876,1727],500:[3660,1627],Patrol:[4920,1840],Hwy:[5060,1900],Taxi:[4460,1825],Uber:[4460,1825],Post:[6635,1960],Bin:[6635,2100]},z0=.49,Fb=10,X5=Object.fromEntries(Object.entries(Db).map(([i,[e,t]])=>{let n=e/2e3,s=t/2e3,r=Math.hypot(n,s),a=n*2/(Fb*z0),o=Math.max(0,a-1)*z0/2;return[i,{factor:a,halfLength:n,halfWidth:s,radius:r,inertia:r*r/3,extraRear:o}]}));var Nb={Taxi:{frame_mirror:[0,88]},Uber:{frame_mirror:[0,88]},Revuelto:{Mirrors_mirror_0:[0,31]},Chiron:{Interior_Mirror_0:[0,63],"Door-left_Mirror_0":[0,22],"Door-right_Mirror_0":[0,22]},F40:{Object_12:[0,4,5650,5668],Object_14:[0,4,37,60,93,113]},XJ220:{Object_24:[625,642],Object_50:[0,63]},959:{Object_71:[0,137]},Zonda:{chrome_chrome_0:[9962,10021,11317,11362,13108,13157]},A80:{Object_51:[0,50],Object_66:[0,11],Object_114:[0,50]},GC8:{Object_30:[0,13],Object_58:[632,665]},F56:{body_11:[0,75]},500:{MirrorLens:[0,55]}};var Ub={F40:{Object_12:7767},GC8:{Object_58:10381},XJ220:{Object_24:1531},Zonda:{chrome_chrome_0:13870}};function H0(i){let e;return t=>{let n=Nb[i]?.[t.name],s=/^(dF[LR]|frame|move[LR]F)_mirror$/.test(t.name)||t.name==="mirror"||t.name==="MirrorLens";if(!n&&!s)return!1;let r=t.geometry,a=(r.index||r.attributes.position).count/3,o=Ub[i]?.[t.name];return!(s||n.length===2&&n[0]===0&&n[1]===a-1)&&a!==o&&!(i==="F40"&&t.name==="Object_14"&&a===114)?!1:(e||(e=new $e({name:"MirrorGlass",color:12241879,metalness:.79,roughness:.105,side:st,envMap:t.material.envMap||null,envMapIntensity:t.material.envMapIntensity??1}),e.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
     float h=reflected.y;
     vec3 fill=mix(vec3(.058,.083,.112),vec3(.40,.51,.60),smoothstep(-.135,.095,h));
     float edge=h+.23*abs(reflected.x);
     fill+=vec3(.23,.245,.25)*(1.-smoothstep(.0,.055,abs(edge-.115)));
     #ifdef USE_ENVMAP
      fill*=min(envMapIntensity*envMapIntensity,1.);
     #endif
     outgoingLight=outgoingLight*.8+fill;
     #include <opaque_fragment>
    `)}),o?(Ut(t,o,[[e,...n.map((l,u)=>l+u%2)]]),!1):(t.material=e,!0))}}var Ob={11696:[10768,10798],7368:[6607,6626]};function V0(i,e){if(e==="500"){let h=i.getObjectByName("Trim"),f=i.getObjectByName("MirrorLens"),d=h?.geometry.index?.count/3,m=Ob[d];m&&f&&Ut(h,d,[[f.material,...m]])&&(h.children.at(-1).name="CentreMirror");return}if(e!=="Revuelto")return;let t=i.getObjectByName("Mirrors_mirror_0");if(!t)return;let n=new it,s=new $e({color:1513757,roughness:.57});n.scale.setScalar(.001/i.scale.x),i.add(n);let r=new it;r.position.set(0,108.7,40.5),r.rotation.set(-.04,-.35,0,"YXZ"),n.add(r);function a(h,f){let d=new Yt,m=1.3;return d.moveTo(-h+m,-f),d.lineTo(h-m,-f),d.quadraticCurveTo(h,-f,h,-f+m),d.lineTo(h,f-m),d.quadraticCurveTo(h,f,h-m,f),d.lineTo(-h+m,f),d.quadraticCurveTo(-h,f,-h,f-m),d.lineTo(-h,-f+m),d.quadraticCurveTo(-h,-f,-h+m,-f),d}let o=new tn(a(11.9,3.15),{depth:1.55,bevelSize:.22,bevelThickness:.24,bevelSegments:2,curveSegments:4});r.add(new ye(o,s));let c=new ye(new oa(a(11.78,3.03),4),t.material);c.name="CentreMirror",c.position.z=-.26,r.add(c);let l=new ye(new vt(.94,.78,5.35,10),s);l.position.set(0,111.05,43.2),l.rotation.x=.44;let u=new ye(new vt(2.55,2.25,1.4,12),s);u.position.set(0,113.45,44.35),u.rotation.x=.29,n.add(l,u)}var G0=Math.PI*2;function Wc(i,e,t){let n=i/2-t,s=e/2-t,r=[];for(let a=0;a<4;a++)for(let o=0;o<=5;o++){let c=(a+o/5)*G0/4;r.push(new te((a===0||a===3?n:-n)+t*Math.cos(c),(a<2?s:-s)+t*Math.sin(c)))}return new Yt(r)}function mh(i,e,t,n,s){let r=Wc(i,e,t);return n&&r.holes.push(Wc(i-n*2,e-n*2,Math.max(t-n,.12))),new tn(r,{depth:s,bevelEnabled:!0,bevelSegments:2,bevelSize:.09,bevelThickness:.09})}function gh(i,e,t){let n=new Map,s=new Le,r=new $e({color:1644827,roughness:.64}),a=new $e({vertexColors:!0,metalness:.65,roughness:.22,side:st,emissive:16768926}),o=new _t({color:16774349,toneMapped:!1}),c=new $e({color:15397881,vertexColors:!0,metalness:.14,roughness:.19,transparent:!0,opacity:.29,depthWrite:!1,side:Bt}),l=new $e({color:11646909,metalness:.85,roughness:.25});function u(m,x,g=0,p=0,b=0){x.translate(g,p,b),x.applyMatrix4(s),n.has(m)||n.set(m,[]),n.get(m).push(x.index?x.toNonIndexed():x)}function h(m,x,g){let p=[],b=[],_=t?88:44,v=10;for(let T=0;T<=_;T++){let M=m*(T/_-.5),E=Math.max(0,Math.abs(M)-m/2+g),F=x/2-g+Math.sqrt(Math.max(0,g*g-E*E));for(let U=0;U<=v;U++){let H=F*(U/v*2-1),O=Math.max(0,1-(2*M/m)**2-(2*H/x)**2),L=(T%2?.088:0)+(U%4===0?.058:0);p.push(M,H,(t?.36:.84)*O+L);let k=T*(v+1)+U;T&&U&&b.push(k-v-2,k-1,k,k-v-2,k,k-v-1)}}let S=new Qe;S.setAttribute("position",new Be(p,3)),S.setIndex(b),S.computeVertexNormals();let y=S.toNonIndexed();y.computeVertexNormals();let C=y.attributes.position,D=[];for(let T=0;T<C.count;T+=3){let M=(C.getX(T)+C.getX(T+1)+C.getX(T+2))/3,E=(C.getY(T)+C.getY(T+1)+C.getY(T+2))/3,F=Math.floor((M/m+.5)*_),U=Math.abs(E/x)>.29,O=(F%2===0?.47:1.05)*(U?.72:1)*(.89+.11*Math.cos(M*1.4+E*.38));for(let L=0;L<3;L++)D.push(O,O,O)}return y.setAttribute("color",new Be(D,3)),y}function f(m,x,g,p){let b=[];for(let y=0;y<=7;y++){let C=y/7;b.push(new te(g*(.13+.87*C),-g*.62*(1-C*C)))}let _=new zn(b,64).rotateX(Math.PI/2),v=_.attributes.position,S=[];for(let y=0;y<v.count;y++){let C=Math.atan2(v.getY(y),v.getX(y)),D=-v.getZ(y)/g,T=(.53+.2*Math.cos(4*C)+.16*Math.cos(24*C)+.14*Math.sin(39*D))*(p?1:.72);S.push(T,T*.985,T*.91)}_.setAttribute("color",new Be(S,3)),u(p?a:d,_,m,x,-.27),u(l,new Ci(g,.26,6,40),m,x,-.17),u(r,new vt(.86,1.2,1.1,12).rotateX(Math.PI/2),m,x,-g*.5),u(l,new Ci(g*.239,.095,6,28),m,x,-g*.43),u(l,new Ci(g*.953,.075,5,40),m,x,-g*.106),u(p?o:l,new ci(g*.196,18,12).scale(1,1,1.71),m,x,-g*.34),t||(u(r,new Ci(g+.29,.37,6,40),m,x,-.2),u(c,h(2*g,2*g,g),m,x,0))}let d=a.clone();d.emissiveIntensity=0;for(let m of[-1,1])if(t){let x=new Le().makeTranslation(0,75,167);s.copy(x).multiply(new Le().makeRotationX(.83)).multiply(x.clone().invert()).multiply(new Le().makeTranslation(m*75,76.1,198.02)).multiply(new Le().makeRotationY(m*.087)).multiply(new Le().makeRotationX(-.055));let g=new Yt([new te(-15.48,-16),new te(15.48,-16),new te(15.48,11.1-2.05*m),new te(-15.48,11.1+2.05*m)]);g.holes.push(Wc(27.4,12.7,1.15)),u(e,new tn(g,{depth:3.6,bevelSize:.15,bevelThickness:.12,bevelSegments:2}),0,0,-3.8),u(r,mh(28.8,14.2,1.48,.9,1.25),0,0,-1.1),u(l,mh(26.72,12.18,.75,.28,.54),0,0,-.38),u(r,mh(29,14.8,1.5,0,1.3),0,0,-6.2),f(m*6.45,0,5.39,!0),f(-m*6.48,0,5.08,!1),u(c,h(26.44,11.88,.65),0,0,.22),s.copy(x).multiply(new Le().makeRotationX(.83)).multiply(x.clone().invert());for(let[p,b]of[[[90.47,65,195.81],[93.25,72.05,169.88]],[[59.81,68.24,200.31],[59.94,74.39,168.19]]]){let[_,v,S]=p,[y,C,D]=b,T=_>75?-.16:.16,M=new Qe,E=[m*(_+T),v+1,S,m*(y+T),C+1,D,m*(y+T),C-8,D,m*(_+T),v-8,S];M.setAttribute("position",new Be(E,3)),M.setIndex(m*T>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),M.computeVertexNormals(),u(e,M)}}else{s.makeTranslation(m*75.32,59.12,198.18).multiply(new Le().makeRotationY(m*.072));let x=Wc(24.95,14.05,3);for(let[g,p,b]of[[m*5.77,-.06,5.38],[-m*5.93,.12,4.67]]){let _=new Ji;_.absarc(g,p,b,0,G0,!0),x.holes.push(_),f(g,p,b,g*m>0)}u(e,new tn(x,{depth:1.7,bevelSegments:2,bevelSize:.12,bevelThickness:.16}),0,0,-2.13)}for(let[m,x]of n){for(let p of x)p.deleteAttribute("uv");let g=new ye(Fn(x),m);g.name=m===c?"PrismaticGlass":m===o?"LowBeams":"HeadlampHousing",m===c&&(g.renderOrder=5),i.add(g)}return m=>{i.visible=m>0,a.emissiveIntensity=1.14*m,o.color.setRGB(1,.94,.78).multiplyScalar(2.3*m)}}function W0(i,e,t){let{index:n,attributes:s}=e.geometry,r=new Map,a=[];for(let c=0;c<n.count;c++){let l=n.getX(c),u=n.getX(c%3===2?c-2:c+1),h=Math.min(l,u)*s.position.count+Math.max(l,u);r.has(h)?r.delete(h):r.set(h,[l,u])}for(let[c,l]of r.values()){let[u,h]=[c,l].map(m=>new P().fromBufferAttribute(s.position,m).applyMatrix4(e.matrix)),f=u.clone(),d=h.clone();f.y-=t,d.y-=t;for(let m of[u,h,f,h,d,f])a.push(m.x,m.y,m.z)}let o=new Qe;o.setAttribute("position",new Be(a,3)),o.computeVertexNormals(),i.add(new ye(o,e.material))}function xh(i,e){let t=new it;return t.scale.setScalar(.001/i.scale.x),t.name=e,i.add(t),t.updateWorldMatrix(!0,!1),t}function ps(i,e){let t=new it;return t.name=e,i.add(t),t}function Xc(i,e,t,n,s,r){let a=i.matrix,o=new P(n,s,r);i.matrixAutoUpdate=!1,e==="X"?a.makeRotationX(t):a.makeRotationY(t),a.setPosition(o.clone().sub(o.applyMatrix4(a))),i.matrixWorldNeedsUpdate=!0}function qc(i,e){return Object.entries(e).every(([t,[n]])=>i.getObjectByName("Object_"+t)?.geometry.index?.count===3*n)}function bh(i,e,t,n,s){let r=e.matrixWorld.clone().invert(),a={};for(let[o,[c,...l]]of Object.entries(n)){let m=function(p){let b=new Qe;for(let[_,v]of Object.entries(h.attributes))b.setAttribute(_,v);return b.setIndex(p),b},u=i.getObjectByName("Object_"+o),h=u.geometry,f=h.index.clone(),d=[];for(let p=0;p<l.length;p+=2)for(let b=3*l[p];b<3*l[p+1];b++)d.push(h.index.getX(b)),f.setX(b,0);let x=new ye(m(d),u.material);x.name=t.name+"_"+o,x.matrixAutoUpdate=!1,x.matrix.multiplyMatrices(r,u.matrixWorld),x.renderOrder=u.renderOrder,x.visible=u.visible,t.add(x),a[o]=x;let g=u.visible;d.length===c*3?u.visible=!1:u.geometry=m(f),s?.push(()=>{u.geometry!==h&&u.geometry.dispose(),u.geometry=h,u.visible=g,x.removeFromParent(),x.geometry.dispose()})}return a}var X0={9:[11511,7136,7452],6:[68,0,68],42:[652,0,92],12:[7767,6563,6580,6887,6904,7102,7105,7247,7250]},j0={20:[13664,299,302,569,571,572,576,579,581,584,586,2869,2876,2878,2879,2880,2885,2886,2887,2889,2890,2903,2913,2914,2917,2918,2924,2931,2932,2942,2957,2961,2963,2975,2988,3004,3005,3007,3009,3011,3012,3013,3016,3029,3031,3033,3035,3038,3040,3434,3444,3446,3448,3450,3458,3460,3462,3464,3472,3474,3478,3480,3484,3496,3498,3502,3514,3520,3530,3538,3540,3542,3546,3550,3554,3564,3568,3570,3572,3923,3933,3935,3937,3939,3947,3949,3951,3953,3961,3963,3967,3969,3973,3985,3987,3991,4003,4009,4019,4027,4029,4031,4035,4039,4043,4053,4057,4059,4061,6884,6887,7154,7156,7157,7161,7164,7166,7169,7171,9433,9440,9442,9443,9444,9449,9450,9451,9453,9454,9467,9477,9478,9481,9482,9488,9495,9496,9506,9521,9525,9527,9539,9552,9568,9569,9571,9573,9575,9576,9577,9580,9593,9595,9597,9599,9602,9604,9998,10008,10010,10012,10014,10022,10024,10026,10028,10036,10038,10042,10044,10048,10060,10062,10066,10078,10084,10094,10102,10104,10106,10110,10114,10118,10128,10132,10134,10136,10487,10497,10499,10501,10503,10511,10513,10515,10517,10525,10527,10531,10533,10537,10549,10551,10555,10567,10573,10583,10591,10593,10595,10599,10603,10607,10617,10621,10623,10625]},q0={20:[13664,12842,13139,13147,13149],48:[1392,696,1392],50:[64,32,64]};function Y0(i){if(qc(i,q0))for(let[e,[,...t]]of Object.entries(q0)){let n=i.getObjectByName("Object_"+e),s=n.geometry,r=s.attributes.position,a=new P(.001,-.003,-.031),o=n.matrixWorld.clone().invert();a.applyMatrix4(o).sub(new P().applyMatrix4(o));let c=new Set;for(let l=0;l<t.length;l+=2)for(let u=3*t[l];u<3*t[l+1];u++)c.add(s.index.getX(u));for(let l of c)r.setXYZ(l,r.getX(l)+a.x,r.getY(l)+a.y,r.getZ(l)+a.z);r.needsUpdate=!0,s.computeBoundingBox(),s.computeBoundingSphere()}}function Bb(i){let e=xh(i,"JaguarMechanisms"),t=ps(e,"Shutters"),n=i.getObjectByName("Object_8")?.geometry;if(n?.index?.count===354*3&&n.index.getX(144*3+1)===163&&n.index.getX(320*3+1)===355){let o=n.attributes.position;for(let c of[163,355]){let l=new P().fromBufferAttribute(o,162),u=new P().fromBufferAttribute(o,c).lerp(l,.16);o.setXYZ(c,u.x,u.y,u.z)}o.needsUpdate=!0}let s=bh(i,e,t,j0),r=ps(e,"LampBuckets");W0(r,s[20],21);let a=gh(r,s[20].material,!1);return o=>{let c=Math.min(1,o*4),l=Math.max(0,(o-.18)/.82);Xc(t,"X",.105*(c-l),0,69,190),t.matrix.elements[13]-=l*16.8,a(o>0?1:0)}}function Z0(i,e){let t,n;if(e==="F40"&&qc(i,X0)){let c=xh(i,"F40Mechanisms"),l=ps(c,"FrontClip"),u=ps(l,"PopUp"),h=bh(i,c,u,X0);h[6].visible=!1,h[42].visible=!1;for(let d of[2,19])h[12].geometry.index.array.fill(0,d*3,(d+4)*3);h[12].material=h[9].material;let f=gh(ps(u,"Carello"),h[9].material,!0);n=ps(u,"HeadlampGlows"),Xc(n,"X",.83,0,75,167),t=d=>{Xc(u,"X",-.83*d,0,75,167),n.visible=d>0,f(d*d)}}else e==="XJ220"&&qc(i,j0)&&(t=Bb(i));if(!t)return null;let s,r,a,o=matchMedia("(prefers-reduced-motion: reduce)");return{glowMount:n,toggle(c){r=c?1:0,a=performance.now(),(s===void 0||o.matches)&&(s=r,t(s))},tick(){if(s===r)return!1;let c=performance.now(),l=Math.max(0,c-a)/440;return s=r?Math.min(1,s+l):Math.max(0,s-l),a=c,t(s*s*(3-2*s)),s!==r}}}var kb=[{id:"34",example:"ABC-5678",masks:["LLLDDDD"]},{id:"24",example:"AB-5678",masks:["LLDDDD","LDDDDD","DLDDDD"]},{id:"42",example:"5678-AB",masks:["DDDDLL","DDDDLD"]},{id:"33",example:"ABC-567",masks:["LLLDDD"]},{id:"23",example:"AB-567",masks:["LLDDD","LDDDD","DLDDD"]},{id:"32",example:"567-AB",masks:["DDDLL","DDDLD"]}],fM=kb.slice(0,3);function zb(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d"),t="#ffea14",n="#0538ad",s="#081638",r="#fafafa",a=(f,d,m,x,g)=>{e.fillStyle=g,e.fillRect(f,d,m,x)},o=(f,d,m,x,g,p,b="italic 900")=>{e.fillStyle=g,e.font=b+" "+x+"px Arial, sans-serif",e.textAlign="center",e.fillText(f,d,m,p)},c=(f,d)=>{e.fillStyle=d,e.fill(new Path2D(f))};function l(f,d,m){e.save(),e.translate(f,d),e.scale(m,m),c("M0 -1 Q.09 -.13 1.2 0 Q.09 .09 0 1 Q-.12 .12 -1.2 0 Q-.12 -.1 0 -1",t),e.restore()}function u(f,d){a(f-2,d-2,108,112,s),a(f,d,104,108,r),a(f+1,d+1,102,17,"#ffc528"),o("SKY RUSH",f+52,d+15,16,s,94),o("5",f+52,d+91,86,"#10121c",76,"900"),a(f,d+94,104,14,s),o("RALLYE  \u2022  TAIPEI",f+52,d+105,11,r,96,"bold")}a(0,0,1024,512,n);for(let f=0;f<2;f++){e.save(),e.translate(0,f*192),f&&(e.translate(1024,0),e.scale(-1,1)),c("M 151 57 Q 232 30 343 41 C 517 48 589 109 444 160 Q 392 178 328 175 Q 490 148 448 108 C 420 76 310 47 151 57",t),c("M 94 71 Q 219 52 314 59 L 358 73 Q 220 61 94 71",t),c("M 104 87 Q 210 68 297 73 L 341 86 Q 251 78 104 87",t),c("M 130 102 Q 215 86 284 87 L 321 98 Q 202 92 130 102",t);for(let m of[[397,106,31],[355,103,14],[335,119,13],[368,128,16],[410,140,11],[338,143,10]])l(...m);e.restore(),e.save(),e.translate(0,f*192);let d=m=>f?1024-m:m;u(d(602)-52,60),o("SKY RUSH",d(400),67,17,s,77),o("GC8",d(103),113,19,r,54),o("RALLY TEAM",d(103),122,8,r,54),a(d(706)-30,65,60,14,t),o("SPRINT",d(706),76,13,"#d51728",57),o("TURBO",d(706),99,13,r,51),o("AWD",d(706),115,14,t,42),o("PLAY LAB",d(704),134,12,r,54),o("TAIPEI",d(699),151,11,r,55),o("R A L L Y   T E A M",d(481),184,10,r,126),o("RACING",d(900),94,11,t,47),e.restore()}u(32,394),o("SKY RUSH",333,470,40,t,202),o("W O R L D    R A L L Y    T E A M",333,490,13,t,198,"bold"),o("SKY RUSH",712,453,24,t,151),o("T A I P E I    R A L L Y",712,472,11,r,145,"bold");let h=new It(i);return h.colorSpace=lt,h.flipY=!1,h.channel=1,h}function Hb(i){let e=i.geometry;if(e.attributes.uv1)return;let t=e.attributes.position,n=e.index.array,s=d=>(-15.2601-t.getX(d))/17.271,r=d=>(t.getZ(d)+.07625)/17.271,a=d=>(t.getY(d)-12.4267)/17.271,o=Kt.clamp,c=new Map,l=[],u=[],h=new Uint16Array(n.length);for(let d=0;d<n.length;d+=3){let m=n[d],x=n[d+1],g=n[d+2],p=(s(m)+s(x)+s(g))/3,b=(r(m)+r(x)+r(g))/3,_=(a(m)+a(x)+a(g))/3,v=0;Math.abs(p)>.156&&b<.26?v=p<0?1:2:b>.28?v=3:_>.29&&b>.15?v=4:_<-.449&&b>.115&&b<.208&&(v=5);for(let S=d;S<d+3;S++){let y=n[S],C=y+v*t.count,D=c.get(C);if(D===void 0){D=l.length,l.push(y),c.set(C,D);let T=968,M=444;v===1||v===2?(T=512+(v===1?1:-1)*a(y)*1024,M=o(252-r(y)*1024,2,190)+(v===2?192:0)):v===3?(T=o(84-(a(y)+.06)*820,4,176),M=o(448+s(y)*820,387,509)):v===4?(T=o(333+s(y)*900,195,488),M=o(450+(a(y)-.409)*900,387,509)):v===5&&(T=o(712-s(y)*900,548,896),M=o(450+(.173-r(y))*900,387,509)),u.push(T/1024,M/512)}h[S]=D}}let f=new Qe;for(let[d,m]of Object.entries(e.attributes)){let x=new Xe(new m.array.constructor(l.length*m.itemSize),m.itemSize,m.normalized);l.forEach((g,p)=>x.copyAt(p,m,g)),f.setAttribute(d,x)}f.setAttribute("uv1",new Be(u,2)),f.setIndex(new Xe(h,1)),i.geometry=f,e.dispose()}function K0(i,e){let t=i.material;e!==!!t.map&&(e?(Hb(i),t.map=zb()):(t.map.dispose(),t.map=null),t.needsUpdate=!0)}var Q0=[[30.11,98.93,203.26,1.246],{frame_grey:[1222,1523]}];var J0={Patrol:[[36.31,87.61,61.22,.356],{cabin:[13099,13184,13241,13930,14766,15447],steel:[7543,7647]}],Hwy:[[37.18,97.43,42.37,.31],{seats:[2750,3122,3244,3376]}],Post:Q0,Bin:Q0,Taxi:[[38.7,104.5,33,.476],{column_cabin:null,column_buttons:[0,7]}],Uber:[[38.7,104.5,33,.476],{column_cabin:null,column_buttons:[0,7]}],Revuelto:[[44.01,74.2,48.7,.229],{Steering_wheel_Steering_wheel_0:null}],Chiron:[[42.43,78.3,64.5,.11],{"Steering-wheel_Silver_0":null,"Steering-wheel_Interior_1_0":null,"Steering-wheel_Plastic_0":null,"Steering-wheel_Interior_3_0":null,"Steering-wheel_Interior_1_Darker_0":null}],F40:[[35.97,77.43,41.3,.525],{Object_15:[22,265],Object_20:null,Object_32:[711,2696]}],XJ220:[[36.48,66.19,51.4,.446],{Object_58:null}],959:[[35.81,90.46,33.7,.285],{Object_4:[524,527,697,700,1792,1795,1953,1956,1993,1996,2747,2750,2962,2965,3044,3047,3138,3141,3253,3254,4354,4357,4452,4455,4987,4990,5069,5072,5217,5220,5301,5304,5355,5358,5404,5407,6007,6010,6186,6187,6222,6224,6301,6304,6564,6567,6621,6622,6721,6724,7183,7184,7515,7518,7828,7831,7873,7876,8151,8154,8392,8395,8498,8501,8631,8632,9042,9045,9270,9273,9279,9280,9661,9664,9827,9830,10139,10142,10247,10248,10431,10434,10561,10564,10711,10712,10872,10875,11005,11010,11050,11052,11073,11074,11568,11571,11666,11667,11916,11919,11971,11972,12021,12022,12041,12044,12324,12327,12613,12616,12658,12659,12711,12714,12817,12818,12922,12923,13432,13435,13459,13460,13493,13494,13620,13621,14103,14103,14322,14325,14813,14814,14939,14940,15156,15159,15706,15709,15754,15755,15771,15774,15785,15788,15823,15824,16058,16061,16100,16103,16114,16121,16137,16138,16314,16317,16331,16334,16913,16915,16964,16965,16981,16984,16991,16992,17303,17306,17435,17436,17456,17457,17693,17693,17700,17702,17721,17722,17757,17760,17903,17904,18019,18019,18230,18233,19516,19519,19808,19808,19827,19828,19995,19998,20034,20037,20163,20164,20187,20188,20213,20214,20282,20285,20298,20300,20711,20712,20738,20739,20797,20804,20853,20856,20948,20950,20998,20998,21008,21011,21300,21303,21460,21461,21586,21589,21605,21606,21739,21742,21879,21880,22127,22130,22909,22912,22975,22976,23023,23024,23095,23096,23383,23384,23568,23568,23731,23732,23821,23824,23874,23875,23898,23901,23912,23915,23938,23941,23950,23951,23974,23977,23999,24e3,24013,24016,24062,24063,24457,24460,24815,24818,25336,25339,25436,25437,25706,25709,25736,25739,25779,25780,25821,25824,25924,25925,25960,25961,25969,25970,25986,25986,26020,26021,26032,26033,26174,26175,26178,26179,26226,26229,26781,26781,26807,26808,26823,26824,26852,26853,26859,26860,26903,26904,26908,26909,26930,26935,27307,27308,27316,27317,27323,27323,27363,27364,27402,27402,27421,27422,27427,27430,27433,27437,27535,27535,27585,27586,27650,27653,27658,27661,27666,27667,27689,27696,27733,27736,27811,27814,28383,28386,28581,28582,28710,28711,28999,29002,29230,29232,29484,29485,30408,30408,30410,30411,30414,30415,30422,30426,30556,30557,30885,30887,31330,31331,31472,31472,31535,31540,31551,31552,31555,31556,31563,31563,31568,31571,31578,31585,31606,31609,31617,31620,31625,31627,31632,31635,31645,31646,31651,31651,31656,31658,31695,31696,31707,31708,31715,31718,31722,31725],Object_12:[5041,8585]}],Zonda:[[32.31,83.05,64.1,.359],{steel_steel_0:[725,1347,6500,6544,7174,7339],black_1_black_0:[1581,1614],chrome_chrome_0:[456,543,1131,1143,6997,7425],main_glass_glass_0:[648,761],leather_leather_0:[0,914],Plastic_plastic_0:[554,1454,11287,11327]}],A80:[[39.62,84.09,19.3,.265],{Object_77:null}],GC8:[[-38.52,90.65,31.6,.416],{Object_52:null}],F56:[[42.16,110.98,19.2,.367],{body_3:[19499,19678],body_16:[2051,2912,3679,3698]}],500:[[44.98,122.19,38.29,.48],{SteeringWheel_0:null}]};var ms={"tw-patrol":["Patrol",[74,239.5,38,0],[],[["\u5DE1\u908F\u85CD\u767D","#14203d"]]],"tw-hwy":["Hwy",[72,233.9,38,0],[],[["\u570B\u9053\u7D05\u767D","#f4f5f7"]]],"tw-taxi":["Taxi",[86,239.4,41,10],[],[["\u8A08\u7A0B\u9EC3","#ffbf10"]]],"tw-uber":["Uber",[86,239.4,41,10],[],[["\u96EA\u8C82\u767D","#f3f2ed"],["\u6975\u5149\u9280","#b9bfc3"],["\u96F2\u6CB3\u7070","#595e63"],["\u6A80\u6728\u9ED1","#13161b"],["\u70AB\u9B45\u7D05","#a01221"],["\u85CD\u66DC\u7070","#3f5365"]]],"tw-post":["Post",[40,245,27.5,0],[],[["\u90F5\u653F\u7DA0","#00874b"]]],"tw-bin":["Bin",[40,245,27.5,0],[],[["\u6E05\u904B\u9EC3","#f5a411"]]],"mini-cooper-s-f56":["F56",[96,229.6,46,10],[15,18,27],[["Chili Red","#bc191d"],["British Racing Green","#12513c"],["Starlight Blue","#123c74"],["Thunder Grey","#53575b"],["Volcanic Orange","#ff970e","gloss","black"],["Zesty Yellow","#e3ed18","gloss","black"],["Pepper White","#f1e9d8","gloss","black"],["Emerald Grey","#616e67","flake","black"],["Ice Blue","#a9d8e5","gloss","orange"],["Island Blue","#147eaf","flake","multitone"],["Rebel Green","#10372d","gloss","red"],["Enigmatic Black","#101a31","flake","silver"]]],"fiat-500-2016":["500",[102,226.1,49,28],[],{12:["Abarth Red","#d4131b","gloss"],13:["Gara White","#f7f7ef","gloss"],14:["Campovolo Grey","#aeb4b5","solid"],16:["Scorpione Black","#121318","flake"],17:["Modena Yellow","#ffd209","gloss"],19:["Adrenaline Green","#8ad017","gloss"],21:["Rally Blue \xB7 \u9727\u9762","#1549aa","matte"],23:["Scorpione \xD7 Gara","#f7f7ef","gloss","scorpionRed"],24:["Scorpione \xD7 Record","#535861","flake","scorpionWhite"],25:U0,26:["Pista \xD7 Abarth","#d4131b","gloss","pista"],27:["Pista \xD7 Campovolo","#aeb4b5","solid","pista"]}],"toyota-supra-mk4":["A80",[61,240,40,-1],[15],[["Alpine Silver Metallic","#b2b8be"],["Renaissance Red","#b7161c"],["Super White II","#edece5"],["Black","#14161b"],["Deep Jewel Green Pearl","#104335"],["\u6A58\u8272","#ff6006"]]],"subaru-impreza-gc8":["GC8",[48.15,235.9,39.2,15.5,-2.55],[7,75,76,80,85],[["\u62C9\u529B\u8CFD \xB7 05","#0538ad","rally"],["Gran Blue Mica","#0642b9"],["Pure White","#f3f2ee"],["Arctic Silver Metallic","#a6acb4"],["Black Mica \xB7 1998","#13161c"]]],"porsche-959":["959",[50.8,244.3,42,5],[19],[["Pearl White Metallic","#f6f5ef"],["Guards Red","#bf1316"],["Silver Metallic","#bcc2c5"],["\u7956\u6BCD\u7DA0\u91D1\u5C6C\u6F06","#087653","metallic"],["Oak Green Metallic","#304334","flake"],["Graphite Metallic","#474852","flake"],["Black","#09090a","gloss"]]],"pagani-zonda-c12":["Zonda",[46.2,241.3,41,0],[],[["Yellow","#ffbf00"],["Silver","#b5b9bf"],["\u88F8\u78B3\u7E96\u7DAD","#292c31"],["\u6DF1\u6D77\u85CD\u78B3\u7E96\u7DAD","#145ca9","carbon"],["\u9152\u7D05\u78B3\u7E96\u7DAD","#9c183b","carbon"]]],"lamborghini-revuelto":["Revuelto",[55,237.9,43,4],[20],[["Verde Mantis","#69c326"],["Arancio Borealis","#fc620d"],["Bianco Icarus","#f7f6ec"],["Nero Noctis","#151618"],["Giallo Inti","#ffc411"],["\u85A9\u4E01\u5C3C\u4E9E\u6D77\u85CD","#007ac7","sardinia"],["Arancio Apodis","#ff4305","gloss"],["Verde Scandal","#b1ff08","solid"],["Giallo Auge","#ffea0a","gloss"],["Blu Cepheus","#00b9ed","flake"],["\u9081\u963F\u5BC6 \xB7 60 \u9031\u5E74","#692688","miami"],["\u4E0A\u6D77 \xB7 \u7562\u5BBF\u4E94","#a5081e","aldebaran"]]],"bugatti-chiron":["Chiron",[61.3,234.45,40,12],[11],[["\u6CD5\u570B\u85CD","#208ee8"],["\u8C61\u7259\u767D","#eee7d4"],["\u6D77\u8ECD\u85CD","#122442"],["\u9ED1\u91D1\u6F38\u5C64","#dbb477","golden"],["\u7AF6\u901F\u7D05 \xD7 \u66DC\u77F3\u9ED1","#c71023","duo","#101014"],["\u5411\u967D\u9EC3 \xD7 \u58A8\u9ED1","#ffbd00","duo","#111217"],["\u51B0\u5DDD\u9280 \xD7 \u677E\u77F3\u7DA0","#c9d6d7","duo","#005957"],["\u9ED1\u591C\u9727\u78B3","#262830","noire","#0e0f13"],["300+ \xB7 \u5674\u5C04\u6A58","#17181e","jet"],["Grand Prix \xB7 32","#d9ecf0","grandPrix"],["110 \u9031\u5E74 \xB7 \u92FC\u85CD","#274361","centenaire"],["L\u2019Ultime \xB7 500","#137cdb","ultime"]]],"ferrari-f40":["F40",[70,239,43,-1],[15],[["Rosso Corsa","#dc040a","gloss"],["Giallo","#ffd014","gloss"],["Bianco","#f8f8f6","gloss"],["\u8584\u8377\u7DA0 \xB7 Minty Forty","#98dec7","pastel"],["Gunmetal Grey","#414349","pinstripe"],["Verde Chiaro / Racing Green","#06412b","flake"],["Nero","#090a0b","gloss"]]],"jaguar-xj220":["XJ220",[61.6,241.2,42,-4],[],[["Silverstone Green","#005660","flake"],["Spa Silver","#adb5b9"],["Monza Red","#ac171f"],["Le Mans Blue","#123670"],["Daytona Black","#16191d"],["\u7AF6\u901F\u6A58 \xB7 S \u81F4\u656C\u8272","#ff6010","solid"]]]};var ep=i=>ms[i.id][0];var Vb={500:[25,12,17,19,21,13,14,16,23,24,26,27],F56:[0,4,5,1,2,6,7,3,11,8,10,9],Revuelto:[0,7,8,4,1,6,9,2,3,5,10,11],Chiron:[0,2,1,6,5,4,7,3,8,9,10,11]};function tp(i){return Vb[ep(i)]??Object.keys(ms[i.id][3]).map(Number)}var np=new Map;function Gb(i){let e=np.get(i.id)??Number(Ea(ep(i),"paint"));return Number.isInteger(e)&&ms[i.id][3][e]?e:tp(i)[0]}function Wb(i,e,t){let n=i.geometry,s=n.index;if(!s)return;let r;if(t==="959"&&i.name==="Object_4"&&s.count===32374*3){let[u,h]=Hc[t];r=({x:f,y:d,z:m})=>{if(f>-.1||f<-.105)return!1;let[,x,g]=m<0?h:u;return Math.abs(Math.hypot(d*1e3-x,m*1e3-g)-28.17)<.04}}else if(t==="F56"&&[0,2].includes(e))r=({x:u,y:h,z:f})=>Math.abs(u)<.009&&f>.226&&h>.089&&h<.098||Math.abs(u)<.01&&f<-.228&&h>.109&&h<.119||e===2&&Math.abs(u)>.039&&Math.abs(u)<.065&&f<-.217&&h>.075&&h<.092;else if(t==="Chiron"&&e===5&&i.name.startsWith("Steering-wheel_"))r=({x:u,y:h,z:f})=>Math.hypot(u-.0425,h-.0785)<.0041&&f<.066;else return;let a=new P,o=n.attributes.position,c=[],l=new Uint8Array(o.count);for(let u=0;u<o.count;u++)l[u]=r(a.fromBufferAttribute(o,u).applyMatrix4(i.matrixWorld));for(let u=0;u<s.count;u+=3){let h=s.getX(u),f=s.getX(u+1),d=s.getX(u+2);l[h]&&l[f]&&l[d]||c.push(h,f,d)}c.length<s.count&&n.setIndex(c)}var Xb={Post:[41,245.6,0],Bin:[41,245.6,0],Taxi:[53,245.8,0],Patrol:[44.5,246.4,0],Hwy:[41,246.5,0],Uber:[53,245.8,0],959:[45,246,1],GC8:[41.05,240,0,1.35],F56:[62.4,244.8,0],500:[56.5,243.7,-2]};function qb(i,e,[t,n,s,r,a=0]){let o=document.createElement("canvas"),c=i.userData.registration||hs(e);o.width=760,o.height=320;let l=s*16/38,u=o.getContext("2d"),h=new It(o);h.colorSpace=lt,h.anisotropy=4;let f=new ye(new Zt(s*.001,l*.001),new $e({map:h,roughness:.77,metalness:.09,alphaTest:.5}));f.name="RearPlate",f.rotation.set(Kt.degToRad(r),Math.PI,0),f.position.set(a,t,-n).multiplyScalar(.001/i.scale.x),f.scale.setScalar(1/i.scale.x),i.add(f),f.visible=!1,(i.userData.crossPanels?.carrier||i.userData.patrolPanels?.carrier)?.attach(f);let m=Xb[e],x;if(m){let[S,y,C,D=0]=m;x=new ye(f.geometry,f.material.clone()),x.name="FrontPlate",x.rotation.x=Kt.degToRad(C),x.position.set(D,S,y).multiplyScalar(.001/i.scale.x),x.scale.copy(f.scale),i.add(x),x.visible=!1}let g={value:0},p=f.material;p.customProgramCacheKey=()=>"rear-registration-lamps-v1",p.onBeforeCompile=S=>{S.uniforms.platePower=g,S.fragmentShader=`uniform float platePower;
`+S.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   vec2 d=vec2(abs(vMapUv.x-.5)-.254,1.-vMapUv.y);
   float lamp=exp(-dot(d*d,vec2(23.,2.4)));
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(.94,.97,1.)*platePower*(.21+.74*lamp);
  `)},i.addEventListener("headlights",({on:S})=>{g.value=S?1:0});let b=["Front","Rear"].map(S=>i.getObjectByName("PlasticWhite_"+S+"LicensePlate_0")).filter(Boolean),_;function v(S){let y=S||c?.text||"";if(_!==y){_=y,f.visible=!!y,x&&(x.visible=!!y);for(let C of b)C.visible=!y;y&&(x0(u,{text:y,ink:c?.ink}),c&&i.dispatchEvent({type:"platechange",text:y}),h.needsUpdate=!0)}}return c&&v(c.text),v}var jb={Revuelto:{16:.23},Chiron:{12:.22,23:.21},Diablo:{7:.35},A80:{14:.34},R32:{6:.39},XJ220:{8:.36},F40:{10:.23,25:.32}};function Yb(i,e,t){let n=jb[ms[e]?.[0]||{"nissan-skyline-gt-r-r32":"R32","lamborghini-diablo-sv":"Diablo"}[e]]?.[t];n!==void 0&&i.transparent&&(i.opacity=n)}function Zb(i,e){let t=i.userData.garageSlot,n=i.material;e==="toyota-supra-mk4"&&t===9&&/^Object_(14|16)$/.test(i.name)&&(i.material=n.clone(),i.material.color.set("#323942"),i.material.metalness=.58,i.material.roughness=.49),e==="subaru-impreza-gc8"&&t===72&&(n.map&&(n.userData.sourceMap=n.map,n.map=null),n.color.set("#d59a32"),n.metalness=.54,n.roughness=.32),e==="jaguar-xj220"&&t===12&&(n.color.set("#e2e5e9"),n.metalness=.42,n.roughness=.29,n.aoMapIntensity=.55)}function Kb(i){let e=i.geometry,t=e.attributes.position,n=new Float32Array(t.count*2);e.computeBoundingBox();let s=40/e.boundingBox.getSize(new P).length();for(let c=0;c<t.count;c++){let l=t.getX(c),u=t.getY(c),h=t.getZ(c);n[2*c]=(l+.68*u)*s,n[2*c+1]=(h-.62*u)*s}e.setAttribute("uv",new Xe(n,2));let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");for(let c=0;c<16;c++)for(let l=0;l<16;l++){let u=(l+c)%4<2;a.fillStyle=u?"#e1e1e1":"#acacac",a.fillRect(l*8,c*8,8,8),a.fillStyle="#14161a44";for(let h=0;h<8;h+=3)a.fillRect(l*8+(u?0:h),c*8+(u?h:0),u?8:1,u?1:8)}let o=new It(r);return o.wrapS=o.wrapT=_n,o.colorSpace=lt,o.anisotropy=2,o}function Qb(i,e,t){let n=e==="F40"&&t===19,s=e==="GC8"&&(t===1||t===2);if(!n&&!s)return;let r=i.geometry,a=r.attributes.position,o=i.material,c=new P,l=i.matrixWorld.clone().invert(),u=new Float32Array(a.count*3).fill(1);for(let h=0;h<a.count;h++){c.fromBufferAttribute(a,h).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let f=Math.abs(c.x),{y:d,z:m}=c,x=1;if(s){let g=c.x<0?1.6:0,p=m-(c.x<0?1.22:0);if(f-g<91.5||f-g>93.8||d<77.65||d>87||p<-42.4||p>-21.8)continue;let b=d>81.6&&d<85.86&&p>-38&&p<-23.5;x=b?.85:.22,c.x+=Math.sign(c.x)*(b?1.15:.48)}else{let g=(m>0?96.6:97.8)-(c.x<0?.59:0)-f;x=g>3?.052:g>.87?.23:g>.4?.68:1}n||(c.multiplyScalar(.001).applyMatrix4(l),a.setXYZ(h,c.x,c.y,c.z)),u.fill(x,h*3,h*3+3)}n&&(o.roughness=.36,o.metalness=.74),r.setAttribute("color",new Xe(u,3)),o.vertexColors=!0}function Jb(i,e){let t=e===9,n=i.name==="Object_27"&&e===16;if(!t&&!n&&e!==17)return;let s=i.geometry,r=s.attributes.position,a=new P,o=i.material=i.material.clone();if(o.color.set(16777215),o.metalness=n?.62:.49,o.roughness=n?.41:.47,t){let h=new Xe(new Float32Array(r.count*2),2);for(let m=0;m<r.count;m++)a.fromBufferAttribute(r,m).applyMatrix4(i.matrixWorld).multiplyScalar(1e3),Math.abs(a.x)>15?h.setXY(m,(Math.abs(a.x)-18.75)*.53,(a.z+145)*2.4):h.setXY(m,.28,.2);s.setAttribute("uv",h);let f=new Uint8Array(32*8*4);for(let m=0;m<8;m++)for(let x=0;x<32;x++){let g=x<2?162:x<13?228:x===13?119:m<2?116:46;f.set([g,g+2,g+4,255],4*(m*32+x))}let d=new oi(f,32,8);d.colorSpace=lt,d.wrapS=d.wrapT=_n,d.generateMipmaps=!0,d.minFilter=cn,d.magFilter=Pt,d.needsUpdate=!0,o.map=d;return}let c=n?null:new Xe(new Float32Array(r.count*2),2);if(c){let h=new Uint8Array(1024).fill(255);for(let d=36;d<92;d++){let m=d>=41&&d<46||d>=82&&d<87;h.set(m?[231,229,218,255]:[188,71,59,255],(d+128)*4)}let f=new oi(h,128,2);f.colorSpace=lt,f.magFilter=Pt,f.generateMipmaps=!0,f.minFilter=cn,f.needsUpdate=!0,o.map=f,s.setAttribute("uv",c)}let l=new Float32Array(r.count*3),u=new be;for(let h=0;h<r.count;h++){a.fromBufferAttribute(r,h).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let f=Math.abs(a.x),{y:d,z:m}=a,x;if(n){let g=f<38&&m<-196&&m>-220&&d>51,p=f<28&&m<-210&&d>32&&d<58;x=g?11117464:p?8618364:2697772}else{c.setXY(h,.5+(m-.33*f+121.6)/13,Math.min(f-21,d-79));let g=f>29&&f<38&&m>-110&&m<-64&&d>57&&d<82,p=f>18&&f<42.5&&m<-118&&m>-150&&d>72,b=d>76&&m>=-118&&m<-63&&f<35;x=g?9381920:p?11317684:b?11317683:d>73&&f>42?9601128:d>60?6711402:4605770}u.setHex(x).toArray(l,h*3)}s.setAttribute("color",new Xe(l,3)),o.vertexColors=!0}function $b(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d");e.fillStyle="#242529",e.fillRect(0,0,256,128);for(let n of[-1,1]){e.save(),e.translate(128,0),e.scale(n,1);for(let s of[17,46,76,94,100,115])e.fillStyle="#35363a",e.fillRect(s-1,0,2,128),e.fillStyle="#101114",e.fillRect(s,0,s<64?5:2,128);e.strokeStyle="#121316",e.lineWidth=3;for(let s=-32;s<160;s+=32)e.beginPath(),e.moveTo(18,s),e.lineTo(44,s+9),e.moveTo(49,s+12),e.lineTo(80,s+15),e.stroke(),e.fillStyle="#303135",e.fillRect(103,s,7,19);e.restore()}let t=new It(i);return t.colorSpace=lt,t.wrapT=_n,t.anisotropy=2,t}var $0={Revuelto:19,Chiron:0,F56:13,A80:4,GC8:79,XJ220:5,Zonda:0,500:0};function e_(i,e,t){if(i.userData.garageSlot!==$0[e]||!(e in $0)||e==="Zonda"&&!/^mesh_(17|19|21|23)$/.test(i.name)||e==="500"&&!/^RubberBlack_(Tyre|Treads)/.test(i.name)||e==="A80"&&!/^Object_(18|20|22|23|25|26|28|30|32|33|119|120|135|137|139|141)$/.test(i.name))return t;let n=i.material=i.material.clone();if(n.metalness=.015,n.roughness=.78,n.map)return e==="GC8"&&(n.emissiveIntensity=.08,n.color.set("#b6bac1")),t;let[s,r]=Hc[e],a=i.geometry,o=a.attributes.position,c=new Float32Array(2*o.count),l=new P;for(let u=0;u<o.count;u++){l.fromBufferAttribute(o,u).applyMatrix4(i.matrixWorld).multiplyScalar(1e3);let[h,f,d,m]=l.z>0?s:r,x=Math.abs(l.x)-h,g=Math.hypot(l.y-f,l.z-d),p=Math.atan2(l.y-f,l.z-d);c[2*u]=.5+Math.sign(x)*Math.min(.497,Math.abs(x)/56+Math.max(0,m-g)*.021),c[2*u+1]=p*8/Math.PI}return a.setAttribute("uv",new Xe(c,2)),n.map=t||$b(),n.color.setScalar(1),n.map}function t_(i,e){let t=i.geometry,n=i.name==="Object_12"&&t.index.count===7767*3?[4453,4525,5797,5899,5905,5923,7454,7470,7649,7665]:i.name==="Object_13"&&t.index.count===1266*3?[1027,1041,1221,1233,1236,1266]:null;if(!n)return;let s=new Float32Array(t.attributes.position.count);for(let a=0;a<n.length;a+=2)for(let o=n[a]*3;o<n[a+1]*3;o++)s[t.index.getX(o)]=1;t.setAttribute("stripe",new Xe(s,1));let r=i.material=i.material.clone();r.onBeforeCompile=a=>{a.uniforms.redStripe=e,a.vertexShader=`attribute float stripe; varying float vStripe;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStripe=stripe;`),a.fragmentShader=`uniform float redStripe; varying float vStripe;
`+a.fragmentShader.replace("#include <metalnessmap_fragment>",`
   #include <metalnessmap_fragment>
   float band=redStripe*step(.99,vStripe);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.004,.008),band);
   metalnessFactor=mix(metalnessFactor,.1,band);
   totalEmissiveRadiance+=band*vec3(.16,.002,0.);
  `)}}function ip(i,e,t=!0){let n,[s,r,a,o]=ms[e.id],c=new Set,l=s==="Revuelto"||s==="Chiron"?k0():null,u={value:0},h;i.updateMatrixWorld(!0),s==="XJ220"&&Y0(i);let f=H0(s);i.traverse(b=>{if(!b.isMesh)return;let _=b.userData.garageSlot;if(f(b))return;if((a.includes(_)||s==="XJ220"&&(_===11||b.name==="Object_34"))&&(b.visible=!1),s==="XJ220"&&b.name==="Object_58"){let[[S,y,C,D]]=J0.XJ220,T=new P(S,y,C).multiplyScalar(.001),M=new P(0,-D,1).normalize(),E=new Le().makeRotationAxis(M,Kt.degToRad(20));E.setPosition(T.clone().sub(T.clone().applyMatrix4(E)));let F=b.matrixWorld;b.geometry.applyMatrix4(F.clone().invert().multiply(E).multiply(F))}if(e.id.startsWith("tw-")){_===e.paintIndex&&c.add(b.material);return}if(Wb(b,_,s),Zb(b,e.id),Qb(b,s,_),s==="F40"&&Jb(b,_),s==="F40"&&_===3&&t_(b,u),n=e_(b,s,n),s==="F40"&&_===1&&(b.material.color.set("#454548"),b.material.metalness=.48,b.material.roughness=.54),s==="F40"&&_===6&&(b.material.color.set("#ce1024"),b.material.metalness=0,b.material.roughness=.78),s==="959"&&_===3){let{position:S,normal:y}=b.geometry.attributes,C=b.matrixWorld.clone().invert(),D=new P,T=new P(-.001,.274,-1).applyNormalMatrix(new Ze().getNormalMatrix(C));for(let M=0;M<S.count;M++){if(D.fromBufferAttribute(S,M).applyMatrix4(b.matrixWorld),Math.abs(D.x-.0358)>.0106||Math.abs(D.y-.088)>.00295)continue;let E=.007665+.274*D.y-.001*D.x;Math.abs(D.z-E)>32e-5||(D.z=E,D.applyMatrix4(C),S.setXYZ(M,D.x,D.y,D.z),y.setXYZ(M,T.x,T.y,T.z))}}if(Yb(b.material,e.id,_),s==="F56"&&b.name==="body_25"&&b.material.name==="PANARAMA"){let S=b.material;S.color.set(2698804),S.metalness=.1,S.roughness=.135,S.transparent=!0,S.opacity=.56,S.depthWrite=!1,S.alphaTest=0,S.side=Bt,S.needsUpdate=!0,b.renderOrder=2}if(s==="F56"&&_===19&&(b.material.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     if (distance(vMapUv,vec2(.538,.707))<.022) diffuseColor.rgb=vec3(.011);
    `)}),s==="XJ220"&&(_===9||_===15)&&(b.material.aoMapIntensity=.48),s==="Zonda"&&_===10&&b.material.color.set("#895335"),s==="GC8"&&_===8&&b.material.color.set("#b0b4bd"),s==="Chiron"&&_===6&&l.register(b),![e.paintIndex].flat().includes(_))return;let v=b.material;s==="XJ220"&&(v.aoMapIntensity=0,v.roughnessMap=null,v.metalnessMap=null),v.map&&(v.userData.sourceMap=v.map,v.map=null),s==="Zonda"&&(v.userData.sourceMap=Kb(b)),s==="GC8"&&(h=b),l?.register(b),c.add(v)}),t&&V0(i,s),s==="F40"&&jd(i);let d=D0(i,s),m=s==="F56"?B0(i):s==="500"?O0(i):null,x=tp(e),g=x[0],p=(b,_=!0)=>{o[b]||(b=x[0]),g=b,_&&np.set(e.id,b),i.userData.bodyColor=o[b][1],m?.(o[b][3]);let v=o[b][2];if(u.value=v==="pinstripe"?1:0,d?.(b),!l?.apply(o[b]))for(let S of c){if(S.color.set(o[b][1]),S.metalness=e.id.startsWith("tw-")?.32:.48,S.roughness=e.id.startsWith("tw-")?.265:.235,v==="metallic"&&(S.metalness=.63,S.roughness=.23),(v==="flake"||v==="pinstripe")&&(S.metalness=.64,S.roughness=.24),v==="matte"&&(S.metalness=.24,S.roughness=.55),v==="gloss"&&(S.metalness=.16,S.roughness=.215),(v==="solid"||v==="pastel")&&(S.metalness=.18,S.roughness=.24),s==="GC8"){let y=o[b][2]==="rally";K0(h,y),y&&S.color.setScalar(1)}if(s==="Zonda"){let y=b===2||v==="carbon";y&&(b===2&&S.color.set("#44484e"),S.metalness=.25,S.roughness=b===2?.28:.19),!!S.map!==y&&(S.map=y?S.userData.sourceMap:null,S.needsUpdate=!0)}}};return p(Gb(e)),{setPaint:p,name:s,paints:o,order:x,get choice(){return g},plate:qb(i,s,r)}}var n_={F56:[166.65,-199.15,17.4,.11,1,1.8],500:[178.66,-164.7,14,1.1,.42,2.75],GC8:[108.9,-223.9,18.7,.07,.25,2.6]},i_={Chiron:["Tail-light_Brake-lights_0",88,-242.2],A80:["Object_48",101,-229.1],Taxi:["frame_highstop",149,-204],Uber:["frame_highstop",149,-204]};function s_([i,e,t,n,s,r]){let a=new Zt(2*t,r,32,2),o=a.attributes.position;for(let c=0;c<o.count;c++){let l=o.getX(c)/t,u=o.getY(c)*(1-.46*Math.pow(l,10));o.setXYZ(c,-l*t,i+u,e+u*n+s*l*l)}return a.computeVertexNormals(),a}function sp(i,e,t){let n=n_[e],s=i_[e];if(!n&&!s)return;let r=new _t({color:5311248,toneMapped:!1,side:st}),a,o;if(s){let u=i.getObjectByName(s[0])||i.getObjectByName("boot_highstop");if(!u)return;let h=new ye(u.geometry,r);h.position.copy(u.position),h.quaternion.copy(u.quaternion),h.scale.copy(u.scale),r.polygonOffset=!0,r.polygonOffsetFactor=-2,r.polygonOffsetUnits=-3,h.name="HighStop",u.parent.add(h),h.visible=!1,[,a,o]=s;let f=Tn(16720914,56,13,0,a,o);return t.add(f),f.visible=!1,d=>{h.visible=f.visible=d,r.color.setRGB(2.3,.108,.047),f.material.opacity=.65}}[a,o]=n;let c=new ye(s_(n),r);c.name="HighStop",t.add(c);let l=Tn(16717328,58,15,0,a,o-2);return l.material.opacity=.65,t.add(l),u=>{l.visible=u,u?r.color.setRGB(2.4,.106,.042):r.color.set(5247255)}}function rp(){try{let i=localStorage.getItem("campus-lighting");if(i==="day"||i==="night"||i==="custom")return i}catch{}return"auto"}function r_(i,e=new Date){if(i==="auto")return e.getHours()*60+e.getMinutes();if(i==="custom")try{let t=Number(localStorage.getItem("campus-minute")??"");if(Number.isInteger(t)&&t>=0&&t<=1440)return t}catch{}return(i==="night"?21:12)*60}function ap(i,e=r_(i)/60){return i==="auto"||i==="custom"?e<6||e>=18:i==="night"}var Ia={Taxi:[[[6,68,89,216,85,91,199]],[[5,34,113,-235,68,111,-227,85,110,-213]]],Uber:[[[6,68,89,216,85,91,199]],[[5,34,113,-235,68,111,-227,85,110,-213]]],Post:[[[4,40,59,242,52,59,242]],[[3,40,40,-245,55,40,-245]]],Bin:[[[4,40,59,242,52,59,242]],[[3,40,40,-245,55,40,-245]]],500:[[[7.8,74.5,91.7,215],[4.4,83.9,69.7,219]],[[3.8,70,117,-217,81,117,-213,86,108,-207],[2.5,68,107,-224,65,94,-226]]],959:[[[8.7,70,71,217.53]],[[2.6,40,70,-242.23,56,70,-241.1,67,70,-240.06],[1.4,0,70,-243.59,22,70,-243.2,40,70,-242.23]]],Revuelto:[[[2.8,89,58,189.58],[1.05,55,42,224.4,76,45,220.01,96,47,209.04,99,66,178.48],[1.05,96,47,209.04,102,30,196.37]],[[1.15,42,83,-230.6,81,82,-224.99,95,89,-203.52],[1.1,81,82,-224.99,93,78,-214.09]]],Chiron:[[[1.85,63,68,209.99],[1.85,72.5,68.5,205.47],[1.85,83,69,200.02],[1.85,93.5,69.5,193.93],[.8,59,63,211.59,78,64,203.97,96,65,192.63]],[[1.27,0,75,-244.81,35,75,-243.09,65,75,-236.65,88,75,-225.8]]],F40:[[[4.2,65,53,217.33],[1,60,61,204.47,78,60,199.98]],[[7.1,60.5,72.5,-241.24]]],XJ220:[[[2.2,65,37,236.2,73,38,232.91,78,39,231.47]],[[4.4,61,58,-236],[4.6,71,58,-234]]],Zonda:[[[4.8,64,62.5,200.62],[4.3,82.5,64.5,196.77]],[[6.1,70,73,-236.19],[5.8,73.5,59,-240.05]]],A80:[[[3.5,46,57,232.68],[3.1,60,60,225.23]],[[4.7,40.5,85,-230.58],[4.8,52.5,85,-228.05]]],GC8:[[[4.3,66,69.5,226.85],[2.9,55,69.5,230.39]],[[5.6,54,86,-230],[5.1,75,86,-225]]],F56:[[[6.4,80,97,207.9],[1.1,69,97,208.42,70.5,103,201.13,74,108,192.13,80,109,189.32,85,108,183.31,90,103,190.24,91,97,196.97,90,91,203.14,85,86,210.39,80,85,214.1,74,86,215.98,70.5,91,213.57,69,97,208.42]],[[1.05,75,116,-219.43,75,109,-222.78,88,109,-215.32],[1.1,75,94,-226.35,75,103,-224.45,89,103,-216.94],[1,76,109,-222.54,84,116,-214.91],[1,76,103,-224.19,87,96,-220.47]]]};function a_(i,e){if(i==="Patrol")return e.set(.072,.075,.211);if(i==="Hwy")return e.set(.066,.071,.219);if(i==="F40")return e.set(.0815,.076,.198);if(i==="XJ220")return e.set(.081,.059,.198);let[,...t]=Ia[i][0][0];e.set(0,0,0);for(let n=0;n<t.length;n+=3)e.x+=t[n],e.y+=t[n+1],e.z+=t[n+2];return e.multiplyScalar(.003/t.length)}var Yc=new URLSearchParams(location.search),br=Yc.get("lighting")!=="dusk"&&ap(Yc.get("lighting")==="night"?"night":Yc.get("lighting")==="day"?"day":rp()),o_=Yc.get("lighting")==="dusk"?"dusk":br?"night":"day",op=o_!=="day";var cp={Taxi:[62,103,232],Patrol:[44,84,231],Hwy:[46,86,228],Uber:[62,103,232],Post:[32,40,245],Bin:[32,40,245],Revuelto:[49,80,234],Chiron:[69,77,233],F40:[78,72,240],XJ220:[60,65,236],959:[48,66,245],Zonda:[74,59,240],A80:[30,85,232],GC8:[62,82,231],F56:[80,89.4,225],500:[76,106,225]},lp=["frame_crystal","+TruckTail","FleetWhite"],c_={Post:lp,Bin:lp,Taxi:["frame_clear","frame_red","frame_clear"],Uber:["frame_clear","frame_red","frame_clear"],Revuelto:["+Daylight_Light_0 Headlight_Headlight_light_0 Headlight_Headlight_ligh_second_0","+Tail_light_Tail_light_0","Tail_light_Taillight_glass_0"],Chiron:["+Headlight_Headlights-Lights_0 Headlight_Headlights-light_0","+Tail-light_Tail-light-LIGHT_0","+Tail-light_Reverse-light001_0"],XJ220:["Object_6","Object_6","Object_6"],F40:["Object_4","+Object_7","+Object_8"],A80:["Object_90 Object_123","+Object_99 Object_132","Object_96 Object_129"],F56:["body_2","body_6 body_27","+body_5"],GC8:["Object_72 Object_58","Object_66 Object_79","Object_58"],Zonda:["chrome_chrome_0","+glass_red_glass_red_0","yellow_glass_yellow_glass_0"],959:["Object_69","Object_68","Object_68"],500:["Glass_Headlights","+Glass_RearLights","ReverseLens"]};function Pa(i,e,t,n){let s=n.startsWith("+"),r=n.replace("+","").split(" "),a=[],o=[],c=[],l=new P,u=new Ct;for(let[y,...C]of e)for(let D=0;D<C.length;D+=3){let T=l.fromArray(C,D).clone();if(u.expandByPoint(T),!D&&C.length>3)continue;let M=D?new P().fromArray(C,D-3):T;a.push(new ut(M.x,M.y,M.z,y)),o.push(T)}u.expandByScalar(Math.max(...e.map(y=>y[0]))+(s?29:9));let{min:h,max:f}=u,d=new Le,m=new Ct,x=new Le().makeScale(1e3*i.scale.x,1e3*i.scale.x,1e3*i.scale.x);x.multiply(i.matrixWorld.clone().invert());let g=new P,p=new P,b=new P;i.traverseVisible(y=>{if(!y.isMesh||!r.some(E=>y.name===E||y.name.startsWith(E+"_")||E==="Glass_Headlights"&&y.name.startsWith(E)||y.material.name===E))return;let C=y.geometry,D=C.attributes.position,T=C.index;if(C.boundingBox||C.computeBoundingBox(),d.multiplyMatrices(x,y.matrixWorld),m.copy(C.boundingBox).applyMatrix4(d),m.max.z<h.z||m.min.z>f.z||m.max.y<h.y||m.min.y>f.y)return;let M=(E,F)=>E.fromBufferAttribute(D,T?T.getX(F):F).applyMatrix4(d);for(let E=0;E<(T||D).count;E+=3)M(g,E),M(p,E+1),M(b,E+2),!(Math.max(g.z,p.z,b.z)<h.z||Math.min(g.z,p.z,b.z)>f.z||Math.max(g.y,p.y,b.y)<h.y||Math.min(g.y,p.y,b.y)>f.y||Math.max(Math.abs(g.x),Math.abs(p.x),Math.abs(b.x))<h.x||Math.min(g.x,p.x,b.x)>f.x||Math.max(g.x,p.x,b.x)<-f.x)&&c.push(g.x,g.y,g.z,p.x,p.y,p.z,b.x,b.y,b.z)});let _=new Qe;_.setAttribute("position",new Be(c,3));let v=new _t({color:t,transparent:!0,depthWrite:!1,side:st,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1});v.customProgramCacheKey=()=>"lens-v3-"+a.length+"-"+s,v.onBeforeCompile=y=>{y.uniforms.lensA={value:a},y.uniforms.lensB={value:o},y.vertexShader=`varying vec3 lensPoint;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lensPoint=position;`),y.fragmentShader=`varying vec3 lensPoint;
   uniform vec4 lensA[${a.length}];
   uniform vec3 lensB[${a.length}];
   `+y.fragmentShader.replace("#include <color_fragment>",`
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
   `)};let S=new ye(_,v);return S.renderOrder=6,S}var jc=new WeakMap;function up(i,e){if(jc.has(i))return jc.get(i);if(i.updateWorldMatrix(!0,!0),i.userData.sedanLights){let[O,L,k]=cp[e],z=Pa(i,[[1.65,O-3,L,-k,O+3,L,-k]],15989503,e==="Hwy"?"smoke clear":"redLens ruby");z.name="ReverseLens",z.scale.setScalar(.001/i.scale.x),z.renderOrder=7,i.add(z),i.userData.patrolPanels?.carrier.attach(z);let B=(X,Q=!1,se=!1)=>{i.userData.sedanLights(X,Q),z.visible=se};return jc.set(i,B),B(op),B}let t=new it;t.scale.setScalar(.001/i.scale.x);let[n,s,r]=c_[e],a=Z0(i,e),o=sp(i,e,t),c=i.userData.crossPanels?.carrier,l=c?Pa(i,Ia[e][1],16716832,"boot_red"):null;l&&(t.add(l),c.attach(l));let u=[],h=[],f=Pa(i,Ia[e][1],16717344,s),d=e==="F40"?f:t,m=a?.glowMount||t,[x,g,p]=a_(e,new P).multiplyScalar(1e3).toArray(),b=Ia[e][1][0],[_,v,S]={Taxi:[72,111,-232],Uber:[72,111,-232],Chiron:[65,75,-240],Revuelto:[70,83,-230],959:[55,70,-245],F56:[82,106,-226],500:[76,112,-223]}[e]||b.slice(1,4);for(let O of[-1,1]){let L=Tn(16774363,a?47:68,a?31:42,x*O,g,p+(a?3:6)),k=Tn(16717579,59,28,_*O,v,S-3);m.add(L),d.add(k),u.push(L),h.push(k)}let y=a?null:Pa(i,Ia[e][0],16775659,n),[C,D,T]=cp[e],M=e==="F56"&&i.getObjectByName("body_5"),E=M?.material,F=E?new it:Pa(i,[[3.3,C,D,-T]],15989503,r);if(E){E.color.set(7832720),E.metalness=.54,E.roughness=.29;let O=E.clone();O.name="SideMarkerLens",O.emissive.set(0),Ut(M,82,[[O,0,14]]),E.emissive.set(15989503);for(let L of[-1,1]){let k=Tn(15989503,27,14,C*L,D,-T-3);k.material.opacity=.58,F.add(k)}}f.name="RearLens",F.name="ReverseLens",F.renderOrder=7,y&&(y.name="FrontLens",t.add(y)),t.add(f,F),i.add(t);let U,H=(O,L=!1,k=!1)=>{let z=Number(O)+2*Number(L)+4*Number(k)+8*Number(br);if(U!==z){(U===void 0||(U&1)!==(z&1))&&(a?.toggle(O),i.dispatchEvent({type:"headlights",on:O})),U=z,y&&(y.visible=O,y.material.opacity=1);for(let B of u)B.visible=O,B.material.opacity=a?br?.93:.65:br?.76:.41;for(let B of h)B.visible=O||L,B.material.opacity=L?.77:br?.53:.23;o?.(L),f.visible=O||L,L?f.material.color.setRGB(2.7,.137,.059):f.material.color.set(16715798),f.material.opacity=L?1:br?.93:.77,l&&(l.visible=f.visible,l.material.color.copy(f.material.color),l.material.opacity=f.material.opacity),E&&(E.emissiveIntensity=k?1.8:0),F.visible=k}};return H.tick=a?.tick,jc.set(i,H),H(op),H}var hp=[{id:"lamborghini-revuelto",name:"LB744",file:"models/lamborghini-revuelto.glb",bytes:5679708,paintIndex:26,wheelNodeHints:["Wheel_FR","Wheel_BR","Wheel_FL","Wheel_BL"],license:"CC BY 4.0",performance:{class:"SS",ps:1015,psPerTonne:572.8,kg:1772,layout:"AWD"}},{id:"bugatti-chiron",name:"Chiron",file:"models/bugatti-chiron.glb",bytes:6009120,paintIndex:4,wheelNodeHints:["Wheel-FL","Wheel-BL","Wheel-FR","Wheel-BR"],license:"CC BY 4.0",performance:{class:"SS",ps:1500,psPerTonne:751.9,kg:1995,layout:"AWD"}},{id:"ferrari-f40",name:"F40",file:"models/ferrari-f40.glb",bytes:8058920,paintIndex:0,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"S",ps:478,psPerTonne:387,kg:1235,layout:"MR"}},{id:"jaguar-xj220",name:"XJ220",file:"models/xj220-straight.glb",bytes:6187172,paintIndex:7,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"S",ps:550,psPerTonne:374.1,kg:1470,layout:"MR"}},{id:"porsche-959",name:"959",file:"models/porsche-959-race.glb",bytes:11230372,paintIndex:18,wheelNodeHints:["WHEEL_RR_7","WHEEL_LF_10"],license:"CC BY-SA 4.0",performance:{class:"A",ps:450,psPerTonne:310.3,kg:1450,layout:"AWD"}},{id:"pagani-zonda-c12",name:"C12",file:"models/zonda-race.glb",bytes:1853232,paintIndex:3,wheelNodeHints:["wheelFL","wheelFR","wheelRL","wheelRR"],license:"CC BY 4.0",performance:{class:"A",ps:394,psPerTonne:315.2,kg:1250,layout:"MR"}},{id:"toyota-supra-mk4",name:"JZA80",file:"models/toyota-supra-mk4.glb",bytes:2101836,paintIndex:5,wheelNodeHints:["Right_Rear_Wheel_0x221929A_5","Left_Rear_Wheel_0xE7F1FD46_6","Right_Front_Wheel_0xE0104242_9","Left_Front_Wheel_0xE0104242.001_28"],license:"CC BY 4.0",performance:{class:"B",ps:331,psPerTonne:208.8,kg:1585,layout:"FR"}},{id:"subaru-impreza-gc8",name:"GC8",file:"models/gc8-race.glb",bytes:10496188,paintIndex:1,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"B",ps:280,psPerTonne:222.2,kg:1260,layout:"AWD"}},{id:"mini-cooper-s-f56",name:"F56",file:"models/mini-cooper-s-f56-white.glb",bytes:7136884,paintIndex:9,wheelNodeHints:["wheelRL","wheelRR","wheelFL","wheelFR"],license:"CC BY 4.0",performance:{class:"C",ps:192,psPerTonne:160.7,kg:1195,layout:"FF"}},{id:"fiat-500-2016",name:"595",file:"models/595-race.glb",bytes:1019800,paintIndex:4,rivalFile:"models/595-rival.glb",wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"C",ps:160,psPerTonne:154.6,kg:1035,layout:"FF"}},{id:"tw-patrol",name:"\u8B66\u8ECA",file:"models/tw-patrol.glb",bytes:2622980,paintIndex:501,rivalFile:"models/tw-patrol-rival.glb",wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T1",ps:226,psPerTonne:143,kg:1580,layout:"FF"}},{id:"tw-hwy",name:"\u570B\u9053\u8B66\u8ECA",file:"models/tw-hwy.glb",bytes:2049348,paintIndex:501,rivalFile:"models/tw-hwy-rival.glb",wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T1",ps:306,psPerTonne:180,kg:1700,layout:"AWD"}},{id:"tw-taxi",name:"\u8A08\u7A0B\u8ECA",file:"models/cross-race.glb",bytes:777972,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY-NC-SA 4.0",performance:{class:"T2",ps:150,psPerTonne:109,kg:1370,layout:"FF"}},{id:"tw-uber",name:"\u591A\u5143\u8A08\u7A0B\u8ECA",file:"models/cross-race.glb",bytes:777972,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY-NC-SA 4.0",performance:{class:"T2",ps:150,psPerTonne:109,kg:1370,layout:"FF"}},{id:"tw-post",name:"\u90F5\u5C40\u8CA8\u8ECA",file:"models/tw-isuzu.glb",bytes:648576,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T3",ps:206,psPerTonne:71,kg:2900,layout:"FR"}},{id:"tw-bin",name:"\u5783\u573E\u8ECA",file:"models/tw-isuzu.glb",bytes:648576,paintIndex:501,wheelNodeHints:["axle"],license:"CC BY 4.0",performance:{class:"T3",ps:330,psPerTonne:67,kg:4900,layout:"FR"}},{id:"mazda-rx7-fd",name:"Mazda RX-7",file:"models/mazda-rx7-fd.glb",bytes:5242400,paintIndex:0,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"B",ps:255,psPerTonne:202.4,kg:1260,layout:"FR"}},{id:"nissan-skyline-gt-r-r34",name:"Nissan Skyline GT-R",file:"models/nissan-skyline-gt-r-r34.glb",bytes:5048896,paintIndex:1,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"B",ps:280,psPerTonne:179.5,kg:1560,layout:"AWD"}},{id:"audi-tt-roadster",name:"Audi TT Roadster",file:"models/audi-tt-roadster.glb",bytes:1123224,paintIndex:14,wheelNodeHints:["tt_cc15_driving_wheel","tt_cc15_FR_wheel","tt_cc15_BR_wheel","tt_cc15_BL_wheel","tt_cc15_FL_wheel"],license:"CC BY 4.0",performance:{class:"B",ps:230,psPerTonne:170.4,kg:1350,layout:"FF"}},{id:"mazda-mx5-na",name:"Mazda MX-5",file:"models/mazda-mx5-na.glb",bytes:1925024,paintIndex:0,wheelNodeHints:[],license:"CC BY 4.0",performance:{class:"C",ps:115,psPerTonne:120.4,kg:955,layout:"FR"}}];var Nn=document.querySelector("canvas"),Zc=new Lc({canvas:Nn,alpha:!0,antialias:!0}),el=new Ti,gs=new Et(19,1,.01,12),pp=new ur(Zc),Mh=new Nc;Mh.traverse(i=>{i.material?.emissiveIntensity>1&&(i.material.emissiveIntensity*=.48)});var mp=pp.fromScene(Mh,.04);el.environment=mp.texture;Mh.dispose();pp.dispose();var gp=new ns(16775403,1.65);gp.position.set(-.5,1,.7);el.add(gp,new fa(16775935,14937855,1.6));var Di,La,Kc,fp,xs=-1.05,bs=.24,Qc=.07,vr=new Map,_r=new P;function u_(i){vr.clear();let e=0;i.updateMatrixWorld(!0),i.traverseVisible(t=>{if(!t.isMesh)return;let n=t.geometry.attributes.position;for(let s=0;s<n.count;s++){_r.fromBufferAttribute(n,s).applyMatrix4(t.matrixWorld);let r=Math.round(_r.y*500)/500,a=_r.x*_r.x+_r.z*_r.z;a>(vr.get(r)||0)&&vr.set(r,a),e=Math.max(e,r)}});for(let[t,n]of vr)vr.set(t,Math.sqrt(n));Qc=e*.43}function h_(){let i=Math.tan(Kt.degToRad(gs.fov/2)),e=Math.sin(bs),t=Math.cos(bs),n=Math.hypot(t,1/(i*gs.aspect*.92)),s=1/(i*.91),r=0;for(let[a,o]of vr){let c=a-Qc;r=Math.max(r,c*e+o*n,c*e+o*t+(o*e-c*t)*s,c*(e+t*s)+o*Math.abs(e*s-t))}return r}var _h=!0,tl=!1,Kn=null,Sh=!1,Jc=0,vh=0,xp=matchMedia("(prefers-reduced-motion: reduce)");function _s(){if(!Di||!Sh||document.hidden)return;let i=h_(),e=i*Math.cos(bs);gs.position.set(e*Math.sin(xs),Qc+i*Math.sin(bs),e*Math.cos(xs)),gs.lookAt(0,Qc,0),Zc.render(el,gs)}function bp(i){Jc=requestAnimationFrame(bp);let e=i-vh;e<32||(vh=i,xs+=Math.min(e,80)*2*Math.PI/32e3,_s())}function gi(){cancelAnimationFrame(Jc),!(!Di||!Sh||document.hidden||xp.matches||tl||Kn)&&(vh=performance.now(),Jc=requestAnimationFrame(bp))}function _p(){!innerWidth||!innerHeight||(gs.aspect=innerWidth/innerHeight,gs.updateProjectionMatrix(),Zc.setPixelRatio(Math.min(matchMedia("(pointer: coarse)").matches?1.6:2,devicePixelRatio)),Zc.setSize(innerWidth,innerHeight,!1),_s())}new IntersectionObserver(([i])=>{Sh=i.isIntersecting,_s(),gi()}).observe(Nn);window.addEventListener("resize",_p);document.addEventListener("visibilitychange",()=>{_s(),gi()});xp.addEventListener("change",gi);Nn.onpointerenter=i=>{tl=i.pointerType==="mouse",gi()};Nn.onpointerleave=()=>{tl=!1,gi()};Nn.onpointerdown=i=>{!i.isPrimary||i.button!==0||(Nn.setPointerCapture(i.pointerId),Kn={id:i.pointerId,x:i.clientX,y:i.clientY,angle:xs,pitch:bs},gi())};Nn.onpointermove=i=>{!Kn||Kn.id!==i.pointerId||(xs=Kn.angle-(i.clientX-Kn.x)*2*Math.PI/innerWidth,bs=Kt.clamp(Kn.pitch+(i.clientY-Kn.y)/innerHeight,.08,.43),_s())};Nn.onlostpointercapture=i=>{Kn?.id===i.pointerId&&(Kn=null,tl=i.pointerType==="mouse"&&Nn.matches(":hover"),gi())};Nn.onkeydown=i=>{["ArrowLeft","ArrowRight"].includes(i.key)&&(i.preventDefault(),xs+=i.key==="ArrowLeft"?.2:-.2,_s())};function yh(i){i.removeFromParent();let e=new Set;i.traverse(t=>{if(t.isMesh){e.add(t.geometry),e.add(t.material);for(let n of[...Object.values(t.material),t.material.userData.sourceMap])n?.isTexture&&n!==mp.texture&&e.add(n)}});for(let t of e)t.dispose(),t.isTexture&&t.source.data?.close?.()}var $c=document.referrer?new URL(document.referrer).origin:location.origin,Da=0;async function dp(i,e){let t;try{if(t=await L0(i,new URL("./",location.href),.49,i.id==="fiat-500-2016"?-1:0),e!==Da)return yh(t);ip(t,i),u_(t),La=up(t,Kc),La(_h),Di=t,el.add(Di),xs=-1.05,bs=.24,_p(),gi(),parent.postMessage({type:"turntable:ready",code:Kc},$c)}catch{t&&yh(t),e===Da&&(Di=La=null,parent.postMessage({type:"turntable:lost"},$c))}}window.addEventListener("message",i=>{if(i.source!==parent||i.origin!==$c||i.data?.type!=="turntable:select")return;let e=hp.find(t=>ms[t.id]?.[0]===i.data.code);if(e){if(_h=!!i.data.lights,Kc===i.data.code){La?.(_h),_s();return}Kc=i.data.code,clearTimeout(fp),Di&&yh(Di),Di=La=null,gi(),Da?fp=setTimeout(dp,90,e,++Da):dp(e,++Da)}});Nn.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(Jc),parent.postMessage({type:"turntable:lost"},$c)});})();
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
