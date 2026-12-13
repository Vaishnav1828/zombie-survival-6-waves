"use strict";(()=>{var hu="170";var ym=0,Ed=1,Mm=2;var Gf=1,uu=2,xi=3,Xi=0,mn=1,pn=2,ii=0,Gi=1,Je=2,Sd=3,Td=4,bm=5,ps=100,Em=101,Sm=102,Tm=103,wm=104,Am=200,Rm=201,Cm=202,Pm=203,Uc=204,Nc=205,Im=206,Lm=207,Dm=208,Um=209,Nm=210,Fm=211,Om=212,Bm=213,zm=214,Fc=0,Oc=1,Bc=2,hr=3,zc=4,kc=5,Hc=6,Vc=7,Wf=0,km=1,Hm=2,Wi=0,du=1,fu=2,pu=3,wa=4,Vm=5,mu=6,gu=7;var Xf=300,ur=301,dr=302,Gc=303,Wc=304,ul=306,pa=1e3,gs=1001,Xc=1002,Sn=1003,Gm=1004;var qa=1005;var ei=1006,jl=1007;var xs=1008;var yi=1009,qf=1010,Yf=1011,ma=1012,xu=1013,vs=1014,ni=1015,Tn=1016,vu=1017,_u=1018,fr=1020,Zf=35902,$f=1021,Jf=1022,Wn=1023,Kf=1024,Qf=1025,or=1026,pr=1027,yu=1028,Mu=1029,jf=1030,bu=1031;var Eu=1033,wo=33776,Ao=33777,Ro=33778,Co=33779,qc=35840,Yc=35841,Zc=35842,$c=35843,Jc=36196,Kc=37492,Qc=37496,jc=37808,th=37809,eh=37810,nh=37811,ih=37812,sh=37813,rh=37814,ah=37815,oh=37816,lh=37817,ch=37818,hh=37819,uh=37820,dh=37821,Po=36492,fh=36494,ph=36495,tp=36283,mh=36284,gh=36285,xh=36286;var Io=2300,vh=2301,tc=2302,wd=2400,Ad=2401,Rd=2402;var Wm=3200,Xm=3201;var ep=0,qm=1,Hi="",Oe="srgb",wr="srgb-linear",dl="linear",ue="srgb";var ks=7680;var Cd=519,Ym=512,Zm=513,$m=514,np=515,Jm=516,Km=517,Qm=518,jm=519,_h=35044,Ar=35048;var Pd="300 es",vi=2e3,Lo=2001,qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,la=Math.PI/180,mr=180/Math.PI;function si(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function Su(n,t){return(n%t+t)%t}function tg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function eg(n,t,e){return n!==t?(e-n)/(t-n):0}function ca(n,t,e){return(1-e)*n+e*t}function ng(n,t,e,i){return ca(n,t,1-Math.exp(-e*i))}function ig(n,t=1){return t-Math.abs(Su(n,t*2)-t)}function sg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ag(n,t){return n+Math.floor(Math.random()*(t-n+1))}function og(n,t){return n+Math.random()*(t-n)}function lg(n){return n*(.5-Math.random())}function cg(n){n!==void 0&&(Id=n);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hg(n){return n*la}function ug(n){return n*mr}function dg(n){return(n&n-1)===0&&n!==0}function fg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ip={DEG2RAD:la,RAD2DEG:mr,generateUUID:si,clamp:Xe,euclideanModulo:Su,mapLinear:tg,inverseLerp:eg,lerp:ca,damp:ng,pingpong:ig,smoothstep:sg,smootherstep:rg,randInt:ag,randFloat:og,randFloatSpread:lg,seededRandom:cg,degToRad:hg,radToDeg:ug,isPowerOfTwo:dg,ceilPowerOfTwo:fg,floorPowerOfTwo:pg,setQuaternionFromProperEuler:mg,normalize:fe,denormalize:Gn},rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],P=s[2],E=s[5],T=s[8];return r[0]=a*x+o*y+c*P,r[3]=a*g+o*_+c*E,r[6]=a*p+o*v+c*T,r[1]=l*x+h*y+f*P,r[4]=l*g+h*_+f*E,r[7]=l*p+h*v+f*T,r[2]=d*x+u*y+m*P,r[5]=d*g+u*_+m*E,r[8]=d*p+u*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new Kt;function sp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gg(){let n=Do("canvas");return n.style.display="block",n}var Ld={};function aa(n){n in Ld||(Ld[n]=!0,console.warn(n))}function xg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function vg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _g(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hi?dl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Dd=[.64,.33,.3,.6,.15,.06],Ud=[.2126,.7152,.0722],Nd=[.3127,.329],Fd=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[wr]:{primaries:Dd,whitePoint:Nd,transfer:dl,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Ud,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:Dd,whitePoint:Nd,transfer:ue,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Ud,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var Hs,yh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hs===void 0&&(Hs=Do("canvas")),Hs.width=t.width,Hs.height=t.height;let i=Hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yg=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nc(s[a].image)):r.push(nc(s[a]))}else r=nc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mg=0,gn=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gs,s=gs,r=ei,a=xs,o=Wn,c=yi,l=n.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=si(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case Xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case Xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Xf;gn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(u+1)/2,P=(p+1)/2,E=(h+d)/4,T=(f+x)/4,A=(m+g)/4;return _>v&&_>P?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=T/i):v>P?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=A/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=T/r,s=A/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mh=class extends qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Mh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},No=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bh=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==m){let g=1-o,p=c*d+l*u+h*m+f*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,p*y);g=Math.sin(g*E)/P,o=Math.sin(o*E)/P}let v=o*y;if(c=c*g+d*v,l=l*g+u*v,h=h*g+m*v,f=f*g+x*v,g===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-o*u,t[e+2]=l*m+h*u+o*d-c*f,t[e+3]=h*m-o*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new D,Bd=new Yi,Mi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Za.subVectors(this.max,$r),Vs.subVectors(t.a,$r),Gs.subVectors(t.b,$r),Ws.subVectors(t.c,$r),Ni.subVectors(Gs,Vs),Fi.subVectors(Ws,Gs),os.subVectors(Vs,Ws);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-os.z,os.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,os.z,0,-os.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-os.y,os.x,0];return!sc(e,Vs,Gs,Ws,Za)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,Vs,Gs,Ws,Za))?!1:($a.crossVectors(Ni,Fi),e=[$a.x,$a.y,$a.z],sc(e,Vs,Gs,Ws,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new D,new D,new D,new D,new D,new D,new D,new D],zn=new D,Ya=new Mi,Vs=new D,Gs=new D,Ws=new D,Ni=new D,Fi=new D,os=new D,$r=new D,Za=new D,$a=new D,ls=new D;function sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bg=new Mi,Jr=new D,rc=new D,bi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(rc)),this.expandByPoint(Jr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new D,ac=new D,Ja=new D,Oi=new D,oc=new D,Ka=new D,lc=new D,gr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ac.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=Oi.dot(this.direction),c=-Oi.dot(Ja),l=Oi.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*c-o,d=a*o-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ac).addScaledVector(Ja,d),u}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){oc.subVectors(e,t),Ka.subVectors(i,t),lc.crossVectors(oc,Ka);let a=this.direction.dot(lc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,t);let c=o*this.direction.dot(Ka.crossVectors(Oi,Ka));if(c<0)return null;let l=o*this.direction.dot(oc.cross(Oi));if(l<0||c+l>a)return null;let h=-o*Oi.dot(lc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,d,u,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,d,u,m,x,g)}set(t,e,i,s,r,a,o,c,l,h,f,d,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d+x*o,e[4]=m*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,x=o*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,u=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*c,u=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eg,t,Sg)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Bi.crossVectors(i,bn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Bi.crossVectors(i,bn)),Bi.normalize(),Qa.crossVectors(bn,Bi),s[0]=Bi.x,s[4]=Qa.x,s[8]=bn.x,s[1]=Bi.y,s[5]=Qa.y,s[9]=bn.y,s[2]=Bi.z,s[6]=Qa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],_=i[7],v=i[11],P=i[15],E=s[0],T=s[4],A=s[8],M=s[12],b=s[1],I=s[5],F=s[9],N=s[13],B=s[2],q=s[6],X=s[10],ut=s[14],Z=s[3],mt=s[7],bt=s[11],St=s[15];return r[0]=a*E+o*b+c*B+l*Z,r[4]=a*T+o*I+c*q+l*mt,r[8]=a*A+o*F+c*X+l*bt,r[12]=a*M+o*N+c*ut+l*St,r[1]=h*E+f*b+d*B+u*Z,r[5]=h*T+f*I+d*q+u*mt,r[9]=h*A+f*F+d*X+u*bt,r[13]=h*M+f*N+d*ut+u*St,r[2]=m*E+x*b+g*B+p*Z,r[6]=m*T+x*I+g*q+p*mt,r[10]=m*A+x*F+g*X+p*bt,r[14]=m*M+x*N+g*ut+p*St,r[3]=y*E+_*b+v*B+P*Z,r[7]=y*T+_*I+v*q+P*mt,r[11]=y*A+_*F+v*X+P*bt,r[15]=y*M+_*N+v*ut+P*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*f-s*l*f-r*o*d+i*l*d+s*o*u-i*c*u)+x*(+e*c*u-e*l*d+r*a*d-s*a*u+s*l*h-r*c*h)+g*(+e*l*f-e*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+p*(-s*o*h-e*c*f+e*o*d+s*a*f-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=f*g*l-x*d*l+x*c*u-o*g*u-f*c*p+o*d*p,_=m*d*l-h*g*l-m*c*u+a*g*u+h*c*p-a*d*p,v=h*x*l-m*f*l+m*o*u-a*x*u-h*o*p+a*f*p,P=m*f*c-h*x*c-m*o*d+a*x*d+h*o*g-a*f*g,E=e*y+i*_+s*v+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*d*r-f*g*r-x*s*u+i*g*u+f*s*p-i*d*p)*T,t[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*p+i*c*p)*T,t[3]=(f*c*r-o*d*r-f*s*l+i*d*l+o*s*u-i*c*u)*T,t[4]=_*T,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*T,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*T,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*u+e*c*u)*T,t[8]=v*T,t[9]=(m*f*r-h*x*r-m*i*u+e*x*u+h*i*p-e*f*p)*T,t[10]=(a*x*r-m*o*r+m*i*l-e*x*l-a*i*p+e*o*p)*T,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*u-e*o*u)*T,t[12]=P*T,t[13]=(h*x*s-m*f*s+m*i*d-e*x*d-h*i*g+e*f*g)*T,t[14]=(m*o*s-a*x*s-m*i*c+e*x*c+a*i*g-e*o*g)*T,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*d+e*o*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,m=r*f,x=a*h,g=a*f,p=o*f,y=c*l,_=c*h,v=c*f,P=i.x,E=i.y,T=i.z;return s[0]=(1-(x+p))*P,s[1]=(u+v)*P,s[2]=(m-_)*P,s[3]=0,s[4]=(u-v)*E,s[5]=(1-(d+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+_)*T,s[9]=(g-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let l=1/r,h=1/a,f=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=vi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),u,m;if(o===vi)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Lo)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(a-r),d=(e+t)*l,u=(i+s)*h,m,x;if(o===vi)m=(a+r)*f,x=-2*f;else if(o===Lo)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xs=new D,kn=new de,Eg=new D(0,0,0),Sg=new D(1,1,1),Bi=new D,Qa=new D,bn=new D,zd=new de,kd=new Yi,ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,Hd=new D,qs=new Yi,pi=new de,ja=new D,Kr=new D,wg=new D,Ag=new Yi,Vd=new D(1,0,0),Gd=new D(0,1,0),Wd=new D(0,0,1),Xd={type:"added"},Rg={type:"removed"},Ys={type:"childadded",child:null},cc={type:"childremoved",child:null},Re=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ri,i=new Yi,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Kr,ja,this.up):pi.lookAt(ja,Kr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(pi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new D,mi=new D,hc=new D,gi=new D,Zs=new D,$s=new D,qd=new D,uc=new D,dc=new D,fc=new D,pc=new me,mc=new me,gc=new me,Vi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),mi.subVectors(i,e),hc.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(mi),c=Hn.dot(hc),l=mi.dot(mi),h=mi.dot(hc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,i),gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),mi.subVectors(t,e),Hn.cross(mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Hn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,i),$s.subVectors(r,i),uc.subVectors(t,i);let c=Zs.dot(uc),l=$s.dot(uc);if(c<=0&&l<=0)return e.copy(i);dc.subVectors(t,s);let h=Zs.dot(dc),f=$s.dot(dc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Zs,a);fc.subVectors(t,r);let u=Zs.dot(fc),m=$s.dot(fc);if(m>=0&&u<=m)return e.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector($s,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return qd.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(qd,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Zs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},to={h:0,s:0,l:0};function xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Su(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xc(a,r,t+1/3),this.g=xc(a,r,t),this.b=xc(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=rp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return se.fromWorkingColorSpace(en.copy(this),t),Math.round(Xe(en.r*255,0,255))*65536+Math.round(Xe(en.g*255,0,255))*256+Math.round(Xe(en.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Oe){se.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(to);let i=ca(zi.h,to.h,e),s=ca(zi.s,to.s,e),r=ca(zi.l,to.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new _t;_t.NAMES=rp;var Cg=0,ai=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=si(),this.name="",this.blending=Gi,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==Nc&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Be=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new D,eo=new rt,Te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_h,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_h&&(t.usage=this.usage),t}};var Fo=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pg=0,In=new de,vc=new Re,Js=new D,En=new Mi,Qr=new Mi,We=new D,ve=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sp(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(En.min,Qr.min),En.expandByPoint(We),We.addVectors(En.max,Qr.max),En.expandByPoint(We)):(En.expandByPoint(Qr.min),En.expandByPoint(Qr.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)We.fromBufferAttribute(o,l),c&&(Js.fromBufferAttribute(t,l),We.add(Js)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new D,c[A]=new D;let l=new D,h=new D,f=new D,d=new rt,u=new rt,m=new rt,x=new D,g=new D;function p(A,M,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,b),d.fromBufferAttribute(r,A),u.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(l),f.sub(l),u.sub(d),m.sub(d);let I=1/(u.x*m.y-m.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(I),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(I),o[A].add(x),o[M].add(x),o[b].add(x),c[A].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,M=y.length;A<M;++A){let b=y[A],I=b.start,F=b.count;for(let N=I,B=I+F;N<B;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new D,v=new D,P=new D,E=new D;function T(A){P.fromBufferAttribute(s,A),E.copy(P);let M=o[A];_.copy(M),_.sub(P.multiplyScalar(P.dot(M))).normalize(),v.crossVectors(E,M);let I=v.dot(c[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,M=y.length;A<M;++A){let b=y[A],I=b.start,F=b.count;for(let N=I,B=I+F;N<B;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new Te(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new de,cs=new gr,no=new bi,Zd=new D,io=new D,so=new D,ro=new D,_c=new D,ao=new D,$d=new D,oo=new D,yt=class extends Re{constructor(t=new ve,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(_c.fromBufferAttribute(f,t),a?ao.addScaledVector(_c,h):ao.addScaledVector(_c.sub(e),h))}e.add(ao)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(no.containsPoint(cs.origin)===!1&&(cs.intersectSphere(no,Zd)===null||cs.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,P=_;v<P;v+=3){let E=o.getX(v),T=o.getX(v+1),A=o.getX(v+2);s=lo(this,p,t,i,l,h,f,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=lo(this,a,t,i,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],y=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,P=_;v<P;v+=3){let E=v,T=v+1,A=v+2;s=lo(this,p,t,i,l,h,f,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=lo(this,a,t,i,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ig(n,t,e,i,s,r,a,o){let c;if(t.side===mn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;oo.copy(o),oo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(oo);return l<e.near||l>e.far?null:{distance:l,point:oo.clone(),object:n}}function lo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,io),n.getVertexPosition(c,so),n.getVertexPosition(l,ro);let h=Ig(n,t,e,i,io,so,ro,$d);if(h){let f=new D;Vi.getBarycoord($d,io,so,ro,f),s&&(h.uv=Vi.getInterpolatedAttribute(s,o,c,l,f,new rt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,c,l,f,new rt)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,c,l,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};Vi.getNormal(io,so,ro,d.normal),h.face=d,h.barycoord=f}return h}var ae=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function m(x,g,p,y,_,v,P,E,T,A,M){let b=v/T,I=P/A,F=v/2,N=P/2,B=E/2,q=T+1,X=A+1,ut=0,Z=0,mt=new D;for(let bt=0;bt<X;bt++){let St=bt*I-N;for(let Gt=0;Gt<q;Gt++){let re=Gt*b-F;mt[x]=re*y,mt[g]=St*_,mt[p]=B,l.push(mt.x,mt.y,mt.z),mt[x]=0,mt[g]=0,mt[p]=E>0?1:-1,h.push(mt.x,mt.y,mt.z),f.push(Gt/T),f.push(1-bt/A),ut+=1}}for(let bt=0;bt<A;bt++)for(let St=0;St<T;St++){let Gt=d+St+q*bt,re=d+St+q*(bt+1),et=d+(St+1)+q*(bt+1),pt=d+(St+1)+q*bt;c.push(Gt,re,pt),c.push(re,et,pt),Z+=6}o.addGroup(u,Z,M),u+=Z,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function an(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ap(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var $i={clone:xr,merge:an},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bo=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new D,Jd=new rt,Kd=new rt,$e=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,Kd),e.subVectors(Kd,Jd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,Qs=1,Eh=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let a=new $e(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let o=new $e(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let c=new $e(Ks,Qs,t,e);c.layers=this.layers,this.add(c);let l=new $e(Ks,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},zo=class extends gn{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sh=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ii});r.uniforms.tEquirect.value=e;let a=new yt(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=ei),new Eh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},yc=new D,Ng=new D,Fg=new Kt,Vn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yc.subVectors(i,e).cross(Ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fg.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new bi,co=new D,xa=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,g-u,v-p).normalize(),i[1].setComponents(c+r,d+l,g+u,v+p).normalize(),i[2].setComponents(c+a,d+h,g+m,v+y).normalize(),i[3].setComponents(c-a,d-h,g-m,v-y).normalize(),i[4].setComponents(c-o,d-f,g-x,v-_).normalize(),e===vi)i[5].setComponents(c+o,d+f,g+x,v+_).normalize();else if(e===Lo)i[5].setComponents(o,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function op(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Og(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ye=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-a;for(let _=0;_<l;_++){let v=_*f-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let _=y+l*p,v=y+l*(p+1),P=y+1+l*(p+1),E=y+1+l*p;u.push(_,v,E),u.push(v,P,E)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,nv=`#define MATCAP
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
}`,iv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,av=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,cv=`#define TOON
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
}`,hv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 color;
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
}`,mv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Hg,alphatest_fragment:Vg,alphatest_pars_fragment:Gg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:$g,bsdfs:Jg,iridescence_fragment:Kg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,cube_uv_reflection_fragment:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:P0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:E0,fog_pars_fragment:S0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:w0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:$0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:Q0,morphtarget_pars_vertex:j0,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:yx,shadowmap_vertex:Mx,shadowmask_pars_fragment:bx,skinbase_vertex:Ex,skinning_pars_vertex:Sx,skinning_vertex:Tx,skinnormal_vertex:wx,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Ux,uv_vertex:Nx,worldpos_vertex:Fx,background_vert:Ox,background_frag:Bx,backgroundCube_vert:zx,backgroundCube_frag:kx,cube_vert:Hx,cube_frag:Vx,depth_vert:Gx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:$x,linedashed_frag:Jx,meshbasic_vert:Kx,meshbasic_frag:Qx,meshlambert_vert:jx,meshlambert_frag:tv,meshmatcap_vert:ev,meshmatcap_frag:nv,meshnormal_vert:iv,meshnormal_frag:sv,meshphong_vert:rv,meshphong_frag:av,meshphysical_vert:ov,meshphysical_frag:lv,meshtoon_vert:cv,meshtoon_frag:hv,points_vert:uv,points_frag:dv,shadow_vert:fv,shadow_frag:pv,sprite_vert:mv,sprite_frag:gv},Mt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ti={basic:{uniforms:an([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:an([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new _t(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:an([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:an([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:an([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new _t(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:an([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:an([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:an([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:an([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:an([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:an([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:an([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:an([Mt.lights,Mt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ti.physical={uniforms:an([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ho={r:0,b:0,g:0},us=new ri,xv=new de;function vv(n,t,e,i,s,r,a){let o=new _t(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=m(y);v===null?p(o,c):v&&v.isColor&&(p(v,1),_=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===ul)?(h===void 0&&(h=new yt(new ae(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:xr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(us)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==ue,(f!==v||d!==v.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new yt(new Ye(2,2),new we({name:"BackgroundMaterial",uniforms:xr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=se.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(ho,ap(n)),i.buffers.color.setClear(ho.r,ho.g,ho.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:g}}function _v(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,I,F,N,B){let q=!1,X=f(N,F,I);r!==X&&(r=X,l(r.object)),q=u(b,N,F,B),q&&m(b,N,F,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(b,I,F,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,I,F){let N=F.wireframe===!0,B=i[b.id];B===void 0&&(B={},i[b.id]=B);let q=B[I.id];q===void 0&&(q={},B[I.id]=q);let X=q[N];return X===void 0&&(X=d(c()),q[N]=X),X}function d(b){let I=[],F=[],N=[];for(let B=0;B<e;B++)I[B]=0,F[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:N,object:b,attributes:{},index:null}}function u(b,I,F,N){let B=r.attributes,q=I.attributes,X=0,ut=F.getAttributes();for(let Z in ut)if(ut[Z].location>=0){let bt=B[Z],St=q[Z];if(St===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),bt===void 0||bt.attribute!==St||St&&bt.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function m(b,I,F,N){let B={},q=I.attributes,X=0,ut=F.getAttributes();for(let Z in ut)if(ut[Z].location>=0){let bt=q[Z];bt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));let St={};St.attribute=bt,bt&&bt.data&&(St.data=bt.data),B[Z]=St,X++}r.attributes=B,r.attributesNum=X,r.index=N}function x(){let b=r.newAttributes;for(let I=0,F=b.length;I<F;I++)b[I]=0}function g(b){p(b,0)}function p(b,I){let F=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;F[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),B[b]!==I&&(n.vertexAttribDivisor(b,I),B[b]=I)}function y(){let b=r.newAttributes,I=r.enabledAttributes;for(let F=0,N=I.length;F<N;F++)I[F]!==b[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function _(b,I,F,N,B,q,X){X===!0?n.vertexAttribIPointer(b,I,F,B,q):n.vertexAttribPointer(b,I,F,N,B,q)}function v(b,I,F,N){x();let B=N.attributes,q=F.getAttributes(),X=I.defaultAttributeValues;for(let ut in q){let Z=q[ut];if(Z.location>=0){let mt=B[ut];if(mt===void 0&&(ut==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),ut==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),mt!==void 0){let bt=mt.normalized,St=mt.itemSize,Gt=t.get(mt);if(Gt===void 0)continue;let re=Gt.buffer,et=Gt.type,pt=Gt.bytesPerElement,At=et===n.INT||et===n.UNSIGNED_INT||mt.gpuType===xu;if(mt.isInterleavedBufferAttribute){let xt=mt.data,kt=xt.stride,Vt=mt.offset;if(xt.isInstancedInterleavedBuffer){for(let zt=0;zt<Z.locationSize;zt++)p(Z.location+zt,xt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<Z.locationSize;zt++)g(Z.location+zt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let zt=0;zt<Z.locationSize;zt++)_(Z.location+zt,St/Z.locationSize,et,bt,kt*pt,(Vt+St/Z.locationSize*zt)*pt,At)}else{if(mt.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)p(Z.location+xt,mt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let xt=0;xt<Z.locationSize;xt++)g(Z.location+xt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let xt=0;xt<Z.locationSize;xt++)_(Z.location+xt,St/Z.locationSize,et,bt,St*pt,St/Z.locationSize*xt*pt,At)}}else if(X!==void 0){let bt=X[ut];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(Z.location,bt);break;case 3:n.vertexAttrib3fv(Z.location,bt);break;case 4:n.vertexAttrib4fv(Z.location,bt);break;default:n.vertexAttrib1fv(Z.location,bt)}}}}y()}function P(){A();for(let b in i){let I=i[b];for(let F in I){let N=I[F];for(let B in N)h(N[B].object),delete N[B];delete I[F]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let F in I){let N=I[F];for(let B in N)h(N[B].object),delete N[B];delete I[F]}delete i[b.id]}function T(b){for(let I in i){let F=i[I];if(F[b.id]===void 0)continue;let N=F[b.id];for(let B in N)h(N[B].object),delete N[B];delete F[b.id]}}function A(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function yv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Wn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ni&&!A)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:P,maxSamples:E}}function bv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Vn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,_=y*4,v=p.clippingState||null;c.value=v,v=h(m,d,_,u);for(let P=0;P!==_;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=u+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=u;_!==x;++_,v+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ev(n){let t=new WeakMap;function e(a,o){return o===Gc?a.mapping=ur:o===Wc&&(a.mapping=dr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Gc||o===Wc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Sh(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var vr=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rr=4,Qd=[.125,.215,.35,.446,.526,.582],ms=20,Mc=new vr,jd=new _t,bc=null,Ec=0,Sc=0,Tc=!1,fs=(1+Math.sqrt(5))/2,js=1/fs,tf=[new D(-fs,js,0),new D(fs,js,0),new D(-js,0,fs),new D(js,0,fs),new D(0,fs,-js),new D(0,fs,js),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],_r=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,Ec,Sc),this._renderer.xr.enabled=Tc,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Tn,format:Wn,colorSpace:wr,depthBuffer:!1},s=ef(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sv(r)),this._blurMaterial=Tv(r,t,e)}return s}_compileMaterial(t){let e=new yt(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,i,s){let o=new $e(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(jd),h.toneMapping=Wi,h.autoClear=!1;let u=new Be({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new yt(new ae,u),x=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,x=!0):(u.color.copy(jd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let _=this._cubeSize;uo(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ur||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;uo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Mc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tf[(s-r-1)%tf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new yt(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ms-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ms;g>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ms}`);let p=[],y=0;for(let T=0;T<ms;++T){let A=T/x,M=Math.exp(-A*A/2);p.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let v=this._sizeLods[s],P=3*v*(s>_-rr?s-_+rr:0),E=4*(this._cubeSize-v);uo(e,P,E,3*v,2*v),c.setRenderTarget(e),c.render(f,Mc)}};function Sv(n){let t=[],e=[],i=[],s=n,r=n-rr+1+Qd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-rr?c=Qd[a-n+rr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*u),_=new Float32Array(g*m*u),v=new Float32Array(p*m*u);for(let E=0;E<u;E++){let T=E%3*2/3-1,A=E>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(M,x*m*E),_.set(d,g*m*E);let b=[E,E,E,E,E,E];v.set(b,p*m*E)}let P=new ve;P.setAttribute("position",new Te(y,x)),P.setAttribute("uv",new Te(_,g)),P.setAttribute("faceIndex",new Te(v,p)),t.push(P),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ef(n,t,e){let i=new Ke(n,t,e);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Tv(n,t,e){let i=new Float32Array(ms),s=new D(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function nf(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function sf(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function wv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Gc||c===Wc,h=c===ur||c===dr;if(l||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new _r(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new _r(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Av(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&aa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rv(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let x=u[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let _=0,v=y.length;_<v;_+=3){let P=y[_+0],E=y[_+1],T=y[_+2];d.push(P,E,E,T,T,P)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let P=_+0,E=_+1,T=_+2;d.push(P,E,E,T,T,P)}}else return;let g=new(sp(d)?Oo:Fo)(d,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Cv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function l(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*a,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function f(d,u,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Pv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Iv(n,t,e){let i=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let M=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*P*4*f),T=new No(E,v,P,f);T.type=ni,T.needsUpdate=!0;let A=_*4;for(let b=0;b<f;b++){let I=g[b],F=p[b],N=y[b],B=v*P*4*b;for(let q=0;q<I.count;q++){let X=q*A;u===!0&&(s.fromBufferAttribute(I,q),E[B+X+0]=s.x,E[B+X+1]=s.y,E[B+X+2]=s.z,E[B+X+3]=0),m===!0&&(s.fromBufferAttribute(F,q),E[B+X+4]=s.x,E[B+X+5]=s.y,E[B+X+6]=s.z,E[B+X+7]=0),x===!0&&(s.fromBufferAttribute(N,q),E[B+X+8]=s.x,E[B+X+9]=s.y,E[B+X+10]=s.z,E[B+X+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new rt(v,P)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Lv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ko=class extends gn{constructor(t,e,i,s,r,a,o,c,l,h=or){if(h!==or&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===or&&(i=vs),i===void 0&&h===pr&&(i=fr),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lp=new gn,rf=new ko(1,1),cp=new No,hp=new bh,up=new zo,af=[],of=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function Rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fl(n,t){let e=of[t];e===void 0&&(e=new Int32Array(t),of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function Ov(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;hf.set(i),n.uniformMatrix2fv(this.addr,!1,hf),ke(e,i)}}function Bv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;cf.set(i),n.uniformMatrix3fv(this.addr,!1,cf),ke(e,i)}}function zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;lf.set(i),n.uniformMatrix4fv(this.addr,!1,lf),ke(e,i)}}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function Wv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function Zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rf.compareFunction=np,r=rf):r=lp,e.setTexture2D(t||r,s)}function $v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hp,s)}function Jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||up,s)}function Kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cp,s)}function Qv(n){switch(n){case 5126:return Dv;case 35664:return Uv;case 35665:return Nv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Hv;case 35668:case 35672:return Vv;case 35669:case 35673:return Gv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}function jv(n,t){n.uniform1fv(this.addr,t)}function t_(n,t){let e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function e_(n,t){let e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function n_(n,t){let e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function i_(n,t){let e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s_(n,t){let e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r_(n,t){let e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a_(n,t){n.uniform1iv(this.addr,t)}function o_(n,t){n.uniform2iv(this.addr,t)}function l_(n,t){n.uniform3iv(this.addr,t)}function c_(n,t){n.uniform4iv(this.addr,t)}function h_(n,t){n.uniform1uiv(this.addr,t)}function u_(n,t){n.uniform2uiv(this.addr,t)}function d_(n,t){n.uniform3uiv(this.addr,t)}function f_(n,t){n.uniform4uiv(this.addr,t)}function p_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lp,r[a])}function m_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hp,r[a])}function g_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||up,r[a])}function x_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cp,r[a])}function v_(n){switch(n){case 5126:return jv;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qv(e.type)}},wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v_(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},wc=/(\w+)(\])?(\[|\.)?/g;function uf(n,t){n.seq.push(t),n.map[t.id]=t}function __(n,t,e){let i=n.name,s=i.length;for(wc.lastIndex=0;;){let r=wc.exec(i),a=wc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){uf(e,l===void 0?new Th(o,n,t):new wh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Ah(o),uf(e,f)),e=f}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);__(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function df(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var y_=37297,M_=0;function b_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ff=new Kt;function E_(n){se._getMatrix(ff,se.workingColorSpace,n);let t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case dl:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b_(n.getShaderSource(t),a)}else return s}function S_(n,t){let e=E_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T_(n,t){let e;switch(t){case du:e="Linear";break;case fu:e="Reinhard";break;case pu:e="Cineon";break;case wa:e="ACESFilmic";break;case mu:e="AgX";break;case gu:e="Neutral";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fo=new D;function w_(){se.getLuminanceCoefficients(fo);let n=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function R_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function C_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function oa(n){return n!==""}function mf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(P_,L_)}var I_=new Map;function L_(n,t){let e=Qt[t];if(e===void 0){let i=I_.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(n){return n.replace(D_,U_)}function U_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function F_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case dr:t="ENVMAP_TYPE_CUBE";break;case ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case dr:t="ENVMAP_MODE_REFRACTION";break}return t}function B_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wf:t="ENVMAP_BLENDING_MULTIPLY";break;case km:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function z_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function k_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=N_(e),l=F_(e),h=O_(e),f=B_(e),d=z_(e),u=A_(e),m=R_(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(oa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(g=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?T_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=Rh(a),a=mf(a,e),a=gf(a,e),o=Rh(o),o=mf(o,e),o=gf(o,e),a=xf(a),o=xf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+a,v=y+p+o,P=df(s,s.VERTEX_SHADER,_),E=df(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(E).trim(),q=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,E);else{let ut=pf(s,P,"vertex"),Z=pf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ut+`
`+Z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||B==="")&&(X=!1);X&&(I.diagnostics={runnable:q,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(P),s.deleteShader(E),A=new cr(s,x),M=C_(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,y_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var H_=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ph(t),e.set(t,i)),i}},Ph=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function V_(n,t,e,i,s,r,a){let o=new ga,c=new Ch,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,I,F,N){let B=F.fog,q=N.geometry,X=M.isMeshStandardMaterial?F.environment:null,ut=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),Z=ut&&ut.mapping===ul?ut.image.height:null,mt=m[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=bt!==void 0?bt.length:0,Gt=0;q.morphAttributes.position!==void 0&&(Gt=1),q.morphAttributes.normal!==void 0&&(Gt=2),q.morphAttributes.color!==void 0&&(Gt=3);let re,et,pt,At;if(mt){let $t=ti[mt];re=$t.vertexShader,et=$t.fragmentShader}else re=M.vertexShader,et=M.fragmentShader,c.update(M),pt=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);let xt=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,zt=N.isBatchedMesh===!0,ie=!!M.map,it=!!M.matcap,ft=!!ut,L=!!M.aoMap,Dt=!!M.lightMap,dt=!!M.bumpMap,Rt=!!M.normalMap,vt=!!M.displacementMap,Ht=!!M.emissiveMap,Pt=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,W=M.clearcoat>0,Q=M.dispersion>0,st=M.iridescence>0,tt=M.sheen>0,V=M.transmission>0,O=S&&!!M.anisotropyMap,G=W&&!!M.clearcoatMap,lt=W&&!!M.clearcoatNormalMap,K=W&&!!M.clearcoatRoughnessMap,j=st&&!!M.iridescenceMap,at=st&&!!M.iridescenceThicknessMap,ct=tt&&!!M.sheenColorMap,ot=tt&&!!M.sheenRoughnessMap,Tt=!!M.specularMap,It=!!M.specularColorMap,Yt=!!M.specularIntensityMap,U=V&&!!M.transmissionMap,ht=V&&!!M.thicknessMap,J=!!M.gradientMap,nt=!!M.alphaMap,wt=M.alphaTest>0,Et=!!M.alphaHash,Zt=!!M.extensions,ge=Wi;M.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Fe={shaderID:mt,shaderType:M.type,shaderName:M.name,vertexShader:re,fragmentShader:et,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:zt,batchingColor:zt&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:wr,alphaToCoverage:!!M.alphaToCoverage,map:ie,matcap:it,envMap:ft,envMapMode:ft&&ut.mapping,envMapCubeUVHeight:Z,aoMap:L,lightMap:Dt,bumpMap:dt,normalMap:Rt,displacementMap:d&&vt,emissiveMap:Ht,normalMapObjectSpace:Rt&&M.normalMapType===qm,normalMapTangentSpace:Rt&&M.normalMapType===ep,metalnessMap:Pt,roughnessMap:C,anisotropy:S,anisotropyMap:O,clearcoat:W,clearcoatMap:G,clearcoatNormalMap:lt,clearcoatRoughnessMap:K,dispersion:Q,iridescence:st,iridescenceMap:j,iridescenceThicknessMap:at,sheen:tt,sheenColorMap:ct,sheenRoughnessMap:ot,specularMap:Tt,specularColorMap:It,specularIntensityMap:Yt,transmission:V,transmissionMap:U,thicknessMap:ht,gradientMap:J,opaque:M.transparent===!1&&M.blending===Gi&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:wt,alphaHash:Et,combine:M.combine,mapUv:ie&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:Dt&&x(M.lightMap.channel),bumpMapUv:dt&&x(M.bumpMap.channel),normalMapUv:Rt&&x(M.normalMap.channel),displacementMapUv:vt&&x(M.displacementMap.channel),emissiveMapUv:Ht&&x(M.emissiveMap.channel),metalnessMapUv:Pt&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:O&&x(M.anisotropyMap.channel),clearcoatMapUv:G&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(M.sheenRoughnessMap.channel),specularMapUv:Tt&&x(M.specularMap.channel),specularColorMapUv:It&&x(M.specularColorMap.channel),specularIntensityMapUv:Yt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:nt&&x(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Rt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(ie||nt),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:kt,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:ie&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Zt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&M.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let b=m[M.type],I;if(b){let F=ti[b];I=$i.clone(F.uniforms)}else I=M.uniforms;return I}function P(M,b){let I;for(let F=0,N=h.length;F<N;F++){let B=h[F];if(B.cacheKey===b){I=B,++I.usedTimes;break}}return I===void 0&&(I=new k_(n,b,M,r),h.push(I)),I}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function G_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _f(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,u,m,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function o(f,d,u,m,x,g){let p=a(f,d,u,m,x,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(f,d,u,m,x,g){let p=a(f,d,u,m,x,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||W_),i.length>1&&i.sort(d||_f),s.length>1&&s.sort(d||_f)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function X_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yf,n.set(i,[a])):s>=r.length?(a=new yf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new _t};break;case"SpotLight":e={position:new D,direction:new D,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z_=0;function $_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function J_(n){let t=new q_,e=Y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new de,a=new de;function o(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,P=0,E=0,T=0;l.sort($_);for(let M=0,b=l.length;M<b;M++){let I=l[M],F=I.color,N=I.intensity,B=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*N,f+=F.g*N,d+=F.b*N;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],N);T++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ut=I.shadow,Z=e.get(I);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,i.directionalShadow[u]=Z,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=I.shadow.matrix,y++}i.directional[u]=X,u++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(F).multiplyScalar(N),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[x]=X;let ut=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,ut.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=ut.matrix,I.castShadow){let Z=e.get(I);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=q,v++}x++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(F).multiplyScalar(N),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=X,g++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ut=I.shadow,Z=e.get(I);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,Z.shadowCameraNear=ut.camera.near,Z.shadowCameraFar=ut.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=I.shadow.matrix,_++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(N),X.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==u||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==P||A.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,A.directionalLength=u,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=P,A.numLightProbes=T,i.version=Z_++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function Mf(n){let t=new J_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function K_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mf(n),t.set(s,[o])):r>=a.length?(o=new Mf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ih=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lh=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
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
}`;function ty(n,t,e){let i=new xa,s=new rt,r=new rt,a=new me,o=new Ih({depthPacking:Xm}),c=new Lh,l={},h=e.maxTextureSize,f={[Xi]:mn,[mn]:Xi,[pn]:pn},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Q_,fragmentShader:j_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gf;let p=this.type;this.render=function(E,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ii),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==xi&&this.type===xi,B=p===xi&&this.type!==xi;for(let q=0,X=E.length;q<X;q++){let ut=E[q],Z=ut.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let mt=Z.getFrameExtents();if(s.multiply(mt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,Z.mapSize.y=r.y)),Z.map===null||N===!0||B===!0){let St=this.type!==xi?{minFilter:Sn,magFilter:Sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ke(s.x,s.y,St),Z.map.texture.name=ut.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let bt=Z.getViewportCount();for(let St=0;St<bt;St++){let Gt=Z.getViewport(St);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),F.viewport(a),Z.updateMatrices(ut,St),i=Z.getFrustum(),v(T,A,Z.camera,ut,this.type)}Z.isPointLightShadow!==!0&&this.type===xi&&y(Z,A),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,I)};function y(E,T){let A=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ke(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,A,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,A,u,x,null)}function _(E,T,A,M){let b=null,I=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=A.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=b.uuid,N=T.uuid,B=l[F];B===void 0&&(B={},l[F]=B);let q=B[N];q===void 0&&(q=b.clone(),B[N]=q,T.addEventListener("dispose",P)),b=q}if(b.visible=T.visible,b.wireframe=T.wireframe,M===xi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=n.properties.get(b);F.light=A}return b}function v(E,T,A,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===xi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let N=t.update(E),B=E.material;if(Array.isArray(B)){let q=N.groups;for(let X=0,ut=q.length;X<ut;X++){let Z=q[X],mt=B[Z.materialIndex];if(mt&&mt.visible){let bt=_(E,mt,M,b);E.onBeforeShadow(n,E,T,A,N,bt,Z),n.renderBufferDirect(A,null,N,bt,E,Z),E.onAfterShadow(n,E,T,A,N,bt,Z)}}}else if(B.visible){let q=_(E,B,M,b);E.onBeforeShadow(n,E,T,A,N,q,null),n.renderBufferDirect(A,null,N,q,E,null),E.onAfterShadow(n,E,T,A,N,q,null)}}let F=E.children;for(let N=0,B=F.length;N<B;N++)v(F[N],T,A,M,b)}function P(E){E.target.removeEventListener("dispose",P);for(let A in l){let M=l[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var ey={[Fc]:Oc,[Bc]:Hc,[zc]:Vc,[hr]:kc,[Oc]:Fc,[Hc]:Bc,[Vc]:zc,[kc]:hr};function ny(n,t){function e(){let U=!1,ht=new me,J=null,nt=new me(0,0,0,0);return{setMask:function(wt){J!==wt&&!U&&(n.colorMask(wt,wt,wt,wt),J=wt)},setLocked:function(wt){U=wt},setClear:function(wt,Et,Zt,ge,Fe){Fe===!0&&(wt*=ge,Et*=ge,Zt*=ge),ht.set(wt,Et,Zt,ge),nt.equals(ht)===!1&&(n.clearColor(wt,Et,Zt,ge),nt.copy(ht))},reset:function(){U=!1,J=null,nt.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,J=null,nt=null,wt=null;return{setReversed:function(Et){if(ht!==Et){let Zt=t.get("EXT_clip_control");ht?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let ge=wt;wt=null,this.setClear(ge)}ht=Et},getReversed:function(){return ht},setTest:function(Et){Et?xt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Et){J!==Et&&!U&&(n.depthMask(Et),J=Et)},setFunc:function(Et){if(ht&&(Et=ey[Et]),nt!==Et){switch(Et){case Fc:n.depthFunc(n.NEVER);break;case Oc:n.depthFunc(n.ALWAYS);break;case Bc:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case zc:n.depthFunc(n.EQUAL);break;case kc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=Et}},setLocked:function(Et){U=Et},setClear:function(Et){wt!==Et&&(ht&&(Et=1-Et),n.clearDepth(Et),wt=Et)},reset:function(){U=!1,J=null,nt=null,wt=null,ht=!1}}}function s(){let U=!1,ht=null,J=null,nt=null,wt=null,Et=null,Zt=null,ge=null,Fe=null;return{setTest:function($t){U||($t?xt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function($t){ht!==$t&&!U&&(n.stencilMask($t),ht=$t)},setFunc:function($t,Ue,Ge){(J!==$t||nt!==Ue||wt!==Ge)&&(n.stencilFunc($t,Ue,Ge),J=$t,nt=Ue,wt=Ge)},setOp:function($t,Ue,Ge){(Et!==$t||Zt!==Ue||ge!==Ge)&&(n.stencilOp($t,Ue,Ge),Et=$t,Zt=Ue,ge=Ge)},setLocked:function($t){U=$t},setClear:function($t){Fe!==$t&&(n.clearStencil($t),Fe=$t)},reset:function(){U=!1,ht=null,J=null,nt=null,wt=null,Et=null,Zt=null,ge=null,Fe=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,P=null,E=null,T=new _t(0,0,0),A=0,M=!1,b=null,I=null,F=null,N=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ut=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=ut>=1):Z.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=ut>=2);let mt=null,bt={},St=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),re=new me().fromArray(St),et=new me().fromArray(Gt);function pt(U,ht,J,nt){let wt=new Uint8Array(4),Et=n.createTexture();n.bindTexture(U,Et),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<J;Zt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(ht+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Et}let At={};At[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(hr),dt(!1),Rt(Ed),xt(n.CULL_FACE),L(ii);function xt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Vt(U,ht){return f[U]!==ht?(n.bindFramebuffer(U,ht),f[U]=ht,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function zt(U,ht){let J=u,nt=!1;if(U){J=d.get(ht),J===void 0&&(J=[],d.set(ht,J));let wt=U.textures;if(J.length!==wt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Zt=wt.length;Et<Zt;Et++)J[Et]=n.COLOR_ATTACHMENT0+Et;J.length=wt.length,nt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,nt=!0);nt&&n.drawBuffers(J)}function ie(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let it={[ps]:n.FUNC_ADD,[Em]:n.FUNC_SUBTRACT,[Sm]:n.FUNC_REVERSE_SUBTRACT};it[Tm]=n.MIN,it[wm]=n.MAX;let ft={[Am]:n.ZERO,[Rm]:n.ONE,[Cm]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Nm]:n.SRC_ALPHA_SATURATE,[Dm]:n.DST_COLOR,[Im]:n.DST_ALPHA,[Pm]:n.ONE_MINUS_SRC_COLOR,[Nc]:n.ONE_MINUS_SRC_ALPHA,[Um]:n.ONE_MINUS_DST_COLOR,[Lm]:n.ONE_MINUS_DST_ALPHA,[Fm]:n.CONSTANT_COLOR,[Om]:n.ONE_MINUS_CONSTANT_COLOR,[Bm]:n.CONSTANT_ALPHA,[zm]:n.ONE_MINUS_CONSTANT_ALPHA};function L(U,ht,J,nt,wt,Et,Zt,ge,Fe,$t){if(U===ii){x===!0&&(kt(n.BLEND),x=!1);return}if(x===!1&&(xt(n.BLEND),x=!0),U!==bm){if(U!==g||$t!==M){if((p!==ps||v!==ps)&&(n.blendEquation(n.FUNC_ADD),p=ps,v=ps),$t)switch(U){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Je:n.blendFunc(n.ONE,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Je:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,P=null,E=null,T.set(0,0,0),A=0,g=U,M=$t}return}wt=wt||ht,Et=Et||J,Zt=Zt||nt,(ht!==p||wt!==v)&&(n.blendEquationSeparate(it[ht],it[wt]),p=ht,v=wt),(J!==y||nt!==_||Et!==P||Zt!==E)&&(n.blendFuncSeparate(ft[J],ft[nt],ft[Et],ft[Zt]),y=J,_=nt,P=Et,E=Zt),(ge.equals(T)===!1||Fe!==A)&&(n.blendColor(ge.r,ge.g,ge.b,Fe),T.copy(ge),A=Fe),g=U,M=!1}function Dt(U,ht){U.side===pn?kt(n.CULL_FACE):xt(n.CULL_FACE);let J=U.side===mn;ht&&(J=!J),dt(J),U.blending===Gi&&U.transparent===!1?L(ii):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;o.setTest(nt),nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Rt(U){U!==ym?(xt(n.CULL_FACE),U!==I&&(U===Ed?n.cullFace(n.BACK):U===Mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),I=U}function vt(U){U!==F&&(X&&n.lineWidth(U),F=U)}function Ht(U,ht,J){U?(xt(n.POLYGON_OFFSET_FILL),(N!==ht||B!==J)&&(n.polygonOffset(ht,J),N=ht,B=J)):kt(n.POLYGON_OFFSET_FILL)}function Pt(U){U?xt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+q-1),mt!==U&&(n.activeTexture(U),mt=U)}function S(U,ht,J){J===void 0&&(mt===null?J=n.TEXTURE0+q-1:J=mt);let nt=bt[J];nt===void 0&&(nt={type:void 0,texture:void 0},bt[J]=nt),(nt.type!==U||nt.texture!==ht)&&(mt!==J&&(n.activeTexture(J),mt=J),n.bindTexture(U,ht||At[U]),nt.type=U,nt.texture=ht)}function W(){let U=bt[mt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(U){re.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function ot(U){et.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),et.copy(U))}function Tt(U,ht){let J=l.get(ht);J===void 0&&(J=new WeakMap,l.set(ht,J));let nt=J.get(U);nt===void 0&&(nt=n.getUniformBlockIndex(ht,U.name),J.set(U,nt))}function It(U,ht){let nt=l.get(ht).get(U);c.get(ht)!==nt&&(n.uniformBlockBinding(ht,nt,U.__bindingPointIndex),c.set(ht,nt))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},mt=null,bt={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,P=null,E=null,T=new _t(0,0,0),A=0,M=!1,b=null,I=null,F=null,N=null,B=null,re.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:kt,bindFramebuffer:Vt,drawBuffers:zt,useProgram:ie,setBlending:L,setMaterial:Dt,setFlipSided:dt,setCullFace:Rt,setLineWidth:vt,setPolygonOffset:Ht,setScissorTest:Pt,activeTexture:C,bindTexture:S,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:st,texImage2D:j,texImage3D:at,updateUBOMapping:Tt,uniformBlockBinding:It,texStorage2D:lt,texStorage3D:K,texSubImage2D:tt,texSubImage3D:V,compressedTexSubImage2D:O,compressedTexSubImage3D:G,scissor:ct,viewport:ot,reset:Yt}}function bf(n,t,e,i){let s=iy(i);switch(e){case $f:return n*t;case Kf:return n*t;case Qf:return n*t*2;case yu:return n*t/s.components*s.byteLength;case Mu:return n*t/s.components*s.byteLength;case jf:return n*t*2/s.components*s.byteLength;case bu:return n*t*2/s.components*s.byteLength;case Jf:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Eu:return n*t*4/s.components*s.byteLength;case wo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:case $c:return Math.max(n,16)*Math.max(t,8)/4;case qc:case Zc:return Math.max(n,8)*Math.max(t,8)/2;case Jc:case Kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Po:case fh:case ph:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tp:case mh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gh:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iy(n){switch(n){case yi:case qf:return{byteLength:1,components:1};case ma:case Yf:case Tn:return{byteLength:2,components:1};case vu:case _u:return{byteLength:2,components:4};case vs:case xu:case ni:return{byteLength:4,components:1};case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return u?new OffscreenCanvas(C,S):Do("canvas")}function x(C,S,W){let Q=1,st=Pt(C);if((st.width>W||st.height>W)&&(Q=W/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let tt=Math.floor(Q*st.width),V=Math.floor(Q*st.height);f===void 0&&(f=m(tt,V));let O=S?m(tt,V):f;return O.width=tt,O.height=V,O.getContext("2d").drawImage(C,0,0,tt,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+V+")."),O}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,S,W,Q,st=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=S;if(S===n.RED&&(W===n.FLOAT&&(tt=n.R32F),W===n.HALF_FLOAT&&(tt=n.R16F),W===n.UNSIGNED_BYTE&&(tt=n.R8)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.R8UI),W===n.UNSIGNED_SHORT&&(tt=n.R16UI),W===n.UNSIGNED_INT&&(tt=n.R32UI),W===n.BYTE&&(tt=n.R8I),W===n.SHORT&&(tt=n.R16I),W===n.INT&&(tt=n.R32I)),S===n.RG&&(W===n.FLOAT&&(tt=n.RG32F),W===n.HALF_FLOAT&&(tt=n.RG16F),W===n.UNSIGNED_BYTE&&(tt=n.RG8)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RG8UI),W===n.UNSIGNED_SHORT&&(tt=n.RG16UI),W===n.UNSIGNED_INT&&(tt=n.RG32UI),W===n.BYTE&&(tt=n.RG8I),W===n.SHORT&&(tt=n.RG16I),W===n.INT&&(tt=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),W===n.UNSIGNED_INT&&(tt=n.RGB32UI),W===n.BYTE&&(tt=n.RGB8I),W===n.SHORT&&(tt=n.RGB16I),W===n.INT&&(tt=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),W===n.UNSIGNED_INT&&(tt=n.RGBA32UI),W===n.BYTE&&(tt=n.RGBA8I),W===n.SHORT&&(tt=n.RGBA16I),W===n.INT&&(tt=n.RGBA32I)),S===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),S===n.RGBA){let V=st?dl:se.getTransfer(Q);W===n.FLOAT&&(tt=n.RGBA32F),W===n.HALF_FLOAT&&(tt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(tt=V===ue?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(C,S){let W;return C?S===null||S===vs||S===fr?W=n.DEPTH24_STENCIL8:S===ni?W=n.DEPTH32F_STENCIL8:S===ma&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vs||S===fr?W=n.DEPTH_COMPONENT24:S===ni?W=n.DEPTH_COMPONENT32F:S===ma&&(W=n.DEPTH_COMPONENT16),W}function P(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==ei?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),b(S)}function A(C){let S=i.get(C);if(S.__webglInit===void 0)return;let W=C.source,Q=d.get(W);if(Q){let st=Q[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(C),Object.keys(Q).length===0&&d.delete(W)}i.remove(C)}function M(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let W=C.source,Q=d.get(W);delete Q[S.__cacheKey],a.memory.textures--}function b(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let st=0;st<S.__webglFramebuffer[Q].length;st++)n.deleteFramebuffer(S.__webglFramebuffer[Q][st]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=C.textures;for(let Q=0,st=W.length;Q<st;Q++){let tt=i.get(W[Q]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(W[Q])}i.remove(C)}let I=0;function F(){I=0}function N(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function B(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function q(C,S){let W=i.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(W,C,S);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function X(C,S){let W=i.get(C);if(C.version>0&&W.__version!==C.version){et(W,C,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function ut(C,S){let W=i.get(C);if(C.version>0&&W.__version!==C.version){et(W,C,S);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function Z(C,S){let W=i.get(C);if(C.version>0&&W.__version!==C.version){pt(W,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let mt={[pa]:n.REPEAT,[gs]:n.CLAMP_TO_EDGE,[Xc]:n.MIRRORED_REPEAT},bt={[Sn]:n.NEAREST,[Gm]:n.NEAREST_MIPMAP_NEAREST,[qa]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},St={[Ym]:n.NEVER,[jm]:n.ALWAYS,[Zm]:n.LESS,[np]:n.LEQUAL,[$m]:n.EQUAL,[Qm]:n.GEQUAL,[Jm]:n.GREATER,[Km]:n.NOTEQUAL};function Gt(C,S){if(S.type===ni&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ei||S.magFilter===jl||S.magFilter===qa||S.magFilter===xs||S.minFilter===ei||S.minFilter===jl||S.minFilter===qa||S.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,mt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,mt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,mt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,bt[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,bt[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==qa&&S.minFilter!==xs||S.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let Q=S.source,st=d.get(Q);st===void 0&&(st={},d.set(Q,st));let tt=B(S);if(tt!==C.__cacheKey){st[tt]===void 0&&(st[tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[tt].usedTimes++;let V=st[C.__cacheKey];V!==void 0&&(st[C.__cacheKey].usedTimes--,V.usedTimes===0&&M(S)),C.__cacheKey=tt,C.__webglTexture=st[tt].texture}return W}function et(C,S,W){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let st=re(C,S),tt=S.source;e.bindTexture(Q,C.__webglTexture,n.TEXTURE0+W);let V=i.get(tt);if(tt.version!==V.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let O=se.getPrimaries(se.workingColorSpace),G=S.colorSpace===Hi?null:se.getPrimaries(S.colorSpace),lt=S.colorSpace===Hi||O===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let K=x(S.image,!1,s.maxTextureSize);K=Ht(S,K);let j=r.convert(S.format,S.colorSpace),at=r.convert(S.type),ct=_(S.internalFormat,j,at,S.colorSpace,S.isVideoTexture);Gt(Q,S);let ot,Tt=S.mipmaps,It=S.isVideoTexture!==!0,Yt=V.__version===void 0||st===!0,U=tt.dataReady,ht=P(S,K);if(S.isDepthTexture)ct=v(S.format===pr,S.type),Yt&&(It?e.texStorage2D(n.TEXTURE_2D,1,ct,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,ct,K.width,K.height,0,j,at,null));else if(S.isDataTexture)if(Tt.length>0){It&&Yt&&e.texStorage2D(n.TEXTURE_2D,ht,ct,Tt[0].width,Tt[0].height);for(let J=0,nt=Tt.length;J<nt;J++)ot=Tt[J],It?U&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,j,at,ot.data):e.texImage2D(n.TEXTURE_2D,J,ct,ot.width,ot.height,0,j,at,ot.data);S.generateMipmaps=!1}else It?(Yt&&e.texStorage2D(n.TEXTURE_2D,ht,ct,K.width,K.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K.width,K.height,j,at,K.data)):e.texImage2D(n.TEXTURE_2D,0,ct,K.width,K.height,0,j,at,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){It&&Yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,ct,Tt[0].width,Tt[0].height,K.depth);for(let J=0,nt=Tt.length;J<nt;J++)if(ot=Tt[J],S.format!==Wn)if(j!==null)if(It){if(U)if(S.layerUpdates.size>0){let wt=bf(ot.width,ot.height,S.format,S.type);for(let Et of S.layerUpdates){let Zt=ot.data.subarray(Et*wt/ot.data.BYTES_PER_ELEMENT,(Et+1)*wt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Et,ot.width,ot.height,1,j,Zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,K.depth,j,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ct,ot.width,ot.height,K.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,K.depth,j,at,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,ct,ot.width,ot.height,K.depth,0,j,at,ot.data)}else{It&&Yt&&e.texStorage2D(n.TEXTURE_2D,ht,ct,Tt[0].width,Tt[0].height);for(let J=0,nt=Tt.length;J<nt;J++)ot=Tt[J],S.format!==Wn?j!==null?It?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,j,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,J,ct,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?U&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,j,at,ot.data):e.texImage2D(n.TEXTURE_2D,J,ct,ot.width,ot.height,0,j,at,ot.data)}else if(S.isDataArrayTexture)if(It){if(Yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,ct,K.width,K.height,K.depth),U)if(S.layerUpdates.size>0){let J=bf(K.width,K.height,S.format,S.type);for(let nt of S.layerUpdates){let wt=K.data.subarray(nt*J/K.data.BYTES_PER_ELEMENT,(nt+1)*J/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,K.width,K.height,1,j,at,wt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,j,at,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ct,K.width,K.height,K.depth,0,j,at,K.data);else if(S.isData3DTexture)It?(Yt&&e.texStorage3D(n.TEXTURE_3D,ht,ct,K.width,K.height,K.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,j,at,K.data)):e.texImage3D(n.TEXTURE_3D,0,ct,K.width,K.height,K.depth,0,j,at,K.data);else if(S.isFramebufferTexture){if(Yt)if(It)e.texStorage2D(n.TEXTURE_2D,ht,ct,K.width,K.height);else{let J=K.width,nt=K.height;for(let wt=0;wt<ht;wt++)e.texImage2D(n.TEXTURE_2D,wt,ct,J,nt,0,j,at,null),J>>=1,nt>>=1}}else if(Tt.length>0){if(It&&Yt){let J=Pt(Tt[0]);e.texStorage2D(n.TEXTURE_2D,ht,ct,J.width,J.height)}for(let J=0,nt=Tt.length;J<nt;J++)ot=Tt[J],It?U&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,j,at,ot):e.texImage2D(n.TEXTURE_2D,J,ct,j,at,ot);S.generateMipmaps=!1}else if(It){if(Yt){let J=Pt(K);e.texStorage2D(n.TEXTURE_2D,ht,ct,J.width,J.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,j,at,K)}else e.texImage2D(n.TEXTURE_2D,0,ct,j,at,K);g(S)&&p(Q),V.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pt(C,S,W){if(S.image.length!==6)return;let Q=re(C,S),st=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let tt=i.get(st);if(st.version!==tt.__version||Q===!0){e.activeTexture(n.TEXTURE0+W);let V=se.getPrimaries(se.workingColorSpace),O=S.colorSpace===Hi?null:se.getPrimaries(S.colorSpace),G=S.colorSpace===Hi||V===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,K=S.image[0]&&S.image[0].isDataTexture,j=[];for(let nt=0;nt<6;nt++)!lt&&!K?j[nt]=x(S.image[nt],!0,s.maxCubemapSize):j[nt]=K?S.image[nt].image:S.image[nt],j[nt]=Ht(S,j[nt]);let at=j[0],ct=r.convert(S.format,S.colorSpace),ot=r.convert(S.type),Tt=_(S.internalFormat,ct,ot,S.colorSpace),It=S.isVideoTexture!==!0,Yt=tt.__version===void 0||Q===!0,U=st.dataReady,ht=P(S,at);Gt(n.TEXTURE_CUBE_MAP,S);let J;if(lt){It&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Tt,at.width,at.height);for(let nt=0;nt<6;nt++){J=j[nt].mipmaps;for(let wt=0;wt<J.length;wt++){let Et=J[wt];S.format!==Wn?ct!==null?It?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Et.width,Et.height,ct,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Tt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Et.width,Et.height,ct,ot,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Tt,Et.width,Et.height,0,ct,ot,Et.data)}}}else{if(J=S.mipmaps,It&&Yt){J.length>0&&ht++;let nt=Pt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Tt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(K){It?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,j[nt].width,j[nt].height,ct,ot,j[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Tt,j[nt].width,j[nt].height,0,ct,ot,j[nt].data);for(let wt=0;wt<J.length;wt++){let Zt=J[wt].image[nt].image;It?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Zt.width,Zt.height,ct,ot,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Tt,Zt.width,Zt.height,0,ct,ot,Zt.data)}}else{It?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ct,ot,j[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Tt,ct,ot,j[nt]);for(let wt=0;wt<J.length;wt++){let Et=J[wt];It?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,ct,ot,Et.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Tt,ct,ot,Et.image[nt])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),tt.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function At(C,S,W,Q,st,tt){let V=r.convert(W.format,W.colorSpace),O=r.convert(W.type),G=_(W.internalFormat,V,O,W.colorSpace),lt=i.get(S),K=i.get(W);if(K.__renderTarget=S,!lt.__hasExternalTextures){let j=Math.max(1,S.width>>tt),at=Math.max(1,S.height>>tt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,G,j,at,S.depth,0,V,O,null):e.texImage2D(st,tt,G,j,at,0,V,O,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Rt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,st,K.__webglTexture,0,dt(S)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,st,K.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(C,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let Q=S.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,tt=v(S.stencilBuffer,st),V=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=dt(S);Rt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,tt,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,C)}else{let Q=S.textures;for(let st=0;st<Q.length;st++){let tt=Q[st],V=r.convert(tt.format,tt.colorSpace),O=r.convert(tt.type),G=_(tt.internalFormat,V,O,tt.colorSpace),lt=dt(S);W&&Rt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,G,S.width,S.height):Rt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,G,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,G,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let st=Q.__webglTexture,tt=dt(S);if(S.depthTexture.format===or)Rt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(S.depthTexture.format===pr)Rt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Vt(C){let S=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=Q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");kt(S.__webglFramebuffer,C)}else if(W){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),xt(S.__webglDepthbuffer[Q],C,!1);else{let st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),xt(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(C,S,W){let Q=i.get(C);S!==void 0&&At(Q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Vt(C)}function ie(C){let S=C.texture,W=i.get(C),Q=i.get(S);C.addEventListener("dispose",T);let st=C.textures,tt=C.isWebGLCubeRenderTarget===!0,V=st.length>1;if(V||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,a.memory.textures++),tt){W.__webglFramebuffer=[];for(let O=0;O<6;O++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[O]=[];for(let G=0;G<S.mipmaps.length;G++)W.__webglFramebuffer[O][G]=n.createFramebuffer()}else W.__webglFramebuffer[O]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let O=0;O<S.mipmaps.length;O++)W.__webglFramebuffer[O]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(V)for(let O=0,G=st.length;O<G;O++){let lt=i.get(st[O]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Rt(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let O=0;O<st.length;O++){let G=st[O];W.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[O]);let lt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=_(G.internalFormat,lt,K,G.colorSpace,C.isXRRenderTarget===!0),at=dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,W.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,S);for(let O=0;O<6;O++)if(S.mipmaps&&S.mipmaps.length>0)for(let G=0;G<S.mipmaps.length;G++)At(W.__webglFramebuffer[O][G],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,G);else At(W.__webglFramebuffer[O],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);g(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let O=0,G=st.length;O<G;O++){let lt=st[O],K=i.get(lt);e.bindTexture(n.TEXTURE_2D,K.__webglTexture),Gt(n.TEXTURE_2D,lt),At(W.__webglFramebuffer,C,lt,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,0),g(lt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let O=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Q.__webglTexture),Gt(O,S),S.mipmaps&&S.mipmaps.length>0)for(let G=0;G<S.mipmaps.length;G++)At(W.__webglFramebuffer[G],C,S,n.COLOR_ATTACHMENT0,O,G);else At(W.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,O,0);g(S)&&p(O),e.unbindTexture()}C.depthBuffer&&Vt(C)}function it(C){let S=C.textures;for(let W=0,Q=S.length;W<Q;W++){let st=S[W];if(g(st)){let tt=y(C),V=i.get(st).__webglTexture;e.bindTexture(tt,V),p(tt),e.unbindTexture()}}}let ft=[],L=[];function Dt(C){if(C.samples>0){if(Rt(C)===!1){let S=C.textures,W=C.width,Q=C.height,st=n.COLOR_BUFFER_BIT,tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(C),O=S.length>1;if(O)for(let G=0;G<S.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let G=0;G<S.length;G++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[G]);let lt=i.get(S[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,st,n.NEAREST),c===!0&&(ft.length=0,L.length=0,ft.push(n.COLOR_ATTACHMENT0+G),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ft.push(tt),L.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let G=0;G<S.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,V.__webglColorRenderbuffer[G]);let lt=i.get(S[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function Rt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ht(C,S){let W=C.colorSpace,Q=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==wr&&W!==Hi&&(se.getTransfer(W)===ue?(Q!==Wn||st!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=ut,this.setTextureCube=Z,this.rebindTextures=zt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Rt}function ry(n,t){function e(i,s=Hi){let r,a=se.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qf)return n.BYTE;if(i===Yf)return n.SHORT;if(i===ma)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Tn)return n.HALF_FLOAT;if(i===$f)return n.ALPHA;if(i===Jf)return n.RGB;if(i===Wn)return n.RGBA;if(i===Kf)return n.LUMINANCE;if(i===Qf)return n.LUMINANCE_ALPHA;if(i===or)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===yu)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===jf)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Eu)return n.RGBA_INTEGER;if(i===wo||i===Ao||i===Ro||i===Co)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===Yc||i===Zc||i===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Kc||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===Kc)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ih)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ch)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===fh||i===ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Po)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tp||i===mh||i===gh||i===xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Dh=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qe=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yt(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,x=new Uh,g=e.getContextAttributes(),p=null,y=null,_=[],v=[],P=new rt,E=null,T=new $e;T.viewport=new me;let A=new $e;A.viewport=new me;let M=[T,A],b=new Dh,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=_[et];return pt===void 0&&(pt=new ha,_[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=_[et];return pt===void 0&&(pt=new ha,_[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=_[et];return pt===void 0&&(pt=new ha,_[et]=pt),pt.getHandSpace()};function N(et){let pt=v.indexOf(et.inputSource);if(pt===-1)return;let At=_[pt];At!==void 0&&(At.update(et.inputSource,et.frame,l||a),At.dispatchEvent({type:et.type,data:et.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let et=0;et<_.length;et++){let pt=v[et];pt!==null&&(v[et]=null,_[et].disconnect(pt))}I=null,F=null,x.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,y=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let pt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ke(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let pt=null,At=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=g.stencil?pr:or,At=g.stencil?fr:vs);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ke(d.textureWidth,d.textureHeight,{format:Wn,type:yi,depthTexture:new ko(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(et){for(let pt=0;pt<et.removed.length;pt++){let At=et.removed[pt],xt=v.indexOf(At);xt>=0&&(v[xt]=null,_[xt].disconnect(At))}for(let pt=0;pt<et.added.length;pt++){let At=et.added[pt],xt=v.indexOf(At);if(xt===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=v.length){v.push(At),xt=Vt;break}else if(v[Vt]===null){v[Vt]=At,xt=Vt;break}if(xt===-1)break}let kt=_[xt];kt&&kt.connect(At)}}let X=new D,ut=new D;function Z(et,pt,At){X.setFromMatrixPosition(pt.matrixWorld),ut.setFromMatrixPosition(At.matrixWorld);let xt=X.distanceTo(ut),kt=pt.projectionMatrix.elements,Vt=At.projectionMatrix.elements,zt=kt[14]/(kt[10]-1),ie=kt[14]/(kt[10]+1),it=(kt[9]+1)/kt[5],ft=(kt[9]-1)/kt[5],L=(kt[8]-1)/kt[0],Dt=(Vt[8]+1)/Vt[0],dt=zt*L,Rt=zt*Dt,vt=xt/(-L+Dt),Ht=vt*-L;if(pt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ht),et.translateZ(vt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),kt[10]===-1)et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Pt=zt+vt,C=ie+vt,S=dt-Ht,W=Rt+(xt-Ht),Q=it*ie/C*Pt,st=ft*ie/C*Pt;et.projectionMatrix.makePerspective(S,W,Q,st,Pt,C),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function mt(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,At=et.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),b.near=A.near=T.near=pt,b.far=A.far=T.far=At,(I!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,F=b.far),T.layers.mask=et.layers.mask|2,A.layers.mask=et.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let xt=et.parent,kt=b.cameras;mt(b,xt);for(let Vt=0;Vt<kt.length;Vt++)mt(kt[Vt],xt);kt.length===2?Z(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),bt(et,b,xt)};function bt(et,pt,At){At===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(At.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=mr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(et){c=et,d!==null&&(d.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let St=null;function Gt(et,pt){if(h=pt.getViewerPose(l||a),m=pt,h!==null){let At=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let xt=!1;At.length!==b.cameras.length&&(b.cameras.length=0,xt=!0);for(let Vt=0;Vt<At.length;Vt++){let zt=At[Vt],ie=null;if(u!==null)ie=u.getViewport(zt);else{let ft=f.getViewSubImage(d,zt);ie=ft.viewport,Vt===0&&(t.setRenderTargetTextures(y,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(y))}let it=M[Vt];it===void 0&&(it=new $e,it.layers.enable(Vt),it.viewport=new me,M[Vt]=it),it.matrix.fromArray(zt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(zt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ie.x,ie.y,ie.width,ie.height),Vt===0&&(b.matrix.copy(it.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xt===!0&&b.cameras.push(it)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Vt=f.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let At=0;At<_.length;At++){let xt=v[At],kt=_[At];xt!==null&&kt!==void 0&&kt.update(xt,pt,l||a)}St&&St(et,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),m=null}let re=new op;re.setAnimationLoop(Gt),this.setAnimationLoop=function(et){St=et},this.dispose=function(){}}},ds=new ri,cy=new de;function hy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ap(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,ds.copy(v),ds.x*=-1,ds.y*=-1,ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(ds)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let P=_.program;i.updateUBOMapping(y,P);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let _=f();y.__bindingPointIndex=_;let v=n.createBuffer(),P=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=A.length;M<b;M++){let I=A[M];if(u(I,E,M,P)===!0){let F=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],B=0;for(let q=0;q<N.length;q++){let X=N[q],ut=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,F+B,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,B),B+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,_,v,P){let E=y.value,T=_+"_"+v;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{let A=P[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return P[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(y){let _=y.uniforms,v=0,P=16;for(let T=0,A=_.length;T<A;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,I=M.length;b<I;b++){let F=M[b],N=Array.isArray(F.value)?F.value:[F.value];for(let B=0,q=N.length;B<q;B++){let X=N[B],ut=x(X),Z=v%P,mt=Z%ut.boundary,bt=Z+mt;v+=mt,bt!==0&&P-bt<ut.storage&&(v+=P-bt),F.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ut.storage}}}let E=v%P;return E>0&&(v+=P-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ho=class{constructor(t={}){let{canvas:e=gg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Wi,this.toneMappingExposure=1;let v=this,P=!1,E=0,T=0,A=null,M=-1,b=null,I=new me,F=new me,N=null,B=new _t(0),q=0,X=e.width,ut=e.height,Z=1,mt=null,bt=null,St=new me(0,0,X,ut),Gt=new me(0,0,X,ut),re=!1,et=new xa,pt=!1,At=!1,xt=new de,kt=new de,Vt=new D,zt=new me,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ft(){return A===null?Z:1}let L=i;function Dt(w,z){return e.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hu}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),L===null){let z="webgl2";if(L=Dt(z,w),L===null)throw Dt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let dt,Rt,vt,Ht,Pt,C,S,W,Q,st,tt,V,O,G,lt,K,j,at,ct,ot,Tt,It,Yt,U;function ht(){dt=new Av(L),dt.init(),It=new ry(L,dt),Rt=new Mv(L,dt,t,It),vt=new ny(L,dt),Rt.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Ht=new Pv(L),Pt=new G_,C=new sy(L,dt,vt,Pt,Rt,It,Ht),S=new Ev(v),W=new wv(v),Q=new Og(L),Yt=new _v(L,Q),st=new Rv(L,Q,Ht,Yt),tt=new Lv(L,st,Q,Ht),ct=new Iv(L,Rt,C),K=new bv(Pt),V=new V_(v,S,W,dt,Rt,Yt,K),O=new hy(v,Pt),G=new X_,lt=new K_(dt),at=new vv(v,S,W,vt,tt,u,c),j=new ty(v,tt,Rt),U=new uy(L,Ht,Rt,vt),ot=new yv(L,dt,Ht),Tt=new Cv(L,dt,Ht),Ht.programs=V.programs,v.capabilities=Rt,v.extensions=dt,v.properties=Pt,v.renderLists=G,v.shadowMap=j,v.state=vt,v.info=Ht}ht();let J=new Nh(v,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(X,ut,!1))},this.getSize=function(w){return w.set(X,ut)},this.setSize=function(w,z,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,ut=z,e.width=Math.floor(w*Z),e.height=Math.floor(z*Z),Y===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(X*Z,ut*Z).floor()},this.setDrawingBufferSize=function(w,z,Y){X=w,ut=z,Z=Y,e.width=Math.floor(w*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,z,Y,$){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,z,Y,$),vt.viewport(I.copy(St).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,z,Y,$){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,z,Y,$),vt.scissor(F.copy(Gt).multiplyScalar(Z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){vt.setScissorTest(re=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){bt=w},this.getClearColor=function(w){return w.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(w=!0,z=!0,Y=!0){let $=0;if(w){let H=!1;if(A!==null){let gt=A.texture.format;H=gt===Eu||gt===bu||gt===Mu}if(H){let gt=A.texture.type,Ct=gt===yi||gt===vs||gt===ma||gt===fr||gt===vu||gt===_u,Nt=at.getClearColor(),Ft=at.getClearAlpha(),Xt=Nt.r,Jt=Nt.g,Ot=Nt.b;Ct?(m[0]=Xt,m[1]=Jt,m[2]=Ot,m[3]=Ft,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Xt,x[1]=Jt,x[2]=Ot,x[3]=Ft,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}z&&($|=L.DEPTH_BUFFER_BIT),Y&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),G.dispose(),lt.dispose(),Pt.dispose(),S.dispose(),W.dispose(),tt.dispose(),Yt.dispose(),U.dispose(),V.dispose(),J.dispose(),J.removeEventListener("sessionstart",Bs),J.removeEventListener("sessionend",gd),as.stop()};function nt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Ht.autoReset,z=j.enabled,Y=j.autoUpdate,$=j.needsUpdate,H=j.type;ht(),Ht.autoReset=w,j.enabled=z,j.autoUpdate=Y,j.needsUpdate=$,j.type=H}function Et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Zt(w){let z=w.target;z.removeEventListener("dispose",Zt),ge(z)}function ge(w){Fe(w),Pt.remove(w)}function Fe(w){let z=Pt.get(w).programs;z!==void 0&&(z.forEach(function(Y){V.releaseProgram(Y)}),w.isShaderMaterial&&V.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,Y,$,H,gt){z===null&&(z=ie);let Ct=H.isMesh&&H.matrixWorld.determinant()<0,Nt=xm(w,z,Y,$,H);vt.setMaterial($,Ct);let Ft=Y.index,Xt=1;if($.wireframe===!0){if(Ft=st.getWireframeAttribute(Y),Ft===void 0)return;Xt=2}let Jt=Y.drawRange,Ot=Y.attributes.position,le=Jt.start*Xt,xe=(Jt.start+Jt.count)*Xt;gt!==null&&(le=Math.max(le,gt.start*Xt),xe=Math.min(xe,(gt.start+gt.count)*Xt)),Ft!==null?(le=Math.max(le,0),xe=Math.min(xe,Ft.count)):Ot!=null&&(le=Math.max(le,0),xe=Math.min(xe,Ot.count));let Me=xe-le;if(Me<0||Me===1/0)return;Yt.setup(H,$,Nt,Y,Ft);let fn,ce=ot;if(Ft!==null&&(fn=Q.get(Ft),ce=Tt,ce.setIndex(fn)),H.isMesh)$.wireframe===!0?(vt.setLineWidth($.wireframeLinewidth*ft()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(H.isLine){let Bt=$.linewidth;Bt===void 0&&(Bt=1),vt.setLineWidth(Bt*ft()),H.isLineSegments?ce.setMode(L.LINES):H.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else H.isPoints?ce.setMode(L.POINTS):H.isSprite&&ce.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Bt=H._multiDrawStarts,ui=H._multiDrawCounts,he=H._multiDrawCount,Bn=Ft?Q.get(Ft).bytesPerElement:1,zs=Pt.get($).currentProgram.getUniforms();for(let Mn=0;Mn<he;Mn++)zs.setValue(L,"_gl_DrawID",Mn),ce.render(Bt[Mn]/Bn,ui[Mn])}else if(H.isInstancedMesh)ce.renderInstances(le,Me,H.count);else if(Y.isInstancedBufferGeometry){let Bt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ui=Math.min(Y.instanceCount,Bt);ce.renderInstances(le,Me,ui)}else ce.render(le,Me)};function $t(w,z,Y){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,Xa(w,z,Y),w.side=Xi,w.needsUpdate=!0,Xa(w,z,Y),w.side=pn):Xa(w,z,Y)}this.compile=function(w,z,Y=null){Y===null&&(Y=w),p=lt.get(Y),p.init(z),_.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Y&&w.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let $=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let gt=H.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){let Nt=gt[Ct];$t(Nt,Y,H),$.add(Nt)}else $t(gt,Y,H),$.add(gt)}),_.pop(),p=null,$},this.compileAsync=function(w,z,Y=null){let $=this.compile(w,z,Y);return new Promise(H=>{function gt(){if($.forEach(function(Ct){Pt.get(Ct).currentProgram.isReady()&&$.delete(Ct)}),$.size===0){H(w);return}setTimeout(gt,10)}dt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ue=null;function Ge(w){Ue&&Ue(w)}function Bs(){as.stop()}function gd(){as.start()}let as=new op;as.setAnimationLoop(Ge),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(w){Ue=w,J.setAnimationLoop(w),w===null?as.stop():as.start()},J.addEventListener("sessionstart",Bs),J.addEventListener("sessionend",gd),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,z,A),p=lt.get(w,_.length),p.init(z),_.push(p),kt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),et.setFromProjectionMatrix(kt),At=this.localClippingEnabled,pt=K.init(this.clippingPlanes,At),g=G.get(w,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){let gt=v.xr.getDepthSensingMesh();gt!==null&&Ql(gt,z,-1/0,v.sortObjects)}Ql(w,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(mt,bt),it=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,it&&at.addToRenderList(g,w),this.info.render.frame++,pt===!0&&K.beginShadows();let Y=p.state.shadowsArray;j.render(Y,w,z),pt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,H=g.transmissive;if(p.setupLights(),z.isArrayCamera){let gt=z.cameras;if(H.length>0)for(let Ct=0,Nt=gt.length;Ct<Nt;Ct++){let Ft=gt[Ct];vd($,H,w,Ft)}it&&at.render(w);for(let Ct=0,Nt=gt.length;Ct<Nt;Ct++){let Ft=gt[Ct];xd(g,w,Ft,Ft.viewport)}}else H.length>0&&vd($,H,w,z),it&&at.render(w),xd(g,w,z);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,z),Yt.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],pt===!0&&K.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ql(w,z,Y,$){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){$&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(kt);let Ct=tt.update(w),Nt=w.material;Nt.visible&&g.push(w,Ct,Nt,Y,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){let Ct=tt.update(w),Nt=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),zt.copy(Ct.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(kt)),Array.isArray(Nt)){let Ft=Ct.groups;for(let Xt=0,Jt=Ft.length;Xt<Jt;Xt++){let Ot=Ft[Xt],le=Nt[Ot.materialIndex];le&&le.visible&&g.push(w,Ct,le,Y,zt.z,Ot)}}else Nt.visible&&g.push(w,Ct,Nt,Y,zt.z,null)}}let gt=w.children;for(let Ct=0,Nt=gt.length;Ct<Nt;Ct++)Ql(gt[Ct],z,Y,$)}function xd(w,z,Y,$){let H=w.opaque,gt=w.transmissive,Ct=w.transparent;p.setupLightsView(Y),pt===!0&&K.setGlobalState(v.clippingPlanes,Y),$&&vt.viewport(I.copy($)),H.length>0&&Wa(H,z,Y),gt.length>0&&Wa(gt,z,Y),Ct.length>0&&Wa(Ct,z,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function vd(w,z,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ke(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Tn:yi,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let gt=p.state.transmissionRenderTarget[$.id],Ct=$.viewport||I;gt.setSize(Ct.z,Ct.w);let Nt=v.getRenderTarget();v.setRenderTarget(gt),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),it&&at.render(Y);let Ft=v.toneMapping;v.toneMapping=Wi;let Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),pt===!0&&K.setGlobalState(v.clippingPlanes,$),Wa(w,Y,$),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ot=0,le=z.length;Ot<le;Ot++){let xe=z[Ot],Me=xe.object,fn=xe.geometry,ce=xe.material,Bt=xe.group;if(ce.side===pn&&Me.layers.test($.layers)){let ui=ce.side;ce.side=mn,ce.needsUpdate=!0,_d(Me,Y,$,fn,ce,Bt),ce.side=ui,ce.needsUpdate=!0,Jt=!0}}Jt===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt))}v.setRenderTarget(Nt),v.setClearColor(B,q),Xt!==void 0&&($.viewport=Xt),v.toneMapping=Ft}function Wa(w,z,Y){let $=z.isScene===!0?z.overrideMaterial:null;for(let H=0,gt=w.length;H<gt;H++){let Ct=w[H],Nt=Ct.object,Ft=Ct.geometry,Xt=$===null?Ct.material:$,Jt=Ct.group;Nt.layers.test(Y.layers)&&_d(Nt,z,Y,Ft,Xt,Jt)}}function _d(w,z,Y,$,H,gt){w.onBeforeRender(v,z,Y,$,H,gt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,z,Y,$,w,gt),H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,v.renderBufferDirect(Y,z,$,H,w,gt),H.side=Xi,H.needsUpdate=!0,v.renderBufferDirect(Y,z,$,H,w,gt),H.side=pn):v.renderBufferDirect(Y,z,$,H,w,gt),w.onAfterRender(v,z,Y,$,H,gt)}function Xa(w,z,Y){z.isScene!==!0&&(z=ie);let $=Pt.get(w),H=p.state.lights,gt=p.state.shadowsArray,Ct=H.state.version,Nt=V.getParameters(w,H.state,gt,z,Y),Ft=V.getProgramCacheKey(Nt),Xt=$.programs;$.environment=w.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(w.isMeshStandardMaterial?W:S).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Zt),Xt=new Map,$.programs=Xt);let Jt=Xt.get(Ft);if(Jt!==void 0){if($.currentProgram===Jt&&$.lightsStateVersion===Ct)return Md(w,Nt),Jt}else Nt.uniforms=V.getUniforms(w),w.onBeforeCompile(Nt,v),Jt=V.acquireProgram(Nt,Ft),Xt.set(Ft,Jt),$.uniforms=Nt.uniforms;let Ot=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=K.uniform),Md(w,Nt),$.needsLights=_m(w),$.lightsStateVersion=Ct,$.needsLights&&(Ot.ambientLightColor.value=H.state.ambient,Ot.lightProbe.value=H.state.probe,Ot.directionalLights.value=H.state.directional,Ot.directionalLightShadows.value=H.state.directionalShadow,Ot.spotLights.value=H.state.spot,Ot.spotLightShadows.value=H.state.spotShadow,Ot.rectAreaLights.value=H.state.rectArea,Ot.ltc_1.value=H.state.rectAreaLTC1,Ot.ltc_2.value=H.state.rectAreaLTC2,Ot.pointLights.value=H.state.point,Ot.pointLightShadows.value=H.state.pointShadow,Ot.hemisphereLights.value=H.state.hemi,Ot.directionalShadowMap.value=H.state.directionalShadowMap,Ot.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ot.spotShadowMap.value=H.state.spotShadowMap,Ot.spotLightMatrix.value=H.state.spotLightMatrix,Ot.spotLightMap.value=H.state.spotLightMap,Ot.pointShadowMap.value=H.state.pointShadowMap,Ot.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Jt,$.uniformsList=null,Jt}function yd(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=cr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Md(w,z){let Y=Pt.get(w);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function xm(w,z,Y,$,H){z.isScene!==!0&&(z=ie),C.resetTextureUnits();let gt=z.fog,Ct=$.isMeshStandardMaterial?z.environment:null,Nt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:wr,Ft=($.isMeshStandardMaterial?W:S).get($.envMap||Ct),Xt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Jt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color,Me=Wi;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=v.toneMapping);let fn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=fn!==void 0?fn.length:0,Bt=Pt.get($),ui=p.state.lights;if(pt===!0&&(At===!0||w!==b)){let Pn=w===b&&$.id===M;K.setState($,w,Pn)}let he=!1;$.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ui.state.version||Bt.outputColorSpace!==Nt||H.isBatchedMesh&&Bt.batching===!1||!H.isBatchedMesh&&Bt.batching===!0||H.isBatchedMesh&&Bt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Bt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Bt.instancing===!1||!H.isInstancedMesh&&Bt.instancing===!0||H.isSkinnedMesh&&Bt.skinning===!1||!H.isSkinnedMesh&&Bt.skinning===!0||H.isInstancedMesh&&Bt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Bt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Bt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Bt.instancingMorph===!1&&H.morphTexture!==null||Bt.envMap!==Ft||$.fog===!0&&Bt.fog!==gt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==K.numPlanes||Bt.numIntersection!==K.numIntersection)||Bt.vertexAlphas!==Xt||Bt.vertexTangents!==Jt||Bt.morphTargets!==Ot||Bt.morphNormals!==le||Bt.morphColors!==xe||Bt.toneMapping!==Me||Bt.morphTargetsCount!==ce)&&(he=!0):(he=!0,Bt.__version=$.version);let Bn=Bt.currentProgram;he===!0&&(Bn=Xa($,z,H));let zs=!1,Mn=!1,Yr=!1,be=Bn.getUniforms(),jn=Bt.uniforms;if(vt.useProgram(Bn.program)&&(zs=!0,Mn=!0,Yr=!0),$.id!==M&&(M=$.id,Mn=!0),zs||b!==w){vt.buffers.depth.getReversed()?(xt.copy(w.projectionMatrix),vg(xt),_g(xt),be.setValue(L,"projectionMatrix",xt)):be.setValue(L,"projectionMatrix",w.projectionMatrix),be.setValue(L,"viewMatrix",w.matrixWorldInverse);let Di=be.map.cameraPosition;Di!==void 0&&Di.setValue(L,Vt.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&be.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Mn=!0,Yr=!0)}if(H.isSkinnedMesh){be.setOptional(L,H,"bindMatrix"),be.setOptional(L,H,"bindMatrixInverse");let Pn=H.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),be.setValue(L,"boneTexture",Pn.boneTexture,C))}H.isBatchedMesh&&(be.setOptional(L,H,"batchingTexture"),be.setValue(L,"batchingTexture",H._matricesTexture,C),be.setOptional(L,H,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",H._indirectTexture,C),be.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",H._colorsTexture,C));let Zr=Y.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0)&&ct.update(H,Y,Bn),(Mn||Bt.receiveShadow!==H.receiveShadow)&&(Bt.receiveShadow=H.receiveShadow,be.setValue(L,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(jn.envMap.value=Ft,jn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(jn.envMapIntensity.value=z.environmentIntensity),Mn&&(be.setValue(L,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&vm(jn,Yr),gt&&$.fog===!0&&O.refreshFogUniforms(jn,gt),O.refreshMaterialUniforms(jn,$,Z,ut,p.state.transmissionRenderTarget[w.id]),cr.upload(L,yd(Bt),jn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(cr.upload(L,yd(Bt),jn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&be.setValue(L,"center",H.center),be.setValue(L,"modelViewMatrix",H.modelViewMatrix),be.setValue(L,"normalMatrix",H.normalMatrix),be.setValue(L,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Pn=$.uniformsGroups;for(let Di=0,Ui=Pn.length;Di<Ui;Di++){let bd=Pn[Di];U.update(bd,Bn),U.bind(bd,Bn)}}return Bn}function vm(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function _m(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,z,Y){Pt.get(w.texture).__webglTexture=z,Pt.get(w.depthTexture).__webglTexture=Y;let $=Pt.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let Y=Pt.get(w);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,Y=0){A=w,E=z,T=Y;let $=!0,H=null,gt=!1,Ct=!1;if(w){let Ft=Pt.get(w);if(Ft.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Ft.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ft.__hasExternalTextures)C.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&Pt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ct=!0);let Jt=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?H=Jt[z][Y]:H=Jt[z],gt=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?H=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?H=Jt[Y]:H=Jt,I.copy(w.viewport),F.copy(w.scissor),N=w.scissorTest}else I.copy(St).multiplyScalar(Z).floor(),F.copy(Gt).multiplyScalar(Z).floor(),N=re;if(vt.bindFramebuffer(L.FRAMEBUFFER,H)&&$&&vt.drawBuffers(w,H),vt.viewport(I),vt.scissor(F),vt.setScissorTest(N),gt){let Ft=Pt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,Y)}else if(Ct){let Ft=Pt.get(w.texture),Xt=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ft.__webglTexture,Y||0,Xt)}M=-1},this.readRenderTargetPixels=function(w,z,Y,$,H,gt,Ct){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){vt.bindFramebuffer(L.FRAMEBUFFER,Nt);try{let Ft=w.texture,Xt=Ft.format,Jt=Ft.type;if(!Rt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-$&&Y>=0&&Y<=w.height-H&&L.readPixels(z,Y,$,H,It.convert(Xt),It.convert(Jt),gt)}finally{let Ft=A!==null?Pt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,z,Y,$,H,gt,Ct){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){let Ft=w.texture,Xt=Ft.format,Jt=Ft.type;if(!Rt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-$&&Y>=0&&Y<=w.height-H){vt.bindFramebuffer(L.FRAMEBUFFER,Nt);let Ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(z,Y,$,H,It.convert(Xt),It.convert(Jt),0);let le=A!==null?Pt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,le);let xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xg(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.deleteBuffer(Ot),L.deleteSync(xe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,Y=0){w.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);let $=Math.pow(2,-Y),H=Math.floor(w.image.width*$),gt=Math.floor(w.image.height*$),Ct=z!==null?z.x:0,Nt=z!==null?z.y:0;C.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Ct,Nt,H,gt),vt.unbindTexture()},this.copyTextureToTexture=function(w,z,Y=null,$=null,H=0){w.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],z=arguments[2],H=arguments[3]||0,Y=null);let gt,Ct,Nt,Ft,Xt,Jt,Ot,le,xe,Me=w.isCompressedTexture?w.mipmaps[H]:w.image;Y!==null?(gt=Y.max.x-Y.min.x,Ct=Y.max.y-Y.min.y,Nt=Y.isBox3?Y.max.z-Y.min.z:1,Ft=Y.min.x,Xt=Y.min.y,Jt=Y.isBox3?Y.min.z:0):(gt=Me.width,Ct=Me.height,Nt=Me.depth||1,Ft=0,Xt=0,Jt=0),$!==null?(Ot=$.x,le=$.y,xe=$.z):(Ot=0,le=0,xe=0);let fn=It.convert(z.format),ce=It.convert(z.type),Bt;z.isData3DTexture?(C.setTexture3D(z,0),Bt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Bt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let ui=L.getParameter(L.UNPACK_ROW_LENGTH),he=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Bn=L.getParameter(L.UNPACK_SKIP_PIXELS),zs=L.getParameter(L.UNPACK_SKIP_ROWS),Mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let Yr=w.isDataArrayTexture||w.isData3DTexture,be=z.isDataArrayTexture||z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let jn=Pt.get(w),Zr=Pt.get(z),Pn=Pt.get(jn.__renderTarget),Di=Pt.get(Zr.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<Nt;Ui++)Yr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,H,Jt+Ui),w.isDepthTexture?(be&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,H,xe+Ui),L.blitFramebuffer(Ft,Xt,gt,Ct,Ot,le,gt,Ct,L.DEPTH_BUFFER_BIT,L.NEAREST)):be?L.copyTexSubImage3D(Bt,H,Ot,le,xe+Ui,Ft,Xt,gt,Ct):L.copyTexSubImage2D(Bt,H,Ot,le,xe+Ui,Ft,Xt,gt,Ct);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else be?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Bt,H,Ot,le,xe,gt,Ct,Nt,fn,ce,Me.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,H,Ot,le,xe,gt,Ct,Nt,fn,Me.data):L.texSubImage3D(Bt,H,Ot,le,xe,gt,Ct,Nt,fn,ce,Me):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,Ot,le,gt,Ct,fn,ce,Me.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,Ot,le,Me.width,Me.height,fn,Me.data):L.texSubImage2D(L.TEXTURE_2D,H,Ot,le,gt,Ct,fn,ce,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,ui),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bn),L.pixelStorei(L.UNPACK_SKIP_ROWS,zs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mn),H===0&&z.generateMipmaps&&L.generateMipmap(Bt),vt.unbindTexture()},this.copyTextureToTexture3D=function(w,z,Y=null,$=null,H=0){return w.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,w=arguments[2],z=arguments[3],H=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,z,Y,$,H)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,vt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}},Vo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_h,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new D,Go=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oi=class extends ai{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tr,jr=new D,er=new D,nr=new D,ir=new rt,ta=new rt,dp=new de,po=new D,ea=new D,mo=new D,Ef=new rt,Ac=new rt,Sf=new rt,Ei=class extends Re{constructor(t=new oi){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fh(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Go(i,3,0,!1)),tr.setAttribute("uv",new Go(i,2,3,!1))}this.geometry=tr,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;go(po.set(-.5,-.5,0),nr,a,er,s,r),go(ea.set(.5,-.5,0),nr,a,er,s,r),go(mo.set(.5,.5,0),nr,a,er,s,r),Ef.set(0,0),Ac.set(1,0),Sf.set(1,1);let o=t.ray.intersectTriangle(po,ea,mo,!1,jr);if(o===null&&(go(ea.set(-.5,.5,0),nr,a,er,s,r),Ac.set(0,1),o=t.ray.intersectTriangle(po,mo,ea,!1,jr),o===null))return;let c=t.ray.origin.distanceTo(jr);c<t.near||c>t.far||e.push({distance:c,point:jr.clone(),uv:Vi.getInterpolation(jr,po,ea,mo,Ef,Ac,Sf,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function go(n,t,e,i,s,r){ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ta.x=r*ir.x-s*ir.y,ta.y=s*ir.x+r*ir.y):ta.copy(ir),n.copy(t),n.x+=ta.x,n.y+=ta.y,n.applyMatrix4(dp)}var Oh=class extends gn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Sn,h=Sn,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wo=class extends Te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new de,Tf=new de,xo=[],wf=new Mi,dy=new de,na=new yt,ia=new bi,Zi=class extends yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),wf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),ia.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Tf.multiplyMatrices(i,sr),na.matrixWorld=Tf,na.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let c=xo[a];c.instanceId=r,c.object=this,e.push(c)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oh(new Float32Array(s*this.count),s,this.count,yu,ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var va=class extends ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xo=new D,qo=new D,Af=new de,sa=new gr,vo=new bi,Rc=new D,Rf=new D,_a=class extends Re{constructor(t=new ve,e=new va){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Xo.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xo.distanceTo(qo);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Af.copy(s).invert(),sa.copy(t.ray).applyMatrix4(Af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),_=_o(this,t,sa,c,p,y);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(u),p=_o(this,t,sa,c,x,g);p&&e.push(p)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=l){let p=_o(this,t,sa,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=_o(this,t,sa,c,m-1,u);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _o(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Xo.fromBufferAttribute(a,s),qo.fromBufferAttribute(a,r),e.distanceSqToSegment(Xo,qo,Rc,Rf)>i)return;Rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rc);if(!(c<t.near||c>t.far))return{distance:c,point:Rf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Cf=new D,Pf=new D,Yo=class extends _a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bh=class extends ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},If=new de,zh=new gr,yo=new bi,Mo=new D,Zo=class extends Re{constructor(t=new ve,e=new Bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;If.copy(s).invert(),zh.copy(t.ray).applyMatrix4(If);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let m=d,x=u;m<x;m++){let g=l.getX(m);Mo.fromBufferAttribute(f,g),Lf(Mo,g,c,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,x=u;m<x;m++)Mo.fromBufferAttribute(f,m),Lf(Mo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lf(n,t,e,i,s,r,a){let o=zh.distanceSqToPoint(n);if(o<e){let c=new D;zh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var nn=class extends gn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new rt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],a=[],o=new D,c=new de;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Xe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Xe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ya=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kh=class extends ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var bo=new D,Cc=new wu,Pc=new wu,Ic=new wu,Hh=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),l=bo);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Cc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,x,g),Pc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,x,g),Ic.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Pc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ic.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Cc.calc(c),Pc.calc(c),Ic.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Df(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function fy(n,t){let e=1-n;return e*e*t}function py(n,t){return 2*(1-n)*n*t}function my(n,t){return n*n*t}function ua(n,t,e,i){return fy(n,t)+py(n,e)+my(n,i)}function gy(n,t){let e=1-n;return e*e*e*t}function xy(n,t){let e=1-n;return 3*e*e*n*t}function vy(n,t){return 3*(1-n)*n*n*t}function _y(n,t){return n*n*n*t}function da(n,t,e,i,s){return gy(n,t)+xy(n,e)+vy(n,i)+_y(n,s)}var $o=class extends Ln{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vh=class extends Ln{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends Ln{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gh=class extends Ln{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Ln{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ua(t,s.x,r.x,a.x),ua(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wh=class extends Ln{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ua(t,s.x,r.x,a.x),ua(t,s.y,r.y,a.y),ua(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Df(o,c.x,l.x,h.x,f.x),Df(o,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:Hh,CubicBezierCurve:$o,CubicBezierCurve3:Vh,EllipseCurve:ya,LineCurve:Jo,LineCurve3:Gh,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Wh,SplineCurve:Qo}),qh=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Xh[s.type]().fromJSON(s))}return this}},Ma=class extends qh{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Jo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ko(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new $o(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new ya(t,e,i,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yh=class n extends ve{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new D,d=new rt,u=new D,m=new D,x=new D,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(m)}for(let y=0;y<=e;y++){let _=i+y*h*s,v=Math.sin(_),P=Math.cos(_);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*v,f.y=t[E].y,f.z=t[E].x*P,a.push(f.x,f.y,f.z),d.x=y/e,d.y=E/(t.length-1),o.push(d.x,d.y);let T=c[3*E+0]*v,A=c[3*E+1],M=c[3*E+0]*P;l.push(T,A,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,P=v,E=v+t.length,T=v+t.length+1,A=v+1;r.push(P,E,A),r.push(T,A,E)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},jo=class n extends Yh{constructor(t=1,e=1,i=4,s=8){let r=new Ma;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Mr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new D,h=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=i/2,p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function y(){let v=new D,P=new D,E=0,T=(e-t)/i;for(let A=0;A<=r;A++){let M=[],b=A/r,I=b*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,B=N*c+o,q=Math.sin(B),X=Math.cos(B);P.x=I*q,P.y=-b*i+g,P.z=I*X,f.push(P.x,P.y,P.z),v.set(q,T,X).normalize(),d.push(v.x,v.y,v.z),u.push(N,1-b),M.push(m++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let b=x[M][A],I=x[M+1][A],F=x[M+1][A+1],N=x[M][A+1];(t>0||M!==0)&&(h.push(b,I,N),E+=3),(e>0||M!==r-1)&&(h.push(I,F,N),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let P=m,E=new rt,T=new D,A=0,M=v===!0?t:e,b=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*b,0),d.push(0,b,0),u.push(.5,.5),m++;let I=m;for(let F=0;F<=s;F++){let B=F/s*c+o,q=Math.cos(B),X=Math.sin(B);T.x=M*X,T.y=g*b,T.z=M*q,f.push(T.x,T.y,T.z),d.push(0,b,0),E.x=q*.5+.5,E.y=X*.5*b+.5,u.push(E.x,E.y),m++}for(let F=0;F<s;F++){let N=P+F,B=I+F;v===!0?h.push(B,B+1,N):h.push(B+1,B,N),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class n extends Ce{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new D,v=new D,P=new D;for(let E=0;E<e.length;E+=3)u(e[E+0],_),u(e[E+1],v),u(e[E+2],P),c(_,v,P,y)}function c(y,_,v,P){let E=P+1,T=[];for(let A=0;A<=E;A++){T[A]=[];let M=y.clone().lerp(v,A/E),b=_.clone().lerp(v,A/E),I=E-A;for(let F=0;F<=I;F++)F===0&&A===E?T[A][F]=M:T[A][F]=M.clone().lerp(b,F/I)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){let b=Math.floor(M/2);M%2===0?(d(T[A][b+1]),d(T[A+1][b]),d(T[A][b])):(d(T[A][b+1]),d(T[A+1][b+1]),d(T[A+1][b]))}}function l(y){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(v,1-P)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],P=a[y+4],E=Math.max(_,v,P),T=Math.min(_,v,P);E>.9&&T<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let y=new D,_=new D,v=new D,P=new D,E=new rt,T=new rt,A=new rt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),P.copy(y).add(_).add(v).divideScalar(3);let I=g(P);x(E,b+0,y,I),x(T,b+2,_,I),x(A,b+4,v,I)}}function x(y,_,v,P){P<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},nl=class n extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var _s=class extends Ma{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}},yy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=fp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,d,u;if(i&&(r=Ty(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let m=e;m<s;m+=e)f=n[m],d=n[m+1],f<o&&(o=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return ba(r,a,e,o,c,u,0),a}};function fp(n,t,e,i,s){let r,a;if(s===Fy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Uf(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Uf(r,n[r],n[r+1],a);return a&&pl(a,a.next)&&(Sa(a),a=a.next),a}function ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pl(e,e.next)||Se(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ba(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Py(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?by(n,i,s,r):My(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Sa(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Ey(ys(n),t,e),ba(n,t,e,i,s,r,2)):a===2&&Sy(n,t,e,i,s,r):ba(ys(n),t,e,i,s,r,1);break}}}function My(n){let t=n.prev,e=n,i=n.next;if(Se(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,u=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&ar(s,o,r,c,a,l,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function by(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Se(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,d=a.y,u=o<c?o<l?o:l:c<l?c:l,m=h<f?h<d?h:d:f<d?f:d,x=o>c?o>l?o:l:c>l?c:l,g=h>f?h>d?h:d:f>d?f:d,p=Zh(u,m,t,e,i),y=Zh(x,g,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ar(o,h,c,f,l,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=u&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ar(o,h,c,f,l,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ar(o,h,c,f,l,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ar(o,h,c,f,l,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ey(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!pl(s,r)&&pp(s,i,i.next,r)&&Ea(s,r)&&Ea(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Sa(i),Sa(i.next),i=n=r),i=i.next}while(i!==n);return ys(i)}function Sy(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dy(a,o)){let c=mp(a,o);a=ys(a,a.next),c=ys(c,c.next),ba(a,t,e,i,s,r,0),ba(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ty(n,t,e,i){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=fp(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Ly(l));for(s.sort(wy),r=0;r<s.length;r++)e=Ay(s[r],e);return e}function wy(n,t){return n.x-t.x}function Ay(n,t){let e=Ry(n,t);if(!e)return t;let i=mp(e,n);return ys(i,i.next),ys(e,e.next)}function Ry(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ar(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Ea(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Cy(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Cy(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}function Py(n,t,e,i){let s=n;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Iy(s)}function Iy(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function Zh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ly(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ar(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Uy(n,t)&&(Ea(n,t)&&Ea(t,n)&&Ny(n,t)&&(Se(n.prev,n,t.prev)||Se(n,t.prev,t))||pl(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0)}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pl(n,t){return n.x===t.x&&n.y===t.y}function pp(n,t,e,i){let s=So(Se(n,t,e)),r=So(Se(n,t,i)),a=So(Se(e,i,n)),o=So(Se(e,i,t));return!!(s!==r&&a!==o||s===0&&Eo(n,e,t)||r===0&&Eo(n,i,t)||a===0&&Eo(e,n,i)||o===0&&Eo(e,t,i))}function Eo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function So(n){return n>0?1:n<0?-1:0}function Uy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&pp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ea(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function Ny(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function mp(n,t){let e=new $h(n.i,n.x,n.y),i=new $h(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uf(n,t,e,i){let s=new $h(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $h(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var fa=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Nf(t),Ff(i,t);let a=t.length;e.forEach(Nf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ff(i,e[c]);let o=yy.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Nf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ff(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var br=class n extends ve{constructor(t=new _s([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Oy,_,v=!1,P,E,T,A;p&&(_=p.getSpacedPoints(h),v=!0,d=!1,P=p.computeFrenetFrames(h,!1),E=new D,T=new D,A=new D),d||(g=0,u=0,m=0,x=0);let M=o.extractPoints(l),b=M.shape,I=M.holes;if(!fa.isClockWise(b)){b=b.reverse();for(let it=0,ft=I.length;it<ft;it++){let L=I[it];fa.isClockWise(L)&&(I[it]=L.reverse())}}let N=fa.triangulateShape(b,I),B=b;for(let it=0,ft=I.length;it<ft;it++){let L=I[it];b=b.concat(L)}function q(it,ft,L){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ft,L)}let X=b.length,ut=N.length;function Z(it,ft,L){let Dt,dt,Rt,vt=it.x-ft.x,Ht=it.y-ft.y,Pt=L.x-it.x,C=L.y-it.y,S=vt*vt+Ht*Ht,W=vt*C-Ht*Pt;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(S),st=Math.sqrt(Pt*Pt+C*C),tt=ft.x-Ht/Q,V=ft.y+vt/Q,O=L.x-C/st,G=L.y+Pt/st,lt=((O-tt)*C-(G-V)*Pt)/(vt*C-Ht*Pt);Dt=tt+vt*lt-it.x,dt=V+Ht*lt-it.y;let K=Dt*Dt+dt*dt;if(K<=2)return new rt(Dt,dt);Rt=Math.sqrt(K/2)}else{let Q=!1;vt>Number.EPSILON?Pt>Number.EPSILON&&(Q=!0):vt<-Number.EPSILON?Pt<-Number.EPSILON&&(Q=!0):Math.sign(Ht)===Math.sign(C)&&(Q=!0),Q?(Dt=-Ht,dt=vt,Rt=Math.sqrt(S)):(Dt=vt,dt=Ht,Rt=Math.sqrt(S/2))}return new rt(Dt/Rt,dt/Rt)}let mt=[];for(let it=0,ft=B.length,L=ft-1,Dt=it+1;it<ft;it++,L++,Dt++)L===ft&&(L=0),Dt===ft&&(Dt=0),mt[it]=Z(B[it],B[L],B[Dt]);let bt=[],St,Gt=mt.concat();for(let it=0,ft=I.length;it<ft;it++){let L=I[it];St=[];for(let Dt=0,dt=L.length,Rt=dt-1,vt=Dt+1;Dt<dt;Dt++,Rt++,vt++)Rt===dt&&(Rt=0),vt===dt&&(vt=0),St[Dt]=Z(L[Dt],L[Rt],L[vt]);bt.push(St),Gt=Gt.concat(St)}for(let it=0;it<g;it++){let ft=it/g,L=u*Math.cos(ft*Math.PI/2),Dt=m*Math.sin(ft*Math.PI/2)+x;for(let dt=0,Rt=B.length;dt<Rt;dt++){let vt=q(B[dt],mt[dt],Dt);xt(vt.x,vt.y,-L)}for(let dt=0,Rt=I.length;dt<Rt;dt++){let vt=I[dt];St=bt[dt];for(let Ht=0,Pt=vt.length;Ht<Pt;Ht++){let C=q(vt[Ht],St[Ht],Dt);xt(C.x,C.y,-L)}}}let re=m+x;for(let it=0;it<X;it++){let ft=d?q(b[it],Gt[it],re):b[it];v?(T.copy(P.normals[0]).multiplyScalar(ft.x),E.copy(P.binormals[0]).multiplyScalar(ft.y),A.copy(_[0]).add(T).add(E),xt(A.x,A.y,A.z)):xt(ft.x,ft.y,0)}for(let it=1;it<=h;it++)for(let ft=0;ft<X;ft++){let L=d?q(b[ft],Gt[ft],re):b[ft];v?(T.copy(P.normals[it]).multiplyScalar(L.x),E.copy(P.binormals[it]).multiplyScalar(L.y),A.copy(_[it]).add(T).add(E),xt(A.x,A.y,A.z)):xt(L.x,L.y,f/h*it)}for(let it=g-1;it>=0;it--){let ft=it/g,L=u*Math.cos(ft*Math.PI/2),Dt=m*Math.sin(ft*Math.PI/2)+x;for(let dt=0,Rt=B.length;dt<Rt;dt++){let vt=q(B[dt],mt[dt],Dt);xt(vt.x,vt.y,f+L)}for(let dt=0,Rt=I.length;dt<Rt;dt++){let vt=I[dt];St=bt[dt];for(let Ht=0,Pt=vt.length;Ht<Pt;Ht++){let C=q(vt[Ht],St[Ht],Dt);v?xt(C.x,C.y+_[h-1].y,_[h-1].x+L):xt(C.x,C.y,f+L)}}}et(),pt();function et(){let it=s.length/3;if(d){let ft=0,L=X*ft;for(let Dt=0;Dt<ut;Dt++){let dt=N[Dt];kt(dt[2]+L,dt[1]+L,dt[0]+L)}ft=h+g*2,L=X*ft;for(let Dt=0;Dt<ut;Dt++){let dt=N[Dt];kt(dt[0]+L,dt[1]+L,dt[2]+L)}}else{for(let ft=0;ft<ut;ft++){let L=N[ft];kt(L[2],L[1],L[0])}for(let ft=0;ft<ut;ft++){let L=N[ft];kt(L[0]+X*h,L[1]+X*h,L[2]+X*h)}}i.addGroup(it,s.length/3-it,0)}function pt(){let it=s.length/3,ft=0;At(B,ft),ft+=B.length;for(let L=0,Dt=I.length;L<Dt;L++){let dt=I[L];At(dt,ft),ft+=dt.length}i.addGroup(it,s.length/3-it,1)}function At(it,ft){let L=it.length;for(;--L>=0;){let Dt=L,dt=L-1;dt<0&&(dt=it.length-1);for(let Rt=0,vt=h+g*2;Rt<vt;Rt++){let Ht=X*Rt,Pt=X*(Rt+1),C=ft+Dt+Ht,S=ft+dt+Ht,W=ft+dt+Pt,Q=ft+Dt+Pt;Vt(C,S,W,Q)}}}function xt(it,ft,L){c.push(it),c.push(ft),c.push(L)}function kt(it,ft,L){zt(it),zt(ft),zt(L);let Dt=s.length/3,dt=y.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);ie(dt[0]),ie(dt[1]),ie(dt[2])}function Vt(it,ft,L,Dt){zt(it),zt(ft),zt(Dt),zt(ft),zt(L),zt(Dt);let dt=s.length/3,Rt=y.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);ie(Rt[0]),ie(Rt[1]),ie(Rt[3]),ie(Rt[1]),ie(Rt[2]),ie(Rt[3])}function zt(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function ie(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return By(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xh[s.type]().fromJSON(s)),new n(i,t.options)}},Oy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,c),new rt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new rt(a,1-c),new rt(l,1-f),new rt(d,1-m),new rt(x,1-p)]:[new rt(o,1-c),new rt(h,1-f),new rt(u,1-m),new rt(g,1-p)]}};function By(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var il=class n extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var sl=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,d=(e-t)/s,u=new D,m=new rt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,_=y,v=y+i+1,P=y+i+2,E=y+1;o.push(_,v,E),o.push(v,P,E)}}this.setIndex(o),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xn=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new D,d=new D,u=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],_=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let E=P/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-_),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],P=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&u.push(_,v,E),(p!==i-1||c<Math.PI)&&u.push(v,P,E)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ms=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new D,f=new D,d=new D;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){let x=m/s*r,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,y=(s+1)*u+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var rl=class extends we{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Lt=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ep,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function To(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jh=class extends Er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wd,endingEnd:wd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ad:r=t,o=2*e-i;break;case Rd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ad:a=t,c=2*i-e;break;case Rd:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-u)*g+(1.5+u)*x+.5*m,v=u*g-u*x;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+y*a[l+P]+_*a[c+P]+v*a[f+P];return r}},Kh=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},Qh=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case vh:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return vh;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&zy(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,d=f-i,u=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[u+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=vh;var bs=class extends qn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Io;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var jh=class extends qn{};jh.prototype.ValueTypeName="color";var tu=class extends qn{};tu.prototype.ValueTypeName="number";var eu=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Yi.slerpFlat(r,0,a,l-o,a,l,c);return r}},al=class extends qn{InterpolantFactoryMethodLinear(t){return new eu(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends qn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Io;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends qn{};nu.prototype.ValueTypeName="vector";var iu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},ky=new iu,su=class{constructor(t){this.manager=t!==void 0?t:ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};su.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ol=class extends Sr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lc=new de,Of=new D,Bf=new D,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ru=class extends Ta{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=mr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Tr=class extends Sr{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ru}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},zf=new de,ra=new D,Dc=new D,au=class extends Ta{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ra.setFromMatrixPosition(t.matrixWorld),i.position.copy(ra),Dc.copy(i.position),Dc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Dc),i.updateMatrixWorld(),s.makeTranslation(-ra.x,-ra.y,-ra.z),zf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zf)}},Si=class extends Sr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ou=class extends Ta{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ll=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=kf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function kf(){return performance.now()}var Au="\\[\\]\\.:\\/",Hy=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",Vy="[^"+Au.replace("\\.","")+"]",Gy=/((?:WC+[\/:])*)/.source.replace("WC",Ru),Wy=/(WCOD+)?/.source.replace("WCOD",Vy),Xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),qy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),Yy=new RegExp("^"+Gy+Wy+Xy+qy+"$"),Zy=["material","materials","bones","map"],lu=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hy,"")}static parseTrackName(t){let e=Yy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=lu;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var Hf=new de,hl=class{constructor(t,e,i=0,s=1/0){this.ray=new gr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hf),this}intersectObject(t,e=!0,i=[]){return cu(t,this,i,e),i.sort(Vf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,i,e);return i.sort(Vf),i}};function Vf(n,t){return n.distance-t.distance}function cu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)cu(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hu);var ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$y=new vr(-1,1,1,-1,0,1),Cu=class extends ve{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}},Jy=new Cu,Ji=class{constructor(t){this._mesh=new yt(Jy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$y)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Cr=class extends wn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$i.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ji(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ra=class extends wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},gl=class extends wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cr(ml),this.copyPass.material.blending=ii,this.clock=new cl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?i=!0:a instanceof gl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vl=class extends wn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _t}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var gp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pr=class n extends wn{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new _t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Ke(r,a,{type:Tn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ke(r,a,{type:Tn});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=gp;this.highPassUniforms=$i.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ml;this.copyUniforms=$i.clone(h.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _t,this.oldClearAlpha=1,this.basic=new Be,this.fsQuad=new Ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Pr.BlurDirectionX=new rt(1,0);Pr.BlurDirectionY=new rt(0,1);var xp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _l=class extends wn{constructor(){super();let t=xp;this.uniforms=$i.clone(t.uniforms),this.material=new rl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===du?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Ss(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pe(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}var vp=n=>n*n*(3-2*n),Ir=n=>n<0?0:n>1?1:n,Ki=(n,t,e)=>{let i=Ir((e-n)/(t-n));return i*i*(3-2*i)};function Ze(n,t,e,i,s,r=.5){let a=new Float32Array(n*t),o=1,c=0;for(let l=0;l<i;l++){let h=e<<l,f=new Float32Array(h*h);for(let d=0;d<f.length;d++)f[d]=s();for(let d=0;d<t;d++){let u=d/t*h,m=u|0,x=vp(u-m),g=(m+1)%h;for(let p=0;p<n;p++){let y=p/n*h,_=y|0,v=vp(y-_),P=(_+1)%h,E=f[m*h+_],T=f[m*h+P],A=f[g*h+_],M=f[g*h+P];a[d*n+p]+=(E+(T-E)*v+(A+(M-A)*v-(E+(T-E)*v))*x)*o}}c+=o,o*=r}for(let l=0;l<a.length;l++)a[l]/=c;return a}function Pu(n,t,e,i){let s=Pe(t,e),r=s.getContext("2d"),a=r.createImageData(t,e),o=a.data;for(let c=0;c<e;c++)for(let l=0;l<t;l++){let h=n[c*t+(l-1+t)%t],f=n[c*t+(l+1)%t],d=n[(c-1+e)%e*t+l],u=n[(c+1)%e*t+l],m=(h-f)*i,x=(u-d)*i,g=1,p=Math.hypot(m,x,g);m/=p,x/=p,g/=p;let y=(c*t+l)*4;o[y]=(m*.5+.5)*255,o[y+1]=(x*.5+.5)*255,o[y+2]=(g*.5+.5)*255,o[y+3]=255}return r.putImageData(a,0,0),s}function Ie(n,{srgb:t=!1,repeat:e=[1,1],aniso:i=8}={}){let s=new nn(n);return s.wrapS=s.wrapT=pa,s.repeat.set(e[0],e[1]),t&&(s.colorSpace=Oe),s.anisotropy=i,s}function Lr(n,t,e,i,s){let r=Pe(n,t),a=r.getContext("2d"),o=a.createImageData(n,t),c=o.data;for(let l=0;l<n*t;l++)c[l*4]=Ir(e[l])*255,c[l*4+1]=Ir(i[l])*255,c[l*4+2]=Ir(s[l])*255,c[l*4+3]=255;return a.putImageData(o,0,0),r}function _p(n,t,e){return Lr(n,t,e,e,e)}function Iu(n,t,e,i,s){for(let r=0;r<i;r++){let a=e()*n,o=e()*t,c=e()*Math.PI*2,l=40+e()*160;for(let h=0;h<l;h++){c+=(e()-.5)*.9,a+=Math.cos(c)*1.6,o+=Math.sin(c)*1.6;let f=((a|0)%n+n)%n,d=((o|0)%t+t)%t;if(s(d*n+f,1),s(d*n+(f+1)%n,.45),e()<.03){let u=a,m=o,x=c+(e()<.5?1:-1)*.9;for(let g=0;g<25;g++)x+=(e()-.5)*.8,u+=Math.cos(x)*1.5,m+=Math.sin(x)*1.5,s(((m|0)%t+t)%t*n+((u|0)%n+n)%n,.7)}}}}function yp(n,t){let e=n*n,i=Ze(n,n,16,5,t),s=Ze(n,n,4,4,t),r=Ze(n,n,3,5,t,.55),a=new Float32Array(e),o=new Float32Array(e),c=new Float32Array(e),l=new Float32Array(e),h=new Float32Array(e),f=new Float32Array(e),d=new Float32Array(e);Iu(n,n,t,Math.round(n/70),(u,m)=>{f[u]=Math.max(f[u],m)});for(let u=0;u<4;u++){let m=t()*n|0,x=t()*n|0,g=60+t()*n*.25|0,p=40+t()*n*.18|0;for(let y=0;y<p;y++)for(let _=0;_<g;_++)d[(x+y)%n*n+(m+_)%n]=1}for(let u=0;u<e;u++){let m=t(),x=m<.07?.07+t()*.06:m>.965?-.05:0,g=Ki(.56,.66,r[u]),p=.15+i[u]*.07+(s[u]-.5)*.06+x-d[u]*.035;p*=1-f[u]*.55,p*=1-g*.28,a[u]=p*.98,o[u]=p,c[u]=p*1.05,l[u]=.9-g*.8+i[u]*.06-d[u]*.05,h[u]=i[u]*.5+x*.8-f[u]*1.1-g*.15}return{map:Lr(n,n,a,o,c),roughnessMap:_p(n,n,l),normalMap:Pu(h,n,n,1.3)}}function Mp(n,t,e=4){let i=n*n,s=Ze(n,n,16,4,t),r=Ze(n,n,3,4,t),a=Ze(n,n,5,4,t),o=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),f=new Float32Array(i),d=new Float32Array(i),u=n/e,m=[];for(let x=0;x<e*e;x++)m.push((t()-.5)*.05);Iu(n,n,t,Math.round(n/90),(x,g)=>{d[x]=Math.max(d[x],g)});for(let x=0;x<n;x++)for(let g=0;g<n;g++){let p=x*n+g,y=g%u,_=x%u,v=Math.min(y,_,u-y,u-_)<2.2?1:0,P=m[(x/u|0)*e+(g/u|0)],E=Ki(.55,.75,a[p]),T=.36+s[p]*.08+(r[p]-.5)*.08+P-v*.14-E*.12-d[p]*.12;t()<.02&&(T-=.04),o[p]=T*1,c[p]=T*.99,l[p]=T*.96,h[p]=.88-E*.35,f[p]=s[p]*.4-v*1.2-d[p]*.8}return{map:Lr(n,n,o,c,l),roughnessMap:_p(n,n,h),normalMap:Pu(f,n,n,1.6)}}function bp(n,t,e){let i=Pe(n,n),s=Pe(n,n),r=Pe(n,n),a=i.getContext("2d"),o=s.getContext("2d"),c=r.getContext("2d"),l=Ze(n,n,8,5,t),h=new Float32Array(n*n),[f,d,u]=e.wall,m=a.createImageData(n,n),x=m.data,g=n/56,p=g*2.6;for(let v=0;v<n;v++)for(let P=0;P<n;P++){let E=v*n+P,T=.82+l[E]*.3,A=l[E]*.4;if(e.brick){let b=v/g|0,I=b%2?p/2:0,F=(P+I)/p|0,N=v%g<1.4||(P+I)%p<1.4,B=Math.sin(F*12.9898+b*78.233)*43758.5453%1;N?(T=1.25+l[E]*.2,A=-.6):T*=.88+Math.abs(B)*.24}let M=Math.sin(P*.21+l[P%n]*9)*.5+.5;T*=1-M*.08*(v/n),x[E*4]=Math.min(255,f*T),x[E*4+1]=Math.min(255,d*T),x[E*4+2]=Math.min(255,u*T),x[E*4+3]=255,h[E]=A}a.putImageData(m,0,0),o.fillStyle="#000",o.fillRect(0,0,n,n),c.fillStyle="rgb(225,225,225)",c.fillRect(0,0,n,n);let y=n/3,_=n/2;for(let v=0;v<2;v++)for(let P=0;P<3;P++){let E=y*.46,T=_*.5,A=P*y+(y-E)/2,M=v*_+_*.22;a.fillStyle=e.trim,a.fillRect(A-6,M+T,E+12,7),a.fillRect(A-4,M-8,E+8,6),a.fillStyle="rgba(0,0,0,.25)",a.fillRect(A-6,M+T+7,E+12,18),a.fillStyle="#1b1d20",a.fillRect(A-3,M-3,E+6,T+6);let b=t();for(let I=(M|0)-3;I<M+T+3;I++)for(let F=(A|0)-3;F<A+E+3;F++)F>=0&&I>=0&&F<n&&I<n&&(h[I*n+F]=-1.3);if(b<.12){a.fillStyle="#3a2e22",a.fillRect(A,M,E,T);for(let I=0;I<5;I++)a.fillStyle=I%2?"#5a4632":"#4c3b2a",a.save(),a.translate(A+E/2,M+T*(I+.5)/5),a.rotate((t()-.5)*.25),a.fillRect(-E*.55,-T/12,E*1.1,T/6.5),a.restore();c.fillStyle="rgb(235,235,235)",c.fillRect(A,M,E,T)}else if(b<.22){a.fillStyle="#050607",a.fillRect(A,M,E,T),a.fillStyle="#2a3540";for(let I=0;I<4;I++){a.beginPath();let F=A+t()*E;a.moveTo(F,M),a.lineTo(F+(t()-.5)*30,M+t()*T*.5),a.lineTo(F+14,M),a.fill()}c.fillStyle="rgb(240,240,240)",c.fillRect(A,M,E,T)}else{let I=b>1-e.lit,F=I&&t()<.25,N=a.createLinearGradient(A,M,A+E,M+T);if(I?(N.addColorStop(0,F?"#6f8fb8":"#e8b070"),N.addColorStop(1,F?"#2c4a78":"#a8642c")):(N.addColorStop(0,"#26303a"),N.addColorStop(.5,"#11161c"),N.addColorStop(1,"#1d252d")),a.fillStyle=N,a.fillRect(A,M,E,T),I||(a.fillStyle="rgba(150,170,190,.08)",a.beginPath(),a.moveTo(A,M+T*.7),a.lineTo(A+E*.6,M),a.lineTo(A+E*.8,M),a.lineTo(A,M+T),a.fill()),I){let B=o.createLinearGradient(A,M,A,M+T);B.addColorStop(0,F?"#5577aa":"#ffbe78"),B.addColorStop(1,F?"#223a66":"#b8682c"),o.fillStyle=B,o.fillRect(A,M,E,T),a.fillStyle="rgba(40,20,10,.55)",o.fillStyle="rgba(0,0,0,.6)";let q=E*(.15+t()*.2);a.fillRect(A,M,q,T),o.fillRect(A,M,q,T),a.fillRect(A+E-q*.8,M,q*.8,T),o.fillRect(A+E-q*.8,M,q*.8,T)}a.fillStyle="#1b1d20",o.fillStyle="#000",a.fillRect(A+E/2-2,M,4,T),o.fillRect(A+E/2-2,M,4,T),a.fillRect(A,M+T*.45-2,E,4),o.fillRect(A,M+T*.45-2,E,4),c.fillStyle="rgb(28,28,28)",c.fillRect(A,M,E,T)}}for(let v=0;v<2;v++)if(t()<.55){let P=t()*(n-60),E=t()*n*.8;a.fillStyle="#6e6f69",a.fillRect(P,E,46,30),a.fillStyle="#3d3e3a";for(let T=0;T<6;T++)a.fillRect(P+4,E+4+T*4,38,2)}return e.pipe&&(a.fillStyle="#2f3134",a.fillRect(n-14,0,7,n)),{map:i,emissiveMap:s,roughnessMap:r,normalMap:Pu(h,n,n,1.5)}}function Dr(n,t,e,i){let s=Ze(n,n,6,5,t),r=Ze(n,n,12,3,t),a=new Float32Array(n*n),o=new Float32Array(n*n),c=new Float32Array(n*n),l=new Float32Array(n*n);Iu(n,n,t,18,(d,u)=>{l[d]=Math.max(l[d],u*.8)});for(let d=0;d<n*n;d++){let u=Ki(.6,.78,r[d]),m=.78+s[d]*.45;a[d]=e[0]*m*(1-u*.35)+u*.05-l[d]*.12,o[d]=e[1]*m*(1-u*.45)-l[d]*.16,c[d]=e[2]*m*(1-u*.2)+u*.04-l[d]*.05}let h=Lr(n,n,a,o,c),f=h.getContext("2d");for(let d=0;d<9;d++){let u=t()*n,m=t()*n,x=3+t()*12,g=f.createRadialGradient(u,m,0,u,m,x);g.addColorStop(0,"rgba(60,4,4,.95)"),g.addColorStop(1,"rgba(70,10,8,0)"),f.fillStyle=g,f.beginPath(),f.arc(u,m,x,0,Math.PI*2),f.fill()}if(i)for(let d=0;d<26;d++){let u=t()*n,m=t()*n,x=2+t()*6,g=f.createRadialGradient(u,m,0,u,m,x);g.addColorStop(0,"rgba(210,255,90,1)"),g.addColorStop(.6,"rgba(120,160,30,.8)"),g.addColorStop(1,"rgba(60,70,20,0)"),f.fillStyle=g,f.beginPath(),f.arc(u,m,x,0,Math.PI*2),f.fill()}return h}function Yn(n,t,e,i=.5,s="plain"){let r=Ze(n,n,8,4,t),a=Ze(n,n,3,4,t),o=new Float32Array(n*n),c=new Float32Array(n*n),l=new Float32Array(n*n);for(let u=0;u<n;u++)for(let m=0;m<n;m++){let x=u*n+m,g=.82+r[x]*.3+((m+u)%2?.03:-.03);if(s==="plaid"&&(g*=((m/16|0)%2?.75:1)*((u/16|0)%2?.8:1)),s==="denim"&&(g*=.9+.12*Math.sin((m+u)*1.6)),s==="camo"){let y=r[x*7%(n*n)];g*=y>.6?.62:y>.45?.82:1}let p=Ki(.45,.8,a[x])*.45;o[x]=e[0]*g*(1-p)+p*.12,c[x]=e[1]*g*(1-p)+p*.1,l[x]=e[2]*g*(1-p)+p*.07}let h=Lr(n,n,o,c,l),f=h.getContext("2d"),d=Math.round(i*14);for(let u=0;u<d;u++){let m=t()*n,x=t()*n,g=6+t()*26,p=f.createRadialGradient(m,x,0,m,x,g);p.addColorStop(0,"rgba(58,3,3,.92)"),p.addColorStop(.7,"rgba(80,8,6,.55)"),p.addColorStop(1,"rgba(80,8,6,0)"),f.fillStyle=p,f.beginPath(),f.ellipse(m,x,g,g*(.6+t()*.8),t()*3,0,Math.PI*2),f.fill();for(let y=0;y<3;y++)f.fillStyle="rgba(60,4,4,.7)",f.fillRect(m+(t()-.5)*g,x,2,g*(1+t()*2))}for(let u=0;u<5;u++){let m=t()*n,x=t()*n;f.fillStyle="rgba(20,14,12,.85)",f.beginPath(),f.moveTo(m,x);for(let g=0;g<6;g++)f.lineTo(m+(t()-.5)*26,x+(t()-.2)*22);f.fill()}return h}function Ti(n,t,e,i=.95){let s=Pe(n,n),r=s.getContext("2d"),a=n/2,o=n/2,c=h=>`rgba(${e[0]},${e[1]},${e[2]},${h})`;r.fillStyle=c(i);for(let h=0;h<14;h++){let f=t()*Math.PI*2,d=t()*n*.12,u=n*(.06+t()*.1);r.beginPath(),r.arc(a+Math.cos(f)*d,o+Math.sin(f)*d,u,0,Math.PI*2),r.fill()}for(let h=0;h<26;h++){let f=t()*Math.PI*2,d=n*(.18+t()*.28),u=1+t()*n*.025;r.beginPath(),r.arc(a+Math.cos(f)*d,o+Math.sin(f)*d,u,0,Math.PI*2),r.fill(),t()<.4&&(r.save(),r.translate(a,o),r.rotate(f),r.fillRect(n*.1,-u*.5,d-n*.1,u),r.restore())}let l=r.createRadialGradient(a,o,0,a,o,n*.2);return l.addColorStop(0,`rgba(${e[0]*.5|0},${e[1]*.5|0},${e[2]*.5|0},${i})`),l.addColorStop(1,"rgba(0,0,0,0)"),r.globalCompositeOperation="source-atop",r.fillStyle=l,r.fillRect(0,0,n,n),s}function wi(n,t="rgba(255,255,255,1)",e="rgba(255,255,255,0)",i=0){let s=Pe(n,n),r=s.getContext("2d"),a=r.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return a.addColorStop(i,t),a.addColorStop(1,e),r.fillStyle=a,r.fillRect(0,0,n,n),s}function Ep(n,t){let e=Ze(n,n,4,4,t),i=Pe(n,n),s=i.getContext("2d"),r=s.createImageData(n,n),a=r.data;for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=c/n-.5,h=o/n-.5,f=Math.sqrt(l*l+h*h)*2,d=Ir((1-f)*1.4)*(.45+e[o*n+c]*.8),u=(o*n+c)*4;a[u]=a[u+1]=a[u+2]=255,a[u+3]=Ir(d)*255}return s.putImageData(r,0,0),i}function Sp(n){let t=Pe(n,n),e=t.getContext("2d");e.drawImage(wi(n,"rgba(255,255,255,1)","rgba(255,200,120,0)",.05),0,0),e.translate(n/2,n/2),e.globalCompositeOperation="lighter";for(let i=0;i<6;i++){e.rotate(Math.PI/3+i%2*.2);let s=e.createLinearGradient(0,0,n/2,0);s.addColorStop(0,"rgba(255,230,180,.9)"),s.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=s,e.beginPath(),e.moveTo(0,-n*.03),e.lineTo(n/2,0),e.lineTo(0,n*.03),e.fill()}return t}function Tp(n,t){let e=Pe(n,n),i=e.getContext("2d"),s=Ze(n,n,8,4,t),r=i.createImageData(n,n),a=r.data;for(let o=0;o<n*n;o++){let c=.75+s[o]*.4;a[o*4]=70*c,a[o*4+1]=80*c,a[o*4+2]=46*c,a[o*4+3]=255}i.putImageData(r,0,0),i.strokeStyle="rgba(20,24,12,.8)",i.lineWidth=n*.035,i.strokeRect(n*.03,n*.03,n*.94,n*.94),i.beginPath(),i.moveTo(0,n/2),i.lineTo(n,n/2),i.lineWidth=n*.02,i.stroke();for(let o=0;o<8;o++){i.fillStyle=o%2?"#d9b21f":"#151515",i.beginPath();let c=o*n/8;i.moveTo(c,n*.82),i.lineTo(c+n/8,n*.82),i.lineTo(c+n/16,n*.93),i.lineTo(c-n/16,n*.93),i.fill()}return i.fillStyle="rgba(225,220,190,.85)",i.font=`900 ${n*.15}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.fillText("AMMO",n/2,n*.36),i.font=`700 ${n*.06}px monospace`,i.fillText("CAL 5.56 \xB7 12GA \xB7 9MM",n/2,n*.46),i.fillText("SUPPLY DROP // Q-06",n/2,n*.68),e}function wp(n,t){let e=Ze(n,n,6,5,t),i=Ze(n,n,10,3,t),s=new Float32Array(n*n),r=new Float32Array(n*n),a=new Float32Array(n*n);for(let o=0;o<n*n;o++){let c=Ki(.5,.85,e[o])*.45,l=Ki(.78,.86,i[o])*.7;s[o]=(1-c)*(1-l)+l*.42,r[o]=(1-c)*(1-l)+l*.2,a[o]=(1-c*1.1)*(1-l)+l*.08}return Lr(n,n,s,r,a)}function Lu(n,t,e,i="255,255,255"){let s=Pe(n,t),r=s.getContext("2d"),a=Ze(n,t,32,3,e),o=Ze(n,t,4,3,e),c=r.createImageData(n,t),l=c.data,[h,f,d]=i.split(",").map(Number);for(let u=0;u<n*t;u++){let m=Ki(.18,.42,a[u]*.55+o[u]*.45)*(.75+e()*.25);l[u*4]=h*.82,l[u*4+1]=f*.82,l[u*4+2]=d*.82,l[u*4+3]=m*215}return r.putImageData(c,0,0),s}function Ap(n,t){let e=Ze(n,n,3,5,t),i=Pe(n,n),s=i.getContext("2d"),r=s.createImageData(n,n),a=r.data;for(let o=0;o<n*n;o++)a[o*4]=a[o*4+1]=a[o*4+2]=255,a[o*4+3]=Ki(.35,.8,e[o])*255;return s.putImageData(r,0,0),i}function Rp(n,t=512,e=256){let i=Pe(t,e),s=i.getContext("2d");s.fillStyle="#c9a516",s.fillRect(0,0,t,e),s.fillStyle="#111",s.fillRect(t*.03,e*.06,t*.94,e*.88),s.fillStyle="#d8b61b",s.textAlign="center",s.font=`900 ${e*.26}px Impact, Arial Black, sans-serif`,s.fillText(n[0],t/2,e*.42),s.font=`700 ${e*.12}px Arial, sans-serif`,s.fillText(n[1],t/2,e*.66),s.font=`700 ${e*.09}px monospace`,s.fillStyle="#e0e0e0",s.fillText(n[2],t/2,e*.84);for(let r=0;r<400;r++)s.fillStyle=`rgba(0,0,0,${Math.random()*.25})`,s.fillRect(Math.random()*t,Math.random()*e,2+Math.random()*6,1+Math.random()*3);return i}function Cp(){let n=Pe(8,256),t=n.getContext("2d"),e=t.createLinearGradient(0,256,0,0);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,8,256),n}var He={x:29,z:19.5},Ur=7;function Pp(n,t,e){let i=Ss(1337),s=Math.min(e.low?4:8,t.capabilities.getMaxAnisotropy()),r=[],a=[],o=[],c=e.low?512:1024,l=e.low?256:512;{let V=new yr;V.background=new _t(329483);let O=(lt,K,j,at,ct)=>{let ot=new yt(new ae(ct,ct*.4,ct),new Be({color:lt}));ot.position.set(K,j,at),V.add(ot)};O(new _t(6,3.2,1.2),4,3,4,1.4),O(new _t(6,3.2,1.2),-5,3,-3,1.2),O(new _t(.25,.35,.6),0,9,0,12),O(new _t(2,.5,.2),-6,1,6,2);let G=new _r(t);n.environment=G.fromScene(V,.04).texture,n.environmentIntensity=.45,G.dispose()}let h=yp(c,i),f=new Lt({map:Ie(h.map,{srgb:!0,repeat:[16,16],aniso:s}),roughnessMap:Ie(h.roughnessMap,{repeat:[16,16],aniso:s}),normalMap:Ie(h.normalMap,{repeat:[16,16],aniso:s}),normalScale:new rt(1.2,1.2),roughness:1,metalness:0,envMapIntensity:1.4}),d=Mp(l,i,4),u=V=>new Lt({map:Ie(d.map,{srgb:!0,repeat:V,aniso:s}),roughnessMap:Ie(d.roughnessMap,{repeat:V,aniso:s}),normalMap:Ie(d.normalMap,{repeat:V,aniso:s}),roughness:1,envMapIntensity:.8}),m=Ie(wp(256,i),{srgb:!0,aniso:s}),x=(V,O=.55,G=.5)=>new Lt({color:V,roughness:O,metalness:G,map:m}),g=new Lt({color:1118481,roughness:.9}),p=new Lt({color:2237738,roughness:.5,metalness:.7}),y=new yt(new Ye(160,160),f);y.rotation.x=-Math.PI/2,y.receiveShadow=!0,n.add(y);let _=u([1,1]);for(let V of[-1,1])for(let O of[-1,1]){let K=new Ye(60,60),j=K.attributes.uv;for(let It=0;It<j.count;It++)j.setXY(It,j.getX(It)*60/6,j.getY(It)*60/6);let at=new yt(K,_);at.rotation.x=-Math.PI/2,at.position.set(V*(Ur+.3+60/2),.025,O*(Ur+.3+60/2)),at.receiveShadow=!0,n.add(at);let ct=u([8,.3]),ot=new yt(new ae(60+.3,.12,.3),ct);ot.position.set(V*(Ur+.15+60/2),.06,O*(Ur+.15)),ot.receiveShadow=!0,n.add(ot);let Tt=new yt(new ae(.3,.12,60+.3),ct);Tt.position.set(V*(Ur+.15),.06,O*(Ur+.15+60/2)),Tt.receiveShadow=!0,n.add(Tt)}let v=Ie(Lu(256,64,i),{srgb:!0,aniso:s}),P=Ie(Lu(256,64,i,"232,178,40"),{srgb:!0,aniso:s}),E=(V,O,G,lt,K,j)=>{let at=new yt(new Ye(lt,K),new Lt({map:V,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));at.rotation.set(-Math.PI/2,0,j),at.position.set(O,.012,G),at.receiveShadow=!0,n.add(at)};for(let V of[-1,1]){E(P,V*35,-.14,54,.12,0),E(P,V*35,.14,54,.12,0),E(P,-.14,V*35,54,.12,Math.PI/2),E(P,.14,V*35,54,.12,Math.PI/2);for(let O=0;O<9;O++){let G=10+O*5.5;E(v,V*G,3.5,2.6,.12,0),E(v,V*G,-3.5,2.6,.12,0),E(v,3.5,V*G,2.6,.12,Math.PI/2),E(v,-3.5,V*G,2.6,.12,Math.PI/2)}for(let O=-5;O<=5;O++)E(v,V*8.6,O*1.2,2.4,.55,0),E(v,O*1.2,V*8.6,2.4,.55,Math.PI/2);E(v,V*7.2,V*3.5,.35,6.4,0),E(v,-V*3.5,V*7.2,.35,6.4,Math.PI/2)}{let V=Pe(128,128),O=V.getContext("2d");O.fillStyle="#1c1d1f",O.beginPath(),O.arc(64,64,62,0,7),O.fill(),O.strokeStyle="#323438",O.lineWidth=5,O.beginPath(),O.arc(64,64,56,0,7),O.stroke(),O.lineWidth=3;for(let ct=-40;ct<=40;ct+=12)O.beginPath(),O.moveTo(64+ct,20),O.lineTo(64+ct,108),O.stroke();let G=new Lt({map:Ie(V,{srgb:!0}),transparent:!0,roughness:.45,metalness:.7,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1});for(let[ct,ot]of[[-3,9.5],[12,2.5],[-1.5,-21],[-16,-2]]){let Tt=new yt(new Ye(.9,.9),G);Tt.rotation.x=-Math.PI/2,Tt.position.set(ct,.014,ot),Tt.receiveShadow=!0,n.add(Tt)}let lt=(ct,ot,Tt,It,Yt,U,ht)=>{let J=new yt(new Ye(Yt,U),new Lt({map:Ie(Ti(128,i,ct,ot),{srgb:!0}),transparent:!0,roughness:ht,envMapIntensity:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));J.rotation.set(-Math.PI/2,0,i()*6),J.position.set(Tt,.016,It),J.receiveShadow=!0,n.add(J)};for(let[ct,ot]of[[-13,4.5],[15,-1.5],[5.5,-4.5],[-6,12],[20,4]])lt([12,12,14],.7,ct,ot,2.6,2.2,.45);for(let[ct,ot]of[[-4.5,6],[8,-10],[-18,-6.5],[17,16],[-22,14.5],[2,14]])lt([62,4,4],.85,ct,ot,1.8+i()*1.5,1.5+i(),.5);let K=Pe(64,512),j=K.getContext("2d");for(let ct=0;ct<512;ct++)j.fillStyle=`rgba(5,5,5,${(.25+Math.random()*.35)*Math.sin(ct/512*Math.PI)})`,j.fillRect(8+Math.random()*3,ct,14,1),j.fillRect(42+Math.random()*3,ct,14,1);let at=new Lt({map:Ie(K,{srgb:!0}),transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let[ct,ot,Tt,It]of[[-10,1.5,1.2,9],[11,-4,-.4,7],[2,-9,.5,8]]){let Yt=new yt(new Ye(1.8,It),at);Yt.rotation.set(-Math.PI/2,0,Tt),Yt.position.set(ct,.015,ot),n.add(Yt)}}let A=[{wall:[128,62,48],brick:!0,trim:"#9c9182",lit:.16,pipe:!0},{wall:[150,140,122],brick:!1,trim:"#5a5650",lit:.12},{wall:[92,78,70],brick:!0,trim:"#7c756b",lit:.2},{wall:[110,118,120],brick:!1,trim:"#3b3e40",lit:.1,pipe:!0}].map((V,O)=>{let G=bp(e.low?256:512,Ss(90+O),V);return new Lt({map:Ie(G.map,{srgb:!0,aniso:s}),emissiveMap:Ie(G.emissiveMap,{srgb:!0,aniso:s}),emissive:new _t(1.6,1.4,1.2),roughnessMap:Ie(G.roughnessMap,{aniso:s}),normalMap:Ie(G.normalMap,{aniso:s}),roughness:1,metalness:.05,envMapIntensity:1.2})}),M=new Lt({color:1908514,roughness:.95,map:m}),b=u([4,.5]);function I(V,O,G,lt,K,j){let at=new ae(G,K,lt),ct=at.attributes.uv,ot=[[lt,K],[lt,K],[G,lt],[G,lt],[G,K],[G,K]];for(let ht=0;ht<6;ht++)for(let J=0;J<4;J++){let nt=ht*4+J;ct.setXY(nt,ct.getX(nt)*ot[ht][0]/12,ct.getY(nt)*ot[ht][1]/7)}let Tt=A[j%A.length],It=new yt(at,[Tt,Tt,M,M,Tt,Tt]);It.position.set(V,K/2,O),It.castShadow=!0,It.receiveShadow=!0,n.add(It);let Yt=new yt(new ae(G+.25,1.1,lt+.25),b);Yt.position.set(V,.55,O),Yt.receiveShadow=!0,n.add(Yt);let U=new yt(new ae(G+.3,.6,lt+.3),M);if(U.position.set(V,K+.3,O),n.add(U),i()<.7){let ht=new yt(new Ce(1.2,1.2,2.2,12),x(4866102,.8,.3));ht.position.set(V+(i()-.5)*G*.5,K+1.7,O+(i()-.5)*lt*.5),ht.castShadow=!0,n.add(ht)}a.push({minX:V-G/2-.4,maxX:V+G/2+.4,minZ:O-lt/2-.4,maxZ:O+lt/2+.4})}let F=0;for(let V of[-1,1])for(let O of[-1,1])I(V*21,O*31,24,18,14+i()*14,F++),I(V*43,O*23,20,30,16+i()*16,F++),I(V*43,O*50,20,22,20+i()*12,F++),I(V*21,O*52,24,22,18+i()*14,F++);I(0,-78,40,14,26,1),I(0,78,40,14,22,2),I(-80,0,14,40,24,3),I(80,0,14,40,20,0);let N=[],B=new Lt({color:2829873,roughness:.5,metalness:.8}),q=new Be({color:new _t(9,5.2,2.2)}),X=Ie(wi(128,"rgba(255,190,110,.9)","rgba(255,140,60,0)"),{});[[-8.4,-8.4],[8.4,8.4],[8.4,-8.4],[-8.4,8.4]].forEach(([V,O],G)=>{let lt=new qe;lt.position.set(V,0,O),n.add(lt);let K=new yt(new Ce(.09,.14,7,10),B);K.position.y=3.5,K.castShadow=!0,lt.add(K);let j=Math.atan2(-O,-V),at=new yt(new ae(2.2,.08,.08),B);at.position.set(Math.cos(j)*1.05,6.9,Math.sin(j)*1.05),at.rotation.y=-j,lt.add(at);let ct=new yt(new ae(.7,.16,.32),B);ct.position.set(Math.cos(j)*2.1,6.85,Math.sin(j)*2.1),ct.rotation.y=-j,lt.add(ct);let ot=new yt(new ae(.5,.04,.22),q.clone());ot.position.copy(ct.position),ot.position.y-=.1,ot.rotation.y=-j,lt.add(ot);let Tt=new Ei(new oi({map:X,blending:Je,depthWrite:!1,transparent:!0,opacity:.55}));Tt.scale.set(3.4,3.4,1),Tt.position.copy(ot.position),lt.add(Tt);let It=V+Math.cos(j)*2.1,Yt=O+Math.sin(j)*2.1,U={bulb:ot,halo:Tt,light:null,base:1,flicker:G===2,t:0};if(!e.low||G<2){let ht=new Tr(16754784,75,24,.95,.7,2);ht.position.set(It,6.7,Yt),ht.target.position.set(It+Math.cos(j)*1.5,0,Yt+Math.sin(j)*1.5),ht.castShadow=!1,ht.castShadow&&(ht.shadow.mapSize.set(1024,1024),ht.shadow.bias=-6e-4,ht.shadow.camera.near=1,ht.shadow.camera.far=20),n.add(ht,ht.target),U.light=ht}N.push(U),r.push({x:V,z:O,r:.3})}),o.push((V,O)=>{for(let G of N)G.flicker&&(G.t-=O,G.t<=0&&(G.base=Math.random()<.35?Math.random()*.2:1,G.t=G.base<.5?.04+Math.random()*.12:.2+Math.random()*2.4),G.light&&(G.light.intensity=75*G.base),G.bulb.material.color.setRGB(9*G.base+.1,5.2*G.base+.05,2.2*G.base),G.halo.material.opacity=.55*G.base)});function Z(V,O,G,lt,K={}){let j=new qe,at=K.burnt?new Lt({color:855051,roughness:.95,metalness:.3,map:m}):x(V,.45,.55),ct=new _s;ct.moveTo(-2.2,.32),ct.lineTo(2.15,.32),ct.quadraticCurveTo(2.32,.34,2.3,.62),ct.lineTo(2.2,.86),ct.lineTo(1.25,.98),ct.lineTo(-1.95,1.02),ct.lineTo(-2.25,.9),ct.lineTo(-2.25,.45),ct.lineTo(-2.2,.32);let ot=new yt(new br(ct,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}),at);ot.position.z=-.85,ot.castShadow=ot.receiveShadow=!0,j.add(ot);let Tt=new _s;Tt.moveTo(1.2,.98),Tt.lineTo(.55,1.5),Tt.lineTo(-1.05,1.52),Tt.lineTo(-1.75,1.02),Tt.lineTo(1.2,.98);let It=new Lt({color:658704,roughness:.18,metalness:.5,envMapIntensity:1});K.broken&&It.color.set(131586);let Yt=new yt(new br(Tt,{depth:1.46,bevelEnabled:!0,bevelSize:.05,bevelThickness:.04,bevelSegments:2}),It);Yt.position.z=-.73,Yt.castShadow=!0,j.add(Yt);let U=new yt(new ae(1.5,.06,1.5),at);U.position.set(-.25,1.55,0),U.castShadow=!0,j.add(U);let ht=new ae(.08,.55,1.52);for(let $t of[.85,-1.4]){let Ue=new yt(ht,at);Ue.position.set($t,1.25,0),Ue.rotation.z=$t>0?-.75:.6,j.add(Ue)}let J=new Ce(.36,.36,.26,18),nt=new Ce(.2,.2,.27,10),wt=new Lt({color:9080208,roughness:.35,metalness:.9});for(let $t of[1.38,-1.38])for(let Ue of[.82,-.82]){let Ge=new yt(J,g);Ge.rotation.x=Math.PI/2,Ge.position.set($t,.36,Ue),Ge.castShadow=!0,j.add(Ge);let Bs=new yt(nt,wt);Bs.rotation.x=Math.PI/2,Bs.position.copy(Ge.position),j.add(Bs)}let Et=new Lt({color:K.lights?16773580:4867904,emissive:new _t(K.lights?3:0,K.lights?2.6:0,K.lights?1.8:0),roughness:.5,envMapIntensity:.3}),Zt=new Lt({color:5570560,emissive:new _t(K.lights?2.2:.3,0,0),roughness:.3});for(let $t of[-.6,.6]){let Ue=new yt(new ae(.05,.14,.32),$t>0||!K.broken?Et:p);Ue.position.set(2.33,.72,$t),j.add(Ue);let Ge=new yt(new ae(.05,.14,.3),Zt);Ge.position.set(-2.32,.78,$t),j.add(Ge)}let ge=new yt(new ae(.12,.18,1.75),p);ge.position.set(2.36,.42,0),j.add(ge);let Fe=ge.clone();Fe.position.x=-2.32,j.add(Fe),j.position.set(O,0,G),j.rotation.y=lt,K.tilt&&(j.rotation.z=K.tilt),n.add(j);for(let $t of[-1.15,1.15])r.push({x:O+Math.cos(-lt)*$t,z:G+Math.sin(-lt)*$t,r:1.2});return j}Z(5968916,-14,2.8,.35,{broken:!0,tilt:.03}),Z(2372156,15.5,-3.2,2.7),Z(7301724,-3.5,-14.5,1.45,{broken:!0}),Z(1710620,22,14.8,-.2),Z(3820074,-24,-8,-1.2,{broken:!0}),Z(1381653,4.5,-5.5,.75,{broken:!0,burnt:!0,tilt:-.04}),Z(2899543,-9.5,-15.5,2.9),Z(7151391,25,10.5,1.65,{broken:!0});let mt=Z(14211288,9.5,12.4,-2.55,{lights:!0}),bt=new yt(new ae(2.4,.3,1.78),new Lt({color:791600,roughness:.5,metalness:.4}));bt.position.set(-.1,.62,0),mt.add(bt);let St=new Lt({color:3342336,emissive:new _t(0,0,0)}),Gt=new Lt({color:2099,emissive:new _t(0,0,0)}),re=new yt(new ae(.28,.12,.55),St);re.position.set(-.25,1.64,.3),mt.add(re);let et=new yt(new ae(.28,.12,.55),Gt);et.position.set(-.25,1.64,-.3),mt.add(et);let pt=new Si(16711680,0,14,1.8);pt.position.set(9.5,2.2,12.4),n.add(pt),o.push(V=>{let O=V*2.4%1,G=O<.5,lt=Math.sin(V*40)>0?1:.25;St.emissive.setRGB(G?14*lt:0,0,0),Gt.emissive.setRGB(0,G?0:1.2*lt,G?0:14*lt),pt.color.set(G?16715792:1589503),pt.intensity=22*lt});let At=new _s;At.moveTo(-.32,0),At.lineTo(.32,0),At.lineTo(.3,.12),At.lineTo(.12,.32),At.lineTo(.1,.82),At.lineTo(-.1,.82),At.lineTo(-.12,.32),At.lineTo(-.3,.12);let xt=new br(At,{depth:3,bevelEnabled:!1});xt.translate(0,0,-1.5);let kt=u([.5,.5]),Vt=new Lt({color:11740702,roughness:.7,map:m});function zt(V,O,G){let lt=new qe,K=new yt(xt,kt);K.castShadow=K.receiveShadow=!0,lt.add(K);let j=new yt(new ae(.205,.12,2.6),Vt);j.position.y=.62,lt.add(j),lt.position.set(V,0,O),lt.rotation.y=G,n.add(lt);for(let at of[-1,0,1])r.push({x:V+Math.sin(G)*at,z:O+Math.cos(G)*at,r:.45})}zt(-21,-11,.1),zt(-17.8,-11.4,-.05),zt(20,-12.5,1.2),zt(-6,17.5,1.6),zt(-2.7,17.3,1.5),zt(26.5,3,.05),zt(-27,9,-.1);let ie=new Xn(1,10,7),it=new Lt({color:9075285,roughness:.95,map:m}),ft=new Zi(ie,it,60);ft.castShadow=ft.receiveShadow=!0;let L=new Re,Dt=0,dt=[19,10];for(let V=0;V<3;V++)for(let O=0;O<14&&Dt<60;O++){let G=-Math.PI*.9+O*(Math.PI*.85/13)+V%2*.03,lt=2.6-V*.05;L.position.set(dt[0]+Math.cos(G)*lt,.14+V*.24,dt[1]+Math.sin(G)*lt),L.rotation.set(0,-G+(i()-.5)*.2,(i()-.5)*.1),L.scale.set(.3,.14,.52),L.updateMatrix(),ft.setMatrixAt(Dt++,L.matrix),V===0&&O%2===0&&r.push({x:L.position.x,z:L.position.z,r:.5})}ft.count=Dt,n.add(ft);{let V=Ie(Rp(["QUARANTINE","SECTOR 06 \u2014 NO ENTRY","MILITARY CORDON // SHOOT ON SIGHT"]),{srgb:!0,aniso:s}),O=new yt(new Ye(3.2,1.6),new Lt({map:V,roughness:.7,emissive:16777215,emissiveMap:V,emissiveIntensity:.08}));O.position.set(-14,2.1,-19.2),O.castShadow=!0,n.add(O);for(let G of[-1.4,1.4]){let lt=new yt(new Ce(.05,.05,2.9),B);lt.position.set(-14+G,1.45,-19.25),n.add(lt)}r.push({x:-14,z:-19.2,r:1.6})}{let V=new qe,O=x(3099187,.7,.4),G=new yt(new ae(2.2,1.2,1.3),O);G.position.y=.75,G.castShadow=G.receiveShadow=!0,V.add(G);let lt=new yt(new ae(2.25,.06,1.35),x(1911327,.6,.5));lt.position.set(0,1.55,-.5),lt.rotation.x=-.9,V.add(lt);for(let K of[-.9,.9])for(let j of[-.5,.5]){let at=new yt(new Ce(.08,.08,.08,8),g);at.rotation.x=Math.PI/2,at.position.set(K,.1,j),V.add(at)}V.position.set(-26,0,16.2),V.rotation.y=.15,n.add(V),r.push({x:-26.5,z:16.2,r:1},{x:-25.5,z:16.2,r:1})}{let V=new Zi(new nl(1,0),u([.3,.3]),160);V.castShadow=V.receiveShadow=!0;for(let at=0;at<160;at++){let ct=i()<.5,ot=(i()-.5)*60,Tt=(i()-.5)*40;ct&&(i()<.5?Tt=Math.sign(Tt||1)*(19+i()*3):ot=Math.sign(ot||1)*(29+i()*3));let It=.06+i()*(i()<.1?.3:.12);L.position.set(ot,It*.5,Tt),L.rotation.set(i()*3,i()*3,i()*3),L.scale.set(It,It*.7,It*1.2),L.updateMatrix(),V.setMatrixAt(at,L.matrix)}n.add(V);let O=new Lt({color:12104354,roughness:.9,side:pn}),G=new Zi(new Ye(.3,.22),O,90);G.receiveShadow=!0;for(let at=0;at<90;at++)L.position.set((i()-.5)*64,.03,(i()-.5)*44),L.rotation.set(-Math.PI/2+(i()-.5)*.2,0,i()*6),L.scale.setScalar(.6+i()),L.updateMatrix(),G.setMatrixAt(at,L.matrix),G.setColorAt(at,new _t().setHSL(.1,.1,.35+i()*.4));n.add(G);let lt=new Zi(new il(1,1),new Lt({color:789518,roughness:.25,metalness:.1}),26);lt.castShadow=!0;let K=0;for(let at=0;at<26;at++){let ct=at%4,ot=i()-.5,Tt=ct<2?ot*56:(ct===2?-1:1)*(28.5+i()),It=ct<2?(ct===0?-1:1)*(18.8+i()):ot*36;Math.abs(Tt)<8||Math.abs(It)<8||(L.position.set(Tt,.3,It),L.rotation.set(i(),i()*6,i()),L.scale.set(.42+i()*.2,.32+i()*.15,.38),L.updateMatrix(),lt.setMatrixAt(K++,L.matrix))}lt.count=K,n.add(lt);let j=new Zi(new Ms(.34,.13,8,16),g,6);j.castShadow=!0,[[-12,-17],[25.5,-16],[-28,1],[5,18.6],[27,17],[-19,18]].forEach(([at,ct],ot)=>{L.position.set(at,.13,ct),L.rotation.set(Math.PI/2,0,i()*3),L.scale.setScalar(1),L.updateMatrix(),j.setMatrixAt(ot,L.matrix)}),n.add(j)}let Rt=[],vt=x(5913122,.8,.5);for(let[V,O]of[[-19,12.5],[23,-15],[-25,-17]]){let G=new yt(new Ce(.32,.3,.9,16,1,!0),vt);G.position.set(V,.45,O),G.castShadow=!0,n.add(G);let lt=new yt(new Ms(.32,.025,6,18),vt);lt.rotation.x=Math.PI/2,lt.position.set(V,.3,O),n.add(lt);let K=lt.clone();K.position.y=.65,n.add(K);let j=new yt(new Mr(.28,14),new Be({color:new _t(6,1.6,.3)}));j.rotation.x=-Math.PI/2,j.position.set(V,.82,O),n.add(j);let at=null;(!e.low||Rt.length<2)&&(at=new Si(16742958,40,16,1.7),at.position.set(V,1.6,O),at.castShadow=!1,at.castShadow&&(at.shadow.mapSize.set(512,512),at.shadow.bias=-.002),n.add(at)),Rt.push({x:V,y:.9,z:O,light:at,seed:i()*100}),r.push({x:V,z:O,r:.45})}o.push(V=>{for(let O of Rt)O.light&&(O.light.intensity=34+Math.sin(V*13+O.seed)*6+Math.sin(V*29+O.seed*2)*5+(Math.random()-.5)*8)});let Ht=Ie(Ap(256,i),{}),Pt=[];for(let V=0;V<(e.low?3:6);V++){let O=new yt(new Ye(70,50),new Be({map:Ht.clone(),color:8425640,transparent:!0,opacity:.07,depthWrite:!1,fog:!0}));O.material.map.repeat.set(1.5,1.2),O.rotation.x=-Math.PI/2,O.position.y=.35+V*.45,n.add(O),Pt.push({m:O,sx:(i()-.5)*.012,sz:(i()-.5)*.01})}o.push((V,O)=>{for(let G of Pt)G.m.material.map.offset.x+=G.sx*O,G.m.material.map.offset.y+=G.sz*O});let C=e.low?1200:4200,S=new ve,W=new Float32Array(C*6),Q=new Float32Array(C*2);for(let V=0;V<C;V++){let O=(i()-.5)*60,G=i()*18,lt=(i()-.5)*46;W.set([O,G,lt,O,G,lt],V*6),Q[V*2]=0,Q[V*2+1]=1}S.setAttribute("position",new Te(W,3)),S.setAttribute("tip",new Te(Q,1));let st=new we({uniforms:{uTime:{value:0},uCenter:{value:new D}},vertexShader:`attribute float tip; uniform float uTime; uniform vec3 uCenter; varying float vA;
      void main(){ vec3 p=position; p.y=mod(p.y-uTime*17.0,18.0); p.x=uCenter.x+mod(p.x-uCenter.x+30.0,60.0)-30.0-p.y*0.12; p.z=uCenter.z+mod(p.z-uCenter.z+23.0,46.0)-23.0;
      p.y+=tip*0.55; p.x+=tip*0.07; vA=tip*0.8+0.2; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,fragmentShader:"varying float vA; void main(){ gl_FragColor=vec4(0.62,0.7,0.82,0.16*vA);}",transparent:!0,depthWrite:!1}),tt=new Yo(S,st);return tt.frustumCulled=!1,n.add(tt),{circles:r,boxes:a,fires:Rt,rainMat:st,update(V,O,G){st.uniforms.uTime.value=V,G&&st.uniforms.uCenter.value.copy(G);for(let lt of o)lt(V,O)}}}var Ai=new Map;function Ts(n,t){let e="c"+n+"_"+t;return Ai.has(e)||Ai.set(e,new jo(n,t,4,10)),Ai.get(e)}function ws(n,t=14,e=10){let i="s"+n+"_"+t;return Ai.has(i)||Ai.set(i,new Xn(n,t,e)),Ai.get(i)}function Qe(n,t,e){let i="b"+n+"_"+t+"_"+e;return Ai.has(i)||Ai.set(i,new ae(n,t,e)),Ai.get(i)}function xn(n,t,e,i){let s=new qe;return s.position.set(t,e,i),n.add(s),s}function te(n,t,e,i=0,s=0,r=0,a=!0){let o=new yt(t,e);return o.position.set(i,s,r),o.castShadow=a,o.receiveShadow=!1,n.add(o),o}function Ip(n){let t=Ss(4242),e=n.low?128:256,i=u=>Ie(u,{srgb:!0,aniso:4}),r=[[.55,.58,.47],[.5,.47,.44],[.62,.6,.55],[.42,.46,.38]].map(u=>i(Dr(e,t,u,!1))),a=i(Dr(e,t,[.62,.66,.3],!0)),o=[i(Yn(e,t,[.75,.72,.66],.9)),i(Yn(e,t,[.25,.32,.45],.6)),i(Yn(e,t,[.5,.14,.12],.5,"plaid")),i(Yn(e,t,[.32,.35,.22],.7)),i(Yn(e,t,[.12,.12,.13],.4)),i(Yn(e,t,[.55,.5,.42],.8))],c=[i(Yn(e,t,[.18,.24,.38],.3,"denim")),i(Yn(e,t,[.42,.38,.28],.4)),i(Yn(e,t,[.1,.1,.11],.2))],l=i(Yn(e,t,[.34,.38,.26],0,"camo")),h=i(Dr(e,t,[.5,.44,.47],!1)),f=i(Dr(e,t,[.42,.3,.3],!0)),d=i(Dr(e,t,[.7,.68,.64],!1));return{skins:r,spitSkin:a,bruteSkin:h,bossSkin:f,runnerSkin:d,shirts:o,pants:c,camo:l,rand:t}}function Lp(n){let t=new qe,e=xn(t,0,0,0),i=xn(e,0,.96,0),s=te(i,Ts(.14,.18),n.pants);s.rotation.z=Math.PI/2;let r=xn(i,0,.06,0),a=te(r,Ts(.19,.32),n.shirt,0,.3,0);a.scale.set(1.18,1,.72);let o=xn(r,0,.6,0);te(o,Ts(.055,.06),n.skin,0,.03,0);let c=xn(o,0,.1,0);te(c,ws(.125),n.skin,0,.1,0).scale.set(.92,1.1,1);let h=te(c,Qe(.15,.06,.12),n.skin,0,0,.035),f=[];for(let u of[-1,1])f.push(te(c,ws(.019,8,6),n.eye,u*.045,.12,.108,!1));let d={root:t,body:e,hips:i,spine:r,torso:a,neck:o,head:c,jaw:h,eyes:f};for(let[u,m]of[[-1,"L"],[1,"R"]]){let x=xn(r,u*.27,.5,0);x.rotation.order="YXZ",te(x,Ts(.058,.2),n.sleeves?n.shirt:n.skin,0,-.15,0);let g=xn(x,0,-.3,0);te(g,Ts(.05,.2),n.forearm||n.skin,0,-.14,0);let p=te(g,ws(.055,8,6),n.hands||n.skin,0,-.3,0);p.scale.set(1,1.3,.7);let y=xn(i,u*.11,-.04,0);te(y,Ts(.08,.3),n.pants,0,-.22,0);let _=xn(y,0,-.44,0);te(_,Ts(.064,.3),n.pants,0,-.21,0),te(_,Qe(.11,.08,.26),n.shoes,0,-.44,.05),d["sh"+m]=x,d["el"+m]=g,d["hip"+m]=y,d["kn"+m]=_,d["hand"+m]=p}return d}function Dp(n,t){let e=t.rand,i=n==="ranged",s=n==="runner",r=n==="boss",a=n==="brute"||r,o=i?t.spitSkin:r?t.bossSkin:a?t.bruteSkin:s?t.runnerSkin:t.skins[e()*t.skins.length|0],c=new Lt({map:o,roughness:.72,metalness:0,emissive:0}),l=n==="brute"?new Lt({color:1778739,roughness:.55,metalness:.25,emissive:0}):r?new Lt({map:o,roughness:.7,emissive:0}):new Lt({map:t.shirts[e()*t.shirts.length|0],roughness:.95,emissive:0}),h=new Lt({map:t.pants[a?2:e()*t.pants.length|0],roughness:.95}),f=new Lt({color:1709586,roughness:.8}),d=i?new _t(.9,2.6,.25):s?new _t(3.2,.35,.2):a?new _t(3.4,1.3,.2):new _t(2.2,1.9,1.1),u=new Be({color:d}),m=Lp({skin:c,shirt:l,pants:h,shoes:f,eye:u,sleeves:n==="brute"||!a&&e()<.5});if(m.mats={skin:c,shirt:l},i){te(m.spine,ws(.27,16,12),c,0,.2,.1).scale.set(1.1,1,1.05);let g=new Lt({color:7311138,emissive:new _t(.18,.5,.03),roughness:.3});m.mats.sac=g;for(let p=0;p<7;p++){let y=e()*Math.PI*1.4-.7,_=.05+e()*.32;te(m.spine,ws(.025+e()*.03,8,6),g,Math.sin(y)*.27,_,.1+Math.cos(y)*.25,!1)}m.torso.scale.set(1.25,1.05,.85),m.jaw.position.y=-.035,m.jaw.rotation.x=.35}if(s){m.torso.scale.set(1.02,1,.6);for(let x of["hipL","hipR"])m[x].scale.set(.85,1.04,.85)}if(a){m.torso.scale.set(1.6,1.12,1.08),m.shL.position.x=-.37,m.shR.position.x=.37,m.shL.scale.set(1.55,1.12,1.55),m.shR.scale.set(1.55,1.12,1.55),m.hipL.scale.set(1.35,1,1.35),m.hipR.scale.set(1.35,1,1.35),m.head.scale.setScalar(.92);let x=new Lt({color:13615784,roughness:.55}),g=new tl(.045,.2,6);for(let p=0;p<(r?9:4);p++){let y=new yt(g,x);y.position.set((e()-.5)*.35,.2+e()*.4,-.2),y.rotation.x=-1.1-e()*.4,y.rotation.z=(e()-.5)*.8,y.castShadow=!0,m.spine.add(y)}if(n==="brute"){let p=new Lt({color:1053983,roughness:.35,metalness:.6});te(m.spine,Qe(.62,.42,.4),p,0,.34,.02),te(m.head,new Xn(.15,14,9,0,Math.PI*2,0,Math.PI/1.8),p,0,.13,0).scale.set(1,1,1.1);let _=te(m.head,Qe(.26,.1,.04),new Lt({color:791576,roughness:.05,metalness:.3,transparent:!0,opacity:.55,envMapIntensity:2}),0,.12,.14,!1);_.rotation.x=-.15;let v=Pe(128,32),P=v.getContext("2d");P.fillStyle="#e8e2c8",P.font="bold 22px Arial",P.textAlign="center",P.fillText("POLICE",64,24);let E=new yt(new Ye(.36,.09),new Lt({map:new nn(v),transparent:!0,roughness:.8}));E.position.set(0,.4,-.205),E.rotation.y=Math.PI,m.spine.add(E)}if(r){let p=new Lt({color:3803650,emissive:new _t(.9,.2,.03),roughness:.4});m.mats.sac=p;for(let y=0;y<16;y++){let _=[m.spine,m.spine,m.shL,m.shR,m.hipL][y%5],v=new yt(ws(.018+e()*.025,8,6),p);v.position.set((e()-.5)*.4,_===m.spine?.05+e()*.5:-.05-e()*.3,(e()-.5)*.3+(_===m.spine?.12:0)),_.add(v)}m.jaw.scale.set(1.3,1.5,1.2),m.jaw.position.y=-.04}}if(!a&&e()<.6){let x=new Lt({color:new _t().setHSL(.08,.3,.06+e()*.1),roughness:.95});te(m.head,ws(.128,12,8),x,0,.13,-.015).scale.set(.95,.75,1)}return m.root.scale.setScalar(r?1.95:a?1.32:i?1.06:s?.94+e()*.06:.93+e()*.14),m.baseScale=m.root.scale.x,m.style={lean:i?.42:s?.55:a?.25:.18+e()*.25,tilt:a?0:(e()-.5)*.5,limp:s||a?0:e()<.4?e()<.5?-1:1:0,armDrop:s||a?null:e()<.25?e()<.5?"L":"R":null,seed:e()*100,gait:.85+e()*.3},m}function Up(n){let t=new Lt({map:n.camo,roughness:.9}),e=new Lt({color:12159594,roughness:.6}),i=new Lt({color:1776670,roughness:.7}),s=new Lt({color:1380879,roughness:.6}),r=new Be({color:1118481}),a=Lp({skin:e,shirt:t,pants:t,shoes:s,eye:r,sleeves:!0,forearm:t,hands:i}),o=new Lt({color:2764068,roughness:.75,metalness:.1});te(a.spine,Qe(.46,.4,.3),o,0,.32,.01).scale.set(1,1,1);for(let p=0;p<3;p++)te(a.spine,Qe(.1,.12,.07),o,-.13+p*.13,.24,.17);te(a.spine,Qe(.34,.42,.18),o,0,.32,-.22),te(a.head,new Xn(.15,16,10,0,Math.PI*2,0,Math.PI/1.9),new Lt({color:3817262,roughness:.65}),0,.12,-.01).scale.set(1,.95,1.1),te(a.head,Qe(.2,.05,.05),new Lt({color:657930,roughness:.1,metalness:.5}),0,.14,.12);let h=xn(a.spine,.1,.36,.22),f=new Lt({color:1842721,roughness:.38,metalness:.85}),d=new Lt({color:2368799,roughness:.7,metalness:.1}),u=new Lt({color:5912352,roughness:.6}),m={};{let p=xn(h,0,0,0);te(p,Qe(.07,.1,.62),f,0,0,.2),te(p,new Ce(.016,.016,.38,8),f,0,.02,.69).rotation.x=Math.PI/2,te(p,Qe(.05,.16,.07),d,0,-.11,.22),te(p,Qe(.06,.12,.26),d,0,-.02,-.2),te(p,new Ce(.03,.03,.16,10),f,0,.09,.2).rotation.x=Math.PI/2,p.userData.muzzle=.9,m.RIFLE=p}{let p=xn(h,0,0,0);te(p,Qe(.07,.11,.4),f,0,0,.12),te(p,new Ce(.018,.018,.16,8),f,0,.02,.4).rotation.x=Math.PI/2,te(p,Qe(.045,.24,.05),d,0,-.16,.16),te(p,Qe(.04,.04,.22),f,0,.02,-.16),p.userData.muzzle=.5,m.SMG=p}{let p=xn(h,0,0,0);te(p,new Ce(.026,.026,.75,10),f,0,.03,.35).rotation.x=Math.PI/2,te(p,new Ce(.02,.02,.55,8),f,0,-.03,.3).rotation.x=Math.PI/2,te(p,Qe(.06,.07,.22),u,0,-.03,.25),te(p,Qe(.07,.1,.2),f,0,0,-.02),te(p,Qe(.06,.13,.3),u,0,-.04,-.24),p.userData.muzzle=.74,m.SHOTGUN=p}let x=xn(h,0,-.02,.05);te(x,new Ce(.03,.025,.22,10),f,0,0,.06).rotation.x=Math.PI/2;let g=new yt(new Mr(.03,12),new Be({color:new _t(2.6,2.5,2.2)}));return g.position.z=.175,x.add(g),a.mats={skin:e,shirt:t},a.guns=m,a.gunMount=h,a.torch=x,a.style={lean:.05,tilt:0,limp:0,seed:0,gait:1},a}var Dn=(n,t,e)=>n+(t-n)*e;function Uu(n,t,e,i){let s=n.model,r=s.style,a=n.type,o=a==="ranged",c=a==="runner",l=a==="brute"||a==="boss",h=o?5.2:c?9.5:l?4.4:6.6;e&&(n.walk+=t*h*r.gait*(n.speedNorm||1));let f=n.walk,d=Math.sin(f),u=Math.cos(f),m=i+r.seed,x=c?.85:l?.42:.55,g=r.limp===-1?.25:x,p=r.limp===1?.25:x,y=e?1:.15;s.hipL.rotation.x=d*g*y,s.hipR.rotation.x=-d*p*y,s.knL.rotation.x=Math.max(0,-u)*(c?1.3:.9)*y+.08,s.knR.rotation.x=Math.max(0,u)*(c?1.3:.9)*y+.08,s.body.position.y=Math.abs(u)*(l?.08:.05)*y-(r.limp?Math.max(0,d*r.limp)*.05:0),s.body.rotation.z=d*(l?.1:.07)*y+r.tilt*.25+Math.sin(m*.9)*.03;let _=n.spitAnim||0,v=n.stagger||0,P=n.windup||0;if(s.spine.rotation.x=r.lean+Math.sin(f*.5)*.06*y+Math.sin(m*1.3)*.03-_*.55+(n.charging?.35:0)-v*1.1-P*.5,s.neck.rotation.set(.25-_*.5-P*.6+Math.sin(m*2.1)*.08,Math.sin(m*.7)*.2,r.tilt+Math.sin(m*1.7)*.1),s.jaw.rotation.x=(o?.3:.1)+Math.max(0,Math.sin(m*3.3))*.25+_*.5+P*.7,l){let T=-.4+d*.25*y;if(n.attack>0){let A=1-n.attack/.8;T=A<.55?Dn(-.4,-2.9,A/.55):Dn(-2.9,-.35,(A-.55)/.45)}s.shL.rotation.set(T,0,-.25-P*1.1),s.shR.rotation.set(n.attack>0?T:-.4-d*.25*y,0,.25+P*1.1),s.elL.rotation.x=-.35,s.elR.rotation.x=-.35}else if(c){let T=n.attack>0?Math.sin(n.attack*18)*.6:0;s.shL.rotation.set(n.attack>0?-1.4+T:d*.9*y-.25,.1,-.1),s.shR.rotation.set(n.attack>0?-1.3-T:-d*.9*y-.25,-.1,.1),s.elL.rotation.x=n.attack>0?-.2:-1.3,s.elR.rotation.x=n.attack>0?-.2:-1.3}else if(o)s.shL.rotation.set(-d*.35*y-_*.8,0,-.25),s.shR.rotation.set(d*.35*y-_*.8,0,.25),s.elL.rotation.x=-.4,s.elR.rotation.x=-.4;else{let T=n.attack>0?Math.sin(n.attack*18)*.6:0;s.shL.rotation.set(r.armDrop==="L"?.2+d*.2:-1.35+Math.sin(m*2.3)*.15+T,.12+T*.4,-.08),s.shR.rotation.set(r.armDrop==="R"?.2-d*.2:-1.25+Math.sin(m*2.6+1)*.15-T,-.12+T*.4,.08),s.elL.rotation.x=r.armDrop==="L"?-.1:-.25,s.elR.rotation.x=r.armDrop==="R"?-.1:-.3}s.mats.sac&&(s.mats.sac.emissiveIntensity=1+_*6+P*3+Math.sin(m*4)*.4);let E=Math.max(0,n.flash)*9;s.mats.skin.emissive.setRGB(E*.9,E*.15,E*.08),s.mats.shirt.emissive.setRGB(E*.5,E*.08,E*.05)}function Nu(n,t){let e=n.model;n.deadT+=t;let i=Math.min(1,n.deadT/.65),s=i<1?i*i*(3-2*i):1,r=i>=1?Math.max(0,Math.sin((n.deadT-.65)*14)*Math.exp(-(n.deadT-.65)*9))*.12:0;return e.body.rotation.x=n.fallDir*(Math.PI/2-.06)*s-r*n.fallDir,e.body.position.y=.08*s,e.spine.rotation.x=Dn(e.spine.rotation.x,n.fallDir*-.15,t*6),e.shL.rotation.x=Dn(e.shL.rotation.x,n.fallDir>0?-2.6:.4,t*5),e.shR.rotation.x=Dn(e.shR.rotation.x,n.fallDir>0?-2.4:1.4,t*5),e.shL.rotation.z=Dn(e.shL.rotation.z,-.9,t*4),e.shR.rotation.z=Dn(e.shR.rotation.z,.7,t*4),e.knL.rotation.x=Dn(e.knL.rotation.x,.5,t*5),e.knR.rotation.x=Dn(e.knR.rotation.x,.1,t*5),e.neck.rotation.z=Dn(e.neck.rotation.z,.6,t*4),e.mats.skin.emissive.setRGB(0,0,0),e.mats.shirt.emissive.setRGB(0,0,0),e.mats.sac&&(e.mats.sac.emissiveIntensity=Math.max(0,1-n.deadT*.5)),n.fly?(n.fvy-=18*t,e.root.position.x+=n.fvx*t,e.root.position.z+=n.fvz*t,e.root.position.y+=n.fvy*t,e.body.rotation.y+=n.fspin*t,e.root.position.y<=0&&(e.root.position.y=0,n.fly=!1)):n.deadT>3.6&&(e.root.position.y-=t*.45),e.root.position.y<-.8*(e.baseScale||1)}function Fu(n){for(let t of["body","hips","spine","neck","shL","shR","elL","elR","hipL","hipR","knL","knR"])n[t].rotation.set(0,0,0);n.body.position.set(0,0,0),n.root.position.y=0,n.head.visible=!0}function Np(n,t,e,i){if(t.dead){Nu(t.deathAnim,e);return}let s=t.moveAmt>.1;t.walk+=e*9*t.moveAmt;let r=Math.sin(t.walk),a=Math.cos(t.walk),o=s?Math.cos(t.moveDir-t.angle):1,c=s?Math.sin(t.moveDir-t.angle):0,l=.6*t.moveAmt;n.hipL.rotation.set(r*l*o,0,r*l*c*.4),n.hipR.rotation.set(-r*l*o,0,-r*l*c*.4),n.knL.rotation.x=Math.max(0,-a)*1*t.moveAmt+.05,n.knR.rotation.x=Math.max(0,a)*1*t.moveAmt+.05,n.body.position.y=Math.abs(a)*.05*t.moveAmt;let h=Math.sin(i*2.2)*.015;n.spine.rotation.x=.06+h-t.recoil*.25,n.spine.rotation.y=0,n.neck.rotation.set(-.05,0,0);let f=!!t.weapon;for(let d in n.guns)n.guns[d].visible=t.weapon===d;if(n.gunMount.position.z=.22-t.recoil*.09,n.torch.position.set(f?.06:0,f?-.04:0,f?.02:.05),n.shR.rotation.set(-1.15,-.1,0),n.elR.rotation.x=-.5,f?(n.shL.rotation.set(-1.25-t.recoil*.2,.55,0),n.elL.rotation.x=-.45,n.shR.rotation.set(-1-t.recoil*.2,-.12,0),n.elR.rotation.x=-.9):(n.shL.rotation.set(-r*.5*t.moveAmt+.05,0,-.08),n.elL.rotation.x=-.25),n.hips.rotation.x=0,t.shoveT>0){let d=t.shoveT/.3;n.shL.rotation.set(-1.55,.3,0),n.shR.rotation.set(-1.55,-.3,0),n.elL.rotation.x=n.elR.rotation.x=-1.3*d,n.spine.rotation.x=.3*(1-d)}if(t.throwT>0){let d=1-t.throwT/.4;n.shR.rotation.set(Dn(-2.9,-.8,d),-.2,.2),n.elR.rotation.x=-.4*(1-d),n.spine.rotation.x=Dn(-.2,.3,d)}if(t.rollT>0){let d=1-t.rollT/.42;n.hips.rotation.x=d*Math.PI*2,n.body.position.y=-Math.sin(d*Math.PI)*.45,n.knL.rotation.x=n.knR.rotation.x=1.9,n.hipL.rotation.x=n.hipR.rotation.x=-1.4,n.shL.rotation.set(-2,0,0),n.shR.rotation.set(-2,0,0),n.elL.rotation.x=n.elR.rotation.x=-1.4}}function Fp(n){let t=new nn(n);return t.colorSpace=Oe,t}var Nr=class{constructor(t,e,i,s,r,a){this.max=e,this.additive=i;let o=new ve;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.alpha=new Float32Array(e),this.size=new Float32Array(e),this.rot=new Float32Array(e),o.setAttribute("position",new Te(this.pos,3).setUsage(Ar)),o.setAttribute("pcolor",new Te(this.col,3).setUsage(Ar)),o.setAttribute("alpha",new Te(this.alpha,1).setUsage(Ar)),o.setAttribute("size",new Te(this.size,1).setUsage(Ar)),o.setAttribute("rot",new Te(this.rot,1).setUsage(Ar)),this.geo=o,this.mat=new we({uniforms:{map:{value:Fp(s)},uScale:{value:600},fogColor:{value:r},fogDensity:{value:a},uAdd:{value:i?1:0}},vertexShader:`attribute vec3 pcolor; attribute float alpha; attribute float size; attribute float rot;
        uniform float uScale; varying vec3 vColor; varying float vAlpha; varying float vDepth; varying float vRot;
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv;
          gl_PointSize=size*uScale/max(0.1,-mv.z); vColor=pcolor; vAlpha=alpha; vDepth=-mv.z; vRot=rot; }`,fragmentShader:`uniform sampler2D map; uniform vec3 fogColor; uniform float fogDensity; uniform float uAdd;
        varying vec3 vColor; varying float vAlpha; varying float vDepth; varying float vRot;
        void main(){ vec2 uv=gl_PointCoord-0.5; float c=cos(vRot), s=sin(vRot); uv=mat2(c,-s,s,c)*uv+0.5;
          vec4 t=texture2D(map,uv); float a=t.a*vAlpha; if(a<0.004) discard;
          float f=1.0-exp(-fogDensity*fogDensity*vDepth*vDepth);
          vec3 col=vColor*t.rgb;
          if(uAdd>0.5) gl_FragColor=vec4(col*(1.0-f),a); else gl_FragColor=vec4(mix(col,fogColor,f),a); }`,transparent:!0,depthWrite:!1,blending:i?Je:Gi}),this.points=new Zo(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=i?3:2,t.add(this.points)}write(t,e){let i=0;for(let r=0;r<t.length&&i<this.max;r++){let a=t[r];if(a.layer!==e)continue;let o=1-a.life/a.maxLife,c=a.fadeIn?Math.min(1,o*6)*(1-o):1-o;this.pos[i*3]=a.x,this.pos[i*3+1]=a.y,this.pos[i*3+2]=a.z,this.col[i*3]=a.r,this.col[i*3+1]=a.g,this.col[i*3+2]=a.b,this.alpha[i]=a.a*c,this.size[i]=a.size+(a.grow||0)*o,this.rot[i]=a.rot,i++}let s=this.geo.attributes;s.position.needsUpdate=s.pcolor.needsUpdate=s.alpha.needsUpdate=s.size.needsUpdate=s.rot.needsUpdate=!0,this.geo.setDrawRange(0,i)}setScale(t){this.mat.uniforms.uScale.value=t}},yl=class{constructor(t,e,i){this.items=[],this.next=0,this.mats=e.map(r=>new Lt({map:Fp(r),transparent:!0,depthWrite:!1,roughness:.35,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.4}));let s=new Ye(1,1);for(let r=0;r<i;r++){let a=new yt(s,this.mats[0]);a.rotation.x=-Math.PI/2,a.visible=!1,a.receiveShadow=!0,a.renderOrder=1,t.add(a),this.items.push({m:a,t:0,size:1})}}add(t,e,i,s){let r=this.items[this.next];this.next=(this.next+1)%this.items.length,r.m.material=this.mats[s%this.mats.length],r.m.position.set(t,.035+this.next*4e-5,e),r.m.rotation.z=Math.random()*Math.PI*2,r.size=i,r.t=0,r.m.scale.setScalar(i*.3),r.m.visible=!0}update(t){for(let e of this.items)e.m.visible&&e.t<.3&&(e.t+=t,e.m.scale.setScalar(e.size*Math.min(1,.3+e.t*2.6)))}clear(){for(let t of this.items)t.m.visible=!1}};function Op(){let n=null,t=null,e=null,i=null,s=null,r=!0,a=null,o=1;function c(){if(n)return n.state==="suspended"&&n.resume(),!0;let P=window.AudioContext||window.webkitAudioContext;if(!P)return!1;n=new P;let E=n.createDynamicsCompressor();E.threshold.value=-14,E.ratio.value=4,E.attack.value=.003,E.release.value=.2,t=n.createGain(),t.gain.value=r?.8*o:0,t.connect(E),E.connect(n.destination),e=n.createGain(),e.connect(t);let T=n.sampleRate*2.4,A=n.createBuffer(2,T,n.sampleRate);for(let I=0;I<2;I++){let F=A.getChannelData(I);for(let N=0;N<T;N++){let B=N/T;F[N]=(Math.random()*2-1)*Math.pow(1-B,3.2)*(N<900?.2:1)}}let M=n.createConvolver();M.buffer=A,i=n.createGain(),i.gain.value=.32,i.connect(M),M.connect(t),s=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let b=s.getChannelData(0);for(let I=0;I<b.length;I++)b[I]=Math.random()*2-1;return x(),!0}let l=()=>n&&r&&n.state==="running";function h(P,E=0,T=.5){let A=n.createStereoPanner?n.createStereoPanner():null;if(A){if(A.pan.value=Math.max(-1,Math.min(1,E)),P.connect(A),A.connect(e),T){let M=n.createGain();M.gain.value=T,A.connect(M),M.connect(i)}}else P.connect(e),T&&P.connect(i)}function f(P,E,T,A,M){P.gain.setValueAtTime(1e-4,E),P.gain.exponentialRampToValueAtTime(Math.max(2e-4,A),E+T),P.gain.exponentialRampToValueAtTime(1e-4,E+T+M)}function d({dur:P,vol:E,type:T="lowpass",freq:A=1e3,q:M=.7,endFreq:b,delay:I=0,pan:F=0,wet:N=.4}){let B=n.currentTime+I,q=n.createBufferSource(),X=n.createBiquadFilter(),ut=n.createGain();q.buffer=s,X.type=T,X.Q.value=M,X.frequency.setValueAtTime(A,B),b&&X.frequency.exponentialRampToValueAtTime(b,B+P),f(ut,B,.004,E,P),q.connect(X),X.connect(ut),h(ut,F,N),q.start(B,Math.random()*1.5),q.stop(B+P+.05)}function u({freq:P,end:E,dur:T,vol:A,type:M="sine",delay:b=0,pan:I=0,wet:F=.3,attack:N=.005}){let B=n.currentTime+b,q=n.createOscillator(),X=n.createGain();q.type=M,q.frequency.setValueAtTime(P,B),E&&q.frequency.exponentialRampToValueAtTime(E,B+T),f(X,B,N,A,T),q.connect(X),h(X,I,F),q.start(B),q.stop(B+T+N+.05)}function m({pitch:P,end:E,dur:T,vol:A,formants:M=[520,1150],pan:b=0,wet:I=.5,rough:F=.5,delay:N=0}){let B=n.currentTime+N,q=n.createOscillator(),X=n.createOscillator(),ut=n.createGain(),Z=n.createGain(),mt=n.createGain();q.type="sawtooth",q.frequency.setValueAtTime(P,B),q.frequency.exponentialRampToValueAtTime(E||P*.7,B+T),X.frequency.value=5+Math.random()*6,ut.gain.value=P*.06*(1+F),X.connect(ut),ut.connect(q.frequency);for(let bt of M){let St=n.createBiquadFilter();St.type="bandpass",St.frequency.value=bt,St.Q.value=6,q.connect(St),St.connect(Z)}Z.gain.value=2.2,mt.gain.setValueAtTime(1e-4,B),mt.gain.exponentialRampToValueAtTime(A,B+T*.25),mt.gain.exponentialRampToValueAtTime(1e-4,B+T),Z.connect(mt),h(mt,b,I),q.start(B),X.start(B),q.stop(B+T+.05),X.stop(B+T+.05),F>.3&&d({dur:T*.8,vol:A*.35*F,type:"bandpass",freq:M[0]*1.6,q:1.2,delay:N,pan:b,wet:I})}function x(){let P=(M,b,I,F)=>{let N=n.createBufferSource(),B=n.createBiquadFilter(),q=n.createGain();return N.buffer=s,N.loop=!0,B.type=M,B.frequency.value=b,B.Q.value=I,q.gain.value=F,N.connect(B),B.connect(q),q.connect(e),N.start(),{f:B,g:q}};a={rain:P("highpass",2600,.3,.05),rain2:P("bandpass",900,.4,.03),wind:P("bandpass",380,.6,.05),drone:null};let E=n.createOscillator(),T=n.createGain(),A=n.createBiquadFilter();E.type="sawtooth",E.frequency.value=41,A.type="lowpass",A.frequency.value=120,T.gain.value=.035,E.connect(A),A.connect(T),T.connect(e),E.start(),a.drone=T}let g=0,p=0,y=6;function _(P,E,T){if(!(!l()||!a)){if(g-=P,g<=0){g=1.5+Math.random()*2.5;let A=n.currentTime;a.wind.f.frequency.setTargetAtTime(250+Math.random()*450,A,1.2),a.wind.g.gain.setTargetAtTime(.025+Math.random()*.06,A,1.5)}T&&E<.35&&(p-=P,p<=0&&(p=.55+E*1.2,u({freq:62,end:40,dur:.14,vol:.5,wet:0}),u({freq:55,end:38,dur:.12,vol:.35,delay:.17,wet:0}))),y-=P,y<=0&&(y=7+Math.random()*12,m({pitch:90+Math.random()*60,dur:1.8,vol:.05,pan:Math.random()*2-1,wet:1,rough:.9}))}}function v(P,E={}){if(!l())return;let T=E.pan||0,A=E.vol==null?1:E.vol;switch(P){case"rifle":d({dur:.05,vol:.9,type:"highpass",freq:2500}),d({dur:.22,vol:.8,freq:2200,endFreq:300,wet:.9}),u({freq:140,end:45,dur:.16,vol:.8,wet:.3});break;case"smg":d({dur:.03,vol:.6,type:"highpass",freq:3e3}),d({dur:.12,vol:.55,freq:1800,endFreq:400,wet:.7}),u({freq:160,end:60,dur:.09,vol:.45});break;case"shotgun":d({dur:.07,vol:1,type:"highpass",freq:1800}),d({dur:.45,vol:1,freq:1400,endFreq:160,wet:1.1}),u({freq:90,end:32,dur:.35,vol:1,wet:.4}),d({dur:.05,vol:.25,type:"bandpass",freq:2400,q:3,delay:.32,wet:.1}),d({dur:.06,vol:.25,type:"bandpass",freq:1900,q:3,delay:.42,wet:.1});break;case"flesh":d({dur:.09,vol:.45*A,freq:700,endFreq:200,pan:T,wet:.1}),u({freq:220,end:70,dur:.08,vol:.2*A,type:"triangle",pan:T,wet:0});break;case"spark":d({dur:.05,vol:.35*A,type:"highpass",freq:4e3,pan:T,wet:.3}),u({freq:2400,end:1800,dur:.06,vol:.08*A,type:"triangle",pan:T});break;case"groan":m({pitch:E.pitch||110,end:(E.pitch||110)*(.55+Math.random()*.3),dur:E.dur||1.2,vol:.22*A,pan:T,wet:.6,rough:.6,formants:[420+Math.random()*200,1e3+Math.random()*300]});break;case"snarl":m({pitch:170,end:120,dur:.45,vol:.3*A,pan:T,wet:.3,rough:1,formants:[700,1500]});break;case"retch":m({pitch:150,end:80,dur:.5,vol:.3*A,pan:T,rough:1,formants:[600,1300]}),d({dur:.4,vol:.2*A,type:"bandpass",freq:1200,q:2,endFreq:500,pan:T,delay:.25});break;case"sizzle":d({dur:.6,vol:.25*A,type:"highpass",freq:3500,pan:T,wet:.3});break;case"kill":u({freq:95,end:38,dur:.22,vol:.5*A,pan:T,wet:.2}),d({dur:.25,vol:.3*A,freq:400,endFreq:120,pan:T,delay:.12}),m({pitch:120,end:60,dur:.5,vol:.14*A,pan:T,rough:.8});break;case"hurt":m({pitch:150+Math.random()*30,end:105,dur:.28,vol:.35,formants:[650,1150],rough:.4,wet:.1}),d({dur:.08,vol:.35,freq:600});break;case"pickup":d({dur:.03,vol:.45,type:"bandpass",freq:2600,q:4}),d({dur:.04,vol:.5,type:"bandpass",freq:1700,q:4,delay:.12}),d({dur:.05,vol:.45,type:"bandpass",freq:3200,q:5,delay:.2}),u({freq:660,end:880,dur:.12,vol:.08,delay:.26});break;case"beacon":u({freq:1250,dur:.08,vol:.12*A,pan:T,wet:.5}),u({freq:1250,dur:.08,vol:.1*A,pan:T,delay:.14,wet:.5});break;case"empty":d({dur:.03,vol:.3,type:"bandpass",freq:3e3,q:6}),u({freq:300,end:200,dur:.25,vol:.08,type:"triangle",delay:.05});break;case"wave":for(let[M,b]of[[110,0],[110.8,0],[164.8,.02]])u({freq:M,dur:1.6,vol:.14,type:"sawtooth",delay:b,attack:.5,wet:1});u({freq:620,end:900,dur:.9,vol:.05,delay:.2,wet:1}),u({freq:900,end:620,dur:.9,vol:.05,delay:1.1,wet:1});break;case"victory":[196,247,294,392].forEach((M,b)=>u({freq:M,dur:2.6,vol:.12,type:"triangle",delay:b*.18,attack:.3,wet:1}));break;case"gameover":u({freq:110,end:40,dur:2.6,vol:.3,type:"sawtooth",attack:.05,wet:1}),u({freq:116,end:42,dur:2.6,vol:.2,type:"sawtooth",wet:1}),m({pitch:140,end:70,dur:1.5,vol:.3,rough:.9,delay:.2});break;case"explosion":d({dur:1.6,vol:1.2*A,freq:1800,endFreq:60,pan:T,wet:1.2}),d({dur:.12,vol:.9*A,type:"highpass",freq:1500,pan:T}),u({freq:70,end:24,dur:1.1,vol:1.1*A,pan:T,wet:.6}),u({freq:120,end:40,dur:.4,vol:.6*A,type:"triangle",pan:T}),d({dur:1.2,vol:.18*A,type:"bandpass",freq:3e3,q:2,delay:.15,pan:T,wet:.4});break;case"thunder":d({dur:3.4,vol:.55*A,freq:260,endFreq:45,wet:1.2,pan:T}),d({dur:.35,vol:.35*A,type:"bandpass",freq:900,q:.8,pan:T,wet:1}),u({freq:48,end:28,dur:2.5,vol:.35*A,wet:.8});break;case"roll":d({dur:.32,vol:.3,type:"bandpass",freq:900,q:1.5,endFreq:300,wet:.1}),d({dur:.08,vol:.3,freq:300,delay:.3,wet:0});break;case"shove":d({dur:.18,vol:.35,type:"bandpass",freq:1300,q:2,endFreq:500,wet:.1}),u({freq:130,end:60,dur:.12,vol:.45,delay:.08,wet:.1});break;case"headshot":d({dur:.12,vol:.6*A,type:"bandpass",freq:1500,q:2,pan:T,wet:.2}),u({freq:300,end:90,dur:.14,vol:.3*A,type:"square",pan:T,wet:0}),d({dur:.3,vol:.3*A,freq:500,delay:.05,pan:T});break;case"heal":[523,659,784].forEach((M,b)=>u({freq:M,dur:.25,vol:.09,type:"triangle",delay:b*.07,wet:.6}));break;case"pin":d({dur:.03,vol:.4,type:"bandpass",freq:4200,q:8}),u({freq:2200,end:1800,dur:.08,vol:.06,type:"triangle",delay:.06});break;case"bounce":u({freq:900+Math.random()*300,end:500,dur:.06,vol:.12*A,type:"triangle",pan:T,wet:.2});break;case"roar":m({pitch:E.pitch||75,end:(E.pitch||75)*.6,dur:E.dur||1.3,vol:.5*A,pan:T,rough:1,formants:[380,820],wet:.8}),u({freq:45,end:32,dur:1.2,vol:.35*A,pan:T,wet:.5});break;case"slam":u({freq:60,end:22,dur:.8,vol:1*A,pan:T,wet:.8}),d({dur:.6,vol:.7*A,freq:700,endFreq:80,pan:T,wet:1});break;case"stomp":u({freq:55,end:30,dur:.2,vol:.35*A,pan:T,wet:.2});break;case"combo":u({freq:500+(E.level||1)*140,dur:.09,vol:.08,type:"square",wet:.3});break;case"step":d({dur:.05,vol:.07,freq:500,wet:0,pan:T});break;case"click":u({freq:900,end:600,dur:.04,vol:.08,wet:0});break;case"toast":u({freq:780,dur:.06,vol:.05,wet:.2});break}}return{init:c,sfx:v,update:_,get enabled(){return r},setVolume(P){o=P,n&&t&&t.gain.setTargetAtTime(r?.8*o:0,n.currentTime,.03)},setEnabled(P){r=P,n&&t&&(P&&n.state==="suspended"&&n.resume(),t.gain.setTargetAtTime(P?.8*o:0,n.currentTime,.03))},available:()=>!!(window.AudioContext||window.webkitAudioContext)}}var Ut=n=>document.getElementById(n),Ii=Ut("game"),Ua=Ut("arena"),Il=Ut("overlay"),id=Ut("title"),sd=Ut("message"),Va=Ut("start"),Ju=Ut("toast"),Wt=Object.freeze({MENU:"MENU",PLAYING:"PLAYING",PAUSED:"PAUSED",GAME_OVER:"GAME_OVER",VICTORY:"VICTORY"});function Zp(n,t){try{let e=Number(localStorage.getItem(n));return localStorage.getItem(n)!==null&&Number.isFinite(e)&&e>=0?e:t}catch{return t}}function Wl(n,t){try{let e=localStorage.getItem(n);return e===null?t:e}catch{return t}}function Ga(n,t){try{localStorage.setItem(n,String(t))}catch{}}var Ky=window.matchMedia&&matchMedia("(pointer:coarse)").matches,Bp=Wl("afterdarkQuality",null),yn={low:Bp?Bp==="LOW":Ky||window.innerWidth<760};Ut("qualityToggle").textContent="\u25D0 Graphics: "+(yn.low?"LOW":"HIGH");Ut("qualityToggle").addEventListener("click",()=>{Ga("afterdarkQuality",yn.low?"HIGH":"LOW"),location.reload()});var Fn;try{Fn=new Ho({canvas:Ii,antialias:!1,powerPreference:"high-performance"})}catch(n){throw Ut("title").innerHTML="WEBGL<br><span>UNAVAILABLE.</span>",Ut("message").textContent="This browser could not start 3D graphics. Enable hardware acceleration or try a current Chrome, Edge, Firefox or Safari.",Va.disabled=!0,n}Fn.setPixelRatio(Math.min(window.devicePixelRatio||1,yn.low?1.3:1.5));Fn.toneMapping=wa;Fn.toneMappingExposure=1.1;Fn.shadowMap.enabled=!0;Fn.shadowMap.type=uu;var ne=new yr,rd=new _t(791067),Qy=new _t(7035486);ne.background=rd.clone();ne.fog=new Vo(rd.clone(),.026);var hn=new $e(45,16/10,.5,220);hn.position.set(0,20,34);var Tl=new ol(5334154,1446671,.65);ne.add(Tl);var An=new ll(10467046,1);An.castShadow=!0;An.shadow.mapSize.set(yn.low?1024:2048,yn.low?1024:2048);Object.assign(An.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90});An.shadow.bias=-4e-4;An.shadow.normalBias=.03;ne.add(An,An.target);var Un=new Tr(16773592,0,30,.46,.55,2);Un.castShadow=!yn.low;Un.shadow.mapSize.set(1024,1024);Un.shadow.bias=-4e-4;Un.shadow.camera.near=.3;Un.shadow.camera.far=34;ne.add(Un,Un.target);var Na=new Si(16757606,0,14,1.8);ne.add(Na);var wl=new Si(16733480,0,13,1.6);ne.add(wl);var Us=Pp(ne,Fn,yn),jy=new Ke(2,2,{type:Tn,samples:yn.low?0:4}),Ns=new xl(Fn,jy);Ns.addPass(new vl(ne,hn));var tM=new Pr(new rt(256,256),yn.low?.5:.7,.55,.92);Ns.addPass(tM);Ns.addPass(new _l);var Ca=new Cr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uDamage:{value:0},uLow:{value:0},uDawn:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uDamage, uLow, uDawn; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 d=vUv-0.5; float r2=dot(d,d); float ca=0.0012+uDamage*0.006;
      vec3 col=vec3(texture2D(tDiffuse,vUv+d*ca).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-d*ca).b);
      float lum=dot(col,vec3(0.299,0.587,0.114));
      col=mix(col, vec3(lum), uLow*0.65);
      col=mix(col, col*vec3(1.04,1.0,0.95)+vec3(0.0,0.004,0.012), 0.6);
      col=mix(col, col*vec3(1.12,1.0,0.88), uDawn);
      float vig=smoothstep(0.62,0.12,r2); col*=mix(0.42,1.0,vig);
      float pulse=uLow*(0.55+0.45*sin(uTime*7.0));
      col=mix(col, vec3(0.42,0.0,0.0), (1.0-vig)*clamp(uDamage*0.9+pulse*0.45,0.0,0.85));
      col+=(hash(vUv*vec2(1733.0,977.0)+fract(uTime*3.7))-0.5)*0.05;
      gl_FragColor=vec4(col,1.0);
    }`});Ns.addPass(Ca);var ts=Ss(77),$p=[new Nr(ne,900,!0,wi(64,"rgba(255,255,255,1)","rgba(255,255,255,0)",0),ne.fog.color,ne.fog.density),new Nr(ne,700,!1,Ep(64,ts),ne.fog.color,ne.fog.density),new Nr(ne,600,!1,wi(32,"rgba(255,255,255,1)","rgba(255,255,255,0)",.45),ne.fog.color,ne.fog.density)],Kn=0,hi=1,Fa=2;function eM(){let n=Pe(256,256),t=n.getContext("2d"),e=t.createRadialGradient(128,128,10,128,128,126);e.addColorStop(0,"rgba(8,7,6,.95)"),e.addColorStop(.55,"rgba(14,12,10,.75)"),e.addColorStop(1,"rgba(20,18,16,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let i=0;i<40;i++){let s=Math.random()*6.28,r=40+Math.random()*80;t.strokeStyle="rgba(10,9,8,.55)",t.lineWidth=1+Math.random()*3,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(s)*r,128+Math.sin(s)*r),t.stroke()}return n}var Li=new yl(ne,[Ti(256,ts,[92,6,6]),Ti(256,ts,[80,4,4]),Ti(256,ts,[100,8,6]),Ti(256,ts,[70,2,2]),Ti(256,ts,[110,190,30],.8),Ti(256,ts,[90,170,20],.8),eM()],yn.low?50:110),Jp=6,Ll=new Si(16747066,0,34,1.5);ne.add(Ll);var Cn=new yt(new sl(.85,1,48),new Be({color:new _t(3,2,1.2),transparent:!0,blending:Je,depthWrite:!1,side:pn}));Cn.rotation.x=-Math.PI/2;Cn.visible=!1;ne.add(Cn);var Dl=0,Kp=[];{let n=new Lt({color:3884066,roughness:.6,metalness:.3}),t=new Lt({color:7830140,roughness:.4,metalness:.8}),e=new oi({map:new nn(wi(32)),color:new _t(6,.4,.2),blending:Je,depthWrite:!1,transparent:!0});for(let i=0;i<4;i++){let s=new qe,r=new yt(new Xn(.09,12,8),n);r.scale.set(1,1.2,1),r.castShadow=!0,s.add(r);let a=new yt(new Ce(.035,.04,.07,8),t);a.position.y=.12,s.add(a);let o=new Ei(e.clone());o.scale.set(.35,.35,1),o.position.y=.16,s.add(o),s.userData.led=o,s.visible=!1,ne.add(s),Kp.push(s)}}var Qp=[];{let n=Pe(128,128),t=n.getContext("2d");t.fillStyle="#e9e6de",t.fillRect(0,0,128,128),t.fillStyle="#c51d26",t.fillRect(48,18,32,92),t.fillRect(18,48,92,32),t.strokeStyle="#8d8a82",t.lineWidth=6,t.strokeRect(3,3,122,122);let e=new nn(n);e.colorSpace=Oe;let i=new Lt({map:e,roughness:.45,emissive:new _t(.25,.25,.25),emissiveMap:e}),s=new oi({map:new nn(wi(64)),color:new _t(.6,2.2,1),blending:Je,depthWrite:!1,transparent:!0,opacity:.6});for(let r=0;r<5;r++){let a=new qe,o=new yt(new ae(.5,.32,.38),i);o.position.y=.25,o.castShadow=!0,a.add(o);let c=new yt(new Ms(.08,.02,6,12,Math.PI),new Lt({color:3355443}));c.position.y=.41,a.add(c);let l=new Ei(s);l.scale.set(1.6,1.6,1),l.position.y=.3,a.add(l),a.visible=!1,ne.add(a),Qp.push(a)}}var Ps=new Ei(new oi({map:new nn(Sp(128)),color:new _t(5,3.6,2),blending:Je,depthWrite:!1,transparent:!0}));Ps.visible=!1;ne.add(Ps);var Is=new _a(new ve().setFromPoints([new D,new D(0,0,1)]),new va({color:new _t(3,.15,.1),transparent:!0,opacity:.32,blending:Je,depthWrite:!1}));Is.frustumCulled=!1;Is.visible=!1;ne.add(Is);var jp=new ae(.035,.035,2.2);jp.translate(0,0,-1.1);var nM=new Be({color:new _t(7,4.6,2.2),transparent:!0,blending:Je,depthWrite:!1}),iM=new Xn(.17,14,10),sM=new Lt({color:9359644,emissive:new _t(1.4,3.6,.25),roughness:.15}),rM=new Ce(.012,.012,.05,6),aM=new Lt({color:13212218,metalness:.9,roughness:.3}),Oa=[];for(let n=0;n<40;n++){let t=new yt(rM,aM);t.visible=!1,ne.add(t),Oa.push({m:t,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0})}var Ou=0,je=new qe;{let n=new nn(Tp(256,ts));n.colorSpace=Oe;let t=new yt(new ae(1.05,.62,.7),new Lt({map:n,roughness:.7}));t.position.y=.31,t.castShadow=t.receiveShadow=!0,je.add(t);for(let r of[-.45,.45]){let a=new yt(new ae(.06,.64,.72),new Lt({color:1776407,roughness:.9}));a.position.set(r,.31,0),je.add(a)}let e=new nn(Cp()),i=new yt(new Ce(.35,.6,16,20,1,!0),new Be({map:e,color:new _t(2.2,.9,.3),transparent:!0,opacity:.4,blending:Je,depthWrite:!1,side:pn}));i.position.y=8,je.add(i),je.userData.beam=i;let s=new Ei(new oi({map:new nn(wi(64)),color:new _t(8,1.5,.5),blending:Je,depthWrite:!1,transparent:!0}));s.position.y=.78,s.scale.set(.8,.8,1),je.add(s),je.userData.strobe=s,je.visible=!1,ne.add(je)}var tm=Ip(yn),Rn=Up(tm);ne.add(Rn.root);var Qn=Op(),li=Wl("afterdarkSound","true")==="true";Qn.setEnabled(li);function jt(n,t){li&&Qn.sfx(n,t)}function em(){Ut("soundToggle").textContent=Qn.available()?li?"\u266B Sound: ON":"\u266B Sound: OFF":"\u266B Audio unavailable",Ut("soundToggle").setAttribute("aria-pressed",String(li))}em();Ut("soundToggle").addEventListener("click",()=>{li=!li,Ga("afterdarkSound",li),Qn.init(),Qn.setEnabled(li),em(),li&&(jt("pickup"),Jn("AUDIO SYSTEM ONLINE"))});var nm=1/17,qt=Wt.MENU,R,Ae=1,_n=0,qr=0,Ds=0,Pa=.8,Wr=0,ns=2,Ba=0,Al=0,oe=0,Ul=0,zp=0,Rs=Zp("afterdarkBest",0),Ia=0,ad=0,ln=0,ss=0,Xr=1,Bu=0,on=0,Ku=0,zu=0,Qu=0,On=!1,sn=0,rs=0,Nl=0,od=0,Fl=0,ld=0,cd=0,Ci=0,Rl=!1,Le=null,ku=9,Ri=0,Ml=-1,Ol=0,Fs=!1,za=Wl("afterdarkShake","1")==="1"?1:0,La=Wl("afterdarkFps","0")==="1",Hr=[],Pi=[],un=Object.create(null),es={x:0,z:0},Cl=!1,kp=[],cn=Object.create(null),De={nx:0,ny:0,px:0,py:0,down:!1,inside:!1},vn={x:0,y:0,active:!1,pointerId:null},Vr=!1,Gr=[],Br=[],hd=[],pe=[],Zn=[],ci=[],dn=[],is=[],zr=[],k=(n,t)=>n+Math.random()*(t-n),_e=(n,t,e)=>Math.max(t,Math.min(e,n)),Nn=(n,t,e,i)=>Math.hypot(e-n,i-t),ju=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n));function Ls(n){return String(Math.max(0,Math.floor(n))).padStart(5,"0")}function Hp(){return _n>=25e3?"S":_n>=18e3?"A":_n>=12e3?"B":_n>=6e3?"C":"D"}function Xl(n){return{count:5+(n-1)*4,speed:52+(n-1)*8,ranged:n<3?0:Math.floor((n-1)*.85),health:2+Math.floor((n-1)/3),gap:Math.max(.28,.92-n*.085)}}var im={SHOTGUN:{ammo:10,time:13,cooldown:.56,pellets:7,spread:.24,damage:2.4,speed:70,shake:.45,sound:"shotgun",flash:110},SMG:{ammo:48,time:16,cooldown:.105,pellets:1,spread:.03,damage:1,speed:78,shake:.07,sound:"smg",flash:55},RIFLE:{ammo:22,time:18,cooldown:.22,pellets:1,spread:.012,damage:1.8,speed:92,shake:.16,sound:"rifle",flash:75}},ql={chaser:{hp:0,speed:1,r:.42,dmg:8,cd:1.1,score:100},ranged:{hp:1,speed:.76,r:.5,dmg:10,cd:0,score:150},runner:{hp:-1,speed:1.7,r:.38,dmg:6,cd:.8,score:120},brute:{hp:0,mult:5,speed:.62,r:.72,dmg:20,cd:1.7,score:400},boss:{fixed:90,speed:.58,r:1.1,dmg:26,cd:2.1,score:2500}},oM={RIFLE:.32,SMG:.12,SHOTGUN:.07};Ut("best").textContent=Ls(Rs);var sm=()=>({type:"chaser",x:0,z:0,r:.42,hp:2,maxHp:2,speed:3,shoot:1,strafe:1,flash:0,attack:0,attackCd:0,spitAnim:0,pendingSpit:0,walk:0,deadT:0,fallDir:-1,facing:0,inside:!1,mouthX:0,mouthZ:0,groan:3,moving:!1,speedNorm:1,active:!1,models:{},model:null,stagger:0,kvx:0,kvz:0,windup:0,charging:0,chargeCd:4,chargeDir:0,chargeHit:!1,decap:!1,fly:!1,fountain:0,lastStep:0,detour:0,detourSide:1,stuckT:0}),lM=()=>({x:0,y:0,z:0,px:0,pz:0,vx:0,vy:0,vz:0,r:.05,life:1,damage:1,enemy:!1,active:!1,mesh:null,glob:null}),cM=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:.3,maxLife:.3,size:.1,grow:0,r:1,g:1,b:1,a:1,rot:0,spin:0,drag:0,grav:0,layer:0,fadeIn:!1,floor:!1,active:!1});function Yl(n,t){return n.pop()||t()}function $n(n,t,e){let i=n.indexOf(t);if(i>=0&&n.splice(i,1),t.active=!1,e.push(t),t.models)for(let s in t.models)t.models[s].root.visible=!1;t.mesh&&(t.mesh.visible=!1),t.glob&&(t.glob.visible=!1)}function rm(n,t){if(!n.models[t]){let e=Dp(t,tm);n.models[t]=e,ne.add(e.root)}for(let e in n.models)n.models[e].root.visible=e===t;return n.model=n.models[t],Fu(n.model),n.model}function ye(n,t,e,i,s,r,a,o,c,l,h,f,d,u){if(ci.length>=2e3)return;let m=Yl(hd,cM);m.active=!0,m.layer=n,m.x=t,m.y=e,m.z=i,m.life=m.maxLife=s,m.size=r,m.r=a,m.g=o,m.b=c,m.a=l,m.vx=h,m.vy=f,m.vz=d,m.grow=u&&u.grow||0,m.drag=u&&u.drag||0,m.grav=u&&u.grav||0,m.rot=Math.random()*6.28,m.spin=u&&u.spin||0,m.fadeIn=!!(u&&u.fadeIn),m.floor=!!(u&&u.floor),ci.push(m)}function hM(){for(;pe.length;)$n(pe,pe[pe.length-1],Gr);for(;is.length;)$n(is,is[is.length-1],Gr);for(;zr.length;)$n(zr,zr[zr.length-1],Gr);for(;Zn.length;)$n(Zn,Zn[Zn.length-1],Br);for(;ci.length;)$n(ci,ci[ci.length-1],hd);dn.length=0,je.visible=!1,Li.clear();for(let n of Hr)n.m.visible=!1;Hr.length=0;for(let n of Pi)n.m.visible=!1;Pi.length=0,Le=null,Ut("bossBar").classList.remove("show");for(let n of Oa)n.m.visible=!1}function am(){R={x:0,z:5,r:.42,hp:100,maxHp:100,speed:6.8,vx:0,vz:0,weapon:null,ammo:0,invuln:0,angle:-Math.PI/2,moveAmt:0,moveDir:0,walk:0,recoil:0,dead:!1,deathT:0,deathAnim:null,stamina:100,rollT:0,rollCd:0,rollDir:0,shoveT:0,shoveCd:0,throwT:0,grenades:2,kbx:0,kbz:0,lastStep:0},Fu(Rn),Rn.root.visible=!0}function Jn(n){Ju.textContent=n,Ju.classList.add("show"),Al=2.4,jt("toast")}var Bl=[];for(let n=0;n<14;n++){let t=document.createElement("div");t.className="popup",Ua.appendChild(t),Bl.push({el:t,x:0,y:0,z:0,t:0})}var Hu=0;function zl(n,t,e,i){let s=Bl[Hu];Hu=(Hu+1)%Bl.length,s.el.textContent=n,s.el.className="popup show "+(i||""),s.x=t,s.y=2.3,s.z=e,s.t=1}var bl=new D,y1=new D,kl=960,Hl=600;function Vp(n,t,e){return bl.set(n,t,e).project(hn),{x:(bl.x*.5+.5)*kl,y:(-bl.y*.5+.5)*Hl,behind:bl.z>1}}function Zl(){Qn.init(),hM(),am(),Ae=1,_n=0,qr=0,Ds=0,Pa=.8,Wr=0,ns=2.4,Ba=0,Ul=0,Ia=0,ad=0,on=0,Xr=1,ss=0,qt=Wt.PLAYING,Il.classList.add("hidden"),sn=0,rs=0,Nl=0,od=0,Fl=0,ld=0,cd=0,Ci=0,Rl=!1,Le=null,Ol=12,Ut("hint").textContent=On?"ROLL dodges attacks \xB7 NADE throws a grenade \xB7 FIRE while unarmed shoves":"SHIFT dodge roll  \xB7  F / right-click shove  \xB7  G grenade  \xB7  unarmed? click to shove",Ua.classList.add("playing","started"),Ut("statusLine").textContent="OBJECTIVE: SURVIVE. ADAPT. ESCAPE.",om()}function om(){let n=Xl(Ae);qr=0,Ds=0,Pa=1.1,Jn("WAVE "+String(Ae).padStart(2,"0")+"  //  "+n.count+" INFECTED"),Ut("statusLine").textContent="WAVE "+Ae+"/6  \u2022  ELIMINATE "+n.count+" INFECTED",jt("wave")}var uM=[()=>({x:k(-5,5),z:-31,mx:0,mz:-He.z}),()=>({x:k(-5,5),z:31,mx:0,mz:He.z}),()=>({x:-41,z:k(-5,5),mx:-He.x,mz:0}),()=>({x:41,z:k(-5,5),mx:He.x,mz:0})];function dM(n){let t=i=>pe.filter(s=>s.type===i).length;if(t("ranged")<n.ranged&&Math.random()<.7)return"ranged";let e=Ae>=5?2:Ae>=4?1:0;return t("brute")<e&&Math.random()<.16?"brute":Ae>=2&&Math.random()<.08+Ae*.05?"runner":"chaser"}function td(n){let t=Xl(Ae),e=Yl(Gr,sm),i=n||dM(t),s=ql[i],r=uM[Math.floor(Math.random()*4)](),a=s.fixed||Math.max(1,(t.health+s.hp)*(s.mult||1));return Object.assign(e,{active:!0,type:i,x:r.x,z:r.z,mouthX:r.mx+k(-3,3)*(r.mx?0:1),mouthZ:r.mz+k(-3,3)*(r.mz?0:1),hp:a,maxHp:a,speed:t.speed*nm*s.speed*k(.9,1.1),r:s.r,shoot:k(.7,1.8),strafe:Math.random()<.5?-1:1,flash:0,attack:0,attackCd:0,spitAnim:0,pendingSpit:0,inside:!1,deadT:0,groan:k(1,4),facing:Math.atan2(-r.z,-r.x),walk:Math.random()*6,stagger:0,kvx:0,kvz:0,windup:0,charging:0,chargeCd:k(3,6),chargeHit:!1,decap:!1,fly:!1,fountain:0,swung:!1,detour:0,stuckT:0,ox:void 0}),e.speedNorm=e.speed/(i==="boss"?2.4:3.4),rm(e,e.type).root.position.set(e.x,0,e.z),pe.push(e),n||Ds++,e}function fM(){let n=Math.random(),t=n<.34?"SHOTGUN":n<.68?"SMG":"RIFLE",e=null;for(let i=0;i<30;i++){let s=k(-He.x+3,He.x-3),r=k(-He.z+3,He.z-3);if(Us.circles.some(o=>Nn(s,r,o.x,o.z)<o.r+1.6))continue;let a=Nn(s,r,R.x,R.z);if(a>6&&a<22){e={x:s,z:r};break}e||(e={x:s,z:r})}dn.push({x:e.x,z:e.z,type:t,life:10,phase:0}),je.position.set(e.x,0,e.z),je.rotation.y=Math.random()*3,je.visible=!0,Jn(t+` SUPPLY DROP INBOUND
10 SECONDS TO COLLECT`),jt("beacon")}function lm(n,t,e,i,s,r,a,o,c,l){let h=Yl(Br,lM);return Object.assign(h,{active:!0,x:n,y:t,z:e,px:n,pz:e,vx:i,vz:s,vy:l||0,enemy:!!r,damage:a||1,r:o||.05,life:c||1.2}),r?(h.glob||(h.glob=new yt(iM,sM),ne.add(h.glob)),h.glob.visible=!0,h.glob.position.set(n,t,e),h.mesh&&(h.mesh.visible=!1)):(h.mesh||(h.mesh=new yt(jp,nM),h.mesh.frustumCulled=!1,ne.add(h.mesh)),h.mesh.visible=!0,h.mesh.position.set(n,t,e),h.mesh.rotation.y=Math.atan2(i,s),h.mesh.scale.z=.2,h.glob&&(h.glob.visible=!1)),Zn.push(h),h}function ka(n,t,e,i,s,r){for(let a=0;a<r;a++){let o=k(1.5,6),c=Math.atan2(s,i)+k(-.7,.7);ye(Fa,n,t,e,k(.35,.8),k(.03,.07),k(.22,.35),0,0,1,Math.cos(c)*o,k(.5,3.5),Math.sin(c)*o,{grav:14,drag:1.5,floor:!0})}for(let a=0;a<r/3;a++)ye(hi,n,t,e,k(.35,.7),k(.25,.45),.22,0,0,.5,i*k(1,2.5)+k(-.4,.4),k(-.2,.6),s*k(1,2.5)+k(-.4,.4),{grow:.7,drag:3})}function Gp(n,t,e){for(let i=0;i<9;i++){let s=Math.random()*6.28,r=k(2,7);ye(Kn,n,t,e,k(.12,.35),k(.03,.06),4,2.6,1.2,1,Math.cos(s)*r,k(0,4),Math.sin(s)*r,{grav:12,floor:!0})}ye(hi,n,t,e,.6,.3,.35,.35,.37,.35,0,.6,0,{grow:.8,drag:1}),jt("spark",{pan:_e((n-R.x)/14,-1,1),vol:.6})}function Pl(n,t,e){for(let i=0;i<18;i++){let s=Math.random()*6.28,r=k(1,4.5);ye(Kn,n,t,e,k(.3,.7),k(.05,.11),.8,2.6,.2,1,Math.cos(s)*r,k(1,4),Math.sin(s)*r,{grav:12,floor:!0})}for(let i=0;i<5;i++)ye(hi,n+k(-.3,.3),.3,e+k(-.3,.3),k(.8,1.4),.5,.35,.55,.15,.35,k(-.3,.3),k(.5,1.1),k(-.3,.3),{grow:1.2,drag:.6,fadeIn:!0});Li.add(n,e,k(1.1,1.8),4+(Math.random()*2|0)),jt("sizzle",{pan:_e((n-R.x)/14,-1,1)})}function pM(n,t,e,i){let s=Oa[Ou];Ou=(Ou+1)%Oa.length;let r=-Math.sin(i),a=Math.cos(i);Object.assign(s,{x:n,y:t,z:e,vx:r*k(1.5,2.5)+k(-.3,.3),vy:k(1.8,2.8),vz:a*k(1.5,2.5)+k(-.3,.3),life:3}),s.m.visible=!0}function Vl(){let n=null,t=1/0;for(let e of pe){let i=Nn(R.x,R.z,e.x,e.z);i<t&&(t=i,n=e)}return n}var Wp=new hl,mM=new Vn(new D(0,1,0),-1.3),Cs=new D;function ud(){return!De.inside||(Wp.setFromCamera({x:De.nx,y:De.ny},hn),!Wp.ray.intersectPlane(mM,Cs))?!1:(Nn(Cs.x,Cs.z,R.x,R.z)>.6&&(R.angle=Math.atan2(Cs.z-R.z,Cs.x-R.x)),!0)}var Ve=new D;function $l(){if(qt!==Wt.PLAYING||R.dead||!R.weapon||R.ammo<=0||Ba>0)return;if(Vr){let r=Vl();r&&(R.angle=Math.atan2(r.z-R.z,r.x-R.x))}else ud();let n=im[R.weapon],t=Rn.guns[R.weapon];Rn.root.rotation.y=Math.PI/2-R.angle,Rn.root.updateMatrixWorld(!0),Ve.set(0,.02,t.userData.muzzle).applyMatrix4(t.matrixWorld);for(let r=0;r<n.pellets;r++){let a=R.angle+k(-n.spread,n.spread),o=n.speed*k(.92,1.05);lm(Ve.x,Ve.y,Ve.z,Math.cos(a)*o,Math.sin(a)*o,!1,n.damage,.05,30/n.speed)}Fl+=n.pellets,R.ammo--,Ba=n.cooldown,R.recoil=1,oe=Math.max(oe,n.shake),jt(n.sound),Ku=.055,Na.intensity=n.flash,Na.position.copy(Ve),Ps.position.copy(Ve),Ps.material.rotation=Math.random()*6.28;let e=R.weapon==="SHOTGUN"?1.3:.8;Ps.scale.set(e,e,1),Ps.visible=!0;let i=Math.cos(R.angle),s=Math.sin(R.angle);for(let r=0;r<3;r++)ye(hi,Ve.x+i*.1,Ve.y,Ve.z+s*.1,k(.5,1),.12,.55,.55,.58,.28,i*k(.5,1.5),k(.2,.6),s*k(.5,1.5),{grow:.9,drag:2.5});for(let r=0;r<4;r++)ye(Kn,Ve.x,Ve.y,Ve.z,k(.05,.14),.03,5,3,1.2,1,i*k(4,9)+k(-1,1),k(-.5,1),s*k(4,9)+k(-1,1),{drag:4});pM(R.x+i*.2,1.35,R.z+s*.2,R.angle)}function gM(){R.weapon=null,R.ammo=0,Wr=0,ns=k(7,10),Jn("UNARMED // EVADE UNTIL NEXT DROP"),jt("empty")}function cm(n){let t=im[n.type];R.weapon=n.type,R.ammo=t.ammo,Wr=t.time,ad++,_n+=50,Jn(n.type+" EQUIPPED  \u2022  "+R.ammo+" ROUNDS"),jt("pickup"),zl("+50",n.x,n.z,"gold");for(let e=0;e<20;e++){let i=Math.random()*6.28;ye(Kn,n.x,.5,n.z,k(.3,.7),.06,3,2,.6,1,Math.cos(i)*k(1,4),k(1,4),Math.sin(i)*k(1,4),{grav:6})}je.visible=!1}function kr(n,t){R.invuln>0||R.dead||(R.hp-=n,R.invuln=.22,oe=Math.max(oe,.3),rs=Math.min(rs,.6),ss=Math.min(1,ss+.45+n*.03),Qu<=0&&(jt("hurt"),Qu=.4),ka(R.x,1.3,R.z,k(-1,1),k(-1,1),6),t!=="acid"&&Math.random()<.5&&Li.add(R.x+k(-.4,.4),R.z+k(-.4,.4),k(.4,.8),Math.random()*4|0))}function xM(n,t,e,i,s){sn=rs>0?sn+1:1,rs=3,Nl=Math.max(Nl,sn);let r=sn>=10?4:sn>=6?3:sn>=3?2:1,a=n*r;_n+=a,zl((s?s+"  ":"")+"+"+a+(r>1?" \xD7"+r:""),t,e,i),(sn===3||sn===6||sn===10)&&jt("combo",{level:r})}function dd(n,t,e,i){let s=ql[n.type];qr++,Ia++;let r=pe.indexOf(n);r>=0&&pe.splice(r,1),n===Le&&(Le=null,Ut("bossBar").classList.remove("show"),Xr=.3,setTimeout(()=>{Xr=1},900),oe=Math.max(oe,1.2),Jn("THE ABOMINATION IS DOWN")),n.deadT=0,n.stagger=0,n.windup=0,n.charging=0,n.attack=0;let a=t?t.vx:Math.cos(n.facing),o=t?t.vz:Math.sin(n.facing);i&&(a=n.x-i.x,o=n.z-i.z);let c=Math.hypot(a,o)||1;n.fallDir=a/c*Math.cos(n.facing)+o/c*Math.sin(n.facing)>0?1:-1,e==="blast"&&n.type!=="boss"&&(n.fly=!0,n.fvx=a/c*k(4,8),n.fvz=o/c*k(4,8),n.fvy=k(5,8.5),n.fspin=k(-5,5),cd++),e==="head"&&(n.decap=!0,n.model.head.visible=!1,n.fountain=1.3,od++,jt("headshot",{pan:_e((n.x-R.x)/14,-1,1)})),is.push(n);let l=n.type==="brute"||n.type==="boss";ka(n.x,1.2*n.model.baseScale,n.z,a/c,o/c,l?30:n.type==="ranged"?18:14),Li.add(n.x+a/c*.9,n.z+o/c*.9,k(1.6,2.6)*(l?1.6:1),Math.random()*4|0),n.type==="ranged"&&Pl(n.x,.6,n.z),jt("kill",{pan:_e((n.x-R.x)/14,-1,1)}),xM(s.score+(e==="head"?50:0),n.x,n.z,n.type==="ranged"?"toxic":l?"gold":"",e==="head"?"HEADSHOT":e==="blast"?"BOOM":e==="shove"?"STOMPED":"");let h=n.type==="boss"?1:n.type==="brute"?.5:.07+(R.hp<50?.1:0);Math.random()<h&&vM(n.x,n.z)}function vM(n,t){let e=Qp.find(i=>!i.visible);e&&(e.visible=!0,e.position.set(n,0,t),Pi.push({x:n,z:t,life:16,m:e}))}function Xp(){if(R.shoveCd>0||R.rollT>0||R.dead)return;R.shoveCd=.7,R.shoveT=.3,jt("shove");let n=0;for(let t=pe.length-1;t>=0;t--){let e=pe[t],i=e.x-R.x,s=e.z-R.z,r=Math.hypot(i,s)||.01;if(r>e.r+R.r+1.5||r>1.1&&Math.abs(ju(R.angle,Math.atan2(s,i)))>1.15)continue;let a=e.type==="brute"||e.type==="boss",o=a?2:8;e.kvx=i/r*o,e.kvz=s/r*o,e.stagger=a?.25:.75,e.flash=.08,e.attack=0,e.windup=0,e.charging=0,e.hp-=e.type==="boss"?.4:.7,n++,ka(e.x,1.2,e.z,i/r,s/r,4),e.hp<=0&&dd(e,null,"shove",{x:R.x,z:R.z})}n&&(oe=Math.max(oe,.2),jt("flesh",{vol:1}))}function _M(){if(R.dead||R.throwT>0||R.rollT>0)return;if(R.grenades<=0){Jn("NO GRENADES \u2014 CLEAR A WAVE FOR MORE");return}let n=Kp.find(d=>!d.visible);if(!n)return;let t,e;if(De.inside&&!On&&!Fs&&ud())t=Cs.x,e=Cs.z;else{let d=Vl();d&&Nn(d.x,d.z,R.x,R.z)<16?(t=d.x,e=d.z):(t=R.x+Math.cos(R.angle)*9,e=R.z+Math.sin(R.angle)*9)}let i=t-R.x,s=e-R.z,r=Math.hypot(i,s)||1,a=_e(r,3,15);t=R.x+i/r*a,e=R.z+s/r*a,r=a,R.angle=Math.atan2(s,i);let o=.55+r*.035,c=R.x+Math.cos(R.angle)*.4,l=R.z+Math.sin(R.angle)*.4,h=1.7;Hr.push({x:c,y:h,z:l,vx:(t-c)/o,vz:(e-l)/o,vy:(.1-h+.5*16*o*o)/o,fuse:1.8,m:n}),n.visible=!0,n.position.set(c,h,l),R.grenades--,R.throwT=.4,jt("pin")}function hm(n,t){Ll.position.set(n,1.6,t),Ll.intensity=1600,Cn.position.set(n,.2,t),Cn.scale.setScalar(.5),Cn.visible=!0,Dl=0;for(let i=0;i<46;i++){let s=Math.random()*6.28,r=k(1,7);ye(Kn,n+k(-.4,.4),k(.3,1.4),t+k(-.4,.4),k(.25,.7),k(.6,1.2),4,k(1.4,2.2),.4,1,Math.cos(s)*r,k(1,6),Math.sin(s)*r,{grow:1.5,drag:3.5})}for(let i=0;i<40;i++){let s=Math.random()*6.28,r=k(6,16);ye(Kn,n,.5,t,k(.3,.9),k(.03,.07),5,3,1.2,1,Math.cos(s)*r,k(2,9),Math.sin(s)*r,{grav:14,floor:!0,drag:.6})}for(let i=0;i<26;i++)ye(hi,n+k(-1,1),k(.4,2),t+k(-1,1),k(2.5,4.5),k(.8,1.4),.09,.085,.08,.7,k(-1,1),k(1,3),k(-1,1),{grow:3.5,drag:.8,fadeIn:!0});for(let i=0;i<24;i++){let s=Math.random()*6.28,r=k(3,10);ye(Fa,n,.3,t,k(.6,1.2),k(.05,.1),.12,.11,.1,1,Math.cos(s)*r,k(3,9),Math.sin(s)*r,{grav:20,floor:!0})}Li.add(n,t,k(3.4,4.2),Jp);let e=Nn(n,t,R.x,R.z);oe=Math.max(oe,_e(1.3-e/18,.25,1.3)),ss=Math.max(ss,_e(.6-e/20,0,.6)),jt("explosion",{pan:_e((n-R.x)/14,-1,1),vol:_e(1.3-e/40,.5,1.3)});for(let i=pe.length-1;i>=0;i--){let s=pe[i],r=Nn(n,t,s.x,s.z);if(r>5.5+s.r)continue;let a=1-_e(r/(5.5+s.r),0,1);if(s.hp-=(2+a*10)*(s.type==="boss"?.7:1),s.flash=.1,s.hp<=0){dd(s,null,"blast",{x:n,z:t});continue}let o=r||.01;s.kvx=(s.x-n)/o*7*a,s.kvz=(s.z-t)/o*7*a,s.stagger=.9}if(e<4.2){kr(4+26*(1-e/4.2),"blast");let i=e||.01;R.kbx=(R.x-n)/i*8,R.kbz=(R.z-t)/i*8}}function yM(){oe=Math.max(oe,1),jt("slam",{pan:_e((Le.x-R.x)/14,-1,1)}),Cn.position.set(Le.x,.2,Le.z),Cn.scale.setScalar(.5),Cn.visible=!0,Dl=0;for(let t=0;t<40;t++){let e=Math.random()*6.28,i=k(3,9);ye(hi,Le.x+Math.cos(e)*1.5,.3,Le.z+Math.sin(e)*1.5,k(.8,1.5),.6,.3,.28,.25,.6,Math.cos(e)*i,k(.3,1.5),Math.sin(e)*i,{grow:1.6,drag:2.2})}for(let t=0;t<20;t++){let e=Math.random()*6.28;ye(Fa,Le.x,.2,Le.z,k(.6,1),k(.06,.12),.2,.18,.16,1,Math.cos(e)*k(3,8),k(3,7),Math.sin(e)*k(3,8),{grav:20,floor:!0})}Li.add(Le.x,Le.z,3.4,Jp);let n=Nn(Le.x,Le.z,R.x,R.z);if(n<4.2&&R.rollT<=0){kr(ql.boss.dmg*(1-n/6),"slam");let t=n||.01;R.kbx=(R.x-Le.x)/t*10,R.kbz=(R.z-Le.z)/t*10}}function ed(n,t,e,i,s,r,a){let o=e-n,c=i-t,l=o*o+c*c||1e-6,h=_e(((s-n)*o+(r-t)*c)/l,0,1),f=n+o*h-s,d=t+c*h-r;return f*f+d*d<a*a}function MM(n,t,e,i,s){if(s<1.6){for(let r of Us.circles)if(ed(n,t,e,i,r.x,r.z,r.r*.8))return!0}for(let r of Us.boxes)if(e>r.minX&&e<r.maxX&&i>r.minZ&&i<r.maxZ)return!0;return!1}function Vu(n,t){for(let e of Us.circles){let i=n.x-e.x,s=n.z-e.z,r=t+e.r,a=i*i+s*s;if(a<r*r){let o=Math.sqrt(a)||.001;n.x=e.x+i/o*r,n.z=e.z+s/o*r}}for(let e of Us.boxes)if(n.x>e.minX-t&&n.x<e.maxX+t&&n.z>e.minZ-t&&n.z<e.maxZ+t){let i=n.x-(e.minX-t),s=e.maxX+t-n.x,r=n.z-(e.minZ-t),a=e.maxZ+t-n.z,o=Math.min(i,s,r,a);o===i?n.x=e.minX-t:o===s?n.x=e.maxX+t:o===r?n.z=e.minZ-t:n.z=e.maxZ+t}}function bM(n){if(qt!==Wt.PLAYING)return;if(Ul+=n,Ba=Math.max(0,Ba-n),R.invuln=Math.max(0,R.invuln-n),Qu-=n,Bu-=n,Al>0&&(Al-=n,Al<=0&&Ju.classList.remove("show")),rs=Math.max(0,rs-n),rs<=0&&(sn=0),Ol=Math.max(0,Ol-n),R.dead){R.deathT+=n,R.deathT>.9&&(Xr=1,Yp(!1));return}R.stamina=Math.min(100,R.stamina+n*(R.rollT>0?0:26)),R.rollCd-=n,R.shoveCd-=n,R.shoveT=Math.max(0,R.shoveT-n),R.throwT=Math.max(0,R.throwT-n);let t=(cn.d||cn.arrowright?1:0)-(cn.a||cn.arrowleft?1:0)+vn.x+es.x,e=(cn.s||cn.arrowdown?1:0)-(cn.w||cn.arrowup?1:0)+vn.y+es.z,i=Math.hypot(t,e),s=Math.min(1,i);if(un.roll)if(R.rollT<=0&&R.rollCd<=0&&R.stamina>=30){R.rollDir=i>.1?Math.atan2(e,t):R.angle,R.rollT=.42,R.rollCd=.5,R.stamina-=30,R.invuln=Math.max(R.invuln,.42),jt("roll");for(let l=0;l<6;l++)ye(hi,R.x,.15,R.z,k(.5,.9),.3,.3,.3,.32,.35,k(-1,1),k(.2,.6),k(-1,1),{grow:.9,drag:2})}else R.stamina<30&&Jn("TOO EXHAUSTED TO ROLL");un.shove&&Xp(),un.nade&&_M();for(let l in un)un[l]=!1;if(R.rollT>0)R.rollT-=n,R.vx=Math.cos(R.rollDir)*12.5,R.vz=Math.sin(R.rollDir)*12.5;else{let l=i>.05?t/i*R.speed*s:0,h=i>.05?e/i*R.speed*s:0,f=Math.min(1,n*14);R.vx+=(l-R.vx)*f,R.vz+=(h-R.vz)*f}R.x+=(R.vx+R.kbx)*n,R.z+=(R.vz+R.kbz)*n;let r=Math.exp(-n*7);R.kbx*=r,R.kbz*=r,R.x=_e(R.x,-He.x,He.x),R.z=_e(R.z,-He.z,He.z),Vu(R,R.r);let a=Math.hypot(R.vx,R.vz);if(R.moveAmt=R.rollT>0?0:Math.min(1,a/R.speed),a>.3&&(R.moveDir=Math.atan2(R.vz,R.vx)),R.moveAmt>.2){let l=Math.floor(R.walk/Math.PI);l!==R.lastStep&&(R.lastStep=l,jt("step",{pan:0}))}if(Vr&&pe.length){let l=Vl();R.angle=Math.atan2(l.z-R.z,l.x-R.x)}else Fs||!ud()&&On&&a>.5&&(R.angle+=ju(R.angle,R.moveDir)*Math.min(1,n*10));if((De.down||cn.space||Vr||Cl)&&R.rollT<=0)if(R.weapon)$l();else{let l=Vl();l&&Nn(l.x,l.z,R.x,R.z)<2.6&&((Vr||Fs)&&(R.angle=Math.atan2(l.z-R.z,l.x-R.x)),Xp())}R.recoil=Math.max(0,R.recoil-n*7),R.weapon?(Wr-=n,(Wr<=0||R.ammo<=0)&&gM()):(ns-=n,ns<=0&&!dn.length&&fM());for(let l=dn.length-1;l>=0;l--){let h=dn[l];if(h.life-=n,h.phase+=n,Nn(h.x,h.z,R.x,R.z)<R.r+.9){cm(h),dn.splice(l,1);continue}h.life<=0&&(dn.splice(l,1),je.visible=!1,Jn("SUPPLY DROP LOST \u2014 KEEP MOVING"),ns=k(6,9))}for(let l=Pi.length-1;l>=0;l--){let h=Pi[l];if(h.life-=n,R.hp<R.maxHp&&Nn(h.x,h.z,R.x,R.z)<R.r+.8){let f=Math.min(30,R.maxHp-R.hp);R.hp+=f,jt("heal"),zl("+"+Math.round(f)+" HP",h.x,h.z,"heal");for(let d=0;d<16;d++)ye(Kn,R.x+k(-.4,.4),k(.3,1.8),R.z+k(-.4,.4),k(.5,1),.08,.6,2.4,1,1,0,k(.6,1.6),0);h.m.visible=!1,Pi.splice(l,1);continue}h.life<=0&&(h.m.visible=!1,Pi.splice(l,1))}for(let l=Hr.length-1;l>=0;l--){let h=Hr[l];h.fuse-=n,h.vy-=16*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n,h.y<.09&&(h.y=.09,Math.abs(h.vy)>1.5&&jt("bounce",{pan:_e((h.x-R.x)/14,-1,1),vol:.7}),h.vy=Math.abs(h.vy)*.32,h.vx*=.55,h.vz*=.55),Vu(h,.1),h.m.position.set(h.x,h.y,h.z),h.m.rotation.x+=n*9,h.m.userData.led.visible=Math.sin(h.fuse*(h.fuse<.6?40:14))>0,h.fuse<=0&&(h.m.visible=!1,Hr.splice(l,1),hm(h.x,h.z))}let c=Xl(Ae);Ci>0?(Ci-=n,Ci<=0&&(Ae++,om(),R.weapon||(ns=Math.min(ns,2.8)))):Ds<c.count&&(Pa-=n,Pa<=0&&pe.length<Math.min(15,c.count)&&(td(),Pa=c.gap)),Ae===6&&!Rl&&Ds>=Math.floor(c.count/2)&&(Rl=!0,Le=td("boss"),Ut("bossBar").classList.add("show"),Jn("\u26A0 THE ABOMINATION HAS ENTERED THE ZONE"),jt("roar",{pitch:55,dur:2,vol:1.2}),oe=Math.max(oe,.7));for(let l=Zn.length-1;l>=0;l--){let h=Zn[l];if(h.px=h.x,h.pz=h.z,h.x+=h.vx*n,h.z+=h.vz*n,h.y+=h.vy*n,h.life-=n,h.enemy?(h.vy-=2.5*n,h.glob.position.set(h.x,h.y,h.z),Math.random()<.7&&ye(Kn,h.x,h.y,h.z,.35,.14,.5,1.6,.15,.8,k(-.2,.2),k(-.1,.3),k(-.2,.2),{grow:-.1})):(h.mesh.position.set(h.x,h.y,h.z),h.mesh.scale.z=Math.min(1,h.mesh.scale.z+n*14)),h.life<=0||h.y<=.05||Math.abs(h.x)>70||Math.abs(h.z)>70){h.enemy&&Pl(h.x,.1,h.z),$n(Zn,h,Br);continue}if(MM(h.px,h.pz,h.x,h.z,h.y)){h.enemy?Pl(h.x,h.y,h.z):Gp(h.x,h.y,h.z),$n(Zn,h,Br);continue}if(h.enemy){R.rollT<=0&&ed(h.px,h.pz,h.x,h.z,R.x,R.z,R.r+.2)&&(kr(10,"acid"),Pl(R.x,1.2,R.z),$n(Zn,h,Br));continue}let f=!1;for(let d=pe.length-1;d>=0;d--){let u=pe[d];if(ed(h.px,h.pz,h.x,h.z,u.x,u.z,u.r+h.r)){let m=u.type!=="boss"&&Math.random()<(oM[R.weapon]||.1)*(u.type==="brute"?.4:1);u.hp-=h.damage*(m?2.5:1),u.flash=.08,ld++;let x=Math.hypot(h.vx,h.vz)||1,g=u.type==="brute"||u.type==="boss",p=g?.02:R.weapon==="SHOTGUN"?.1:.16;u.x+=h.vx/x*p,u.z+=h.vz/x*p,!g&&R.weapon==="SHOTGUN"&&(u.stagger=Math.max(u.stagger,.18)),ka(h.x,m?1.75*u.model.baseScale:k(1,1.5)*u.model.baseScale,h.z,h.vx/x,h.vz/x,m?12:6),u.type==="brute"&&!m&&Math.random()<.5&&Gp(h.x,1.3,h.z),Math.random()<.25&&Li.add(u.x+h.vx/x*k(.6,1.4),u.z+h.vz/x*k(.6,1.4),k(.5,1),Math.random()*4|0),jt("flesh",{pan:_e((u.x-R.x)/14,-1,1),vol:.8}),$n(Zn,h,Br),f=!0,u.hp<=0&&dd(u,h,m?"head":"");break}}}for(let l of pe){let h=ql[l.type],f=l.type==="brute"||l.type==="boss";l.flash=Math.max(0,l.flash-n),l.attack=Math.max(0,l.attack-n),l.attackCd-=n,l.spitAnim=Math.max(0,l.spitAnim-n*2.2),l.stagger=Math.max(0,l.stagger-n),!l.inside&&(Math.abs(l.x)<He.x-.5&&Math.abs(l.z)<He.z-.5||Nn(l.x,l.z,l.mouthX,l.mouthZ)<1.2)&&(l.inside=!0);let d=l.inside?R.x:l.mouthX,u=l.inside?R.z:l.mouthZ,m=d-l.x,x=u-l.z,g=Math.hypot(m,x)||1,p=R.x-l.x,y=R.z-l.z,_=Math.hypot(p,y)||1,v=_e(-p/14,-1,1),P=0,E=0,T=1;if(l.type==="chaser"||l.type==="runner")l.inside&&_<l.r+R.r+.35?(l.attackCd<=0&&(l.attack=.5,l.attackCd=h.cd,jt("snarl",{pan:v,vol:.7})),l.attack>0&&l.attack<.3&&!l.swung&&(l.swung=!0,R.rollT<=0&&kr(h.dmg)),l.attack<=0&&(l.swung=!1),P=m/g*.15,E=x/g*.15):(P=m/g,E=x/g);else if(f){if(l.chargeCd-=n,l.windup>0?(l.windup-=n,l.windup<=0&&(l.charging=1.15,l.chargeDir=Math.atan2(y,p),l.chargeHit=!1)):l.charging>0?(l.charging-=n,P=Math.cos(l.chargeDir),E=Math.sin(l.chargeDir),T=3.1,Math.random()<.5&&ye(hi,l.x,.2,l.z,k(.6,1),.4,.3,.28,.26,.45,k(-.5,.5),k(.2,.6),k(-.5,.5),{grow:1,drag:2}),!l.chargeHit&&_<l.r+R.r+.3&&R.rollT<=0&&(l.chargeHit=!0,kr(h.dmg+6,"charge"),R.kbx=Math.cos(l.chargeDir)*11,R.kbz=Math.sin(l.chargeDir)*11,oe=Math.max(oe,.8),jt("slam",{pan:v,vol:.7})),l.charging<=0&&(l.chargeCd=k(4,7))):l.inside&&_<l.r+R.r+(l.type==="boss"?1.6:.7)?(l.attackCd<=0&&(l.attack=.8,l.attackCd=h.cd,l.swung=!1,jt("roar",{pan:v,vol:.6,pitch:l.type==="boss"?55:80,dur:.7})),l.attack>0&&l.attack<.36&&!l.swung&&(l.swung=!0,l.type==="boss"?yM():(oe=Math.max(oe,.45),jt("slam",{pan:v,vol:.5}),_<l.r+R.r+1.1&&R.rollT<=0&&(kr(h.dmg,"smash"),R.kbx=p/_*7,R.kbz=y/_*7))),P=m/g*.1,E=x/g*.1):l.inside&&_>5&&_<14&&l.chargeCd<=0&&l.attack<=0?(l.windup=.8,jt("roar",{pan:v,vol:.9,pitch:l.type==="boss"?50:72,dur:1})):(P=m/g,E=x/g),l.moving&&_<22){let I=Math.floor(l.walk/Math.PI);I!==l.lastStep&&(l.lastStep=I,jt("stomp",{pan:v,vol:_e(1.2-_/18,.1,1)*(l.type==="boss"?1.6:.8)}),l.type==="boss"&&(oe=Math.max(oe,.12*za)))}}else if(!l.inside)P=m/g,E=x/g;else{let I=_>15?1:_<11?-1:0;if(P=p/_*I-y/_*l.strafe*.34,E=y/_*I+p/_*l.strafe*.34,Math.random()<n*.2&&(l.strafe*=-1),l.shoot-=n,l.shoot<=0&&_<28.8&&l.stagger<=0&&(l.spitAnim=1,l.pendingSpit=.32,l.shoot=k(1.9,2.7),jt("retch",{pan:v,vol:_e(1.4-_/25,.3,1)})),l.pendingSpit>0&&(l.pendingSpit-=n,l.pendingSpit<=0)){let F=Math.atan2(y,p),N=245*nm,B=l.x+Math.cos(F)*.4,q=l.z+Math.sin(F)*.4,X=_/N;lm(B,1.65,q,Math.cos(F)*N,Math.sin(F)*N,!0,1,.17,2.6,(1.15-1.65)/X+1.25*X)}}if(l.detour>0&&l.charging<=0){l.detour-=n;let I=Math.cos(l.detourSide*1.45),F=Math.sin(l.detourSide*1.45),N=P*I-E*F;E=P*F+E*I,P=N}l.stagger>0&&(P*=.1,E*=.1),l.ox=l.x,l.oz=l.z,l.x+=l.kvx*n,l.z+=l.kvz*n;let A=Math.exp(-n*6);l.kvx*=A,l.kvz*=A;let M=Math.hypot(P,E);l.moving=M>.05,l.x+=P*l.speed*T*n,l.z+=E*l.speed*T*n,l.want=M*l.speed*T*n;let b=l.charging>0?l.chargeDir:l.inside||M<.05?Math.atan2(y,p):Math.atan2(E,P);l.facing+=ju(l.facing,b)*Math.min(1,n*(l.charging>0?3:7)),l.groan-=n,l.groan<=0&&(l.groan=k(3,8),_<24&&Bu<=0&&(Bu=.45,jt(f?"roar":"groan",{pan:v,vol:_e(1.2-_/24,.15,1)*(f?.5:1),pitch:l.type==="ranged"?85:f?70:l.type==="runner"?k(150,190):k(95,140),dur:k(.9,1.6)})))}for(let l=0;l<pe.length;l++){let h=pe[l];for(let u=l+1;u<pe.length;u++){let m=pe[u],x=m.x-h.x,g=m.z-h.z,p=h.r+m.r,y=x*x+g*g;if(y<p*p&&y>1e-6){let _=Math.sqrt(y),v=p-_,P=m.r/p,E=h.r/p;h.x-=x/_*v*P,h.z-=g/_*v*P,m.x+=x/_*v*E,m.z+=g/_*v*E}}if(h.inside){let u=h.x-R.x,m=h.z-R.z,x=h.r+R.r,g=u*u+m*m;if(g<x*x&&R.rollT<=0){let p=Math.sqrt(g)||.001;h.x=R.x+u/p*x,h.z=R.z+m/p*x}h.x=_e(h.x,-He.x-.5,He.x+.5),h.z=_e(h.z,-He.z-.5,He.z+.5)}let f=h.x,d=h.z;Vu(h,h.r),h.moving&&h.want>1e-4&&h.ox!==void 0&&(Math.hypot(h.x-h.ox,h.z-h.oz)<h.want*.35?h.stuckT=(h.stuckT||0)+n:h.stuckT=Math.max(0,(h.stuckT||0)-n*2),h.stuckT>.45&&(h.stuckT=0,h.detour=k(.9,1.6),h.detourSide=Math.random()<.5?-1:1)),h.charging>0&&Math.abs(h.x-f)+Math.abs(h.z-d)>.05&&(h.charging=0,h.chargeCd=k(4,7),h.stagger=.9,oe=Math.max(oe,.35),jt("slam",{vol:.5}))}if(R.hp<=0){R.hp=0,R.dead=!0,R.deathT=0,Xr=.35,R.weapon=null,R.deathAnim={model:Rn,deadT:0,fallDir:-1},jt("hurt"),ka(R.x,1.2,R.z,0,0,20),Li.add(R.x,R.z,2.4,0);return}if(Ci<=0&&Ds>=c.count&&qr>=c.count&&pe.length===0&&(Ae<6||Rl)){if(_n+=500,zl("WAVE CLEAR +500",R.x,R.z,"gold"),Ae>=6){Yp(!0);return}Ci=5,R.hp=Math.min(R.maxHp,R.hp+15),R.grenades=Math.min(3,R.grenades+1),Jn("WAVE "+Ae+` CLEARED  \u2022  +500
+15 HP  \u2022  +1 GRENADE`),jt("heal")}}function qp(n){let t=Math.floor(n);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function Yp(n){if(qt=n?Wt.VICTORY:Wt.GAME_OVER,Ua.classList.remove("playing"),De.down=!1,_n>Rs){Rs=_n;try{localStorage.setItem("afterdarkBest",String(Rs))}catch{}}Ut("best").textContent=Ls(Rs),Il.classList.remove("hidden"),Va.textContent=n?"RUN IT BACK":"RETRY RUN",Ut("statusLine").textContent=n?"MISSION COMPLETE  \u2022  SUNRISE ACHIEVED":"SIGNAL LOST  \u2022  SUBJECT OVERRUN",id.innerHTML=n?"SUNRISE<br><span>SECURED.</span>":"YOU BECAME<br><span>THE HUNT.</span>";let t=Fl?Math.round(ld/Fl*100):0;sd.innerHTML=n?"All six waves cleared. You survived the quarantine.<br><br>Score <b>"+Ls(_n)+'</b> \xB7 Rank <span class="rank">'+Hp()+"</span><br><small>"+Ia+" infected eliminated \xB7 "+ad+" weapons collected \xB7 "+qp(Ul)+" survived</small>":"The infected overran your position.<br><br>Score <b>"+Ls(_n)+'</b> \xB7 Rank <span class="rank">'+Hp()+"</span><br><small>Wave "+Math.min(Ae,6)+" \xB7 "+Ia+" infected eliminated \xB7 Best "+Ls(Rs)+"</small>",document.querySelector(".eyebrow").textContent=n?"TRANSMISSION // ALL CLEAR":"TRANSMISSION // SIGNAL LOST",document.querySelector(".feature-row").innerHTML=[Ia+" KILLS",od+" HEADSHOTS",t+"% ACCURACY","BEST COMBO \xD7"+Nl,cd+" BLAST KILLS",qp(Ul)+" SURVIVED"].map(e=>'<span class="feature">'+e+"</span>").join(""),Ut("banner").classList.remove("show"),Ut("bossBar").classList.remove("show"),jt(n?"victory":"gameover")}function Jl(){qt===Wt.PLAYING?(qt=Wt.PAUSED,Il.classList.remove("hidden"),Ua.classList.remove("playing"),id.innerHTML="TAKE A<br><span>BREATHER.</span>",sd.textContent="The quarantine is paused. Enemies, weapon timers, and physics are frozen.",Va.textContent="RESUME SURVIVAL",document.querySelector(".eyebrow").textContent="SYSTEM PAUSED",document.querySelector(".feature-row").innerHTML='<span class="feature">Simulation frozen</span><span class="feature">Press P to resume</span>',De.down=!1):qt===Wt.PAUSED&&(qt=Wt.PLAYING,Il.classList.add("hidden"),Ua.classList.add("playing"))}function Kl(){id.innerHTML="THE NIGHT<br><span>IS HUNGRY.</span>",sd.textContent="Six waves stand between you and sunrise. Timed weapon drops are your only advantage. Roll through attacks, shove when unarmed, and save grenades for the riot-armoured brutes. Something big comes with wave six.",document.querySelector(".eyebrow").textContent="Emergency Broadcast // 06",document.querySelector(".feature-row").innerHTML='<span class="feature">6 escalating waves</span><span class="feature">5 infected types + boss</span><span class="feature">Timed weapon drops</span><span class="feature">Grenades \xB7 roll \xB7 shove</span>',Va.textContent="ENTER THE QUARANTINE"}function EM(){[[-6,-3],[4,-6],[-11,7],[9,3],[2,10],[-3,-12],[14,-9]].forEach(([t,e],i)=>{let s=Yl(Gr,sm),r=i===3?"ranged":"chaser";Object.assign(s,{active:!0,type:r,x:t,z:e,facing:Math.random()*6.28,flash:0,attack:0,spitAnim:0,walk:Math.random()*6,moving:i%2===0,speedNorm:.5,wanderA:Math.random()*6.28}),rm(s,r),zr.push(s)})}var As=new D(0,1,0),Gu=new D,Fr=new D,Or=new D,Wu=0,Xu=0,ji=null,Gl=0,um=1;function SM(n,t){ln+=t;for(let o=ci.length-1;o>=0;o--){let c=ci[o];c.vy-=c.grav*t;let l=Math.exp(-c.drag*t);c.vx*=l,c.vy*=c.grav?1:l,c.vz*=l,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.rot+=c.spin*t,c.life-=t,c.floor&&c.y<.03&&(c.y=.03,c.vy*=-.2,c.vx*=.5,c.vz*=.5),c.life<=0&&$n(ci,c,hd)}for(Wu+=t*(yn.low?22:40);Wu>=1;){Wu-=1;for(let o of Us.fires)ye(Kn,o.x+k(-.18,.18),o.y,o.z+k(-.18,.18),k(.35,.8),k(.25,.5),3.2,k(1,1.6),.25,1,k(-.2,.2),k(1.4,2.6),k(-.2,.2),{grow:-.25,drag:.5}),Math.random()<.3&&ye(hi,o.x+k(-.15,.15),o.y+.9,o.z+k(-.15,.15),k(2.2,3.5),.5,.07,.065,.06,.55,k(-.2,.4),k(.9,1.5),k(-.2,.2),{grow:2.2,drag:.25,fadeIn:!0}),Math.random()<.08&&ye(Kn,o.x,o.y+.3,o.z,k(1,2),.04,4,1.6,.3,1,k(-.6,.6),k(2,4),k(-.6,.6),{drag:.8})}if(!yn.low&&qt!==Wt.PAUSED)for(Xu+=t*70;Xu>=1;)Xu-=1,ye(Fa,As.x+k(-14,14),.05,As.z+k(-10,10),.14,.05,.55,.6,.7,.45,k(-.3,.3),k(.8,1.4),k(-.3,.3),{grav:9});if(dn.length&&je.visible){let o=dn[0],c=Math.sin(ln*12)>0;je.userData.strobe.visible=c,je.userData.beam.material.opacity=.28+Math.sin(ln*4)*.08,wl.position.set(o.x,1.2,o.z),wl.intensity=c?30:14,Math.random()<t*22&&ye(hi,o.x+.55,.7,o.z,k(2.5,4),.35,.9,.22,.12,.45,k(-.1,.3),k(.8,1.4),k(-.2,.2),{grow:1.8,drag:.3,fadeIn:!0}),Math.random()<t*30&&ye(Kn,o.x+.55,.72,o.z,.25,.25,6,1.4,.4,1,k(-.3,.3),k(.5,1.5),k(-.3,.3)),zu-=t,zu<=0&&qt===Wt.PLAYING&&(zu=1.2,jt("beacon",{pan:_e((o.x-R.x)/14,-1,1),vol:.5}))}else wl.intensity=0;for(let o of Oa)o.m.visible&&(o.vy-=12*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.life-=t,o.y<.015&&(o.y=.015,o.vy*=-.35,o.vx*=.55,o.vz*=.55),o.m.position.set(o.x,o.y,o.z),o.m.rotation.set(o.life*17,o.life*9,Math.PI/2),o.life<=0&&(o.m.visible=!1));Li.update(t);for(let o of Pi)o.m.rotation.y+=t*1.4,o.m.position.y=.05+Math.sin(ln*3+o.x)*.05,o.m.visible=o.life>3||Math.sin(ln*16)>0;if(Ll.intensity*=Math.exp(-n*7),Cn.visible){Dl+=t;let o=Dl/.45;Cn.scale.setScalar(.5+o*7.5),Cn.material.opacity=Math.max(0,1-o),o>=1&&(Cn.visible=!1)}qt!==Wt.PAUSED&&(ku-=n,ku<=0&&(ku=k(11,24),Ri=1,Ml=k(.35,1.8)),Ml>0&&(Ml-=n,Ml<=0&&(jt("thunder",{pan:k(-.6,.6),vol:k(.7,1.1)}),oe=Math.max(oe,.12))));for(let o of pe)o.model.root.position.set(o.x,0,o.z),o.model.root.rotation.y=Math.PI/2-o.facing,Uu(o,t,qt===Wt.PLAYING&&o.moving,ln);for(let o=is.length-1;o>=0;o--){let c=is[o];if(c.fountain>0&&t>0){c.fountain-=t,c.model.neck.getWorldPosition(Or);for(let l=0;l<2;l++)ye(Fa,Or.x,Or.y,Or.z,k(.4,.8),k(.03,.06),.3,0,0,1,k(-1.2,1.2),k(1.5,4)*c.fountain,k(-1.2,1.2),{grav:14,floor:!0})}Nu(c,t)&&$n(is,c,Gr)}for(let o of zr){if(o.moving){o.wanderA+=t*.25;let c=.5;o.x+=Math.cos(o.wanderA)*c*t,o.z+=Math.sin(o.wanderA)*c*t,o.facing=o.wanderA}o.model.root.position.set(o.x,0,o.z),o.model.root.rotation.y=Math.PI/2-o.facing,Uu(o,t,o.moving,ln)}if(R&&(Rn.root.position.set(R.x,0,R.z),R.dead||(Rn.root.rotation.y=Math.PI/2-R.angle),Np(Rn,R,t,ln)),Ku-=t,Ku<=0&&(Ps.visible=!1,Na.intensity=Math.max(0,Na.intensity-n*900)),qt!==Wt.MENU&&R&&!R.dead){Rn.torch.getWorldPosition(Or),Un.position.copy(Or),Un.target.position.set(R.x+Math.cos(R.angle)*11,0,R.z+Math.sin(R.angle)*11);let o=R.hp<35&&Math.random()<.06?.25:1;if(Un.intensity=230*o,Is.visible=!!R.weapon&&!On&&qt===Wt.PLAYING,Is.visible){let c=Rn.guns[R.weapon];Ve.set(0,.02,c.userData.muzzle).applyMatrix4(c.matrixWorld);let l=Is.geometry.attributes.position;l.setXYZ(0,Ve.x,Ve.y,Ve.z),l.setXYZ(1,Ve.x+Math.cos(R.angle)*18,Ve.y,Ve.z+Math.sin(R.angle)*18),l.needsUpdate=!0}}else Un.intensity=qt===Wt.MENU?0:Un.intensity*.9,Is.visible=!1;if(Rn.root.visible=qt!==Wt.MENU,qt===Wt.MENU){let o=ln*.05;Gu.set(Math.sin(o)*17,5.5+Math.sin(ln*.13)*1.2,Math.cos(o)*17),Fr.set(0,1.6,0)}else{let o=R.dead?0:R.weapon?3.6:2;Fr.set(R.x+Math.cos(R.angle)*o,.9,R.z+Math.sin(R.angle)*o),Gu.set(Fr.x,Fr.y+(R.dead?7:6.6),Fr.z+(R.dead?6.5:9.2))}let i=1-Math.exp(-n*(qt===Wt.MENU?1.2:4.5));hn.position.lerp(Gu,i),As.lerp(Fr,i),oe=Math.max(0,oe-n*2.2),hn.lookAt(As),ji&&(hn.position.set(ji[0],ji[1],ji[2]),hn.lookAt(ji[3],ji[4],ji[5])),oe>0&&za&&(hn.position.x+=k(-oe,oe)*.35,hn.position.y+=k(-oe,oe)*.35,hn.rotation.z+=k(-oe,oe)*.02);let s=52/An.shadow.mapSize.x,r=Math.round(As.x/s)*s,a=Math.round(As.z/s)*s;if(An.target.position.set(r,0,a),An.position.set(r-14,30,a-12),Us.update(ln,t,As),qt===Wt.VICTORY?on=Math.min(1,on+n*.2):qt===Wt.MENU&&(on=0),ne.fog.color.copy(rd).lerp(Qy,on),ne.background.copy(ne.fog.color),Tl.intensity=.65+on*1.4,Tl.color.setRGB(.32+on*.6,.39+on*.35,.54+on*.1),An.intensity=1+on*1.8,An.color.setRGB(.62+on*.38,.71+on*.1,.9-on*.35),Ri>0){Ri=Math.max(0,Ri-n*2.6);let o=Ri>.78||Ri>.45&&Ri<.58?1:Ri<.45?Ri*.3:.1;An.intensity+=o*9,Tl.intensity+=o*2.2,ne.background.lerp(new _t(.5,.58,.75),o*.35)}ne.fog.density=.026-on*.01,ss=Math.max(0,ss-n*1.6),Ca.uniforms.uTime.value=ln,Ca.uniforms.uDamage.value=ss,Ca.uniforms.uLow.value=R&&qt!==Wt.MENU?_e((35-R.hp)/35,0,1):0,Ca.uniforms.uDawn.value=on;for(let o=0;o<3;o++)$p[o].write(ci,o);Qn.update(n,R?R.hp/100:1,qt===Wt.PLAYING)}var El=Ut("pickupLabel"),qu=Ut("pickupArrow"),Yu=Ut("crosshair");function TM(n){if(!R)return;Ut("hp").textContent=Math.ceil(Math.max(0,R.hp)),Ut("healthBar").style.width=_e(R.hp,0,100)+"%",Ut("healthBar").style.background=R.hp<35?"#ff5966":"#59e0a0",Ut("weapon").textContent=R.weapon?R.weapon+" \xB7 "+R.ammo:"UNARMED",Ut("staminaBar").style.width=R.stamina+"%",Ut("staminaBar").style.opacity=R.stamina<30?.45:1,Ut("grenades").textContent="GRENADES "+"\u25CF".repeat(R.grenades)+"\u25CB".repeat(Math.max(0,3-R.grenades));let t=sn>=10?4:sn>=6?3:sn>=3?2:1,e=Ut("combo");e.textContent=sn>=2?"COMBO "+sn+(t>1?"  \xD7"+t:""):"",e.classList.toggle("hot",t>1),Le&&(Ut("bossFill").style.width=_e(Le.hp/Le.maxHp*100,0,100)+"%");let i=Ut("banner");if(qt===Wt.PLAYING&&Ci>0?(i.innerHTML="WAVE "+(Ae+1)+" INCOMING<small>"+Math.ceil(Ci)+"</small>",i.classList.add("show")):i.classList.remove("show"),Ut("hint").classList.toggle("show",qt===Wt.PLAYING&&Ol>0),La&&(Ut("fpsMeter").textContent=Math.round(Gl)+" FPS"),RM(),Ut("timer").textContent=R.weapon?Math.ceil(Wr)+"s":dn.length?Math.ceil(dn[0].life)+"s DROP":Math.ceil(Math.max(0,ns))+"s",Ut("timer").style.color=!R.weapon&&!dn.length?"#8ea0b4":"#ffd166",Ut("wave").textContent=String(Math.min(Ae,6)).padStart(2,"0")+" / 06",Ut("score").textContent=Ls(_n),Ut("best").textContent=Ls(Rs),qt===Wt.PLAYING){let s=Math.max(0,Xl(Ae).count-qr)+(Le?1:0);Ut("statusLine").textContent=Ci>0?"WAVE "+Ae+" CLEARED  \u2022  CATCH YOUR BREATH":"WAVE "+Ae+"/6  \u2022  "+s+" INFECTED REMAINING"+(R.weapon?"":"  \u2022  FIND A WEAPON  \u2022  SHOVE TO SURVIVE")}if(dn.length&&qt===Wt.PLAYING){let s=dn[0],r=Vp(s.x,1.6,s.z),a=!r.behind&&r.x>20&&r.x<kl-20&&r.y>20&&r.y<Hl-20;if(El.style.display=a?"block":"none",qu.style.display=a?"none":"block",a)El.style.transform=`translate(${r.x}px,${r.y}px) translate(-50%,-100%)`,El.textContent=s.type+" \xB7 "+Math.ceil(s.life)+"s";else{let o=kl/2,c=Hl/2,l=r.x-o,h=r.y-c;r.behind&&(l=-l,h=-h);let f=Math.atan2(h,l),d=Math.min(o-34,c-34)/Math.max(Math.abs(Math.cos(f))*(Math.min(o-34,c-34)/(o-34)),Math.abs(Math.sin(f))*(Math.min(o-34,c-34)/(c-34)));qu.style.transform=`translate(${o+Math.cos(f)*d}px,${c+Math.sin(f)*d}px) translate(-50%,-50%) rotate(${f}rad)`}}else El.style.display="none",qu.style.display="none";for(let s of Bl){if(s.t<=0)continue;s.t-=n*.8,s.y+=n*.8;let r=Vp(s.x,s.y,s.z);s.el.style.transform=`translate(${r.x}px,${r.y}px) translate(-50%,-50%) scale(${1+(1-s.t)*.2})`,s.el.style.opacity=Math.min(1,s.t*2.5),s.t<=0&&(s.el.className="popup")}if(Yu.style.display=qt===Wt.PLAYING&&De.inside&&!On?"block":"none",Yu.style.display==="block"){let s=1+R.recoil*.6;Yu.style.transform=`translate(${De.px}px,${De.py}px) translate(-50%,-50%) scale(${s})`}}var dm=Ut("radar"),wM=dm.getContext("2d"),AM={chaser:"#ff5c66",runner:"#ff9466",ranged:"#a6ff5c",brute:"#ffb020",boss:"#ff2a1a"};function RM(){let n=dm.width,t=n/2,e=26,i=wM;if(i.clearRect(0,0,n,n),qt===Wt.MENU)return;i.save(),i.translate(t,t),i.fillStyle="rgba(4,10,14,.72)",i.beginPath(),i.arc(0,0,t-2,0,6.283),i.fill(),i.strokeStyle="rgba(120,200,160,.25)",i.lineWidth=2;for(let o of[.33,.66,1])i.beginPath(),i.arc(0,0,(t-3)*o,0,6.283),i.stroke();let s=ln*2.2,r=i.createConicGradient?i.createConicGradient(s-.9,0,0):null;r&&(r.addColorStop(0,"rgba(90,255,170,0)"),r.addColorStop(.14,"rgba(90,255,170,.22)"),r.addColorStop(.145,"rgba(90,255,170,0)"),i.fillStyle=r,i.beginPath(),i.arc(0,0,t-3,0,6.283),i.fill()),i.beginPath(),i.arc(0,0,t-2,0,6.283),i.clip();let a=(o,c,l)=>{let h=(o-R.x)/e*(t-6),f=(c-R.z)/e*(t-6),d=Math.hypot(h,f);if(d>t-8){if(!l)return null;h*=(t-8)/d,f*=(t-8)/d}return[h,f]};for(let o of dn){let c=a(o.x,o.z,!0);c&&Math.sin(ln*10)>-.3&&(i.fillStyle="#ffd166",i.fillRect(c[0]-5,c[1]-5,10,10))}for(let o of Pi){let c=a(o.x,o.z,!1);c&&(i.fillStyle="#7dffb0",i.fillRect(c[0]-5,c[1]-1.5,10,3),i.fillRect(c[0]-1.5,c[1]-5,3,10))}for(let o of pe){let c=a(o.x,o.z,o.type==="boss");if(!c)continue;let l=o.type==="boss"?9+Math.sin(ln*8)*2:o.type==="brute"?6.5:4.2;i.fillStyle=AM[o.type],i.beginPath(),i.arc(c[0],c[1],l,0,6.283),i.fill()}i.rotate(R.angle),i.fillStyle="#e8f6ff",i.beginPath(),i.moveTo(9,0),i.lineTo(-6,6),i.lineTo(-3,0),i.lineTo(-6,-6),i.fill(),i.restore()}function fd(){let n=Ii.getBoundingClientRect(),t=Math.max(2,Math.round(n.width)),e=Math.max(2,Math.round(n.height));Fn.setSize(t,e,!1),Ns.setPixelRatio(Fn.getPixelRatio()),Ns.setSize(t,e),hn.aspect=t/e,hn.fov=t/e<1.1?58:45,hn.updateProjectionMatrix();let i=e*Fn.getPixelRatio()/(2*Math.tan(ip.degToRad(hn.fov/2)));for(let s of $p)s.setScale(i);kl=t,Hl=e}var nd=Math.min(window.devicePixelRatio||1,yn.low?1.3:1.5),Qi=nd,Sl=0,Zu=0;function CM(n){if(Sl+=n,Zu++,Sl<2.5)return;let t=Zu/Sl;Sl=0,Zu=0;let e=Qi;t<45&&Qi>.6?e=Math.max(.6,Qi-.15):t>58&&Qi<nd&&(e=Math.min(nd,Qi+.1)),e!==Qi&&(Qi=e,Fn.setPixelRatio(Qi),fd())}function PM(){let n=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let o of n)if(o&&o.connected){t=o;break}if(!t){es.x=es.z=0,Cl=!1;return}let e=o=>Math.abs(o||0)<.18?0:o,i=o=>!!(t.buttons[o]&&t.buttons[o].pressed),s=o=>i(o)&&!kp[o];es.x=e(t.axes[0]),es.z=e(t.axes[1]);let r=e(t.axes[2]),a=e(t.axes[3]);Cl=i(7)||i(5),(es.x||es.z||r||a||Cl)&&(Fs=!0,On=!1,De.inside=!1),R&&Math.hypot(r,a)>.3&&!R.dead&&(R.angle=Math.atan2(a,r)),s(0)&&(qt===Wt.PLAYING?un.roll=!0:qt!==Wt.PAUSED&&(Kl(),Zl())),s(1)&&(un.shove=!0),(s(3)||s(4))&&(un.nade=!0),s(9)&&Jl(),kp=t.buttons.map(o=>o.pressed)}function fm(n){let t=(n-zp)/1e3||0,e=Math.min(.05,t);Gl=Gl*.95+1/Math.max(.001,t)*.05,zp=n,(qt===Wt.PLAYING||qt===Wt.MENU)&&CM(Math.min(t,.5)),PM();let i=e*Xr;for(let s=0;s<um;s++)bM(i);SM(e,qt===Wt.PAUSED?0:i),TM(e),Ns.render(e),requestAnimationFrame(fm)}function pm(n){let t=Ii.getBoundingClientRect();De.px=n.clientX-t.left,De.py=n.clientY-t.top,De.nx=De.px/t.width*2-1,De.ny=-(De.py/t.height)*2+1,De.inside=!0}window.addEventListener("keydown",n=>{let t=n.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&n.preventDefault(),cn[n.key.toLowerCase()]=!0,cn[t.toLowerCase()]=!0,On=!1,n.key.toLowerCase()==="p"&&!n.repeat&&Jl(),n.key.toLowerCase()==="r"&&!n.repeat&&qt!==Wt.PLAYING&&qt!==Wt.PAUSED&&(Kl(),Zl()),t==="Space"&&qt===Wt.PLAYING&&$l(),!n.repeat&&qt===Wt.PLAYING&&((t==="ShiftLeft"||t==="ShiftRight")&&(un.roll=!0),t==="KeyF"&&(un.shove=!0),t==="KeyG"&&(un.nade=!0)),Fs=!1},{passive:!1});window.addEventListener("keyup",n=>{cn[n.key.toLowerCase()]=!1,cn[n.code.toLowerCase()]=!1});window.addEventListener("blur",()=>{for(let n in cn)cn[n]=!1;De.down=!1});Ii.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&(On=!1,Fs=!1,pm(n))});Ii.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){On=!0;return}if(pm(n),Fs=!1,n.button===2&&qt===Wt.PLAYING&&(un.shove=!0),n.button===0){De.down=!0;try{Ii.setPointerCapture(n.pointerId)}catch{}qt===Wt.PLAYING&&$l()}});window.addEventListener("pointerup",()=>De.down=!1);Ii.addEventListener("pointerleave",()=>{De.inside=!1});Ii.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden&&qt===Wt.PLAYING&&Jl()});var Os=Ut("movePad"),mm=Ut("moveKnob"),Ha=Ut("fireTouch");function gm(n){let t=Os.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,s=Math.max(22,t.width*.34),r=(n.clientX-e)/s,a=(n.clientY-i)/s,o=Math.hypot(r,a);o>1&&(r/=o,a/=o),vn.x=r,vn.y=a,mm.style.transform="translate(calc(-50% + "+r*s+"px), calc(-50% + "+a*s+"px))"}function pd(n){vn.pointerId!==null&&n.pointerId!==vn.pointerId||(vn.x=0,vn.y=0,vn.active=!1,vn.pointerId=null,mm.style.transform="translate(-50%,-50%)")}Os.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),On=!0,vn.active=!0,vn.pointerId=n.pointerId;try{Os.setPointerCapture(n.pointerId)}catch{}gm(n)});Os.addEventListener("pointermove",n=>{vn.active&&n.pointerId===vn.pointerId&&(n.preventDefault(),gm(n))});Os.addEventListener("pointerup",pd);Os.addEventListener("pointercancel",pd);Os.addEventListener("lostpointercapture",pd);Ha.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),On=!0,Vr=!0;try{Ha.setPointerCapture(n.pointerId)}catch{}qt===Wt.PLAYING&&R.weapon&&$l()});function md(){Vr=!1}Ha.addEventListener("pointerup",md);Ha.addEventListener("pointercancel",md);Ha.addEventListener("lostpointercapture",md);for(let[n,t]of[["rollTouch","roll"],["nadeTouch","nade"]])Ut(n).addEventListener("pointerdown",e=>{e.preventDefault(),e.stopPropagation(),On=!0,qt===Wt.PLAYING&&(un[t]=!0)});var $u=Ut("settings");Ut("settingsToggle").addEventListener("click",()=>{$u.hidden=!$u.hidden,Ut("settingsToggle").setAttribute("aria-expanded",String(!$u.hidden))});var Da=Ut("volume");Da.value=Zp("afterdarkVolume",80);Qn.setVolume(Da.value/100);Da.addEventListener("input",()=>{Qn.setVolume(Da.value/100),Ga("afterdarkVolume",Da.value)});Ut("shakeToggle").checked=!!za;Ut("shakeToggle").addEventListener("change",n=>{za=n.target.checked?1:0,Ga("afterdarkShake",za)});Ut("fpsToggle").checked=La;Ut("fpsToggle").addEventListener("change",n=>{La=n.target.checked,Ga("afterdarkFps",La?1:0),La||(Ut("fpsMeter").textContent="")});Va.addEventListener("click",()=>{if(Qn.init(),Qn.setEnabled(li),jt("click"),qt===Wt.PAUSED){Jl();return}Kl(),Zl()});am();EM();new ResizeObserver(fd).observe(Ii);fd();document.body.classList.add("ready");window.__afterdark={get state(){return qt},get wave(){return Ae},get enemies(){return pe.length},get list(){return pe.map(n=>({t:n.type,x:+n.x.toFixed(1),z:+n.z.toFixed(1),in:n.inside,hp:n.hp,ch:n.charging,st:n.stagger}))},get score(){return _n},get player(){return R},begin:()=>{Kl(),Zl()},get fps(){return Math.round(Gl)},camera:n=>{ji=n},set simSteps(n){um=Math.max(1,n|0)},give:n=>{let t={x:R.x,z:R.z,type:n,life:1};cm(t)},nade:()=>{un.nade=!0},boom:(n,t)=>hm(n,t),roll:()=>{un.roll=!0},setWave:n=>{Ae=n,Ds=0,qr=0},spawn:(n,t,e)=>{if(td(e),n!=null){let i=pe[pe.length-1];i.x=n,i.z=t,i.inside=!0}}};requestAnimationFrame(fm);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
