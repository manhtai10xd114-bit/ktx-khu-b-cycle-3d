(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oc="172",Us={ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,kc=1,zd=2,bu=1,Tu=2,wi=3,si=0,gn=1,an=2,Pi=0,Fs=1,ll=2,zc=3,Hc=4,Hd=5,ts=100,Gd=101,Vd=102,Wd=103,Xd=104,qd=200,Yd=201,Kd=202,Zd=203,cl=204,hl=205,jd=206,$d=207,Jd=208,Qd=209,ef=210,tf=211,nf=212,sf=213,rf=214,ul=0,dl=1,fl=2,Vs=3,pl=4,ml=5,gl=6,_l=7,ac=0,of=1,af=2,Li=0,Eu=1,Au=2,Cu=3,lc=4,lf=5,Ru=6,Pu=7,Gc="attached",cf="detached",Lu=300,Ws=301,Xs=302,vl=303,xl=304,na=306,Gn=1e3,Ci=1001,Xo=1002,Jt=1003,Iu=1004,xr=1005,Nn=1006,Oo=1007,hi=1008,ri=1009,Du=1010,Nu=1011,Rr=1012,cc=1013,os=1014,ii=1015,ui=1016,hc=1017,uc=1018,qs=1020,Uu=35902,Fu=1021,Ou=1022,Un=1023,Bu=1024,ku=1025,Os=1026,Ys=1027,dc=1028,fc=1029,zu=1030,pc=1031,mc=1033,Bo=33776,ko=33777,zo=33778,Ho=33779,yl=35840,Ml=35841,Sl=35842,wl=35843,bl=36196,Tl=37492,El=37496,Al=37808,Cl=37809,Rl=37810,Pl=37811,Ll=37812,Il=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,kl=37820,zl=37821,Go=36492,Hl=36494,Gl=36495,Hu=36283,Vl=36284,Wl=36285,Xl=36286,Pr=2300,Lr=2301,_a=2302,Vc=2400,Wc=2401,Xc=2402,hf=2500,uf=0,Gu=1,ql=2,df=3200,ff=3201,ia=0,pf=1,Gi="",Lt="srgb",An="srgb-linear",qo="linear",Dt="srgb",us=7680,qc=519,mf=512,gf=513,_f=514,Vu=515,vf=516,xf=517,yf=518,Mf=519,Yl=35044,Sf=35048,Yc="300 es",Ri=2e3,Yo=2001;class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kc=1234567;const wr=Math.PI/180,Ks=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function gc(i,e){return(i%e+e)%e}function wf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bf(i,e,t){return i!==e?(t-i)/(e-i):0}function br(i,e,t){return(1-t)*i+t*e}function Tf(i,e,t,n){return br(i,e,1-Math.exp(-t*n))}function Ef(i,e=1){return e-Math.abs(gc(i,e*2)-e)}function Af(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pf(i,e){return i+Math.random()*(e-i)}function Lf(i){return i*(.5-Math.random())}function If(i){i!==void 0&&(Kc=i);let e=Kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Df(i){return i*wr}function Nf(i){return i*Ks}function Uf(i){return(i&i-1)===0&&i!==0}function Ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bf(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Gt={DEG2RAD:wr,RAD2DEG:Ks,generateUUID:qn,clamp:yt,euclideanModulo:gc,mapLinear:wf,inverseLerp:bf,lerp:br,damp:Tf,pingpong:Ef,smoothstep:Af,smootherstep:Cf,randInt:Rf,randFloat:Pf,randFloatSpread:Lf,seededRandom:If,degToRad:Df,radToDeg:Nf,isPowerOfTwo:Uf,ceilPowerOfTwo:Ff,floorPowerOfTwo:Of,setQuaternionFromProperEuler:Bf,normalize:Nt,denormalize:ti};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xt{constructor(e,t,n,s,r,o,a,l,c){xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],b=s[1],y=s[4],v=s[7],R=s[2],C=s[5],I=s[8];return r[0]=o*_+a*b+l*R,r[3]=o*p+a*y+l*C,r[6]=o*m+a*v+l*I,r[1]=c*_+h*b+u*R,r[4]=c*p+h*y+u*C,r[7]=c*m+h*v+u*I,r[2]=d*_+f*b+g*R,r[5]=d*p+f*y+g*C,r[8]=d*m+f*v+g*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(va.makeScale(e,t)),this}rotate(e){return this.premultiply(va.makeRotation(-e)),this}translate(e,t){return this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const va=new xt;function Wu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){const i=Ir("canvas");return i.style.display="block",i}const Zc={};function Cs(i){i in Zc||(Zc[i]=!0,console.warn(i))}function zf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const jc=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){const i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?qo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:jc,fromXYZ:$c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:jc,fromXYZ:$c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const Ct=Vf();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ds;class Wf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ds===void 0&&(ds=Ir("canvas")),ds.width=e.width,ds.height=e.height;const n=ds.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ir("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xf=0;class Xu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qf=0;class cn extends ls{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=Ci,s=Ci,r=Nn,o=hi,a=Un,l=ri,c=cn.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=qn(),this.name="",this.source=new Xu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Lu;cn.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,t=0,n=0,s=1){Pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(f+1)/2,R=(m+1)/2,C=(h+d)/4,I=(u+_)/4,N=(g+p)/4;return y>v&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=I/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=N/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=N/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yf extends ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Xu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Yf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qu extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kf extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class di{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*_,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const R=Math.sqrt(y),C=Math.atan2(R,m*b);p=Math.sin(p*C)/R,a=Math.sin(a*C)/R}const v=a*b;if(l=l*p+d*v,c=c*p+f*v,h=h*p+g*v,u=u*p+_*v,p===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new A,Jc=new di;class Di{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),to.subVectors(this.max,hr),fs.subVectors(e.a,hr),ps.subVectors(e.b,hr),ms.subVectors(e.c,hr),Ni.subVectors(ps,fs),Ui.subVectors(ms,ps),Yi.subVectors(fs,ms);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Yi.z,Yi.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Yi.z,0,-Yi.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Yi.y,Yi.x,0];return!Ma(t,fs,ps,ms,to)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,fs,ps,ms,to))?!1:(no.crossVectors(Ni,Ui),t=[no.x,no.y,no.z],Ma(t,fs,ps,ms,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _i=[new A,new A,new A,new A,new A,new A,new A,new A],Jn=new A,eo=new Di,fs=new A,ps=new A,ms=new A,Ni=new A,Ui=new A,Yi=new A,hr=new A,to=new A,no=new A,Ki=new A;function Ma(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Zf=new Di,ur=new A,Sa=new A;class fi{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);const t=ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Sa)),this.expandByPoint(ur.copy(e.center).sub(Sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new A,wa=new A,io=new A,Fi=new A,ba=new A,so=new A,Ta=new A;class qr{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wa.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(wa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=Fi.dot(this.direction),l=-Fi.dot(io),c=Fi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wa).addScaledVector(io,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);const n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){ba.subVectors(t,e),so.subVectors(n,e),Ta.crossVectors(ba,so);let o=this.direction.dot(Ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);const l=a*this.direction.dot(so.crossVectors(Fi,so));if(l<0)return null;const c=a*this.direction.dot(ba.cross(Fi));if(c<0||l+c>o)return null;const h=-a*Fi.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,p){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,$f)}lookAt(e,t,n){const s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Oi.crossVectors(n,On),Oi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Oi.crossVectors(n,On)),Oi.normalize(),ro.crossVectors(On,Oi),s[0]=Oi.x,s[4]=ro.x,s[8]=On.x,s[1]=Oi.y,s[5]=ro.y,s[9]=On.y,s[2]=Oi.z,s[6]=ro.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],b=n[3],y=n[7],v=n[11],R=n[15],C=s[0],I=s[4],N=s[8],T=s[12],x=s[1],P=s[5],H=s[9],G=s[13],V=s[2],$=s[6],Q=s[10],X=s[14],U=s[3],Me=s[7],we=s[11],Ne=s[15];return r[0]=o*C+a*x+l*V+c*U,r[4]=o*I+a*P+l*$+c*Me,r[8]=o*N+a*H+l*Q+c*we,r[12]=o*T+a*G+l*X+c*Ne,r[1]=h*C+u*x+d*V+f*U,r[5]=h*I+u*P+d*$+f*Me,r[9]=h*N+u*H+d*Q+f*we,r[13]=h*T+u*G+d*X+f*Ne,r[2]=g*C+_*x+p*V+m*U,r[6]=g*I+_*P+p*$+m*Me,r[10]=g*N+_*H+p*Q+m*we,r[14]=g*T+_*G+p*X+m*Ne,r[3]=b*C+y*x+v*V+R*U,r[7]=b*I+y*P+v*$+R*Me,r[11]=b*N+y*H+v*Q+R*we,r[15]=b*T+y*G+v*X+R*Ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],b=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,y=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,C=t*b+n*y+s*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return e[0]=b*I,e[1]=(_*d*r-u*p*r-_*s*f+n*p*f+u*s*m-n*d*m)*I,e[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*m+n*l*m)*I,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*I,e[4]=y*I,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*I,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*I,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*I,e[8]=v*I,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*m-t*u*m)*I,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*m+t*a*m)*I,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*I,e[12]=R*I,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*p+t*u*p)*I,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*p-t*a*p)*I,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*I,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,b=l*c,y=l*h,v=l*u,R=n.x,C=n.y,I=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+m))*C,s[6]=(p+b)*C,s[7]=0,s[8]=(g+y)*I,s[9]=(p-b)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=gs.set(s[0],s[1],s[2]).length();const o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);const c=1/r,h=1/o,u=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ri){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(a===Ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ri){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,f=(n+s)*h;let g,_;if(a===Ri)g=(o+r)*u,_=-2*u;else if(a===Yo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new A,Qn=new _t,jf=new A(0,0,0),$f=new A(1,1,1),Oi=new A,ro=new A,On=new A,Qc=new _t,eh=new di;class oi{constructor(e=0,t=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Yu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jf=0;const th=new A,_s=new di,xi=new _t,oo=new A,dr=new A,Qf=new A,ep=new di,nh=new A(1,0,0),ih=new A(0,1,0),sh=new A(0,0,1),rh={type:"added"},tp={type:"removed"},vs={type:"childadded",child:null},Ea={type:"childremoved",child:null};class zt extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new A,t=new oi,n=new di,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new xt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(dr,oo,this.up):xi.lookAt(oo,dr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(xi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rh),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}zt.DEFAULT_UP=new A(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new A,yi=new A,Aa=new A,Mi=new A,xs=new A,ys=new A,oh=new A,Ca=new A,Ra=new A,Pa=new A,La=new Pt,Ia=new Pt,Da=new Pt;class ni{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),yi.subVectors(n,t),Aa.subVectors(e,t);const o=ei.dot(ei),a=ei.dot(yi),l=ei.dot(Aa),c=yi.dot(yi),h=yi.dot(Aa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return La.setScalar(0),Ia.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(e,t),Ia.fromBufferAttribute(e,n),Da.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Ia,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),yi.subVectors(e,t),ei.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ei.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;xs.subVectors(s,n),ys.subVectors(r,n),Ca.subVectors(e,n);const l=xs.dot(Ca),c=ys.dot(Ca);if(l<=0&&c<=0)return t.copy(n);Ra.subVectors(e,s);const h=xs.dot(Ra),u=ys.dot(Ra);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(xs,o);Pa.subVectors(e,r);const f=xs.dot(Pa),g=ys.dot(Pa);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ys,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return oh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(oh,a);const m=1/(p+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(xs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Na(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=gc(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Na(o,r,e+1/3),this.g=Na(o,r,e),this.b=Na(o,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Ct.fromWorkingColorSpace(vn.copy(this),e),Math.round(yt(vn.r*255,0,255))*65536+Math.round(yt(vn.g*255,0,255))*256+Math.round(yt(vn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(vn.copy(this),t);const n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Lt){Ct.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,s=vn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ao);const n=br(Bi.h,ao.h,t),s=br(Bi.s,ao.s,t),r=br(Bi.l,ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new ne;ne.NAMES=Ku;let np=0;class Yn extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Fs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new A,lo=new ve;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yl&&(e.usage=this.usage),e}}class Zu extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ju extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ip=0;const Vn=new _t,Ua=new zt,Ms=new A,Bn=new Di,fr=new Di,dn=new A;class Vt extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?ju:Zu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Bn.min,fr.min),Bn.expandByPoint(dn),dn.addVectors(Bn.max,fr.max),Bn.expandByPoint(dn)):(Bn.expandByPoint(fr.min),Bn.expandByPoint(fr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(e,c),dn.add(Ms)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new A,l[N]=new A;const c=new A,h=new A,u=new A,d=new ve,f=new ve,g=new ve,_=new A,p=new A;function m(N,T,x){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[N].add(_),a[T].add(_),a[x].add(_),l[N].add(p),l[T].add(p),l[x].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,T=b.length;N<T;++N){const x=b[N],P=x.start,H=x.count;for(let G=P,V=P+H;G<V;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const y=new A,v=new A,R=new A,C=new A;function I(N){R.fromBufferAttribute(s,N),C.copy(R);const T=a[N];y.copy(T),y.sub(R.multiplyScalar(R.dot(T))).normalize(),v.crossVectors(C,T);const P=v.dot(l[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,P)}for(let N=0,T=b.length;N<T;++N){const x=b[N],P=x.start,H=x.count;for(let G=P,V=P+H;G<V;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new fn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new _t,Zi=new qr,co=new fi,lh=new A,ho=new A,uo=new A,fo=new A,Fa=new A,po=new A,ch=new A,mo=new A;class ie extends zt{constructor(e=new Vt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Fa.fromBufferAttribute(u,e),o?po.addScaledVector(Fa,h):po.addScaledVector(Fa.sub(t),h))}t.add(po)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(co.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(co,lh)===null||Zi.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(ah.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(ah),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=b,R=y;v<R;v+=3){const C=a.getX(v),I=a.getX(v+1),N=a.getX(v+2);s=go(this,m,e,n,c,h,u,C,I,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=go(this,o,e,n,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=b,R=y;v<R;v+=3){const C=v,I=v+1,N=v+2;s=go(this,m,e,n,c,h,u,C,I,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=p,y=p+1,v=p+2;s=go(this,o,e,n,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function sp(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);const h=sp(i,e,t,n,ho,uo,fo,ch);if(h){const u=new A;ni.getBarycoord(ch,ho,uo,fo,u),s&&(h.uv=ni.getInterpolatedAttribute(s,a,l,c,u,new ve)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new A,materialIndex:0};ni.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}class ut extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function g(_,p,m,b,y,v,R,C,I,N,T){const x=v/I,P=R/N,H=v/2,G=R/2,V=C/2,$=I+1,Q=N+1;let X=0,U=0;const Me=new A;for(let we=0;we<Q;we++){const Ne=we*P-G;for(let Ge=0;Ge<$;Ge++){const We=Ge*x-H;Me[_]=We*b,Me[p]=Ne*y,Me[m]=V,c.push(Me.x,Me.y,Me.z),Me[_]=0,Me[p]=0,Me[m]=C>0?1:-1,h.push(Me.x,Me.y,Me.z),u.push(Ge/I),u.push(1-we/N),X+=1}}for(let we=0;we<N;we++)for(let Ne=0;Ne<I;Ne++){const Ge=d+Ne+$*we,We=d+Ne+$*(we+1),ce=d+(Ne+1)+$*(we+1),Se=d+(Ne+1)+$*we;l.push(Ge,We,Se),l.push(We,ce,Se),U+=6}a.addGroup(f,U,T),f+=U,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tn(i){const e={};for(let t=0;t<i.length;t++){const n=Zs(i[t]);for(const s in n)e[s]=n[s]}return e}function rp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $u(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const js={clone:Zs,merge:Tn};var op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ju extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new A,hh=new ve,uh=new ve;class En extends Ju{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,hh,uh),t.subVectors(uh,hh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ss=-90,ws=1;class lp extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(Ss,ws,e,t);s.layers=this.layers,this.add(s);const r=new En(Ss,ws,e,t);r.layers=this.layers,this.add(r);const o=new En(Ss,ws,e,t);o.layers=this.layers,this.add(o);const a=new En(Ss,ws,e,t);a.layers=this.layers,this.add(a);const l=new En(Ss,ws,e,t);l.layers=this.layers,this.add(l);const c=new En(Ss,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qu extends cn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ws,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cp extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Pi});r.uniforms.tEquirect.value=t;const o=new ie(s,r),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=Nn),new lp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class _c{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(e),this.density=t}clone(){return new _c(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vc extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wn=new A;class xc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const dh=new A,fh=new Pt,ph=new Pt,up=new A,mh=new _t,_o=new A,Oa=new fi,gh=new _t,Ba=new qr;class dp extends ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(s),e.ray.intersectsSphere(Oa)!==!1&&(gh.copy(s).invert(),Ba.copy(e.ray).applyMatrix4(gh),!(this.boundingBox!==null&&Ba.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ba)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;fh.fromBufferAttribute(s.attributes.skinIndex,e),ph.fromBufferAttribute(s.attributes.skinWeight,e),dh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=ph.getComponent(r);if(o!==0){const a=fh.getComponent(r);mh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(up.copy(dh).applyMatrix4(mh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class ed extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yc extends cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Jt,h=Jt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _h=new _t,fp=new _t;class Mc{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:fp;_h.multiplyMatrices(a,t[r]),_h.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Mc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new yc(t,e,e,Un,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ed),this.bones.push(o),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Kl extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new _t,vh=new _t,vo=[],xh=new Di,pp=new _t,pr=new ie,mr=new fi;class yr extends ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),xh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(xh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),mr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),vh.multiplyMatrices(n,bs),pr.matrixWorld=vh,pr.raycast(e,vo);for(let o=0,a=vo.length;o<a;o++){const l=vo[o];l.instanceId=r,l.object=this,t.push(l)}vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,dc,ii));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ka=new A,mp=new A,gp=new xt;class Hi{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ka.subVectors(n,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gp.getNormalMatrix(e),s=this.coplanarPoint(ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new fi,xo=new A;class Sc{constructor(e=new Hi,t=new Hi,n=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],b=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,p-f,v-m).normalize(),n[1].setComponents(l+r,d+c,p+f,v+m).normalize(),n[2].setComponents(l+o,d+h,p+g,v+b).normalize(),n[3].setComponents(l-o,d-h,p-g,v-b).normalize(),n[4].setComponents(l-a,d-u,p-_,v-y).normalize(),t===Ri)n[5].setComponents(l+a,d+u,p+_,v+y).normalize();else if(t===Yo)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wc extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ko=new A,Zo=new A,yh=new _t,gr=new qr,yo=new fi,za=new A,Mh=new A;class bc extends zt{constructor(e=new Vt,t=new wc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ko.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ko.distanceTo(Zo);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,e.ray.intersectsSphere(yo)===!1)return;yh.copy(s).invert(),gr.copy(e.ray).applyMatrix4(yh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const m=h.getX(_),b=h.getX(_+1),y=Mo(this,e,gr,l,m,b);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=Mo(this,e,gr,l,_,p);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const m=Mo(this,e,gr,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=Mo(this,e,gr,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mo(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Ko.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Ko,Zo,za,Mh)>n)return;za.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(za);if(!(l<e.near||l>e.far))return{distance:l,point:Mh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Sh=new A,wh=new A;class td extends bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sh.fromBufferAttribute(t,s),wh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sh.distanceTo(wh);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _p extends bc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class nd extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bh=new _t,Zl=new qr,So=new fi,wo=new A;class vp extends zt{constructor(e=new Vt,t=new nd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;bh.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(bh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=c.getX(g);wo.fromBufferAttribute(u,p),Th(wo,p,l,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)wo.fromBufferAttribute(u,g),Th(wo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Th(i,e,t,n,s,r,o){const a=Zl.distanceSqToPoint(i);if(a<t){const l=new A;Zl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class lt extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class sa extends cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class id extends cn{constructor(e,t,n,s,r,o,a,l,c,h=Os){if(h!==Os&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Os&&(n=os),n===void 0&&h===Ys&&(n=qs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new A,s=[],r=[],o=[],a=new A,l=new _t;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Tc extends pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xp extends Tc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ec(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const bo=new A,Ha=new Ec,Ga=new Ec,Va=new Ec;class rs extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),c=bo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ha.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),Ga.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),Va.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ga.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Va.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ha.calc(l),Ga.calc(l),Va.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Eh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function yp(i,e){const t=1-i;return t*t*e}function Mp(i,e){return 2*(1-i)*i*e}function Sp(i,e){return i*i*e}function Tr(i,e,t,n){return yp(i,e)+Mp(i,t)+Sp(i,n)}function wp(i,e){const t=1-i;return t*t*t*e}function bp(i,e){const t=1-i;return 3*t*t*i*e}function Tp(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function Er(i,e,t,n,s){return wp(i,e)+bp(i,t)+Tp(i,n)+Ep(i,s)}class sd extends pi{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ap extends pi{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y),Er(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rd extends pi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cp extends pi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class od extends pi{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ad extends pi{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ld extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Eh(a,l.x,c.x,h.x,u.x),Eh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ve().fromArray(s))}return this}}var jo=Object.freeze({__proto__:null,ArcCurve:xp,CatmullRomCurve3:rs,CubicBezierCurve:sd,CubicBezierCurve3:Ap,EllipseCurve:Tc,LineCurve:rd,LineCurve3:Cp,QuadraticBezierCurve:od,QuadraticBezierCurve3:ad,SplineCurve:ld});class Rp extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new jo[s.type]().fromJSON(s))}return this}}class Ah extends Rp{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rd(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new od(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new sd(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ld(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Tc(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ac extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new A,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ft extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function b(){const v=new A,R=new A;let C=0;const I=(t-e)/n;for(let N=0;N<=r;N++){const T=[],x=N/r,P=x*(t-e)+e;for(let H=0;H<=s;H++){const G=H/s,V=G*l+a,$=Math.sin(V),Q=Math.cos(V);R.x=P*$,R.y=-x*n+p,R.z=P*Q,u.push(R.x,R.y,R.z),v.set($,I,Q).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-x),T.push(g++)}_.push(T)}for(let N=0;N<s;N++)for(let T=0;T<r;T++){const x=_[T][N],P=_[T+1][N],H=_[T+1][N+1],G=_[T][N+1];(e>0||T!==0)&&(h.push(x,P,G),C+=3),(t>0||T!==r-1)&&(h.push(P,H,G),C+=3)}c.addGroup(m,C,0),m+=C}function y(v){const R=g,C=new ve,I=new A;let N=0;const T=v===!0?e:t,x=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*x,0),d.push(0,x,0),f.push(.5,.5),g++;const P=g;for(let H=0;H<=s;H++){const V=H/s*l+a,$=Math.cos(V),Q=Math.sin(V);I.x=T*Q,I.y=p*x,I.z=T*$,u.push(I.x,I.y,I.z),d.push(0,x,0),C.x=$*.5+.5,C.y=Q*.5*x+.5,f.push(C.x,C.y),g++}for(let H=0;H<s;H++){const G=R+H,V=P+H;v===!0?h.push(V,V+1,G):h.push(V+1,V,G),N+=3}c.addGroup(m,N,v===!0?1:2),m+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ra extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ra(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $s extends Ah{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ah().fromJSON(s))}return this}}const Pp={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=cd(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Up(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Dr(r,o,t,a,l,f,0),o}};function cd(i,e,t,n,s){let r,o;if(s===qp(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Ch(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Ch(r,i[r],i[r+1],o);return o&&oa(o,o.next)&&(Ur(o),o=o.next),o}function as(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ip(i,n,s,r):Lp(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dp(as(i),e,t),Dr(i,e,t,n,s,r,2)):o===2&&Np(i,e,t,n,s,r):Dr(as(i),e,t,n,s,r,1);break}}}function Lp(i){const e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ps(s,a,r,l,o,c,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ip(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=jl(f,g,e,t,n),b=jl(_,p,e,t,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=b;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ps(a,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ps(a,h,l,u,c,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ps(a,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ps(a,h,l,u,c,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dp(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!oa(s,r)&&hd(s,n,n.next,r)&&Nr(s,r)&&Nr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ur(n),Ur(n.next),n=i=r),n=n.next}while(n!==i);return as(n)}function Np(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=ud(o,a);o=as(o,o.next),l=as(l,l.next),Dr(o,e,t,n,s,r,0),Dr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Up(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=cd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Gp(c));for(s.sort(Fp),r=0;r<s.length;r++)t=Op(s[r],t);return t}function Fp(i,e){return i.x-e.x}function Op(i,e){const t=Bp(i,e);if(!t)return e;const n=ud(t,i);return as(n,n.next),as(t,t.next)}function Bp(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ps(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Nr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&kp(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function kp(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ps(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wp(i,e)&&(Nr(i,e)&&Nr(e,i)&&Xp(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||oa(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oa(i,e){return i.x===e.x&&i.y===e.y}function hd(i,e,t,n){const s=Eo(Kt(i,e,t)),r=Eo(Kt(i,e,n)),o=Eo(Kt(t,n,i)),a=Eo(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&To(i,t,e)||r===0&&To(i,n,e)||o===0&&To(t,i,n)||a===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Eo(i){return i>0?1:i<0?-1:0}function Wp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Nr(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function Xp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ud(i,e){const t=new $l(i.i,i.x,i.y),n=new $l(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ch(i,e,t,n){const s=new $l(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Rh(e),Ph(n,e);let o=e.length;t.forEach(Rh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ph(n,t[l]);const a=Pp.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Rh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ph(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Fr extends Vt{constructor(e=new $s([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Yp;let y,v=!1,R,C,I,N;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,R=m.computeFrenetFrames(h,!1),C=new A,I=new A,N=new A),d||(p=0,f=0,g=0,_=0);const T=a.extractPoints(c);let x=T.shape;const P=T.holes;if(!qi.isClockWise(x)){x=x.reverse();for(let te=0,_e=P.length;te<_e;te++){const L=P[te];qi.isClockWise(L)&&(P[te]=L.reverse())}}const G=qi.triangulateShape(x,P),V=x;for(let te=0,_e=P.length;te<_e;te++){const L=P[te];x=x.concat(L)}function $(te,_e,L){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(_e,L)}const Q=x.length,X=G.length;function U(te,_e,L){let Ve,ge,ke;const Z=te.x-_e.x,Te=te.y-_e.y,De=L.x-te.x,S=L.y-te.y,M=Z*Z+Te*Te,D=Z*S-Te*De;if(Math.abs(D)>Number.EPSILON){const B=Math.sqrt(M),O=Math.sqrt(De*De+S*S),w=_e.x-Te/B,K=_e.y+Z/B,J=L.x-S/O,xe=L.y+De/O,Ze=((J-w)*S-(xe-K)*De)/(Z*S-Te*De);Ve=w+Z*Ze-te.x,ge=K+Te*Ze-te.y;const de=Ve*Ve+ge*ge;if(de<=2)return new ve(Ve,ge);ke=Math.sqrt(de/2)}else{let B=!1;Z>Number.EPSILON?De>Number.EPSILON&&(B=!0):Z<-Number.EPSILON?De<-Number.EPSILON&&(B=!0):Math.sign(Te)===Math.sign(S)&&(B=!0),B?(Ve=-Te,ge=Z,ke=Math.sqrt(M)):(Ve=Z,ge=Te,ke=Math.sqrt(M/2))}return new ve(Ve/ke,ge/ke)}const Me=[];for(let te=0,_e=V.length,L=_e-1,Ve=te+1;te<_e;te++,L++,Ve++)L===_e&&(L=0),Ve===_e&&(Ve=0),Me[te]=U(V[te],V[L],V[Ve]);const we=[];let Ne,Ge=Me.concat();for(let te=0,_e=P.length;te<_e;te++){const L=P[te];Ne=[];for(let Ve=0,ge=L.length,ke=ge-1,Z=Ve+1;Ve<ge;Ve++,ke++,Z++)ke===ge&&(ke=0),Z===ge&&(Z=0),Ne[Ve]=U(L[Ve],L[ke],L[Z]);we.push(Ne),Ge=Ge.concat(Ne)}for(let te=0;te<p;te++){const _e=te/p,L=f*Math.cos(_e*Math.PI/2),Ve=g*Math.sin(_e*Math.PI/2)+_;for(let ge=0,ke=V.length;ge<ke;ge++){const Z=$(V[ge],Me[ge],Ve);ue(Z.x,Z.y,-L)}for(let ge=0,ke=P.length;ge<ke;ge++){const Z=P[ge];Ne=we[ge];for(let Te=0,De=Z.length;Te<De;Te++){const S=$(Z[Te],Ne[Te],Ve);ue(S.x,S.y,-L)}}}const We=g+_;for(let te=0;te<Q;te++){const _e=d?$(x[te],Ge[te],We):x[te];v?(I.copy(R.normals[0]).multiplyScalar(_e.x),C.copy(R.binormals[0]).multiplyScalar(_e.y),N.copy(y[0]).add(I).add(C),ue(N.x,N.y,N.z)):ue(_e.x,_e.y,0)}for(let te=1;te<=h;te++)for(let _e=0;_e<Q;_e++){const L=d?$(x[_e],Ge[_e],We):x[_e];v?(I.copy(R.normals[te]).multiplyScalar(L.x),C.copy(R.binormals[te]).multiplyScalar(L.y),N.copy(y[te]).add(I).add(C),ue(N.x,N.y,N.z)):ue(L.x,L.y,u/h*te)}for(let te=p-1;te>=0;te--){const _e=te/p,L=f*Math.cos(_e*Math.PI/2),Ve=g*Math.sin(_e*Math.PI/2)+_;for(let ge=0,ke=V.length;ge<ke;ge++){const Z=$(V[ge],Me[ge],Ve);ue(Z.x,Z.y,u+L)}for(let ge=0,ke=P.length;ge<ke;ge++){const Z=P[ge];Ne=we[ge];for(let Te=0,De=Z.length;Te<De;Te++){const S=$(Z[Te],Ne[Te],Ve);v?ue(S.x,S.y+y[h-1].y,y[h-1].x+L):ue(S.x,S.y,u+L)}}}ce(),Se();function ce(){const te=s.length/3;if(d){let _e=0,L=Q*_e;for(let Ve=0;Ve<X;Ve++){const ge=G[Ve];Re(ge[2]+L,ge[1]+L,ge[0]+L)}_e=h+p*2,L=Q*_e;for(let Ve=0;Ve<X;Ve++){const ge=G[Ve];Re(ge[0]+L,ge[1]+L,ge[2]+L)}}else{for(let _e=0;_e<X;_e++){const L=G[_e];Re(L[2],L[1],L[0])}for(let _e=0;_e<X;_e++){const L=G[_e];Re(L[0]+Q*h,L[1]+Q*h,L[2]+Q*h)}}n.addGroup(te,s.length/3-te,0)}function Se(){const te=s.length/3;let _e=0;ee(V,_e),_e+=V.length;for(let L=0,Ve=P.length;L<Ve;L++){const ge=P[L];ee(ge,_e),_e+=ge.length}n.addGroup(te,s.length/3-te,1)}function ee(te,_e){let L=te.length;for(;--L>=0;){const Ve=L;let ge=L-1;ge<0&&(ge=te.length-1);for(let ke=0,Z=h+p*2;ke<Z;ke++){const Te=Q*ke,De=Q*(ke+1),S=_e+Ve+Te,M=_e+ge+Te,D=_e+ge+De,B=_e+Ve+De;Ue(S,M,D,B)}}}function ue(te,_e,L){l.push(te),l.push(_e),l.push(L)}function Re(te,_e,L){le(te),le(_e),le(L);const Ve=s.length/3,ge=b.generateTopUV(n,s,Ve-3,Ve-2,Ve-1);Oe(ge[0]),Oe(ge[1]),Oe(ge[2])}function Ue(te,_e,L,Ve){le(te),le(_e),le(Ve),le(_e),le(L),le(Ve);const ge=s.length/3,ke=b.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);Oe(ke[0]),Oe(ke[1]),Oe(ke[3]),Oe(ke[1]),Oe(ke[2]),Oe(ke[3])}function le(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Oe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jo[s.type]().fromJSON(s)),new Fr(n,e.options)}}const Yp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(d,1-g),new ve(_,1-m)]:[new ve(a,1-l),new ve(h,1-u),new ve(f,1-g),new ve(p,1-m)]}};function Kp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class nn extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const b=m*d-o;for(let y=0;y<c;y++){const v=y*u-r;g.push(v,-b,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){const y=b+c*m,v=b+c*(m+1),R=b+1+c*(m+1),C=b+1+c*m;f.push(y,v,C),f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Or extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new A,g=new ve;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const b=m+p,y=b,v=b+n+1,R=b+n+2,C=b+1;a.push(y,v,C),a.push(v,R,C)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Cc extends Vt{constructor(e=new $s([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(o,2));function c(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;qi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const b=g[p];qi.isClockWise(b)===!0&&(g[p]=b.reverse())}const _=qi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const b=g[p];f=f.concat(b)}for(let p=0,m=f.length;p<m;p++){const b=f[p];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,m=_.length;p<m;p++){const b=_[p],y=b[0]+u,v=b[1]+u,R=b[2]+u;n.push(y,v,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Zp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Cc(n,e.curveSegments)}}function Zp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Hn extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const b=[],y=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const C=R/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(C+v,1-y),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){const y=h[m][b+1],v=h[m][b],R=h[m+1][b],C=h[m+1][b+1];(m!==0||o>0)&&f.push(y,v,C),(m!==n-1||l<Math.PI)&&f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ks extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(_,p,b),o.push(p,m,b)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wi extends Vt{constructor(e=new ad(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new ve;let h=new A;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function _(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),b(),m()}function p(y){h=e.getPointAt(y/t,h);const v=o.normals[y],R=o.binormals[y];for(let C=0;C<=s;C++){const I=C/s*Math.PI*2,N=Math.sin(I),T=-Math.cos(I);l.x=T*v.x+N*R.x,l.y=T*v.y+N*R.y,l.z=T*v.z+N*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){const R=(s+1)*(y-1)+(v-1),C=(s+1)*y+(v-1),I=(s+1)*y+v,N=(s+1)*(y-1)+v;g.push(R,C,N),g.push(C,I,N)}}function b(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wi(new jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class jp extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ie extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yn extends Ie{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $p extends Yn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ne(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Jp extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qp extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class em extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ao(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function dd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Yr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class im extends Yr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,a=2*t-n;break;case Xc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,l=2*n-t;break;case Xc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,b=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+b*o[c+R]+y*o[l+R]+v*o[u+R];return r}}class sm extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class rm extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class mi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new im(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return _a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tm(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Lr;class ir extends mi{constructor(e,t,n){super(e,t,n)}}ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Pr;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;class fd extends mi{}fd.prototype.ValueTypeName="color";class Js extends mi{}Js.prototype.ValueTypeName="number";class om extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)di.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Qs extends mi{InterpolantFactoryMethodLinear(e){return new om(this.times,this.values,this.getValueSize(),e)}}Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class sr extends mi{constructor(e,t,n){super(e,t,n)}}sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Pr;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;class er extends mi{}er.prototype.ValueTypeName="vector";class am{constructor(e="",t=-1,n=[],s=hf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cm(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=nm(l);l=Lh(l,1,h),c=Lh(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Js(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const p=[],m=[];dd(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let b=0;b!==d[g].morphTargets.length;++b){const y=d[g];p.push(y.time),m.push(y.morphTarget===_?1:0)}s.push(new Js(".morphTargetInfluence["+_+"]",p,m))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(er,f+".position",d,"pos",s),n(Qs,f+".quaternion",d,"rot",s),n(er,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function lm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Js;case"vector":case"vector2":case"vector3":case"vector4":return er;case"color":return fd;case"quaternion":return Qs;case"bool":case"boolean":return ir;case"string":return sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=lm(i.type);if(i.times===void 0){const t=[],n=[];dd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class pd{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const hm=new pd;class rr{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}rr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Si={};class um extends Error{constructor(e,t){super(e),this.response=t}}class md extends rr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Xi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Si[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{_+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let C=0,I=h.length;C<I;C++){const N=h[C];N.onProgress&&N.onProgress(R)}m.enqueue(v),b()}},y=>{m.error(y)})}}});return new Response(p)}else throw new um(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Xi.add(e,c);const h=Si[e];delete Si[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Si[e];if(h===void 0)throw this.manager.itemError(e),c;delete Si[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class dm extends rr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Xi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ir("img");function l(){h(),Xi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class aa extends rr{constructor(e){super(e)}load(e,t,n,s){const r=new cn,o=new dm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class la extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fm extends la{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wa=new _t,Ih=new A,Dh=new A;class Rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),Wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class pm extends Rc{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class gd extends la{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Nh=new _t,_r=new A,Xa=new A;class mm extends Rc{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),n.position.copy(_r),Xa.copy(n.position),Xa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xa),n.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),Nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh)}}class Kr extends la{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zr extends Ju{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gm extends Rc{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new gm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ar{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _m extends rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Xi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Xi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Xi.add(e,l),r.manager.itemStart(e)}}class vm extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Uh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Uh(){return performance.now()}const Pc="\\[\\]\\.:\\/",ym=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",Mm="[^"+Pc.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Lc),wm=/(WCOD+)?/.source.replace("WCOD",Mm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Em=new RegExp("^"+Sm+wm+bm+Tm+"$"),Am=["material","materials","bones","map"];class Cm{constructor(e,t,n){const s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ut{constructor(e,t,n){this.path=t,this.parsedPath=n||Ut.parseTrackName(t),this.node=Ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ut.Composite(e,t,n):new Ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){const t=Em.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ut.Composite=Cm;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fh{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rm extends ls{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Oh(i,e,t,n){const s=Pm(n);switch(t){case Fu:return i*e;case Bu:return i*e;case ku:return i*e*2;case dc:return i*e/s.components*s.byteLength;case fc:return i*e/s.components*s.byteLength;case zu:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case Ou:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case wl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case bl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hu:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(i){switch(i){case ri:case Du:return{byteLength:1,components:1};case Rr:case Nu:case ui:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case os:case cc:case ii:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _d(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lm(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Im=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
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
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t0=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,b0=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,L0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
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
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,$g=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,e_=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
}`,i_=`#define TOON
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
}`,s_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,l_=`uniform vec3 color;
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
}`,c_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Im,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:km,batching_pars_vertex:zm,batching_vertex:Hm,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:jm,color_fragment:$m,color_pars_fragment:Jm,color_pars_vertex:Qm,color_vertex:e0,common:t0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:d0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:b0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:_0,fog_pars_fragment:v0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:y0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:w0,lights_toon_fragment:T0,lights_toon_pars_fragment:E0,lights_phong_fragment:A0,lights_phong_pars_fragment:C0,lights_physical_fragment:R0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:I0,lights_fragment_end:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:k0,map_particle_fragment:z0,map_particle_pars_fragment:H0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:V0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:K0,normal_fragment_begin:Z0,normal_fragment_maps:j0,normal_pars_fragment:$0,normal_pars_vertex:J0,normal_vertex:Q0,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:og,premultiplied_alpha_fragment:ag,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:_g,skinning_pars_vertex:vg,skinning_vertex:xg,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:wg,tonemapping_pars_fragment:bg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Cg,uv_vertex:Rg,worldpos_vertex:Pg,background_vert:Lg,background_frag:Ig,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:kg,distanceRGBA_frag:zg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Kg,meshmatcap_vert:Zg,meshmatcap_frag:jg,meshnormal_vert:$g,meshnormal_frag:Jg,meshphong_vert:Qg,meshphong_frag:e_,meshphysical_vert:t_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:o_,shadow_vert:a_,shadow_frag:l_,sprite_vert:c_,sprite_frag:h_},je={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},ci={basic:{uniforms:Tn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Tn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ne(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Tn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Tn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Tn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new ne(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Tn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Tn([je.points,je.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Tn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Tn([je.common,je.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Tn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Tn([je.sprite,je.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Tn([je.common,je.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Tn([je.lights,je.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ci.physical={uniforms:Tn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};const Co={r:0,b:0,g:0},$i=new oi,u_=new _t;function d_(i,e,t,n,s,r,o){const a=new ne(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const R=g(y);R===null?m(a,l):R&&R.isColor&&(m(R,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===na)?(h===void 0&&(h=new ie(new ut(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Zs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(v.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler($i)),h.material.toneMapped=Ct.getTransfer(R.colorSpace)!==Dt,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ie(new nn(2,2),new ln({name:"BackgroundMaterial",uniforms:Zs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(R.colorSpace)!==Dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Co,$u(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p,dispose:b}}function f_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(x,P,H,G,V){let $=!1;const Q=u(G,H,P);r!==Q&&(r=Q,c(r.object)),$=f(x,G,H,V),$&&g(x,G,H,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(x,P,H,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,P,H){const G=H.wireframe===!0;let V=n[x.id];V===void 0&&(V={},n[x.id]=V);let $=V[P.id];$===void 0&&($={},V[P.id]=$);let Q=$[G];return Q===void 0&&(Q=d(l()),$[G]=Q),Q}function d(x){const P=[],H=[],G=[];for(let V=0;V<t;V++)P[V]=0,H[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:G,object:x,attributes:{},index:null}}function f(x,P,H,G){const V=r.attributes,$=P.attributes;let Q=0;const X=H.getAttributes();for(const U in X)if(X[U].location>=0){const we=V[U];let Ne=$[U];if(Ne===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(Ne=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(Ne=x.instanceColor)),we===void 0||we.attribute!==Ne||Ne&&we.data!==Ne.data)return!0;Q++}return r.attributesNum!==Q||r.index!==G}function g(x,P,H,G){const V={},$=P.attributes;let Q=0;const X=H.getAttributes();for(const U in X)if(X[U].location>=0){let we=$[U];we===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(we=x.instanceColor));const Ne={};Ne.attribute=we,we&&we.data&&(Ne.data=we.data),V[U]=Ne,Q++}r.attributes=V,r.attributesNum=Q,r.index=G}function _(){const x=r.newAttributes;for(let P=0,H=x.length;P<H;P++)x[P]=0}function p(x){m(x,0)}function m(x,P){const H=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;H[x]=1,G[x]===0&&(i.enableVertexAttribArray(x),G[x]=1),V[x]!==P&&(i.vertexAttribDivisor(x,P),V[x]=P)}function b(){const x=r.newAttributes,P=r.enabledAttributes;for(let H=0,G=P.length;H<G;H++)P[H]!==x[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function y(x,P,H,G,V,$,Q){Q===!0?i.vertexAttribIPointer(x,P,H,V,$):i.vertexAttribPointer(x,P,H,G,V,$)}function v(x,P,H,G){_();const V=G.attributes,$=H.getAttributes(),Q=P.defaultAttributeValues;for(const X in $){const U=$[X];if(U.location>=0){let Me=V[X];if(Me===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(Me=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(Me=x.instanceColor)),Me!==void 0){const we=Me.normalized,Ne=Me.itemSize,Ge=e.get(Me);if(Ge===void 0)continue;const We=Ge.buffer,ce=Ge.type,Se=Ge.bytesPerElement,ee=ce===i.INT||ce===i.UNSIGNED_INT||Me.gpuType===cc;if(Me.isInterleavedBufferAttribute){const ue=Me.data,Re=ue.stride,Ue=Me.offset;if(ue.isInstancedInterleavedBuffer){for(let le=0;le<U.locationSize;le++)m(U.location+le,ue.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let le=0;le<U.locationSize;le++)p(U.location+le);i.bindBuffer(i.ARRAY_BUFFER,We);for(let le=0;le<U.locationSize;le++)y(U.location+le,Ne/U.locationSize,ce,we,Re*Se,(Ue+Ne/U.locationSize*le)*Se,ee)}else{if(Me.isInstancedBufferAttribute){for(let ue=0;ue<U.locationSize;ue++)m(U.location+ue,Me.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ue=0;ue<U.locationSize;ue++)p(U.location+ue);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ue=0;ue<U.locationSize;ue++)y(U.location+ue,Ne/U.locationSize,ce,we,Ne*Se,Ne/U.locationSize*ue*Se,ee)}}else if(Q!==void 0){const we=Q[X];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(U.location,we);break;case 3:i.vertexAttrib3fv(U.location,we);break;case 4:i.vertexAttrib4fv(U.location,we);break;default:i.vertexAttrib1fv(U.location,we)}}}}b()}function R(){N();for(const x in n){const P=n[x];for(const H in P){const G=P[H];for(const V in G)h(G[V].object),delete G[V];delete P[H]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const H in P){const G=P[H];for(const V in G)h(G[V].object),delete G[V];delete P[H]}delete n[x.id]}function I(x){for(const P in n){const H=n[P];if(H[x.id]===void 0)continue;const G=H[x.id];for(const V in G)h(G[V].object),delete G[V];delete H[x.id]}}function N(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function p_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const N=I===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ri&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ii&&!N)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function g_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Hi,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const b=r?0:n,y=b*4;let v=m.clippingState||null;l.value=v,v=h(g,d,y,f);for(let R=0;R!==y;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function __(i){let e=new WeakMap;function t(o,a){return a===vl?o.mapping=Ws:a===xl&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vl||a===xl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new cp(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ls=4,Bh=[.125,.215,.35,.446,.526,.582],ns=20,qa=new Zr,kh=new ne;let Ya=null,Ka=0,Za=0,ja=!1;const es=(1+Math.sqrt(5))/2,Ts=1/es,zh=[new A(-es,Ts,0),new A(es,Ts,0),new A(-Ts,0,es),new A(Ts,0,es),new A(0,es,-Ts),new A(0,es,Ts),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Ql{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,Ka,Za),this._renderer.xr.enabled=ja,e.scissorTest=!1,Ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ui,format:Un,colorSpace:An,depthBuffer:!1},s=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v_(r)),this._blurMaterial=x_(r,e,t)}return s}_compileMaterial(e){const t=new ie(this._lodPlanes[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,s){const a=new En(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kh),h.toneMapping=Li,h.autoClear=!1;const f=new Xn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new ie(new ut,f);let _=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(kh),_=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const y=this._cubeSize;Ro(s,b*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Ro(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,qa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zh[(s-r-1)%zh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ns;p>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ns}`);const m=[];let b=0;for(let I=0;I<ns;++I){const N=I/_,T=Math.exp(-N*N/2);m.push(T),I===0?b+=T:I<p&&(b+=2*T)}for(let I=0;I<m.length;I++)m[I]=m[I]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const v=this._sizeLods[s],R=3*v*(s>y-Ls?s-y+Ls:0),C=4*(this._cubeSize-v);Ro(t,R,C,3*v,2*v),l.setRenderTarget(t),l.render(u,qa)}}function v_(i){const e=[],t=[],n=[];let s=i;const r=i-Ls+1+Bh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ls?l=Bh[o-i+Ls-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,b=new Float32Array(_*g*f),y=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let C=0;C<f;C++){const I=C%3*2/3-1,N=C>2?0:-1,T=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];b.set(T,_*g*C),y.set(d,p*g*C);const x=[C,C,C,C,C,C];v.set(x,m*g*C)}const R=new Vt;R.setAttribute("position",new fn(b,_)),R.setAttribute("uv",new fn(y,p)),R.setAttribute("faceIndex",new fn(v,m)),e.push(R),s>Ls&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(i,e,t){const n=new zn(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function x_(i,e,t){const n=new Float32Array(ns),s=new A(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Gh(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Vh(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function y_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===vl||l===xl,h=l===Ws||l===Xs;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ql(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ql(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function M_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,e,t,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let y=0,v=b.length;y<v;y+=3){const R=b[y+0],C=b[y+1],I=b[y+2];d.push(R,C,C,I,I,R)}}else if(g!==void 0){const b=g.array;_=g.version;for(let y=0,v=b.length/3-1;y<v;y+=3){const R=y+0,C=y+1,I=y+2;d.push(R,C,C,I,I,R)}}else return;const p=new(Wu(d)?ju:Zu)(d,1);p.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function w_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=f[b]*_[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,e,t){const n=new WeakMap,s=new Pt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let x=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let R=a.attributes.position.count*v,C=1;R>e.maxTextureSize&&(C=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const I=new Float32Array(R*C*4*u),N=new qu(I,R,C,u);N.type=ii,N.needsUpdate=!0;const T=v*4;for(let P=0;P<u;P++){const H=m[P],G=b[P],V=y[P],$=R*C*4*P;for(let Q=0;Q<H.count;Q++){const X=Q*T;g===!0&&(s.fromBufferAttribute(H,Q),I[$+X+0]=s.x,I[$+X+1]=s.y,I[$+X+2]=s.z,I[$+X+3]=0),_===!0&&(s.fromBufferAttribute(G,Q),I[$+X+4]=s.x,I[$+X+5]=s.y,I[$+X+6]=s.z,I[$+X+7]=0),p===!0&&(s.fromBufferAttribute(V,Q),I[$+X+8]=s.x,I[$+X+9]=s.y,I[$+X+10]=s.z,I[$+X+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new ve(R,C)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function E_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const vd=new cn,Wh=new id(1,1),xd=new qu,yd=new Kf,Md=new Qu,Xh=[],qh=[],Yh=new Float32Array(16),Kh=new Float32Array(9),Zh=new Float32Array(4);function or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function L_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),un(t,n)}}function I_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),un(t,n)}}function D_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),un(t,n)}}function N_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function B_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function G_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wh.compareFunction=Vu,r=Wh):r=vd,t.setTexture2D(e||r,s)}function V_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yd,s)}function W_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Md,s)}function X_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function q_(i){switch(i){case 5126:return A_;case 35664:return C_;case 35665:return R_;case 35666:return P_;case 35674:return L_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return k_;case 36295:return z_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function Y_(i,e){i.uniform1fv(this.addr,e)}function K_(i,e){const t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function Z_(i,e){const t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){const t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function $_(i,e){const t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){const t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q_(i,e){const t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ev(i,e){i.uniform1iv(this.addr,e)}function tv(i,e){i.uniform2iv(this.addr,e)}function nv(i,e){i.uniform3iv(this.addr,e)}function iv(i,e){i.uniform4iv(this.addr,e)}function sv(i,e){i.uniform1uiv(this.addr,e)}function rv(i,e){i.uniform2uiv(this.addr,e)}function ov(i,e){i.uniform3uiv(this.addr,e)}function av(i,e){i.uniform4uiv(this.addr,e)}function lv(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vd,r[o])}function cv(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yd,r[o])}function hv(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Md,r[o])}function uv(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xd,r[o])}function dv(i){switch(i){case 5126:return Y_;case 35664:return K_;case 35665:return Z_;case 35666:return j_;case 35674:return $_;case 35675:return J_;case 35676:return Q_;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}class fv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}}class pv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}}class mv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function jh(i,e){i.seq.push(e),i.map[e.id]=e}function gv(i,e,t){const n=i.name,s=n.length;for($a.lastIndex=0;;){const r=$a.exec(n),o=$a.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jh(t,c===void 0?new fv(a,i,e):new pv(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new mv(a),jh(t,u)),t=u}}}class Vo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);gv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function $h(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _v=37297;let vv=0;function xv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Jh=new xt;function yv(i){Ct._getMatrix(Jh,Ct.workingColorSpace,i);const e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case qo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xv(i.getShaderSource(e),o)}else return s}function Mv(i,e){const t=yv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sv(i,e){let t;switch(e){case Eu:t="Linear";break;case Au:t="Reinhard";break;case Cu:t="Cineon";break;case lc:t="ACESFilmic";break;case Ru:t="AgX";break;case Pu:t="Neutral";break;case lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Po=new A;function wv(){Ct.getLuminanceCoefficients(Po);const i=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Tv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ev(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mr(i){return i!==""}function eu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(Av,Rv)}const Cv=new Map;function Rv(i,e){let t=Mt[e];if(t===void 0){const n=Cv.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ec(t)}const Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(i){return i.replace(Pv,Lv)}function Lv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Iv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function Uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case of:e="ENVMAP_BLENDING_MIX";break;case af:e="ENVMAP_BLENDING_ADD";break}return e}function Fv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ov(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Iv(t),c=Dv(t),h=Nv(t),u=Uv(t),d=Fv(t),f=bv(t),g=Tv(r),_=s.createProgram();let p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(p=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Li?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),o=ec(o),o=eu(o,t),o=tu(o,t),a=ec(a),a=eu(a,t),a=tu(a,t),o=nu(o),a=nu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=b+p+o,v=b+m+a,R=$h(s,s.VERTEX_SHADER,y),C=$h(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(P){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(C).trim();let $=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,C);else{const X=Qh(s,R,"vertex"),U=Qh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+X+`
`+U)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||V==="")&&(Q=!1);Q&&(P.diagnostics={runnable:$,programLog:H,vertexShader:{log:G,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(R),s.deleteShader(C),N=new Vo(s,_),T=Ev(s,_)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,_v)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let Bv=0;class kv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new zv(e),t.set(e,n)),n}}class zv{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}}function Hv(i,e,t,n,s,r,o){const a=new Yu,l=new kv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,x,P,H,G){const V=H.fog,$=G.geometry,Q=T.isMeshStandardMaterial?H.environment:null,X=(T.isMeshStandardMaterial?t:e).get(T.envMap||Q),U=X&&X.mapping===na?X.image.height:null,Me=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const we=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ne=we!==void 0?we.length:0;let Ge=0;$.morphAttributes.position!==void 0&&(Ge=1),$.morphAttributes.normal!==void 0&&(Ge=2),$.morphAttributes.color!==void 0&&(Ge=3);let We,ce,Se,ee;if(Me){const he=ci[Me];We=he.vertexShader,ce=he.fragmentShader}else We=T.vertexShader,ce=T.fragmentShader,l.update(T),Se=l.getVertexShaderID(T),ee=l.getFragmentShaderID(T);const ue=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ue=G.isInstancedMesh===!0,le=G.isBatchedMesh===!0,Oe=!!T.map,te=!!T.matcap,_e=!!X,L=!!T.aoMap,Ve=!!T.lightMap,ge=!!T.bumpMap,ke=!!T.normalMap,Z=!!T.displacementMap,Te=!!T.emissiveMap,De=!!T.metalnessMap,S=!!T.roughnessMap,M=T.anisotropy>0,D=T.clearcoat>0,B=T.dispersion>0,O=T.iridescence>0,w=T.sheen>0,K=T.transmission>0,J=M&&!!T.anisotropyMap,xe=D&&!!T.clearcoatMap,Ze=D&&!!T.clearcoatNormalMap,de=D&&!!T.clearcoatRoughnessMap,He=O&&!!T.iridescenceMap,$e=O&&!!T.iridescenceThicknessMap,ot=w&&!!T.sheenColorMap,qe=w&&!!T.sheenRoughnessMap,Le=!!T.specularMap,fe=!!T.specularColorMap,Ce=!!T.specularIntensityMap,F=K&&!!T.transmissionMap,se=K&&!!T.thicknessMap,k=!!T.gradientMap,Y=!!T.alphaMap,me=T.alphaTest>0,ye=!!T.alphaHash,Ye=!!T.extensions;let z=Li;T.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(z=i.toneMapping);const re={shaderID:Me,shaderType:T.type,shaderName:T.name,vertexShader:We,fragmentShader:ce,defines:T.defines,customVertexShaderID:Se,customFragmentShaderID:ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:le,batchingColor:le&&G._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&G.instanceColor!==null,instancingMorph:Ue&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:An,alphaToCoverage:!!T.alphaToCoverage,map:Oe,matcap:te,envMap:_e,envMapMode:_e&&X.mapping,envMapCubeUVHeight:U,aoMap:L,lightMap:Ve,bumpMap:ge,normalMap:ke,displacementMap:d&&Z,emissiveMap:Te,normalMapObjectSpace:ke&&T.normalMapType===pf,normalMapTangentSpace:ke&&T.normalMapType===ia,metalnessMap:De,roughnessMap:S,anisotropy:M,anisotropyMap:J,clearcoat:D,clearcoatMap:xe,clearcoatNormalMap:Ze,clearcoatRoughnessMap:de,dispersion:B,iridescence:O,iridescenceMap:He,iridescenceThicknessMap:$e,sheen:w,sheenColorMap:ot,sheenRoughnessMap:qe,specularMap:Le,specularColorMap:fe,specularIntensityMap:Ce,transmission:K,transmissionMap:F,thicknessMap:se,gradientMap:k,opaque:T.transparent===!1&&T.blending===Fs&&T.alphaToCoverage===!1,alphaMap:Y,alphaTest:me,alphaHash:ye,combine:T.combine,mapUv:Oe&&_(T.map.channel),aoMapUv:L&&_(T.aoMap.channel),lightMapUv:Ve&&_(T.lightMap.channel),bumpMapUv:ge&&_(T.bumpMap.channel),normalMapUv:ke&&_(T.normalMap.channel),displacementMapUv:Z&&_(T.displacementMap.channel),emissiveMapUv:Te&&_(T.emissiveMap.channel),metalnessMapUv:De&&_(T.metalnessMap.channel),roughnessMapUv:S&&_(T.roughnessMap.channel),anisotropyMapUv:J&&_(T.anisotropyMap.channel),clearcoatMapUv:xe&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:qe&&_(T.sheenRoughnessMap.channel),specularMapUv:Le&&_(T.specularMap.channel),specularColorMapUv:fe&&_(T.specularColorMap.channel),specularIntensityMapUv:Ce&&_(T.specularIntensityMap.channel),transmissionMapUv:F&&_(T.transmissionMap.channel),thicknessMapUv:se&&_(T.thicknessMap.channel),alphaMapUv:Y&&_(T.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ke||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(Oe||Y),fog:!!V,useFog:T.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:G.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ge,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:Oe&&T.map.isVideoTexture===!0&&Ct.getTransfer(T.map.colorSpace)===Dt,decodeVideoTextureEmissive:Te&&T.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(T.emissiveMap.colorSpace)===Dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===an,flipSided:T.side===gn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ye&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&T.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function m(T){const x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)x.push(P),x.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(b(x,T),y(x,T),x.push(i.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function b(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function y(T,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const x=g[T.type];let P;if(x){const H=ci[x];P=js.clone(H.uniforms)}else P=T.uniforms;return P}function R(T,x){let P;for(let H=0,G=h.length;H<G;H++){const V=h[H];if(V.cacheKey===x){P=V,++P.usedTimes;break}}return P===void 0&&(P=new Ov(i,x,T,r),h.push(P)),P}function C(T){if(--T.usedTimes===0){const x=h.indexOf(T);h[x]=h[h.length-1],h.pop(),T.destroy()}}function I(T){l.remove(T)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:N}}function Gv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ru(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Vv),n.length>1&&n.sort(d||su),s.length>1&&s.sort(d||su)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Wv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new ru,i.set(n,[o])):s>=r.length?(o=new ru,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ne};break;case"SpotLight":t={position:new A,direction:new A,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":t={color:new ne,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function qv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Yv=0;function Kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zv(i){const e=new Xv,t=qv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new _t,o=new _t;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,y=0,v=0,R=0,C=0,I=0;c.sort(Kv);for(let T=0,x=c.length;T<x;T++){const P=c[T],H=P.color,G=P.intensity,V=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*G,u+=H.g*G,d+=H.b*G;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(P.sh.coefficients[Q],G);I++}else if(P.isDirectionalLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,U=t.get(P);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=Q,f++}else if(P.isSpotLight){const Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(H).multiplyScalar(G),Q.distance=V,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[_]=Q;const X=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,X.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=X.matrix,P.castShadow){const U=t.get(P);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=$,v++}_++}else if(P.isRectAreaLight){const Q=e.get(P);Q.color.copy(H).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=Q,p++}else if(P.isPointLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){const X=P.shadow,U=t.get(P);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,U.shadowCameraNear=X.camera.near,U.shadowCameraFar=X.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=Q,g++}else if(P.isHemisphereLight){const Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(G),Q.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[m]=Q,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==p||N.hemiLength!==m||N.numDirectionalShadows!==b||N.numPointShadows!==y||N.numSpotShadows!==v||N.numSpotMaps!==R||N.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=p,N.hemiLength=m,N.numDirectionalShadows=b,N.numPointShadows=y,N.numSpotShadows=v,N.numSpotMaps=R,N.numLightProbes=I,n.version=Yv++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){const y=c[m];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function ou(i){const e=new Zv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ou(i),e.set(s,[a])):r>=o.length?(a=new ou(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const $v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`;function Qv(i,e,t){let n=new Sc;const s=new ve,r=new ve,o=new Pt,a=new Qp({depthPacking:ff}),l=new em,c={},h=t.maxTextureSize,u={[si]:gn,[gn]:si,[an]:an},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:$v,fragmentShader:Jv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let m=this.type;this.render=function(C,I,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const T=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Pi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const G=m!==wi&&this.type===wi,V=m===wi&&this.type!==wi;for(let $=0,Q=C.length;$<Q;$++){const X=C[$],U=X.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const Me=U.getFrameExtents();if(s.multiply(Me),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Me.x),s.x=r.x*Me.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Me.y),s.y=r.y*Me.y,U.mapSize.y=r.y)),U.map===null||G===!0||V===!0){const Ne=this.type!==wi?{minFilter:Jt,magFilter:Jt}:{};U.map!==null&&U.map.dispose(),U.map=new zn(s.x,s.y,Ne),U.map.texture.name=X.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const we=U.getViewportCount();for(let Ne=0;Ne<we;Ne++){const Ge=U.getViewport(Ne);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),H.viewport(o),U.updateMatrices(X,Ne),n=U.getFrustum(),v(I,N,U.camera,X,this.type)}U.isPointLightShadow!==!0&&this.type===wi&&b(U,N),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(T,x,P)};function b(C,I){const N=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new zn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,N,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,N,f,_,null)}function y(C,I,N,T){let x=null;const P=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)x=P;else if(x=N.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const H=x.uuid,G=I.uuid;let V=c[H];V===void 0&&(V={},c[H]=V);let $=V[G];$===void 0&&($=x.clone(),V[G]=$,I.addEventListener("dispose",R)),x=$}if(x.visible=I.visible,x.wireframe=I.wireframe,T===wi?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const H=i.properties.get(x);H.light=N}return x}function v(C,I,N,T,x){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===wi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);const G=e.update(C),V=C.material;if(Array.isArray(V)){const $=G.groups;for(let Q=0,X=$.length;Q<X;Q++){const U=$[Q],Me=V[U.materialIndex];if(Me&&Me.visible){const we=y(C,Me,T,x);C.onBeforeShadow(i,C,I,N,G,we,U),i.renderBufferDirect(N,null,G,we,C,U),C.onAfterShadow(i,C,I,N,G,we,U)}}}else if(V.visible){const $=y(C,V,T,x);C.onBeforeShadow(i,C,I,N,G,$,null),i.renderBufferDirect(N,null,G,$,C,null),C.onAfterShadow(i,C,I,N,G,$,null)}}const H=C.children;for(let G=0,V=H.length;G<V;G++)v(H[G],I,N,T,x)}function R(C){C.target.removeEventListener("dispose",R);for(const N in c){const T=c[N],x=C.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}}const ex={[ul]:dl,[fl]:gl,[pl]:_l,[Vs]:ml,[dl]:ul,[gl]:fl,[_l]:pl,[ml]:Vs};function tx(i,e){function t(){let F=!1;const se=new Pt;let k=null;const Y=new Pt(0,0,0,0);return{setMask:function(me){k!==me&&!F&&(i.colorMask(me,me,me,me),k=me)},setLocked:function(me){F=me},setClear:function(me,ye,Ye,z,re){re===!0&&(me*=z,ye*=z,Ye*=z),se.set(me,ye,Ye,z),Y.equals(se)===!1&&(i.clearColor(me,ye,Ye,z),Y.copy(se))},reset:function(){F=!1,k=null,Y.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,k=null,Y=null,me=null;return{setReversed:function(ye){if(se!==ye){const Ye=e.get("EXT_clip_control");se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const z=me;me=null,this.setClear(z)}se=ye},getReversed:function(){return se},setTest:function(ye){ye?ue(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ye){k!==ye&&!F&&(i.depthMask(ye),k=ye)},setFunc:function(ye){if(se&&(ye=ex[ye]),Y!==ye){switch(ye){case ul:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=ye}},setLocked:function(ye){F=ye},setClear:function(ye){me!==ye&&(se&&(ye=1-ye),i.clearDepth(ye),me=ye)},reset:function(){F=!1,k=null,Y=null,me=null,se=!1}}}function s(){let F=!1,se=null,k=null,Y=null,me=null,ye=null,Ye=null,z=null,re=null;return{setTest:function(he){F||(he?ue(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(he){se!==he&&!F&&(i.stencilMask(he),se=he)},setFunc:function(he,Pe,Ee){(k!==he||Y!==Pe||me!==Ee)&&(i.stencilFunc(he,Pe,Ee),k=he,Y=Pe,me=Ee)},setOp:function(he,Pe,Ee){(ye!==he||Ye!==Pe||z!==Ee)&&(i.stencilOp(he,Pe,Ee),ye=he,Ye=Pe,z=Ee)},setLocked:function(he){F=he},setClear:function(he){re!==he&&(i.clearStencil(he),re=he)},reset:function(){F=!1,se=null,k=null,Y=null,me=null,ye=null,Ye=null,z=null,re=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,b=null,y=null,v=null,R=null,C=null,I=new ne(0,0,0),N=0,T=!1,x=null,P=null,H=null,G=null,V=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,X=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),Q=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),Q=X>=2);let Me=null,we={};const Ne=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),We=new Pt().fromArray(Ne),ce=new Pt().fromArray(Ge);function Se(F,se,k,Y){const me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(F,ye),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<k;Ye++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(se+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ye}const ee={};ee[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(Vs),ge(!1),ke(kc),ue(i.CULL_FACE),L(Pi);function ue(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Re(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ue(F,se){return u[F]!==se?(i.bindFramebuffer(F,se),u[F]=se,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function le(F,se){let k=f,Y=!1;if(F){k=d.get(se),k===void 0&&(k=[],d.set(se,k));const me=F.textures;if(k.length!==me.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ye=me.length;ye<Ye;ye++)k[ye]=i.COLOR_ATTACHMENT0+ye;k.length=me.length,Y=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Y=!0);Y&&i.drawBuffers(k)}function Oe(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const te={[ts]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Vd]:i.FUNC_REVERSE_SUBTRACT};te[Wd]=i.MIN,te[Xd]=i.MAX;const _e={[qd]:i.ZERO,[Yd]:i.ONE,[Kd]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,se,k,Y,me,ye,Ye,z,re,he){if(F===Pi){_===!0&&(Re(i.BLEND),_=!1);return}if(_===!1&&(ue(i.BLEND),_=!0),F!==Hd){if(F!==p||he!==T){if((m!==ts||v!==ts)&&(i.blendEquation(i.FUNC_ADD),m=ts,v=ts),he)switch(F){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,y=null,R=null,C=null,I.set(0,0,0),N=0,p=F,T=he}return}me=me||se,ye=ye||k,Ye=Ye||Y,(se!==m||me!==v)&&(i.blendEquationSeparate(te[se],te[me]),m=se,v=me),(k!==b||Y!==y||ye!==R||Ye!==C)&&(i.blendFuncSeparate(_e[k],_e[Y],_e[ye],_e[Ye]),b=k,y=Y,R=ye,C=Ye),(z.equals(I)===!1||re!==N)&&(i.blendColor(z.r,z.g,z.b,re),I.copy(z),N=re),p=F,T=!1}function Ve(F,se){F.side===an?Re(i.CULL_FACE):ue(i.CULL_FACE);let k=F.side===gn;se&&(k=!k),ge(k),F.blending===Fs&&F.transparent===!1?L(Pi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Y=F.stencilWrite;a.setTest(Y),Y&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(F){x!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),x=F)}function ke(F){F!==kd?(ue(i.CULL_FACE),F!==P&&(F===kc?i.cullFace(i.BACK):F===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),P=F}function Z(F){F!==H&&(Q&&i.lineWidth(F),H=F)}function Te(F,se,k){F?(ue(i.POLYGON_OFFSET_FILL),(G!==se||V!==k)&&(i.polygonOffset(se,k),G=se,V=k)):Re(i.POLYGON_OFFSET_FILL)}function De(F){F?ue(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function S(F){F===void 0&&(F=i.TEXTURE0+$-1),Me!==F&&(i.activeTexture(F),Me=F)}function M(F,se,k){k===void 0&&(Me===null?k=i.TEXTURE0+$-1:k=Me);let Y=we[k];Y===void 0&&(Y={type:void 0,texture:void 0},we[k]=Y),(Y.type!==F||Y.texture!==se)&&(Me!==k&&(i.activeTexture(k),Me=k),i.bindTexture(F,se||ee[F]),Y.type=F,Y.texture=se)}function D(){const F=we[Me];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function w(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function He(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $e(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(F){We.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),We.copy(F))}function qe(F){ce.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ce.copy(F))}function Le(F,se){let k=c.get(se);k===void 0&&(k=new WeakMap,c.set(se,k));let Y=k.get(F);Y===void 0&&(Y=i.getUniformBlockIndex(se,F.name),k.set(F,Y))}function fe(F,se){const Y=c.get(se).get(F);l.get(se)!==Y&&(i.uniformBlockBinding(se,Y,F.__bindingPointIndex),l.set(se,Y))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Me=null,we={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,b=null,y=null,v=null,R=null,C=null,I=new ne(0,0,0),N=0,T=!1,x=null,P=null,H=null,G=null,V=null,We.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Re,bindFramebuffer:Ue,drawBuffers:le,useProgram:Oe,setBlending:L,setMaterial:Ve,setFlipSided:ge,setCullFace:ke,setLineWidth:Z,setPolygonOffset:Te,setScissorTest:De,activeTexture:S,bindTexture:M,unbindTexture:D,compressedTexImage2D:B,compressedTexImage3D:O,texImage2D:He,texImage3D:$e,updateUBOMapping:Le,uniformBlockBinding:fe,texStorage2D:Ze,texStorage3D:de,texSubImage2D:w,texSubImage3D:K,compressedTexSubImage2D:J,compressedTexSubImage3D:xe,scissor:ot,viewport:qe,reset:Ce}}function nx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return f?new OffscreenCanvas(S,M):Ir("canvas")}function _(S,M,D){let B=1;const O=De(S);if((O.width>D||O.height>D)&&(B=D/Math.max(O.width,O.height)),B<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const w=Math.floor(B*O.width),K=Math.floor(B*O.height);u===void 0&&(u=g(w,K));const J=M?g(w,K):u;return J.width=w,J.height=K,J.getContext("2d").drawImage(S,0,0,w,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+w+"x"+K+")."),J}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),S;return S}function p(S){return S.generateMipmaps}function m(S){i.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,M,D,B,O=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let w=M;if(M===i.RED&&(D===i.FLOAT&&(w=i.R32F),D===i.HALF_FLOAT&&(w=i.R16F),D===i.UNSIGNED_BYTE&&(w=i.R8)),M===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.R8UI),D===i.UNSIGNED_SHORT&&(w=i.R16UI),D===i.UNSIGNED_INT&&(w=i.R32UI),D===i.BYTE&&(w=i.R8I),D===i.SHORT&&(w=i.R16I),D===i.INT&&(w=i.R32I)),M===i.RG&&(D===i.FLOAT&&(w=i.RG32F),D===i.HALF_FLOAT&&(w=i.RG16F),D===i.UNSIGNED_BYTE&&(w=i.RG8)),M===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.RG8UI),D===i.UNSIGNED_SHORT&&(w=i.RG16UI),D===i.UNSIGNED_INT&&(w=i.RG32UI),D===i.BYTE&&(w=i.RG8I),D===i.SHORT&&(w=i.RG16I),D===i.INT&&(w=i.RG32I)),M===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.RGB8UI),D===i.UNSIGNED_SHORT&&(w=i.RGB16UI),D===i.UNSIGNED_INT&&(w=i.RGB32UI),D===i.BYTE&&(w=i.RGB8I),D===i.SHORT&&(w=i.RGB16I),D===i.INT&&(w=i.RGB32I)),M===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),D===i.UNSIGNED_INT&&(w=i.RGBA32UI),D===i.BYTE&&(w=i.RGBA8I),D===i.SHORT&&(w=i.RGBA16I),D===i.INT&&(w=i.RGBA32I)),M===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),M===i.RGBA){const K=O?qo:Ct.getTransfer(B);D===i.FLOAT&&(w=i.RGBA32F),D===i.HALF_FLOAT&&(w=i.RGBA16F),D===i.UNSIGNED_BYTE&&(w=K===Dt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&e.get("EXT_color_buffer_float"),w}function v(S,M){let D;return S?M===null||M===os||M===qs?D=i.DEPTH24_STENCIL8:M===ii?D=i.DEPTH32F_STENCIL8:M===Rr&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===os||M===qs?D=i.DEPTH_COMPONENT24:M===ii?D=i.DEPTH_COMPONENT32F:M===Rr&&(D=i.DEPTH_COMPONENT16),D}function R(S,M){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Jt&&S.minFilter!==Nn?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function C(S){const M=S.target;M.removeEventListener("dispose",C),N(M),M.isVideoTexture&&h.delete(M)}function I(S){const M=S.target;M.removeEventListener("dispose",I),x(M)}function N(S){const M=n.get(S);if(M.__webglInit===void 0)return;const D=S.source,B=d.get(D);if(B){const O=B[M.__cacheKey];O.usedTimes--,O.usedTimes===0&&T(S),Object.keys(B).length===0&&d.delete(D)}n.remove(S)}function T(S){const M=n.get(S);i.deleteTexture(M.__webglTexture);const D=S.source,B=d.get(D);delete B[M.__cacheKey],o.memory.textures--}function x(S){const M=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(M.__webglFramebuffer[B]))for(let O=0;O<M.__webglFramebuffer[B].length;O++)i.deleteFramebuffer(M.__webglFramebuffer[B][O]);else i.deleteFramebuffer(M.__webglFramebuffer[B]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[B])}else{if(Array.isArray(M.__webglFramebuffer))for(let B=0;B<M.__webglFramebuffer.length;B++)i.deleteFramebuffer(M.__webglFramebuffer[B]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let B=0;B<M.__webglColorRenderbuffer.length;B++)M.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[B]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const D=S.textures;for(let B=0,O=D.length;B<O;B++){const w=n.get(D[B]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove(D[B])}n.remove(S)}let P=0;function H(){P=0}function G(){const S=P;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),P+=1,S}function V(S){const M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function $(S,M){const D=n.get(S);if(S.isVideoTexture&&Z(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){const B=S.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(D,S,M);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+M)}function Q(S,M){const D=n.get(S);if(S.version>0&&D.__version!==S.version){ce(D,S,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+M)}function X(S,M){const D=n.get(S);if(S.version>0&&D.__version!==S.version){ce(D,S,M);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+M)}function U(S,M){const D=n.get(S);if(S.version>0&&D.__version!==S.version){Se(D,S,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+M)}const Me={[Gn]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},we={[Jt]:i.NEAREST,[Iu]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},Ne={[mf]:i.NEVER,[Mf]:i.ALWAYS,[gf]:i.LESS,[Vu]:i.LEQUAL,[_f]:i.EQUAL,[yf]:i.GEQUAL,[vf]:i.GREATER,[xf]:i.NOTEQUAL};function Ge(S,M){if(M.type===ii&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Nn||M.magFilter===Oo||M.magFilter===xr||M.magFilter===hi||M.minFilter===Nn||M.minFilter===Oo||M.minFilter===xr||M.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Me[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Me[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Me[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,we[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,we[M.minFilter]),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Jt||M.minFilter!==xr&&M.minFilter!==hi||M.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function We(S,M){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",C));const B=M.source;let O=d.get(B);O===void 0&&(O={},d.set(B,O));const w=V(M);if(w!==S.__cacheKey){O[w]===void 0&&(O[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),O[w].usedTimes++;const K=O[S.__cacheKey];K!==void 0&&(O[S.__cacheKey].usedTimes--,K.usedTimes===0&&T(M)),S.__cacheKey=w,S.__webglTexture=O[w].texture}return D}function ce(S,M,D){let B=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(B=i.TEXTURE_3D);const O=We(S,M),w=M.source;t.bindTexture(B,S.__webglTexture,i.TEXTURE0+D);const K=n.get(w);if(w.version!==K.__version||O===!0){t.activeTexture(i.TEXTURE0+D);const J=Ct.getPrimaries(Ct.workingColorSpace),xe=M.colorSpace===Gi?null:Ct.getPrimaries(M.colorSpace),Ze=M.colorSpace===Gi||J===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let de=_(M.image,!1,s.maxTextureSize);de=Te(M,de);const He=r.convert(M.format,M.colorSpace),$e=r.convert(M.type);let ot=y(M.internalFormat,He,$e,M.colorSpace,M.isVideoTexture);Ge(B,M);let qe;const Le=M.mipmaps,fe=M.isVideoTexture!==!0,Ce=K.__version===void 0||O===!0,F=w.dataReady,se=R(M,de);if(M.isDepthTexture)ot=v(M.format===Ys,M.type),Ce&&(fe?t.texStorage2D(i.TEXTURE_2D,1,ot,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ot,de.width,de.height,0,He,$e,null));else if(M.isDataTexture)if(Le.length>0){fe&&Ce&&t.texStorage2D(i.TEXTURE_2D,se,ot,Le[0].width,Le[0].height);for(let k=0,Y=Le.length;k<Y;k++)qe=Le[k],fe?F&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,qe.width,qe.height,He,$e,qe.data):t.texImage2D(i.TEXTURE_2D,k,ot,qe.width,qe.height,0,He,$e,qe.data);M.generateMipmaps=!1}else fe?(Ce&&t.texStorage2D(i.TEXTURE_2D,se,ot,de.width,de.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,He,$e,de.data)):t.texImage2D(i.TEXTURE_2D,0,ot,de.width,de.height,0,He,$e,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,ot,Le[0].width,Le[0].height,de.depth);for(let k=0,Y=Le.length;k<Y;k++)if(qe=Le[k],M.format!==Un)if(He!==null)if(fe){if(F)if(M.layerUpdates.size>0){const me=Oh(qe.width,qe.height,M.format,M.type);for(const ye of M.layerUpdates){const Ye=qe.data.subarray(ye*me/qe.data.BYTES_PER_ELEMENT,(ye+1)*me/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,ye,qe.width,qe.height,1,He,Ye)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,qe.width,qe.height,de.depth,He,qe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,ot,qe.width,qe.height,de.depth,0,qe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,qe.width,qe.height,de.depth,He,$e,qe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,k,ot,qe.width,qe.height,de.depth,0,He,$e,qe.data)}else{fe&&Ce&&t.texStorage2D(i.TEXTURE_2D,se,ot,Le[0].width,Le[0].height);for(let k=0,Y=Le.length;k<Y;k++)qe=Le[k],M.format!==Un?He!==null?fe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,qe.width,qe.height,He,qe.data):t.compressedTexImage2D(i.TEXTURE_2D,k,ot,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?F&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,qe.width,qe.height,He,$e,qe.data):t.texImage2D(i.TEXTURE_2D,k,ot,qe.width,qe.height,0,He,$e,qe.data)}else if(M.isDataArrayTexture)if(fe){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,ot,de.width,de.height,de.depth),F)if(M.layerUpdates.size>0){const k=Oh(de.width,de.height,M.format,M.type);for(const Y of M.layerUpdates){const me=de.data.subarray(Y*k/de.data.BYTES_PER_ELEMENT,(Y+1)*k/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,de.width,de.height,1,He,$e,me)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,He,$e,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,de.width,de.height,de.depth,0,He,$e,de.data);else if(M.isData3DTexture)fe?(Ce&&t.texStorage3D(i.TEXTURE_3D,se,ot,de.width,de.height,de.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,He,$e,de.data)):t.texImage3D(i.TEXTURE_3D,0,ot,de.width,de.height,de.depth,0,He,$e,de.data);else if(M.isFramebufferTexture){if(Ce)if(fe)t.texStorage2D(i.TEXTURE_2D,se,ot,de.width,de.height);else{let k=de.width,Y=de.height;for(let me=0;me<se;me++)t.texImage2D(i.TEXTURE_2D,me,ot,k,Y,0,He,$e,null),k>>=1,Y>>=1}}else if(Le.length>0){if(fe&&Ce){const k=De(Le[0]);t.texStorage2D(i.TEXTURE_2D,se,ot,k.width,k.height)}for(let k=0,Y=Le.length;k<Y;k++)qe=Le[k],fe?F&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,He,$e,qe):t.texImage2D(i.TEXTURE_2D,k,ot,He,$e,qe);M.generateMipmaps=!1}else if(fe){if(Ce){const k=De(de);t.texStorage2D(i.TEXTURE_2D,se,ot,k.width,k.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,$e,de)}else t.texImage2D(i.TEXTURE_2D,0,ot,He,$e,de);p(M)&&m(B),K.__version=w.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function Se(S,M,D){if(M.image.length!==6)return;const B=We(S,M),O=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);const w=n.get(O);if(O.version!==w.__version||B===!0){t.activeTexture(i.TEXTURE0+D);const K=Ct.getPrimaries(Ct.workingColorSpace),J=M.colorSpace===Gi?null:Ct.getPrimaries(M.colorSpace),xe=M.colorSpace===Gi||K===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,He=[];for(let Y=0;Y<6;Y++)!Ze&&!de?He[Y]=_(M.image[Y],!0,s.maxCubemapSize):He[Y]=de?M.image[Y].image:M.image[Y],He[Y]=Te(M,He[Y]);const $e=He[0],ot=r.convert(M.format,M.colorSpace),qe=r.convert(M.type),Le=y(M.internalFormat,ot,qe,M.colorSpace),fe=M.isVideoTexture!==!0,Ce=w.__version===void 0||B===!0,F=O.dataReady;let se=R(M,$e);Ge(i.TEXTURE_CUBE_MAP,M);let k;if(Ze){fe&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Le,$e.width,$e.height);for(let Y=0;Y<6;Y++){k=He[Y].mipmaps;for(let me=0;me<k.length;me++){const ye=k[me];M.format!==Un?ot!==null?fe?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,0,0,ye.width,ye.height,ot,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,Le,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,0,0,ye.width,ye.height,ot,qe,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,Le,ye.width,ye.height,0,ot,qe,ye.data)}}}else{if(k=M.mipmaps,fe&&Ce){k.length>0&&se++;const Y=De(He[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Le,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(de){fe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,He[Y].width,He[Y].height,ot,qe,He[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Le,He[Y].width,He[Y].height,0,ot,qe,He[Y].data);for(let me=0;me<k.length;me++){const Ye=k[me].image[Y].image;fe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,0,0,Ye.width,Ye.height,ot,qe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,Le,Ye.width,Ye.height,0,ot,qe,Ye.data)}}else{fe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ot,qe,He[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Le,ot,qe,He[Y]);for(let me=0;me<k.length;me++){const ye=k[me];fe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,0,0,ot,qe,ye.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,Le,ot,qe,ye.image[Y])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),w.__version=O.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function ee(S,M,D,B,O,w){const K=r.convert(D.format,D.colorSpace),J=r.convert(D.type),xe=y(D.internalFormat,K,J,D.colorSpace),Ze=n.get(M),de=n.get(D);if(de.__renderTarget=M,!Ze.__hasExternalTextures){const He=Math.max(1,M.width>>w),$e=Math.max(1,M.height>>w);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,w,xe,He,$e,M.depth,0,K,J,null):t.texImage2D(O,w,xe,He,$e,0,K,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,O,de.__webglTexture,0,ge(M)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,O,de.__webglTexture,w),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(S,M,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer){const B=M.depthTexture,O=B&&B.isDepthTexture?B.type:null,w=v(M.stencilBuffer,O),K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=ge(M);ke(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,w,M.width,M.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,w,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,w,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,S)}else{const B=M.textures;for(let O=0;O<B.length;O++){const w=B[O],K=r.convert(w.format,w.colorSpace),J=r.convert(w.type),xe=y(w.internalFormat,K,J,w.colorSpace),Ze=ge(M);D&&ke(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,xe,M.width,M.height):ke(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const B=n.get(M.depthTexture);B.__renderTarget=M,(!B.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const O=B.__webglTexture,w=ge(M);if(M.depthTexture.format===Os)ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(M.depthTexture.format===Ys)ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function Ue(S){const M=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){const B=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),B){const O=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,B.removeEventListener("dispose",O)};B.addEventListener("dispose",O),M.__depthDisposeCallback=O}M.__boundDepthTexture=B}if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Re(M.__webglFramebuffer,S)}else if(D){M.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[B]),M.__webglDepthbuffer[B]===void 0)M.__webglDepthbuffer[B]=i.createRenderbuffer(),ue(M.__webglDepthbuffer[B],S,!1);else{const O=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=M.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,w)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ue(M.__webglDepthbuffer,S,!1);else{const B=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,O)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(S,M,D){const B=n.get(S);M!==void 0&&ee(B.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ue(S)}function Oe(S){const M=S.texture,D=n.get(S),B=n.get(M);S.addEventListener("dispose",I);const O=S.textures,w=S.isWebGLCubeRenderTarget===!0,K=O.length>1;if(K||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=M.version,o.memory.textures++),w){D.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer[J]=[];for(let xe=0;xe<M.mipmaps.length;xe++)D.__webglFramebuffer[J][xe]=i.createFramebuffer()}else D.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)D.__webglFramebuffer[J]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(K)for(let J=0,xe=O.length;J<xe;J++){const Ze=n.get(O[J]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ke(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let J=0;J<O.length;J++){const xe=O[J];D.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[J]);const Ze=r.convert(xe.format,xe.colorSpace),de=r.convert(xe.type),He=y(xe.internalFormat,Ze,de,xe.colorSpace,S.isXRRenderTarget===!0),$e=ge(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,He,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,D.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(D.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ee(D.__webglFramebuffer[J][xe],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe);else ee(D.__webglFramebuffer[J],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){for(let J=0,xe=O.length;J<xe;J++){const Ze=O[J],de=n.get(Ze);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),Ge(i.TEXTURE_2D,Ze),ee(D.__webglFramebuffer,S,Ze,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,0),p(Ze)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(J=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,B.__webglTexture),Ge(J,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ee(D.__webglFramebuffer[xe],S,M,i.COLOR_ATTACHMENT0,J,xe);else ee(D.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,J,0);p(M)&&m(J),t.unbindTexture()}S.depthBuffer&&Ue(S)}function te(S){const M=S.textures;for(let D=0,B=M.length;D<B;D++){const O=M[D];if(p(O)){const w=b(S),K=n.get(O).__webglTexture;t.bindTexture(w,K),m(w),t.unbindTexture()}}}const _e=[],L=[];function Ve(S){if(S.samples>0){if(ke(S)===!1){const M=S.textures,D=S.width,B=S.height;let O=i.COLOR_BUFFER_BIT;const w=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(S),J=M.length>1;if(J)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[xe]);const Ze=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,D,B,0,0,D,B,O,i.NEAREST),l===!0&&(_e.length=0,L.length=0,_e.push(i.COLOR_ATTACHMENT0+xe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(_e.push(w),L.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,K.__webglColorRenderbuffer[xe]);const Ze=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ge(S){return Math.min(s.maxSamples,S.samples)}function ke(S){const M=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Z(S){const M=o.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function Te(S,M){const D=S.colorSpace,B=S.format,O=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==An&&D!==Gi&&(Ct.getTransfer(D)===Dt?(B!==Un||O!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),M}function De(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=X,this.setTextureCube=U,this.rebindTextures=le,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ke}function ix(i,e){function t(n,s=Gi){let r;const o=Ct.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===Un)return i.RGBA;if(n===Bu)return i.LUMINANCE;if(n===ku)return i.LUMINANCE_ALPHA;if(n===Os)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===zu)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Ho)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Tl||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Tl)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hu||n===Vl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const sx={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`;class ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ln({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends ls{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new ax,p=t.getContextAttributes();let m=null,b=null;const y=[],v=[],R=new ve;let C=null;const I=new En;I.viewport=new Pt;const N=new En;N.viewport=new Pt;const T=[I,N],x=new vm;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Se=y[ce];return Se===void 0&&(Se=new Ja,y[ce]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ce){let Se=y[ce];return Se===void 0&&(Se=new Ja,y[ce]=Se),Se.getGripSpace()},this.getHand=function(ce){let Se=y[ce];return Se===void 0&&(Se=new Ja,y[ce]=Se),Se.getHandSpace()};function G(ce){const Se=v.indexOf(ce.inputSource);if(Se===-1)return;const ee=y[Se];ee!==void 0&&(ee.update(ce.inputSource,ce.frame,c||o),ee.dispatchEvent({type:ce.type,data:ce.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let ce=0;ce<y.length;ce++){const Se=v[ce];Se!==null&&(v[ce]=null,y[ce].disconnect(Se))}P=null,H=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,b=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ee=null,ue=null,Re=null;p.depth&&(Re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?Ys:Os,ue=p.stencil?qs:os);const Ue={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new zn(d.textureWidth,d.textureHeight,{format:Un,type:ri,depthTexture:new id(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(ce){for(let Se=0;Se<ce.removed.length;Se++){const ee=ce.removed[Se],ue=v.indexOf(ee);ue>=0&&(v[ue]=null,y[ue].disconnect(ee))}for(let Se=0;Se<ce.added.length;Se++){const ee=ce.added[Se];let ue=v.indexOf(ee);if(ue===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=v.length){v.push(ee),ue=Ue;break}else if(v[Ue]===null){v[Ue]=ee,ue=Ue;break}if(ue===-1)break}const Re=y[ue];Re&&Re.connect(ee)}}const Q=new A,X=new A;function U(ce,Se,ee){Q.setFromMatrixPosition(Se.matrixWorld),X.setFromMatrixPosition(ee.matrixWorld);const ue=Q.distanceTo(X),Re=Se.projectionMatrix.elements,Ue=ee.projectionMatrix.elements,le=Re[14]/(Re[10]-1),Oe=Re[14]/(Re[10]+1),te=(Re[9]+1)/Re[5],_e=(Re[9]-1)/Re[5],L=(Re[8]-1)/Re[0],Ve=(Ue[8]+1)/Ue[0],ge=le*L,ke=le*Ve,Z=ue/(-L+Ve),Te=Z*-L;if(Se.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Te),ce.translateZ(Z),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Re[10]===-1)ce.projectionMatrix.copy(Se.projectionMatrix),ce.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const De=le+Z,S=Oe+Z,M=ge-Te,D=ke+(ue-Te),B=te*Oe/S*De,O=_e*Oe/S*De;ce.projectionMatrix.makePerspective(M,D,B,O,De,S),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function Me(ce,Se){Se===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Se.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let Se=ce.near,ee=ce.far;_.texture!==null&&(_.depthNear>0&&(Se=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),x.near=N.near=I.near=Se,x.far=N.far=I.far=ee,(P!==x.near||H!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,H=x.far),I.layers.mask=ce.layers.mask|2,N.layers.mask=ce.layers.mask|4,x.layers.mask=I.layers.mask|N.layers.mask;const ue=ce.parent,Re=x.cameras;Me(x,ue);for(let Ue=0;Ue<Re.length;Ue++)Me(Re[Ue],ue);Re.length===2?U(x,I,N):x.projectionMatrix.copy(I.projectionMatrix),we(ce,x,ue)};function we(ce,Se,ee){ee===null?ce.matrix.copy(Se.matrixWorld):(ce.matrix.copy(ee.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Se.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Se.projectionMatrix),ce.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Ks*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let Ne=null;function Ge(ce,Se){if(h=Se.getViewerPose(c||o),g=Se,h!==null){const ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ue=!1;ee.length!==x.cameras.length&&(x.cameras.length=0,ue=!0);for(let Ue=0;Ue<ee.length;Ue++){const le=ee[Ue];let Oe=null;if(f!==null)Oe=f.getViewport(le);else{const _e=u.getViewSubImage(d,le);Oe=_e.viewport,Ue===0&&(e.setRenderTargetTextures(b,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(b))}let te=T[Ue];te===void 0&&(te=new En,te.layers.enable(Ue),te.viewport=new Pt,T[Ue]=te),te.matrix.fromArray(le.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(le.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ue===0&&(x.matrix.copy(te.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ue===!0&&x.cameras.push(te)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ue=u.getDepthInformation(ee[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(e,Ue,s.renderState)}}for(let ee=0;ee<y.length;ee++){const ue=v[ee],Re=y[ee];ue!==null&&Re!==void 0&&Re.update(ue,Se,c||o)}Ne&&Ne(ce,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),g=null}const We=new _d;We.setAnimationLoop(Ge),this.setAnimationLoop=function(ce){Ne=ce},this.dispose=function(){}}}const Ji=new oi,cx=new _t;function hx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$u(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=e.get(m),y=b.envMap,v=b.envMapRotation;y&&(p.envMap.value=y,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),p.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ji)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const v=y.program;n.uniformBlockBinding(b,v)}function c(b,y){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",p));const R=y.program;n.updateUBOMapping(b,R);const C=e.render.frame;r[b.id]!==C&&(d(b),r[b.id]=C)}function h(b){const y=u();b.__bindingPointIndex=y;const v=i.createBuffer(),R=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=s[b.id],v=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,I=v.length;C<I;C++){const N=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,x=N.length;T<x;T++){const P=N[T];if(f(P,C,T,R)===!0){const H=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let $=0;$<G.length;$++){const Q=G[$],X=_(Q);typeof Q=="number"||typeof Q=="boolean"?(P.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,H+V,P.__data)):Q.isMatrix3?(P.__data[0]=Q.elements[0],P.__data[1]=Q.elements[1],P.__data[2]=Q.elements[2],P.__data[3]=0,P.__data[4]=Q.elements[3],P.__data[5]=Q.elements[4],P.__data[6]=Q.elements[5],P.__data[7]=0,P.__data[8]=Q.elements[6],P.__data[9]=Q.elements[7],P.__data[10]=Q.elements[8],P.__data[11]=0):(Q.toArray(P.__data,V),V+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,v,R){const C=b.value,I=y+"_"+v;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{const N=R[I];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return R[I]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(b){const y=b.uniforms;let v=0;const R=16;for(let I=0,N=y.length;I<N;I++){const T=Array.isArray(y[I])?y[I]:[y[I]];for(let x=0,P=T.length;x<P;x++){const H=T[x],G=Array.isArray(H.value)?H.value:[H.value];for(let V=0,$=G.length;V<$;V++){const Q=G[V],X=_(Q),U=v%R,Me=U%X.boundary,we=U+Me;v+=Me,we!==0&&R-we<X.storage&&(v+=R-we),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=X.storage}}}const C=v%R;return C>0&&(v+=R-C),b.__size=v,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){const y=b.target;y.removeEventListener("dispose",p);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class dx{constructor(e={}){const{canvas:t=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=Li,this.toneMappingExposure=1;const v=this;let R=!1,C=0,I=0,N=null,T=-1,x=null;const P=new Pt,H=new Pt;let G=null;const V=new ne(0);let $=0,Q=t.width,X=t.height,U=1,Me=null,we=null;const Ne=new Pt(0,0,Q,X),Ge=new Pt(0,0,Q,X);let We=!1;const ce=new Sc;let Se=!1,ee=!1;this.transmissionResolutionScale=1;const ue=new _t,Re=new _t,Ue=new A,le=new Pt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function _e(){return N===null?U:1}let L=n;function Ve(E,W){return t.getContext(E,W)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ye,!1),L===null){const W="webgl2";if(L=Ve(W,E),L===null)throw Ve(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ge,ke,Z,Te,De,S,M,D,B,O,w,K,J,xe,Ze,de,He,$e,ot,qe,Le,fe,Ce,F;function se(){ge=new M_(L),ge.init(),fe=new ix(L,ge),ke=new m_(L,ge,e,fe),Z=new tx(L,ge),ke.reverseDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),Te=new b_(L),De=new Gv,S=new nx(L,ge,Z,De,ke,fe,Te),M=new __(v),D=new y_(v),B=new Lm(L),Ce=new f_(L,B),O=new S_(L,B,Te,Ce),w=new E_(L,O,B,Te),ot=new T_(L,ke,S),de=new g_(De),K=new Hv(v,M,D,ge,ke,Ce,de),J=new hx(v,De),xe=new Wv,Ze=new jv(ge),$e=new d_(v,M,D,Z,w,f,l),He=new Qv(v,w,ke),F=new ux(L,Te,ke,Z),qe=new p_(L,ge,Te),Le=new w_(L,ge,Te),Te.programs=K.programs,v.capabilities=ke,v.extensions=ge,v.properties=De,v.renderLists=xe,v.shadowMap=He,v.state=Z,v.info=Te}se();const k=new lx(v,L);this.xr=k,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(Q,X,!1))},this.getSize=function(E){return E.set(Q,X)},this.setSize=function(E,W,oe=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,X=W,t.width=Math.floor(E*U),t.height=Math.floor(W*U),oe===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(Q*U,X*U).floor()},this.setDrawingBufferSize=function(E,W,oe){Q=E,X=W,U=oe,t.width=Math.floor(E*oe),t.height=Math.floor(W*oe),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Ne)},this.setViewport=function(E,W,oe,ae){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,W,oe,ae),Z.viewport(P.copy(Ne).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(Ge)},this.setScissor=function(E,W,oe,ae){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,W,oe,ae),Z.scissor(H.copy(Ge).multiplyScalar(U).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){Z.setScissorTest(We=E)},this.setOpaqueSort=function(E){Me=E},this.setTransparentSort=function(E){we=E},this.getClearColor=function(E){return E.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(E=!0,W=!0,oe=!0){let ae=0;if(E){let q=!1;if(N!==null){const ze=N.texture.format;q=ze===mc||ze===pc||ze===fc}if(q){const ze=N.texture.type,Ke=ze===ri||ze===os||ze===Rr||ze===qs||ze===hc||ze===uc,et=$e.getClearColor(),tt=$e.getClearAlpha(),pt=et.r,at=et.g,st=et.b;Ke?(g[0]=pt,g[1]=at,g[2]=st,g[3]=tt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=pt,_[1]=at,_[2]=st,_[3]=tt,L.clearBufferiv(L.COLOR,0,_))}else ae|=L.COLOR_BUFFER_BIT}W&&(ae|=L.DEPTH_BUFFER_BIT),oe&&(ae|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),$e.dispose(),xe.dispose(),Ze.dispose(),De.dispose(),M.dispose(),D.dispose(),w.dispose(),Ce.dispose(),F.dispose(),K.dispose(),k.dispose(),k.removeEventListener("sessionstart",it),k.removeEventListener("sessionend",Xe),Qe.stop()};function Y(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Te.autoReset,W=He.enabled,oe=He.autoUpdate,ae=He.needsUpdate,q=He.type;se(),Te.autoReset=E,He.enabled=W,He.autoUpdate=oe,He.needsUpdate=ae,He.type=q}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){const W=E.target;W.removeEventListener("dispose",Ye),z(W)}function z(E){re(E),De.remove(E)}function re(E){const W=De.get(E).programs;W!==void 0&&(W.forEach(function(oe){K.releaseProgram(oe)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,oe,ae,q,ze){W===null&&(W=Oe);const Ke=q.isMesh&&q.matrixWorld.determinant()<0,et=Zn(E,W,oe,ae,q);Z.setMaterial(ae,Ke);let tt=oe.index,pt=1;if(ae.wireframe===!0){if(tt=O.getWireframeAttribute(oe),tt===void 0)return;pt=2}const at=oe.drawRange,st=oe.attributes.position;let bt=at.start*pt,Tt=(at.start+at.count)*pt;ze!==null&&(bt=Math.max(bt,ze.start*pt),Tt=Math.min(Tt,(ze.start+ze.count)*pt)),tt!==null?(bt=Math.max(bt,0),Tt=Math.min(Tt,tt.count)):st!=null&&(bt=Math.max(bt,0),Tt=Math.min(Tt,st.count));const jt=Tt-bt;if(jt<0||jt===1/0)return;Ce.setup(q,ae,et,oe,tt);let Bt,Et=qe;if(tt!==null&&(Bt=B.get(tt),Et=Le,Et.setIndex(Bt)),q.isMesh)ae.wireframe===!0?(Z.setLineWidth(ae.wireframeLinewidth*_e()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(q.isLine){let ht=ae.linewidth;ht===void 0&&(ht=1),Z.setLineWidth(ht*_e()),q.isLineSegments?Et.setMode(L.LINES):q.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else q.isPoints?Et.setMode(L.POINTS):q.isSprite&&Et.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Et.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))Et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ht=q._multiDrawStarts,en=q._multiDrawCounts,Rt=q._multiDrawCount,Cn=tt?B.get(tt).bytesPerElement:1,Rn=De.get(ae).currentProgram.getUniforms();for(let Wt=0;Wt<Rt;Wt++)Rn.setValue(L,"_gl_DrawID",Wt),Et.render(ht[Wt]/Cn,en[Wt])}else if(q.isInstancedMesh)Et.renderInstances(bt,jt,q.count);else if(oe.isInstancedBufferGeometry){const ht=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,en=Math.min(oe.instanceCount,ht);Et.renderInstances(bt,jt,en)}else Et.render(bt,jt)};function he(E,W,oe){E.transparent===!0&&E.side===an&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,$t(E,W,oe),E.side=si,E.needsUpdate=!0,$t(E,W,oe),E.side=an):$t(E,W,oe)}this.compile=function(E,W,oe=null){oe===null&&(oe=E),m=Ze.get(oe),m.init(W),y.push(m),oe.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),E!==oe&&E.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const ae=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ze=q.material;if(ze)if(Array.isArray(ze))for(let Ke=0;Ke<ze.length;Ke++){const et=ze[Ke];he(et,oe,q),ae.add(et)}else he(ze,oe,q),ae.add(ze)}),y.pop(),m=null,ae},this.compileAsync=function(E,W,oe=null){const ae=this.compile(E,W,oe);return new Promise(q=>{function ze(){if(ae.forEach(function(Ke){De.get(Ke).currentProgram.isReady()&&ae.delete(Ke)}),ae.size===0){q(E);return}setTimeout(ze,10)}ge.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Pe=null;function Ee(E){Pe&&Pe(E)}function it(){Qe.stop()}function Xe(){Qe.start()}const Qe=new _d;Qe.setAnimationLoop(Ee),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(E){Pe=E,k.setAnimationLoop(E),E===null?Qe.stop():Qe.start()},k.addEventListener("sessionstart",it),k.addEventListener("sessionend",Xe),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(W),W=k.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,W,N),m=Ze.get(E,y.length),m.init(W),y.push(m),Re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ce.setFromProjectionMatrix(Re),ee=this.localClippingEnabled,Se=de.init(this.clippingPlanes,ee),p=xe.get(E,b.length),p.init(),b.push(p),k.enabled===!0&&k.isPresenting===!0){const ze=v.xr.getDepthSensingMesh();ze!==null&&Fe(ze,W,-1/0,v.sortObjects)}Fe(E,W,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Me,we),te=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,te&&$e.addToRenderList(p,E),this.info.render.frame++,Se===!0&&de.beginShadows();const oe=m.state.shadowsArray;He.render(oe,E,W),Se===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=p.opaque,q=p.transmissive;if(m.setupLights(),W.isArrayCamera){const ze=W.cameras;if(q.length>0)for(let Ke=0,et=ze.length;Ke<et;Ke++){const tt=ze[Ke];ct(ae,q,E,tt)}te&&$e.render(E);for(let Ke=0,et=ze.length;Ke<et;Ke++){const tt=ze[Ke];Je(p,E,tt,tt.viewport)}}else q.length>0&&ct(ae,q,E,W),te&&$e.render(E),Je(p,E,W);N!==null&&I===0&&(S.updateMultisampleRenderTarget(N),S.updateRenderTargetMipmap(N)),E.isScene===!0&&E.onAfterRender(v,E,W),Ce.resetDefaultState(),T=-1,x=null,y.pop(),y.length>0?(m=y[y.length-1],Se===!0&&de.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Fe(E,W,oe,ae){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)oe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ce.intersectsSprite(E)){ae&&le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);const Ke=w.update(E),et=E.material;et.visible&&p.push(E,Ke,et,oe,le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ce.intersectsObject(E))){const Ke=w.update(E),et=E.material;if(ae&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),le.copy(E.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),le.copy(Ke.boundingSphere.center)),le.applyMatrix4(E.matrixWorld).applyMatrix4(Re)),Array.isArray(et)){const tt=Ke.groups;for(let pt=0,at=tt.length;pt<at;pt++){const st=tt[pt],bt=et[st.materialIndex];bt&&bt.visible&&p.push(E,Ke,bt,oe,le.z,st)}}else et.visible&&p.push(E,Ke,et,oe,le.z,null)}}const ze=E.children;for(let Ke=0,et=ze.length;Ke<et;Ke++)Fe(ze[Ke],W,oe,ae)}function Je(E,W,oe,ae){const q=E.opaque,ze=E.transmissive,Ke=E.transparent;m.setupLightsView(oe),Se===!0&&de.setGlobalState(v.clippingPlanes,oe),ae&&Z.viewport(P.copy(ae)),q.length>0&&gt(q,W,oe),ze.length>0&&gt(ze,W,oe),Ke.length>0&&gt(Ke,W,oe),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function ct(E,W,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ae.id]===void 0&&(m.state.transmissionRenderTarget[ae.id]=new zn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?ui:ri,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const ze=m.state.transmissionRenderTarget[ae.id],Ke=ae.viewport||P;ze.setSize(Ke.z*v.transmissionResolutionScale,Ke.w*v.transmissionResolutionScale);const et=v.getRenderTarget();v.setRenderTarget(ze),v.getClearColor(V),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),te&&$e.render(oe);const tt=v.toneMapping;v.toneMapping=Li;const pt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),m.setupLightsView(ae),Se===!0&&de.setGlobalState(v.clippingPlanes,ae),gt(E,oe,ae),S.updateMultisampleRenderTarget(ze),S.updateRenderTargetMipmap(ze),ge.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let st=0,bt=W.length;st<bt;st++){const Tt=W[st],jt=Tt.object,Bt=Tt.geometry,Et=Tt.material,ht=Tt.group;if(Et.side===an&&jt.layers.test(ae.layers)){const en=Et.side;Et.side=gn,Et.needsUpdate=!0,Qt(jt,oe,ae,Bt,Et,ht),Et.side=en,Et.needsUpdate=!0,at=!0}}at===!0&&(S.updateMultisampleRenderTarget(ze),S.updateRenderTargetMipmap(ze))}v.setRenderTarget(et),v.setClearColor(V,$),pt!==void 0&&(ae.viewport=pt),v.toneMapping=tt}function gt(E,W,oe){const ae=W.isScene===!0?W.overrideMaterial:null;for(let q=0,ze=E.length;q<ze;q++){const Ke=E[q],et=Ke.object,tt=Ke.geometry,pt=ae===null?Ke.material:ae,at=Ke.group;et.layers.test(oe.layers)&&Qt(et,W,oe,tt,pt,at)}}function Qt(E,W,oe,ae,q,ze){E.onBeforeRender(v,W,oe,ae,q,ze),E.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(v,W,oe,ae,E,ze),q.transparent===!0&&q.side===an&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,v.renderBufferDirect(oe,W,ae,q,E,ze),q.side=si,q.needsUpdate=!0,v.renderBufferDirect(oe,W,ae,q,E,ze),q.side=an):v.renderBufferDirect(oe,W,ae,q,E,ze),E.onAfterRender(v,W,oe,ae,q,ze)}function $t(E,W,oe){W.isScene!==!0&&(W=Oe);const ae=De.get(E),q=m.state.lights,ze=m.state.shadowsArray,Ke=q.state.version,et=K.getParameters(E,q.state,ze,W,oe),tt=K.getProgramCacheKey(et);let pt=ae.programs;ae.environment=E.isMeshStandardMaterial?W.environment:null,ae.fog=W.fog,ae.envMap=(E.isMeshStandardMaterial?D:M).get(E.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,pt===void 0&&(E.addEventListener("dispose",Ye),pt=new Map,ae.programs=pt);let at=pt.get(tt);if(at!==void 0){if(ae.currentProgram===at&&ae.lightsStateVersion===Ke)return Kn(E,et),at}else et.uniforms=K.getUniforms(E),E.onBeforeCompile(et,v),at=K.acquireProgram(et,tt),pt.set(tt,at),ae.uniforms=et.uniforms;const st=ae.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(st.clippingPlanes=de.uniform),Kn(E,et),ae.needsLights=cs(E),ae.lightsStateVersion=Ke,ae.needsLights&&(st.ambientLightColor.value=q.state.ambient,st.lightProbe.value=q.state.probe,st.directionalLights.value=q.state.directional,st.directionalLightShadows.value=q.state.directionalShadow,st.spotLights.value=q.state.spot,st.spotLightShadows.value=q.state.spotShadow,st.rectAreaLights.value=q.state.rectArea,st.ltc_1.value=q.state.rectAreaLTC1,st.ltc_2.value=q.state.rectAreaLTC2,st.pointLights.value=q.state.point,st.pointLightShadows.value=q.state.pointShadow,st.hemisphereLights.value=q.state.hemi,st.directionalShadowMap.value=q.state.directionalShadowMap,st.directionalShadowMatrix.value=q.state.directionalShadowMatrix,st.spotShadowMap.value=q.state.spotShadowMap,st.spotLightMatrix.value=q.state.spotLightMatrix,st.spotLightMap.value=q.state.spotLightMap,st.pointShadowMap.value=q.state.pointShadowMap,st.pointShadowMatrix.value=q.state.pointShadowMatrix),ae.currentProgram=at,ae.uniformsList=null,at}function sn(E){if(E.uniformsList===null){const W=E.currentProgram.getUniforms();E.uniformsList=Vo.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Kn(E,W){const oe=De.get(E);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function Zn(E,W,oe,ae,q){W.isScene!==!0&&(W=Oe),S.resetTextureUnits();const ze=W.fog,Ke=ae.isMeshStandardMaterial?W.environment:null,et=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:An,tt=(ae.isMeshStandardMaterial?D:M).get(ae.envMap||Ke),pt=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,at=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),st=!!oe.morphAttributes.position,bt=!!oe.morphAttributes.normal,Tt=!!oe.morphAttributes.color;let jt=Li;ae.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(jt=v.toneMapping);const Bt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Et=Bt!==void 0?Bt.length:0,ht=De.get(ae),en=m.state.lights;if(Se===!0&&(ee===!0||E!==x)){const rn=E===x&&ae.id===T;de.setState(ae,E,rn)}let Rt=!1;ae.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==en.state.version||ht.outputColorSpace!==et||q.isBatchedMesh&&ht.batching===!1||!q.isBatchedMesh&&ht.batching===!0||q.isBatchedMesh&&ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ht.instancing===!1||!q.isInstancedMesh&&ht.instancing===!0||q.isSkinnedMesh&&ht.skinning===!1||!q.isSkinnedMesh&&ht.skinning===!0||q.isInstancedMesh&&ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ht.instancingMorph===!1&&q.morphTexture!==null||ht.envMap!==tt||ae.fog===!0&&ht.fog!==ze||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==de.numPlanes||ht.numIntersection!==de.numIntersection)||ht.vertexAlphas!==pt||ht.vertexTangents!==at||ht.morphTargets!==st||ht.morphNormals!==bt||ht.morphColors!==Tt||ht.toneMapping!==jt||ht.morphTargetsCount!==Et)&&(Rt=!0):(Rt=!0,ht.__version=ae.version);let Cn=ht.currentProgram;Rt===!0&&(Cn=$t(ae,W,q));let Rn=!1,Wt=!1,jn=!1;const kt=Cn.getUniforms(),Pn=ht.uniforms;if(Z.useProgram(Cn.program)&&(Rn=!0,Wt=!0,jn=!0),ae.id!==T&&(T=ae.id,Wt=!0),Rn||x!==E){Z.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),Hf(ue),Gf(ue),kt.setValue(L,"projectionMatrix",ue)):kt.setValue(L,"projectionMatrix",E.projectionMatrix),kt.setValue(L,"viewMatrix",E.matrixWorldInverse);const pn=kt.map.cameraPosition;pn!==void 0&&pn.setValue(L,Ue.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&kt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&kt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Wt=!0,jn=!0)}if(q.isSkinnedMesh){kt.setOptional(L,q,"bindMatrix"),kt.setOptional(L,q,"bindMatrixInverse");const rn=q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),kt.setValue(L,"boneTexture",rn.boneTexture,S))}q.isBatchedMesh&&(kt.setOptional(L,q,"batchingTexture"),kt.setValue(L,"batchingTexture",q._matricesTexture,S),kt.setOptional(L,q,"batchingIdTexture"),kt.setValue(L,"batchingIdTexture",q._indirectTexture,S),kt.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&kt.setValue(L,"batchingColorTexture",q._colorsTexture,S));const Xt=oe.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&ot.update(q,oe,Cn),(Wt||ht.receiveShadow!==q.receiveShadow)&&(ht.receiveShadow=q.receiveShadow,kt.setValue(L,"receiveShadow",q.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Pn.envMap.value=tt,Pn.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&W.environment!==null&&(Pn.envMapIntensity.value=W.environmentIntensity),Wt&&(kt.setValue(L,"toneMappingExposure",v.toneMappingExposure),ht.needsLights&&Mn(Pn,jn),ze&&ae.fog===!0&&J.refreshFogUniforms(Pn,ze),J.refreshMaterialUniforms(Pn,ae,U,X,m.state.transmissionRenderTarget[E.id]),Vo.upload(L,sn(ht),Pn,S)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Vo.upload(L,sn(ht),Pn,S),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&kt.setValue(L,"center",q.center),kt.setValue(L,"modelViewMatrix",q.modelViewMatrix),kt.setValue(L,"normalMatrix",q.normalMatrix),kt.setValue(L,"modelMatrix",q.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const rn=ae.uniformsGroups;for(let pn=0,lr=rn.length;pn<lr;pn++){const Fn=rn[pn];F.update(Fn,Cn),F.bind(Fn,Cn)}}return Cn}function Mn(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function cs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,W,oe){De.get(E.texture).__webglTexture=W,De.get(E.depthTexture).__webglTexture=oe;const ae=De.get(E);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){const oe=De.get(E);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0};const $r=L.createFramebuffer();this.setRenderTarget=function(E,W=0,oe=0){N=E,C=W,I=oe;let ae=!0,q=null,ze=!1,Ke=!1;if(E){const tt=De.get(E);if(tt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),ae=!1;else if(tt.__webglFramebuffer===void 0)S.setupRenderTarget(E);else if(tt.__hasExternalTextures)S.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const st=E.depthTexture;if(tt.__boundDepthTexture!==st){if(st!==null&&De.has(st)&&(E.width!==st.image.width||E.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(E)}}const pt=E.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Ke=!0);const at=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(at[W])?q=at[W][oe]:q=at[W],ze=!0):E.samples>0&&S.useMultisampledRTT(E)===!1?q=De.get(E).__webglMultisampledFramebuffer:Array.isArray(at)?q=at[oe]:q=at,P.copy(E.viewport),H.copy(E.scissor),G=E.scissorTest}else P.copy(Ne).multiplyScalar(U).floor(),H.copy(Ge).multiplyScalar(U).floor(),G=We;if(oe!==0&&(q=$r),Z.bindFramebuffer(L.FRAMEBUFFER,q)&&ae&&Z.drawBuffers(E,q),Z.viewport(P),Z.scissor(H),Z.setScissorTest(G),ze){const tt=De.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,tt.__webglTexture,oe)}else if(Ke){const tt=De.get(E.texture),pt=W;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.__webglTexture,oe,pt)}else if(E!==null&&oe!==0){const tt=De.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tt.__webglTexture,oe)}T=-1},this.readRenderTargetPixels=function(E,W,oe,ae,q,ze,Ke){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ke!==void 0&&(et=et[Ke]),et){Z.bindFramebuffer(L.FRAMEBUFFER,et);try{const tt=E.texture,pt=tt.format,at=tt.type;if(!ke.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-ae&&oe>=0&&oe<=E.height-q&&L.readPixels(W,oe,ae,q,fe.convert(pt),fe.convert(at),ze)}finally{const tt=N!==null?De.get(N).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(E,W,oe,ae,q,ze,Ke){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ke!==void 0&&(et=et[Ke]),et){const tt=E.texture,pt=tt.format,at=tt.type;if(!ke.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-ae&&oe>=0&&oe<=E.height-q){Z.bindFramebuffer(L.FRAMEBUFFER,et);const st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,ze.byteLength,L.STREAM_READ),L.readPixels(W,oe,ae,q,fe.convert(pt),fe.convert(at),0);const bt=N!==null?De.get(N).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,bt);const Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zf(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ze),L.deleteBuffer(st),L.deleteSync(Tt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,oe=0){E.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);const ae=Math.pow(2,-oe),q=Math.floor(E.image.width*ae),ze=Math.floor(E.image.height*ae),Ke=W!==null?W.x:0,et=W!==null?W.y:0;S.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,Ke,et,q,ze),Z.unbindTexture()};const Jr=L.createFramebuffer(),hs=L.createFramebuffer();this.copyTextureToTexture=function(E,W,oe=null,ae=null,q=0,ze=null){E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,E=arguments[1],W=arguments[2],ze=arguments[3]||0,oe=null),ze===null&&(q!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=q,q=0):ze=0);let Ke,et,tt,pt,at,st,bt,Tt,jt;const Bt=E.isCompressedTexture?E.mipmaps[ze]:E.image;if(oe!==null)Ke=oe.max.x-oe.min.x,et=oe.max.y-oe.min.y,tt=oe.isBox3?oe.max.z-oe.min.z:1,pt=oe.min.x,at=oe.min.y,st=oe.isBox3?oe.min.z:0;else{const Xt=Math.pow(2,-q);Ke=Math.floor(Bt.width*Xt),et=Math.floor(Bt.height*Xt),E.isDataArrayTexture?tt=Bt.depth:E.isData3DTexture?tt=Math.floor(Bt.depth*Xt):tt=1,pt=0,at=0,st=0}ae!==null?(bt=ae.x,Tt=ae.y,jt=ae.z):(bt=0,Tt=0,jt=0);const Et=fe.convert(W.format),ht=fe.convert(W.type);let en;W.isData3DTexture?(S.setTexture3D(W,0),en=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(S.setTexture2DArray(W,0),en=L.TEXTURE_2D_ARRAY):(S.setTexture2D(W,0),en=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const Rt=L.getParameter(L.UNPACK_ROW_LENGTH),Cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rn=L.getParameter(L.UNPACK_SKIP_PIXELS),Wt=L.getParameter(L.UNPACK_SKIP_ROWS),jn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,at),L.pixelStorei(L.UNPACK_SKIP_IMAGES,st);const kt=E.isDataArrayTexture||E.isData3DTexture,Pn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){const Xt=De.get(E),rn=De.get(W),pn=De.get(Xt.__renderTarget),lr=De.get(rn.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,pn.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let Fn=0;Fn<tt;Fn++)kt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.get(E).__webglTexture,q,st+Fn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.get(W).__webglTexture,ze,jt+Fn)),L.blitFramebuffer(pt,at,Ke,et,bt,Tt,Ke,et,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||De.has(E)){const Xt=De.get(E),rn=De.get(W);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Jr),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,hs);for(let pn=0;pn<tt;pn++)kt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,q,st+pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xt.__webglTexture,q),Pn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,ze,jt+pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,ze),q!==0?L.blitFramebuffer(pt,at,Ke,et,bt,Tt,Ke,et,L.COLOR_BUFFER_BIT,L.NEAREST):Pn?L.copyTexSubImage3D(en,ze,bt,Tt,jt+pn,pt,at,Ke,et):L.copyTexSubImage2D(en,ze,bt,Tt,pt,at,Ke,et);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Pn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(en,ze,bt,Tt,jt,Ke,et,tt,Et,ht,Bt.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(en,ze,bt,Tt,jt,Ke,et,tt,Et,Bt.data):L.texSubImage3D(en,ze,bt,Tt,jt,Ke,et,tt,Et,ht,Bt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ze,bt,Tt,Ke,et,Et,ht,Bt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ze,bt,Tt,Bt.width,Bt.height,Et,Bt.data):L.texSubImage2D(L.TEXTURE_2D,ze,bt,Tt,Ke,et,Et,ht,Bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,jn),ze===0&&W.generateMipmaps&&L.generateMipmap(en),Z.unbindTexture()},this.copyTextureToTexture3D=function(E,W,oe=null,ae=null,q=0){return E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,E=arguments[2],W=arguments[3],q=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,oe,ae,q)},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&S.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),Z.unbindTexture()},this.resetState=function(){C=0,I=0,N=null,Z.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}const au={type:"change"},Dc={type:"start"},Sd={type:"end"},Lo=new qr,lu=new Hi,fx=Math.cos(70*Gt.DEG2RAD),on=new A,Ln=2*Math.PI,Ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qa=1e-6;class px extends Rm{constructor(e,t=null){super(e,t),this.state=Ot.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new di,this._lastTargetPosition=new A,this._quat=new di().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fh,this._sphericalDelta=new Fh,this._scale=1,this._panOffset=new A,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new A,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=bx.bind(this),this._onMouseWheel=yx.bind(this),this._onKeyDown=Mx.bind(this),this._onTouchStart=Sx.bind(this),this._onTouchMove=wx.bind(this),this._onMouseDown=vx.bind(this),this._onMouseMove=xx.bind(this),this._interceptControlDown=Tx.bind(this),this._interceptControlUp=Ex.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(au),this.update(),this.state=Ot.NONE}update(e=null){const t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=on.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lo.origin.copy(this.object.position),Lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lo.direction))<fx?this.object.lookAt(this.target):(lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lo.intersectPlane(lu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qa||this._lastTargetPosition.distanceToSquared(this.target)>Qa?(this.dispatchEvent(au),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;on.copy(s).sub(this.target);let r=on.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function mx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _x(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sd),this.state=Ot.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function vx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ot.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ot.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ot.PAN}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(Dc)}function xx(i){switch(this.state){case Ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ot.NONE||(i.preventDefault(),this.dispatchEvent(Dc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sd))}function Mx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ot.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ot.TOUCH_PAN;break;default:this.state=Ot.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ot.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ot.TOUCH_DOLLY_ROTATE;break;default:this.state=Ot.NONE}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(Dc)}function wx(i){switch(this._trackPointer(i),this.state){case Ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ot.NONE}}function bx(i){this.enabled!==!1&&i.preventDefault()}function Tx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ex(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ax(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Vt;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=cu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=cu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function cu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new fn(o,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function hu(i,e){if(e===uf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ql||e===Gu){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ql)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Cx extends rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dx(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Hx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new Yx(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Ar.extractUrlBase(e);o=Ar.resolveURL(c,this.path)}else o=Ar.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new md(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wd){try{o[St.KHR_BINARY_GLTF]=new Kx(e)}catch(u){s&&s(u);return}r=JSON.parse(o[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new ay(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case St.KHR_MATERIALS_UNLIT:o[u]=new Lx;break;case St.KHR_DRACO_MESH_COMPRESSION:o[u]=new Zx(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:o[u]=new jx;break;case St.KHR_MESH_QUANTIZATION:o[u]=new $x;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Rx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Px{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],An);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Jl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kr(h),c.distance=u;break;case"spot":c=new gd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Lx{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return Xn}extendParams(e,t,n){const s=[];e.color=new ne(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}}class Ix{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Dx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}}class Nx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ux{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Fx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ne(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Ox{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Bx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ne().setRGB(a[0],a[1],a[2],An),Promise.all(r)}}class kx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class zx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ne().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(r)}}class Hx{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Gx{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Vx{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Wx{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Xx{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class qx{constructor(e){this.name=St.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class Yx{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new _t,p=new A,m=new di,b=new A(1,1,1),y=new yr(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,_.compose(p,m,b));for(const v in l)if(v==="_COLOR_0"){const R=l[v];y.instanceColor=new Kl(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);zt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const wd="glTF",vr=12,uu={JSON:1313821514,BIN:5130562};class Kx{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,vr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-vr,r=new DataView(e,vr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===uu.JSON){const c=new Uint8Array(e,vr+o,a);this.content=n.decode(c)}else if(l===uu.BIN){const c=vr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=tc[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=tc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=zs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},a,c,An,d)})})}}class jx{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class $x{constructor(){this.name=St.KHR_MESH_QUANTIZATION}}class bd extends Yr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,b=1-p,y=m-d+u;for(let v=0;v!==a;v++){const R=o[_+v+a],C=o[_+v+l]*h,I=o[g+v+a],N=o[g+v]*h;r[v]=b*R+y*C+p*I+m*N}return r}}const Jx=new di;class Qx extends bd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Jx.fromArray(r).normalize().toArray(r),r}}const Wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},du={9728:Jt,9729:Nn,9984:Iu,9985:Oo,9986:xr,9987:hi},fu={33071:Ci,33648:Xo,10497:Gn},el={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:Lr,STEP:Pr},tl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ie({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Qi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function iy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(i){let e;const t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nl(t.attributes):e=i.indices+":"+nl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+nl(i.targets[n]);return e}function nl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const oy=new _t;class ay{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new aa(this.options.manager):this.textureLoader=new _m(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new md(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Qi(r,a,s),Ti(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Ar.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=el[s.type],a=zs[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new fn(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=el[s.type],c=zs[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,p;if(f&&f!==u){const m=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let y=t.cache.get(b);y||(_=new c(a,m*f,s.count*f/h),y=new hp(_,f/h),t.cache.add(b,y)),p=new xc(y,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),p=new fn(_,l,g);if(s.sparse!==void 0){const m=el.SCALAR,b=zs[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new b(o[1],y,s.sparse.count*m),C=new c(o[2],v,s.sparse.count*l);a!==null&&(p=new fn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let I=0,N=R.length;I<N;I++){const T=R[I];if(p.setX(T,C[I*l]),l>=2&&p.setY(T,C[I*l+1]),l>=3&&p.setZ(T,C[I*l+2]),l>=4&&p.setW(T,C[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=du[d.magFilter]||Nn,h.minFilter=du[d.minFilter]||hi,h.wrapS=fu[d.wrapS]||Gn,h.wrapT=fu[d.wrapT]||Gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==Nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const p=new cn(_);p.needsUpdate=!0,d(p)}),t.load(Ar.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ti(u,o),u.userData.mimeType=o.mimeType||ry(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new nd,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new wc,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ie}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){const u=s[St.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],An),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Lt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=an);const h=r.alphaMode||tl.OPAQUE;if(h===tl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===tl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xn){const u=r.emissiveFactor;a.emissive=new ne().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&o!==Xn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&Qi(s,u,r),u})}createUniqueName(e){const t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pu(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=sy(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=pu(new Vt,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?ty(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],p=o[f];let m;const b=c[f];if(p.mode===Wn.TRIANGLES||p.mode===Wn.TRIANGLE_STRIP||p.mode===Wn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new dp(_,b):new ie(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Wn.TRIANGLE_STRIP?m.geometry=hu(m.geometry,Gu):p.mode===Wn.TRIANGLE_FAN&&(m.geometry=hu(m.geometry,ql));else if(p.mode===Wn.LINES)m=new td(_,b);else if(p.mode===Wn.LINE_STRIP)m=new bc(_,b);else if(p.mode===Wn.LINE_LOOP)m=new _p(_,b);else if(p.mode===Wn.POINTS)m=new vp(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&iy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ti(m,r),p.extensions&&Qi(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Qi(s,u[0],r),u[0];const d=new lt;r.extensions&&Qi(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new En(Gt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Zr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new _t;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mc(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let b=0,y=d.length;b<y;b++){const v=d[b],R=f[b],C=g[b],I=_[b],N=p[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const T=n._createAnimationTracks(v,R,C,I,N);if(T)for(let x=0;x<T.length;x++)m.push(T[x])}return new am(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,oy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ed:c.length>1?h=new lt:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ti(h,r),r.extensions&&Qi(n,h,r),r.matrix!==void 0){const u=new _t;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new lt;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&Qi(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Yn||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];zi[r.path]===zi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(zi[r.path]){case zi.weights:c=Js;break;case zi.rotation:c=Qs;break;case zi.position:case zi.scale:c=er;break;default:switch(n.itemSize){case 1:c=Js;break;case 2:case 3:default:c=er;break}break}const h=s.interpolation!==void 0?ey[s.interpolation]:Lr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+zi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Qs?Qx:bd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ly(i,e,t){const n=e.attributes,s=new Di;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){const h=nc(zs[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=nc(zs[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new fi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function pu(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=tc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ct.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),Ti(i,e),ly(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ny(i,e.targets,t):i})}const Br=[{name:"West Avenue",xMin:-65.5,xMax:-50.5,zMin:-295,zMax:126},{name:"East Avenue",xMin:50.5,xMax:65.5,zMin:-295,zMax:126},{name:"North Cross",xMin:-140,xMax:140,zMin:-257.5,zMax:-242.5},{name:"Mid Cross",xMin:-140,xMax:140,zMin:-137.5,zMax:-122.5},{name:"South Cross",xMin:-140,xMax:140,zMin:68.5,zMax:83.5},{name:"Outer Blvd",xMin:-200,xMax:200,zMin:127,zMax:145}],Vi=[{id:"ST01",name:"Trạm 01 · Cổng Chính KTX Khu B",x:-44,z:106,yaw:0,docks:8},{id:"ST02",name:"Trạm 02 · Cụm BA (Sảnh Mint BA1–2)",x:-69.5,z:58,yaw:Math.PI*.5,docks:8},{id:"ST03",name:"Trạm 03 · Cụm BB (Sảnh BB1–BB2)",x:69.5,z:54,yaw:-Math.PI*.5,docks:8},{id:"ST04",name:"Trạm 04 · Sân Khấu Đa Năng ĐHQG",x:-44.5,z:-58,yaw:Math.PI*.5,docks:10},{id:"ST05",name:"Trạm 05 · Sân Thể Thao & B5",x:69.5,z:-76,yaw:-Math.PI*.5,docks:8},{id:"ST06",name:"Trạm 06 · Công Viên Cột Cờ (Nam)",x:-44.5,z:-148,yaw:Math.PI*.5,docks:8},{id:"ST07",name:"Trạm 07 · Cụm BC (Hành lang C1–C4)",x:-69.5,z:-190,yaw:Math.PI*.5,docks:8},{id:"ST08",name:"Trạm 08 · Cụm BD (Tháp Cyan D02)",x:69.5,z:-162,yaw:-Math.PI*.5,docks:8},{id:"ST09",name:"Trạm 09 · Quảng Trường Ngôi Sao",x:-24,z:-264,yaw:0,docks:10},{id:"ST10",name:"Trạm 10 · Hồ Bán Nguyệt & Cụm BE",x:24,z:-298,yaw:Math.PI,docks:10}],kr=[{id:"cycle",key:"1",label:"🚴 Đạp xe",mode:"bike",x:-54,y:0,z:96,yaw:0},{id:"stage",key:"2",label:"🎭 Sân Khấu",mode:"orbit",pos:[0,6.8,-36],target:[0,4.8,-86]},{id:"cotco",key:"3",label:"🏛 Cột Cờ",mode:"orbit",pos:[50,52,-120],target:[-2,4,-192]},{id:"congchinh",key:"4",label:"📸 Cổng Chính",mode:"orbit",pos:[0,48,206],target:[0,8,-110]},{id:"starbe",key:"5",label:"⭐ Hồ Bán Nguyệt",mode:"orbit",pos:[40,22,-254],target:[0,9,-330]},{id:"sports",key:"6",label:"🏟 Thể Thao",mode:"orbit",pos:[58,44,24],target:[0,2,-32]}],cy=".webp";function Nc(i){return`./textures/${i}${cy}`}function Td(i){return`./models/${i}.glb`}function is(i){const e=Math.max(-1,Math.min(1,(i+324)/28));return .56+2.05*(1-e*e)}function ic(i){const e=Math.abs(i+324);return 3.8+5.8*Math.exp(-(e*e)/(12.5*12.5))}class hy extends vc{constructor(){super();const e=new ut;e.deleteAttribute("uv");const t=new Ie({side:gn}),n=new Ie,s=new Kr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ie(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ie(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new ie(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new ie(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ie(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new ie(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new ie(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new ie(e,Es(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new ie(e,Es(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new ie(e,Es(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new ie(e,Es(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new ie(e,Es(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new ie(e,Es(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Es(i){const e=new Xn;return e.color.setScalar(i),e}const rt={day:{sunDir:new A(.46,.76,.45).normalize(),sunColor:new ne("#fff4df"),sunIntensity:2.75,hemiSky:new ne("#9ed2ff"),hemiGround:new ne("#5a534a"),hemiIntensity:.56,fillColor:new ne("#96c2f5"),fillIntensity:.28,envIntensity:.26,fogColor:new ne("#c8dff2"),fogDensity:.00118,skyZenith:new ne("#1962bd"),skyMid:new ne("#5faee8"),skyHorizon:new ne("#cde4f7"),skyGround:new ne("#93a9bd"),sunDiscColor:new ne("#fffbe8"),sunGlowColor:new ne("#ffe5ad"),sunGlowPower:14,sunDiscIntensity:1,cloudLight:new ne("#ffffff"),cloudShadow:new ne("#9bb6d1"),cloudCoverage:.44,cloudDensity:.74,starIntensity:0,ambientScale:1,exposure:1.02},sunset:{sunDir:new A(-.82,.2,-.53).normalize(),sunColor:new ne("#ff8e3c"),sunIntensity:2.3,hemiSky:new ne("#ff9f66"),hemiGround:new ne("#34263b"),hemiIntensity:.42,fillColor:new ne("#5d79be"),fillIntensity:.2,envIntensity:.24,fogColor:new ne("#d68b60"),fogDensity:.00138,skyZenith:new ne("#172b5e"),skyMid:new ne("#9c4c63"),skyHorizon:new ne("#ff883d"),skyGround:new ne("#473542"),sunDiscColor:new ne("#fff0b8"),sunGlowColor:new ne("#ff6b24"),sunGlowPower:7,sunDiscIntensity:1.35,cloudLight:new ne("#ffba72"),cloudShadow:new ne("#523d5e"),cloudCoverage:.5,cloudDensity:.78,starIntensity:.1,ambientScale:.68,exposure:1},bluehour:{sunDir:new A(-.55,.26,-.79).normalize(),sunColor:new ne("#7ca6db"),sunIntensity:.38,hemiSky:new ne("#466ea8"),hemiGround:new ne("#182030"),hemiIntensity:.3,fillColor:new ne("#4d73ab"),fillIntensity:.14,envIntensity:.13,fogColor:new ne("#1b2e4d"),fogDensity:.00168,skyZenith:new ne("#0c1830"),skyMid:new ne("#1e385c"),skyHorizon:new ne("#44648c"),skyGround:new ne("#141e2e"),sunDiscColor:new ne("#b6d2f2"),sunGlowColor:new ne("#5f86b8"),sunGlowPower:6.5,sunDiscIntensity:.1,cloudLight:new ne("#5a799e"),cloudShadow:new ne("#19283e"),cloudCoverage:.68,cloudDensity:.84,starIntensity:.22,ambientScale:.32,exposure:.94},night:{sunDir:new A(.48,.68,-.55).normalize(),sunColor:new ne("#6f91c7"),sunIntensity:.15,hemiSky:new ne("#162747"),hemiGround:new ne("#060910"),hemiIntensity:.12,fillColor:new ne("#1f365c"),fillIntensity:.05,envIntensity:.07,fogColor:new ne("#060d1c"),fogDensity:.00192,skyZenith:new ne("#02050e"),skyMid:new ne("#071024"),skyHorizon:new ne("#11203d"),skyGround:new ne("#050912"),sunDiscColor:new ne("#e8f2ff"),sunGlowColor:new ne("#4a6da6"),sunGlowPower:18,sunDiscIntensity:.68,cloudLight:new ne("#192a47"),cloudShadow:new ne("#070d1a"),cloudCoverage:.28,cloudDensity:.44,starIntensity:1,ambientScale:.12,exposure:.96}},uy=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,dy=`
  precision highp float;

  varying vec3 vWorldDir;

  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSkyGround;
  uniform vec3 uFogColor;
  uniform vec3 uSunDiscColor;
  uniform vec3 uSunGlowColor;
  uniform float uSunGlowPower;
  uniform float uSunDiscIntensity;
  uniform vec3 uCloudLight;
  uniform vec3 uCloudShadow;
  uniform float uCloudCoverage;
  uniform float uCloudDensity;
  uniform float uStarIntensity;
  uniform float uRainBlend;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.03 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }

  float cloudField(vec2 uv, float coverage) {
    float n1 = fbm(uv);
    float n2 = fbm(uv * 2.15 + vec2(4.2, -2.7));
    float combined = n1 * 0.68 + n2 * 0.32;
    float threshold = 1.0 - coverage;
    return smoothstep(threshold - 0.16, threshold + 0.24, combined);
  }

  vec3 computeStars(vec3 dir) {
    if (uStarIntensity <= 0.005 || dir.y < 0.02) return vec3(0.0);
    vec3 scaled = dir * 230.0;
    vec3 cell = floor(scaled);
    vec3 local = fract(scaled) - 0.5;

    float rnd = hash31(cell);
    if (rnd < 0.962) return vec3(0.0);

    vec3 offset = vec3(
      hash31(cell + 13.7),
      hash31(cell + 29.3),
      hash31(cell + 51.1)
    ) - 0.5;
    float dist = length(local - offset * 0.55);
    float core = 1.0 - smoothstep(0.02, 0.24, dist);

    float twinkleFreq = 1.8 + hash31(cell + 71.9) * 4.4;
    float twinklePhase = hash31(cell + 97.3) * 62.8318;
    float twinkle = 0.62 + 0.38 * sin(uTime * twinkleFreq + twinklePhase);

    float mag = smoothstep(0.962, 1.0, rnd);
    float brightness = core * twinkle * (0.45 + 0.95 * mag);

    float temp = hash31(cell + 113.5);
    vec3 starTint = mix(vec3(0.76, 0.87, 1.0), vec3(1.0, 0.92, 0.78), temp);
    return starTint * brightness * uStarIntensity * smoothstep(0.02, 0.26, dir.y);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    vec3 sunDir = normalize(uSunDir);

    // Base atmospheric vertical gradient
    float h = clamp(dir.y, 0.0, 1.0);
    vec3 skyCol = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.34, h));
    skyCol = mix(skyCol, uSkyZenith, pow(max(smoothstep(0.16, 1.0, h), 0.0001), 0.78));

    // Subtle rainstorm overcast desaturation/darkening of sky backdrop
    vec3 stormSky = mix(uFogColor * 0.82, uSkyZenith * 0.52 + vec3(0.07, 0.09, 0.12), smoothstep(0.0, 0.7, h));
    skyCol = mix(skyCol, stormSky, uRainBlend * 0.68);

    // Solar / Lunar Mie aureole & disc
    float sunCos = max(dot(dir, sunDir), 0.0001);
    float overcastVeil = 1.0 - uRainBlend * 0.82;
    float aureole = pow(sunCos, uSunGlowPower) * 0.42 + pow(sunCos, 88.0) * 0.55;
    skyCol += uSunGlowColor * aureole * (0.5 + 0.5 * uSunDiscIntensity) * overcastVeil * smoothstep(-0.08, 0.12, dir.y);

    float disc = smoothstep(0.9991, 0.99968, sunCos) * uSunDiscIntensity * overcastVeil;
    skyCol += uSunDiscColor * disc * 2.2;

    // Procedural multi-layered clouds
    float cloudAlpha = 0.0;
    if (dir.y > 0.005) {
      float invElev = 1.0 / (dir.y + 0.16);
      vec2 wind = vec2(uTime * 0.009, uTime * 0.0045) * (1.0 + uRainBlend * 0.9);
      vec2 uvMain = dir.xz * invElev * 0.68 + wind;
      vec2 uvHigh = dir.xz / (dir.y + 0.28) * 1.35 - wind * 0.65;

      float effCoverage = mix(uCloudCoverage, 0.88, uRainBlend);
      float cMain = cloudField(uvMain, effCoverage);
      float cHigh = cloudField(uvHigh, effCoverage * 0.78) * 0.45;
      float cTotal = clamp(cMain + cHigh * (1.0 - cMain * 0.65), 0.0, 1.0);

      // Directional self-shadowing toward sun
      float cShadowSample = cloudField(uvMain + sunDir.xz * 0.11, effCoverage);
      float lit = clamp(1.0 - (cShadowSample - cMain) * 1.45, 0.12, 1.0);
      float silverLining = pow(sunCos, 10.0) * (1.0 - cMain * 0.6) * 0.55 * overcastVeil;

      vec3 cLightCol = mix(uCloudLight, uFogColor * 0.76, uRainBlend * 0.65);
      vec3 cDarkCol = mix(uCloudShadow, uFogColor * 0.36, uRainBlend * 0.72);
      vec3 cloudColor = mix(cDarkCol, cLightCol, lit) + uSunGlowColor * silverLining;

      float horizonMask = smoothstep(0.01, 0.22, dir.y);
      cloudAlpha = cTotal * mix(uCloudDensity, 0.92, uRainBlend) * horizonMask;
      skyCol = mix(skyCol, cloudColor, cloudAlpha);
    }

    // Twinkling stars in night sky (occluded by clouds and rain)
    vec3 stars = computeStars(dir);
    skyCol += stars * (1.0 - cloudAlpha * 0.92) * (1.0 - uRainBlend * 0.85);

    // Horizon haze belt matching scene.fog seamlessly
    float horizonBand = exp(-abs(dir.y) * mix(10.5, 6.2, uRainBlend));
    skyCol = mix(skyCol, uFogColor, horizonBand * mix(0.62, 0.88, uRainBlend));

    // Below horizon ground skirt
    if (dir.y < 0.0) {
      float below = smoothstep(0.0, 0.22, -dir.y);
      skyCol = mix(skyCol, mix(uSkyGround, uFogColor * 0.72, 0.45), below);
    }

    gl_FragColor = vec4(skyCol, 1.0);
  }
`,fy=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,py=`
  precision highp float;

  varying vec3 vWorldPos;

  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyHorizon;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uAmbientScale;
  uniform float uRainStrength;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 41.3);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Computes normal perturbation & visual highlight for staggered expanding raindrop rings
  vec3 rainRings(vec2 xz, float scale, float speed, float seedOffset) {
    vec2 p = xz * scale;
    vec2 cell = floor(p);
    vec2 f = fract(p);

    vec2 grad = vec2(0.0);
    float highlight = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 neighbor = cell + vec2(float(i), float(j));
        vec2 rnd = hash22(neighbor + seedOffset);
        float cycle = fract(uTime * speed + rnd.x * 6.37);
        vec2 center = vec2(float(i), float(j)) + 0.18 + rnd * 0.64;
        vec2 delta = f - center;
        float dist = length(delta);

        float radius = cycle * 0.62;
        float ringDist = dist - radius;
        float width = 0.055;
        float envelope = exp(-(ringDist * ringDist) / (width * width)) * (1.0 - cycle) * smoothstep(0.0, 0.08, cycle);
        float wave = sin(ringDist * 42.0) * envelope;

        vec2 dir = delta / max(dist, 0.001);
        grad += dir * wave * 0.34;
        highlight += max(0.0, envelope * (1.0 - abs(ringDist) * 14.0));
      }
    }
    return vec3(grad, clamp(highlight, 0.0, 1.0));
  }

  void main() {
    vec2 xz = vWorldPos.xz;
    vec2 flow = vec2(0.32, 0.58) * uTime;

    // Multi-directional storm runoff wave ripples
    float w1 = sin(xz.x * 0.78 + xz.y * 0.52 - uTime * 2.1);
    float w2 = cos(xz.x * 1.35 - xz.y * 0.96 - uTime * 2.8);
    float w3 = sin(xz.x * 2.40 + xz.y * 2.10 - uTime * 3.9);
    float siltA = noise2(xz * 0.14 - flow * 0.25);
    float siltB = noise2(xz * 0.42 - flow * 0.52 + vec2(5.1, -3.4));

    vec2 waveGrad = vec2(
      0.045 * cos(xz.x * 0.78 + xz.y * 0.52 - uTime * 2.1)
      - 0.035 * sin(xz.x * 1.35 - xz.y * 0.96 - uTime * 2.8)
      + 0.024 * cos(xz.x * 2.40 + xz.y * 2.10 - uTime * 3.9),
      0.032 * cos(xz.x * 0.78 + xz.y * 0.52 - uTime * 2.1)
      + 0.028 * sin(xz.x * 1.35 - xz.y * 0.96 - uTime * 2.8)
      + 0.021 * cos(xz.x * 2.40 + xz.y * 2.10 - uTime * 3.9)
    );

    // Distance fade on high-frequency raindrop rings to prevent aliasing
    float camDist = length(cameraPosition - vWorldPos);
    float ringLod = 1.0 - smoothstep(45.0, 165.0, camDist);
    vec3 rings1 = rainRings(xz, 0.68, 0.85, 11.3);
    vec3 rings2 = rainRings(xz + vec2(7.3, 19.1), 1.18, 1.12, 47.9);
    vec2 ringGrad = (rings1.xy + rings2.xy * 0.75) * ringLod * uRainStrength;
    float ringRim = (rings1.z + rings2.z * 0.7) * ringLod * uRainStrength;

    vec3 N = normalize(vec3(-(waveGrad.x + ringGrad.x), 1.0, -(waveGrad.y + ringGrad.y)));
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // Turbid Saigon muddy-brown storm water albedo
    vec3 mudDark = vec3(0.18, 0.14, 0.09);
    vec3 mudMid  = vec3(0.31, 0.24, 0.15);
    vec3 mudSilt = vec3(0.39, 0.31, 0.20);
    float siltMix = clamp(siltA * 0.65 + siltB * 0.35 + (w1 + w2 + w3) * 0.04, 0.0, 1.0);
    vec3 baseWater = mix(mudDark, mudMid, smoothstep(0.18, 0.65, siltMix));
    baseWater = mix(baseWater, mudSilt, smoothstep(0.65, 0.95, siltMix) * 0.55);

    // Diffuse lighting on murky water body
    float ndl = max(dot(N, L), 0.0);
    vec3 waterBody = baseWater * (uAmbientScale * 0.65 + uSunColor * ndl * 0.42);

    // Schlick Fresnel sky reflection
    float ndv = max(dot(N, V), 0.0);
    float fresnel = 0.05 + 0.95 * pow(max(1.0 - ndv, 0.0001), 4.2);
    vec3 R = reflect(-V, N);
    float reflElev = clamp(R.y, 0.0001, 1.0);
    vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, pow(reflElev, 0.65));
    skyRefl = mix(skyRefl, uFogColor * 0.85, 0.32);

    // Sun / moon glints on choppy wave crests
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0001), 84.0) * (0.45 + 0.55 * uAmbientScale);
    vec3 specCol = uSunColor * spec * 1.15;

    // Subtle bright raindrop splash rings
    vec3 splashTint = mix(uSkyHorizon, vec3(0.85, 0.88, 0.92), 0.4) * (0.28 + 0.42 * uAmbientScale);

    vec3 color = mix(waterBody, skyRefl, fresnel * 0.86) + specCol + splashTint * ringRim * 0.42;

    // Exponential squared fog matching THREE.FogExp2
    float fogArg = camDist * uFogDensity;
    float fogFactor = 1.0 - exp(-(fogArg * fogArg));
    color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

    // Slightly more translucent looking straight down, opaque reflective at grazing angles
    float alpha = mix(0.84, 0.96, fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;function my(i,e,t){e&&(e.toneMapping=lc,e.toneMappingExposure=rt.day.exposure,e.shadowMap.enabled=!0,e.shadowMap.type=Tu,e.outputColorSpace=Lt);let n=null;if(e){const S=new Ql(e);S.compileEquirectangularShader();const M=new hy;n=S.fromScene(M,.04),i.environment=n.texture,"environmentIntensity"in i&&(i.environmentIntensity=rt.day.envIntensity),M.dispose(),S.dispose()}const s=new _c(rt.day.fogColor.getHex(),rt.day.fogDensity);i.fog=s;const r=new Jl(rt.day.sunColor.getHex(),rt.day.sunIntensity);r.name="PrimarySunLight",r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.left=-140,r.shadow.camera.right=140,r.shadow.camera.top=140,r.shadow.camera.bottom=-140,r.shadow.camera.near=10,r.shadow.camera.far=520,r.shadow.bias=-4e-4,r.shadow.normalBias=.04,r.shadow.camera.updateProjectionMatrix(),r.position.copy(rt.day.sunDir).multiplyScalar(220),r.target.position.set(0,0,0),i.add(r),i.add(r.target);const o=new fm(rt.day.hemiSky.getHex(),rt.day.hemiGround.getHex(),rt.day.hemiIntensity);o.name="SkyHemisphereLight",i.add(o);const a=new Jl(rt.day.fillColor.getHex(),rt.day.fillIntensity);a.name="SkyBounceFillLight",a.castShadow=!1,a.position.set(-120,90,-120),i.add(a);const l=new Hn(950,32,20),c={uTime:{value:0},uSunDir:{value:rt.day.sunDir.clone()},uSkyZenith:{value:rt.day.skyZenith.clone()},uSkyMid:{value:rt.day.skyMid.clone()},uSkyHorizon:{value:rt.day.skyHorizon.clone()},uSkyGround:{value:rt.day.skyGround.clone()},uFogColor:{value:rt.day.fogColor.clone()},uSunDiscColor:{value:rt.day.sunDiscColor.clone()},uSunGlowColor:{value:rt.day.sunGlowColor.clone()},uSunGlowPower:{value:rt.day.sunGlowPower},uSunDiscIntensity:{value:rt.day.sunDiscIntensity},uCloudLight:{value:rt.day.cloudLight.clone()},uCloudShadow:{value:rt.day.cloudShadow.clone()},uCloudCoverage:{value:rt.day.cloudCoverage},uCloudDensity:{value:rt.day.cloudDensity},uStarIntensity:{value:rt.day.starIntensity},uRainBlend:{value:0}},h=new ln({vertexShader:uy,fragmentShader:dy,uniforms:c,side:gn,depthWrite:!1,fog:!1}),u=new ie(l,h);u.name="ProceduralSkyDome",u.frustumCulled=!1,u.renderOrder=-1e3,i.add(u);const d=1200,f=116,g=44,_=3.8,p=1.9,m=new Float32Array(d*2*3),b=new Float32Array(d*2*3),y=new Float32Array(d),v=new Float32Array(d),R=new Float32Array(d),C=new Float32Array(d),I=new Float32Array(d);for(let S=0;S<d;S++){y[S]=(Math.random()-.5)*f,v[S]=Math.random()*g,R[S]=(Math.random()-.5)*f,C[S]=25+Math.random()*11,I[S]=1.05+Math.random()*.85;const M=S*6;b[M]=.55,b[M+1]=.62,b[M+2]=.72,b[M+3]=.9,b[M+4]=.95,b[M+5]=1}const N=new Vt,T=new fn(m,3);T.setUsage(Sf),N.setAttribute("position",T),N.setAttribute("color",new fn(b,3));const x=new wc({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),P=new td(N,x);P.name="SaigonMonsoonRain",P.frustumCulled=!1,P.visible=!1,i.add(P);const H=1,G=new nn(900,900,1,1);G.rotateX(-Math.PI/2);const V={uTime:{value:0},uSunDir:{value:rt.day.sunDir.clone()},uSunColor:{value:rt.day.sunColor.clone()},uSkyZenith:{value:rt.day.skyZenith.clone()},uSkyHorizon:{value:rt.day.skyHorizon.clone()},uFogColor:{value:rt.day.fogColor.clone()},uFogDensity:{value:rt.day.fogDensity},uAmbientScale:{value:rt.day.ambientScale},uRainStrength:{value:1}},$=new ln({vertexShader:fy,fragmentShader:py,uniforms:V,transparent:!0,depthWrite:!1}),Q=new ie(G,$);Q.name="SaigonFloodWater",Q.position.set(0,H,-80),Q.castShadow=!1,Q.receiveShadow=!1,Q.visible=!1,Q.renderOrder=2,i.add(Q);const X={timeOfDay:"day",weather:"dry",exposure:rt.day.exposure,wetness:0,rainBlend:0,floodLevel:0},U={sunDir:rt.day.sunDir.clone(),sunColor:rt.day.sunColor.clone(),sunIntensity:rt.day.sunIntensity,hemiSky:rt.day.hemiSky.clone(),hemiGround:rt.day.hemiGround.clone(),hemiIntensity:rt.day.hemiIntensity,fillColor:rt.day.fillColor.clone(),fillIntensity:rt.day.fillIntensity,envIntensity:rt.day.envIntensity,fogColor:rt.day.fogColor.clone(),fogDensity:rt.day.fogDensity,skyZenith:rt.day.skyZenith.clone(),skyMid:rt.day.skyMid.clone(),skyHorizon:rt.day.skyHorizon.clone(),skyGround:rt.day.skyGround.clone(),sunDiscColor:rt.day.sunDiscColor.clone(),sunGlowColor:rt.day.sunGlowColor.clone(),sunGlowPower:rt.day.sunGlowPower,sunDiscIntensity:rt.day.sunDiscIntensity,cloudLight:rt.day.cloudLight.clone(),cloudShadow:rt.day.cloudShadow.clone(),cloudCoverage:rt.day.cloudCoverage,cloudDensity:rt.day.cloudDensity,starIntensity:rt.day.starIntensity,ambientScale:rt.day.ambientScale},Me=new ne("#4a5869"),we=new ne,Ne=new ne,Ge=new A;let We=rt.day,ce=0,Se=0,ee=!1,ue=0,Re=-1;const Ue=new Set;function le(S=!1){if(!S&&Math.abs(X.wetness-Re)<.005)return;Re=X.wetness;const M={weather:X.weather,wetness:X.wetness,isRaining:X.weather==="rain"||X.weather==="flood",isFlooded:X.weather==="flood",floodLevel:X.floodLevel,asphaltRoughnessScale:1-.72*X.wetness,envMapBoost:1+.85*X.wetness};i.userData.wetness=X.wetness,i.userData.weather=X.weather,i.userData.asphaltRoughnessScale=M.asphaltRoughnessScale;for(const D of Ue)try{D(M)}catch(B){console.warn("[environment] weather callback error:",B)}}function Oe(){const S=X.rainBlend,M=X.timeOfDay==="night"?.25:.56;if(Me.set(X.timeOfDay==="night"?"#09101c":"#4d5d70"),we.copy(U.fogColor).lerp(Me,S*.62),s.color.copy(we),s.density=U.fogDensity+S*.00125,Ne.copy(U.sunColor).lerp(Me,S*.35),r.color.copy(Ne),r.intensity=U.sunIntensity*(1-M*S),o.color.copy(U.hemiSky).lerp(Me,S*.45),o.groundColor.copy(U.hemiGround),o.intensity=U.hemiIntensity*(1-.18*S),a.color.copy(U.fillColor),a.intensity=U.fillIntensity*(1-.3*S),a.position.set(-U.sunDir.x*160,85,-U.sunDir.z*160),"environmentIntensity"in i&&(i.environmentIntensity=U.envIntensity*(1+.15*X.wetness)),c.uSunDir.value.copy(U.sunDir),c.uSkyZenith.value.copy(U.skyZenith),c.uSkyMid.value.copy(U.skyMid),c.uSkyHorizon.value.copy(U.skyHorizon),c.uSkyGround.value.copy(U.skyGround),c.uFogColor.value.copy(we),c.uSunDiscColor.value.copy(U.sunDiscColor),c.uSunGlowColor.value.copy(U.sunGlowColor),c.uSunGlowPower.value=U.sunGlowPower,c.uSunDiscIntensity.value=U.sunDiscIntensity,c.uCloudLight.value.copy(U.cloudLight),c.uCloudShadow.value.copy(U.cloudShadow),c.uCloudCoverage.value=U.cloudCoverage,c.uCloudDensity.value=U.cloudDensity,c.uStarIntensity.value=U.starIntensity,c.uRainBlend.value=S,V.uSunDir.value.copy(U.sunDir),V.uSunColor.value.copy(Ne),V.uSkyZenith.value.copy(U.skyZenith),V.uSkyHorizon.value.copy(U.skyHorizon),V.uFogColor.value.copy(we),V.uFogDensity.value=s.density,V.uAmbientScale.value=U.ambientScale*(1-.25*S),V.uRainStrength.value=Math.max(.25,S),P.visible=S>.015,P.visible){const D=X.timeOfDay==="night"?.34:.44;x.opacity=S*D}}function te(S){U.sunDir.copy(S.sunDir),U.sunColor.copy(S.sunColor),U.sunIntensity=S.sunIntensity,U.hemiSky.copy(S.hemiSky),U.hemiGround.copy(S.hemiGround),U.hemiIntensity=S.hemiIntensity,U.fillColor.copy(S.fillColor),U.fillIntensity=S.fillIntensity,U.envIntensity=S.envIntensity,U.fogColor.copy(S.fogColor),U.fogDensity=S.fogDensity,U.skyZenith.copy(S.skyZenith),U.skyMid.copy(S.skyMid),U.skyHorizon.copy(S.skyHorizon),U.skyGround.copy(S.skyGround),U.sunDiscColor.copy(S.sunDiscColor),U.sunGlowColor.copy(S.sunGlowColor),U.sunGlowPower=S.sunGlowPower,U.sunDiscIntensity=S.sunDiscIntensity,U.cloudLight.copy(S.cloudLight),U.cloudShadow.copy(S.cloudShadow),U.cloudCoverage=S.cloudCoverage,U.cloudDensity=S.cloudDensity,U.starIntensity=S.starIntensity,U.ambientScale=S.ambientScale}function _e(S,M=!1){const D=typeof S=="string"?S.toLowerCase():"",B=rt[D];B&&(X.timeOfDay=D,We=B,ee||(X.exposure=B.exposure,e&&(e.toneMappingExposure=X.exposure)),M&&te(B),Oe())}function L(S,M=!1){const D=typeof S=="string"?S.toLowerCase():"";if(D!=="dry"&&D!=="rain"&&D!=="flood")return;X.weather=D;const B=D==="rain"||D==="flood",O=D==="flood";ce=B?1:0,Se=B?1:0,M&&(X.rainBlend=ce,X.wetness=Se),Q.visible=O,Q.position.y=H,X.floodLevel=O?H:0,Oe(),le(!0)}function Ve(S){const M=Number(S);if(!Number.isFinite(M))return;const D=Math.max(.25,Math.min(2.5,M));ee=!0,X.exposure=D,e&&(e.toneMappingExposure=D)}function ge(S){return typeof S!="function"?()=>{}:(Ue.add(S),S({weather:X.weather,wetness:X.wetness,isRaining:X.weather==="rain"||X.weather==="flood",isFlooded:X.weather==="flood",floodLevel:X.floodLevel,asphaltRoughnessScale:1-.72*X.wetness,envMapBoost:1+.85*X.wetness}),()=>Ue.delete(S))}function ke(S,M,D,B){if(!P.visible)return;const O=f*.5,w=Math.max(0,D-4),K=w+g,J=_*.048,xe=p*.048,Ze=T.array;for(let de=0;de<d;de++){let He=y[de]+_*S,$e=v[de]-C[de]*S,ot=R[de]+p*S;$e<0&&($e+=g),He>O?He-=f:He<-O&&(He+=f),ot>O?ot-=f:ot<-O&&(ot+=f),y[de]=He,v[de]=$e,R[de]=ot;const qe=M+((He-M)%f+f+O)%f-O,Le=B+((ot-B)%f+f+O)%f-O,fe=Math.min(K,w+$e),Ce=I[de],F=de*6;Ze[F]=qe-J*Ce,Ze[F+1]=fe+Ce,Ze[F+2]=Le-xe*Ce,Ze[F+3]=qe,Ze[F+4]=fe,Ze[F+5]=Le}T.needsUpdate=!0}function Z(S,M,D){const B=Math.min(Math.max(Number.isFinite(S)?S:.016,.001),.1);ue=Number.isFinite(M)?M:ue+B;const O=1-Math.exp(-B*4.8),w=1-Math.exp(-B*3.5);U.sunDir.lerp(We.sunDir,O).normalize(),U.sunColor.lerp(We.sunColor,O),U.sunIntensity=Gt.lerp(U.sunIntensity,We.sunIntensity,O),U.hemiSky.lerp(We.hemiSky,O),U.hemiGround.lerp(We.hemiGround,O),U.hemiIntensity=Gt.lerp(U.hemiIntensity,We.hemiIntensity,O),U.fillColor.lerp(We.fillColor,O),U.fillIntensity=Gt.lerp(U.fillIntensity,We.fillIntensity,O),U.envIntensity=Gt.lerp(U.envIntensity,We.envIntensity,O),U.fogColor.lerp(We.fogColor,O),U.fogDensity=Gt.lerp(U.fogDensity,We.fogDensity,O),U.skyZenith.lerp(We.skyZenith,O),U.skyMid.lerp(We.skyMid,O),U.skyHorizon.lerp(We.skyHorizon,O),U.skyGround.lerp(We.skyGround,O),U.sunDiscColor.lerp(We.sunDiscColor,O),U.sunGlowColor.lerp(We.sunGlowColor,O),U.sunGlowPower=Gt.lerp(U.sunGlowPower,We.sunGlowPower,O),U.sunDiscIntensity=Gt.lerp(U.sunDiscIntensity,We.sunDiscIntensity,O),U.cloudLight.lerp(We.cloudLight,O),U.cloudShadow.lerp(We.cloudShadow,O),U.cloudCoverage=Gt.lerp(U.cloudCoverage,We.cloudCoverage,O),U.cloudDensity=Gt.lerp(U.cloudDensity,We.cloudDensity,O),U.starIntensity=Gt.lerp(U.starIntensity,We.starIntensity,O),U.ambientScale=Gt.lerp(U.ambientScale,We.ambientScale,O),X.rainBlend=Gt.lerp(X.rainBlend,ce,w),X.wetness=Gt.lerp(X.wetness,Se,w),c.uTime.value=ue,V.uTime.value=ue,Oe(),le(!1),D&&Number.isFinite(D.x)&&Number.isFinite(D.z)?Ge.set(D.x,Number.isFinite(D.y)?D.y:0,D.z):t?Ge.copy(t.position):Ge.set(0,0,0),t?u.position.set(t.position.x,0,t.position.z):u.position.set(Ge.x,0,Ge.z);const K=Math.round(Ge.x/4)*4,J=Math.round(Ge.z/4)*4;r.target.position.set(K,0,J),r.position.set(K+U.sunDir.x*220,Math.max(24,U.sunDir.y*220),J+U.sunDir.z*220),r.target.updateMatrixWorld(),ke(B,Ge.x,Ge.y,Ge.z)}function Te(){return{timeOfDay:X.timeOfDay,weather:X.weather,exposure:X.exposure,wetness:X.wetness,rainBlend:X.rainBlend,floodLevel:X.floodLevel,isNight:X.timeOfDay==="night",isBlueHour:X.timeOfDay==="bluehour",streetLightsOn:X.timeOfDay==="night"||X.timeOfDay==="bluehour",isRaining:X.weather==="rain"||X.weather==="flood",isFlooded:X.weather==="flood",sunDirection:U.sunDir.clone()}}function De(){l.dispose(),h.dispose(),N.dispose(),x.dispose(),G.dispose(),$.dispose(),n&&(n.dispose(),n=null),Ue.clear()}return Oe(),le(!0),{setTimeOfDay:_e,setWeather:L,setExposure:Ve,update:Z,getState:Te,onWeatherChange:ge,setWetnessCallback:ge,dispose:De,sunLight:r,hemiLight:o,floodMesh:Q}}function gy(i,e=new aa){const t=new lt;t.name="Dormitories_BA_BE";const n=[],s=[],r=[],o=Le=>{const fe=e.load(Nc(Le));return fe.colorSpace=Lt,fe.anisotropy=16,fe.wrapS=Gn,fe.wrapT=Gn,fe},a=o("dorm_louver_albedo"),l=o("dorm_endwall_albedo"),c=o("dorm_bd2_cyan_albedo"),h=o("dorm_day_albedo"),u=o("dorm_night_emission"),d=(Le,fe,Ce,F=.72,se=.04)=>new Ie({color:new ne().setRGB(Le,fe,Ce,Lt),roughness:F,metalness:se}),f=(Le,fe,Ce,F=a,se=!0)=>{const k=new Ie({color:new ne().setRGB(Le,fe,Ce,Lt),map:F,roughness:.74,metalness:.04});return se&&(k.emissive=new ne(16777215),k.emissiveMap=u,k.emissiveIntensity=0,s.push(k)),k},g=f(.94,.95,.97,a,!0),_=f(.8,.85,.88,a,!0),p=f(.76,.82,.72,a,!0),m=f(.24,.78,.92,a,!0),b=f(.88,.24,.3,a,!0),y=f(.96,.9,.24,a,!0),v=f(.22,.58,.72,a,!0),R=f(.94,.95,.97,l,!1),C=f(.78,.83,.87,l,!1),I=f(.75,.81,.71,l,!1),N=f(.24,.78,.92,l,!1),T=f(.94,.9,.8,h,!0),x=new Ie({color:new ne(16777215),map:c,emissive:new ne(16777215),emissiveMap:u,emissiveIntensity:0,roughness:.7,metalness:.04});s.push(x);const P=d(.09,.3,.4,.56,.06),H=d(.09,.22,.48,.52,.08),G=d(.24,.22,.2,.62,.04),V=d(.62,.86,.84,.55,.05),$=d(.84,.74,.62,.64,.03),Q=d(.86,.76,.58,.66,.03),X=d(.92,.88,.2,.62,.04),U=d(.88,.62,.44,.74,.02),Me=d(.76,.36,.24,.78,.02),we=d(.5,.74,.9,.62,.12),Ne=d(.05,.42,.84,.5,.14),Ge=d(.92,.94,.96,.68,.03),We=d(.24,.27,.32,.5,.08),ce=d(.08,.62,.84,.36,.2),Se=d(.22,.26,.3,.38,.72),ee=d(.78,.79,.78,.86,.02),ue=d(.95,.96,.97,.76,.01),Re=new Ie({color:new ne().setRGB(.86,.89,.92,Lt),metalness:.88,roughness:.2}),Ue=new Ie({color:new ne().setRGB(.14,.24,.32,Lt),roughness:.16,metalness:.45,emissive:new ne().setRGB(1,.86,.58,Lt),emissiveIntensity:0});r.push(Ue);const le=(Le,fe,Ce,F,se,k,Y,me,ye=0,Ye=!0,z=!0)=>{const re=new ie(new ut(se,k,Y),me);return re.position.set(fe,Ce,F),ye!==0&&(re.rotation.y=ye),re.castShadow=Ye,re.receiveShadow=z,Le.add(re),re},Oe=(Le,fe,Ce,F)=>{const se=Le.attributes.uv,k=fe*4;for(let Y=0;Y<4;Y++)se.setXY(k+Y,se.getX(k+Y)*Ce,se.getY(k+Y)*F);se.needsUpdate=!0},te=(Le,fe,Ce,F,se,k,Y,me,ye,Ye,z=Ge,re=10,he=12)=>{const Pe=new ut(se,Y,k),Ee=Math.max(1,Math.round(Y/3.1)),Xe=Math.max(1,Math.round(se/3.1))/re,Qe=Ee/he,Fe=Ee/12;Oe(Pe,0,1,Fe),Oe(Pe,1,1,Fe),Oe(Pe,4,Xe,Qe),Oe(Pe,5,Xe,Qe);const Je=new ie(Pe,[Ye,Ye,z,z,ye,ye]);return Je.position.set(fe,Ce,F),me!==0&&(Je.rotation.y=me),Je.castShadow=!0,Je.receiveShadow=!0,Le.add(Je),Je},_e=new Ft(.76,.76,2.7,18),L=new Hn(.76,16,8,0,Math.PI*2,0,Math.PI*.5),Ve=new Ft(.2,.2,.22,10),ge=new ut(1.16,.56,.16),ke=new ut(.14,.14,1.85),Z=(Le,fe,Ce,F,se=0)=>{const k=new lt;k.position.set(fe,Ce,F),se!==0&&(k.rotation.y=se),Le.add(k),le(k,0,.1,0,8.6,.2,3.8,Me,0,!0,!0);for(const Y of[-2.6,0,2.6]){const me=new ie(_e,Re);me.position.set(Y,1.18,0),me.rotation.x=Math.PI*.5,me.castShadow=!0,me.receiveShadow=!0,k.add(me);for(const Ye of[-1,1]){const z=new ie(L,Re);z.position.set(Y,1.18,Ye*1.35),z.rotation.x=Ye>0?Math.PI*.5:-Math.PI*.5,z.scale.set(1,.42,1),z.castShadow=!0,z.receiveShadow=!0,k.add(z)}const ye=new ie(Ve,Re);ye.position.set(Y,1.98,0),ye.castShadow=!0,k.add(ye);for(const Ye of[-.82,.82]){const z=new ie(ge,Se);z.position.set(Y,.48,Ye),z.castShadow=!0,z.receiveShadow=!0,k.add(z)}for(const Ye of[-.42,.42]){const z=new ie(ke,Se);z.position.set(Y+Ye,.28,0),z.castShadow=!0,k.add(z)}}return k},Te=(Le,fe,Ce,F,se)=>{for(const k of Br)Le<k.xMax&&fe>k.xMin&&Ce<k.zMax&&F>k.zMin&&console.warn(`[dorms.js] Collider "${se}" [${Le.toFixed(1)}, ${fe.toFixed(1)}] x [${Ce.toFixed(1)}, ${F.toFixed(1)}] overlaps road "${k.name}"!`);n.push({xMin:Le,xMax:fe,zMin:Ce,zMax:F,name:se})},De=(Le,fe,Ce,F,se,k,Y)=>{const me=k*3.1,ye=6,Ye=me-ye,z=Y?F+.6:F,re=Y?se+.6:se;Y?(le(t,fe,ye*.5,Ce,z,ye,re,P),le(t,fe,2.2,Ce+re*.5+.03,F-4,2.8,.1,Ue),le(t,fe,2.2,Ce-re*.5-.03,F-4,2.8,.1,Ue)):le(t,fe,ye*.5,Ce,z,ye,re,R),te(t,fe,ye+Ye*.5,Ce,F,se,Ye,0,g,R,Ge),le(t,fe,me-.9,Ce,F+.45,1.8,se+.45,P),le(t,fe,me+.35,Ce,F+.8,.65,se+.8,we),le(t,fe,me+2,Ce,9,2.8,7.2,Me),Te(fe-z*.5,fe+z*.5,Ce-re*.5,Ce+re*.5,Le)},S=(Le,fe,Ce,F,se,k)=>{const Y=new lt;Y.name=Le,Y.position.set(fe,0,Ce),Y.rotation.y=F,t.add(Y);const me=se*3.1,ye=6,Ye=me-ye,z=k?m:g,re=k?N:R,he=k?H:P;le(Y,0,ye*.5,0,62.4,ye,16,he);for(const gt of[-18.2,18.2])te(Y,gt,ye+Ye*.5,0,25.5,15.2,Ye,0,z,re,Ge),le(Y,gt,me-.85,0,25.9,1.7,15.7,k?Ne:he),le(Y,gt,me+.25,0,25,.45,14.6,Ge);const Pe=Ye+2.3;le(Y,0,ye+Pe*.5,.8,11.6,Pe,18,X),le(Y,0,2.5,9.85,6.2,4.2,.16,Ue);for(let gt=0;gt<se-2;gt++){const Qt=ye+1.6+gt*3.1;le(Y,0,Qt,9.88,4.8,1.35,.14,We)}le(Y,0,me+2.55,.8,10.8,.45,17.2,U);const Ee=[[-31.2,-8.2],[31.2,-8.2],[-31.2,8],[31.2,8],[-5.8,9.8],[5.8,9.8]],it=Math.cos(F),Xe=Math.sin(F);let Qe=1/0,Fe=-1/0,Je=1/0,ct=-1/0;for(const[gt,Qt]of Ee){const $t=fe+gt*it+Qt*Xe,sn=Ce-gt*Xe+Qt*it;$t<Qe&&(Qe=$t),$t>Fe&&(Fe=$t),sn<Je&&(Je=sn),sn>ct&&(ct=sn)}Te(Qe,Fe,Je,ct,Le)},M=(Le,fe,Ce,F,se)=>{const k=F*3.1,Y=6,me=k-Y,ye=se?p:_,Ye=se?I:C,z=se?G:P,re=se?Ge:we;for(const he of[-12.2,12.2])le(t,fe+he,Y*.5,Ce,14,Y,52.4,z),te(t,fe+he,Y+me*.5,Ce,52,13.4,me,Math.PI*.5,ye,Ye,re),le(t,fe+he,k+.25,Ce,13.8,.5,52.4,re);te(t,fe,k*.5,Ce,13,16,k-.6,0,ye,Ye,U),le(t,fe,k+1.6,Ce,14.5,2.8,13.5,U),Te(fe-19.2,fe+19.2,Ce-26.2,Ce+26.2,Le)},D=(Le,fe)=>{le(t,Le,6.4*.5,fe+1.4,30,6.4,21.8,Q),le(t,Le,6.4-.55,fe+13.2,30.4,1.1,2.6,Q),le(t,Le,2.8,fe+12.35,26,5.2,.25,Ue);for(let Y=-13.5;Y<=13.5;Y+=4.5)le(t,Le+Y,(6.4-1)*.5,fe+13.9,.95,6.4-1,.95,Q);te(t,Le,6.4+43.2*.5,fe,11,21,43.2,0,v,N,we),le(t,Le,49.6-1,fe,11.6,2,21.6,Ne),le(t,Le,49.6+.3,fe,11.2,.55,21.2,we),le(t,Le,49.6+1.8,fe,8.6,2.5,8.6,Ne);for(const Y of[-1,1]){const me=new lt;me.position.set(Le+Y*5.2,0,fe),me.rotation.y=-Y*.19,t.add(me),le(me,Y*8.2,6.4*.5,0,17,6.4,20.4,H),te(me,Y*8.2,6.4+43.2*.5,0,16.6,19.6,43.2,0,b,b,we),le(me,Y*23.8,6.4*.5,0,15.6,6.4,20.4,H),te(me,Y*23.8,6.4+43.2*.5,0,15.2,19.6,43.2,0,m,N,we),le(me,Y*33.4,6.4*.5,0,4.4,6.4,20.4,H),te(me,Y*33.4,6.4+43.2*.5,0,4.2,20,43.2,0,y,X,we),le(me,Y*37.8,6.4*.5,0,5.2,6.4,20.4,H),te(me,Y*37.8,6.4+43.2*.5,0,4.8,19.8,43.2,0,m,N,we),le(me,Y*20.4,49.6-1,0,41.2,2,20.6,Ne),le(me,Y*20.4,49.6+.3,0,40.6,.55,20,we)}Te(Le-15.2,Le+15.2,fe-10.8,fe+14.4,"BE_Hero_Core"),Te(Le-46.8,Le-14,fe-10.6,fe+17.8,"BE_Hero_WestWing"),Te(Le+14,Le+46.8,fe-10.6,fe+17.8,"BE_Hero_EastWing")},B=(Le,fe,Ce,F)=>{const se=new lt;se.name=Le,se.position.set(fe,0,Ce),se.rotation.y=F,t.add(se);const k=16*3.1,Y=6.2,me=k-Y;let ye=1/0,Ye=-1/0,z=1/0,re=-1/0;const he=Math.cos(F),Pe=Math.sin(F);for(const Ee of[-1,1]){const it=new lt,Xe=-Ee*.28;it.rotation.y=Xe,se.add(it),le(it,Ee*14.5,Y*.5,0,29.5,Y,17.5,We),te(it,Ee*14.5,Y+me*.5,0,29,16.8,me,0,g,R,Ge),le(it,Ee*14.5,k-.65,0,29.4,1.3,17.2,We),le(it,Ee*14.5,k+.25,0,28.6,.45,16.4,Ge);const Qe=Math.cos(Xe),Fe=Math.sin(Xe),Je=Ee>0?-.25:-29.25,ct=Ee>0?29.25:.25;for(const gt of[Je,ct])for(const Qt of[-8.75,8.75]){const $t=gt*Qe+Qt*Fe,sn=-gt*Fe+Qt*Qe,Kn=fe+$t*he+sn*Pe,Zn=Ce-$t*Pe+sn*he;Kn<ye&&(ye=Kn),Kn>Ye&&(Ye=Kn),Zn<z&&(z=Zn),Zn>re&&(re=Zn)}}le(se,0,k+1.5,0,11,2.6,11,R),Te(ye,Ye,z,re,Le)};De("BA1_WhiteSlab_South",-92,59.5,32,14.5,12,!1),De("BA2_WhiteSlab_North",-92,32.5,32,14.5,12,!1),le(t,-79,.35,46,11.9,.7,42.1,We),le(t,-79,3.25,46,11.5,5.7,41.5,V),le(t,-79,6.22,46,11.9,.38,42,Ge),le(t,-73.2,2.05,46,.16,2.75,36.4,Ue),le(t,-73.2,4.82,46,.16,1.48,36.4,Ue),le(t,-72.72,3.68,46,1.15,.24,38.4,Ge);for(let Le=28;Le<=64;Le+=4.5)le(t,-73.12,3.25,Le,.24,5.5,.26,Ge);Te(-84.75,-73.25,25.25,66.75,"BA_MintPodium"),S("BA3_YellowTwin_InnerEast",-92,-14,Math.PI*.5,12,!1),S("BA4_YellowTwin_SW",-162,57,0,12,!1),S("BA5_YellowTwin_NW",-162,-8,0,12,!1),le(t,-162,.08,25,38.4,.16,26.4,ee,0,!1,!0),le(t,-162,.17,25,36,.06,24,Me,0,!1,!0),le(t,-162,.205,14.5,32,.02,.18,ue,0,!1,!0),le(t,-162,.205,35.5,32,.02,.18,ue,0,!1,!0),le(t,-178,.205,25,.18,.02,21.2,ue,0,!1,!0),le(t,-146,.205,25,.18,.02,21.2,ue,0,!1,!0),le(t,-162,.205,25,.18,.02,21.2,ue,0,!1,!0);const O=92,w=98.5;le(t,O,3.1,w,27.2,6.2,27.2,P),le(t,O-13.64,2.3,w,.12,3.2,18,Ue),te(t,O,6.2+15.5,w,26.4,26,31,0,g,R,U),le(t,O,36.4,w,27,1.8,26.6,P),le(t,O,37.6,w,28,.7,27.6,we),le(t,O,38.05,w,19.5,.4,19,U),Z(t,O,38.25,w,0),Te(O-13.6,O+13.6,w-13.6,w+13.6,"BB1_WhiteCorner");const K=92,J=38;le(t,K,3,J,26.6,6,26.6,$),le(t,K-13.34,2.2,J,.12,3,17.5,Ue),te(t,K,6+15.5,J,26,26,31,0,T,T,U,8,12),le(t,K,37.4,J,26.4,.8,26.4,U),le(t,K+4,39,J-2,8,2.8,7,$),Z(t,K-4,37.8,J+1,0),Te(K-13.3,K+13.3,J-13.3,J+13.3,"BB2_CreamTower"),S("BB3_YellowTwin_InnerWest",94,-18,-Math.PI*.5,12,!1),S("BB5_YellowTwin_OuterEast",162,14,-Math.PI*.5,12,!1),S("BB4_CyanTwin_10F",160,94,0,10,!0),De("BC1_WhiteSlab",-94,-148,32,14.5,12,!0),De("BC2_WhiteSlab",-94,-198,32,14.5,12,!0),De("BC3_WhiteSlab",-94,-233.5,32,14.5,12,!0),le(t,-94,3,-215.75,22,6,21,R),Te(-105,-83,-226.25,-205.25,"BC_RearPodium"),M("BC_H1_Sage14F",-166,-154,14,!0),M("BC_H2_Sage14F",-166,-224,14,!0);const xe=92,Ze=-152.5;le(t,xe,3.2,Ze,27,6.4,27,H),le(t,xe-13.54,2.3,Ze,.12,3.2,18,Ue);const de=new ie(new ut(26.4,28.8,26.4),[x,x,Ne,Ne,x,x]);de.position.set(xe,6.4+14.4,Ze),de.castShadow=!0,de.receiveShadow=!0,t.add(de),le(t,xe,36.2,Ze,27,2,27,Ne),le(t,xe,37.5,Ze,27.2,.6,27.2,Ne),le(t,xe,38,Ze,13,.4,10,U),Z(t,xe,38.2,Ze,0),Te(xe-13.5,xe+13.5,Ze-13.5,Ze+13.5,"BD_D02_CyanHero"),De("BD3_WhiteSlab",94,-198,32,14.5,12,!0),De("BD4_WhiteSlab",94,-233.5,32,14.5,12,!0),M("BD_H1_BlueGrey12F",166,-154,12,!1),M("BD_H2_BlueGrey12F",166,-224,12,!1),D(0,-386),B("BE_NW_WhiteBoomerang16F",-96,-338,.38),B("BE_NE_WhiteBoomerang16F",96,-338,-.38);const He=-135.5,$e=-332;le(t,He,.05,$e,18.6,.1,34.6,ee,0,!1,!0),le(t,He,2.55,$e,18,.35,34,ce,0,!0,!0);const ot=new Ft(.11,.13,2.5,8);for(const Le of[-7.6,0,7.6])for(const fe of[-15,-7.5,0,7.5,15]){const Ce=new ie(ot,Se);Ce.position.set(He+Le,1.3,$e+fe),Ce.castShadow=!0,Ce.receiveShadow=!0,t.add(Ce)}Te(He-9,He+9,$e-17,$e+17,"BE_CyanBikeShelter"),i&&i.add(t);function qe(Le){const fe=Math.max(0,Number(Le)||0);for(const Ce of s)Ce.emissiveIntensity=fe;for(const Ce of r)Ce.emissiveIntensity=fe*.48}return{group:t,colliders:n,setNightEmission:qe}}function _y(i,e){const t=e||new aa,n=new lt;n.name="StageAndSportsComplex",i.add(n);const s=[],r=[],o=[],a=[];function l(z,re,he,Pe,Ee,it=!0){const Xe={name:z,xMin:re,xMax:he,zMin:Pe,zMax:Ee,minX:re,maxX:he,minZ:Pe,maxZ:Ee,enabled:!0};return s.push(Xe),it&&r.push(Xe),Xe}function c(z,re=1,he=1,Pe=!1){const Ee=t.load(Nc(z));return Ee.colorSpace=Lt,Ee.anisotropy=16,(Pe||re!==1||he!==1)&&(Ee.wrapS=Gn,Ee.wrapT=Gn,Ee.repeat.set(re,he)),Ee}const h=c("stage_led_albedo"),u=c("stage_led_emission"),d=c("ktx_monument_albedo"),f=c("wc_wood_albedo"),g=c("wc_wood_emission"),_=c("multicourt_albedo"),p=c("football_turf_albedo"),m=c("tartan_track_albedo",1,14,!0),b=c("tartan_track_albedo",1,12,!0),y=c("sidewalk_paver_albedo",21,40,!0),v=c("sidewalk_paver_albedo",19,38,!0),R=c("sidewalk_paver_albedo",10,9,!0),C=c("grass_field_albedo",4,8,!0),I=new Ie({map:y,roughness:.84,metalness:.02}),N=new Ie({map:v,roughness:.8,metalness:.02}),T=new Ie({map:R,roughness:.82,metalness:.02}),x=new Ie({map:C,roughness:.94,metalness:0}),P=new Ie({color:13947597,roughness:.68,metalness:.04}),H=new Ie({color:3488581,roughness:.46,metalness:.12}),G=new Ie({color:2369584,roughness:.42,metalness:.55}),V=new Ie({color:12765391,roughness:.28,metalness:.82}),$=new Ie({color:15659250,roughness:.56,metalness:.04}),Q=new Ie({color:11564356,roughness:.66,metalness:.04}),X=new Ie({color:1583176,roughness:.2,metalness:.62}),U=new Ie({color:3109673,roughness:.9,metalness:0}),Me=new Ie({color:12729414,roughness:.86,metalness:0}),we=new Ie({color:15447614,roughness:.84,metalness:0}),Ne=new yn({color:16120061,roughness:.38,metalness:.02,sheen:.35,sheenRoughness:.6,transparent:!0,opacity:.91,side:an,emissive:new ne(7159720),emissiveIntensity:0});a.push({mat:Ne,day:0,night:.38});const Ge=new Ie({map:h,emissive:new ne(16777215),emissiveMap:u,emissiveIntensity:.55,roughness:.22,metalness:.08});a.push({mat:Ge,day:.55,night:1.95});const We=new Ie({map:d,roughness:.34,metalness:.06}),ce=new Ie({map:f,emissive:new ne(16770229),emissiveMap:g,emissiveIntensity:.05,roughness:.6,metalness:.04});a.push({mat:ce,day:.05,night:1.65});const Se=new Ie({map:_,roughness:.66,metalness:.03}),ee=new Ie({map:p,roughness:.88,metalness:0}),ue=new Ie({map:m,roughness:.78,metalness:.02}),Re=new Ie({map:b,roughness:.78,metalness:.02}),Ue=new Ie({color:16242795,emissive:new ne(16761666),emissiveIntensity:.25,roughness:.22});a.push({mat:Ue,day:.25,night:2.4});const le=new Ie({color:7272416,emissive:new ne(2683604),emissiveIntensity:.25,roughness:.2});a.push({mat:le,day:.25,night:2.6});const Oe=new Ie({color:16546514,emissive:new ne(16727480),emissiveIntensity:.25,roughness:.2});a.push({mat:Oe,day:.25,night:2.5});const te=new Ie({color:2412922,emissive:new ne(2025600),emissiveIntensity:.65,roughness:.26});a.push({mat:te,day:.65,night:2.1});const _e=new Ie({color:16316671,emissive:new ne(16774358),emissiveIntensity:.12,roughness:.22});a.push({mat:_e,day:.12,night:2.8});const L=new Ie({color:16771522,emissive:new ne(16764802),emissiveIntensity:.08,roughness:.35});a.push({mat:L,day:.08,night:1.8});const Ve=new Ie({color:15880726,roughness:.32,metalness:.52}),ge=new yn({color:14283002,roughness:.08,metalness:.05,transparent:!0,opacity:.44,reflectivity:.9,side:an}),ke=new Ie({color:16054008,roughness:.85,transparent:!0,opacity:.48,side:an});function Z(z,re,he,Pe,Ee,it,Xe,Qe,Fe={}){const Je=new ie(new ut(re,he,Pe),Qe);return Je.position.set(Ee,it,Xe),Fe.rotY&&(Je.rotation.y=Fe.rotY),Fe.rotX&&(Je.rotation.x=Fe.rotX),Fe.rotZ&&(Je.rotation.z=Fe.rotZ),Je.castShadow=Fe.castShadow!==void 0?Fe.castShadow:!0,Je.receiveShadow=Fe.receiveShadow!==void 0?Fe.receiveShadow:!0,z.add(Je),Je}function Te(z,re,he,Pe,Ee,it,Xe,Qe,Fe={}){const Je=Fe.segs||16,ct=new ie(new Ft(re,he,Pe,Je),Qe);return ct.position.set(Ee,it,Xe),Fe.rotX&&(ct.rotation.x=Fe.rotX),Fe.rotY&&(ct.rotation.y=Fe.rotY),Fe.rotZ&&(ct.rotation.z=Fe.rotZ),Fe.scale&&ct.scale.set(Fe.scale[0],Fe.scale[1],Fe.scale[2]),ct.castShadow=Fe.castShadow!==void 0?Fe.castShadow:!0,ct.receiveShadow=Fe.receiveShadow!==void 0?Fe.receiveShadow:!0,z.add(ct),ct}function De(z,re,he,Pe,Ee,it=6){const Xe=new A().subVectors(he,re),Qe=Xe.length();if(Qe<1e-4)return null;const Fe=new ie(new Ft(Pe,Pe,Qe,it),Ee);return Fe.position.copy(re).addScaledVector(Xe,.5),Fe.quaternion.setFromUnitVectors(new A(0,1,0),Xe.normalize()),Fe.castShadow=!0,Fe.receiveShadow=!1,z.add(Fe),Fe}function S(z,re,he,Pe,Ee,it,Xe,Qe=0){const Fe=new nn(re,he);Fe.rotateX(-Math.PI/2);const Je=new ie(Fe,Xe);return Je.position.set(Pe,Ee,it),Qe&&(Je.rotation.y=Qe),Je.castShadow=!1,Je.receiveShadow=!0,z.add(Je),Je}function M(z,re,he,Pe,Ee,it,Xe,Qe=1.5){const Fe=new Kr(Ee,0,Xe,Qe);return Fe.position.set(re,he,Pe),Fe.castShadow=!1,Fe.visible=!1,z.add(Fe),o.push({light:Fe,maxIntensity:it}),Fe}function D(z,re,he,Pe){const Ee=new lt;Ee.position.set(re,0,he),Z(Ee,.72,.65,.72,-Pe*.15,.56,0,H),Te(Ee,.085,.105,3.55,0,2,0,G,{segs:12}),Z(Ee,1.68,.13,.13,Pe*.84,3.5,0,G),De(Ee,new A(0,2.55,0),new A(Pe*1.12,3.45,0),.045,G,8);const it=Pe*1.66,Xe=3.42;Z(Ee,.06,1.15,1.85,it,Xe,0,ge,{castShadow:!1,receiveShadow:!1}),Z(Ee,.075,.055,1.89,it,Xe+.575,0,$),Z(Ee,.075,.055,1.89,it,Xe-.575,0,$),Z(Ee,.075,1.15,.055,it,Xe,-.925,$),Z(Ee,.075,1.15,.055,it,Xe,.925,$);const Qe=it+Pe*.038;Z(Ee,.012,.035,.62,Qe,Xe+.08,0,$,{castShadow:!1}),Z(Ee,.012,.035,.62,Qe,Xe-.34,0,$,{castShadow:!1}),Z(Ee,.012,.45,.035,Qe,Xe-.13,-.295,$,{castShadow:!1}),Z(Ee,.012,.45,.035,Qe,Xe-.13,.295,$,{castShadow:!1}),Z(Ee,.16,.09,.14,it+Pe*.1,3.05,0,Ve);const Fe=new ie(new ks(.23,.022,10,24),Ve);Fe.rotation.x=Math.PI/2,Fe.position.set(it+Pe*.36,3.05,0),Fe.castShadow=!0,Ee.add(Fe);const Je=new Ft(.225,.135,.44,14,1,!0),ct=new ie(Je,ke);return ct.position.set(it+Pe*.36,2.82,0),ct.castShadow=!1,Ee.add(ct),z.add(Ee),Ee}function B(z,re,he,Pe,Ee,it,Xe,Qe=0){const Fe=new lt;Fe.position.set(re,.26,he),Fe.rotation.y=Qe;const Je=Pe*.5,ct=.06,gt=-Xe*it;Te(Fe,ct,ct,Ee,0,Ee*.5,-Je,$,{segs:10}),Te(Fe,ct,ct,Ee,0,Ee*.5,Je,$,{segs:10}),Te(Fe,ct,ct,Pe+ct*2,0,Ee,0,$,{segs:10,rotX:Math.PI/2}),De(Fe,new A(0,Ee,-Je),new A(gt,.05,-Je),.035,$,8),De(Fe,new A(0,Ee,Je),new A(gt,.05,Je),.035,$,8),Te(Fe,.035,.035,Pe,gt,.05,0,$,{segs:8,rotX:Math.PI/2}),Te(Fe,.035,.035,it,gt*.5,.05,-Je,$,{segs:8,rotZ:Math.PI/2}),Te(Fe,.035,.035,it,gt*.5,.05,Je,$,{segs:8,rotZ:Math.PI/2});const Qt=Math.hypot(it,Ee),$t=Math.atan2(it,Ee),sn=new ie(new nn(Pe,Qt),ke);return sn.position.set(gt*.5,Ee*.5,0),sn.rotation.order="YXZ",sn.rotation.y=Xe>0?Math.PI/2:-Math.PI/2,sn.rotation.x=$t,sn.castShadow=!1,Fe.add(sn),z.add(Fe),Fe}Z(n,96,.2,184,0,.1,-27,I,{castShadow:!1,receiveShadow:!0});const O=new lt;O.name="RawGrassField",O.visible=!1,n.add(O),Z(O,86,.2,174,0,.13,-27,x,{castShadow:!1,receiveShadow:!0});for(const z of[-68,14])for(const re of[-18,18]){const he=z<0?1:-1;B(O,re,z,4.4,2.2,1.15,1,he>0?-Math.PI/2:Math.PI/2)}const w=new lt;w.name="SanKhauDaNangAndSports",w.visible=!0,n.add(w),Z(w,86,.2,174,0,.13,-27,N,{castShadow:!1,receiveShadow:!0});const K=-86;Z(w,24.4,1.4,12.4,0,.9,K,P),Z(w,24,.08,12,0,1.62,K,H),Z(w,24.46,.14,.1,0,1.54,K+6.22,H),Z(w,23.6,.06,.06,0,1.42,K+6.23,le,{castShadow:!1,receiveShadow:!1});for(const z of[-1,1])for(let re=0;re<5;re++){const he=.26*(re+1);Z(w,1.6,he,.34,z*13,.22+he*.5,K-1.6+re*.34,P)}for(const z of[-10.4,10.4]){Z(w,1.45,2.45,1.15,z,2.86,K+4.4,G),Z(w,1.32,2.25,.06,z,2.86,K+4.98,H);for(const re of[2.15,2.86,3.55])Z(w,1.48,.05,1.18,z,re,K+4.4,V)}for(const z of[-5,-1.8,1.8,5])Z(w,.85,.34,.52,z,1.82,K+5.2,G,{rotX:-.28});function J(z,re,he){Z(w,1.32,.14,1.32,z,1.6-.04,re,H);for(const Xe of[-.56,.56])for(const Qe of[-.56,.56])Te(w,.055,.055,he,z+Xe,1.6+he*.5,re+Qe,V,{segs:8});for(let Xe=0;Xe<=7;Xe++){const Qe=1.6+he*Xe/7;if(Z(w,.56*2,.065,.065,z,Qe,re-.56,V),Z(w,.56*2,.065,.065,z,Qe,re+.56,V),Z(w,.065,.065,.56*2,z-.56,Qe,re,V),Z(w,.065,.065,.56*2,z+.56,Qe,re,V),Xe<7){const Fe=Qe,Je=1.6+he*(Xe+1)/7,ct=Xe%2===0?1:-1;De(w,new A(z-.56*ct,Fe,re+.56),new A(z+.56*ct,Je,re+.56),.026,V,6),De(w,new A(z+.56*ct,Fe,re-.56),new A(z-.56*ct,Je,re-.56),.026,V,6),De(w,new A(z-.56,Fe,re-.56*ct),new A(z-.56,Je,re+.56*ct),.026,V,6),De(w,new A(z+.56,Fe,re+.56*ct),new A(z+.56,Je,re-.56*ct),.026,V,6)}}}for(const z of[-12.4,12.4])for(const re of[-5.2,5.2])J(z,K+re,8.6);const xe=[K-5.2,K-2.6,K,K+2.6,K+5.2],Ze=24;for(const z of xe){const re=[],he=[];for(let Qe=0;Qe<=Ze;Qe++){const Fe=Qe/Ze*2-1,Je=Fe*12.8,ct=8.5+4.35*(1-Fe*Fe);re.push(new A(Je,ct,z)),he.push(new A(Je*.96,ct-.85,z))}const Pe=new rs(re),Ee=new rs(he),it=new ie(new Wi(Pe,36,.11,10,!1),V);it.castShadow=!0,it.receiveShadow=!0,w.add(it);const Xe=new ie(new Wi(Ee,36,.075,8,!1),V);Xe.castShadow=!0,Xe.receiveShadow=!0,w.add(Xe);for(let Qe=2;Qe<Ze-1;Qe+=2)De(w,re[Qe],he[Qe],.036,V,6),Qe+2<Ze&&De(w,re[Qe],he[Qe+2],.028,V,6)}for(const z of[-.95,-.62,-.3,0,.3,.62,.95]){const re=z*12.8,he=8.5+4.35*(1-z*z);Te(w,.055,.055,10.6,re,he-.04,K,V,{segs:8,rotX:Math.PI/2})}const de=[],He=[],$e=[],ot=K-5.45,qe=K+5.45,Le=32;for(let z=0;z<=Le;z++){const re=z/Le,he=re*2-1,Pe=he*12.95,Ee=8.64+4.35*(1-he*he);if(de.push(Pe,Ee,ot),He.push(re,0),de.push(Pe,Ee,qe),He.push(re,1),z<Le){const it=z*2,Xe=it+1,Qe=it+2,Fe=it+3;$e.push(it,Qe,Fe,it,Fe,Xe)}}const fe=new Vt;fe.setAttribute("position",new mt(de,3)),fe.setAttribute("uv",new mt(He,2)),fe.setIndex($e),fe.computeVertexNormals();const Ce=new ie(fe,Ne);Ce.castShadow=!0,Ce.receiveShadow=!0,w.add(Ce),Te(w,.022,.055,3,0,14.35,K,V,{segs:10});const F=new ie(new Hn(.11,12,10),V);F.position.set(0,15.65,K),F.castShadow=!0,w.add(F),Te(w,.008,.022,.3,0,15.8,K,V,{segs:8}),Z(w,23.2,.24,.24,0,8.65,K+5,V);for(let z=-5;z<=5;z++){const re=z*2,he=Math.abs(z)%3,Pe=he===0?Ue:he===1?le:Oe;Z(w,.48,.22,.36,re,8.48,K+5,G),Z(w,.38,.16,.08,re,8.38,K+5.18,Pe,{castShadow:!1,receiveShadow:!1})}Z(w,17.8,6.8,.65,0,5,K-4.4,G),Z(w,17.9,.16,.72,0,8.36,K-4.38,V),Z(w,17.9,.16,.72,0,1.64,K-4.38,V);const se=new ie(new nn(17.2,6.4),Ge);se.position.set(0,5,K-4.04),se.castShadow=!1,se.receiveShadow=!1,w.add(se),M(w,0,10.6,K+.5,12741631,105,36,1.45),M(w,-6,7.4,K+4,4708095,78,30,1.45),M(w,6,7.4,K+4,16762736,78,30,1.45),l("Stage Deck & Truss Towers",-13.1,13.1,-92.5,-79.5,!0);for(let z=0;z<7;z++){const re=K+7.2+z*1.85,he=1.48-z*.18,Pe=24.8+z*1.1;Z(w,Pe,he,1.85,0,he*.5,re,P),Z(w,4.6,.04,.14,0,he+.015,re+.86,H,{castShadow:!1});const Ee=(Pe-5.2)*.5;for(const it of[-1,1]){const Xe=it*(2.6+Ee*.5);Z(w,Ee-.5,.1,.68,Xe,he+.06,re,Q)}}for(const z of[-2.45,2.45]){De(w,new A(z,2.38,K+6.5),new A(z,1.28,K+19.1),.035,V,8);for(let re=0;re<4;re++){const he=re/3,Pe=K+6.5+he*12.6,Ee=1.48-he*1.1;Te(w,.028,.028,.9,z,Ee+.45,Pe,V,{segs:8})}}for(const z of[-19.5,19.5]){const he=new lt;he.position.set(z,0,-67.5),w.add(he),Te(he,5.55,5.85,.28,0,.28,0,P,{segs:28,scale:[1.05,1,.88]}),Te(he,5.15,5.35,.16,0,.45,0,U,{segs:28,scale:[1.05,1,.88]}),Te(he,3.95,4.25,.16,0,.57,0,Me,{segs:24,scale:[1.05,1,.88]});for(let Je=0;Je<10;Je++){const ct=Je/10*Math.PI*2,gt=Math.cos(ct)*4.55,Qt=Math.sin(ct)*3.85,$t=new ie(new Hn(.32,8,6),we);$t.scale.set(1.2,.55,1.2),$t.position.set(gt,.62,Qt),$t.castShadow=!0,he.add($t)}Z(he,6.1,.32,.95,0,.68,0,P),Z(he,5.8,3.8,.65,0,2.38,0,$),Z(he,6,.14,.78,0,4.32,0,$);const Pe=new ie(new nn(5.5,3.6),We);Pe.position.set(0,2.38,.34),Pe.castShadow=!1,Pe.receiveShadow=!0,he.add(Pe);const Ee=new ie(new nn(5.5,3.6),We);Ee.position.set(0,2.38,-.34),Ee.rotation.y=Math.PI,Ee.castShadow=!1,Ee.receiveShadow=!0,he.add(Ee);const it=[],Xe=[];for(let Je=0;Je<=18;Je++){const ct=Math.PI*Je/18;it.push(new A(Math.cos(ct)*4.4,.35+Math.sin(ct)*4.65,-2.55)),Xe.push(new A(Math.cos(ct)*4.02,.35+Math.sin(ct)*4.25,-2.35))}const Qe=new ie(new Wi(new rs(it),36,.16,12,!1),$);Qe.castShadow=!0,Qe.receiveShadow=!0,he.add(Qe);const Fe=new ie(new Wi(new rs(Xe),32,.08,10,!1),V);Fe.castShadow=!0,he.add(Fe),l(z<0?"KTX Monument West":"KTX Monument East",z-5.9,z+5.9,-67.5-5.2,-67.5+5.2,!0)}for(const z of[-26.2,26.2]){Z(w,10.8,3.6,6.8,z,1.95,-83.5,H),Z(w,11.8,.36,7.8,z,3.92,-83.5+.4,G),Z(w,10.8,.06,.16,z,3.72,-83.5+3.85,L,{castShadow:!1,receiveShadow:!1}),Z(w,11.2,.12,1.2,z,.28,-83.5+3.9,P,{castShadow:!1,receiveShadow:!0});const he=new ie(new nn(10.6,3.5),ce);he.position.set(z,1.95,-83.5+3.43),he.castShadow=!1,he.receiveShadow=!0,w.add(he);for(const Pe of[-5.32,0,5.32])Z(w,.14,3.56,.14,z+Pe,1.95,-83.5+3.45,G);l(z<0?"WC Pavilion West (WC-01)":"WC Pavilion East (WC-02)",z-5.6,z+5.6,-83.5-3.6,-83.5+3.7,!0)}for(const z of[-32.5,32.5]){const he=Math.sign(z);for(const Pe of[-4.5,0,4.5]){const Ee=z+he*2.2;Te(w,.11,.14,3.2,Ee,1.75,-73+Pe,G,{segs:10}),Z(w,.44,.22,.44,Ee,.32,-73+Pe,H),Z(w,4.6,.14,.14,z,3.2,-73+Pe,G)}Z(w,5.2,.22,12.2,z,3.38,-73,$),Z(w,5.26,.08,12.26,z,3.48,-73,G),Z(w,3.6,.06,10.6,z+he*.2,3.53,-73,X);for(const Pe of[-3.2,0,3.2]){const Ee=z+he*1.8;Z(w,.45,1.5,.45,Ee,.96,-73+Pe,$),Z(w,.48,.1,.48,Ee,1.72,-73+Pe,G),Z(w,.06,.52,.24,z+he*1.55,1.24,-73+Pe,te,{castShadow:!1,receiveShadow:!1})}for(const Pe of[-4.8,-1.6,1.6,4.8])Z(w,4.4,.015,.1,z-he*.2,.24,-73+Pe,te,{castShadow:!1,receiveShadow:!0});l(z<0?"EV Charging Station West (EV-01)":"EV Charging Station East (EV-02)",z-2.7,z+2.7,-73-6.2,-73+6.2,!0)}for(const z of[-11,-6.5,6.5,11])for(const re of[-56.5,-52.5])Z(w,3.6,.22,.72,z,.56,re,P),Z(w,3.3,.05,.46,z,.69,re,Q),Z(w,.42,.26,.54,z-1.25,.34,re,H),Z(w,.42,.26,.54,z+1.25,.34,re,H);S(w,4.8,78,-31.2,.255,-8,ue,0),S(w,4.8,78,31.2,.255,-8,ue,0),S(w,4.8,67.2,0,.258,33.4,Re,Math.PI/2),Z(w,.16,.06,82.8,-33.68,.26,-5.6,$,{castShadow:!1}),Z(w,.16,.06,82.8,33.68,.26,-5.6,$,{castShadow:!1}),Z(w,67.5,.06,.16,0,.26,35.88,$,{castShadow:!1}),S(w,50,29,0,.265,-29,Se),D(w,-22.8,-29,1),D(w,22.8,-29,-1),S(w,50,29,0,.265,8.5,ee),B(w,-22.8,8.5,5.2,2.4,1.6,1),B(w,22.8,8.5,5.2,2.4,1.6,-1);for(const z of[-42,-14,8.5,28])for(const re of[-36.5,36.5]){const he=re<0?1:-1;Te(w,.34,.42,.75,re,.56,z,P,{segs:8}),Te(w,.11,.22,14,re,7.25,z,V,{segs:10}),Z(w,.34,.72,.44,re-he*.26,1.35,z,H);const Pe=new lt;Pe.position.set(re+he*.35,14.25,z),Pe.rotation.z=he*.32,Z(Pe,.22,.65,2.4,0,0,0,G);for(const Ee of[-.84,-.28,.28,.84])Z(Pe,.18,.42,.44,he*.12,0,Ee,_e,{castShadow:!1,receiveShadow:!1});w.add(Pe)}M(w,0,13.5,-29,15922943,145,58,1.38),M(w,0,13.5,8.5,15922943,145,58,1.38);const k=new lt;k.name="SanDaNangKhuB5",n.add(k),Z(k,46.3,.24,40.6,102,.12,-76,T,{castShadow:!1,receiveShadow:!0}),S(k,40,26,102,.26,-76,Se),D(k,84,-76,1),D(k,120,-76,-1);for(const z of[80.8,123.2])for(const re of[-93.5,-58.5]){const he=z<102?1:-1;Te(k,.24,.3,.5,z,.48,re,P,{segs:8}),Te(k,.09,.16,10.5,z,5.45,re,V,{segs:8}),Z(k,.22,.48,1.35,z+he*.22,10.75,re,G),Z(k,.12,.36,1.15,z+he*.36,10.72,re,_e,{castShadow:!1,receiveShadow:!1})}for(const z of[94,102,110])for(const re of[-92.5,-59.5])Z(k,3.2,.2,.64,z,.52,re,P),Z(k,.36,.22,.48,z-1.1,.33,re,H),Z(k,.36,.22,.48,z+1.1,.33,re,H);let Y=0;function me(){const z=w.visible,re=Math.max(0,Y);for(const{light:he,maxIntensity:Pe}of o){const Ee=z?Pe*re:0;he.intensity=Ee,he.visible=Ee>.01}for(const{mat:he,day:Pe,night:Ee}of a)he.emissiveIntensity=Pe+(Ee-Pe)*re}function ye(z){const re=!!z;w.visible=re,O.visible=!re;for(const he of r)he.enabled=re;me()}function Ye(z){Y=typeof z=="number"&&Number.isFinite(z)?Math.max(0,z):0,me()}return Ye(0),{group:n,colliders:s,setStageVisible:ye,setNightLights:Ye}}function mu(i=2026){let e=i>>>0;return function(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function vy(i,e,t=0){for(const n of Br)if(i>=n.xMin-t&&i<=n.xMax+t&&e>=n.zMin-t&&e<=n.zMax+t)return!0;return!1}function xy(i,e,t=4.6){const n=t*t;for(const s of Vi){const r=i-s.x,o=e-s.z;if(r*r+o*o<n)return!0}return!1}function yy(i,{srgb:e=!0,repeatX:t=1,repeatY:n=1,wrap:s=!1}={}){return i?(e&&(i.colorSpace=Lt),i.anisotropy=16,(s||t!==1||n!==1)&&(i.wrapS=Gn,i.wrapT=Gn,i.repeat.set(t,n)),i.needsUpdate=!0,i):null}function In(i,e,t={}){const n=i.load(Nc(e));return yy(n,t)}function Io(i,{isFoliage:e=!1}={}){const t=i.scene;return t.traverse(n=>{if(!n.isMesh)return;n.castShadow=!0,n.receiveShadow=!0;const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r&&(r.map&&(r.map.anisotropy=16),e&&((r.transparent||r.alphaMap||r.map&&r.alphaTest>0)&&(r.alphaTest=Math.max(r.alphaTest||0,.42),r.transparent=!1,r.depthWrite=!0),r.side=an))}),t}function gu(i,e,t,n,s,r=48,o=.22){const a=[],l=[],c=(u,d,f,g,_,p)=>{a.push(u[0],u[1],u[2],d[0],d[1],d[2],f[0],f[1],f[2]),l.push(g[0],g[1],_[0],_[1],p[0],p[1])};for(let u=0;u<r;u++){const d=Math.PI*u/r,f=Math.PI*(u+1)/r,g=Math.cos(d),_=Math.sin(d),p=Math.cos(f),m=Math.sin(f),b=[i+g*t,s,e-_*t],y=[i+g*n,s,e-_*n],v=[i+p*n,s,e-m*n],R=[i+p*t,s,e-m*t],C=[b[0],0,b[2]],I=[y[0],0,y[2]],N=[v[0],0,v[2]],T=[R[0],0,R[2]];c(b,y,v,[b[0]*o,b[2]*o],[y[0]*o,y[2]*o],[v[0]*o,v[2]*o]),c(b,v,R,[b[0]*o,b[2]*o],[v[0]*o,v[2]*o],[R[0]*o,R[2]*o]);const x=d*t*o,P=f*t*o,H=s*o;c(C,b,T,[x,0],[x,H],[P,0]),c(b,R,T,[x,H],[P,H],[P,0]);const G=d*n*o,V=f*n*o;c(I,N,y,[G,0],[V,0],[G,H]),c(y,N,v,[G,H],[V,0],[V,H])}const h=new Vt;return h.setAttribute("position",new mt(a,3)),h.setAttribute("uv",new mt(l,2)),h.computeVertexNormals(),h}function My(i,e,t,n,s=48,r=.03){const o=[],a=[],l=[.5,.5];for(let h=0;h<s;h++){const u=Math.PI*h/s,d=Math.PI*(h+1)/s,f=i+Math.cos(u)*t,g=e-Math.sin(u)*t,_=i+Math.cos(d)*t,p=e-Math.sin(d)*t;o.push(i,n,e,f,n,g,_,n,p),a.push(l[0],l[1],l[0]+Math.cos(u)*t*r,l[1]+Math.sin(u)*t*r,l[0]+Math.cos(d)*t*r,l[1]+Math.sin(d)*t*r)}const c=new Vt;return c.setAttribute("position",new mt(o,3)),c.setAttribute("uv",new mt(a,2)),c.computeVertexNormals(),c}function Sy(){const i={uTime:{value:0},uNight:{value:0},uDeepColor:{value:new ne(401456)},uShallowColor:{value:new ne(1133665)},uNeonPink:{value:new ne(16732860)},uNeonCyan:{value:new ne(2683604)},uLotus:{value:0},uLakeCenter:{value:new ve(0,-302.9)}};return{mat:new ln({uniforms:i,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uNight;
      uniform float uLotus;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uNeonPink;
      uniform vec3 uNeonCyan;
      uniform vec2 uLakeCenter;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // Fine realistic multi-frequency wind ripples
        float w1 = sin(p.x * 1.15 + t * 1.35) * cos(p.y * 0.95 - t * 1.10);
        float w2 = sin((p.x * 2.35 - p.y * 1.85) + t * 2.05) * 0.45;
        float w3 = cos((p.x * 4.10 + p.y * 3.40) - t * 2.65) * 0.20;

        vec3 N = normalize(vec3(
          cos(p.x * 1.15 + t * 1.35) * 0.045 + cos(p.x * 2.35 - p.y * 1.85 + t * 2.05) * 0.028,
          1.0,
          -sin(p.y * 0.95 - t * 1.10) * 0.045 - sin(p.x * 4.10 + p.y * 3.40 - t * 2.65) * 0.018
        ));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);

        float distEdge = clamp(length(p - uLakeCenter) / 41.5, 0.0, 1.0);
        float shoreAO = smoothstep(1.0, 0.86, distEdge);
        vec3 dayBase = mix(uDeepColor, uShallowColor, distEdge * 0.72) * (0.78 + 0.22 * shoreAO);
        vec3 nightBase = vec3(0.012, 0.032, 0.068) * (0.7 + 0.3 * shoreAO);
        vec3 baseCol = mix(dayBase, nightBase, clamp(uNight, 0.0, 1.0));

        // Crisp sky & BE facade reflection via Fresnel
        vec3 skyRefl = mix(vec3(0.46, 0.72, 0.92), vec3(0.04, 0.09, 0.20), clamp(uNight, 0.0, 1.0));
        vec3 col = mix(baseCol, skyRefl, clamp(fresnel * 0.68, 0.0, 0.78));

        // Subtle vertical architectural reflections of Polychrome BE & warm windows at night
        float beBand = smoothstep(-344.0, -310.0, p.y) * smoothstep(38.0, 6.0, abs(p.x));
        float rippleStr = 0.65 + 0.35 * sin(p.y * 2.6 + w1 * 3.2 + w2 * 2.4);
        float winColumns = pow(0.5 + 0.5 * sin(p.x * 1.45 + w3 * 1.8), 4.0);
        vec3 beNightRefl = vec3(0.42, 0.34, 0.20) * winColumns * beBand * rippleStr * 0.28 * uNight;
        col += beNightRefl;

        // Crisp specular sun/moon glints on micro-waves
        vec3 L = normalize(vec3(0.44, 0.76, 0.46));
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 110.0);
        col += vec3(0.95, 0.97, 1.0) * spec * mix(0.65, 0.22, clamp(uNight, 0.0, 1.0));

        // Localized, refined pink/cyan reflection ONLY when Lotus Bridge is active
        if (uLotus > 0.01) {
          float dLotus = length(p - vec2(0.0, -324.0));
          float pinkGlow = exp(-(dLotus * dLotus) / (11.0 * 11.0)) * (0.72 + 0.28 * sin(p.y * 2.2 + w1 * 3.0));
          float bridgeBand = exp(-(p.x * p.x) / (7.2 * 7.2)) * smoothstep(-348.0, -334.0, p.y) * (1.0 - smoothstep(-308.0, -296.0, p.y));
          float cyanShimmer = bridgeBand * (0.68 + 0.32 * cos(p.y * 2.8 + w2 * 3.5));
          float neonGain = uLotus * mix(0.16, 0.88, clamp(uNight, 0.0, 1.0));
          col += uNeonPink * pinkGlow * 0.52 * neonGain;
          col += uNeonCyan * cyanShimmer * 0.36 * neonGain;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),uniforms:i}}async function wy(i,e,t){const n=new lt;n.name="LandmarksAndRoads",i.add(n);const s=[],r=(j,pe,Ae,Be,be)=>{s.push({minX:j,maxX:pe,minZ:Ae,maxZ:Be,name:be})},o=(j,pe,Ae,Be,be)=>{r(j-Ae*.5,j+Ae*.5,pe-Be*.5,pe+Be*.5,be)},a=(j,pe,Ae,Be)=>{r(j-Ae,j+Ae,pe-Ae,pe+Ae,Be)},l=[],c=[],h=[],u=[];let d=0,f=!1;const g=In(e,"asphalt_albedo",{srgb:!0,repeatX:78,repeatY:78,wrap:!0}),_=In(e,"asphalt_normal",{srgb:!1,repeatX:78,repeatY:78,wrap:!0});In(e,"asphalt_rough",{srgb:!1,repeatX:78,repeatY:78,wrap:!0});const p=new Ie({map:g,normalMap:_,color:new ne(11975876),normalScale:new ve(.16,.16),roughness:.94,metalness:.02,envMapIntensity:.65}),m=(j,pe)=>{const Ae=new Ie({map:In(e,"sidewalk_paver_albedo",{srgb:!0,repeatX:j,repeatY:pe,wrap:!0}),roughness:.84,metalness:.02,envMapIntensity:.8});return h.push({mat:Ae,dryRough:.84,wetRough:.28,dryEnv:.8,wetEnv:1.45}),Ae},b=m(22,22),y=In(e,"grass_park_albedo",{srgb:!0,repeatX:2.6,repeatY:2.7,wrap:!0}),v=new Ie({map:y,roughness:.92,metalness:0}),R=new Ie({map:In(e,"grass_park_albedo",{srgb:!0,repeatX:1.4,repeatY:1.4,wrap:!0}),color:new ne(5413696),roughness:.9,metalness:0}),C=In(e,"cotco_plaza_albedo",{srgb:!0}),I=new Ie({map:C,roughness:.78,metalness:.02,envMapIntensity:.85});h.push({mat:I,dryRough:.78,wetRough:.26,dryEnv:.85,wetEnv:1.5});const N=In(e,"star_plaza_albedo",{srgb:!0}),T=new Ie({map:N,roughness:.74,metalness:.03,envMapIntensity:.85});h.push({mat:T,dryRough:.74,wetRough:.24,dryEnv:.85,wetEnv:1.5});const x=In(e,"gate_sign_albedo",{srgb:!0}),P=In(e,"gate_sign_emission",{srgb:!0}),H=new Ie({map:x,emissiveMap:P,emissive:new ne(16777215),emissiveIntensity:.12,roughness:.38,metalness:.08}),G=In(e,"bridge_tile_albedo",{srgb:!0,repeatX:1,repeatY:1,wrap:!0}),V=In(e,"bridge_tile_normal",{srgb:!1,repeatX:1,repeatY:1,wrap:!0}),$=In(e,"bridge_tile_rough",{srgb:!1,repeatX:1,repeatY:1,wrap:!0}),Q=new Ie({map:G,normalMap:V,normalScale:new ve(.45,.45),roughnessMap:$,roughness:.3,metalness:.12,envMapIntensity:1.15});h.push({mat:Q,dryRough:.3,wetRough:.12,dryEnv:1.15,wetEnv:1.85});const X=new Ie({color:new ne(14463810),roughness:.72,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),U=new Ie({color:new ne(14935786),roughness:.7,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),Me=new Ie({color:new ne(3949648),roughness:.48,metalness:.1}),we=new Ie({color:new ne(13750217),roughness:.7,metalness:.02}),Ne=new Ie({color:new ne(6370603),roughness:.44,metalness:.08}),Ge=new Ie({color:new ne(12765392),roughness:.28,metalness:.8}),We=new Ie({color:new ne(15056204),roughness:.24,metalness:.86}),ce=new Ie({color:new ne(1452367),roughness:.18,metalness:.62,envMapIntensity:1.3}),Se=new Ie({color:new ne(1331901),roughness:.36,metalness:.32}),ee=new Ie({color:new ne(1351382),roughness:.34,metalness:.22}),ue=new Ie({color:new ne(1518394),roughness:.12,metalness:.55,envMapIntensity:1.4}),Re=new Ie({color:new ne(14359071),roughness:.62,metalness:0,side:an}),Ue=new Ie({color:new ne(7075292),emissive:new ne(3077585),emissiveIntensity:.25,roughness:.18,metalness:.1}),le=new Ie({color:new ne(16177262),emissive:new ne(16761928),emissiveIntensity:.12,roughness:.22,metalness:.1}),Oe=(j,[pe,Ae,Be],[be,nt,dt],At,{rotY:vt=0,rotZ:Ht=0,cast:Sn=!0,receive:$n=!0}={})=>{const gi=new ie(new ut(be,nt,dt),At);return gi.position.set(pe,Ae,Be),vt&&(gi.rotation.y=vt),Ht&&(gi.rotation.z=Ht),gi.castShadow=Sn,gi.receiveShadow=$n,j.add(gi),gi},te=(j,[pe,Ae,Be],be,nt,dt,At,{segs:vt=16,cast:Ht=!0,receive:Sn=!0}={})=>{const $n=new ie(new Ft(be,nt,dt,vt),At);return $n.position.set(pe,Ae,Be),$n.castShadow=Ht,$n.receiveShadow=Sn,j.add($n),$n},_e=(j,[pe,Ae,Be],be,nt,dt,At)=>{const vt=new Kr(be,0,dt,1.35);return vt.position.set(pe,Ae,Be),vt.castShadow=!1,j.add(vt),At.push({light:vt,baseIntensity:nt}),vt},L=new lt;L.name="RoadNetwork",n.add(L);const Ve=new ie(new nn(1400,1400),p);Ve.rotation.x=-Math.PI*.5,Ve.position.set(0,0,-140),Ve.receiveShadow=!0,Ve.castShadow=!1,L.add(Ve);const ge=[],ke=[],Z=new zt,Te=(j,pe,Ae,Be,be,nt)=>{Z.position.set(pe,Ae,Be),Z.rotation.set(0,0,0),Z.scale.set(be,.016,nt),Z.updateMatrix(),j.push(Z.matrix.clone())},De=[-250,-130,76],S=[-58,58],M=7.4,D=[[-305,-250-M],[-250+M,-130-M],[-130+M,76-M],[76+M,125]];for(const j of S){for(const[pe,Ae]of D){const Be=Ae-pe,be=(pe+Ae)*.5;Te(ge,j-.16,.011,be,.14,Be),Te(ge,j+.16,.011,be,.14,Be)}for(let pe=-290;pe<=115;pe+=11)De.some(Be=>Math.abs(pe-Be)<12.6)||(Te(ke,j-3.6,.011,pe,.13,4.4),Te(ke,j+3.6,.011,pe,.13,4.4))}for(const j of[-250,-130,76,136]){const pe=j===136?180:140;if(j===136)Te(ge,0,.011,j-.16,pe*2,.14),Te(ge,0,.011,j+.16,pe*2,.14);else{const Be=[[-pe,-58-M],[-58+M,58-M],[58+M,pe]];for(const[be,nt]of Be){const dt=nt-be,At=(be+nt)*.5;Te(ge,At,.011,j-.16,dt,.14),Te(ge,At,.011,j+.16,dt,.14)}}const Ae=Math.floor(pe*.9);for(let Be=-Ae;Be<=Ae;Be+=11)j!==136&&S.some(be=>Math.abs(Be-be)<12.6)||(Te(ke,Be,.011,j-3.5,4.4,.13),Te(ke,Be,.011,j+3.5,4.4,.13))}const B=new Or(2.89,3.03,48),O=new Or(3.17,3.31,48);B.rotateX(-Math.PI*.5),O.rotateX(-Math.PI*.5);for(const j of S)for(const pe of De){const Ae=new ie(B,X);Ae.position.set(j,.019,pe),Ae.receiveShadow=!0,Ae.castShadow=!1,L.add(Ae);const Be=new ie(O,X);Be.position.set(j,.019,pe),Be.receiveShadow=!0,Be.castShadow=!1,L.add(Be);for(let be=-4;be<=4;be++){const nt=be*1.15;Te(ke,j+nt,.014,pe-9.8,.55,3.6),Te(ke,j+nt,.014,pe+9.8,.55,3.6),Te(ke,j-9.8,.014,pe+nt,3.6,.55),Te(ke,j+9.8,.014,pe+nt,3.6,.55)}Te(ke,j-3.6,.014,pe-12.6,6.4,.34),Te(ke,j+3.6,.014,pe+12.6,6.4,.34),Te(ke,j-12.6,.014,pe+3.6,.34,6.4),Te(ke,j+12.6,.014,pe-3.6,.34,6.4)}const w=new ut(1,1,1),K=new yr(w,X,ge.length);ge.forEach((j,pe)=>K.setMatrixAt(pe,j)),K.instanceMatrix.needsUpdate=!0,K.receiveShadow=!0,K.castShadow=!1,L.add(K);const J=new yr(w,U,ke.length);ke.forEach((j,pe)=>J.setMatrixAt(pe,j)),J.instanceMatrix.needsUpdate=!0,J.receiveShadow=!0,J.castShadow=!1,L.add(J);const xe=new lt;xe.name="StreetFurniture",n.add(xe);const Ze=new ut(1.85,.1,.52),de=new ut(.16,.44,.46),He=(j,pe,Ae,Be=0)=>{const be=new lt;be.position.set(j,pe,Ae),be.rotation.y=Be;const nt=new ie(Ze,we);nt.position.set(0,.44,0),nt.castShadow=!0,nt.receiveShadow=!0,be.add(nt);for(const dt of[-.65,.65]){const At=new ie(de,we);At.position.set(dt,.22,0),At.castShadow=!0,At.receiveShadow=!0,be.add(At)}xe.add(be),o(j,Ae,1.2,1.2,"StoneBench")},$e=new Ft(.075,.11,7.2,10),ot=new Ft(.16,.2,.35,10),qe=new ut(1.15,.1,.28),Le=new ut(1.22,.08,.34),fe=new ut(.95,.06,.62),Ce=(j,pe,Ae,Be=0)=>{const be=new lt;be.position.set(j,pe,Ae),be.rotation.y=Be;const nt=new ie(ot,Me);nt.position.set(0,.175,0),nt.castShadow=!0,nt.receiveShadow=!0,be.add(nt);const dt=new ie($e,Ge);dt.position.set(0,3.6,0),dt.castShadow=!0,dt.receiveShadow=!0,be.add(dt);const At=new ie(Le,Ge);At.position.set(.55,7.2,0),At.castShadow=!0,be.add(At);const vt=new ie(qe,le);vt.position.set(.55,7.12,0),be.add(vt);const Ht=new ie(fe,ce);Ht.position.set(0,7.52,0),Ht.rotation.z=.28,Ht.castShadow=!0,be.add(Ht),xe.add(be),a(j,Ae,.32,"SolarLamp")},F=new lt;F.name="CongVienCotCo",n.add(F);const se=-190;Oe(F,[0,.1,se],[98,.2,102],b,{cast:!1,receive:!0}),Oe(F,[0,.13,se],[90,.2,94],v,{cast:!1,receive:!0});const k=m(1.2,22),Y=m(21,1.2),me=m(.85,21);Oe(F,[0,.145,se],[4.6,.2,100],k,{cast:!1,receive:!0}),Oe(F,[0,.145,se],[96,.2,4.6],Y,{cast:!1,receive:!0}),Oe(F,[-31,.145,se],[3.2,.2,94],me,{cast:!1,receive:!0}),Oe(F,[31,.145,se],[3.2,.2,94],me,{cast:!1,receive:!0});const ye=new ie(new nn(50,50),I);ye.rotation.x=-Math.PI*.5,ye.position.set(0,.258,se),ye.receiveShadow=!0,ye.castShadow=!1,F.add(ye),te(F,[0,.44,se],2.55,2.75,.4,Me,{segs:36}),te(F,[0,.72,se],1.65,1.85,.22,Me,{segs:36}),te(F,[0,.88,se],.36,.44,.14,Ge,{segs:20}),te(F,[0,12.9,se],.085,.24,24,Ge,{segs:16});const Ye=new Ie({color:16107586,metalness:.9,roughness:.22}),z=new ie(new Hn(.24,16,12),Ye);z.position.set(0,25.05,se),z.castShadow=!0,F.add(z);let re=null;if(typeof document<"u"){const j=document.createElement("canvas");j.width=512,j.height=342;const pe=j.getContext("2d");pe.fillStyle="#da251d",pe.fillRect(0,0,512,342),pe.fillStyle="#ffff00",pe.beginPath();const Ae=256,Be=171,be=96,nt=37;for(let dt=0;dt<10;dt++){const At=-Math.PI*.5+dt*Math.PI/5,vt=dt%2===0?be:nt,Ht=Ae+Math.cos(At)*vt,Sn=Be+Math.sin(At)*vt;dt===0?pe.moveTo(Ht,Sn):pe.lineTo(Ht,Sn)}pe.closePath(),pe.fill(),re=new sa(j),re.colorSpace=Lt,re.anisotropy=8}const he=new Ie({map:re,color:re?16777215:14296349,roughness:.58,metalness:.02,side:an}),Pe=new nn(3.8,2.55,12,5);Pe.translate(1.9,0,0);const Ee=new Float32Array(Pe.attributes.position.array),it=new ie(Pe,he);it.position.set(.1,23.35,se),it.castShadow=!0,F.add(it),u.push({mesh:it,geo:Pe,basePos:Ee,phase:.25,span:3.8}),a(0,se,2.85,"CotCoPedestal"),_e(F,[0,4.2,se],16769192,26,32,l);for(const j of[-34,-14,14,34])He(j,.2,se-49,0),He(j,.2,se+49,Math.PI),Ce(j+6,.2,se-50,Math.PI*.5),Ce(j+6,.2,se+50,-Math.PI*.5);for(const j of[-32,-12,12,32])He(-47.2,.2,se+j,Math.PI*.5),He(47.2,.2,se+j,-Math.PI*.5),Ce(-48.2,.2,se+j+5,0),Ce(48.2,.2,se+j+5,Math.PI),Math.abs(j)>20&&(_e(F,[-52,7.2,se+j],16768158,32,36,l),_e(F,[52,7.2,se+j],16768158,32,36,l));for(const j of[-105,-70,-35,0,35])He(-46,.2,j,Math.PI*.5),He(46,.2,j,-Math.PI*.5),Ce(-47.2,.2,j+8,0),Ce(47.2,.2,j+8,Math.PI);for(const j of[-97,-27,43])_e(xe,[-52,7.2,j],16768158,30,36,l),_e(xe,[52,7.2,j],16768158,30,36,l);const Xe=new lt;Xe.name="StarForecourtAndHoBanNguyet",n.add(Xe);const Qe=m(8.5,6.2);Oe(Xe,[0,.14,-282],[38,.28,28],Qe,{cast:!1,receive:!0});const Fe=new ie(new nn(26,26),T);Fe.rotation.x=-Math.PI*.5,Fe.position.set(0,.296,-282),Fe.receiveShadow=!0,Fe.castShadow=!1,Xe.add(Fe),Oe(Xe,[0,.44,-282],[1.5,.3,1.5],Me),Oe(Xe,[0,1.45,-282],[1.1,2.3,1.1],Me),Oe(Xe,[0,2.72,-282],[.85,.35,.85],Me),o(0,-282,1.6,1.6,"StarMonumentStele");for(const j of[-15.5,15.5])Oe(Xe,[j,.42,-282],[4.2,.56,4.2],Me),Oe(Xe,[j,.72,-282],[3.5,.22,3.5],R),o(j,-282,4.3,4.3,"StarPlanter");const Je=-302.9,ct=m(1,1),gt=new ie(gu(0,Je,43,48.2,.36,48,.22),ct);gt.receiveShadow=!0,gt.castShadow=!1,Xe.add(gt);const Qt=new ie(gu(0,Je,41.4,43,.52,48,.25),Me);Qt.castShadow=!0,Qt.receiveShadow=!0,Xe.add(Qt),Oe(Xe,[0,.26,Je+1.2],[92,.52,3.2],Me);const $t=m(.8,2.8);for(const j of[.42,1.15,1.99,2.72]){const pe=Math.cos(j)*52,Ae=Je-Math.sin(j)*52;Oe(Xe,[pe,.16,Ae],[3.2,.3,12],$t,{rotY:j-Math.PI*.5,cast:!1,receive:!0})}const{mat:sn,uniforms:Kn}=Sy(),Zn=new ie(My(0,Je,41.5,.36,64,.025),sn);Zn.name="CrescentWaterSurface",Zn.receiveShadow=!1,Zn.castShadow=!1,Xe.add(Zn);const Mn=new lt;Mn.name="LotusBridgeGroup",Mn.visible=!1,Xe.add(Mn),Oe(Mn,[0,.34,-295.2],[8.2,.48,2.6],Me);const cs=44,$r=[],Jr=[],hs=[],E=[],W=[],oe=.42;for(let j=0;j<=cs;j++){const pe=j/cs,Ae=Gt.lerp(-296,-352,pe),Be=is(Ae),be=ic(Ae);if(E.push(new A(-be,Be,Ae)),W.push(new A(be,Be,Ae)),j<cs){const nt=(j+1)/cs,dt=Gt.lerp(-296,-352,nt),At=is(dt),vt=ic(dt);$r.push(-be,Be,Ae,be,Be,Ae,vt,At,dt,-be,Be,Ae,vt,At,dt,-vt,At,dt),Jr.push(-be*.45,pe*18,be*.45,pe*18,vt*.45,nt*18,-be*.45,pe*18,vt*.45,nt*18,-vt*.45,nt*18);const Ht=Be-oe,Sn=At-oe;hs.push(-be,Ht,Ae,-be,Be,Ae,-vt,At,dt,-be,Ht,Ae,-vt,At,dt,-vt,Sn,dt),hs.push(be,Be,Ae,be,Ht,Ae,vt,Sn,dt,be,Be,Ae,vt,Sn,dt,vt,At,dt),hs.push(-be,Ht,Ae,vt,Sn,dt,be,Ht,Ae,-be,Ht,Ae,-vt,Sn,dt,vt,Sn,dt)}}const ae=new Vt;ae.setAttribute("position",new mt($r,3)),ae.setAttribute("uv",new mt(Jr,2)),ae.computeVertexNormals();const q=new ie(ae,Q);q.castShadow=!0,q.receiveShadow=!0,Mn.add(q);const ze=new Vt;ze.setAttribute("position",new mt(hs,3)),ze.computeVertexNormals();const Ke=new ie(ze,Me);Ke.castShadow=!0,Ke.receiveShadow=!0,Mn.add(Ke);const et=new Ft(.032,.036,1.15,6);for(const j of[E,W]){for(const pe of[.28,.62,1.08]){const Ae=j.map(dt=>new A(dt.x,dt.y+pe,dt.z)),Be=new rs(Ae),be=pe>1?.062:.028,nt=new ie(new Wi(Be,52,be,8,!1),Ue);nt.castShadow=!1,Mn.add(nt)}for(let pe=0;pe<j.length;pe+=3){const Ae=j[pe],Be=new ie(et,Ge);Be.position.set(Ae.x,Ae.y+.58,Ae.z),Be.castShadow=!1,Mn.add(Be)}}const tt=is(-324),pt=_e(Mn,[0,tt+5.2,-324],16735431,58,44,c);_e(Mn,[0,is(-304)+2.6,-304],3207896,26,28,c),_e(Mn,[0,is(-344)+2.6,-344],3207896,26,28,c);const at=new lt;at.name="CongChinhKTXKhuB",n.add(at);const st=112,bt=m(6.6,5.2);for(const j of[-22,22])Oe(at,[j,.12,99],[30,.24,24],bt,{cast:!1,receive:!0}),Oe(at,[j,.16,99],[26,.24,20],R,{cast:!1,receive:!0});Oe(at,[0,1.85,st],[17.8,3.4,1.1],Ne),o(0,st,18,1.4,"GateMainWall");const Tt=new ie(new nn(16.8,3),H);Tt.position.set(0,1.95,st+.58),Tt.castShadow=!1,Tt.receiveShadow=!1,at.add(Tt);for(let j=0;j<5;j++){const pe=4.5+j*.52,Ae=35.6-j*.7,Be=5.2-j*.3;Oe(at,[0,pe,st],[Ae,.24,Be],Se)}for(const j of[-12.2,12.2])Oe(at,[j,3.4,st],[1.1,6.8,2.2],Me),o(j,st,1.3,2.4,"GateCanopyPier");for(const j of[-29.5,29.5])Oe(at,[j,1.6,st-1.5],[4.6,3.2,4.2],we),Oe(at,[j,2.1,st-1.5],[4.68,1.05,4.28],ue,{cast:!1}),Oe(at,[j,3.45,st-1.5],[6.2,.5,5.8],ee),o(j,st-1.5,5,4.6,"GateGuardBooth");Oe(at,[0,.54,102],[16.5,1.08,3.2],Me),o(0,102,16.8,3.5,"GateFlagPlinth");const jt=new Hn(.1,10,8);for(let j=-2;j<=2;j++){const pe=j*3.2;te(at,[pe,6.2,102],.045,.08,11.4,Ge,{segs:10});const Ae=new ie(jt,We);Ae.position.set(pe,11.96,102),Ae.castShadow=!0,at.add(Ae);const Be=new nn(2.1,1.35,14,6);Be.translate(1.05,0,0);const be=Float32Array.from(Be.attributes.position.array),nt=new ie(Be,Re);nt.position.set(pe+.05,10.95,102),nt.castShadow=!0,nt.receiveShadow=!1,at.add(nt),u.push({mesh:nt,geo:Be,basePos:be,phase:(j+2)*.78})}_e(at,[0,5.6,st+6.5],16769192,36,36,l);const Bt=async j=>{try{return await t.loadAsync(Td(j))}catch(pe){return console.warn(`[landmarks] Could not load model "${j}":`,pe),null}},[Et,ht,en,Rt]=await Promise.all([Bt("ornamental_shrub"),Bt("lotus_pavilion"),Bt("tropical_tree"),Bt("flame_tree")]);if(Et){const j=Io(Et,{isFoliage:!0}),pe=[[15.2,0],[13.4,-.22],[13.4,.22],[17.1,-.2],[17.1,.2]];for(let Ae=0;Ae<4;Ae++){const Be=Ae*Math.PI*.5+Math.PI*.25;for(let be=0;be<pe.length;be++){const[nt,dt]=pe[be],At=Math.cos(Be+dt)*nt,vt=se+Math.sin(Be+dt)*nt,Ht=j.clone(!0);Ht.position.set(At,.24,vt),Ht.rotation.y=Be+be*1.1,Ht.scale.set(1.15,.95,1.15),F.add(Ht),a(At,vt,.72,"OrnamentalShrub")}}for(const Ae of[-15.5,15.5]){const Be=j.clone(!0);Be.position.set(Ae,.8,-282),Be.scale.set(1.25,1.05,1.25),Xe.add(Be)}}const Cn=[];if(ht){const j=Io(ht,{isFoliage:!1});j.position.set(0,tt,-324),j.scale.setScalar(1.14),j.traverse(pe=>{if(pe.isMesh&&pe.material){const Ae=Array.isArray(pe.material)?pe.material:[pe.material];for(const Be of Ae)Be.emissive&&Cn.push(Be)}}),Mn.add(j)}const Rn=new lt;Rn.name="CampusCourtyardGrounds",n.add(Rn);const Wt=new Ie({map:In(e,"grass_park_albedo",{srgb:!0,repeatX:18,repeatY:18,wrap:!0}),color:new ne(7312472),roughness:.94,metalness:0}),jn=m(14,24),kt=new Ie({color:12764876,roughness:.78,metalness:.04}),Pn=[{x:-135,z:-26,w:136,d:186,mat:jn,y:.06},{x:-135,z:-26,w:128,d:178,mat:Wt,y:.085},{x:-135,z:-190,w:136,d:102,mat:jn,y:.06},{x:-135,z:-190,w:128,d:94,mat:Wt,y:.085},{x:-135,z:-332,w:136,d:146,mat:Wt,y:.06},{x:135,z:105,w:136,d:40,mat:jn,y:.06},{x:135,z:-26,w:136,d:186,mat:jn,y:.06},{x:135,z:-26,w:128,d:178,mat:Wt,y:.085},{x:135,z:-190,w:136,d:102,mat:jn,y:.06},{x:135,z:-190,w:128,d:94,mat:Wt,y:.085},{x:135,z:-332,w:136,d:146,mat:Wt,y:.06},{x:0,z:-342,w:98,d:158,mat:Wt,y:.05},{x:-390,z:-140,w:370,d:1100,mat:Wt,y:.04},{x:390,z:-140,w:370,d:1100,mat:Wt,y:.04},{x:0,z:-570,w:1150,d:310,mat:Wt,y:.04},{x:0,z:320,w:1150,d:340,mat:Wt,y:.04}];for(const j of Pn)Oe(Rn,[j.x,j.y*.5,j.z],[j.w,j.y,j.d],j.mat,{cast:!1,receive:!0});for(const j of[-66,-50,50,66])Oe(Rn,[j,.09,-26],[.45,.18,186],kt,{cast:!1,receive:!0}),Oe(Rn,[j,.09,-190],[.45,.18,102],kt,{cast:!1,receive:!0});const Xt=mu(9090),rn=140,pn=new Hn(14.5,10,7,0,Math.PI*2,0,Math.PI*.62);pn.scale(1.25,.72,1.25);const lr=new Ie({color:3892028,roughness:.96,metalness:0}),Fn=new yr(pn,lr,rn);Fn.castShadow=!1,Fn.receiveShadow=!1;const pa=64,Oc=new ut(1,1,1);Oc.translate(0,.5,0);const Nd=new Ie({color:9347253,roughness:.88,metalness:.04}),cr=new yr(Oc,Nd,pa);cr.castShadow=!1,cr.receiveShadow=!1;const ai=new zt;for(let j=0;j<rn;j++){const pe=j/rn*Math.PI*2+(Xt()-.5)*.04,Ae=390+Xt()*95;ai.position.set(Math.cos(pe)*Ae,0,-135+Math.sin(pe)*Ae),ai.rotation.set(0,Xt()*Math.PI*2,0);const Be=.8+Xt()*.95;ai.scale.set(Be*1.15,Be*(.75+Xt()*.65),Be*1.15),ai.updateMatrix(),Fn.setMatrixAt(j,ai.matrix)}Fn.instanceMatrix.needsUpdate=!0,Rn.add(Fn);for(let j=0;j<pa;j++){const pe=j/pa*Math.PI*2+(Xt()-.5)*.05,Ae=485+Xt()*115,Be=18+Xt()*34,be=16+Xt()*26,nt=24+Xt()*64;ai.position.set(Math.cos(pe)*Ae,0,-135+Math.sin(pe)*Ae),ai.rotation.set(0,Xt()*Math.PI,0),ai.scale.set(Be,nt,be),ai.updateMatrix(),cr.setMatrixAt(j,ai.matrix)}cr.instanceMatrix.needsUpdate=!0,Rn.add(cr);const ma=new lt;ma.name="CampusTrees",n.add(ma);const Bc=en?Io(en,{isFoliage:!0}):null,Qr=Rt?Io(Rt,{isFoliage:!0}):null;if(Bc||Qr){const j=mu(2026),pe=[];for(const be of[-39,-24,-10,10,24,39])pe.push({x:be,y:.16,z:-148,isFlame:!1}),pe.push({x:be,y:.16,z:-232,isFlame:!1});for(const be of[-220,-206,-174,-160])pe.push({x:-39,y:.16,z:be,isFlame:!1}),pe.push({x:39,y:.16,z:be,isFlame:!1});const Ae=[-285,-264,-236,-190,-144,-112,-75,-35,5,45,88];for(const be of Ae){const nt=be===-190?-180:be,dt=be===-75?-66:be;pe.push({x:-68,y:.12,z:nt,isFlame:Math.round(Math.abs(be))%7===0}),pe.push({x:68,y:.12,z:dt,isFlame:Math.round(Math.abs(be))%5===0})}for(const be of[-34,-20,-8,8,20,34])pe.push({x:be,y:.15,z:-116,isFlame:!1}),pe.push({x:be,y:.15,z:60,isFlame:!1});for(let be=0;be<12;be++){const nt=.16+Math.PI*.88*be/11;Math.abs(Math.cos(nt))<.16||pe.push({x:Math.cos(nt)*53.5,y:.16,z:Je-Math.sin(nt)*53.5,isFlame:be%5===0})}const Be=[{x:-31,y:.16,z:93,isFlame:!1},{x:-13,y:.16,z:93,isFlame:!1},{x:-31,y:.16,z:105,isFlame:!1},{x:13,y:.16,z:93,isFlame:!1},{x:31,y:.16,z:93,isFlame:!1},{x:31,y:.16,z:105,isFlame:!1},{x:-40,y:.12,z:118,isFlame:!0},{x:40,y:.12,z:118,isFlame:!0},{x:-74,y:.12,z:116,isFlame:!1},{x:74,y:.12,z:116,isFlame:!1}];for(const be of Be)pe.push(be);for(const be of pe){if(vy(be.x,be.z,1.4)||xy(be.x,be.z,4.6))continue;const nt=be.isFlame&&Qr?Qr:Bc||Qr;if(!nt)continue;const dt=nt.clone(!0);dt.position.set(be.x,be.y,be.z),dt.rotation.y=j()*Math.PI*2;const At=.92+j()*.4;dt.scale.setScalar(At),ma.add(dt),a(be.x,be.z,.55,be.isFlame?"FlameTree":"ShadeTree")}}function ga(){const j=Math.max(0,d);for(const Ae of l){const Be=Ae.baseIntensity*j;Ae.light.intensity=Be,Ae.light.visible=Be>.01}const pe=f?j:0;for(const Ae of c){const Be=Ae.baseIntensity*pe;Ae.light.intensity=Be,Ae.light.visible=Be>.01}H.emissiveIntensity=.14+j*1.85,Ue.emissiveIntensity=.35+j*3.6,le.emissiveIntensity=.16+j*2.8;for(const Ae of Cn)Ae.emissiveIntensity=.45+j*2.2;Kn.uNight.value=j,Kn.uLotus.value=f?1:0}function Ud(j){f=!!j,Mn.visible=f,ga()}function Fd(j){d=Math.max(0,Number(j)||0),ga()}function Od(j){const pe=Gt.clamp(Number(j)||0,0,1);p.roughness=Gt.lerp(.94,.16,pe),p.metalness=Gt.lerp(.02,.24,pe),p.envMapIntensity=Gt.lerp(.65,1.95,pe);const Ae=Gt.lerp(.71,.48,pe),Be=Gt.lerp(.74,.5,pe),be=Gt.lerp(.77,.53,pe);p.color.setRGB(Ae,Be,be);for(const nt of h)nt.mat.roughness=Gt.lerp(nt.dryRough,nt.wetRough,pe),nt.mat.envMapIntensity=Gt.lerp(nt.dryEnv,nt.wetEnv,pe)}function Bd(j){const pe=Number(j)||0;for(let Ae=0;Ae<u.length;Ae++){const Be=u[Ae],be=Be.geo.attributes.position,nt=be.array,dt=Be.basePos,At=1/(Be.span||2.1);for(let vt=0;vt<nt.length;vt+=3){const Ht=dt[vt],Sn=dt[vt+1],$n=Ht*At,gi=Math.sin($n*4.8-pe*4.2+Be.phase)*.14+Math.sin($n*9.2-pe*6.4+Sn*1.4+Be.phase)*.045;nt[vt+2]=gi*$n}be.needsUpdate=!0,Be.mesh.rotation.y=Math.sin(pe*2.1+Be.phase)*.14}if(Kn.uTime.value=pe,f&&d>.01){const Ae=.92+.08*Math.sin(pe*2.4);pt.intensity=58*d*Ae}}return ga(),{group:n,colliders:s,asphaltMat:p,setLotusVisible:Ud,setNightLights:Fd,setRainWetness:Od,update:Bd}}const _u=8.5,bi=.34,by=.72,Do={xMin:-192,xMax:192,zMin:-396,zMax:162};function bn(i,e,t){return Math.max(e,Math.min(t,i))}function li(i,e,t){return i+(e-i)*t}function Ty(i,e){let t=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return t<-Math.PI&&(t+=Math.PI*2),t}function As(i,e){if(!i)return!1;if(i instanceof Set){for(let t=0;t<e.length;t++)if(i.has(e[t]))return!0;return!1}if(i instanceof Map){for(let t=0;t<e.length;t++)if(i.get(e[t]))return!0;return!1}for(let t=0;t<e.length;t++)if(i[e[t]])return!0;return!1}function Ey(i){if(!i)return null;if(typeof i.minX=="number"&&typeof i.maxX=="number")return{minX:i.minX,maxX:i.maxX,minZ:i.minZ,maxZ:i.maxZ};if(typeof i.xMin=="number"&&typeof i.xMax=="number")return{minX:i.xMin,maxX:i.xMax,minZ:i.zMin,maxZ:i.zMax};if(i.min&&i.max&&typeof i.min.x=="number")return{minX:i.min.x,maxX:i.max.x,minZ:i.min.z,maxZ:i.max.z};if(typeof i.x=="number"&&typeof i.z=="number"){const e=typeof i.hx=="number"?i.hx:typeof i.w=="number"?i.w*.5:0,t=typeof i.hz=="number"?i.hz:typeof i.d=="number"?i.d*.5:0;if(e>0&&t>0)return{minX:i.x-e,maxX:i.x+e,minZ:i.z-t,maxZ:i.z+t}}if(typeof i.cx=="number"&&typeof i.cz=="number"){const e=typeof i.hw=="number"?i.hw:typeof i.w=="number"?i.w*.5:0,t=typeof i.hd=="number"?i.hd:typeof i.d=="number"?i.d*.5:0;if(e>0&&t>0)return{minX:i.cx-e,maxX:i.cx+e,minZ:i.cz-t,maxZ:i.cz+t}}return null}function Ay(i,e,t,n){for(let s=0;s<Br.length;s++){const r=Br[s];if(e>r.xMin&&i<r.xMax&&n>r.zMin&&t<r.zMax)return!0}return!1}function il(i,e){const t=Math.abs(e+324);if(t>32)return 0;const n=ic(e)+.35;if(Math.abs(i)>n)return 0;if(t<=28)return is(e);const s=1-(t-28)/4,r=s*s*(3-2*s);return is(e)*r}function It(i,e,t,n,s=10){const r=new A().subVectors(e,i),o=r.length(),a=new Ft(t,t,o,s,1,!1),l=new ie(a,n);return l.position.addVectors(i,e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new A(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,l}function sl(i,e=6.5){const t=[],n=i.length;for(let o=0;o<n;o++){const a=i[(o-1+n)%n],l=i[o],c=i[(o+1)%n],h=new ve(l[0]-a[0],l[1]-a[1]),u=new ve(c[0]-l[0],c[1]-l[1]),d=h.length(),f=u.length(),g=Math.min(e,d*.35,f*.35);h.normalize(),u.normalize();const _=new ve(l[0]-h.x*g,l[1]-h.y*g),p=new ve(l[0],l[1]),m=new ve(l[0]+u.x*g,l[1]+u.y*g),b=6;for(let y=0;y<=b;y++){const v=y/b,R=1-v,C=R*R*_.x+2*R*v*p.x+v*v*m.x,I=R*R*_.y+2*R*v*p.y+v*v*m.y;t.push(new ve(C,I))}}const s=[];let r=0;for(let o=0;o<t.length;o++){const a=t[o],l=t[(o+1)%t.length],c=a.distanceTo(l);s.push(c),r+=c}return{pts:t,segLengths:s,totalLength:r}}function vu(i,e){const{pts:t,segLengths:n,totalLength:s}=i;let r=(e%s+s)%s;for(let o=0;o<t.length;o++){const a=n[o];if(r<=a||o===t.length-1){const l=t[o],c=t[(o+1)%t.length],h=a>1e-5?r/a:0,u=li(l.x,c.x,h),d=li(l.y,c.y,h),f=c.x-l.x,g=c.y-l.y,_=Math.atan2(-f,-g);return{x:u,z:d,yaw:_,dirX:f/(a||1),dirZ:g/(a||1)}}r-=a}return{x:t[0].x,z:t[0].y,yaw:0,dirX:0,dirZ:-1}}function Cy(i,e){const t=document.createElement("canvas");t.width=512,t.height=1024;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,1024);s.addColorStop(0,"#0b1e33"),s.addColorStop(.24,"#0f2942"),s.addColorStop(1,"#091827"),n.fillStyle=s,n.fillRect(0,0,512,1024);const r=n.createLinearGradient(0,0,512,195);r.addColorStop(0,"#00a8e8"),r.addColorStop(1,"#0068a8"),n.fillStyle=r,n.fillRect(16,16,480,180),n.fillStyle="#ff7a1a",n.fillRect(16,196,480,10),n.fillStyle="#ffffff",n.font='bold 26px "Segoe UI", Arial, sans-serif',n.textAlign="left",n.fillText("KTX KHU B · ĐHQG-HCM",36,60),n.fillStyle="#d9f4ff",n.font='600 22px "Segoe UI", Arial, sans-serif',n.fillText("TRẠM XE ĐẠP CÔNG CỘNG",36,94),n.fillStyle="#ffffff",n.beginPath(),n.roundRect(36,114,152,64,12),n.fill(),n.fillStyle="#0068a8",n.font='900 42px "Segoe UI", Arial, sans-serif',n.textAlign="center",n.fillText(i.id,112,161),n.fillStyle="rgba(0, 20, 42, 0.35)",n.beginPath(),n.roundRect(204,118,272,56,12),n.fill(),n.fillStyle="#8ef9c3",n.font='bold 22px "Segoe UI", Arial, sans-serif',n.textAlign="center",n.fillText(`${i.docks} KHÓA · MIỄN PHÍ SV`,340,153),n.fillStyle="#122f4b",n.beginPath(),n.roundRect(24,224,464,92,14),n.fill(),n.strokeStyle="#256fa3",n.lineWidth=2,n.stroke(),n.fillStyle="#ffffff",n.font='bold 24px "Segoe UI", Arial, sans-serif',n.textAlign="center";const o=i.name.replace(/^Trạm \d+\s*·\s*/,"");n.fillText(o,256,265),n.fillStyle="#7dd3fc",n.font='600 18px "Segoe UI", Arial, sans-serif',n.fillText(`MÃ TRẠM ${i.id}  •  MỞ CỬA 24/7`,256,298);const a=28,l=336,c=456,h=446;n.fillStyle="#071726",n.beginPath(),n.roundRect(a,l,c,h,16),n.fill(),n.strokeStyle="#1e5078",n.lineWidth=3,n.stroke();const u=y=>a+c*.5+y/190*(c-60),d=y=>l+34+(y+325)/475*(h-68);n.strokeStyle="#1f4d73",n.lineWidth=10,n.lineCap="round",n.beginPath(),n.moveTo(u(-58),d(-290)),n.lineTo(u(-58),d(136)),n.moveTo(u(58),d(-290)),n.lineTo(u(58),d(136)),[-250,-130,76,136].forEach(y=>{n.moveTo(u(-88),d(y)),n.lineTo(u(88),d(y))}),n.stroke(),n.fillStyle="rgba(34, 197, 94, 0.25)",n.beginPath(),n.arc(u(0),d(-190),26,0,Math.PI*2),n.fill(),n.strokeStyle="#4ade80",n.lineWidth=2,n.stroke(),n.fillStyle="rgba(14, 165, 233, 0.35)",n.beginPath(),n.ellipse(u(0),d(-312),44,16,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(22, 163, 74, 0.22)",n.fillRect(u(-32),d(-90),u(32)-u(-32),d(28)-d(-90)),n.strokeStyle="rgba(248, 113, 113, 0.65)",n.lineWidth=2,n.strokeRect(u(-32),d(-90),u(32)-u(-32),d(28)-d(-90)),n.fillStyle="#94a3b8",n.font='bold 13px "Segoe UI", Arial, sans-serif',n.textAlign="center",n.fillText("HỒ BÁN NGUYỆT",u(0),d(-310)+4),n.fillText("CV CỘT CỜ",u(0),d(-186)),n.fillText("KHU THỂ THAO",u(0),d(-30)),n.fillText("CỔNG CHÍNH",u(0),d(122)),e.forEach(y=>{const v=u(y.x),R=d(y.z),C=y.id===i.id;C&&(n.fillStyle="rgba(255, 138, 0, 0.28)",n.beginPath(),n.arc(v,R,22,0,Math.PI*2),n.fill(),n.strokeStyle="#ff9f1c",n.lineWidth=3,n.beginPath(),n.arc(v,R,14,0,Math.PI*2),n.stroke()),n.fillStyle=C?"#ff7a1a":"#00d4ff",n.beginPath(),n.arc(v,R,C?8:5.5,0,Math.PI*2),n.fill(),n.fillStyle=C?"#fff3c4":"#cbd5e1",n.font=C?'bold 14px "Segoe UI", Arial, sans-serif':'600 11px "Segoe UI", Arial, sans-serif',n.textAlign=v<a+c*.5?"right":"left";const I=v<a+c*.5?-11:11;n.fillText(y.id,v+I,R+4)}),n.fillStyle="#0f2c46",n.beginPath(),n.roundRect(24,804,464,194,16),n.fill(),n.strokeStyle="#00a8e8",n.lineWidth=2,n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.roundRect(42,824,148,148,10),n.fill();const f=11,g=11,_=56,p=838;n.fillStyle="#081826";const m=parseInt(i.id.replace(/\D/g,""),10)||1;for(let y=0;y<f;y++)for(let v=0;v<f;v++){const R=y<3&&v<3||y<3&&v>=f-3||y>=f-3&&v<3,C=(y*17+v*31+m*13^y*v+7)%5;(R||C<2)&&n.fillRect(_+v*g,p+y*g,g-1,g-1)}n.textAlign="left",n.fillStyle="#38bdf8",n.font='bold 21px "Segoe UI", Arial, sans-serif',n.fillText("HƯỚNG DẪN MƯỢN / TRẢ",210,858),n.fillStyle="#e2e8f0",n.font='600 18px "Segoe UI", Arial, sans-serif',n.fillText("1. Đạp vào vùng trạm ≤ 8.5m",210,894),n.fillText("2. Nhấn phím [E] để Check-in",210,924),n.fillText("3. Nhận trạm đích mới 1–10",210,954),n.fillStyle="#4ade80",n.font='bold 17px "Segoe UI", Arial, sans-serif',n.fillText("● ĐÈN XANH: TRẠM SẴN SÀNG",210,984);const b=new sa(t);return b.colorSpace=Lt,b.anisotropy=16,b.needsUpdate=!0,b}function Ry(i){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");t.fillStyle="#071018",t.fillRect(0,0,512,96),t.fillStyle="#34d399",t.font='bold 34px "Segoe UI", Arial, sans-serif',t.textAlign="center",t.fillText(i,256,44),t.fillStyle="#fde047",t.font='bold 22px "Segoe UI", Arial, sans-serif',t.fillText("XE BUÝT ĐIỆN XANH · ĐHQG-HCM",256,78);const n=new sa(e);return n.colorSpace=Lt,n.anisotropy=16,n.needsUpdate=!0,n}function Py(){return{tire:new Ie({color:1579808,roughness:.86,metalness:.05}),rim:new Ie({color:14015973,roughness:.24,metalness:.86}),spoke:new Ie({color:12766422,roughness:.28,metalness:.9}),chrome:new Ie({color:14870768,roughness:.18,metalness:.92}),darkSteel:new Ie({color:2502972,roughness:.42,metalness:.72}),saddle:new Ie({color:1974566,roughness:.74,metalness:.08}),grip:new Ie({color:1843238,roughness:.9,metalness:.02}),reflector:new Ie({color:16747546,emissive:16733440,emissiveIntensity:.25,roughness:.25,metalness:.1}),frameCyan:new Ie({color:43240,roughness:.24,metalness:.42}),frameOrange:new Ie({color:16739115,roughness:.26,metalness:.38}),basket:new Ie({color:2042167,roughness:.48,metalness:.65}),headlightOn:new Ie({color:16775393,emissive:16770208,emissiveIntensity:.9,roughness:.15,metalness:.1}),taillightOn:new Ie({color:16722488,emissive:16717348,emissiveIntensity:.85,roughness:.2,metalness:.1})}}function Ly(){const i=new ks(.312,.03,12,32);i.rotateY(Math.PI*.5);const e=new ks(.282,.013,8,28);e.rotateY(Math.PI*.5);const t=new Ft(.024,.024,.09,10);t.rotateZ(Math.PI*.5);const n=new Ft(.075,.075,.005,16);n.rotateZ(Math.PI*.5);const s=[];for(let a=0;a<10;a++){const l=new Ft(.0028,.0028,.55,5);l.rotateX(a/10*Math.PI),s.push(l)}const r=Ax(s,!1);s.forEach(a=>a.dispose());const o=new ks(.355,.021,8,18,Math.PI*.68);return o.rotateY(Math.PI*.5),{tireGeo:i,rimGeo:e,hubGeo:t,discGeo:n,spokeGeo:r,fenderGeo:o}}function xu(i,e,t=10,n=!0){const s=new lt,r=new ie(i.tireGeo,e.tire);r.castShadow=!0,r.receiveShadow=!0,s.add(r);const o=new ie(i.rimGeo,e.rim);o.castShadow=!1,o.receiveShadow=!0,s.add(o);const a=new ie(i.hubGeo,e.chrome);if(s.add(a),n){const c=new ie(i.discGeo,e.rim);c.position.x=-.038,s.add(c)}const l=new ie(i.spokeGeo,e.spoke);if(s.add(l),n){const c=new ie(new ut(.014,.024,.06),e.reflector);c.position.set(0,.21,0),s.add(c)}return s}function Ed(i,e,t={}){const{frameMat:n=e.frameCyan,detailed:s=!0,headlightMat:r=e.headlightOn,taillightMat:o=e.taillightOn}=t,a=new lt,l=new lt;a.add(l);const c=new A(0,.3,.06),h=new A(0,.78,.2),u=new A(0,.67,-.39),d=new A(0,.87,-.34),f=new A(-.056,bi,.54),g=new A(.056,bi,.54),_=new A(-.032,.3,.06),p=new A(.032,.3,.06),m=new A(-.022,.76,.195),b=new A(.022,.76,.195);l.add(It(c,h,.019,n)),l.add(It(c,u,.022,n)),l.add(It(h,d,.017,n)),l.add(It(u,d,.024,n,12)),l.add(It(_,f,.011,n,8)),l.add(It(p,g,.011,n,8)),l.add(It(m,f,.01,n,8)),l.add(It(b,g,.01,n,8));const y=new ie(new Ft(.028,.028,.085,12),e.darkSteel);y.rotation.z=Math.PI*.5,y.position.copy(c),l.add(y);const v=new A(0,.93,.245);l.add(It(h,v,.014,e.chrome,10));const R=new lt;R.position.set(0,.955,.25);const C=new ie(new Hn(.11,14,10),e.saddle);C.scale.set(.95,.34,1.35),C.castShadow=!0,R.add(C);const I=new ie(new ra(.048,.14,10),e.saddle);I.rotation.x=-Math.PI*.5,I.scale.set(1,1,.55),I.position.set(0,-.005,-.115),R.add(I),l.add(R);const N=xu(i,e,s?12:8,s);N.position.set(0,bi,.54),l.add(N);const T=new ie(i.fenderGeo,e.darkSteel);T.position.set(0,bi,.54),T.rotation.x=-.58,l.add(T),l.add(It(new A(-.075,.72,.25),new A(-.075,.72,.66),.007,e.darkSteel,6)),l.add(It(new A(.075,.72,.25),new A(.075,.72,.66),.007,e.darkSteel,6)),l.add(It(new A(-.075,.72,.66),new A(.075,.72,.66),.007,e.darkSteel,6));const x=new ie(new ut(.085,.032,.025),o);x.position.set(0,.72,.675),l.add(x);const P=new lt;P.position.copy(c),l.add(P);const H=new ie(new Ft(.088,.088,.012,20),e.chrome);H.rotation.z=Math.PI*.5,H.position.x=.056,P.add(H),l.add(It(new A(.064,.36,.08),new A(.064,.36,.52),.014,e.darkSteel,8));const G=It(new A(-.058,0,0),new A(-.058,-.165,0),.009,e.chrome,8);P.add(G);const V=It(new A(.062,0,0),new A(.062,.165,0),.009,e.chrome,8);P.add(V);const $=new ut(.095,.02,.068),Q=new ie($,e.grip);Q.position.set(-.115,-.165,0),P.add(Q);const X=new ie($,e.grip);X.position.set(.118,.165,0),P.add(X);const U=new lt;U.position.set(0,0,-.44),l.add(U);const Me=xu(i,e,s?12:8,s);Me.position.set(0,bi,-.1),U.add(Me);const we=new ie(i.fenderGeo,e.darkSteel);we.position.set(0,bi,-.1),we.rotation.x=-.35,U.add(we);const Ne=new A(-.044,.68,.04),Ge=new A(.044,.68,.04),We=new A(-.056,bi,-.1),ce=new A(.056,bi,-.1);U.add(It(Ne,Ge,.017,n,8)),U.add(It(Ne,We,.013,n,8)),U.add(It(Ge,ce,.013,n,8));const Se=new A(0,.87,.095),ee=new A(0,1.055,.065);U.add(It(Se,ee,.014,e.chrome,10));const ue=new rs([new A(-.31,1.06,.145),new A(-.18,1.065,.075),new A(0,1.055,.065),new A(.18,1.065,.075),new A(.31,1.06,.145)]),Re=new ie(new Wi(ue,22,.012,8,!1),e.chrome);Re.castShadow=!0,U.add(Re);const Ue=It(new A(-.22,1.062,.098),new A(-.315,1.06,.148),.0175,e.grip,10),le=It(new A(.22,1.062,.098),new A(.315,1.06,.148),.0175,e.grip,10);U.add(Ue,le);const Oe=new lt;Oe.position.set(.185,1.088,.082);const te=new ie(new Hn(.024,12,8,0,Math.PI*2,0,Math.PI*.55),e.chrome);Oe.add(te);const _e=new ie(new ut(.012,.008,.028),e.darkSteel);_e.position.set(-.022,.004,.012),Oe.add(_e),U.add(Oe);const L=new lt;L.position.set(0,.87,-.11),U.add(L);const Ve=.31,ge=.22,ke=.21;L.add(It(new A(-.08,-.12,.1),new A(-.11,-.09,-.04),.006,e.darkSteel,6)),L.add(It(new A(.08,-.12,.1),new A(.11,-.09,-.04),.006,e.darkSteel,6)),[{y:ke*.5,scale:1},{y:0,scale:.92},{y:-ke*.5,scale:.84}].forEach(({y:B,scale:O})=>{const w=Ve*.5*O,K=ge*.5*O,J=new A(-w,B,-K),xe=new A(w,B,-K),Ze=new A(w,B,K),de=new A(-w,B,K);L.add(It(J,xe,.0055,e.basket,6)),L.add(It(xe,Ze,.0055,e.basket,6)),L.add(It(Ze,de,.0055,e.basket,6)),L.add(It(de,J,.0055,e.basket,6))}),[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]].forEach(([B,O])=>{const w=new A(B*Ve*.5,ke*.5,O*ge*.5),K=new A(B*Ve*.42,-ke*.5,O*ge*.42);L.add(It(K,w,.0045,e.basket,5))});const De=new ie(new ut(Ve*.84,.008,ge*.84),e.basket);De.position.y=-ke*.5,L.add(De);const S=new lt;S.position.set(0,.72,-.22),U.add(S);const M=new ie(new Ft(.032,.025,.068,12),e.chrome);M.rotation.x=Math.PI*.5,S.add(M);const D=new ie(new Ac(.028,12),r);return D.position.z=-.035,D.rotation.y=Math.PI,S.add(D),{root:a,leanGroup:l,frontSteerGroup:U,frontWheel:Me,rearWheel:N,crankGroup:P,leftPedal:Q,rightPedal:X,bellLever:_e,lampGroup:S}}function Iy(i){const e=Math.abs(i.yaw);if(Math.abs(e-Math.PI*.5)<.2){let t=i.x;return i.x<-58?t=-64.2:i.x<0?t=-49.8:i.x<58?t=49.8:t=64.2,{x:t,y:0,z:i.z,yaw:i.x<0?0:Math.PI}}return i.id==="ST01"?{x:-49.5,y:0,z:i.z,yaw:0}:i.id==="ST09"?{x:i.x,y:0,z:i.z+5.2,yaw:-Math.PI*.5}:i.id==="ST10"?{x:i.x,y:0,z:i.z+5,yaw:Math.PI*.5}:{x:i.x,y:0,z:i.z+5.2,yaw:0}}function Dy(i,e,t,n){const s=new lt;s.name="KTXBikeStationsGroup",i.add(s);const r=new Ie({color:13686750,roughness:.85,metalness:.05}),o=new Ie({color:43240,roughness:.35,metalness:.25}),a=new Ie({color:2503224,roughness:.32,metalness:.78}),l=new Ie({color:13358561,roughness:.22,metalness:.88}),c=new yn({color:12577279,roughness:.14,metalness:.05,transmission:.45,transparent:!0,opacity:.62}),h=new Ie({color:16775142,emissive:16770221,emissiveIntensity:.45,roughness:.2}),u=new Ie({color:1451062,roughness:.35,metalness:.72}),d=[];return Vi.forEach((f,g)=>{const _=new lt;_.name=`BikeStation_${f.id}`,_.position.set(f.x,0,f.z),_.rotation.y=f.yaw,s.add(_);const p=new ie(new ut(7.4,.08,2.3),r);p.position.set(0,.04,0),p.castShadow=!1,p.receiveShadow=!0,_.add(p);const m=new ie(new ut(7.44,.03,.08),o);m.position.set(0,.075,1.13),m.receiveShadow=!0,_.add(m);const b=-2.1,y=3.3,v=y-b,R=(b+y)*.5,C=new ie(new ut(v,.14,.18),a);C.position.set(R,.52,-.78),C.castShadow=!0,C.receiveShadow=!0,_.add(C);const I=new ie(new ut(v,.05,.08),l);I.position.set(R,.22,-.78),I.castShadow=!0,_.add(I),[-2,-.2,1.5,3.2].forEach(Oe=>{const te=new ie(new Ft(.045,.052,.58,10),a);te.position.set(Oe,.34,-.78),te.castShadow=!0,te.receiveShadow=!0,_.add(te)}),[-2,.6,3.2].forEach(Oe=>{const te=new ie(new Ft(.055,.06,2.38,10),a);te.position.set(Oe,1.24,-.96),te.castShadow=!0,te.receiveShadow=!0,_.add(te);const _e=It(new A(Oe,2.38,-.96),new A(Oe,2.52,.92),.036,a,8);_.add(_e)});const N=new ie(new ut(5.6,.035,1.92),c);N.position.set(.6,2.48,-.02),N.rotation.x=-.07,N.castShadow=!1,N.receiveShadow=!1,_.add(N);const T=new ie(new ut(5.3,.028,.06),h);T.position.set(.6,2.39,-.82),_.add(T);const x=6,P=new Ie({color:65416,emissive:58998,emissiveIntensity:1.2,roughness:.2}),H=[];for(let Oe=0;Oe<x;Oe++){const te=b+.42+Oe*((v-.84)/(x-1)),_e=new ie(new ut(.16,.22,.24),a);_e.position.set(te,.56,-.72),_e.castShadow=!0,_.add(_e);const L=new ie(new ut(.11,.026,.03),P);L.position.set(te,.64,-.595),_.add(L),H.push(L);const Ve=new ie(new ut(.025,.16,.52),l);Ve.position.set(te-.055,.16,-.45),Ve.castShadow=!0;const ge=Ve.clone();ge.position.x=te+.055,_.add(Ve,ge)}const G=Cy(f,Vi),V=new Ie({map:G,emissiveMap:G,emissive:new ne(16777215),emissiveIntensity:.35,roughness:.28,metalness:.08}),$=new lt;$.position.set(-3.08,.08,-.15),_.add($);const Q=new ie(new ut(.84,2.34,.22),[u,u,u,u,V,V]);Q.position.y=1.17,Q.castShadow=!0,Q.receiveShadow=!0,$.add(Q),[-.43,.43].forEach(Oe=>{const te=new ie(new Ft(.045,.045,2.38,10),l);te.position.set(Oe,1.19,0),te.castShadow=!0,$.add(te)});const X=new ie(new ut(.96,.09,.32),o);X.position.set(0,2.4,0),X.castShadow=!0,$.add(X),[0,2,4].forEach((Oe,te)=>{const _e=b+.42+Oe*((v-.84)/(x-1)),L=te%2===0?n.frameCyan:n.frameOrange,Ve=Ed(t,n,{frameMat:L,detailed:!1});Ve.root.position.set(_e,.08,.14),Ve.frontSteerGroup.rotation.y=(te%2===0?1:-1)*.05,Ve.root.traverse(ge=>{ge.isMesh&&(ge.castShadow=!1)}),_.add(Ve.root)});const Me=new Xn({color:62932,transparent:!0,opacity:.78,side:an}),we=new ie(new Or(3.8,4.35,40),Me);we.rotation.x=-Math.PI*.5,we.position.set(0,.12,.3),we.visible=!1,_.add(we);const Ne=new Xn({color:58879,transparent:!0,opacity:.16,side:an,depthWrite:!1}),Ge=new ie(new Ft(1.15,2.2,16,24,1,!0),Ne);Ge.position.set(0,8.1,0),Ge.visible=!1,_.add(Ge);const We=Math.abs(Math.cos(f.yaw)),ce=Math.abs(Math.sin(f.yaw)),Se=3.55*We+.95*ce,ee=3.55*ce+.95*We,ue=f.x-Se,Re=f.x+Se,Ue=f.z-ee,le=f.z+ee;Array.isArray(e)&&!Ay(ue,Re,Ue,le)&&e.push({name:`BikeStation_${f.id}`,minX:ue,maxX:Re,minZ:Ue,maxZ:le}),d.push({...f,index:g,group:_,kioskFaceMat:V,dockLedMat:P,dockLeds:H,beaconRing:we,beaconPillar:Ge,canopyStripMat:h,spawnPos:Iy(f)})}),{stations:d,canopyStripMat:h}}function Is(i){const e=i.clone(!0);return e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),{root:e,upperBody:e.getObjectByName("UpperBody")||null,leftLeg:e.getObjectByName("LeftLeg")||null,rightLeg:e.getObjectByName("RightLeg")||null,leftArm:e.getObjectByName("LeftArm")||null,rightArm:e.getObjectByName("RightArm")||null}}function Ny(i,e=0){const s=33.5+e,r=52,o=Math.PI*s,a=2*r+2*o;let l=(i%a+a)%a;if(l<r)return{x:s,z:-6-l,vx:0,vz:-1};if(l-=r,l<o){const h=l/s;return{x:Math.cos(h)*s,z:-58-Math.sin(h)*s,vx:-Math.sin(h),vz:-Math.cos(h)}}if(l-=o,l<r)return{x:-s,z:-58+l,vx:0,vz:1};l-=r;const c=l/s;return{x:-Math.cos(c)*s,z:-6+Math.sin(c)*s,vx:Math.sin(c),vz:Math.cos(c)}}function Uy(i,e){const t=new lt;t.name="ArticulatedStudentCrowd",i.add(t);const n=new lt;n.name="StageCrowdGroup",t.add(n);const s=[];for(let o=0;o<12;o++){const a=Is(e[o%e.length]);t.add(a.root);const l=o%2===0?1:-1,c=20.6+(o%3-1)*.85;s.push({type:"cotco",...a,angle:o/12*Math.PI*2,radius:c,dir:l,speed:1.1+o%4*.14,phase:o*1.15})}[{x:-6.2,z:-84.2,y:1.15,style:"dance"},{x:-3.7,z:-83.4,y:1.15,style:"wave"},{x:-1.2,z:-83,y:1.15,style:"sing"},{x:1.2,z:-83,y:1.15,style:"sing"},{x:3.7,z:-83.4,y:1.15,style:"wave"},{x:6.2,z:-84.2,y:1.15,style:"dance"}].forEach((o,a)=>{const l=Is(e[(a+1)%e.length]);l.root.position.set(o.x,o.y,o.z),l.root.rotation.y=0,n.add(l.root),s.push({type:"performer",...l,baseX:o.x,baseY:o.y,baseZ:o.z,style:o.style,phase:a*.85})});for(let o=0;o<10;o++){const a=o<5?0:1,l=o%5,c=(l-2)*3.4+(a===1?1.1:0),h=a===0?-72+Math.abs(l-2)*.75:-66.2+Math.abs(l-2)*.85,u=Is(e[(o+2)%e.length]);u.root.position.set(c,0,h),u.root.rotation.y=Math.atan2(-c,-85-h),n.add(u.root),s.push({type:"spectator",...u,baseY:0,phase:o*.93})}for(let o=0;o<4;o++){const a=Is(e[(o+3)%e.length]);t.add(a.root),s.push({type:"jogger",...a,dist:o*78,laneOffset:o%2===0?-.9:.9,speed:2.85+o%3*.35,phase:o*1.4})}return{crowdGroup:t,stageCrowdGroup:n,animatedStudents:s}}function Fy(){return{tire:new Ie({color:1448222,roughness:.86,metalness:.08}),hub:new Ie({color:14410732,roughness:.22,metalness:.88}),glass:new yn({color:1057590,roughness:.08,metalness:.55,clearcoat:1,clearcoatRoughness:.08}),darkTrim:new Ie({color:2041648,roughness:.55,metalness:.35}),chrome:new Ie({color:15134197,roughness:.16,metalness:.94}),headlight:new Ie({color:16775654,emissive:16771248,emissiveIntensity:1.1,roughness:.15}),taillight:new Ie({color:16720435,emissive:16716066,emissiveIntensity:1,roughness:.2}),busGreen:new Ie({color:1483594,roughness:.28,metalness:.24}),busWhite:new Ie({color:16054266,roughness:.32,metalness:.12}),busAccent:new Ie({color:43240,roughness:.3,metalness:.28})}}function $o(i,e,t){const n=new lt,s=new ie(new Ft(i,i,e,20),t.tire);s.rotation.z=Math.PI*.5,s.castShadow=!0,n.add(s);const r=new ie(new Ft(i*.58,i*.58,e+.015,14),t.hub);r.rotation.z=Math.PI*.5,n.add(r);const o=new ie(new ut(e+.025,i*.9,.05),t.darkTrim);return n.add(o),n}function yu(i,e){const t=new lt,n=[],s=new $s;s.moveTo(-3.65,.42),s.lineTo(3.55,.42),s.quadraticCurveTo(3.85,.45,3.85,.85),s.lineTo(3.82,2.48),s.quadraticCurveTo(3.76,2.86,3.32,2.88),s.lineTo(-3.25,2.88),s.quadraticCurveTo(-3.75,2.85,-3.86,2.22),s.lineTo(-3.92,.95),s.quadraticCurveTo(-3.92,.44,-3.65,.42);const r=new Fr(s,{depth:2.04,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:4});r.translate(0,0,-1.02),r.rotateY(-Math.PI*.5);const o=new ie(r,i.busWhite);o.castShadow=!0,o.receiveShadow=!0,t.add(o);const a=new ie(new ut(2.34,.94,7.62),i.busGreen);a.position.set(0,.92,0),a.castShadow=!0,a.receiveShadow=!0,t.add(a);const l=new ie(new ut(2.36,.11,7.45),i.busAccent);l.position.set(0,1.42,0),t.add(l);const c=new ie(new ut(2.35,1.02,6.75),i.glass);c.position.set(0,2.08,.12),t.add(c);const h=new ie(new ut(2.08,1.24,.12),i.glass);h.position.set(0,1.98,-3.88),h.rotation.x=.14,t.add(h);const u=Ry(e),d=new Ie({map:u,emissiveMap:u,emissive:new ne(16777215),emissiveIntensity:.95,roughness:.25}),f=new ie(new nn(1.62,.3),d);f.position.set(0,2.66,-3.87),f.rotation.y=Math.PI,t.add(f);const g=new ie(new ut(1.45,.24,3.1),i.busWhite);return g.position.set(0,3.08,-.2),g.castShadow=!0,t.add(g),[-.84,.84].forEach(p=>{const m=new ie(new ut(.34,.14,.08),i.headlight);m.position.set(p,.78,-3.96),t.add(m);const b=new ie(new ut(.34,.16,.08),i.taillight);b.position.set(p,.86,3.88),t.add(b)}),[[-1.14,.44,-2.35],[1.14,.44,-2.35],[-1.14,.44,2.25],[1.14,.44,2.25]].forEach(([p,m,b])=>{const y=$o(.44,.28,i);y.position.set(p,m,b),t.add(y),n.push(y)}),{group:t,wheels:n,wheelRadius:.44,halfLength:4.1}}function No(i,e){const t=new lt,n=[],s=new yn({color:e,roughness:.22,metalness:.42,clearcoat:.9,clearcoatRoughness:.12}),r=new $s;r.moveTo(-2.12,.34),r.lineTo(2.08,.34),r.quadraticCurveTo(2.24,.38,2.22,.72),r.lineTo(2.04,1.02),r.quadraticCurveTo(1.55,1.48,.82,1.52),r.lineTo(-.32,1.52),r.quadraticCurveTo(-.88,1.48,-1.24,1.02),r.lineTo(-1.98,.9),r.quadraticCurveTo(-2.26,.82,-2.24,.5),r.quadraticCurveTo(-2.24,.34,-2.12,.34);const o=new Fr(r,{depth:1.56,bevelEnabled:!0,bevelThickness:.14,bevelSize:.09,bevelSegments:4});o.translate(0,0,-.78),o.rotateY(-Math.PI*.5);const a=new ie(o,s);a.castShadow=!0,a.receiveShadow=!0,t.add(a);const l=new $s;l.moveTo(-1.12,1.02),l.quadraticCurveTo(-.78,1.42,-.26,1.46),l.lineTo(.76,1.46),l.quadraticCurveTo(1.42,1.42,1.78,1.02),l.closePath();const c=new Fr(l,{depth:1.82,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});c.translate(0,0,-.91),c.rotateY(-Math.PI*.5);const h=new ie(c,i.glass);t.add(h);const u=new ie(new ut(.95,.22,.08),i.darkTrim);return u.position.set(0,.58,-2.26),t.add(u),[-.64,.64].forEach(f=>{const g=new ie(new ut(.32,.12,.09),i.headlight);g.position.set(f,.68,-2.23),t.add(g);const _=new ie(new ut(.36,.12,.09),i.taillight);_.position.set(f,.78,2.24),t.add(_)}),[-.96,.96].forEach(f=>{const g=new ie(new ut(.16,.09,.12),s);g.position.set(f,1.06,-.78),t.add(g)}),[[-.9,.34,-1.36],[.9,.34,-1.36],[-.9,.34,1.32],[.9,.34,1.32]].forEach(([f,g,_])=>{const p=$o(.34,.22,i);p.position.set(f,g,_),t.add(p),n.push(p)}),{group:t,wheels:n,wheelRadius:.34,halfLength:2.35}}function Mu(i,e,t){const n=new lt,s=[],r=new yn({color:e,roughness:.26,metalness:.25,clearcoat:.75}),o=new ie(new ut(.42,.68,.26),r);o.position.set(0,.66,-.52),o.rotation.x=.22,o.castShadow=!0,n.add(o);const a=new ie(new ut(.44,.09,.72),i.darkTrim);a.position.set(0,.28,-.06),a.castShadow=!0,n.add(a);const l=new ie(new ut(.44,.42,.88),r);l.position.set(0,.56,.46),l.castShadow=!0,n.add(l);const c=new ie(new ut(.36,.14,.78),i.darkTrim);c.position.set(0,.82,.4),c.castShadow=!0,n.add(c);const h=new ie(new ut(.34,.16,.22),r);h.position.set(0,1.06,-.44),h.castShadow=!0,n.add(h);const u=new ie(new Ft(.016,.016,.72,8),i.chrome);u.rotation.z=Math.PI*.5,u.position.set(0,1.06,-.42),n.add(u);const d=new ie(new Ft(.08,.08,.05,14),i.headlight);d.rotation.x=Math.PI*.5,d.position.set(0,1.06,-.56),n.add(d);const f=new ie(new ut(.22,.08,.05),i.taillight);f.position.set(0,.72,.91),n.add(f);const g=$o(.24,.11,i);g.position.set(0,.24,-.62);const _=$o(.24,.12,i);if(_.position.set(0,.24,.64),n.add(g,_),s.push(g,_),t){const p=Is(t);p.root.position.set(0,.06,.28),p.root.rotation.y=Math.PI,p.upperBody&&(p.upperBody.rotation.x=.12),p.leftArm&&(p.leftArm.rotation.x=-.88,p.leftArm.rotation.z=-.06),p.rightArm&&(p.rightArm.rotation.x=-.88,p.rightArm.rotation.z=.06),p.leftLeg&&(p.leftLeg.rotation.x=-.78),p.rightLeg&&(p.rightLeg.rotation.x=-.78),n.add(p.root)}return{group:n,wheels:s,wheelRadius:.24,halfLength:1.05}}function Oy(i,e){const t=new lt;t.name="CampusTrafficGroup",i.add(t);const n=Fy(),s=sl([[-54,79],[-54,-246],[54,-246],[54,79]],7.5),r=sl([[61,72],[61,-254],[-61,-254],[-61,72]],7.5),o=sl([[-54,79],[-54,-126],[54,-126],[54,79]],7),a=[],l=yu(n,"TUYẾN B1 · CỔNG B ↔ HỒ BÁN NGUYỆT");t.add(l.group),a.push({...l,mode:"loop",loop:s,dist:45,baseSpeed:7.4,currentSpeed:7.4});const c=yu(n,"TUYẾN B2 · CỤM BB ↔ CỤM BC/BD");t.add(c.group),a.push({...c,mode:"loop",loop:r,dist:240,baseSpeed:7.1,currentSpeed:7.1});const h=No(n,15857145);t.add(h.group),a.push({...h,mode:"blvd",z:140,dir:1,x:-140,xMin:-190,xMax:190,baseSpeed:12,currentSpeed:12});const u=No(n,1981023);t.add(u.group),a.push({...u,mode:"blvd",z:132,dir:-1,x:110,xMin:-190,xMax:190,baseSpeed:12.6,currentSpeed:12.6});const d=No(n,9741240);t.add(d.group),a.push({...d,mode:"loop",loop:s,dist:420,baseSpeed:9.2,currentSpeed:9.2});const f=No(n,12131356);t.add(f.group),a.push({...f,mode:"loop",loop:r,dist:580,baseSpeed:9.5,currentSpeed:9.5});const g=Mu(n,889992,e[2]);t.add(g.group),a.push({...g,mode:"loop",loop:o,dist:170,baseSpeed:8.4,currentSpeed:8.4});const _=Mu(n,16317180,e[4]);return t.add(_.group),a.push({..._,mode:"blvd",z:140,dir:1,x:42,xMin:-190,xMax:190,baseSpeed:9.4,currentSpeed:9.4}),{trafficGroup:t,vehicles:a,vehicleMats:n}}function By(i){const e=new lt;e.name="PigeonFlockGroup",i.add(e);const t=new Ie({color:16317180,roughness:.55,metalness:.05}),n=new Ie({color:14870768,roughness:.6,metalness:.05,side:an}),s=new Ie({color:16096779,roughness:.5}),r=new Hn(.11,10,8);r.scale(.85,.78,1.95);const o=new Hn(.06,8,8),a=new ra(.018,.055,6);a.rotateX(-Math.PI*.5);const l=new nn(.14,.18);l.rotateX(-Math.PI*.45);const c=new $s;c.moveTo(0,.08),c.quadraticCurveTo(.18,.13,.38,.02),c.lineTo(.42,-.06),c.quadraticCurveTo(.2,-.1,0,-.07),c.closePath();const h=new Cc(c);h.rotateX(-Math.PI*.5);const u=h.clone();u.scale(-1,1,1);const d=[];for(let f=0;f<16;f++){const g=new lt,_=new ie(r,t);g.add(_);const p=new ie(o,t);p.position.set(0,.05,-.19),g.add(p);const m=new ie(a,s);m.position.set(0,.045,-.26),g.add(m);const b=new ie(l,n);b.position.set(0,.02,.23),g.add(b);const y=new lt;y.position.set(-.07,.03,-.02),y.add(new ie(u,n)),g.add(y);const v=new lt;v.position.set(.07,.03,-.02),v.add(new ie(h,n)),g.add(v),e.add(g);const R=f>=8,C=f%8;d.push({root:g,leftWing:y,rightWing:v,centerX:R?C%2===0?-6:6:0,centerZ:R?-315:-190,baseY:(R?11.5:13.5)+C%4*2.1,radiusX:(R?22:16.5)+C%3*4.5,radiusZ:(R?17.5:15.5)+(C+1)%3*3.8,angSpeed:(C%2===0?1:-1)*(.24+C%4*.045),angle:C/8*Math.PI*2,flapFreq:7.4+C%3*.85,phase:f*1.37})}return{flockGroup:e,pigeons:d}}function ky(){let i=null;function e(){if(typeof window>"u")return null;const r=window.AudioContext||window.webkitAudioContext;return r?(i||(i=new r),i.state==="suspended"&&i.resume().catch(()=>{}),i):null}function t(r,o,a,l){[{freq:2180,weight:1},{freq:4385,weight:.45},{freq:6520,weight:.22}].forEach(({freq:h,weight:u})=>{const d=r.createOscillator(),f=r.createGain();d.type="sine",d.frequency.setValueAtTime(h,o),f.gain.setValueAtTime(1e-4,o),f.gain.linearRampToValueAtTime(l*u,o+.004),f.gain.exponentialRampToValueAtTime(1e-4,o+a),d.connect(f),f.connect(r.destination),d.start(o),d.stop(o+a+.03)})}function n(){try{const r=e();if(!r)return;const o=r.currentTime;t(r,o,.38,.16),t(r,o+.145,.62,.18)}catch{}}function s(r){try{const o=e();if(!o)return;const a=o.currentTime;(r?[587.33,783.99,1046.5]:[523.25,659.25]).forEach((c,h)=>{const u=a+h*.095,d=o.createOscillator(),f=o.createGain();d.type="triangle",d.frequency.setValueAtTime(c,u),f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(.14,u+.015),f.gain.exponentialRampToValueAtTime(1e-4,u+.38),d.connect(f),f.connect(o.destination),d.start(u),d.stop(u+.42)})}catch{}}return{ringBell:n,playCheckInChime:s}}async function zy(i,e,t=[]){const n=Array.isArray(t)?t:[],s=ky(),o=(await Promise.all([0,1,2,3,4,5].map(D=>e.loadAsync(Td(`human_${D}`))))).map(D=>D.scene),a=Ly(),l=Py(),{stations:c,canopyStripMat:h}=Dy(i,n,a,l),u=l.headlightOn.clone(),d=l.taillightOn.clone(),f=Ed(a,l,{frameMat:l.frameCyan,detailed:!0,headlightMat:u,taillightMat:d}),g=f.root;g.name="PlayerKTXBicycle";const _=kr[0]||{x:-54,y:0,z:96,yaw:0};g.position.set(_.x,_.y||0,_.z),g.rotation.y=_.yaw||0,g.userData.firstPersonOffset=new A(0,1.56,-.05),g.userData.thirdPersonOffset=new A(0,2.35,4.4),i.add(g);const p=new gd(16773580,0,42,.56,.65,1.45);p.position.set(0,.78,-.26),p.castShadow=!1;const m=new zt;m.position.set(0,.1,-18),f.frontSteerGroup.add(p),f.frontSteerGroup.add(m),p.target=m;const b=new Kr(16772288,0,7.5,1.8);b.position.set(0,.72,-.35),f.frontSteerGroup.add(b);const y=Is(o[0]),v=y.root;v.name="PlayerCyclistMesh",v.position.set(0,.14,.25),v.rotation.y=Math.PI,y.upperBody&&(y.upperBody.rotation.x=.24),y.leftArm&&(y.leftArm.rotation.x=-.94,y.leftArm.rotation.z=-.08),y.rightArm&&(y.rightArm.rotation.x=-.94,y.rightArm.rotation.z=.08),f.leanGroup.add(v);const{stageCrowdGroup:R,animatedStudents:C}=Uy(i,o),{vehicles:I,vehicleMats:N}=Oy(i,o),{pigeons:T}=By(i);let x="thirdPerson",P=0,H=0,G=0,V=0,$=0,Q=0,X=0,U=0,Me=!1,we=!1;const Ne=new Set;let Ge=0,We=!1,ce=null,Se=3,ee="Nhiệm vụ đầu tiên: Đạp đến Trạm 04 · Sân Khấu Đa Năng ĐHQG và nhấn [E]!";function ue(D){const B=[];for(let O=0;O<c.length;O++)O!==D&&B.push(O);return B[Math.floor(Math.random()*B.length)]}function Re(){c.forEach((D,B)=>{const O=B===Se;D.beaconRing.visible=O,D.beaconPillar.visible=O,O?(D.dockLedMat.color.setHex(16758531),D.dockLedMat.emissive.setHex(16752412)):(D.dockLedMat.color.setHex(65416),D.dockLedMat.emissive.setHex(58998))})}Re();function Ue(D){x=D||"thirdPerson";const B=x==="firstPerson"||x==="fp"||x==="1st";return v.visible=!B,x}function le(){let D=0,B=1/0;const O=g.position.x,w=g.position.z;for(let J=0;J<c.length;J++){const xe=c[J],Ze=Math.hypot(O-xe.x,w-xe.z);Ze<B&&(B=Ze,D=J)}const K=c[D];return{station:K,index:D,id:K.id,name:K.name,distance:B,inRange:B<=_u}}function Oe(D){const B=(Math.floor(D)%c.length+c.length)%c.length,O=c[B],w=O.spawnPos;return g.position.set(w.x,il(w.x,w.z),w.z),g.rotation.y=w.yaw,P=0,H=0,G=0,f.frontSteerGroup.rotation.y=0,f.leanGroup.rotation.z=0,f.leanGroup.rotation.x=0,We=!1,ce=null,ee=`Đã di chuyển đến ${O.name}`,O}function te(){const D=le();if(!D.inRange)return ee=`Cách ${D.id} ${D.distance.toFixed(1)}m — Hãy lại gần ≤ ${_u}m để Check-in!`,{ok:!1,action:"too_far",station:D.station,matchedTarget:!1,completedTrips:Ge,visitedCount:Ne.size,visitedStations:Array.from(Ne),targetStation:c[Se],isDocked:We,distance:D.distance,message:ee};const B=D.station,O=D.index===Se;if(We&&ce===B.id&&!O)return We=!1,ce=null,ee=`Đã mở khóa xe tại ${B.id}! Tiếp tục đạp đến ${c[Se].name}.`,s.playCheckInChime(!1),{ok:!0,action:"undocked",station:B,matchedTarget:!1,completedTrips:Ge,visitedCount:Ne.size,visitedStations:Array.from(Ne),targetStation:c[Se],isDocked:We,distance:D.distance,message:ee};if(Ne.add(B.id),P=0,We=!0,ce=B.id,O){Ge+=1,Se=ue(D.index),Re();const w=c[Se];ee=`Hoàn thành chuyến #${Ge} tại ${B.id}! Đích mới: ${w.name}`,s.playCheckInChime(!0)}else{const w=c[Se];ee=`Đã Check-in tại ${B.id} (${Ne.size}/${c.length} trạm). Đích hiện tại: ${w.id}`,s.playCheckInChime(!1)}return{ok:!0,action:O?"mission_complete":"checked_in",station:B,matchedTarget:O,completedTrips:Ge,visitedCount:Ne.size,visitedStations:Array.from(Ne),targetStation:c[Se],isDocked:We,distance:D.distance,message:ee}}function _e(){return U=.32,s.ringBell(),!0}function L(D){return R.visible=!!D,R.visible}function Ve(D,B){const O=by;for(let w=0;w<n.length;w++){const K=Ey(n[w]);if(K&&D+O>K.minX&&D-O<K.maxX&&B+O>K.minZ&&B-O<K.maxZ)return!0}return!1}function ge(D,B,O,w){const K=As(O,["KeyW","ArrowUp","w","W","up"]),J=As(O,["KeyS","ArrowDown","s","S","down"]),xe=As(O,["KeyA","ArrowLeft","a","A","left"]),Ze=As(O,["KeyD","ArrowRight","d","D","right"]);Me=As(O,["ShiftLeft","ShiftRight","Shift","shift"]),we=As(O,["Space"," ","space"]),We&&(K||J)&&(We=!1,ce=null);const de=Me?19:13,He=Me?12.6:8.6;if(we){const gt=24*D;Math.abs(P)<=gt?P=0:P-=Math.sign(P)*gt}else if(K)P<0?P+=18*D:P=Math.min(de,P+He*D);else if(J)P>.35?P=Math.max(0,P-16.5*D):P=Math.max(-3.6,P-5.2*D);else{P*=Math.exp(-.88*D);const gt=.55*D;Math.abs(P)<=gt?P=0:P-=Math.sign(P)*gt}const $e=(xe?1:0)-(Ze?1:0),ot=bn(Math.abs(P)/15,0,1),qe=li(.54,.27,ot),Le=$e*qe;H=li(H,Le,bn(D*9.5,0,1));let fe=g.rotation.y;const Ce=Math.abs(P);if(Ce>.08){const gt=P>=0?1:-1,Qt=H*bn(Ce,.9,10.5)*.42*gt;fe+=Qt*D}else Math.abs($e)>0&&(fe+=$e*.95*D);g.rotation.y=fe;const F=-Math.sin(fe),se=-Math.cos(fe),k=F*P*D,Y=se*P*D;let me=bn(g.position.x+k,Do.xMin,Do.xMax),ye=g.position.z,Ye=!1,z=!1;Ve(me,ye)&&(me=g.position.x,Ye=!0);const re=bn(g.position.z+Y,Do.zMin,Do.zMax);Ve(me,re)?z=!0:ye=re;const he=Math.hypot(me-g.position.x,ye-g.position.z);Q+=he,Ye&&z?P*=.25:(Ye||z)&&(P*=.88),g.position.x=me,g.position.z=ye;const Pe=il(me,ye);g.position.y=li(g.position.y,Pe,bn(D*18,0,1));const Ee=il(me+F*1.2,ye+se*1.2),it=Math.atan2(Ee-Pe,1.2);f.leanGroup.rotation.x=li(f.leanGroup.rotation.x,it,bn(D*10,0,1)),f.frontSteerGroup.rotation.y=H;const Xe=H*bn(P/11.5,-.35,1)*.38;G=li(G,Xe,bn(D*8.5,0,1)),f.leanGroup.rotation.z=G;const Qe=P*D/bi;V-=Qe,f.frontWheel.rotation.x=V,f.rearWheel.rotation.x=V;const Fe=K||J?Qe*.62:Qe*.14;if($-=Fe,f.crankGroup.rotation.x=$,f.leftPedal.rotation.x=-$,f.rightPedal.rotation.x=-$,y.leftLeg&&y.rightLeg){const gt=Ce>.2?.38:.05;y.leftLeg.rotation.x=-.52+Math.sin($)*gt,y.rightLeg.rotation.x=-.52-Math.sin($)*gt}y.upperBody&&(y.upperBody.rotation.x=.22+(Me?.12:0)+Math.sin(B*2.5)*.015),U>0?(U=Math.max(0,U-D),f.bellLever.rotation.y=Math.sin(U*48)*.45):f.bellLever.rotation.y=0;const Je=w?48:0,ct=w?3.8:0;p.intensity=li(p.intensity,Je,bn(D*4.5,0,1)),b.intensity=li(b.intensity,ct,bn(D*4.5,0,1)),p.visible=p.intensity>.05,b.visible=b.intensity>.05,u.emissiveIntensity=w?3.2:.7,d.emissiveIntensity=w?we?3.8:2.2:we?2.4:.7}function ke(D,B){const O=.5+.5*Math.sin(D*3.8);h.emissiveIntensity=B?2.4:.3;for(let w=0;w<c.length;w++){const K=c[w];K.kioskFaceMat.emissiveIntensity=B?.85:.22;const J=w===Se;if(K.dockLedMat.emissiveIntensity=J?1.4+O*1.4:B?2.1:.9,J){const xe=.92+O*.16;K.beaconRing.scale.set(xe,xe,1),K.beaconRing.material.opacity=.45+O*.42,K.beaconPillar.material.opacity=(B?.22:.11)+O*.08}}}function Z(D,B){for(let O=0;O<C.length;O++){const w=C[O];if(w.type==="cotco"){w.angle+=w.speed/w.radius*w.dir*D;const K=Math.cos(w.angle)*w.radius,J=-190+Math.sin(w.angle)*w.radius,xe=-Math.sin(w.angle)*w.dir,Ze=Math.cos(w.angle)*w.dir;w.root.position.set(K,Math.abs(Math.sin(B*4.2+w.phase))*.032,J),w.root.rotation.y=Math.atan2(xe,Ze);const de=Math.sin(B*4.2+w.phase);w.leftLeg&&(w.leftLeg.rotation.x=de*.46),w.rightLeg&&(w.rightLeg.rotation.x=-de*.46),w.leftArm&&(w.leftArm.rotation.x=-de*.36),w.rightArm&&(w.rightArm.rotation.x=de*.36)}else if(w.type==="jogger"){w.dist+=w.speed*D;const K=Ny(w.dist,w.laneOffset),J=B*8.4+w.phase;w.root.position.set(K.x,Math.abs(Math.sin(J))*.065,K.z),w.root.rotation.y=Math.atan2(K.vx,K.vz);const xe=Math.sin(J);w.leftLeg&&(w.leftLeg.rotation.x=xe*.72),w.rightLeg&&(w.rightLeg.rotation.x=-xe*.72),w.leftArm&&(w.leftArm.rotation.x=-.35-xe*.62),w.rightArm&&(w.rightArm.rotation.x=-.35+xe*.62),w.upperBody&&(w.upperBody.rotation.x=.14)}else if(w.type==="performer"&&R.visible){const K=B*4.6+w.phase,J=Math.abs(Math.sin(K))*.045;w.root.position.set(w.baseX+Math.sin(K*.5)*.16,w.baseY+J,w.baseZ),w.leftLeg&&(w.leftLeg.rotation.x=Math.sin(K)*.18),w.rightLeg&&(w.rightLeg.rotation.x=-Math.sin(K)*.18),w.leftArm&&(w.leftArm.rotation.x=-.58+Math.sin(K*1.1)*.24,w.leftArm.rotation.z=-.06),w.rightArm&&(w.rightArm.rotation.x=-.32+Math.cos(K*1.1)*.2,w.rightArm.rotation.z=.06)}else if(w.type==="spectator"&&R.visible){const K=B*3.2+w.phase,J=Math.sin(w.phase*3.7)>.25;w.root.position.y=w.baseY+(J?Math.max(0,Math.sin(K))*.02:0),w.leftLeg&&(w.leftLeg.rotation.x=0),w.rightLeg&&(w.rightLeg.rotation.x=0),w.leftArm&&(w.leftArm.rotation.x=J?-.36+Math.sin(K*1.2)*.18:-.08,w.leftArm.rotation.z=-.04),w.rightArm&&(w.rightArm.rotation.x=J?-.28+Math.cos(K*1.2)*.16:-.06,w.rightArm.rotation.z=.04)}}}function Te(D,B){N.headlight.emissiveIntensity=B?3.4:.75,N.taillight.emissiveIntensity=B?2.8:.7;const O=g.position.x,w=g.position.z;for(let K=0;K<I.length;K++){const J=I[K];let xe;J.mode==="loop"?xe=vu(J.loop,J.dist):xe={x:J.x,z:J.z,yaw:J.dir>0?-Math.PI*.5:Math.PI*.5,dirX:J.dir,dirZ:0};const Ze=O-xe.x,de=w-xe.z,He=Ze*xe.dirX+de*xe.dirZ,$e=Math.abs(-Ze*xe.dirZ+de*xe.dirX),qe=He>0&&He<J.halfLength+7.5&&$e<2.6?0:J.baseSpeed;J.currentSpeed=li(J.currentSpeed,qe,bn(D*4.5,0,1));const Le=J.currentSpeed*D;if(J.mode==="loop"){J.dist+=Le;const Ce=vu(J.loop,J.dist);J.group.position.set(Ce.x,0,Ce.z),J.group.rotation.y+=Ty(J.group.rotation.y,Ce.yaw)*bn(D*10,0,1)}else J.x+=J.dir*Le,J.dir>0&&J.x>J.xMax&&(J.x=J.xMin),J.dir<0&&J.x<J.xMin&&(J.x=J.xMax),J.group.position.set(J.x,0,J.z),J.group.rotation.y=xe.yaw;const fe=Le/J.wheelRadius;for(let Ce=0;Ce<J.wheels.length;Ce++)J.wheels[Ce].rotation.x-=fe}}function De(D,B){for(let O=0;O<T.length;O++){const w=T[O];w.angle+=w.angSpeed*D;const K=w.centerX+Math.cos(w.angle)*w.radiusX,J=w.centerZ+Math.sin(w.angle)*w.radiusZ,xe=w.baseY+Math.sin(B*.9+w.phase)*1.65,Ze=-Math.sin(w.angle)*w.radiusX*w.angSpeed,de=Math.cos(w.angle)*w.radiusZ*w.angSpeed;w.root.position.set(K,xe,J),w.root.rotation.y=Math.atan2(-Ze,-de),w.root.rotation.z=bn(-w.angSpeed*1.15,-.45,.45);const He=.32+.68*Math.max(0,Math.sin(B*1.15+w.phase)),$e=Math.sin(B*w.flapFreq+w.phase)*.78*He;w.leftWing.rotation.z=-$e,w.rightWing.rotation.z=$e}}function S(D,B,O,w=!1){const K=bn(Number.isFinite(D)?D:.016,0,.05);X=Number.isFinite(B)?B:X+K,ge(K,X,O,!!w),ke(X,!!w),Z(K,X),Te(K,!!w),De(K,X)}function M(){const D=le(),B=c[Se],O=Math.hypot(g.position.x-B.x,g.position.z-B.z),w=(-g.rotation.y*180/Math.PI%360+360)%360;return{speedMs:Number(P.toFixed(2)),speedKmh:Number((Math.abs(P)*3.6).toFixed(1)),isSprinting:Me,isBraking:we,isDocked:We,dockedStationId:ce,viewMode:x,position:{x:Number(g.position.x.toFixed(2)),y:Number(g.position.y.toFixed(2)),z:Number(g.position.z.toFixed(2))},yaw:Number(g.rotation.y.toFixed(3)),headingDeg:Math.round(w),totalDistanceM:Math.round(Q),nearestStation:{id:D.id,name:D.name,index:D.index,distance:Number(D.distance.toFixed(1)),inRange:D.inRange},targetStation:{id:B.id,name:B.name,index:B.index,x:B.x,z:B.z,distance:Number(O.toFixed(1))},completedTrips:Ge,visitedCount:Ne.size,visitedStations:Array.from(Ne),totalStations:c.length,studentCount:C.length,vehicleCount:I.length,pigeonCount:T.length,lastEvent:ee}}return Z(.016,0),Te(.016,!1),De(.016,0),{bikeRoot:g,stations:c,setViewMode:Ue,teleportToStation:Oe,getNearestStation:le,dockOrUndock:te,ringBell:_e,setStageCrowdVisible:L,update:S,getTelemetry:M}}const Ad={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ar{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Hy=new Zr(-1,1,1,-1,0,1);class Gy extends Vt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const Vy=new Gy;class Uc{constructor(e){this._mesh=new ie(Vy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Hy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Cd extends ar{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=js.clone(e.uniforms),this.material=new ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Uc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Su extends ar{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wy extends ar{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ui}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cd(Ad),this.copyPass.material.blending=Pi,this.clock=new xm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Su!==void 0&&(o instanceof Su?n=!0:o instanceof Wy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qy extends ar{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ne}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Yy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class tr extends ar{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(r,o,{type:ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new zn(r,o,{type:ui});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new zn(r,o,{type:ui});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Yy;this.highPassUniforms=js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ad;this.copyUniforms=js.clone(h.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ll,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ne,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new Uc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=tr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=tr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ln({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}tr.BlurDirectionX=new ve(1,0);tr.BlurDirectionY=new ve(0,1);const Ky={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Zy extends ar{constructor(){super();const e=Ky;this.uniforms=js.clone(e.uniforms),this.material=new jp({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Au?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ru?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ai=["cel","pixel","vector","real"],Jo={cel:"🎨 Cel-shaded",pixel:"👾 Pixel Art",vector:"✏️ Vector",real:"📷 Thực tế"};function jy(i=[68,128,198,255]){const e=i.length,t=new Uint8Array(e*4);for(let s=0;s<e;s++){const r=i[s];t[s*4+0]=r,t[s*4+1]=r,t[s*4+2]=r,t[s*4+3]=255}const n=new yc(t,e,1,Un);return n.minFilter=Jt,n.magFilter=Jt,n.generateMipmaps=!1,n.needsUpdate=!0,n}const $y={uniforms:{tDiffuse:{value:null},uResolution:{value:new ve(1280,720)},uStyle:{value:0},uInkColor:{value:new ne("#182036")},uInkStrength:{value:.78},uEdgeThreshold:{value:.14},uSaturation:{value:1.14},uContrast:{value:1.04},uPixelScale:{value:4},uColorLevels:{value:10},uDitherStrength:{value:.045},uNightFactor:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform int uStyle;
    uniform vec3 uInkColor;
    uniform float uInkStrength;
    uniform float uEdgeThreshold;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uPixelScale;
    uniform float uColorLevels;
    uniform float uDitherStrength;
    uniform float uNightFactor;

    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.299, 0.587, 0.114));
    }

    vec3 adjustColor(vec3 col, float sat, float con) {
      float g = luma(col);
      col = mix(vec3(g), col, sat);
      col = (col - 0.5) * con + 0.5;
      return max(col, vec3(0.0));
    }

    // 4x4 Bayer matrix threshold in [-0.5, 0.5]
    float bayer4x4(vec2 p) {
      int x = int(mod(p.x, 4.0));
      int y = int(mod(p.y, 4.0));
      int idx = y * 4 + x;
      float m = 0.0;
      if (idx == 0) m = 0.0;
      else if (idx == 1) m = 8.0;
      else if (idx == 2) m = 2.0;
      else if (idx == 3) m = 10.0;
      else if (idx == 4) m = 12.0;
      else if (idx == 5) m = 4.0;
      else if (idx == 6) m = 14.0;
      else if (idx == 7) m = 6.0;
      else if (idx == 8) m = 3.0;
      else if (idx == 9) m = 11.0;
      else if (idx == 10) m = 1.0;
      else if (idx == 11) m = 9.0;
      else if (idx == 12) m = 15.0;
      else if (idx == 13) m = 7.0;
      else if (idx == 14) m = 13.0;
      else m = 5.0;
      return (m / 16.0) - 0.5;
    }

    float edgeSobel(vec2 uv, vec2 texel) {
      vec3 cTL = texture2D(tDiffuse, uv + texel * vec2(-1.0,  1.0)).rgb;
      vec3 cT  = texture2D(tDiffuse, uv + texel * vec2( 0.0,  1.0)).rgb;
      vec3 cTR = texture2D(tDiffuse, uv + texel * vec2( 1.0,  1.0)).rgb;
      vec3 cL  = texture2D(tDiffuse, uv + texel * vec2(-1.0,  0.0)).rgb;
      vec3 cR  = texture2D(tDiffuse, uv + texel * vec2( 1.0,  0.0)).rgb;
      vec3 cBL = texture2D(tDiffuse, uv + texel * vec2(-1.0, -1.0)).rgb;
      vec3 cB  = texture2D(tDiffuse, uv + texel * vec2( 0.0, -1.0)).rgb;
      vec3 cBR = texture2D(tDiffuse, uv + texel * vec2( 1.0, -1.0)).rgb;

      vec3 gx = -cTL - 2.0 * cL - cBL + cTR + 2.0 * cR + cBR;
      vec3 gy = -cTL - 2.0 * cT - cTR + cBL + 2.0 * cB + cBR;
      // Chromatic + luminance edge strength for clean architectural silhouettes
      float eLum = length(vec2(luma(gx), luma(gy)));
      float eChr = (length(gx) + length(gy)) * 0.28;
      return max(eLum, eChr);
    }

    void main() {
      vec2 texel = 1.0 / max(uResolution, vec2(1.0));
      vec3 col = texture2D(tDiffuse, vUv).rgb;

      if (uStyle == 0) {
        // Cel-shaded: crisp ink outlines + punchy anime color grading
        float e = edgeSobel(vUv, texel * 1.0);
        float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.16, e);
        float effCon = mix(uContrast, 0.97, uNightFactor);
        col = adjustColor(col, uSaturation, effCon);
        // Subtle shadow lift at night so dorm facades & roofs never crush to pure #000000
        vec3 nightFloor = vec3(0.032, 0.052, 0.098) * uNightFactor;
        col = mix(col, max(col, nightFloor), uNightFactor * 0.78);
        float lum = luma(col);
        float bandLift = mix(0.98, 1.05, smoothstep(0.18, 0.82, lum));
        col *= bandLift;
        vec3 ink = mix(uInkColor, vec3(0.05, 0.08, 0.16), uNightFactor * 0.55);
        col = mix(col, ink, edgeMask * uInkStrength * (1.0 - uNightFactor * 0.42));
      } else if (uStyle == 2) {
        // Minimalist Vector: delicate thin architectural linework + airy pastel flatness
        float e = edgeSobel(vUv, texel * 0.85);
        float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.18, e);
        col = adjustColor(col, uSaturation, uContrast);
        col = mix(col, pow(max(col, vec3(0.0001)), vec3(0.95)), 0.35);
        vec3 ink = mix(uInkColor, vec3(0.14, 0.22, 0.36), uNightFactor * 0.5);
        col = mix(col, ink, edgeMask * uInkStrength);
      } else if (uStyle == 1) {
        // Modern Pixel Art: nearest sample + Bayer dither + palette quantization
        vec2 pixelCoord = floor(vUv * uResolution);
        float b = bayer4x4(pixelCoord);
        vec3 dithered = col + b * uDitherStrength;
        vec3 quant = floor(max(dithered, vec3(0.0)) * uColorLevels + 0.5) / uColorLevels;
        // Very subtle crisp pixel outline on strong silhouette jumps
        float e = edgeSobel(vUv, texel);
        float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.16, e);
        quant = adjustColor(quant, uSaturation, uContrast);
        col = mix(quant, uInkColor, edgeMask * uInkStrength);
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `},rl={uniforms:{tLowRes:{value:null},uLowResSize:{value:new ve(320,180)},uInkColor:{value:new ne("#13192b")},uInkStrength:{value:.48},uEdgeThreshold:{value:.16},uColorLevels:{value:11},uDitherStrength:{value:.05},uSaturation:{value:1.22},uContrast:{value:1.06}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tLowRes;
    uniform vec2 uLowResSize;
    uniform vec3 uInkColor;
    uniform float uInkStrength;
    uniform float uEdgeThreshold;
    uniform float uColorLevels;
    uniform float uDitherStrength;
    uniform float uSaturation;
    uniform float uContrast;

    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.299, 0.587, 0.114));
    }

    float bayer4x4(vec2 p) {
      int x = int(mod(p.x, 4.0));
      int y = int(mod(p.y, 4.0));
      int idx = y * 4 + x;
      float m = 0.0;
      if (idx == 0) m = 0.0;
      else if (idx == 1) m = 8.0;
      else if (idx == 2) m = 2.0;
      else if (idx == 3) m = 10.0;
      else if (idx == 4) m = 12.0;
      else if (idx == 5) m = 4.0;
      else if (idx == 6) m = 14.0;
      else if (idx == 7) m = 6.0;
      else if (idx == 8) m = 3.0;
      else if (idx == 9) m = 11.0;
      else if (idx == 10) m = 1.0;
      else if (idx == 11) m = 9.0;
      else if (idx == 12) m = 15.0;
      else if (idx == 13) m = 7.0;
      else if (idx == 14) m = 13.0;
      else m = 5.0;
      return (m / 16.0) - 0.5;
    }

    vec3 linearToSRGBFast(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0001)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
    }

    void main() {
      // Snap strictly to texel center for razor-sharp square pixels
      vec2 grid = floor(vUv * uLowResSize);
      vec2 snappedUv = (grid + 0.5) / uLowResSize;
      vec2 texel = 1.0 / uLowResSize;

      vec3 col = texture2D(tLowRes, snappedUv).rgb;
      vec3 cR = texture2D(tLowRes, snappedUv + vec2(texel.x, 0.0)).rgb;
      vec3 cU = texture2D(tLowRes, snappedUv + vec2(0.0, texel.y)).rgb;
      vec3 cL = texture2D(tLowRes, snappedUv - vec2(texel.x, 0.0)).rgb;
      vec3 cD = texture2D(tLowRes, snappedUv - vec2(0.0, texel.y)).rgb;

      float edge = max(
        max(abs(luma(col) - luma(cR)), abs(luma(col) - luma(cU))),
        max(abs(luma(col) - luma(cL)), abs(luma(col) - luma(cD)))
      );
      float edgeMask = smoothstep(uEdgeThreshold, uEdgeThreshold + 0.14, edge);

      // Slight vibrancy & contrast before sRGB dithering
      float g = luma(col);
      col = mix(vec3(g), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;

      // Convert to sRGB perceptually so palette quantization is crisp across shadows and sky
      vec3 srgb = linearToSRGBFast(col);
      float b = bayer4x4(grid);
      vec3 quant = floor(clamp(srgb + b * uDitherStrength, 0.0, 1.0) * uColorLevels + 0.5) / uColorLevels;

      vec3 finalCol = mix(quant, uInkColor, edgeMask * uInkStrength);
      gl_FragColor = vec4(finalCol, 1.0);
    }
  `};function Jy(i){if(!i.isMesh||i.userData&&i.userData.noStyleSwap||i.isPoints||i.isLine||i.isLineSegments||i.isSprite)return!0;const e=i.name||"";return!!/ProceduralSkyDome|CrescentWaterSurface|SaigonFloodWater|ParallaxLayer/i.test(e)}function Qy(i,e,t,n={}){const s=!!n.isSoftwareGPU,r=n.dprOverride?Number(n.dprOverride):null,o=n.maxDpr||2.5,a=jy([106,154,208,255]),l={cel:new WeakMap,vector:new WeakMap};let c=!1,h="cel",u=0,d=1,f=4;const g=new ve;function _(){return r&&Number.isFinite(r)&&r>0?Math.min(r,3):s?1:Math.min(window.devicePixelRatio||1,o)}function p(ee=window.innerWidth,ue=window.innerHeight){return d=_(),e.setPixelRatio(d),e.setSize(ee,ue,!1),e.getDrawingBufferSize(g),{width:g.x,height:g.y,dpr:d}}const m=p(window.innerWidth,window.innerHeight),b=!s&&e.capabilities.isWebGL2?4:0,y=new zn(Math.max(1,m.width),Math.max(1,m.height),{type:s?ri:ui,samples:b}),v=new Xy(e,y);v.setPixelRatio(1),v.setSize(Math.max(1,m.width),Math.max(1,m.height));const R=new qy(i,t),C=new tr(new ve(Math.max(1,m.width),Math.max(1,m.height)),.32,.42,.92),I=new Cd($y),N=new Zy;v.addPass(R),v.addPass(C),v.addPass(I),v.addPass(N);const T=new zn(320,180,{minFilter:Jt,magFilter:Jt,format:Un,type:ri,depthBuffer:!0,generateMipmaps:!1}),x=new vc,P=new Zr(-1,1,1,-1,0,1),H=new ln({uniforms:js.clone(rl.uniforms),vertexShader:rl.vertexShader,fragmentShader:rl.fragmentShader,depthTest:!1,depthWrite:!1});H.uniforms.tLowRes.value=T.texture;const G=new ie(new nn(2,2),H);G.frustumCulled=!1,x.add(G);function V(ee,ue){f=Math.max(2,Math.min(8,Math.round(ue/270)));const Re=Math.max(160,Math.floor(ee/f)),Ue=Math.max(90,Math.floor(ue/f));(T.width!==Re||T.height!==Ue)&&T.setSize(Re,Ue),H.uniforms.uLowResSize.value.set(Re,Ue),I.uniforms.uPixelScale.value=f}function $(ee=window.innerWidth,ue=window.innerHeight){const Re=p(ee,ue),Ue=Math.max(1,Re.width),le=Math.max(1,Re.height);return v.setSize(Ue,le),C.resolution.set(Ue,le),I.uniforms.uResolution.value.set(Ue,le),V(Ue,le),Re}function Q(ee){if(!ee||ee.isShaderMaterial)return ee;if(l.cel.has(ee))return l.cel.get(ee);const ue=ee.color?ee.color.clone():new ne(16777215),Re={h:0,s:0,l:0};ue.getHSL(Re),Re.s>.04&&ue.setHSL(Re.h,Math.min(1,Re.s*1.18),Math.min(.95,Re.l*1.03));const Ue=new $p({name:`cel_${ee.name||""}`,color:ue,map:ee.map||null,gradientMap:a,emissive:ee.emissive?ee.emissive.clone():new ne(0),emissiveMap:ee.emissiveMap||null,emissiveIntensity:ee.emissiveIntensity??1,transparent:!!ee.transparent,opacity:ee.opacity??1,alphaTest:ee.alphaTest??0,side:ee.side??si,vertexColors:!!ee.vertexColors,depthWrite:ee.depthWrite!==!1,fog:ee.fog!==!1});return Ue.userData.isStylizedClone=!0,l.cel.set(ee,Ue),Ue}function X(ee,ue){if(!ee||ee.isShaderMaterial)return ee;if(l.vector.has(ee))return l.vector.get(ee);const Re=ee.color?ee.color.clone():new ne(16777215),Ue={h:0,s:0,l:0};if(Re.getHSL(Ue),!ee.map){const Oe=Ue.s>.04?Math.min(.84,Ue.s*.96+.04):Ue.s,te=Math.min(.92,Ue.l*.94+.04);Re.setHSL(Ue.h,Oe,te)}const le=new Jp({name:`vec_${ee.name||""}`,color:Re,map:ee.map||null,emissive:ee.emissive?ee.emissive.clone():new ne(0),emissiveMap:ee.emissiveMap||null,emissiveIntensity:ee.emissiveIntensity??1,flatShading:!0,transparent:!!ee.transparent,opacity:ee.opacity??1,alphaTest:ee.alphaTest??0,side:ee.side??si,vertexColors:!!ee.vertexColors,depthWrite:ee.depthWrite!==!1,fog:ee.fog!==!1});return le.userData.isStylizedClone=!0,l.vector.set(ee,le),le}function U(){c||(i.traverse(ee=>{if(Jy(ee))return;const ue=ee.material;if(ue)if(Array.isArray(ue)){if(ue.every(Re=>!Re||Re.isShaderMaterial))return;ee.userData.__origMat=ue}else{if(ue.isShaderMaterial)return;ee.userData.__origMat=ue}}),c=!0)}function Me(ee){U(),i.traverse(ue=>{const Re=ue.userData&&ue.userData.__origMat;if(Re){if(ee==="real"){ue.material=Re;return}Array.isArray(Re)?ee==="vector"?ue.material=Re.map(Ue=>X(Ue)):ue.material=Re.map(Ue=>Q(Ue)):ue.material=ee==="vector"?X(Re):Q(Re)}})}function we(){h==="cel"?(I.enabled=!0,I.uniforms.uStyle.value=0,I.uniforms.uInkColor.value.set("#1a2238"),I.uniforms.uInkStrength.value=.58,I.uniforms.uEdgeThreshold.value=.16,I.uniforms.uSaturation.value=1.14,I.uniforms.uContrast.value=1.03,I.uniforms.uNightFactor.value=u,document.body.classList.remove("style-pixel")):h==="vector"?(I.enabled=!0,I.uniforms.uStyle.value=2,I.uniforms.uInkColor.value.set("#2c3e55"),I.uniforms.uInkStrength.value=.38,I.uniforms.uEdgeThreshold.value=.15,I.uniforms.uSaturation.value=.96,I.uniforms.uContrast.value=.98,I.uniforms.uNightFactor.value=u,document.body.classList.remove("style-pixel")):h==="pixel"?(I.enabled=!1,document.body.classList.add("style-pixel")):(I.enabled=!1,document.body.classList.remove("style-pixel")),h==="real"?u>=.95?(C.enabled=!0,C.strength=.62,C.radius=.52,C.threshold=.64):u>=.65?(C.enabled=!0,C.strength=.4,C.radius=.46,C.threshold=.72):u>=.25?(C.enabled=!0,C.strength=.22,C.radius=.4,C.threshold=.88):C.enabled=!1:h==="cel"&&u>=.65?(C.enabled=!0,C.strength=u>=.95?.36:.22,C.radius=.42,C.threshold=.78):C.enabled=!1,document.body.dataset.artStyle=h}function Ne(ee){return Ai.includes(ee)||(ee="cel"),h=ee,Me(ee),we(),h}function Ge(){const ee=Ai.indexOf(h),ue=Ai[(ee+1)%Ai.length];return Ne(ue)}function We(ee){u=Math.max(0,Math.min(1,ee)),we()}function ce(){if(h==="pixel"){const ee=e.getRenderTarget(),ue=e.toneMapping;e.setRenderTarget(T),e.clear(!0,!0,!0),e.render(i,t),e.setRenderTarget(ee),H.uniforms.tLowRes.value=T.texture,e.toneMapping=Li,e.clear(!0,!0,!0),e.render(x,P),e.toneMapping=ue;return}if(h==="real"&&!C.enabled){e.render(i,t);return}v.render()}function Se(){return e.getDrawingBufferSize(g),{style:h,label:Jo[h],dpr:d,drawingBuffer:[g.x,g.y],pixelScale:h==="pixel"?f:1,pixelTarget:h==="pixel"?[T.width,T.height]:null}}return $(window.innerWidth,window.innerHeight),{prepareSceneMaterials:U,setStyle:Ne,cycleStyle:Ge,getStyle:()=>h,setNightFactor:We,resize:$,render:ce,getInfo:Se,STYLE_ORDER:Ai,STYLE_LABELS:Jo}}const ol={day:{horizonWash:"rgba(205, 228, 248, 0.34)",cloudTop:"#ffffff",cloudBottom:"#c9dcf0",cloudOutline:"#8fb1d4",mountainFar:"#7fa4c9",mountainHighlight:"#a1c0de",skylineMain:"#5d7c9e",skylineLight:"#84a3c2",skylineOutline:"#384e69",windowLit:"#d8eeff",treeFar:"#2f6e52",treeMid:"#3d8761",treeLight:"#59a675",treeOutline:"#1c4432"},sunset:{horizonWash:"rgba(255, 160, 102, 0.32)",cloudTop:"#ffd1a1",cloudBottom:"#b06d80",cloudOutline:"#6b3e58",mountainFar:"#754d70",mountainHighlight:"#b06b79",skylineMain:"#47304f",skylineLight:"#7a4b68",skylineOutline:"#291a30",windowLit:"#ffd88a",treeFar:"#2e3345",treeMid:"#464152",treeLight:"#7a5256",treeOutline:"#1b1d29"},bluehour:{horizonWash:"rgba(68, 100, 140, 0.36)",cloudTop:"#6b8ab5",cloudBottom:"#2d456b",cloudOutline:"#1b2d4a",mountainFar:"#294066",mountainHighlight:"#3f5f8c",skylineMain:"#1b2c4a",skylineLight:"#2c446b",skylineOutline:"#0f1b30",windowLit:"#ffd573",treeFar:"#122636",treeMid:"#1a3647",treeLight:"#2a4d60",treeOutline:"#09141d"},night:{horizonWash:"rgba(18, 34, 66, 0.42)",cloudTop:"#243a63",cloudBottom:"#0f1b33",cloudOutline:"#091124",mountainFar:"#12203b",mountainHighlight:"#1e3357",skylineMain:"#0c162b",skylineLight:"#182947",skylineOutline:"#050a14",windowLit:"#ffe18f",treeFar:"#0a1924",treeMid:"#102430",treeLight:"#1a3642",treeOutline:"#040b10"}};function ha(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function eM(i,e,t,n,s){i.clearRect(0,0,e,t);const r=i.createLinearGradient(0,0,0,t);if(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.45,n.horizonWash),r.addColorStop(1,n.horizonWash),i.fillStyle=r,s==="pixel")for(let a=0;a<6;a++){const l=a/5*.36;i.fillStyle=n.horizonWash.replace(/[\d.]+\)$/,`${l.toFixed(2)})`),i.fillRect(0,Math.floor(t*a/6),e,Math.ceil(t/6)+1)}else i.fillRect(0,0,e,t)}function tM(i,e,t,n,s){i.clearRect(0,0,e,t);const r=ha(1024),o=16;for(let a=0;a<o;a++){const l=a/o*e+(r()-.5)*(e/o)*.55,c=t*(.22+r()*.36),h=72+r()*110,u=22+r()*28,d=f=>{if(s==="pixel"){const _=Math.round((l+f)/8)*8,p=Math.round(c/8)*8,m=Math.round(h/8)*8,b=Math.round(u/8)*8;i.fillStyle=n.cloudBottom,i.fillRect(_-m/2,p,m,b*.65),i.fillStyle=n.cloudTop,i.fillRect(_-m*.36,p-b*.45,m*.72,b*.58),i.fillRect(_-m*.2,p-b*.85,m*.4,b*.42)}else s==="vector"?(i.fillStyle=n.cloudTop,i.beginPath(),i.roundRect(l+f-h*.5,c-u*.32,h,u*.64,u*.32),i.fill(),i.fillStyle=n.cloudBottom,i.beginPath(),i.roundRect(l+f-h*.45,c+u*.04,h*.9,u*.28,u*.14),i.fill()):(i.save(),i.fillStyle=n.cloudBottom,i.beginPath(),i.arc(l+f-h*.28,c+u*.12,u*.56,0,Math.PI*2),i.arc(l+f-h*.02,c-u*.08,u*.72,0,Math.PI*2),i.arc(l+f+h*.26,c+u*.12,u*.54,0,Math.PI*2),i.fill(),i.fillRect(l+f-h*.3,c+u*.12,h*.58,u*.52),i.fillStyle=n.cloudTop,i.beginPath(),i.arc(l+f-h*.28,c+u*.02,u*.5,0,Math.PI*2),i.arc(l+f-h*.02,c-u*.18,u*.66,0,Math.PI*2),i.arc(l+f+h*.26,c+u*.02,u*.48,0,Math.PI*2),i.fill(),i.restore())};d(0),l-h<0&&d(e),l+h>e&&d(-e)}}function nM(i,e,t,n,s){i.clearRect(0,0,e,t);const r=ha(2048),o=18,a=[];for(let l=0;l<o;l++){const c=l/o*e,h=.28+r()*.32;a.push({x:c,y:t*(1-h)})}if(a.push({x:e,y:a[0].y}),s==="pixel"){i.fillStyle=n.mountainFar;for(let c=0;c<e;c+=12){const h=c/e*o,u=Math.floor(h)%o,d=(u+1)%o,f=h-Math.floor(h),g=a[u].y*(1-f)+a[d].y*f,_=Math.round(g/12)*12;i.fillRect(c,_,12,t-_),i.fillStyle=n.mountainHighlight,i.fillRect(c,_,12,12),i.fillStyle=n.mountainFar}return}i.beginPath(),i.moveTo(0,t),i.lineTo(a[0].x,a[0].y);for(let l=1;l<a.length;l++){const c=a[l-1],h=a[l];if(s==="vector")i.lineTo(h.x,h.y);else{const u=(c.x+h.x)*.5,d=(c.y+h.y)*.5;i.quadraticCurveTo(c.x,c.y,u,d)}}i.lineTo(e,a[0].y),i.lineTo(e,t),i.closePath(),i.fillStyle=n.mountainFar,i.fill(),i.strokeStyle=n.mountainHighlight,i.lineWidth=s==="cel"?3:2,i.beginPath(),i.moveTo(a[0].x,a[0].y);for(let l=1;l<a.length;l++){const c=a[l-1],h=a[l];s==="vector"?i.lineTo(h.x,h.y):i.quadraticCurveTo(c.x,c.y,(c.x+h.x)*.5,(c.y+h.y)*.5)}i.stroke()}function iM(i,e,t,n,s,r){i.clearRect(0,0,e,t);const o=ha(4096),a=44;let l=0;const c=9;for(let h=0;h<a;h++){const u=Math.round(28+o()*44),d=h===c,f=Math.round(d?t*.78:t*(.2+o()*.34)),g=Math.round(l),_=t-f;if(d){for(let v=0;v<5;v++){const R=u*(1-v*.16),C=f*(.45+v*.14);i.fillStyle=v%2===0?n.skylineMain:n.skylineLight,i.fillRect(g+(u-R)*.5,t-C,R,C)}i.fillStyle=n.skylineLight,i.fillRect(g+u*.48,_-22,3,24),r&&(i.fillStyle="#ff6b6b",i.fillRect(g+u*.47,_-26,5,5))}else i.fillStyle=h%2===0?n.skylineMain:n.skylineLight,i.fillRect(g,_,u,f),i.fillStyle=n.skylineLight,i.globalAlpha=.28,i.fillRect(g+u*.72,_,u*.28,f),i.globalAlpha=1;s==="cel"&&!d&&(i.strokeStyle=n.skylineOutline,i.lineWidth=2,i.strokeRect(g,_,u,f));const p=r?.85:.24;i.fillStyle=n.windowLit,i.globalAlpha=p;const m=Math.max(2,Math.floor(u/11)),b=Math.max(2,Math.floor(f/14));for(let y=1;y<b-1;y++)for(let v=0;v<m;v++){if(o()>(r?.48:.72))continue;const R=g+4+v*9,C=_+6+y*12;R+5<g+u&&i.fillRect(R,C,4,6)}if(i.globalAlpha=1,l+=u+Math.round(o()*14),l>e)break}}function sM(i,e,t,n,s){i.clearRect(0,0,e,t);const r=ha(8192),o=64;i.fillStyle=n.treeFar,i.fillRect(0,t*.78,e,t*.22);for(let a=0;a<o;a++){const l=a/o*e+(r()-.5)*18,c=18+r()*24,h=t*.78-c*(.28+r()*.35),u=d=>{if(s==="pixel"){const g=Math.round((l+d)/6)*6,_=Math.round(h/6)*6,p=Math.round(c/6)*6;i.fillStyle=n.treeFar,i.fillRect(g-p,_,p*2,t-_),i.fillStyle=n.treeMid,i.fillRect(g-p*.8,_-p*.5,p*1.6,p*.9),i.fillStyle=n.treeLight,i.fillRect(g-p*.45,_-p*.7,p*.9,p*.4)}else i.beginPath(),i.arc(l+d,h,c,Math.PI,Math.PI*2),i.lineTo(l+d+c,t),i.lineTo(l+d-c,t),i.closePath(),i.fillStyle=a%3===0?n.treeFar:n.treeMid,i.fill(),i.beginPath(),i.arc(l+d-c*.14,h-c*.08,c*.74,Math.PI*1.12,Math.PI*1.88),i.strokeStyle=n.treeLight,i.lineWidth=s==="cel"?4:3,i.stroke(),s==="cel"&&(i.beginPath(),i.arc(l+d,h,c,Math.PI,Math.PI*2),i.strokeStyle=n.treeOutline,i.lineWidth=2,i.stroke())};u(0),l-c<0&&u(e),l+c>e&&u(-e)}}function rM(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d"),s=new sa(t);return s.wrapS=Gn,s.wrapT=Ci,s.colorSpace=Lt,s.needsUpdate=!0,{canvas:t,ctx:n,tex:s}}function oM(i){const e=new lt;e.name="ParallaxBackgroundGroup",e.userData.noStyleSwap=!0,i.add(e);const n=[{name:"ParallaxLayer_SkyWash",radius:890,height:360,yOffset:100,texW:512,texH:192,repeatX:2,yawFactor:0,posFactor:0,driftSpeed:0,renderOrder:-980,draw:(d,f,g,_,p)=>eM(d,f,g,_,p)},{name:"ParallaxLayer_Clouds",radius:830,height:220,yOffset:175,texW:1024,texH:192,repeatX:2,yawFactor:.06,posFactor:8e-5,driftSpeed:.0085,renderOrder:-970,draw:(d,f,g,_,p)=>tM(d,f,g,_,p)},{name:"ParallaxLayer_Mountains",radius:760,height:155,yOffset:64,texW:1024,texH:192,repeatX:2,yawFactor:.16,posFactor:18e-5,driftSpeed:0,renderOrder:-960,draw:(d,f,g,_,p)=>nM(d,f,g,_,p)},{name:"ParallaxLayer_Skyline",radius:690,height:135,yOffset:54,texW:1024,texH:192,repeatX:2,yawFactor:.3,posFactor:38e-5,driftSpeed:0,renderOrder:-950,draw:(d,f,g,_,p,m)=>iM(d,f,g,_,p,m)},{name:"ParallaxLayer_Treeline",radius:625,height:78,yOffset:24,texW:1024,texH:128,repeatX:3,yawFactor:.54,posFactor:68e-5,driftSpeed:0,renderOrder:-940,draw:(d,f,g,_,p)=>sM(d,f,g,_,p)}].map(d=>{const{canvas:f,ctx:g,tex:_}=rM(d.texW,d.texH);_.repeat.set(d.repeatX,1);const p=new Ft(d.radius,d.radius,d.height,48,1,!0),m=new Xn({map:_,side:gn,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),b=new ie(p,m);return b.name=d.name,b.userData.noStyleSwap=!0,b.frustumCulled=!1,b.renderOrder=d.renderOrder,e.add(b),{cfg:d,canvas:f,ctx:g,tex:_,mesh:b}});let s="day",r="cel",o=!0;function a(){const d=ol[s]||ol.day,f=s==="night"||s==="bluehour",g=r==="pixel";for(const _ of n)_.drawStyle=r,_.cfg.draw(_.ctx,_.cfg.texW,_.cfg.texH,d,r,f),_.tex.minFilter=g?Jt:hi,_.tex.magFilter=g?Jt:Nn,_.tex.generateMipmaps=!g,_.tex.needsUpdate=!0}function l(d){s=ol[d]?d:"day",a()}function c(d){r=d,o=!0,e.visible=o;for(const f of n)d==="real"?(f.mesh.visible=f.cfg.name==="ParallaxLayer_Clouds"||f.cfg.name==="ParallaxLayer_Mountains",f.mesh.material.opacity=.25):(f.mesh.visible=!0,f.mesh.material.opacity=1);a()}const h=new A;function u(d,f){if(!o||!f)return;f.getWorldDirection(h);const _=Math.atan2(h.x,h.z)/(Math.PI*2);for(const p of n){p.mesh.position.set(f.position.x,p.cfg.yOffset,f.position.z);const m=p.cfg.driftSpeed*d,b=(f.position.x*.7+f.position.z*.3)*p.cfg.posFactor;p.tex.offset.x=(_*p.cfg.yawFactor*p.cfg.repeatX+m+b)%1}}return a(),{group:e,setTimeOfDay:l,setStyle:c,update:u,dispose:()=>{for(const d of n)d.mesh.geometry.dispose(),d.mesh.material.dispose(),d.tex.dispose();i.remove(e)}}}function aM(i,e){const t=document.createElement("div");t.id="loading-overlay",t.innerHTML=`
    <div class="loader-title">KTX Khu B ĐHQG-HCM 3D</div>
    <div class="loader-sub" id="loader-status">Đang khởi tạo 5 phân hệ kiến trúc & 10 trạm xe đạp...</div>
    <div class="loader-bar-wrap"><div class="loader-bar" id="loader-bar"></div></div>
  `,document.body.appendChild(t),i.innerHTML=`
    <div class="hud-top">
      <div class="hud-brand">
        <div class="hud-brand-title">
          <span class="hud-brand-dot"></span>
          <span>KTX Khu B ĐHQG-HCM · Đạp Xe 3D</span>
        </div>
        <div class="hud-brand-sub">
          23 tòa BA–BE · Sân Khấu Đa Năng 130×76m · Công Viên Cột Cờ · 10 Trạm Xe Đạp
        </div>
      </div>

      <div class="hud-mission-wrap">
        <div class="hud-pill-card">
          <div class="speed-box">
            <span class="speed-val" id="hud-speed">0</span>
            <span class="speed-unit">km/h</span>
          </div>
          <div class="mission-info">
            <div class="mission-label" id="hud-mission-label">Đích giao xe · 0/10 trạm</div>
            <div class="mission-target" id="hud-mission-target">Đang tải...</div>
            <div class="mission-meta" id="hud-mission-meta">Cách -- m · Phím B rung chuông · H ẩn HUD</div>
          </div>
        </div>
      </div>
    </div>

    <div class="hud-toast" id="hud-toast"></div>

    <div class="station-prompt" id="station-prompt">
      <span class="key-badge">E</span>
      <span id="station-prompt-text">Check-in / Mượn xe tại Trạm</span>
    </div>

    <div class="hud-bottom">
      <div class="hud-row" id="hud-row-main">
        <button class="hud-btn active" data-cam="bike3p" title="Đạp xe 3P (Phím C)">🚴 3P</button>
        <button class="hud-btn" data-cam="bike1p" title="Tay lái 1P (Phím C)">🚲 1P</button>
        <button class="hud-btn" data-cam="orbit" title="Flycam tự do (Phím C)">🛸 Fly</button>
        <div class="hud-divider"></div>
        ${kr.map(x=>`<button class="hud-btn" data-preset="${x.id}" title="Phím ${x.key}">${x.label}</button>`).join("")}
        <div class="hud-divider"></div>
        <button class="hud-btn active" data-time="day" title="Ban ngày">☀️ Sáng</button>
        <button class="hud-btn" data-time="sunset" title="Hoàng hôn">🌇 Chiều</button>
        <button class="hud-btn" data-time="bluehour" title="Chạng vạng Xcons">🌆 Blue</button>
        <button class="hud-btn" data-time="night" title="Đêm đèn LED">🌙 Đêm</button>
        <div class="hud-divider"></div>
        <button class="hud-btn active" data-weather="dry" title="Khô ráo">🌤 Khô</button>
        <button class="hud-btn" data-weather="rain" title="Mưa Sài Gòn">🌧 Mưa</button>
        <button class="hud-btn" data-weather="flood" title="Ngập lụt 1.0m">🌊 Ngập 1m</button>
        <div class="hud-divider"></div>
        <button class="hud-btn accent-ok active" id="btn-stage" title="Bật/tắt Sân Khấu (T)">🎭</button>
        <button class="hud-btn accent-ok" id="btn-lotus" title="Bật/tắt Cầu Hoa Sen LED (L)">🪷</button>
        <button class="hud-btn accent-style active" id="btn-style" title="Đổi phong cách đồ họa Cel / Pixel / Vector / Thực tế (Phím V)">🎨 Cel</button>
        <button class="hud-btn" id="btn-bell" title="Rung chuông (B)">🔔</button>
        <button class="hud-btn" id="btn-photo" title="Chụp ảnh PNG (P)">📷</button>
        <button class="hud-btn accent-qa" id="btn-qa" title="Chạy Robot QA 10 trạm & 0 lấn đường">🤖 QA</button>
      </div>
    </div>

    <div class="qa-modal" id="qa-modal">
      <div class="qa-modal-header">
        <div class="qa-modal-title">🤖 Báo Cáo Robot QA Tự Động — KTX Khu B 3D</div>
        <button class="qa-close-btn" id="qa-close">Đóng</button>
      </div>
      <div class="qa-summary-grid" id="qa-summary"></div>
      <div class="qa-log" id="qa-log"></div>
    </div>
  `;const n=i.querySelector("#hud-speed"),s=i.querySelector("#hud-mission-label"),r=i.querySelector("#hud-mission-target"),o=i.querySelector("#hud-mission-meta"),a=i.querySelector("#station-prompt"),l=i.querySelector("#station-prompt-text"),c=i.querySelector("#hud-toast"),h=i.querySelector("#qa-modal"),u=i.querySelector("#qa-summary"),d=i.querySelector("#qa-log"),f=i.querySelector("#btn-stage"),g=i.querySelector("#btn-lotus"),_=i.querySelector("#btn-style"),p={cel:"🎨 Cel",pixel:"👾 Pixel",vector:"✏️ Vector",real:"📷 Thực"};let m=null;function b(x,P=2600){c.textContent=x,c.classList.add("visible"),clearTimeout(m),m=setTimeout(()=>c.classList.remove("visible"),P)}function y(x,P){const H=document.getElementById("loader-bar"),G=document.getElementById("loader-status");H&&(H.style.width=`${Math.min(100,Math.max(5,x))}%`),G&&P&&(G.textContent=P)}function v(){t.classList.add("done")}function R(x){i.querySelectorAll("[data-cam]").forEach(P=>{P.classList.toggle("active",P.dataset.cam===x.cameraMode)}),i.querySelectorAll("[data-preset]").forEach(P=>{P.classList.toggle("active",P.dataset.preset===x.activePreset)}),i.querySelectorAll("[data-time]").forEach(P=>{P.classList.toggle("active",P.dataset.time===x.timeOfDay)}),i.querySelectorAll("[data-weather]").forEach(P=>{P.classList.toggle("active",P.dataset.weather===x.weather)}),f.classList.toggle("active",!!x.stageVisible),g.classList.toggle("active",!!x.lotusVisible),_&&x.artStyle&&(_.textContent=p[x.artStyle]||"🎨 Cel",_.classList.toggle("active",x.artStyle!=="real"))}function C(x){if(x)if(n.textContent=Math.round(x.speedKmh),s.textContent=`Nhiệm vụ giao xe · ${x.visitedCount}/${x.totalStations} trạm · ${x.completedTrips} chuyến`,r.textContent=x.targetStation.name,o.textContent=`Cách đích ${Math.round(x.targetStation.distance)}m · Đã đạp ${x.totalDistanceM}m`,x.nearestStation&&x.nearestStation.inRange){const P=x.isDocked?"Mở khóa tiếp tục đạp":"Check-in / Trả xe";l.textContent=`${P} tại ${x.nearestStation.name} (${x.nearestStation.distance}m)`,a.classList.add("visible")}else a.classList.remove("visible")}function I(x){u.innerHTML=`
      <div class="qa-stat">
        <div class="qa-stat-num ${x.stationsPassed===x.totalStations?"pass":"fail"}">${x.stationsPassed}/${x.totalStations}</div>
        <div class="qa-stat-lbl">Trạm xe đạp đạt</div>
      </div>
      <div class="qa-stat">
        <div class="qa-stat-num ${x.roadEncroachments===0?"pass":"fail"}">${x.roadEncroachments}</div>
        <div class="qa-stat-lbl">Vật cản lấn đường</div>
      </div>
      <div class="qa-stat">
        <div class="qa-stat-num ${x.errors.length===0?"pass":"fail"}">${x.errors.length}</div>
        <div class="qa-stat-lbl">Lỗi JS / Render</div>
      </div>
    `,d.textContent=x.logs.join(`
`),h.classList.add("open")}i.querySelectorAll("[data-cam]").forEach(x=>{x.addEventListener("click",()=>e.onCameraMode(x.dataset.cam))}),i.querySelectorAll("[data-preset]").forEach(x=>{x.addEventListener("click",()=>e.onPreset(x.dataset.preset))}),i.querySelectorAll("[data-time]").forEach(x=>{x.addEventListener("click",()=>e.onTimeOfDay(x.dataset.time))}),i.querySelectorAll("[data-weather]").forEach(x=>{x.addEventListener("click",()=>e.onWeather(x.dataset.weather))}),f.addEventListener("click",()=>e.onToggleStage()),g.addEventListener("click",()=>e.onToggleLotus()),_&&_.addEventListener("click",()=>e.onCycleStyle&&e.onCycleStyle()),i.querySelector("#btn-bell").addEventListener("click",()=>e.onBell()),i.querySelector("#btn-photo").addEventListener("click",()=>e.onPhoto()),i.querySelector("#btn-qa").addEventListener("click",()=>e.onRunQA()),a.addEventListener("click",()=>e.onDockAction()),i.querySelector("#qa-close").addEventListener("click",()=>{h.classList.remove("open")});const N=i.querySelector("#momo-modal"),T=i.querySelector("#btn-momo");return T&&N&&(T.addEventListener("click",()=>{h.classList.remove("open"),N.classList.toggle("open")}),i.querySelector("#momo-close").addEventListener("click",()=>{N.classList.remove("open")}),i.querySelector("#momo-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("0965733296"),b("✅ Đã copy số MoMo: 0965733296",2200)}catch{const x=document.createRange(),P=i.querySelector("#momo-number");if(P){x.selectNodeContents(P);const H=window.getSelection();H.removeAllRanges(),H.addRange(x)}b("Hãy nhấn giữ để copy: 0965733296",2600)}})),{setProgress:y,hideLoader:v,syncActiveButtons:R,updateTelemetry:C,showToast:b,showQAReport:I}}function lM(i){return i?typeof i.minX=="number"&&typeof i.maxX=="number"?{name:i.name||"unnamed",minX:i.minX,maxX:i.maxX,minZ:i.minZ,maxZ:i.maxZ,enabled:i.enabled!==!1}:typeof i.xMin=="number"&&typeof i.xMax=="number"?{name:i.name||"unnamed",minX:i.xMin,maxX:i.xMax,minZ:i.zMin,maxZ:i.zMax,enabled:i.enabled!==!1}:null:null}function cM(i,e){return i.maxX>e.xMin&&i.minX<e.xMax&&i.maxZ>e.zMin&&i.minZ<e.zMax}async function hM(i){const e=performance.now(),t=[],n=[],s=i.cycling.bikeRoot.position.clone(),r=i.cycling.bikeRoot.rotation.y,o=i.env.getState(),a=i.getAppState(),l=[];let c=0;for(const v of i.allColliders){const R=lM(v);if(R){c++;for(const C of Br)cM(R,C)&&l.push({collider:R.name,road:C.name,box:R})}}if(l.length===0)t.push(`[PASS] Kiểm tra hành lang đường: 0/${c} vật cản lấn lòng đường (6 tuyến đường chuẩn).`);else{t.push(`[FAIL] Phát hiện ${l.length} vật cản lấn lòng đường:`);for(const v of l.slice(0,8))t.push(`   - ${v.collider} lấn vào ${v.road}`)}const h=[];let u=0;for(let v=0;v<Vi.length;v++)try{const R=i.cycling.teleportToStation(v),C=i.cycling.dockOrUndock(),I=i.cycling.getNearestStation(),N=!!(C&&C.ok&&I.inRange);N&&u++,h.push({id:R.id,name:R.name,distance:Number(I.distance.toFixed(2)),action:(C==null?void 0:C.action)||"error",pass:N}),t.push(`[${N?"PASS":"FAIL"}] ${R.id} (${R.name}): dist=${I.distance.toFixed(2)}m, action=${C==null?void 0:C.action}`)}catch(R){n.push(`Station ${v}: ${(R==null?void 0:R.message)||String(R)}`),h.push({id:Vi[v].id,pass:!1,error:String(R)}),t.push(`[FAIL] ${Vi[v].id}: Exception ${(R==null?void 0:R.message)||R}`)}const d=["day","sunset","bluehour","night"],f=["dry","rain","flood"];let g=0;const _=d.length+f.length+2;for(const v of d)try{i.setTimeOfDay(v,!0),i.env&&i.env.update(.016,0,i.cycling.bikeRoot.position),g++}catch(R){n.push(`TimeOfDay(${v}): ${(R==null?void 0:R.message)||R}`)}for(const v of f)try{i.setWeather(v,!0),i.env&&i.env.update(.016,0,i.cycling.bikeRoot.position),g++}catch(R){n.push(`Weather(${v}): ${(R==null?void 0:R.message)||R}`)}try{i.setStageVisible(!a.stageVisible),i.setStageVisible(a.stageVisible),g++}catch(v){n.push(`StageToggle: ${(v==null?void 0:v.message)||v}`)}try{i.setLotusVisible(!a.lotusVisible),i.setLotusVisible(a.lotusVisible),g++}catch(v){n.push(`LotusToggle: ${(v==null?void 0:v.message)||v}`)}if(typeof i.setStyle=="function"){const v=["cel","pixel","vector","real"];for(const R of v)try{i.setStyle(R),g++}catch(C){n.push(`Style(${R}): ${(C==null?void 0:C.message)||C}`)}i.setStyle(a.artStyle||"cel")}t.push(`[${g===_+(typeof i.setStyle=="function"?4:0)?"PASS":"FAIL"}] Kiểm tra 4 ánh sáng, 3 thời tiết, 2 công trình & ${typeof i.setStyle=="function"?"4 phong cách đồ họa":"toggles"}: ${g}/${_+(typeof i.setStyle=="function"?4:0)}.`),i.setTimeOfDay(o.timeOfDay||"day",!0),i.setWeather(o.weather||"dry",!0),i.cycling.bikeRoot.position.copy(s),i.cycling.bikeRoot.rotation.y=r,i.renderOnce();const p=i.renderer.info.render,m=Math.round(performance.now()-e),b=_+(typeof i.setStyle=="function"?4:0),y=l.length===0&&u===Vi.length&&g===b&&n.length===0;return t.push(`[INFO] Render stats: ${p.calls} draw calls, ${p.triangles.toLocaleString()} triangles (${m} ms).`),{passed:y,durationMs:m,auditedColliders:c,roadEncroachments:l.length,roadViolations:l,stationsPassed:u,totalStations:Vi.length,stationResults:h,modeChecksPassed:g,totalModeChecks:b,drawCalls:p.calls,triangles:p.triangles,errors:n,logs:t}}const ua=document.getElementById("app-canvas"),Rd=document.getElementById("ui-root"),xn=new dx({canvas:ua,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});function uM(i){try{const e=i.getExtension("WEBGL_debug_renderer_info"),t=e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)||""):"",n=String(i.getParameter(i.RENDERER)||"");return/swiftshader|llvmpipe|software|mesa offscreen|microsoft basic/i.test(`${t} ${n}`)}catch{return!1}}const ss=uM(xn.getContext());xn.setPixelRatio(ss?1:Math.min(window.devicePixelRatio||1,2));xn.setSize(window.innerWidth,window.innerHeight);const Ei=new vc,Yt=new En(52,window.innerWidth/window.innerHeight,.2,1600);Yt.position.set(-54,4.5,104);const Zt=new px(Yt,ua);Zt.enableDamping=!0;Zt.dampingFactor=.07;Zt.maxPolarAngle=Math.PI*.488;Zt.minDistance=4;Zt.maxDistance=460;Zt.target.set(-54,1.5,86);Zt.enabled=!1;const wu=new URLSearchParams(window.location.search),dM=wu.get("dpr")?Number(wu.get("dpr")):null,jr=Qy(Ei,xn,Yt,{isSoftwareGPU:ss,dprOverride:dM,maxDpr:2.5}),Hs=oM(Ei);let Pd=[];const ft={cameraMode:"bike3p",activePreset:"cycle",timeOfDay:"day",weather:"dry",stageVisible:!0,lotusVisible:!1,hudHidden:!1,artStyle:"cel"},zr=Object.create(null);let Gs=0,Hr=.06,da=!1,sc=0,rc=0,Dn=null,mn=null,Qo=null,nr=null,kn=null,wt=null;const Sr=[],qt=aM(Rd,{onCameraMode:i=>fa(i),onPreset:i=>ta(i),onTimeOfDay:i=>Gr(i,!1),onWeather:i=>Vr(i,!1),onToggleStage:()=>Wr(!ft.stageVisible),onToggleLotus:()=>Xr(!ft.lotusVisible),onCycleStyle:()=>{const i=Fc();qt.showToast(`Phong cách: ${Jo[i]} (Phím V)`,1800)},onBell:()=>{wt&&(wt.ringBell(),qt.showToast("🔔 Kính coong! Chuông xe đạp KTX",1400))},onDockAction:()=>Ld(),onPhoto:()=>Id(),onRunQA:()=>Wo(!0)});function fM(i){return i==="night"?1:i==="bluehour"?.72:i==="sunset"?.3:0}function pM(i){const e=i==="real";for(const t of Pd)t.visible=e}function ea(i){const e=Ai.includes(i)?i:"cel";return ft.artStyle=e,jr.setStyle(e),Hs.setStyle(e),pM(e),Hs.update(1.2,Yt),xn.shadowMap.needsUpdate=!0,qt.syncActiveButtons(ft),e}function Fc(){const i=Ai.indexOf(ft.artStyle),e=Ai[(i+1)%Ai.length];return ea(e)}function mM(i){const e=fM(i);Qo&&Qo.setNightEmission(e),nr&&nr.setNightLights(e),kn&&kn.setNightLights(e),jr.setNightFactor(e),Hs.setTimeOfDay(i)}function Gr(i,e=!1){ft.timeOfDay=i,mn&&mn.setTimeOfDay(i,e),mM(i),xn.shadowMap.needsUpdate=!0,qt.syncActiveButtons(ft)}function Vr(i,e=!1){ft.weather=i,mn&&mn.setWeather(i,e),kn&&kn.setRainWetness(i==="dry"?0:1),qt.syncActiveButtons(ft)}function Wr(i){ft.stageVisible=!!i,nr&&nr.setStageVisible(ft.stageVisible),wt&&wt.setStageCrowdVisible(ft.stageVisible),xn.shadowMap.needsUpdate=!0,qt.syncActiveButtons(ft)}function Xr(i){ft.lotusVisible=!!i,kn&&kn.setLotusVisible(ft.lotusVisible),xn.shadowMap.needsUpdate=!0,qt.syncActiveButtons(ft)}function fa(i){if(ft.cameraMode=i,Dn=null,i==="orbit"){if(Zt.enabled=!0,wt&&(wt.setViewMode("thirdPerson"),ft.activePreset==="cycle")){const e=wt.bikeRoot.position;Yt.position.set(e.x+18,e.y+14,e.z+22),Zt.target.set(e.x,e.y+2,e.z-6),Zt.update()}}else Zt.enabled=!1,ft.activePreset="cycle",wt&&wt.setViewMode(i==="bike1p"?"firstPerson":"thirdPerson");qt.syncActiveButtons(ft)}function ta(i,e=!1){const t=kr.find(n=>n.id===i);if(t){if(ft.activePreset=t.id,t.mode==="bike")wt&&(wt.bikeRoot.position.set(t.x,t.y||0,t.z),wt.bikeRoot.rotation.y=t.yaw||0),Gs=0,Hr=.06,fa(ft.cameraMode==="bike1p"?"bike1p":"bike3p"),e&&Dd();else{ft.cameraMode="orbit",Zt.enabled=!0,wt&&wt.setViewMode("thirdPerson");const n=new A(...t.pos),s=new A(...t.target);e?(Dn=null,Yt.position.copy(n),Zt.target.copy(s),Zt.update()):Dn={startPos:Yt.position.clone(),startTarget:Zt.target.clone(),goalPos:n,goalTarget:s,t:0}}qt.syncActiveButtons(ft)}}function Ld(){if(!wt)return;const i=wt.dockOrUndock();i&&i.message&&qt.showToast(i.message,3200)}function Id(){Ns();const i=ua.toDataURL("image/png"),e=document.createElement("a");e.href=i,e.download=`KTX_KhuB_3D_${ft.activePreset}_${ft.timeOfDay}.png`,e.click(),qt.showToast("📷 Đã lưu ảnh PNG độ phân giải cao!",2200)}function Dd(){if(!wt)return;const i=wt.bikeRoot.position,e=wt.bikeRoot.rotation.y,t=-Math.sin(e),n=-Math.cos(e);if(ft.cameraMode==="bike1p")Yt.position.set(i.x-t*.14,i.y+1.54,i.z-n*.14),Yt.lookAt(i.x+t*18,i.y+1.28,i.z+n*18);else{const s=e+Gs,r=-Math.sin(s),o=-Math.cos(s),a=5.4,l=i.y+2.38+Hr*4;Yt.position.set(i.x-r*a,l,i.z-o*a),Ds.set(i.x+t*6.5,i.y+.88,i.z+n*6.5),Yt.lookAt(Ds)}}const Uo=new A,Fo=new A,Ds=new A(-54,.9,89),Cr=new A;function al(i){if(ft.cameraMode==="orbit"){if(Dn){Dn.t=Math.min(1,Dn.t+i*2.2);const r=1-Math.pow(1-Dn.t,3);Yt.position.lerpVectors(Dn.startPos,Dn.goalPos,r),Zt.target.lerpVectors(Dn.startTarget,Dn.goalTarget,r),Dn.t>=1&&(Dn=null)}Zt.update(),Cr.copy(Zt.target);return}if(!wt)return;const e=wt.bikeRoot.position,t=wt.bikeRoot.rotation.y,n=-Math.sin(t),s=-Math.cos(t);if(ft.cameraMode==="bike1p")Uo.set(e.x-n*.14,e.y+1.54,e.z-s*.14),Fo.set(e.x+n*18,e.y+1.28,e.z+s*18),Yt.position.lerp(Uo,Math.min(1,i*22)),Ds.lerp(Fo,Math.min(1,i*22)),Yt.lookAt(Ds);else{if(!da&&Math.abs(Gs)>.001){const u=wt.getTelemetry();Math.abs(u.speedMs)>.8&&(Gs*=Math.exp(-3.2*i))}const r=t+Gs,o=-Math.sin(r),a=-Math.cos(r),l=5.4,c=Math.max(1.2,e.y+2.38+Hr*4.5);Uo.set(e.x-o*l,c,e.z-a*l),Fo.set(e.x+n*6.5,e.y+.88,e.z+s*6.5);const h=1-Math.exp(-8.5*i);Yt.position.lerp(Uo,h),Ds.lerp(Fo,h),Yt.lookAt(Ds)}Cr.copy(e)}function Ns(){jr.render()}async function Wo(i=!1){if(!wt||!mn)return null;const e=await hM({env:mn,cycling:wt,renderer:xn,allColliders:Sr,setTimeOfDay:Gr,setWeather:Vr,setStageVisible:Wr,setLotusVisible:Xr,setStyle:ea,renderOnce:Ns,getAppState:()=>({...ft})});return i&&qt.showQAReport(e),console.log("[KTX Robot QA]",e),e}ua.addEventListener("pointerdown",i=>{ft.cameraMode==="bike3p"&&i.button===0&&(da=!0,sc=i.clientX,rc=i.clientY)});window.addEventListener("pointermove",i=>{if(!da)return;const e=i.clientX-sc,t=i.clientY-rc;sc=i.clientX,rc=i.clientY,Gs-=e*.005,Hr=Math.max(-.18,Math.min(.45,Hr+t*.003))});window.addEventListener("pointerup",()=>{da=!1});window.addEventListener("keydown",i=>{if(zr[i.code]=!0,zr[i.key]=!0,i.repeat)return;const e=i.key.toLowerCase();if(e==="c"){const t=["bike3p","bike1p","orbit"],n=t[(t.indexOf(ft.cameraMode)+1)%t.length];fa(n)}else if(e==="e")Ld();else if(e==="b"&&wt)wt.ringBell(),qt.showToast("🔔 Kính coong!",1200);else if(e==="n"){const t=["day","sunset","bluehour","night"];Gr(t[(t.indexOf(ft.timeOfDay)+1)%t.length])}else if(e==="r"){const t=["dry","rain","flood"];Vr(t[(t.indexOf(ft.weather)+1)%t.length])}else if(e==="t")Wr(!ft.stageVisible);else if(e==="l")Xr(!ft.lotusVisible);else if(e==="v"){const t=Fc();qt.showToast(`Phong cách: ${Jo[t]} (Phím V)`,1800)}else if(e==="p")Id();else if(e==="h")ft.hudHidden=!ft.hudHidden,document.body.classList.toggle("hud-hidden",ft.hudHidden);else if(e>="1"&&e<="6"){const t=Number(e)-1;kr[t]&&ta(kr[t].id)}});window.addEventListener("keyup",i=>{zr[i.code]=!1,zr[i.key]=!1});window.addEventListener("resize",()=>{const i=window.innerWidth,e=window.innerHeight;Yt.aspect=i/e,Yt.updateProjectionMatrix(),jr.resize(i,e)});async function gM(){const i=new URLSearchParams(window.location.search),e=i.get("static")==="1";let t=null,n=0;const s=new Promise(N=>{t=N}),r=new pd(()=>{t&&t()},(N,T,x)=>{n=Math.max(0,x-T)}),o=new aa(r),a=new Cx(r);qt.setProgress(15,"Agent 1 · Khởi tạo bầu trời PBR, IBL & Thời tiết..."),mn=my(Ei,xn,Yt),mn.setWetnessCallback(N=>{kn&&kn.setRainWetness(N)}),qt.setProgress(35,"Agent 2 · Dựng 23 tòa KTX Khu B (BA–BE) chuẩn ảnh thực tế..."),Qo=gy(Ei,o),Sr.push(...Qo.colliders),qt.setProgress(52,"Agent 3 · Dựng Sân Khấu Đa Năng 130×76m & Khu Thể Thao B5..."),nr=_y(Ei,o),Sr.push(...nr.colliders),qt.setProgress(70,"Agent 4 · Dựng Công Viên Cột Cờ, Hồ Bán Nguyệt, Cổng Chính & 74 Cây 3D..."),kn=await wy(Ei,o,a),Sr.push(...kn.colliders),qt.setProgress(88,"Agent 5 · Lắp đặt 10 Trạm Xe Đạp KTX, Xe Điện & Sinh Viên..."),wt=await zy(Ei,a,Sr);const l=Ei.getObjectByName("CampusCourtyardGrounds");l&&l.traverse(N=>{N.isInstancedMesh&&Pd.push(N)}),(ss||e)&&mn&&mn.sunLight&&(mn.sunLight.shadow.mapSize.set(e?2048:1024,e?2048:1024),mn.sunLight.shadow.map&&(mn.sunLight.shadow.map.dispose(),mn.sunLight.shadow.map=null),xn.shadowMap.autoUpdate=!1,xn.shadowMap.needsUpdate=!0);const c=i.get("time")||"day",h=i.get("weather")||"dry",u=i.has("stage")?i.get("stage")!=="0":!0,d=i.get("lotus")==="1",f=i.get("style")||"cel",g=i.get("preset")||"cycle",_=i.get("hud")==="0",p=i.get("qa")==="1";Gr(c,!0),Vr(h,!0),Wr(u),Xr(d),ea(f),ta(g,!0),_&&(ft.hudHidden=!0,document.body.classList.add("hud-hidden")),(n>0||e)&&await Promise.race([s,new Promise(N=>setTimeout(N,4e3))]);const m=ft.timeOfDay==="night"||ft.timeOfDay==="bluehour";if(wt.update(.016,1.2,{},m),al(.016),mn.update(.016,1.2,Cr),kn.update(1.2),Hs.update(1.2,Yt),qt.updateTelemetry(wt.getTelemetry()),xn.shadowMap.needsUpdate=!0,Ns(),qt.setProgress(100,"Sẵn sàng khám phá KTX Khu B ĐHQG-HCM!"),qt.hideLoader(),window.__runRobotQA=()=>Wo(!1),window.__app={scene:Ei,camera:Yt,renderer:xn,controls:Zt,isSoftwareGPU:ss,staticMode:e,getState:()=>({...ft}),getRenderInfo:()=>jr.getInfo(),setStyle:ea,cycleStyle:Fc,setTimeOfDay:Gr,setWeather:Vr,setStageVisible:Wr,setLotusVisible:Xr,setCameraMode:fa,applyPreset:ta,setHudHidden:N=>{ft.hudHidden=!!N,document.body.classList.toggle("hud-hidden",ft.hudHidden)},getTelemetry:()=>wt.getTelemetry(),teleportToStation:N=>{const T=wt.teleportToStation(N);return Dd(),T},dockOrUndock:()=>wt.dockOrUndock(),setOrbitCamera:(N,T)=>{ft.cameraMode="orbit",Zt.enabled=!0,Dn=null,Yt.position.set(N[0],N[1],N[2]),Zt.target.set(T[0],T[1],T[2]),Zt.update(),qt.syncActiveButtons(ft)},runRobotQA:()=>Wo(!1),renderOnce:Ns},p&&await Wo(!0),e){const N=()=>{const T=ft.timeOfDay==="night"||ft.timeOfDay==="bluehour";wt.update(.016,1.2,{},T),al(.016),mn.update(.016,1.2,Cr),kn.update(1.2),Hs.update(1.2,Yt),xn.shadowMap.needsUpdate=!0,Ns()};Zt.addEventListener("change",N),window.addEventListener("resize",N),Rd.addEventListener("click",()=>setTimeout(N,30));return}let b=performance.now(),y=0,v=0,R=0;function C(N){if(ss||N>55){const T=Math.min(420,Math.max(120,Math.round(N*1.5)));setTimeout(()=>requestAnimationFrame(I),T)}else requestAnimationFrame(I)}function I(N){const T=performance.now(),x=Math.min(.05,Math.max(.001,(N-b)/1e3));b=N,y+=x,R++;const P=ft.timeOfDay==="night"||ft.timeOfDay==="bluehour",H=ft.cameraMode==="orbit"?{}:zr;wt.update(x,y,H,P),al(x),mn.update(x,y,Cr),kn.update(y),Hs.update(y,Yt),ss&&R%4===0&&(xn.shadowMap.needsUpdate=!0),v+=x,v>=.1&&(v=0,qt.updateTelemetry(wt.getTelemetry())),Ns();const G=performance.now()-T;C(G)}C(ss?120:0)}gM().catch(i=>{console.error("[KTX 3D Boot Error]",i);const e=document.getElementById("loader-status");e&&(e.textContent=`Lỗi khởi tạo 3D: ${(i==null?void 0:i.message)||i}`)});
