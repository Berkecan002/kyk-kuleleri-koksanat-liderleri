(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const br="170",sc=0,Kr=1,ac=2,ol=1,ll=2,Tn=3,Kn=0,Vt=1,It=2,Xn=0,Ei=1,Yr=2,qr=3,jr=4,rc=5,ii=100,oc=101,lc=102,cc=103,dc=104,hc=200,uc=201,fc=202,pc=203,Ia=204,ka=205,mc=206,gc=207,vc=208,_c=209,yc=210,xc=211,Mc=212,bc=213,Sc=214,Ua=0,Na=1,za=2,Ri=3,Fa=4,Oa=5,Ba=6,Ha=7,cl=0,wc=1,Tc=2,$n=0,Ec=1,Ac=2,Cc=3,Sr=4,Rc=5,Pc=6,Dc=7,dl=300,Pi=301,Di=302,Ga=303,Va=304,Ws=306,qt=1e3,ai=1001,Wa=1002,dn=1003,Lc=1004,ls=1005,mn=1006,Zs=1007,ri=1008,Ln=1009,hl=1010,ul=1011,ns=1012,wr=1013,oi=1014,Cn=1015,is=1016,Tr=1017,Er=1018,Li=1020,fl=35902,pl=1021,ml=1022,cn=1023,gl=1024,vl=1025,Ai=1026,Ii=1027,_l=1028,Ar=1029,yl=1030,Cr=1031,Rr=1033,Is=33776,ks=33777,Us=33778,Ns=33779,Xa=35840,$a=35841,Ka=35842,Ya=35843,qa=36196,ja=37492,Za=37496,Ja=37808,Qa=37809,er=37810,tr=37811,nr=37812,ir=37813,sr=37814,ar=37815,rr=37816,or=37817,lr=37818,cr=37819,dr=37820,hr=37821,zs=36492,ur=36494,fr=36495,xl=36283,pr=36284,mr=36285,gr=36286,Ic=3200,kc=3201,Ml=0,Uc=1,Gn="",bt="srgb",Ui="srgb-linear",Xs="linear",tt="srgb",di=7680,Zr=519,Nc=512,zc=513,Fc=514,bl=515,Oc=516,Bc=517,Hc=518,Gc=519,Jr=35044,Qr="300 es",Rn=2e3,Hs=2001;class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Js=Math.PI/180,vr=180/Math.PI;function ss(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[s&255]+Rt[s>>8&255]+Rt[s>>16&255]+Rt[s>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function Vc(s,e){return(s%e+e)%e}function Qs(s,e,t){return(1-t)*s+t*e}function Wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,n,i,a,r,o,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],u=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],y=i[4],x=i[7],P=i[2],E=i[5],C=i[8];return a[0]=r*v+o*M+l*P,a[3]=r*m+o*y+l*E,a[6]=r*p+o*x+l*C,a[1]=c*v+d*M+f*P,a[4]=c*m+d*y+f*E,a[7]=c*p+d*x+f*C,a[2]=h*v+u*M+g*P,a[5]=h*m+u*y+g*E,a[8]=h*p+u*x+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-n*a*d+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*r-o*c,h=o*l-d*a,u=c*a-r*l,g=t*f+n*h+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(i*c-d*n)*v,e[2]=(o*n-i*r)*v,e[3]=h*v,e[4]=(d*t-i*l)*v,e[5]=(i*a-o*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ea.makeScale(e,t)),this}rotate(e){return this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new Ne;function Sl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wc(){const s=Gs("canvas");return s.style.display="block",s}const eo={};function Zi(s){s in eo||(eo[s]=!0,console.warn(s))}function Xc(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function $c(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Xs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ci(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const to=[.64,.33,.3,.6,.15,.06],no=[.2126,.7152,.0722],io=[.3127,.329],so=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ao=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[Ui]:{primaries:to,whitePoint:io,transfer:Xs,toXYZ:so,fromXYZ:ao,luminanceCoefficients:no,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:to,whitePoint:io,transfer:tt,toXYZ:so,fromXYZ:ao,luminanceCoefficients:no,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});let hi;class Yc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hi===void 0&&(hi=Gs("canvas")),hi.width=e.width,hi.height=e.height;const n=hi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Dn(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qc=0;class wl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(ta(i[r].image)):a.push(ta(i[r]))}else a=ta(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jc=0;class Nt extends Ni{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=ai,i=ai,a=mn,r=ri,o=cn,l=Ln,c=Nt.DEFAULT_ANISOTROPY,d=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=ss(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qt:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qt:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=dl;Nt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,i=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(u+1)/2,P=(p+1)/2,E=(d+h)/4,C=(f+v)/4,I=(g+m)/4;return y>x&&y>P?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=E/n,a=C/n):x>P?x<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),n=E/i,a=I/i):P<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(P),n=C/a,i=I/a),this.set(n,i,a,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(h-d)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zc extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Nt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new wl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tl extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jc extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],d=n[i+2],f=n[i+3];const h=a[r+0],u=a[r+1],g=a[r+2],v=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=u,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==h||c!==u||d!==g){let m=1-o;const p=l*h+c*u+d*g+f*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),E=Math.atan2(P,p*M);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}const x=o*M;if(l=l*m+h*x,c=c*m+u*x,d=d*m+g*x,f=f*m+v*x,m===1-o){const P=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=P,c*=P,d*=P,f*=P}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],f=a[r],h=a[r+1],u=a[r+2],g=a[r+3];return e[t]=o*g+d*f+l*u-c*h,e[t+1]=l*g+d*h+c*f-o*u,e[t+2]=c*g+d*u+o*h-l*f,e[t+3]=d*g-o*f-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),f=o(a/2),h=l(n/2),u=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=h*d*f+c*u*g,this._y=c*u*f-h*d*g,this._z=c*d*g+h*u*f,this._w=c*d*f-h*u*g;break;case"YXZ":this._x=h*d*f+c*u*g,this._y=c*u*f-h*d*g,this._z=c*d*g-h*u*f,this._w=c*d*f+h*u*g;break;case"ZXY":this._x=h*d*f-c*u*g,this._y=c*u*f+h*d*g,this._z=c*d*g+h*u*f,this._w=c*d*f-h*u*g;break;case"ZYX":this._x=h*d*f-c*u*g,this._y=c*u*f+h*d*g,this._z=c*d*g-h*u*f,this._w=c*d*f+h*u*g;break;case"YZX":this._x=h*d*f+c*u*g,this._y=c*u*f+h*d*g,this._z=c*d*g-h*u*f,this._w=c*d*f-h*u*g;break;case"XZY":this._x=h*d*f-c*u*g,this._y=c*u*f-h*d*g,this._z=c*d*g+h*u*f,this._w=c*d*f+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],h=n+o+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(a-c)*u,this._z=(r-i)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(d-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(a+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(a-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(a+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+r*o+i*c-a*l,this._y=i*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-i*o,this._w=r*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),f=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=r*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=a*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ro.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ro.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),d=2*(o*t-a*i),f=2*(a*n-r*t);return this.x=t+l*c+r*f-o*d,this.y=n+l*d+o*c-a*f,this.z=i+l*f+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new k,ro=new as;class zi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,nn):nn.fromBufferAttribute(a,r),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cs.copy(n.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xi),ds.subVectors(this.max,Xi),ui.subVectors(e.a,Xi),fi.subVectors(e.b,Xi),pi.subVectors(e.c,Xi),Un.subVectors(fi,ui),Nn.subVectors(pi,fi),jn.subVectors(ui,pi);let t=[0,-Un.z,Un.y,0,-Nn.z,Nn.y,0,-jn.z,jn.y,Un.z,0,-Un.x,Nn.z,0,-Nn.x,jn.z,0,-jn.x,-Un.y,Un.x,0,-Nn.y,Nn.x,0,-jn.y,jn.x,0];return!ia(t,ui,fi,pi,ds)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,ui,fi,pi,ds))?!1:(hs.crossVectors(Un,Nn),t=[hs.x,hs.y,hs.z],ia(t,ui,fi,pi,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new k,new k,new k,new k,new k,new k,new k,new k],nn=new k,cs=new zi,ui=new k,fi=new k,pi=new k,Un=new k,Nn=new k,jn=new k,Xi=new k,ds=new k,hs=new k,Zn=new k;function ia(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Zn.fromArray(s,a);const o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),l=e.dot(Zn),c=t.dot(Zn),d=n.dot(Zn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Qc=new zi,$i=new k,sa=new k;class $s{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qc.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$i.subVectors(e,this.center);const t=$i.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($i,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($i.copy(e.center).add(sa)),this.expandByPoint($i.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new k,aa=new k,us=new k,zn=new k,ra=new k,fs=new k,oa=new k;class Pr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){aa.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(aa);const a=e.distanceTo(t)*.5,r=-this.direction.dot(us),o=zn.dot(this.direction),l=-zn.dot(us),c=zn.lengthSq(),d=Math.abs(1-r*r);let f,h,u,g;if(d>0)if(f=r*l-o,h=r*o-l,g=a*d,f>=0)if(h>=-g)if(h<=g){const v=1/d;f*=v,h*=v,u=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-a,-l),a),u=h*(h+2*l)+c):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+h*(h+2*l)+c);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(aa).addScaledVector(us,h),u}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),d>=0?(a=(e.min.y-h.y)*d,r=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,r=(e.min.y-h.y)*d),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,i,a){ra.subVectors(t,e),fs.subVectors(n,e),oa.crossVectors(ra,fs);let r=this.direction.dot(oa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zn.subVectors(this.origin,e);const l=o*this.direction.dot(fs.crossVectors(zn,fs));if(l<0)return null;const c=o*this.direction.dot(ra.cross(zn));if(c<0||l+c>r)return null;const d=-o*zn.dot(oa);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,i,a,r,o,l,c,d,f,h,u,g,v,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,d,f,h,u,g,v,m)}set(e,t,n,i,a,r,o,l,c,d,f,h,u,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=h,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/mi.setFromMatrixColumn(e,0).length(),a=1/mi.setFromMatrixColumn(e,1).length(),r=1/mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const h=r*d,u=r*f,g=o*d,v=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+u*c,t[10]=r*l}else if(e.order==="YXZ"){const h=l*d,u=l*f,g=c*d,v=c*f;t[0]=h+v*o,t[4]=g*o-u,t[8]=r*c,t[1]=r*f,t[5]=r*d,t[9]=-o,t[2]=u*o-g,t[6]=v+h*o,t[10]=r*l}else if(e.order==="ZXY"){const h=l*d,u=l*f,g=c*d,v=c*f;t[0]=h-v*o,t[4]=-r*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*d,t[9]=v-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const h=r*d,u=r*f,g=o*d,v=o*f;t[0]=l*d,t[4]=g*c-u,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const h=r*l,u=r*c,g=o*l,v=o*c;t[0]=l*d,t[4]=v-h*f,t[8]=g*f+u,t[1]=f,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=u*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=r*l,u=r*c,g=o*l,v=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=h*f+v,t[5]=r*d,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*d,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ed,e,td)}lookAt(e,t,n){const i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Fn.crossVectors(n,Xt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Fn.crossVectors(n,Xt)),Fn.normalize(),ps.crossVectors(Xt,Fn),i[0]=Fn.x,i[4]=ps.x,i[8]=Xt.x,i[1]=Fn.y,i[5]=ps.y,i[9]=Xt.y,i[2]=Fn.z,i[6]=ps.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],y=n[7],x=n[11],P=n[15],E=i[0],C=i[4],I=i[8],T=i[12],_=i[1],w=i[5],R=i[9],D=i[13],F=i[2],B=i[6],X=i[10],K=i[14],G=i[3],ne=i[7],ie=i[11],ve=i[15];return a[0]=r*E+o*_+l*F+c*G,a[4]=r*C+o*w+l*B+c*ne,a[8]=r*I+o*R+l*X+c*ie,a[12]=r*T+o*D+l*K+c*ve,a[1]=d*E+f*_+h*F+u*G,a[5]=d*C+f*w+h*B+u*ne,a[9]=d*I+f*R+h*X+u*ie,a[13]=d*T+f*D+h*K+u*ve,a[2]=g*E+v*_+m*F+p*G,a[6]=g*C+v*w+m*B+p*ne,a[10]=g*I+v*R+m*X+p*ie,a[14]=g*T+v*D+m*K+p*ve,a[3]=M*E+y*_+x*F+P*G,a[7]=M*C+y*w+x*B+P*ne,a[11]=M*I+y*R+x*X+P*ie,a[15]=M*T+y*D+x*K+P*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],h=e[10],u=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+a*l*f-i*c*f-a*o*h+n*c*h+i*o*u-n*l*u)+v*(+t*l*u-t*c*h+a*r*h-i*r*u+i*c*d-a*l*d)+m*(+t*c*f-t*o*u-a*r*f+n*r*u+a*o*d-n*c*d)+p*(-i*o*d-t*l*f+t*o*h+i*r*f-n*r*h+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],h=e[10],u=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=f*m*c-v*h*c+v*l*u-o*m*u-f*l*p+o*h*p,y=g*h*c-d*m*c-g*l*u+r*m*u+d*l*p-r*h*p,x=d*v*c-g*f*c+g*o*u-r*v*u-d*o*p+r*f*p,P=g*f*l-d*v*l-g*o*h+r*v*h+d*o*m-r*f*m,E=t*M+n*y+i*x+a*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=M*C,e[1]=(v*h*a-f*m*a-v*i*u+n*m*u+f*i*p-n*h*p)*C,e[2]=(o*m*a-v*l*a+v*i*c-n*m*c-o*i*p+n*l*p)*C,e[3]=(f*l*a-o*h*a-f*i*c+n*h*c+o*i*u-n*l*u)*C,e[4]=y*C,e[5]=(d*m*a-g*h*a+g*i*u-t*m*u-d*i*p+t*h*p)*C,e[6]=(g*l*a-r*m*a-g*i*c+t*m*c+r*i*p-t*l*p)*C,e[7]=(r*h*a-d*l*a+d*i*c-t*h*c-r*i*u+t*l*u)*C,e[8]=x*C,e[9]=(g*f*a-d*v*a-g*n*u+t*v*u+d*n*p-t*f*p)*C,e[10]=(r*v*a-g*o*a+g*n*c-t*v*c-r*n*p+t*o*p)*C,e[11]=(d*o*a-r*f*a-d*n*c+t*f*c+r*n*u-t*o*u)*C,e[12]=P*C,e[13]=(d*v*i-g*f*i+g*n*h-t*v*h-d*n*m+t*f*m)*C,e[14]=(g*o*i-r*v*i-g*n*l+t*v*l+r*n*m-t*o*m)*C,e[15]=(r*f*i-d*o*i+d*n*l-t*f*l-r*n*h+t*o*h)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*r,0,c*l-i*o,d*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,f=o+o,h=a*c,u=a*d,g=a*f,v=r*d,m=r*f,p=o*f,M=l*c,y=l*d,x=l*f,P=n.x,E=n.y,C=n.z;return i[0]=(1-(v+p))*P,i[1]=(u+x)*P,i[2]=(g-y)*P,i[3]=0,i[4]=(u-x)*E,i[5]=(1-(h+p))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+y)*C,i[9]=(m-M)*C,i[10]=(1-(h+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=mi.set(i[0],i[1],i[2]).length();const r=mi.set(i[4],i[5],i[6]).length(),o=mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],sn.copy(this);const c=1/a,d=1/r,f=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=d,sn.elements[5]*=d,sn.elements[6]*=d,sn.elements[8]*=f,sn.elements[9]*=f,sn.elements[10]*=f,t.setFromRotationMatrix(sn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=Rn){const l=this.elements,c=2*a/(t-e),d=2*a/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let u,g;if(o===Rn)u=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Hs)u=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=Rn){const l=this.elements,c=1/(t-e),d=1/(n-i),f=1/(r-a),h=(t+e)*c,u=(n+i)*d;let g,v;if(o===Rn)g=(r+a)*f,v=-2*f;else if(o===Hs)g=a*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const mi=new k,sn=new rt,ed=new k(0,0,0),td=new k(1,1,1),Fn=new k,ps=new k,Xt=new k,oo=new rt,lo=new as;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],d=i[9],f=i[2],h=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lo.setFromEuler(this),this.setFromQuaternion(lo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Dr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nd=0;const co=new k,gi=new as,bn=new rt,ms=new k,Ki=new k,id=new k,sd=new as,ho=new k(1,0,0),uo=new k(0,1,0),fo=new k(0,0,1),po={type:"added"},ad={type:"removed"},vi={type:"childadded",child:null},la={type:"childremoved",child:null};class St extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new k,t=new gn,n=new as,i=new k(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ne}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.multiply(gi),this}rotateOnWorldAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.premultiply(gi),this}rotateX(e){return this.rotateOnAxis(ho,e)}rotateY(e){return this.rotateOnAxis(uo,e)}rotateZ(e){return this.rotateOnAxis(fo,e)}translateOnAxis(e,t){return co.copy(e).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ho,e)}translateY(e){return this.translateOnAxis(uo,e)}translateZ(e){return this.translateOnAxis(fo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ms.copy(e):ms.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Ki,ms,this.up):bn.lookAt(ms,Ki,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),gi.setFromRotationMatrix(bn),this.quaternion.premultiply(gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(po),vi.child=e,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(po),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),f=r(e.shapes),h=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}St.DEFAULT_UP=new k(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new k,Sn=new k,ca=new k,wn=new k,_i=new k,yi=new k,mo=new k,da=new k,ha=new k,ua=new k,fa=new nt,pa=new nt,ma=new nt;class rn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){an.subVectors(i,t),Sn.subVectors(n,t),ca.subVectors(e,t);const r=an.dot(an),o=an.dot(Sn),l=an.dot(ca),c=Sn.dot(Sn),d=Sn.dot(ca),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const h=1/f,u=(c*l-o*d)*h,g=(r*d-o*l)*h;return a.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wn.x),l.addScaledVector(r,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fa,a.x),r.addScaledVector(pa,a.y),r.addScaledVector(ma,a.z),r}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),Sn.subVectors(e,t),an.cross(Sn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),an.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;_i.subVectors(i,n),yi.subVectors(a,n),da.subVectors(e,n);const l=_i.dot(da),c=yi.dot(da);if(l<=0&&c<=0)return t.copy(n);ha.subVectors(e,i);const d=_i.dot(ha),f=yi.dot(ha);if(d>=0&&f<=d)return t.copy(i);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(n).addScaledVector(_i,r);ua.subVectors(e,a);const u=_i.dot(ua),g=yi.dot(ua);if(g>=0&&u<=g)return t.copy(a);const v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(yi,o);const m=d*g-u*f;if(m<=0&&f-d>=0&&u-g>=0)return mo.subVectors(a,i),o=(f-d)/(f-d+(u-g)),t.copy(i).addScaledVector(mo,o);const p=1/(m+v+h);return r=v*p,o=h*p,t.copy(n).addScaledVector(_i,r).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},gs={h:0,s:0,l:0};function ga(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Vc(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=ga(r,a,e+1/3),this.g=ga(r,a,e),this.b=ga(r,a,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=bt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const n=El[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ke.fromWorkingColorSpace(Pt.copy(this),e),Math.round(Et(Pt.r*255,0,255))*65536+Math.round(Et(Pt.g*255,0,255))*256+Math.round(Et(Pt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Pt.copy(this),t);const n=Pt.r,i=Pt.g,a=Pt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=d<=.5?f/(r+o):f/(2-r-o),r){case n:l=(i-a)/f+(i<a?6:0);break;case i:l=(a-n)/f+2;break;case a:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=bt){Ke.fromWorkingColorSpace(Pt.copy(this),e);const t=Pt.r,n=Pt.g,i=Pt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(gs);const n=Qs(On.h,gs.h,t),i=Qs(On.s,gs.s,t),a=Qs(On.l,gs.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new Oe;Oe.NAMES=El;let rd=0;class Fi extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ss(),this.name="",this.blending=Ei,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=ka,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ut extends Fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new k,vs=new fe;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jr,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vs.fromBufferAttribute(this,t),vs.applyMatrix3(e),this.setXY(t,vs.x,vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),a=Ot(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jr&&(e.usage=this.usage),e}}class Al extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cl extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let od=0;const Jt=new rt,va=new St,xi=new k,$t=new zi,Yi=new zi,Mt=new k;class zt extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sl(e)?Cl:Al)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ne().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,i=t.count;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];$t.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors($t.min,Yi.min),$t.expandByPoint(Mt),Mt.addVectors($t.max,Yi.max),$t.expandByPoint(Mt)):($t.expandByPoint(Yi.min),$t.expandByPoint(Yi.max))}$t.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)Mt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Mt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Mt.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(e,c),Mt.add(xi)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;const c=new k,d=new k,f=new k,h=new fe,u=new fe,g=new fe,v=new k,m=new k;function p(I,T,_){c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,_),h.fromBufferAttribute(a,I),u.fromBufferAttribute(a,T),g.fromBufferAttribute(a,_),d.sub(c),f.sub(c),u.sub(h),g.sub(h);const w=1/(u.x*g.y-g.x*u.y);isFinite(w)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(w),m.copy(f).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(w),o[I].add(v),o[T].add(v),o[_].add(v),l[I].add(m),l[T].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,T=M.length;I<T;++I){const _=M[I],w=_.start,R=_.count;for(let D=w,F=w+R;D<F;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new k,x=new k,P=new k,E=new k;function C(I){P.fromBufferAttribute(i,I),E.copy(P);const T=o[I];y.copy(T),y.sub(P.multiplyScalar(P.dot(T))).normalize(),x.crossVectors(E,T);const w=x.dot(l[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,w)}for(let I=0,T=M.length;I<T;++I){const _=M[I],w=_.start,R=_.count;for(let D=w,F=w+R;D<F;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const i=new k,a=new k,r=new k,o=new k,l=new k,c=new k,d=new k,f=new k;if(e)for(let h=0,u=e.count;h<u;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),d.subVectors(r,a),f.subVectors(i,a),d.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),d.subVectors(r,a),f.subVectors(i,a),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let u=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*d;for(let p=0;p<d;p++)h[g++]=c[u++]}return new hn(h,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],u=e(h,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const u=c[f];d.push(u.toJSON(e.data))}d.length>0&&(i[l]=d,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],f=a[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const go=new rt,Jn=new Pr,_s=new $s,vo=new k,ys=new k,xs=new k,Ms=new k,_a=new k,bs=new k,_o=new k,Ss=new k;class L extends St{constructor(e=new zt,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){bs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],f=a[l];d!==0&&(_a.fromBufferAttribute(f,e),r?bs.addScaledVector(_a,d):bs.addScaledVector(_a.sub(t),d))}t.add(bs)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(a),Jn.copy(e.ray).recast(e.near),!(_s.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(_s,vo)===null||Jn.origin.distanceToSquared(vo)>(e.far-e.near)**2))&&(go.copy(a).invert(),Jn.copy(e.ray).applyMatrix4(go),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,h=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=r[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,P=y;x<P;x+=3){const E=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);i=ws(this,p,e,n,c,d,f,E,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=ws(this,r,e,n,c,d,f,M,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=r[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,P=y;x<P;x+=3){const E=x,C=x+1,I=x+2;i=ws(this,p,e,n,c,d,f,E,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,x=m+2;i=ws(this,r,e,n,c,d,f,M,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function ld(s,e,t,n,i,a,r,o){let l;if(e.side===Vt?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===Kn,o),l===null)return null;Ss.copy(o),Ss.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ss);return c<t.near||c>t.far?null:{distance:c,point:Ss.clone(),object:s}}function ws(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,ys),s.getVertexPosition(l,xs),s.getVertexPosition(c,Ms);const d=ld(s,e,t,n,ys,xs,Ms,_o);if(d){const f=new k;rn.getBarycoord(_o,ys,xs,Ms,f),i&&(d.uv=rn.getInterpolatedAttribute(i,o,l,c,f,new fe)),a&&(d.uv1=rn.getInterpolatedAttribute(a,o,l,c,f,new fe)),r&&(d.normal=rn.getInterpolatedAttribute(r,o,l,c,f,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new k,materialIndex:0};rn.getNormal(ys,xs,Ms,h.normal),d.face=h,d.barycoord=f}return d}class Me extends zt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],f=[];let h=0,u=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,a,4),g("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function g(v,m,p,M,y,x,P,E,C,I,T){const _=x/C,w=P/I,R=x/2,D=P/2,F=E/2,B=C+1,X=I+1;let K=0,G=0;const ne=new k;for(let ie=0;ie<X;ie++){const ve=ie*w-D;for(let Pe=0;Pe<B;Pe++){const Je=Pe*_-R;ne[v]=Je*M,ne[m]=ve*y,ne[p]=F,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[p]=E>0?1:-1,d.push(ne.x,ne.y,ne.z),f.push(Pe/C),f.push(1-ie/I),K+=1}}for(let ie=0;ie<I;ie++)for(let ve=0;ve<C;ve++){const Pe=h+ve+B*ie,Je=h+ve+B*(ie+1),Y=h+(ve+1)+B*(ie+1),Q=h+(ve+1)+B*ie;l.push(Pe,Je,Q),l.push(Je,Y,Q),G+=6}o.addGroup(u,G,T),u+=G,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Me(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ki(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dt(s){const e={};for(let t=0;t<s.length;t++){const n=ki(s[t]);for(const i in n)e[i]=n[i]}return e}function cd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const dd={clone:ki,merge:Dt};var hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends Fi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=cd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Pl extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new k,yo=new fe,xo=new fe;class Gt extends Pl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,t){return this.getViewBounds(e,yo,xo),t.subVectors(xo,yo)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mi=-90,bi=1;class fd extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Gt(Mi,bi,e,t);i.layers=this.layers,this.add(i);const a=new Gt(Mi,bi,e,t);a.layers=this.layers,this.add(a);const r=new Gt(Mi,bi,e,t);r.layers=this.layers,this.add(r);const o=new Gt(Mi,bi,e,t);o.layers=this.layers,this.add(o);const l=new Gt(Mi,bi,e,t);l.layers=this.layers,this.add(l);const c=new Gt(Mi,bi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(f,h,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dl extends Nt{constructor(e,t,n,i,a,r,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Pi,super(e,t,n,i,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pd extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Dl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Me(5,5,5),a=new Yn({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Xn});a.uniforms.tEquirect.value=t;const r=new L(i,a),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=mn),new fd(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}const ya=new k,md=new k,gd=new Ne;class Hn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ya.subVectors(n,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gd.getNormalMatrix(e),i=this.coplanarPoint(ya).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new $s,Ts=new k;class Lr{constructor(e=new Hn,t=new Hn,n=new Hn,i=new Hn,a=new Hn,r=new Hn){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn){const n=this.planes,i=e.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],d=i[5],f=i[6],h=i[7],u=i[8],g=i[9],v=i[10],m=i[11],p=i[12],M=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-a,h-c,m-u,x-p).normalize(),n[1].setComponents(l+a,h+c,m+u,x+p).normalize(),n[2].setComponents(l+r,h+d,m+g,x+M).normalize(),n[3].setComponents(l-r,h-d,m-g,x-M).normalize(),n[4].setComponents(l-o,h-f,m-v,x-y).normalize(),t===Rn)n[5].setComponents(l+o,h+f,m+v,x+y).normalize();else if(t===Hs)n[5].setComponents(o,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ts.x=i.normal.x>0?e.max.x:e.min.x,Ts.y=i.normal.y>0?e.max.y:e.min.y,Ts.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ll(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function vd(s){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,f=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const d=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,d);else{f.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<f.length;u++){const g=f[h],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let u=0,g=f.length;u<g;u++){const v=f[u];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class Qt extends zt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,f=e/o,h=t/l,u=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const M=p*h-r;for(let y=0;y<c;y++){const x=y*f-a;g.push(x,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,x=M+c*(p+1),P=M+1+c*(p+1),E=M+1+c*p;u.push(y,x,E),u.push(x,P,E)}this.setIndex(u),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.widthSegments,e.heightSegments)}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eh=`#ifdef USE_ENVMAP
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
#endif`,th=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ah=`#ifdef USE_GRADIENTMAP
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
}`,rh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ch=`uniform bool receiveShadow;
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
#endif`,dh=`#ifdef USE_ENVMAP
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
#endif`,hh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mh=`PhysicalMaterial material;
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
#endif`,gh=`struct PhysicalMaterial {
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
}`,vh=`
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
#endif`,_h=`#if defined( RE_IndirectDiffuse )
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
#endif`,yh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Th=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ah=`#if defined( USE_POINTS_UV )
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
#endif`,Ch=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ph=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ih=`#ifdef USE_MORPHTARGETS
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
#endif`,kh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bh=`#ifdef USE_NORMALMAP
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
#endif`,Hh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$h=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nu=`float getShadowMask() {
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
}`,iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,su=`#ifdef USE_SKINNING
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
#endif`,au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,ou=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,du=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hu=`#ifdef USE_TRANSMISSION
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
#endif`,uu=`#ifdef USE_TRANSMISSION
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
#endif`,fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_u=`uniform sampler2D t2D;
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
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Su=`#include <common>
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
}`,wu=`#if DEPTH_PACKING == 3200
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
}`,Tu=`#define DISTANCE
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
}`,Eu=`#define DISTANCE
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`uniform float scale;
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
}`,Pu=`uniform vec3 diffuse;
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
}`,Du=`#include <common>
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
}`,Lu=`uniform vec3 diffuse;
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
}`,Iu=`#define LAMBERT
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
}`,ku=`#define LAMBERT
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
}`,Uu=`#define MATCAP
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
}`,Nu=`#define MATCAP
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
}`,zu=`#define NORMAL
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
}`,Fu=`#define NORMAL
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
}`,Ou=`#define PHONG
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
}`,Bu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,Gu=`#define STANDARD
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
}`,Vu=`#define TOON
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
}`,Wu=`#define TOON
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
}`,Xu=`uniform float size;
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
}`,$u=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,Yu=`uniform vec3 color;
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
}`,qu=`uniform float rotation;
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
}`,ju=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:_d,alphahash_pars_fragment:yd,alphamap_fragment:xd,alphamap_pars_fragment:Md,alphatest_fragment:bd,alphatest_pars_fragment:Sd,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ed,batching_vertex:Ad,begin_vertex:Cd,beginnormal_vertex:Rd,bsdfs:Pd,iridescence_fragment:Dd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Id,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Nd,color_fragment:zd,color_pars_fragment:Fd,color_pars_vertex:Od,color_vertex:Bd,common:Hd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:$d,emissivemap_pars_fragment:Kd,colorspace_fragment:Yd,colorspace_pars_fragment:qd,envmap_fragment:jd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:dh,envmap_vertex:eh,fog_vertex:th,fog_pars_vertex:nh,fog_fragment:ih,fog_pars_fragment:sh,gradientmap_pars_fragment:ah,lightmap_pars_fragment:rh,lights_lambert_fragment:oh,lights_lambert_pars_fragment:lh,lights_pars_begin:ch,lights_toon_fragment:hh,lights_toon_pars_fragment:uh,lights_phong_fragment:fh,lights_phong_pars_fragment:ph,lights_physical_fragment:mh,lights_physical_pars_fragment:gh,lights_fragment_begin:vh,lights_fragment_maps:_h,lights_fragment_end:yh,logdepthbuf_fragment:xh,logdepthbuf_pars_fragment:Mh,logdepthbuf_pars_vertex:bh,logdepthbuf_vertex:Sh,map_fragment:wh,map_pars_fragment:Th,map_particle_fragment:Eh,map_particle_pars_fragment:Ah,metalnessmap_fragment:Ch,metalnessmap_pars_fragment:Rh,morphinstance_vertex:Ph,morphcolor_vertex:Dh,morphnormal_vertex:Lh,morphtarget_pars_vertex:Ih,morphtarget_vertex:kh,normal_fragment_begin:Uh,normal_fragment_maps:Nh,normal_pars_fragment:zh,normal_pars_vertex:Fh,normal_vertex:Oh,normalmap_pars_fragment:Bh,clearcoat_normal_fragment_begin:Hh,clearcoat_normal_fragment_maps:Gh,clearcoat_pars_fragment:Vh,iridescence_pars_fragment:Wh,opaque_fragment:Xh,packing:$h,premultiplied_alpha_fragment:Kh,project_vertex:Yh,dithering_fragment:qh,dithering_pars_fragment:jh,roughnessmap_fragment:Zh,roughnessmap_pars_fragment:Jh,shadowmap_pars_fragment:Qh,shadowmap_pars_vertex:eu,shadowmap_vertex:tu,shadowmask_pars_fragment:nu,skinbase_vertex:iu,skinning_pars_vertex:su,skinning_vertex:au,skinnormal_vertex:ru,specularmap_fragment:ou,specularmap_pars_fragment:lu,tonemapping_fragment:cu,tonemapping_pars_fragment:du,transmission_fragment:hu,transmission_pars_fragment:uu,uv_pars_fragment:fu,uv_pars_vertex:pu,uv_vertex:mu,worldpos_vertex:gu,background_vert:vu,background_frag:_u,backgroundCube_vert:yu,backgroundCube_frag:xu,cube_vert:Mu,cube_frag:bu,depth_vert:Su,depth_frag:wu,distanceRGBA_vert:Tu,distanceRGBA_frag:Eu,equirect_vert:Au,equirect_frag:Cu,linedashed_vert:Ru,linedashed_frag:Pu,meshbasic_vert:Du,meshbasic_frag:Lu,meshlambert_vert:Iu,meshlambert_frag:ku,meshmatcap_vert:Uu,meshmatcap_frag:Nu,meshnormal_vert:zu,meshnormal_frag:Fu,meshphong_vert:Ou,meshphong_frag:Bu,meshphysical_vert:Hu,meshphysical_frag:Gu,meshtoon_vert:Vu,meshtoon_frag:Wu,points_vert:Xu,points_frag:$u,shadow_vert:Ku,shadow_frag:Yu,sprite_vert:qu,sprite_frag:ju},se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},fn={basic:{uniforms:Dt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Dt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Dt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Dt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Dt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Dt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Dt([se.points,se.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Dt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Dt([se.common,se.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Dt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Dt([se.sprite,se.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Dt([se.common,se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Dt([se.lights,se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};fn.physical={uniforms:Dt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Es={r:0,b:0,g:0},ei=new gn,Zu=new rt;function Ju(s,e,t,n,i,a,r){const o=new Oe(0);let l=a===!0?0:1,c,d,f=null,h=0,u=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1;const x=g(M);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Ws)?(d===void 0&&(d=new L(new Me(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ki(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),ei.copy(y.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Zu.makeRotationFromEuler(ei)),d.material.toneMapped=Ke.getTransfer(x.colorSpace)!==tt,(f!==x||h!==x.version||u!==s.toneMapping)&&(d.material.needsUpdate=!0,f=x,h=x.version,u=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new L(new Qt(2,2),new Yn({name:"BackgroundMaterial",uniforms:ki(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(x.colorSpace)!==tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Es,Rl(s)),n.buffers.color.setClear(Es.r,Es.g,Es.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function Qu(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let a=i,r=!1;function o(_,w,R,D,F){let B=!1;const X=f(D,R,w);a!==X&&(a=X,c(a.object)),B=u(_,D,R,F),B&&g(_,D,R,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,x(_,w,R,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function d(_){return s.deleteVertexArray(_)}function f(_,w,R){const D=R.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let B=F[w.id];B===void 0&&(B={},F[w.id]=B);let X=B[D];return X===void 0&&(X=h(l()),B[D]=X),X}function h(_){const w=[],R=[],D=[];for(let F=0;F<t;F++)w[F]=0,R[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:D,object:_,attributes:{},index:null}}function u(_,w,R,D){const F=a.attributes,B=w.attributes;let X=0;const K=R.getAttributes();for(const G in K)if(K[G].location>=0){const ie=F[G];let ve=B[G];if(ve===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ve=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ve=_.instanceColor)),ie===void 0||ie.attribute!==ve||ve&&ie.data!==ve.data)return!0;X++}return a.attributesNum!==X||a.index!==D}function g(_,w,R,D){const F={},B=w.attributes;let X=0;const K=R.getAttributes();for(const G in K)if(K[G].location>=0){let ie=B[G];ie===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));const ve={};ve.attribute=ie,ie&&ie.data&&(ve.data=ie.data),F[G]=ve,X++}a.attributes=F,a.attributesNum=X,a.index=D}function v(){const _=a.newAttributes;for(let w=0,R=_.length;w<R;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){const R=a.newAttributes,D=a.enabledAttributes,F=a.attributeDivisors;R[_]=1,D[_]===0&&(s.enableVertexAttribArray(_),D[_]=1),F[_]!==w&&(s.vertexAttribDivisor(_,w),F[_]=w)}function M(){const _=a.newAttributes,w=a.enabledAttributes;for(let R=0,D=w.length;R<D;R++)w[R]!==_[R]&&(s.disableVertexAttribArray(R),w[R]=0)}function y(_,w,R,D,F,B,X){X===!0?s.vertexAttribIPointer(_,w,R,F,B):s.vertexAttribPointer(_,w,R,D,F,B)}function x(_,w,R,D){v();const F=D.attributes,B=R.getAttributes(),X=w.defaultAttributeValues;for(const K in B){const G=B[K];if(G.location>=0){let ne=F[K];if(ne===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){const ie=ne.normalized,ve=ne.itemSize,Pe=e.get(ne);if(Pe===void 0)continue;const Je=Pe.buffer,Y=Pe.type,Q=Pe.bytesPerElement,be=Y===s.INT||Y===s.UNSIGNED_INT||ne.gpuType===wr;if(ne.isInterleavedBufferAttribute){const oe=ne.data,Re=oe.stride,Ie=ne.offset;if(oe.isInstancedInterleavedBuffer){for(let He=0;He<G.locationSize;He++)p(G.location+He,oe.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let He=0;He<G.locationSize;He++)m(G.location+He);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let He=0;He<G.locationSize;He++)y(G.location+He,ve/G.locationSize,Y,ie,Re*Q,(Ie+ve/G.locationSize*He)*Q,be)}else{if(ne.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)p(G.location+oe,ne.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let oe=0;oe<G.locationSize;oe++)m(G.location+oe);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let oe=0;oe<G.locationSize;oe++)y(G.location+oe,ve/G.locationSize,Y,ie,ve*Q,ve/G.locationSize*oe*Q,be)}}else if(X!==void 0){const ie=X[K];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(G.location,ie);break;case 3:s.vertexAttrib3fv(G.location,ie);break;case 4:s.vertexAttrib4fv(G.location,ie);break;default:s.vertexAttrib1fv(G.location,ie)}}}}M()}function P(){I();for(const _ in n){const w=n[_];for(const R in w){const D=w[R];for(const F in D)d(D[F].object),delete D[F];delete w[R]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const R in w){const D=w[R];for(const F in D)d(D[F].object),delete D[F];delete w[R]}delete n[_.id]}function C(_){for(const w in n){const R=n[w];if(R[_.id]===void 0)continue;const D=R[_.id];for(const F in D)d(D[F].object),delete D[F];delete R[_.id]}}function I(){T(),r=!0,a!==i&&(a=i,c(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ef(s,e,t){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function r(c,d,f){f!==0&&(s.drawArraysInstanced(n,c,d,f),t.update(d,n,f))}function o(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,f);let u=0;for(let g=0;g<f;g++)u+=d[g];t.update(u,n,1)}function l(c,d,f,h){if(f===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)r(c[g],d[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*h[v];t.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tf(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==cn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ln&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Cn&&!I)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:E}}function nf(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new Hn,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||n!==0||i;return i=h,n=f.length,u},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,u){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||a&&!m)a?d(null):c();else{const M=a?0:n,y=M*4;let x=p.clippingState||null;l.value=x,x=d(g,h,y,u);for(let P=0;P!==y;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,h,u,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=u+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=u;y!==v;++y,x+=4)r.copy(f[y]).applyMatrix4(M,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function sf(s){let e=new WeakMap;function t(r,o){return o===Ga?r.mapping=Pi:o===Va&&(r.mapping=Di),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ga||o===Va)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new pd(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Il extends Pl{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const wi=4,Mo=[.125,.215,.35,.446,.526,.582],si=20,xa=new Il,bo=new Oe;let Ma=null,ba=0,Sa=0,wa=!1;const ni=(1+Math.sqrt(5))/2,Si=1/ni,So=[new k(-ni,Si,0),new k(ni,Si,0),new k(-Si,0,ni),new k(Si,0,ni),new k(0,ni,-Si),new k(0,ni,Si),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class wo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ma=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ao(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ma,ba,Sa),this._renderer.xr.enabled=wa,e.scissorTest=!1,As(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ma=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:is,format:cn,colorSpace:Ui,depthBuffer:!1},i=To(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=To(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=af(a)),this._blurMaterial=rf(a,e,t)}return i}_compileMaterial(e){const t=new L(this._lodPlanes[0],e);this._renderer.compile(t,xa)}_sceneToCubeUV(e,t,n,i){const o=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(bo),d.toneMapping=$n,d.autoClear=!1;const u=new ut({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new L(new Me,u);let v=!1;const m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,v=!0):(u.color.copy(bo),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;As(i,M*y,p>2?y:0,y,y),d.setRenderTarget(i),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Pi||e.mapping===Di;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ao()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eo());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new L(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;As(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,xa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=So[(i-a-1)%So.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new L(this._lodPlanes[i],c),h=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*si-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):si;m>si&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);const p=[];let M=0;for(let C=0;C<si;++C){const I=C/v,T=Math.exp(-I*I/2);p.push(T),C===0?M+=T:C<m&&(M+=2*T)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const x=this._sizeLods[i],P=3*x*(i>y-wi?i-y+wi:0),E=4*(this._cubeSize-x);As(t,P,E,3*x,2*x),l.setRenderTarget(t),l.render(f,xa)}}function af(s){const e=[],t=[],n=[];let i=s;const a=s-wi+1+Mo.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-wi?l=Mo[r-s+wi-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,f=1+c,h=[d,d,f,d,f,f,d,d,f,f,d,f],u=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*u),y=new Float32Array(m*g*u),x=new Float32Array(p*g*u);for(let E=0;E<u;E++){const C=E%3*2/3-1,I=E>2?0:-1,T=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(T,v*g*E),y.set(h,m*g*E);const _=[E,E,E,E,E,E];x.set(_,p*g*E)}const P=new zt;P.setAttribute("position",new hn(M,v)),P.setAttribute("uv",new hn(y,m)),P.setAttribute("faceIndex",new hn(x,p)),e.push(P),i>wi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function To(s,e,t){const n=new li(s,e,t);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function rf(s,e,t){const n=new Float32Array(si),i=new k(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Eo(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ao(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ir(){return`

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
	`}function of(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ga||l===Va,d=l===Pi||l===Di;if(c||d){let f=e.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new wo(s)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return c&&u&&u.height>0||d&&u&&i(u)?(t===null&&(t=new wo(s)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function lf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cf(s,e,t,n){const i={},a=new WeakMap;function r(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}h.removeEventListener("dispose",r),delete i[h.id];const u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const g in h)e.update(h[g],s.ARRAY_BUFFER);const u=f.morphAttributes;for(const g in u){const v=u[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(f){const h=[],u=f.index,g=f.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let y=0,x=M.length;y<x;y+=3){const P=M[y+0],E=M[y+1],C=M[y+2];h.push(P,E,E,C,C,P)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const P=y+0,E=y+1,C=y+2;h.push(P,E,E,C,C,P)}}else return;const m=new(Sl(h)?Cl:Al)(h,1);m.version=v;const p=a.get(f);p&&e.remove(p),a.set(f,m)}function d(f){const h=a.get(f);if(h){const u=f.index;u!==null&&h.version<u.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function df(s,e,t){let n;function i(h){n=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,u){s.drawElements(n,u,a,h*r),t.update(u,n,1)}function c(h,u,g){g!==0&&(s.drawElementsInstanced(n,u,a,h*r,g),t.update(u,n,g))}function d(h,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,h,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function f(h,u,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/r,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,a,h,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=u[M]*v[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function hf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function uf(s,e,t){const n=new WeakMap,i=new nt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let _=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var u=_;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let P=o.attributes.position.count*x,E=1;P>e.maxTextureSize&&(E=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const C=new Float32Array(P*E*4*f),I=new Tl(C,P,E,f);I.type=Cn,I.needsUpdate=!0;const T=x*4;for(let w=0;w<f;w++){const R=p[w],D=M[w],F=y[w],B=P*E*4*w;for(let X=0;X<R.count;X++){const K=X*T;g===!0&&(i.fromBufferAttribute(R,X),C[B+K+0]=i.x,C[B+K+1]=i.y,C[B+K+2]=i.z,C[B+K+3]=0),v===!0&&(i.fromBufferAttribute(D,X),C[B+K+4]=i.x,C[B+K+5]=i.y,C[B+K+6]=i.z,C[B+K+7]=0),m===!0&&(i.fromBufferAttribute(F,X),C[B+K+8]=i.x,C[B+K+9]=i.y,C[B+K+10]=i.z,C[B+K+11]=F.itemSize===4?i.w:1)}}h={count:f,texture:I,size:new fe(P,E)},n.set(o,h),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:a}}function ff(s,e,t,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,f=e.get(l,d);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return f}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}class kl extends Nt{constructor(e,t,n,i,a,r,o,l,c,d=Ai){if(d!==Ai&&d!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ai&&(n=oi),n===void 0&&d===Ii&&(n=Li),super(null,i,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ul=new Nt,Co=new kl(1,1),Nl=new Tl,zl=new Jc,Fl=new Dl,Ro=[],Po=[],Do=new Float32Array(16),Lo=new Float32Array(9),Io=new Float32Array(4);function Oi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=Ro[i];if(a===void 0&&(a=new Float32Array(i),Ro[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ks(s,e){let t=Po[e];t===void 0&&(t=new Int32Array(e),Po[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function pf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function mf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2fv(this.addr,e),xt(t,e)}}function gf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;s.uniform3fv(this.addr,e),xt(t,e)}}function vf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4fv(this.addr,e),xt(t,e)}}function _f(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Io.set(n),s.uniformMatrix2fv(this.addr,!1,Io),xt(t,n)}}function yf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Lo.set(n),s.uniformMatrix3fv(this.addr,!1,Lo),xt(t,n)}}function xf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Do.set(n),s.uniformMatrix4fv(this.addr,!1,Do),xt(t,n)}}function Mf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2iv(this.addr,e),xt(t,e)}}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3iv(this.addr,e),xt(t,e)}}function wf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4iv(this.addr,e),xt(t,e)}}function Tf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2uiv(this.addr,e),xt(t,e)}}function Af(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3uiv(this.addr,e),xt(t,e)}}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4uiv(this.addr,e),xt(t,e)}}function Rf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Co.compareFunction=bl,a=Co):a=Ul,t.setTexture2D(e||a,i)}function Pf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zl,i)}function Df(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Fl,i)}function Lf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Nl,i)}function If(s){switch(s){case 5126:return pf;case 35664:return mf;case 35665:return gf;case 35666:return vf;case 35674:return _f;case 35675:return yf;case 35676:return xf;case 5124:case 35670:return Mf;case 35667:case 35671:return bf;case 35668:case 35672:return Sf;case 35669:case 35673:return wf;case 5125:return Tf;case 36294:return Ef;case 36295:return Af;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Pf;case 35680:case 36300:case 36308:case 36293:return Df;case 36289:case 36303:case 36311:case 36292:return Lf}}function kf(s,e){s.uniform1fv(this.addr,e)}function Uf(s,e){const t=Oi(e,this.size,2);s.uniform2fv(this.addr,t)}function Nf(s,e){const t=Oi(e,this.size,3);s.uniform3fv(this.addr,t)}function zf(s,e){const t=Oi(e,this.size,4);s.uniform4fv(this.addr,t)}function Ff(s,e){const t=Oi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Of(s,e){const t=Oi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Bf(s,e){const t=Oi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hf(s,e){s.uniform1iv(this.addr,e)}function Gf(s,e){s.uniform2iv(this.addr,e)}function Vf(s,e){s.uniform3iv(this.addr,e)}function Wf(s,e){s.uniform4iv(this.addr,e)}function Xf(s,e){s.uniform1uiv(this.addr,e)}function $f(s,e){s.uniform2uiv(this.addr,e)}function Kf(s,e){s.uniform3uiv(this.addr,e)}function Yf(s,e){s.uniform4uiv(this.addr,e)}function qf(s,e,t){const n=this.cache,i=e.length,a=Ks(t,i);yt(n,a)||(s.uniform1iv(this.addr,a),xt(n,a));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Ul,a[r])}function jf(s,e,t){const n=this.cache,i=e.length,a=Ks(t,i);yt(n,a)||(s.uniform1iv(this.addr,a),xt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||zl,a[r])}function Zf(s,e,t){const n=this.cache,i=e.length,a=Ks(t,i);yt(n,a)||(s.uniform1iv(this.addr,a),xt(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Fl,a[r])}function Jf(s,e,t){const n=this.cache,i=e.length,a=Ks(t,i);yt(n,a)||(s.uniform1iv(this.addr,a),xt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Nl,a[r])}function Qf(s){switch(s){case 5126:return kf;case 35664:return Uf;case 35665:return Nf;case 35666:return zf;case 35674:return Ff;case 35675:return Of;case 35676:return Bf;case 5124:case 35670:return Hf;case 35667:case 35671:return Gf;case 35668:case 35672:return Vf;case 35669:case 35673:return Wf;case 5125:return Xf;case 36294:return $f;case 36295:return Kf;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return qf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return Zf;case 36289:case 36303:case 36311:case 36292:return Jf}}class ep{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=If(t.type)}}class tp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qf(t.type)}}class np{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function ko(s,e){s.seq.push(e),s.map[e.id]=e}function ip(s,e,t){const n=s.name,i=n.length;for(Ta.lastIndex=0;;){const a=Ta.exec(n),r=Ta.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){ko(t,c===void 0?new ep(o,s,e):new tp(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new np(o),ko(t,f)),t=f}}}class Fs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),r=e.getUniformLocation(t,a.name);ip(a,r,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Uo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const sp=37297;let ap=0;function rp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const No=new Ne;function op(s){Ke._getMatrix(No,Ke.workingColorSpace,s);const e=`mat3( ${No.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Xs:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zo(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+rp(s.getShaderSource(e),r)}else return i}function lp(s,e){const t=op(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cp(s,e){let t;switch(e){case Ec:t="Linear";break;case Ac:t="Reinhard";break;case Cc:t="Cineon";break;case Sr:t="ACESFilmic";break;case Pc:t="AgX";break;case Dc:t="Neutral";break;case Rc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cs=new k;function dp(){Ke.getLuminanceCoefficients(Cs);const s=Cs.x.toFixed(4),e=Cs.y.toFixed(4),t=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function up(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Ji(s){return s!==""}function Fo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function _r(s){return s.replace(pp,gp)}const mp=new Map;function gp(s,e){let t=Fe[e];if(t===void 0){const n=mp.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _r(t)}const vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bo(s){return s.replace(vp,_p)}function _p(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Ho(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ol?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function xp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pi:case Di:e="ENVMAP_TYPE_CUBE";break;case Ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function bp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case cl:e="ENVMAP_BLENDING_MULTIPLY";break;case wc:e="ENVMAP_BLENDING_MIX";break;case Tc:e="ENVMAP_BLENDING_ADD";break}return e}function Sp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function wp(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=yp(t),c=xp(t),d=Mp(t),f=bp(t),h=Sp(t),u=hp(t),g=up(a),v=i.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ji).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ji).join(`
`),p.length>0&&(p+=`
`)):(m=[Ho(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),p=[Ho(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Fe.tonemapping_pars_fragment:"",t.toneMapping!==$n?cp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,lp("linearToOutputTexel",t.outputColorSpace),dp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),r=_r(r),r=Fo(r,t),r=Oo(r,t),o=_r(o),o=Fo(o,t),o=Oo(o,t),r=Bo(r),o=Bo(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+r,x=M+p+o,P=Uo(i,i.VERTEX_SHADER,y),E=Uo(i,i.FRAGMENT_SHADER,x);i.attachShader(v,P),i.attachShader(v,E),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(w){if(s.debug.checkShaderErrors){const R=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(P).trim(),F=i.getShaderInfoLog(E).trim();let B=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,E);else{const K=zo(i,P,"vertex"),G=zo(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+K+`
`+G)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||F==="")&&(X=!1);X&&(w.diagnostics={runnable:B,programLog:R,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(P),i.deleteShader(E),I=new Fs(i,v),T=fp(i,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,sp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ap++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let Tp=0;class Ep{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ap(e),t.set(e,n)),n}}class Ap{constructor(e){this.id=Tp++,this.code=e,this.usedTimes=0}}function Cp(s,e,t,n,i,a,r){const o=new Dr,l=new Ep,c=new Set,d=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,_,w,R,D){const F=R.fog,B=D.geometry,X=T.isMeshStandardMaterial?R.environment:null,K=(T.isMeshStandardMaterial?t:e).get(T.envMap||X),G=K&&K.mapping===Ws?K.image.height:null,ne=g[T.type];T.precision!==null&&(u=i.getMaxPrecision(T.precision),u!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));const ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ve=ie!==void 0?ie.length:0;let Pe=0;B.morphAttributes.position!==void 0&&(Pe=1),B.morphAttributes.normal!==void 0&&(Pe=2),B.morphAttributes.color!==void 0&&(Pe=3);let Je,Y,Q,be;if(ne){const Qe=fn[ne];Je=Qe.vertexShader,Y=Qe.fragmentShader}else Je=T.vertexShader,Y=T.fragmentShader,l.update(T),Q=l.getVertexShaderID(T),be=l.getFragmentShaderID(T);const oe=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,He=D.isBatchedMesh===!0,ft=!!T.map,Xe=!!T.matcap,mt=!!K,O=!!T.aoMap,jt=!!T.lightMap,Ge=!!T.bumpMap,Ve=!!T.normalMap,Ae=!!T.displacementMap,ot=!!T.emissiveMap,Ee=!!T.metalnessMap,A=!!T.roughnessMap,b=T.anisotropy>0,H=T.clearcoat>0,j=T.dispersion>0,J=T.iridescence>0,q=T.sheen>0,Se=T.transmission>0,le=b&&!!T.anisotropyMap,pe=H&&!!T.clearcoatMap,$e=H&&!!T.clearcoatNormalMap,ee=H&&!!T.clearcoatRoughnessMap,me=J&&!!T.iridescenceMap,Ce=J&&!!T.iridescenceThicknessMap,De=q&&!!T.sheenColorMap,ge=q&&!!T.sheenRoughnessMap,We=!!T.specularMap,ze=!!T.specularColorMap,it=!!T.specularIntensityMap,U=Se&&!!T.transmissionMap,re=Se&&!!T.thicknessMap,$=!!T.gradientMap,Z=!!T.alphaMap,he=T.alphaTest>0,ce=!!T.alphaHash,ke=!!T.extensions;let pt=$n;T.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(pt=s.toneMapping);const Ct={shaderID:ne,shaderType:T.type,shaderName:T.name,vertexShader:Je,fragmentShader:Y,defines:T.defines,customVertexShaderID:Q,customFragmentShaderID:be,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:He,batchingColor:He&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ui,alphaToCoverage:!!T.alphaToCoverage,map:ft,matcap:Xe,envMap:mt,envMapMode:mt&&K.mapping,envMapCubeUVHeight:G,aoMap:O,lightMap:jt,bumpMap:Ge,normalMap:Ve,displacementMap:h&&Ae,emissiveMap:ot,normalMapObjectSpace:Ve&&T.normalMapType===Uc,normalMapTangentSpace:Ve&&T.normalMapType===Ml,metalnessMap:Ee,roughnessMap:A,anisotropy:b,anisotropyMap:le,clearcoat:H,clearcoatMap:pe,clearcoatNormalMap:$e,clearcoatRoughnessMap:ee,dispersion:j,iridescence:J,iridescenceMap:me,iridescenceThicknessMap:Ce,sheen:q,sheenColorMap:De,sheenRoughnessMap:ge,specularMap:We,specularColorMap:ze,specularIntensityMap:it,transmission:Se,transmissionMap:U,thicknessMap:re,gradientMap:$,opaque:T.transparent===!1&&T.blending===Ei&&T.alphaToCoverage===!1,alphaMap:Z,alphaTest:he,alphaHash:ce,combine:T.combine,mapUv:ft&&v(T.map.channel),aoMapUv:O&&v(T.aoMap.channel),lightMapUv:jt&&v(T.lightMap.channel),bumpMapUv:Ge&&v(T.bumpMap.channel),normalMapUv:Ve&&v(T.normalMap.channel),displacementMapUv:Ae&&v(T.displacementMap.channel),emissiveMapUv:ot&&v(T.emissiveMap.channel),metalnessMapUv:Ee&&v(T.metalnessMap.channel),roughnessMapUv:A&&v(T.roughnessMap.channel),anisotropyMapUv:le&&v(T.anisotropyMap.channel),clearcoatMapUv:pe&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:ge&&v(T.sheenRoughnessMap.channel),specularMapUv:We&&v(T.specularMap.channel),specularColorMapUv:ze&&v(T.specularColorMap.channel),specularIntensityMapUv:it&&v(T.specularIntensityMap.channel),transmissionMapUv:U&&v(T.transmissionMap.channel),thicknessMapUv:re&&v(T.thicknessMap.channel),alphaMapUv:Z&&v(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ve||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(ft||Z),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:ft&&T.map.isVideoTexture===!0&&Ke.getTransfer(T.map.colorSpace)===tt,decodeVideoTextureEmissive:ot&&T.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(T.emissiveMap.colorSpace)===tt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===It,flipSided:T.side===Vt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(T){const _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(const w in T.defines)_.push(w),_.push(T.defines[w]);return T.isRawShaderMaterial===!1&&(M(_,T),y(_,T),_.push(s.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function M(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function y(T,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),T.push(o.mask)}function x(T){const _=g[T.type];let w;if(_){const R=fn[_];w=dd.clone(R.uniforms)}else w=T.uniforms;return w}function P(T,_){let w;for(let R=0,D=d.length;R<D;R++){const F=d[R];if(F.cacheKey===_){w=F,++w.usedTimes;break}}return w===void 0&&(w=new wp(s,_,T,a),d.push(w)),w}function E(T){if(--T.usedTimes===0){const _=d.indexOf(T);d[_]=d[d.length-1],d.pop(),T.destroy()}}function C(T){l.remove(T)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:E,releaseShaderCache:C,programs:d,dispose:I}}function Rp(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function Pp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Go(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vo(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(f,h,u,g,v,m){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},s[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function o(f,h,u,g,v,m){const p=r(f,h,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):t.push(p)}function l(f,h,u,g,v,m){const p=r(f,h,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||Pp),n.length>1&&n.sort(h||Go),i.length>1&&i.sort(h||Go)}function d(){for(let f=e,h=s.length;f<h;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:d,sort:c}}function Dp(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new Vo,s.set(n,[r])):i>=a.length?(r=new Vo,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function Lp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function Ip(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let kp=0;function Up(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Np(s){const e=new Lp,t=Ip(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const i=new k,a=new rt,r=new rt;function o(c){let d=0,f=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,M=0,y=0,x=0,P=0,E=0,C=0;c.sort(Up);for(let T=0,_=c.length;T<_;T++){const w=c[T],R=w.color,D=w.intensity,F=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=R.r*D,f+=R.g*D,h+=R.b*D;else if(w.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(w.sh.coefficients[X],D);C++}else if(w.isDirectionalLight){const X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const K=w.shadow,G=t.get(w);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=w.shadow.matrix,M++}n.directional[u]=X,u++}else if(w.isSpotLight){const X=e.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(R).multiplyScalar(D),X.distance=F,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[v]=X;const K=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,K.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,w.castShadow){const G=t.get(w);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=B,x++}v++}else if(w.isRectAreaLight){const X=e.get(w);X.color.copy(R).multiplyScalar(D),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=X,m++}else if(w.isPointLight){const X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){const K=w.shadow,G=t.get(w);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=X,g++}else if(w.isHemisphereLight){const X=e.get(w);X.skyColor.copy(w.color).multiplyScalar(D),X.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;const I=n.hash;(I.directionalLength!==u||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==P||I.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.directionalLength=u,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=P,I.numLightProbes=C,n.version=kp++)}function l(c,d){let f=0,h=0,u=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Wo(s){const e=new Np(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function zp(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new Wo(s),e.set(i,[o])):a>=r.length?(o=new Wo(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Fp extends Fi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Op extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Bp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hp=`uniform sampler2D shadow_pass;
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
}`;function Gp(s,e,t){let n=new Lr;const i=new fe,a=new fe,r=new nt,o=new Fp({depthPacking:kc}),l=new Op,c={},d=t.maxTextureSize,f={[Kn]:Vt,[Vt]:Kn,[It]:It},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Bp,fragmentShader:Hp}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const g=new zt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new L(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let p=this.type;this.render=function(E,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const T=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Xn),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=p!==Tn&&this.type===Tn,F=p===Tn&&this.type!==Tn;for(let B=0,X=E.length;B<X;B++){const K=E[B],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ne=G.getFrameExtents();if(i.multiply(ne),a.copy(G.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/ne.x),i.x=a.x*ne.x,G.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/ne.y),i.y=a.y*ne.y,G.mapSize.y=a.y)),G.map===null||D===!0||F===!0){const ve=this.type!==Tn?{minFilter:dn,magFilter:dn}:{};G.map!==null&&G.map.dispose(),G.map=new li(i.x,i.y,ve),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ie=G.getViewportCount();for(let ve=0;ve<ie;ve++){const Pe=G.getViewport(ve);r.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),R.viewport(r),G.updateMatrices(K,ve),n=G.getFrustum(),x(C,I,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Tn&&M(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,_,w)};function M(E,C){const I=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(i.x,i.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,I,h,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,I,u,v,null)}function y(E,C,I,T){let _=null;const w=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=I.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const R=_.uuid,D=C.uuid;let F=c[R];F===void 0&&(F={},c[R]=F);let B=F[D];B===void 0&&(B=_.clone(),F[D]=B,C.addEventListener("dispose",P)),_=B}if(_.visible=C.visible,_.wireframe=C.wireframe,T===Tn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:f[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const R=s.properties.get(_);R.light=I}return _}function x(E,C,I,T,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const D=e.update(E),F=E.material;if(Array.isArray(F)){const B=D.groups;for(let X=0,K=B.length;X<K;X++){const G=B[X],ne=F[G.materialIndex];if(ne&&ne.visible){const ie=y(E,ne,T,_);E.onBeforeShadow(s,E,C,I,D,ie,G),s.renderBufferDirect(I,null,D,ie,E,G),E.onAfterShadow(s,E,C,I,D,ie,G)}}}else if(F.visible){const B=y(E,F,T,_);E.onBeforeShadow(s,E,C,I,D,B,null),s.renderBufferDirect(I,null,D,B,E,null),E.onAfterShadow(s,E,C,I,D,B,null)}}const R=E.children;for(let D=0,F=R.length;D<F;D++)x(R[D],C,I,T,_)}function P(E){E.target.removeEventListener("dispose",P);for(const I in c){const T=c[I],_=E.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}const Vp={[Ua]:Na,[za]:Ba,[Fa]:Ha,[Ri]:Oa,[Na]:Ua,[Ba]:za,[Ha]:Fa,[Oa]:Ri};function Wp(s,e){function t(){let U=!1;const re=new nt;let $=null;const Z=new nt(0,0,0,0);return{setMask:function(he){$!==he&&!U&&(s.colorMask(he,he,he,he),$=he)},setLocked:function(he){U=he},setClear:function(he,ce,ke,pt,Ct){Ct===!0&&(he*=pt,ce*=pt,ke*=pt),re.set(he,ce,ke,pt),Z.equals(re)===!1&&(s.clearColor(he,ce,ke,pt),Z.copy(re))},reset:function(){U=!1,$=null,Z.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,$=null,Z=null,he=null;return{setReversed:function(ce){if(re!==ce){const ke=e.get("EXT_clip_control");re?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const pt=he;he=null,this.setClear(pt)}re=ce},getReversed:function(){return re},setTest:function(ce){ce?oe(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ce){$!==ce&&!U&&(s.depthMask(ce),$=ce)},setFunc:function(ce){if(re&&(ce=Vp[ce]),Z!==ce){switch(ce){case Ua:s.depthFunc(s.NEVER);break;case Na:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case Ri:s.depthFunc(s.LEQUAL);break;case Fa:s.depthFunc(s.EQUAL);break;case Oa:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case Ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ce}},setLocked:function(ce){U=ce},setClear:function(ce){he!==ce&&(re&&(ce=1-ce),s.clearDepth(ce),he=ce)},reset:function(){U=!1,$=null,Z=null,he=null,re=!1}}}function i(){let U=!1,re=null,$=null,Z=null,he=null,ce=null,ke=null,pt=null,Ct=null;return{setTest:function(Qe){U||(Qe?oe(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!U&&(s.stencilMask(Qe),re=Qe)},setFunc:function(Qe,en,_n){($!==Qe||Z!==en||he!==_n)&&(s.stencilFunc(Qe,en,_n),$=Qe,Z=en,he=_n)},setOp:function(Qe,en,_n){(ce!==Qe||ke!==en||pt!==_n)&&(s.stencilOp(Qe,en,_n),ce=Qe,ke=en,pt=_n)},setLocked:function(Qe){U=Qe},setClear:function(Qe){Ct!==Qe&&(s.clearStencil(Qe),Ct=Qe)},reset:function(){U=!1,re=null,$=null,Z=null,he=null,ce=null,ke=null,pt=null,Ct=null}}}const a=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let d={},f={},h=new WeakMap,u=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,P=null,E=null,C=new Oe(0,0,0),I=0,T=!1,_=null,w=null,R=null,D=null,F=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=K>=2);let ne=null,ie={};const ve=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),Je=new nt().fromArray(ve),Y=new nt().fromArray(Pe);function Q(U,re,$,Z){const he=new Uint8Array(4),ce=s.createTexture();s.bindTexture(U,ce),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<$;ke++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(re+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ce}const be={};be[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(s.DEPTH_TEST),r.setFunc(Ri),Ge(!1),Ve(Kr),oe(s.CULL_FACE),O(Xn);function oe(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Re(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Ie(U,re){return f[U]!==re?(s.bindFramebuffer(U,re),f[U]=re,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=re),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=re),!0):!1}function He(U,re){let $=u,Z=!1;if(U){$=h.get(re),$===void 0&&($=[],h.set(re,$));const he=U.textures;if($.length!==he.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,ke=he.length;ce<ke;ce++)$[ce]=s.COLOR_ATTACHMENT0+ce;$.length=he.length,Z=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,Z=!0);Z&&s.drawBuffers($)}function ft(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Xe={[ii]:s.FUNC_ADD,[oc]:s.FUNC_SUBTRACT,[lc]:s.FUNC_REVERSE_SUBTRACT};Xe[cc]=s.MIN,Xe[dc]=s.MAX;const mt={[hc]:s.ZERO,[uc]:s.ONE,[fc]:s.SRC_COLOR,[Ia]:s.SRC_ALPHA,[yc]:s.SRC_ALPHA_SATURATE,[vc]:s.DST_COLOR,[mc]:s.DST_ALPHA,[pc]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[_c]:s.ONE_MINUS_DST_COLOR,[gc]:s.ONE_MINUS_DST_ALPHA,[xc]:s.CONSTANT_COLOR,[Mc]:s.ONE_MINUS_CONSTANT_COLOR,[bc]:s.CONSTANT_ALPHA,[Sc]:s.ONE_MINUS_CONSTANT_ALPHA};function O(U,re,$,Z,he,ce,ke,pt,Ct,Qe){if(U===Xn){v===!0&&(Re(s.BLEND),v=!1);return}if(v===!1&&(oe(s.BLEND),v=!0),U!==rc){if(U!==m||Qe!==T){if((p!==ii||x!==ii)&&(s.blendEquation(s.FUNC_ADD),p=ii,x=ii),Qe)switch(U){case Ei:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yr:s.blendFunc(s.ONE,s.ONE);break;case qr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jr:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jr:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,y=null,P=null,E=null,C.set(0,0,0),I=0,m=U,T=Qe}return}he=he||re,ce=ce||$,ke=ke||Z,(re!==p||he!==x)&&(s.blendEquationSeparate(Xe[re],Xe[he]),p=re,x=he),($!==M||Z!==y||ce!==P||ke!==E)&&(s.blendFuncSeparate(mt[$],mt[Z],mt[ce],mt[ke]),M=$,y=Z,P=ce,E=ke),(pt.equals(C)===!1||Ct!==I)&&(s.blendColor(pt.r,pt.g,pt.b,Ct),C.copy(pt),I=Ct),m=U,T=!1}function jt(U,re){U.side===It?Re(s.CULL_FACE):oe(s.CULL_FACE);let $=U.side===Vt;re&&($=!$),Ge($),U.blending===Ei&&U.transparent===!1?O(Xn):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const Z=U.stencilWrite;o.setTest(Z),Z&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(U){_!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),_=U)}function Ve(U){U!==sc?(oe(s.CULL_FACE),U!==w&&(U===Kr?s.cullFace(s.BACK):U===ac?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),w=U}function Ae(U){U!==R&&(X&&s.lineWidth(U),R=U)}function ot(U,re,$){U?(oe(s.POLYGON_OFFSET_FILL),(D!==re||F!==$)&&(s.polygonOffset(re,$),D=re,F=$)):Re(s.POLYGON_OFFSET_FILL)}function Ee(U){U?oe(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function A(U){U===void 0&&(U=s.TEXTURE0+B-1),ne!==U&&(s.activeTexture(U),ne=U)}function b(U,re,$){$===void 0&&(ne===null?$=s.TEXTURE0+B-1:$=ne);let Z=ie[$];Z===void 0&&(Z={type:void 0,texture:void 0},ie[$]=Z),(Z.type!==U||Z.texture!==re)&&(ne!==$&&(s.activeTexture($),ne=$),s.bindTexture(U,re||be[U]),Z.type=U,Z.texture=re)}function H(){const U=ie[ne];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $e(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(U){Je.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Je.copy(U))}function ge(U){Y.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function We(U,re){let $=c.get(re);$===void 0&&($=new WeakMap,c.set(re,$));let Z=$.get(U);Z===void 0&&(Z=s.getUniformBlockIndex(re,U.name),$.set(U,Z))}function ze(U,re){const Z=c.get(re).get(U);l.get(re)!==Z&&(s.uniformBlockBinding(re,Z,U.__bindingPointIndex),l.set(re,Z))}function it(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ne=null,ie={},f={},h=new WeakMap,u=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,P=null,E=null,C=new Oe(0,0,0),I=0,T=!1,_=null,w=null,R=null,D=null,F=null,Je.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:oe,disable:Re,bindFramebuffer:Ie,drawBuffers:He,useProgram:ft,setBlending:O,setMaterial:jt,setFlipSided:Ge,setCullFace:Ve,setLineWidth:Ae,setPolygonOffset:ot,setScissorTest:Ee,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:me,texImage3D:Ce,updateUBOMapping:We,uniformBlockBinding:ze,texStorage2D:$e,texStorage3D:ee,texSubImage2D:q,texSubImage3D:Se,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:De,viewport:ge,reset:it}}function Xo(s,e,t,n){const i=Xp(n);switch(t){case pl:return s*e;case gl:return s*e;case vl:return s*e*2;case _l:return s*e/i.components*i.byteLength;case Ar:return s*e/i.components*i.byteLength;case yl:return s*e*2/i.components*i.byteLength;case Cr:return s*e*2/i.components*i.byteLength;case ml:return s*e*3/i.components*i.byteLength;case cn:return s*e*4/i.components*i.byteLength;case Rr:return s*e*4/i.components*i.byteLength;case Is:case ks:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Us:case Ns:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $a:case Ya:return Math.max(s,16)*Math.max(e,8)/4;case Xa:case Ka:return Math.max(s,8)*Math.max(e,8)/2;case qa:case ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case er:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case tr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ir:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case sr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ar:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rr:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case or:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lr:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cr:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dr:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case hr:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case zs:case ur:case fr:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xl:case pr:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mr:case gr:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(s){switch(s){case Ln:case hl:return{byteLength:1,components:1};case ns:case ul:case is:return{byteLength:2,components:1};case Tr:case Er:return{byteLength:2,components:4};case oi:case wr:case Cn:return{byteLength:4,components:1};case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $p(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,d=new WeakMap;let f;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return u?new OffscreenCanvas(A,b):Gs("canvas")}function v(A,b,H){let j=1;const J=Ee(A);if((J.width>H||J.height>H)&&(j=H/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(j*J.width),Se=Math.floor(j*J.height);f===void 0&&(f=g(q,Se));const le=b?g(q,Se):f;return le.width=q,le.height=Se,le.getContext("2d").drawImage(A,0,0,q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Se+")."),le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(A,b,H,j,J=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===s.RED&&(H===s.FLOAT&&(q=s.R32F),H===s.HALF_FLOAT&&(q=s.R16F),H===s.UNSIGNED_BYTE&&(q=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.R8UI),H===s.UNSIGNED_SHORT&&(q=s.R16UI),H===s.UNSIGNED_INT&&(q=s.R32UI),H===s.BYTE&&(q=s.R8I),H===s.SHORT&&(q=s.R16I),H===s.INT&&(q=s.R32I)),b===s.RG&&(H===s.FLOAT&&(q=s.RG32F),H===s.HALF_FLOAT&&(q=s.RG16F),H===s.UNSIGNED_BYTE&&(q=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.RG8UI),H===s.UNSIGNED_SHORT&&(q=s.RG16UI),H===s.UNSIGNED_INT&&(q=s.RG32UI),H===s.BYTE&&(q=s.RG8I),H===s.SHORT&&(q=s.RG16I),H===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.RGB8UI),H===s.UNSIGNED_SHORT&&(q=s.RGB16UI),H===s.UNSIGNED_INT&&(q=s.RGB32UI),H===s.BYTE&&(q=s.RGB8I),H===s.SHORT&&(q=s.RGB16I),H===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),H===s.UNSIGNED_INT&&(q=s.RGBA32UI),H===s.BYTE&&(q=s.RGBA8I),H===s.SHORT&&(q=s.RGBA16I),H===s.INT&&(q=s.RGBA32I)),b===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),b===s.RGBA){const Se=J?Xs:Ke.getTransfer(j);H===s.FLOAT&&(q=s.RGBA32F),H===s.HALF_FLOAT&&(q=s.RGBA16F),H===s.UNSIGNED_BYTE&&(q=Se===tt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(A,b){let H;return A?b===null||b===oi||b===Li?H=s.DEPTH24_STENCIL8:b===Cn?H=s.DEPTH32F_STENCIL8:b===ns&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oi||b===Li?H=s.DEPTH_COMPONENT24:b===Cn?H=s.DEPTH_COMPONENT32F:b===ns&&(H=s.DEPTH_COMPONENT16),H}function P(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){const b=A.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&d.delete(b)}function C(A){const b=A.target;b.removeEventListener("dispose",C),_(b)}function I(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,j=h.get(H);if(j){const J=j[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&T(A),Object.keys(j).length===0&&h.delete(H)}n.remove(A)}function T(A){const b=n.get(A);s.deleteTexture(b.__webglTexture);const H=A.source,j=h.get(H);delete j[b.__cacheKey],r.memory.textures--}function _(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let J=0;J<b.__webglFramebuffer[j].length;J++)s.deleteFramebuffer(b.__webglFramebuffer[j][J]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let j=0,J=H.length;j<J;j++){const q=n.get(H[j]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(H[j])}n.remove(A)}let w=0;function R(){w=0}function D(){const A=w;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),w+=1,A}function F(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function B(A,b){const H=n.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,A,b);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function X(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Y(H,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function K(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Y(H,A,b);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function G(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Q(H,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}const ne={[qt]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},ie={[dn]:s.NEAREST,[Lc]:s.NEAREST_MIPMAP_NEAREST,[ls]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[Zs]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},ve={[Nc]:s.NEVER,[Gc]:s.ALWAYS,[zc]:s.LESS,[bl]:s.LEQUAL,[Fc]:s.EQUAL,[Hc]:s.GEQUAL,[Oc]:s.GREATER,[Bc]:s.NOTEQUAL};function Pe(A,b){if(b.type===Cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Zs||b.magFilter===ls||b.magFilter===ri||b.minFilter===mn||b.minFilter===Zs||b.minFilter===ls||b.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ne[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ne[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ne[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ie[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==ls&&b.minFilter!==ri||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Je(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));const j=b.source;let J=h.get(j);J===void 0&&(J={},h.set(j,J));const q=F(b);if(q!==A.__cacheKey){J[q]===void 0&&(J[q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),J[q].usedTimes++;const Se=J[A.__cacheKey];Se!==void 0&&(J[A.__cacheKey].usedTimes--,Se.usedTimes===0&&T(b)),A.__cacheKey=q,A.__webglTexture=J[q].texture}return H}function Y(A,b,H){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);const J=Je(A,b),q=b.source;t.bindTexture(j,A.__webglTexture,s.TEXTURE0+H);const Se=n.get(q);if(q.version!==Se.__version||J===!0){t.activeTexture(s.TEXTURE0+H);const le=Ke.getPrimaries(Ke.workingColorSpace),pe=b.colorSpace===Gn?null:Ke.getPrimaries(b.colorSpace),$e=b.colorSpace===Gn||le===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ee=v(b.image,!1,i.maxTextureSize);ee=ot(b,ee);const me=a.convert(b.format,b.colorSpace),Ce=a.convert(b.type);let De=y(b.internalFormat,me,Ce,b.colorSpace,b.isVideoTexture);Pe(j,b);let ge;const We=b.mipmaps,ze=b.isVideoTexture!==!0,it=Se.__version===void 0||J===!0,U=q.dataReady,re=P(b,ee);if(b.isDepthTexture)De=x(b.format===Ii,b.type),it&&(ze?t.texStorage2D(s.TEXTURE_2D,1,De,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,De,ee.width,ee.height,0,me,Ce,null));else if(b.isDataTexture)if(We.length>0){ze&&it&&t.texStorage2D(s.TEXTURE_2D,re,De,We[0].width,We[0].height);for(let $=0,Z=We.length;$<Z;$++)ge=We[$],ze?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,ge.width,ge.height,me,Ce,ge.data):t.texImage2D(s.TEXTURE_2D,$,De,ge.width,ge.height,0,me,Ce,ge.data);b.generateMipmaps=!1}else ze?(it&&t.texStorage2D(s.TEXTURE_2D,re,De,ee.width,ee.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee.width,ee.height,me,Ce,ee.data)):t.texImage2D(s.TEXTURE_2D,0,De,ee.width,ee.height,0,me,Ce,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&it&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,De,We[0].width,We[0].height,ee.depth);for(let $=0,Z=We.length;$<Z;$++)if(ge=We[$],b.format!==cn)if(me!==null)if(ze){if(U)if(b.layerUpdates.size>0){const he=Xo(ge.width,ge.height,b.format,b.type);for(const ce of b.layerUpdates){const ke=ge.data.subarray(ce*he/ge.data.BYTES_PER_ELEMENT,(ce+1)*he/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ce,ge.width,ge.height,1,me,ke)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ee.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,De,ge.width,ge.height,ee.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ee.depth,me,Ce,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,De,ge.width,ge.height,ee.depth,0,me,Ce,ge.data)}else{ze&&it&&t.texStorage2D(s.TEXTURE_2D,re,De,We[0].width,We[0].height);for(let $=0,Z=We.length;$<Z;$++)ge=We[$],b.format!==cn?me!==null?ze?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,$,De,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,ge.width,ge.height,me,Ce,ge.data):t.texImage2D(s.TEXTURE_2D,$,De,ge.width,ge.height,0,me,Ce,ge.data)}else if(b.isDataArrayTexture)if(ze){if(it&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,De,ee.width,ee.height,ee.depth),U)if(b.layerUpdates.size>0){const $=Xo(ee.width,ee.height,b.format,b.type);for(const Z of b.layerUpdates){const he=ee.data.subarray(Z*$/ee.data.BYTES_PER_ELEMENT,(Z+1)*$/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,me,Ce,he)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,Ce,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ee.width,ee.height,ee.depth,0,me,Ce,ee.data);else if(b.isData3DTexture)ze?(it&&t.texStorage3D(s.TEXTURE_3D,re,De,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,Ce,ee.data)):t.texImage3D(s.TEXTURE_3D,0,De,ee.width,ee.height,ee.depth,0,me,Ce,ee.data);else if(b.isFramebufferTexture){if(it)if(ze)t.texStorage2D(s.TEXTURE_2D,re,De,ee.width,ee.height);else{let $=ee.width,Z=ee.height;for(let he=0;he<re;he++)t.texImage2D(s.TEXTURE_2D,he,De,$,Z,0,me,Ce,null),$>>=1,Z>>=1}}else if(We.length>0){if(ze&&it){const $=Ee(We[0]);t.texStorage2D(s.TEXTURE_2D,re,De,$.width,$.height)}for(let $=0,Z=We.length;$<Z;$++)ge=We[$],ze?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,me,Ce,ge):t.texImage2D(s.TEXTURE_2D,$,De,me,Ce,ge);b.generateMipmaps=!1}else if(ze){if(it){const $=Ee(ee);t.texStorage2D(s.TEXTURE_2D,re,De,$.width,$.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ce,ee)}else t.texImage2D(s.TEXTURE_2D,0,De,me,Ce,ee);m(b)&&p(j),Se.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Q(A,b,H){if(b.image.length!==6)return;const j=Je(A,b),J=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);const q=n.get(J);if(J.version!==q.__version||j===!0){t.activeTexture(s.TEXTURE0+H);const Se=Ke.getPrimaries(Ke.workingColorSpace),le=b.colorSpace===Gn?null:Ke.getPrimaries(b.colorSpace),pe=b.colorSpace===Gn||Se===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const $e=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!$e&&!ee?me[Z]=v(b.image[Z],!0,i.maxCubemapSize):me[Z]=ee?b.image[Z].image:b.image[Z],me[Z]=ot(b,me[Z]);const Ce=me[0],De=a.convert(b.format,b.colorSpace),ge=a.convert(b.type),We=y(b.internalFormat,De,ge,b.colorSpace),ze=b.isVideoTexture!==!0,it=q.__version===void 0||j===!0,U=J.dataReady;let re=P(b,Ce);Pe(s.TEXTURE_CUBE_MAP,b);let $;if($e){ze&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,re,We,Ce.width,Ce.height);for(let Z=0;Z<6;Z++){$=me[Z].mipmaps;for(let he=0;he<$.length;he++){const ce=$[he];b.format!==cn?De!==null?ze?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,ce.width,ce.height,De,ce.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,We,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,ce.width,ce.height,De,ge,ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,We,ce.width,ce.height,0,De,ge,ce.data)}}}else{if($=b.mipmaps,ze&&it){$.length>0&&re++;const Z=Ee(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,re,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,De,ge,me[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,me[Z].width,me[Z].height,0,De,ge,me[Z].data);for(let he=0;he<$.length;he++){const ke=$[he].image[Z].image;ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,ke.width,ke.height,De,ge,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,We,ke.width,ke.height,0,De,ge,ke.data)}}else{ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,De,ge,me[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,De,ge,me[Z]);for(let he=0;he<$.length;he++){const ce=$[he];ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,De,ge,ce.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,We,De,ge,ce.image[Z])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),q.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function be(A,b,H,j,J,q){const Se=a.convert(H.format,H.colorSpace),le=a.convert(H.type),pe=y(H.internalFormat,Se,le,H.colorSpace),$e=n.get(b),ee=n.get(H);if(ee.__renderTarget=b,!$e.__hasExternalTextures){const me=Math.max(1,b.width>>q),Ce=Math.max(1,b.height>>q);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,q,pe,me,Ce,b.depth,0,Se,le,null):t.texImage2D(J,q,pe,me,Ce,0,Se,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Ve(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,J,ee.__webglTexture,0,Ge(b)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,J,ee.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(A,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const j=b.depthTexture,J=j&&j.isDepthTexture?j.type:null,q=x(b.stencilBuffer,J),Se=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=Ge(b);Ve(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,q,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,q,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,A)}else{const j=b.textures;for(let J=0;J<j.length;J++){const q=j[J],Se=a.convert(q.format,q.colorSpace),le=a.convert(q.type),pe=y(q.internalFormat,Se,le,q.colorSpace),$e=Ge(b);H&&Ve(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,pe,b.width,b.height):Ve(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e,pe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,pe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const J=j.__webglTexture,q=Ge(b);if(b.depthTexture.format===Ai)Ve(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(b.depthTexture.format===Ii)Ve(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ie(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Re(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),oe(b.__webglDepthbuffer[j],A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),oe(b.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,J)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(A,b,H){const j=n.get(A);b!==void 0&&be(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ie(A)}function ft(A){const b=A.texture,H=n.get(A),j=n.get(b);A.addEventListener("dispose",C);const J=A.textures,q=A.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,r.memory.textures++),q){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let pe=0;pe<b.mipmaps.length;pe++)H.__webglFramebuffer[le][pe]=s.createFramebuffer()}else H.__webglFramebuffer[le]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)H.__webglFramebuffer[le]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Se)for(let le=0,pe=J.length;le<pe;le++){const $e=n.get(J[le]);$e.__webglTexture===void 0&&($e.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&Ve(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){const pe=J[le];H.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[le]);const $e=a.convert(pe.format,pe.colorSpace),ee=a.convert(pe.type),me=y(pe.internalFormat,$e,ee,pe.colorSpace,A.isXRRenderTarget===!0),Ce=Ge(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,H.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Pe(s.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)be(H.__webglFramebuffer[le][pe],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else be(H.__webglFramebuffer[le],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let le=0,pe=J.length;le<pe;le++){const $e=J[le],ee=n.get($e);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture),Pe(s.TEXTURE_2D,$e),be(H.__webglFramebuffer,A,$e,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,0),m($e)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(le=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),Pe(le,b),b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)be(H.__webglFramebuffer[pe],A,b,s.COLOR_ATTACHMENT0,le,pe);else be(H.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,le,0);m(b)&&p(le),t.unbindTexture()}A.depthBuffer&&Ie(A)}function Xe(A){const b=A.textures;for(let H=0,j=b.length;H<j;H++){const J=b[H];if(m(J)){const q=M(A),Se=n.get(J).__webglTexture;t.bindTexture(q,Se),p(q),t.unbindTexture()}}}const mt=[],O=[];function jt(A){if(A.samples>0){if(Ve(A)===!1){const b=A.textures,H=A.width,j=A.height;let J=s.COLOR_BUFFER_BIT;const q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(A),le=b.length>1;if(le)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const $e=n.get(b[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$e,0)}s.blitFramebuffer(0,0,H,j,0,0,H,j,J,s.NEAREST),l===!0&&(mt.length=0,O.length=0,mt.push(s.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(mt.push(q),O.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const $e=n.get(b[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,$e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ge(A){return Math.min(i.maxSamples,A.samples)}function Ve(A){const b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(A){const b=r.render.frame;d.get(A)!==b&&(d.set(A,b),A.update())}function ot(A,b){const H=A.colorSpace,j=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ui&&H!==Gn&&(Ke.getTransfer(H)===tt?(j!==cn||J!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Ee(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=He,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ve}function Kp(s,e){function t(n,i=Gn){let a;const r=Ke.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Tr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Er)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return s.BYTE;if(n===ul)return s.SHORT;if(n===ns)return s.UNSIGNED_SHORT;if(n===wr)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===is)return s.HALF_FLOAT;if(n===pl)return s.ALPHA;if(n===ml)return s.RGB;if(n===cn)return s.RGBA;if(n===gl)return s.LUMINANCE;if(n===vl)return s.LUMINANCE_ALPHA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===Ii)return s.DEPTH_STENCIL;if(n===_l)return s.RED;if(n===Ar)return s.RED_INTEGER;if(n===yl)return s.RG;if(n===Cr)return s.RG_INTEGER;if(n===Rr)return s.RGBA_INTEGER;if(n===Is||n===ks||n===Us||n===Ns)if(r===tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Is)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Is)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===$a||n===Ka||n===Ya)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Xa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===ja||n===Za)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===qa||n===ja)return r===tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Za)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Qa||n===er||n===tr||n===nr||n===ir||n===sr||n===ar||n===rr||n===or||n===lr||n===cr||n===dr||n===hr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ja)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===er)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ir)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ar)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===or)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hr)return r===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zs||n===ur||n===fr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===zs)return r===tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ur)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===pr||n===mr||n===gr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===zs)return a.COMPRESSED_RED_RGTC1_EXT;if(n===pr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Yp extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ae extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qp={type:"move"};class Ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&h>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zp=`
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

}`;class Jp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Nt,a=e.properties.get(i);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yn({vertexShader:jp,fragmentShader:Zp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qp extends Ni{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,g=null;const v=new Jp,m=t.getContextAttributes();let p=null,M=null;const y=[],x=[],P=new fe;let E=null;const C=new Gt;C.viewport=new nt;const I=new Gt;I.viewport=new nt;const T=[C,I],_=new Yp;let w=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=y[Y];return Q===void 0&&(Q=new Ea,y[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=y[Y];return Q===void 0&&(Q=new Ea,y[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=y[Y];return Q===void 0&&(Q=new Ea,y[Y]=Q),Q.getHandSpace()};function D(Y){const Q=x.indexOf(Y.inputSource);if(Q===-1)return;const be=y[Q];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||r),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",B);for(let Y=0;Y<y.length;Y++){const Q=x[Y];Q!==null&&(x[Y]=null,y[Y].disconnect(Q))}w=null,R=null,v.reset(),e.setRenderTarget(p),u=null,h=null,f=null,i=null,M=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new li(u.framebufferWidth,u.framebufferHeight,{format:cn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,be=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Ii:Ai,be=m.stencil?Li:oi);const Re={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(Re),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new li(h.textureWidth,h.textureHeight,{format:cn,type:Ln,depthTexture:new kl(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(Y){for(let Q=0;Q<Y.removed.length;Q++){const be=Y.removed[Q],oe=x.indexOf(be);oe>=0&&(x[oe]=null,y[oe].disconnect(be))}for(let Q=0;Q<Y.added.length;Q++){const be=Y.added[Q];let oe=x.indexOf(be);if(oe===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=x.length){x.push(be),oe=Ie;break}else if(x[Ie]===null){x[Ie]=be,oe=Ie;break}if(oe===-1)break}const Re=y[oe];Re&&Re.connect(be)}}const X=new k,K=new k;function G(Y,Q,be){X.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(be.matrixWorld);const oe=X.distanceTo(K),Re=Q.projectionMatrix.elements,Ie=be.projectionMatrix.elements,He=Re[14]/(Re[10]-1),ft=Re[14]/(Re[10]+1),Xe=(Re[9]+1)/Re[5],mt=(Re[9]-1)/Re[5],O=(Re[8]-1)/Re[0],jt=(Ie[8]+1)/Ie[0],Ge=He*O,Ve=He*jt,Ae=oe/(-O+jt),ot=Ae*-O;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ot),Y.translateZ(Ae),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Re[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ee=He+Ae,A=ft+Ae,b=Ge-ot,H=Ve+(oe-ot),j=Xe*ft/A*Ee,J=mt*ft/A*Ee;Y.projectionMatrix.makePerspective(b,H,j,J,Ee,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Q=Y.near,be=Y.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(be=v.depthFar)),_.near=I.near=C.near=Q,_.far=I.far=C.far=be,(w!==_.near||R!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,R=_.far),C.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,_.layers.mask=C.layers.mask|I.layers.mask;const oe=Y.parent,Re=_.cameras;ne(_,oe);for(let Ie=0;Ie<Re.length;Ie++)ne(Re[Ie],oe);Re.length===2?G(_,C,I):_.projectionMatrix.copy(C.projectionMatrix),ie(Y,_,oe)};function ie(Y,Q,be){be===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ve=null;function Pe(Y,Q){if(d=Q.getViewerPose(c||r),g=Q,d!==null){const be=d.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let oe=!1;be.length!==_.cameras.length&&(_.cameras.length=0,oe=!0);for(let Ie=0;Ie<be.length;Ie++){const He=be[Ie];let ft=null;if(u!==null)ft=u.getViewport(He);else{const mt=f.getViewSubImage(h,He);ft=mt.viewport,Ie===0&&(e.setRenderTargetTextures(M,mt.colorTexture,h.ignoreDepthValues?void 0:mt.depthStencilTexture),e.setRenderTarget(M))}let Xe=T[Ie];Xe===void 0&&(Xe=new Gt,Xe.layers.enable(Ie),Xe.viewport=new nt,T[Ie]=Xe),Xe.matrix.fromArray(He.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(He.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ft.x,ft.y,ft.width,ft.height),Ie===0&&(_.matrix.copy(Xe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),oe===!0&&_.cameras.push(Xe)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ie=f.getDepthInformation(be[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,i.renderState)}}for(let be=0;be<y.length;be++){const oe=x[be],Re=y[be];oe!==null&&Re!==void 0&&Re.update(oe,Q,c||r)}ve&&ve(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Je=new Ll;Je.setAnimationLoop(Pe),this.setAnimationLoop=function(Y){ve=Y},this.dispose=function(){}}}const ti=new gn,em=new rt;function tm(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),f(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,ti.copy(x),ti.x*=-1,ti.y*=-1,ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4(em.makeRotationFromEuler(ti)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nm(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=i[M.id];x===void 0&&(g(M),x=d(M),i[M.id]=x,M.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(M,P);const E=e.render.frame;a[M.id]!==E&&(h(M),a[M.id]=E)}function d(M){const y=f();M.__bindingPointIndex=y;const x=s.createBuffer(),P=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=i[M.id],x=M.uniforms,P=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,C=x.length;E<C;E++){const I=Array.isArray(x[E])?x[E]:[x[E]];for(let T=0,_=I.length;T<_;T++){const w=I[T];if(u(w,E,T,P)===!0){const R=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let F=0;for(let B=0;B<D.length;B++){const X=D[B],K=v(X);typeof X=="number"||typeof X=="boolean"?(w.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,R+F,w.__data)):X.isMatrix3?(w.__data[0]=X.elements[0],w.__data[1]=X.elements[1],w.__data[2]=X.elements[2],w.__data[3]=0,w.__data[4]=X.elements[3],w.__data[5]=X.elements[4],w.__data[6]=X.elements[5],w.__data[7]=0,w.__data[8]=X.elements[6],w.__data[9]=X.elements[7],w.__data[10]=X.elements[8],w.__data[11]=0):(X.toArray(w.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,y,x,P){const E=M.value,C=y+"_"+x;if(P[C]===void 0)return typeof E=="number"||typeof E=="boolean"?P[C]=E:P[C]=E.clone(),!0;{const I=P[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return P[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(M){const y=M.uniforms;let x=0;const P=16;for(let C=0,I=y.length;C<I;C++){const T=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,w=T.length;_<w;_++){const R=T[_],D=Array.isArray(R.value)?R.value:[R.value];for(let F=0,B=D.length;F<B;F++){const X=D[F],K=v(X),G=x%P,ne=G%K.boundary,ie=G+ne;x+=ne,ie!==0&&P-ie<K.storage&&(x+=P-ie),R.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=K.storage}}}const E=x%P;return E>0&&(x+=P-E),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);r=[],i={},a={}}return{bind:l,update:c,dispose:p}}class Ol{constructor(e={}){const{canvas:t=Wc(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=$n,this.toneMappingExposure=1;const x=this;let P=!1,E=0,C=0,I=null,T=-1,_=null;const w=new nt,R=new nt;let D=null;const F=new Oe(0);let B=0,X=t.width,K=t.height,G=1,ne=null,ie=null;const ve=new nt(0,0,X,K),Pe=new nt(0,0,X,K);let Je=!1;const Y=new Lr;let Q=!1,be=!1;const oe=new rt,Re=new rt,Ie=new k,He=new nt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function mt(){return I===null?G:1}let O=n;function jt(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${br}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){const N="webgl2";if(O=jt(N,S),O===null)throw jt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ge,Ve,Ae,ot,Ee,A,b,H,j,J,q,Se,le,pe,$e,ee,me,Ce,De,ge,We,ze,it,U;function re(){Ge=new lf(O),Ge.init(),ze=new Kp(O,Ge),Ve=new tf(O,Ge,e,ze),Ae=new Wp(O,Ge),Ve.reverseDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),ot=new hf(O),Ee=new Rp,A=new $p(O,Ge,Ae,Ee,Ve,ze,ot),b=new sf(x),H=new of(x),j=new vd(O),it=new Qu(O,j),J=new cf(O,j,ot,it),q=new ff(O,J,j,ot),De=new uf(O,Ve,A),ee=new nf(Ee),Se=new Cp(x,b,H,Ge,Ve,it,ee),le=new tm(x,Ee),pe=new Dp,$e=new zp(Ge),Ce=new Ju(x,b,H,Ae,q,u,l),me=new Gp(x,q,Ve),U=new nm(O,ot,Ve,Ae),ge=new ef(O,Ge,ot),We=new df(O,Ge,ot),ot.programs=Se.programs,x.capabilities=Ve,x.extensions=Ge,x.properties=Ee,x.renderLists=pe,x.shadowMap=me,x.state=Ae,x.info=ot}re();const $=new Qp(x,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const S=Ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(X,K,!1))},this.getSize=function(S){return S.set(X,K)},this.setSize=function(S,N,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,K=N,t.width=Math.floor(S*G),t.height=Math.floor(N*G),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(X*G,K*G).floor()},this.setDrawingBufferSize=function(S,N,V){X=S,K=N,G=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(ve)},this.setViewport=function(S,N,V,W){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,N,V,W),Ae.viewport(w.copy(ve).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Pe)},this.setScissor=function(S,N,V,W){S.isVector4?Pe.set(S.x,S.y,S.z,S.w):Pe.set(S,N,V,W),Ae.scissor(R.copy(Pe).multiplyScalar(G).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(S){Ae.setScissorTest(Je=S)},this.setOpaqueSort=function(S){ne=S},this.setTransparentSort=function(S){ie=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(S=!0,N=!0,V=!0){let W=0;if(S){let z=!1;if(I!==null){const te=I.texture.format;z=te===Rr||te===Cr||te===Ar}if(z){const te=I.texture.type,de=te===Ln||te===oi||te===ns||te===Li||te===Tr||te===Er,_e=Ce.getClearColor(),ye=Ce.getClearAlpha(),Le=_e.r,Ue=_e.g,xe=_e.b;de?(g[0]=Le,g[1]=Ue,g[2]=xe,g[3]=ye,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Le,v[1]=Ue,v[2]=xe,v[3]=ye,O.clearBufferiv(O.COLOR,0,v))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),V&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),pe.dispose(),$e.dispose(),Ee.dispose(),b.dispose(),H.dispose(),q.dispose(),it.dispose(),U.dispose(),Se.dispose(),$.dispose(),$.removeEventListener("sessionstart",Or),$.removeEventListener("sessionend",Br),qn.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const S=ot.autoReset,N=me.enabled,V=me.autoUpdate,W=me.needsUpdate,z=me.type;re(),ot.autoReset=S,me.enabled=N,me.autoUpdate=V,me.needsUpdate=W,me.type=z}function ce(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ke(S){const N=S.target;N.removeEventListener("dispose",ke),pt(N)}function pt(S){Ct(S),Ee.remove(S)}function Ct(S){const N=Ee.get(S).programs;N!==void 0&&(N.forEach(function(V){Se.releaseProgram(V)}),S.isShaderMaterial&&Se.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,W,z,te){N===null&&(N=ft);const de=z.isMesh&&z.matrixWorld.determinant()<0,_e=tc(S,N,V,W,z);Ae.setMaterial(W,de);let ye=V.index,Le=1;if(W.wireframe===!0){if(ye=J.getWireframeAttribute(V),ye===void 0)return;Le=2}const Ue=V.drawRange,xe=V.attributes.position;let Ye=Ue.start*Le,st=(Ue.start+Ue.count)*Le;te!==null&&(Ye=Math.max(Ye,te.start*Le),st=Math.min(st,(te.start+te.count)*Le)),ye!==null?(Ye=Math.max(Ye,0),st=Math.min(st,ye.count)):xe!=null&&(Ye=Math.max(Ye,0),st=Math.min(st,xe.count));const lt=st-Ye;if(lt<0||lt===1/0)return;it.setup(z,W,_e,V,ye);let Ft,je=ge;if(ye!==null&&(Ft=j.get(ye),je=We,je.setIndex(Ft)),z.isMesh)W.wireframe===!0?(Ae.setLineWidth(W.wireframeLinewidth*mt()),je.setMode(O.LINES)):je.setMode(O.TRIANGLES);else if(z.isLine){let we=W.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*mt()),z.isLineSegments?je.setMode(O.LINES):z.isLineLoop?je.setMode(O.LINE_LOOP):je.setMode(O.LINE_STRIP)}else z.isPoints?je.setMode(O.POINTS):z.isSprite&&je.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)je.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))je.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const we=z._multiDrawStarts,yn=z._multiDrawCounts,Ze=z._multiDrawCount,tn=ye?j.get(ye).bytesPerElement:1,ci=Ee.get(W).currentProgram.getUniforms();for(let Wt=0;Wt<Ze;Wt++)ci.setValue(O,"_gl_DrawID",Wt),je.render(we[Wt]/tn,yn[Wt])}else if(z.isInstancedMesh)je.renderInstances(Ye,lt,z.count);else if(V.isInstancedBufferGeometry){const we=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yn=Math.min(V.instanceCount,we);je.renderInstances(Ye,lt,yn)}else je.render(Ye,lt)};function Qe(S,N,V){S.transparent===!0&&S.side===It&&S.forceSinglePass===!1?(S.side=Vt,S.needsUpdate=!0,os(S,N,V),S.side=Kn,S.needsUpdate=!0,os(S,N,V),S.side=It):os(S,N,V)}this.compile=function(S,N,V=null){V===null&&(V=S),p=$e.get(V),p.init(N),y.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const W=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const te=z.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){const _e=te[de];Qe(_e,V,z),W.add(_e)}else Qe(te,V,z),W.add(te)}),y.pop(),p=null,W},this.compileAsync=function(S,N,V=null){const W=this.compile(S,N,V);return new Promise(z=>{function te(){if(W.forEach(function(de){Ee.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){z(S);return}setTimeout(te,10)}Ge.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let en=null;function _n(S){en&&en(S)}function Or(){qn.stop()}function Br(){qn.start()}const qn=new Ll;qn.setAnimationLoop(_n),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(S){en=S,$.setAnimationLoop(S),S===null?qn.stop():qn.start()},$.addEventListener("sessionstart",Or),$.addEventListener("sessionend",Br),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,I),p=$e.get(S,y.length),p.init(N),y.push(p),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Re),be=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,be),m=pe.get(S,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){const te=x.xr.getDepthSensingMesh();te!==null&&js(te,N,-1/0,x.sortObjects)}js(S,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ie),Xe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Xe&&Ce.addToRenderList(m,S),this.info.render.frame++,Q===!0&&ee.beginShadows();const V=p.state.shadowsArray;me.render(V,S,N),Q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const te=N.cameras;if(z.length>0)for(let de=0,_e=te.length;de<_e;de++){const ye=te[de];Gr(W,z,S,ye)}Xe&&Ce.render(S);for(let de=0,_e=te.length;de<_e;de++){const ye=te[de];Hr(m,S,ye,ye.viewport)}}else z.length>0&&Gr(W,z,S,N),Xe&&Ce.render(S),Hr(m,S,N);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(x,S,N),it.resetDefaultState(),T=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Q===!0&&ee.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function js(S,N,V,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){W&&He.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Re);const de=q.update(S),_e=S.material;_e.visible&&m.push(S,de,_e,V,He.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const de=q.update(S),_e=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),He.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),He.copy(de.boundingSphere.center)),He.applyMatrix4(S.matrixWorld).applyMatrix4(Re)),Array.isArray(_e)){const ye=de.groups;for(let Le=0,Ue=ye.length;Le<Ue;Le++){const xe=ye[Le],Ye=_e[xe.materialIndex];Ye&&Ye.visible&&m.push(S,de,Ye,V,He.z,xe)}}else _e.visible&&m.push(S,de,_e,V,He.z,null)}}const te=S.children;for(let de=0,_e=te.length;de<_e;de++)js(te[de],N,V,W)}function Hr(S,N,V,W){const z=S.opaque,te=S.transmissive,de=S.transparent;p.setupLightsView(V),Q===!0&&ee.setGlobalState(x.clippingPlanes,V),W&&Ae.viewport(w.copy(W)),z.length>0&&rs(z,N,V),te.length>0&&rs(te,N,V),de.length>0&&rs(de,N,V),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Gr(S,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?is:Ln,minFilter:ri,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const te=p.state.transmissionRenderTarget[W.id],de=W.viewport||w;te.setSize(de.z,de.w);const _e=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(F),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Ce.render(V);const ye=x.toneMapping;x.toneMapping=$n;const Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Q===!0&&ee.setGlobalState(x.clippingPlanes,W),rs(S,V,W),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let xe=0,Ye=N.length;xe<Ye;xe++){const st=N[xe],lt=st.object,Ft=st.geometry,je=st.material,we=st.group;if(je.side===It&&lt.layers.test(W.layers)){const yn=je.side;je.side=Vt,je.needsUpdate=!0,Vr(lt,V,W,Ft,je,we),je.side=yn,je.needsUpdate=!0,Ue=!0}}Ue===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}x.setRenderTarget(_e),x.setClearColor(F,B),Le!==void 0&&(W.viewport=Le),x.toneMapping=ye}function rs(S,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let z=0,te=S.length;z<te;z++){const de=S[z],_e=de.object,ye=de.geometry,Le=W===null?de.material:W,Ue=de.group;_e.layers.test(V.layers)&&Vr(_e,N,V,ye,Le,Ue)}}function Vr(S,N,V,W,z,te){S.onBeforeRender(x,N,V,W,z,te),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(x,N,V,W,S,te),z.transparent===!0&&z.side===It&&z.forceSinglePass===!1?(z.side=Vt,z.needsUpdate=!0,x.renderBufferDirect(V,N,W,z,S,te),z.side=Kn,z.needsUpdate=!0,x.renderBufferDirect(V,N,W,z,S,te),z.side=It):x.renderBufferDirect(V,N,W,z,S,te),S.onAfterRender(x,N,V,W,z,te)}function os(S,N,V){N.isScene!==!0&&(N=ft);const W=Ee.get(S),z=p.state.lights,te=p.state.shadowsArray,de=z.state.version,_e=Se.getParameters(S,z.state,te,N,V),ye=Se.getProgramCacheKey(_e);let Le=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",ke),Le=new Map,W.programs=Le);let Ue=Le.get(ye);if(Ue!==void 0){if(W.currentProgram===Ue&&W.lightsStateVersion===de)return Xr(S,_e),Ue}else _e.uniforms=Se.getUniforms(S),S.onBeforeCompile(_e,x),Ue=Se.acquireProgram(_e,ye),Le.set(ye,Ue),W.uniforms=_e.uniforms;const xe=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(xe.clippingPlanes=ee.uniform),Xr(S,_e),W.needsLights=ic(S),W.lightsStateVersion=de,W.needsLights&&(xe.ambientLightColor.value=z.state.ambient,xe.lightProbe.value=z.state.probe,xe.directionalLights.value=z.state.directional,xe.directionalLightShadows.value=z.state.directionalShadow,xe.spotLights.value=z.state.spot,xe.spotLightShadows.value=z.state.spotShadow,xe.rectAreaLights.value=z.state.rectArea,xe.ltc_1.value=z.state.rectAreaLTC1,xe.ltc_2.value=z.state.rectAreaLTC2,xe.pointLights.value=z.state.point,xe.pointLightShadows.value=z.state.pointShadow,xe.hemisphereLights.value=z.state.hemi,xe.directionalShadowMap.value=z.state.directionalShadowMap,xe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,xe.spotShadowMap.value=z.state.spotShadowMap,xe.spotLightMatrix.value=z.state.spotLightMatrix,xe.spotLightMap.value=z.state.spotLightMap,xe.pointShadowMap.value=z.state.pointShadowMap,xe.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Ue,W.uniformsList=null,Ue}function Wr(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Fs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Xr(S,N){const V=Ee.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function tc(S,N,V,W,z){N.isScene!==!0&&(N=ft),A.resetTextureUnits();const te=N.fog,de=W.isMeshStandardMaterial?N.environment:null,_e=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ui,ye=(W.isMeshStandardMaterial?H:b).get(W.envMap||de),Le=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ue=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),xe=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,st=!!V.morphAttributes.color;let lt=$n;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(lt=x.toneMapping);const Ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,je=Ft!==void 0?Ft.length:0,we=Ee.get(W),yn=p.state.lights;if(Q===!0&&(be===!0||S!==_)){const Zt=S===_&&W.id===T;ee.setState(W,S,Zt)}let Ze=!1;W.version===we.__version?(we.needsLights&&we.lightsStateVersion!==yn.state.version||we.outputColorSpace!==_e||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==ye||W.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==Ue||we.morphTargets!==xe||we.morphNormals!==Ye||we.morphColors!==st||we.toneMapping!==lt||we.morphTargetsCount!==je)&&(Ze=!0):(Ze=!0,we.__version=W.version);let tn=we.currentProgram;Ze===!0&&(tn=os(W,N,z));let ci=!1,Wt=!1,Gi=!1;const ct=tn.getUniforms(),un=we.uniforms;if(Ae.useProgram(tn.program)&&(ci=!0,Wt=!0,Gi=!0),W.id!==T&&(T=W.id,Wt=!0),ci||_!==S){Ae.buffers.depth.getReversed()?(oe.copy(S.projectionMatrix),$c(oe),Kc(oe),ct.setValue(O,"projectionMatrix",oe)):ct.setValue(O,"projectionMatrix",S.projectionMatrix),ct.setValue(O,"viewMatrix",S.matrixWorldInverse);const In=ct.map.cameraPosition;In!==void 0&&In.setValue(O,Ie.setFromMatrixPosition(S.matrixWorld)),Ve.logarithmicDepthBuffer&&ct.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ct.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,Wt=!0,Gi=!0)}if(z.isSkinnedMesh){ct.setOptional(O,z,"bindMatrix"),ct.setOptional(O,z,"bindMatrixInverse");const Zt=z.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),ct.setValue(O,"boneTexture",Zt.boneTexture,A))}z.isBatchedMesh&&(ct.setOptional(O,z,"batchingTexture"),ct.setValue(O,"batchingTexture",z._matricesTexture,A),ct.setOptional(O,z,"batchingIdTexture"),ct.setValue(O,"batchingIdTexture",z._indirectTexture,A),ct.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&ct.setValue(O,"batchingColorTexture",z._colorsTexture,A));const Vi=V.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&De.update(z,V,tn),(Wt||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,ct.setValue(O,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(un.envMap.value=ye,un.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),Wt&&(ct.setValue(O,"toneMappingExposure",x.toneMappingExposure),we.needsLights&&nc(un,Gi),te&&W.fog===!0&&le.refreshFogUniforms(un,te),le.refreshMaterialUniforms(un,W,G,K,p.state.transmissionRenderTarget[S.id]),Fs.upload(O,Wr(we),un,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fs.upload(O,Wr(we),un,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ct.setValue(O,"center",z.center),ct.setValue(O,"modelViewMatrix",z.modelViewMatrix),ct.setValue(O,"normalMatrix",z.normalMatrix),ct.setValue(O,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Zt=W.uniformsGroups;for(let In=0,kn=Zt.length;In<kn;In++){const $r=Zt[In];U.update($r,tn),U.bind($r,tn)}}return tn}function nc(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ic(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,N,V){Ee.get(S.texture).__webglTexture=N,Ee.get(S.depthTexture).__webglTexture=V;const W=Ee.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const V=Ee.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){I=S,E=N,C=V;let W=!0,z=null,te=!1,de=!1;if(S){const ye=Ee.get(S);if(ye.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(ye.__hasExternalTextures)A.rebindTextures(S,Ee.get(S.texture).__webglTexture,Ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const xe=S.depthTexture;if(ye.__boundDepthTexture!==xe){if(xe!==null&&Ee.has(xe)&&(S.width!==xe.image.width||S.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Le=S.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);const Ue=Ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?z=Ue[N][V]:z=Ue[N],te=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?z=Ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[V]:z=Ue,w.copy(S.viewport),R.copy(S.scissor),D=S.scissorTest}else w.copy(ve).multiplyScalar(G).floor(),R.copy(Pe).multiplyScalar(G).floor(),D=Je;if(Ae.bindFramebuffer(O.FRAMEBUFFER,z)&&W&&Ae.drawBuffers(S,z),Ae.viewport(w),Ae.scissor(R),Ae.setScissorTest(D),te){const ye=Ee.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ye.__webglTexture,V)}else if(de){const ye=Ee.get(S.texture),Le=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ye.__webglTexture,V||0,Le)}T=-1},this.readRenderTargetPixels=function(S,N,V,W,z,te,de){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){Ae.bindFramebuffer(O.FRAMEBUFFER,_e);try{const ye=S.texture,Le=ye.format,Ue=ye.type;if(!Ve.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&V>=0&&V<=S.height-z&&O.readPixels(N,V,W,z,ze.convert(Le),ze.convert(Ue),te)}finally{const ye=I!==null?Ee.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,W,z,te,de){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){const ye=S.texture,Le=ye.format,Ue=ye.type;if(!Ve.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-W&&V>=0&&V<=S.height-z){Ae.bindFramebuffer(O.FRAMEBUFFER,_e);const xe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xe),O.bufferData(O.PIXEL_PACK_BUFFER,te.byteLength,O.STREAM_READ),O.readPixels(N,V,W,z,ze.convert(Le),ze.convert(Ue),0);const Ye=I!==null?Ee.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,Ye);const st=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xc(O,st,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,te),O.deleteBuffer(xe),O.deleteSync(st),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,V=0){S.isTexture!==!0&&(Zi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const W=Math.pow(2,-V),z=Math.floor(S.image.width*W),te=Math.floor(S.image.height*W),de=N!==null?N.x:0,_e=N!==null?N.y:0;A.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,de,_e,z,te),Ae.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,W=null,z=0){S.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],N=arguments[2],z=arguments[3]||0,V=null);let te,de,_e,ye,Le,Ue,xe,Ye,st;const lt=S.isCompressedTexture?S.mipmaps[z]:S.image;V!==null?(te=V.max.x-V.min.x,de=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,ye=V.min.x,Le=V.min.y,Ue=V.isBox3?V.min.z:0):(te=lt.width,de=lt.height,_e=lt.depth||1,ye=0,Le=0,Ue=0),W!==null?(xe=W.x,Ye=W.y,st=W.z):(xe=0,Ye=0,st=0);const Ft=ze.convert(N.format),je=ze.convert(N.type);let we;N.isData3DTexture?(A.setTexture3D(N,0),we=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),we=O.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),we=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const yn=O.getParameter(O.UNPACK_ROW_LENGTH),Ze=O.getParameter(O.UNPACK_IMAGE_HEIGHT),tn=O.getParameter(O.UNPACK_SKIP_PIXELS),ci=O.getParameter(O.UNPACK_SKIP_ROWS),Wt=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,lt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ye),O.pixelStorei(O.UNPACK_SKIP_ROWS,Le),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ue);const Gi=S.isDataArrayTexture||S.isData3DTexture,ct=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const un=Ee.get(S),Vi=Ee.get(N),Zt=Ee.get(un.__renderTarget),In=Ee.get(Vi.__renderTarget);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let kn=0;kn<_e;kn++)Gi&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(S).__webglTexture,z,Ue+kn),S.isDepthTexture?(ct&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,z,st+kn),O.blitFramebuffer(ye,Le,te,de,xe,Ye,te,de,O.DEPTH_BUFFER_BIT,O.NEAREST)):ct?O.copyTexSubImage3D(we,z,xe,Ye,st+kn,ye,Le,te,de):O.copyTexSubImage2D(we,z,xe,Ye,st+kn,ye,Le,te,de);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ct?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(we,z,xe,Ye,st,te,de,_e,Ft,je,lt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(we,z,xe,Ye,st,te,de,_e,Ft,lt.data):O.texSubImage3D(we,z,xe,Ye,st,te,de,_e,Ft,je,lt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,xe,Ye,te,de,Ft,je,lt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,xe,Ye,lt.width,lt.height,Ft,lt.data):O.texSubImage2D(O.TEXTURE_2D,z,xe,Ye,te,de,Ft,je,lt);O.pixelStorei(O.UNPACK_ROW_LENGTH,yn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ze),O.pixelStorei(O.UNPACK_SKIP_PIXELS,tn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ci),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt),z===0&&N.generateMipmaps&&O.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(S,N,V=null,W=null,z=0){return S.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,S=arguments[2],N=arguments[3],z=arguments[4]||0),Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,V,W,z)},this.initRenderTarget=function(S){Ee.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,Ae.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class kr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bl extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hl extends Fi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $o=new rt,yr=new Pr,Rs=new $s,Ps=new k;class im extends St{constructor(e=new zt,t=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(i),Rs.radius+=a,e.ray.intersectsSphere(Rs)===!1)return;$o.copy(i).invert(),yr.copy(e.ray).applyMatrix4($o);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let g=h,v=u;g<v;g++){const m=c.getX(g);Ps.fromBufferAttribute(f,m),Ko(Ps,m,l,i,e,t,this)}}else{const h=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let g=h,v=u;g<v;g++)Ps.fromBufferAttribute(f,g),Ko(Ps,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ko(s,e,t,n,i,a,r){const o=yr.distanceSqToPoint(s);if(o<t){const l=new k;yr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Bi extends Nt{constructor(e,t,n,i,a,r,o,l,c){super(e,t,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const d=n[i],h=n[i+1]-d,u=(r-d)/h;return(i+u)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=t||(r.isVector2?new fe:new k);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new k,i=[],a=[],r=[],o=new k,l=new rt;for(let u=0;u<=e;u++){const g=u/e;i[u]=this.getTangentAt(g,new k)}a[0]=new k,r[0]=new k;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Et(i[u-1].dot(i[u]),-1,1));a[u].applyMatrix4(l.makeRotationAxis(o,g))}r[u].crossVectors(i[u],a[u])}if(t===!0){let u=Math.acos(Et(a[0].dot(a[e]),-1,1));u/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(u=-u);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ur extends vn{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*d-u*f+this.aX,c=h*f+u*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sm extends Ur{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Nr(){let s=0,e=0,t=0,n=0;function i(a,r,o,l){s=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,f){let h=(r-a)/c-(o-a)/(c+d)+(o-r)/d,u=(o-r)/d-(l-r)/(d+f)+(l-o)/f;h*=d,u*=d,i(r,o,h,u)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const Ds=new k,Aa=new Nr,Ca=new Nr,Ra=new Nr;class am extends vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%a]:(Ds.subVectors(i[0],i[1]).add(i[0]),c=Ds);const f=i[o%a],h=i[(o+1)%a];if(this.closed||o+2<a?d=i[(o+2)%a]:(Ds.subVectors(i[a-1],i[a-2]).add(i[a-1]),d=Ds),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Aa.initNonuniformCatmullRom(c.x,f.x,h.x,d.x,g,v,m),Ca.initNonuniformCatmullRom(c.y,f.y,h.y,d.y,g,v,m),Ra.initNonuniformCatmullRom(c.z,f.z,h.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,f.x,h.x,d.x,this.tension),Ca.initCatmullRom(c.y,f.y,h.y,d.y,this.tension),Ra.initCatmullRom(c.z,f.z,h.z,d.z,this.tension));return n.set(Aa.calc(l),Ca.calc(l),Ra.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yo(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*s+t}function rm(s,e){const t=1-s;return t*t*e}function om(s,e){return 2*(1-s)*s*e}function lm(s,e){return s*s*e}function Qi(s,e,t,n){return rm(s,e)+om(s,t)+lm(s,n)}function cm(s,e){const t=1-s;return t*t*t*e}function dm(s,e){const t=1-s;return 3*t*t*s*e}function hm(s,e){return 3*(1-s)*s*s*e}function um(s,e){return s*s*s*e}function es(s,e,t,n,i){return cm(s,e)+dm(s,t)+hm(s,n)+um(s,i)}class Gl extends vn{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(es(e,i.x,a.x,r.x,o.x),es(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fm extends vn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(es(e,i.x,a.x,r.x,o.x),es(e,i.y,a.y,r.y,o.y),es(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vl extends vn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends vn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wl extends vn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Qi(e,i.x,a.x,r.x),Qi(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mm extends vn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Qi(e,i.x,a.x,r.x),Qi(e,i.y,a.y,r.y),Qi(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xl extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],d=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(Yo(o,l.x,c.x,d.x,f.x),Yo(o,l.y,c.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new fe().fromArray(i))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:sm,CatmullRomCurve3:am,CubicBezierCurve:Gl,CubicBezierCurve3:fm,EllipseCurve:Ur,LineCurve:Vl,LineCurve3:pm,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:mm,SplineCurve:Xl});class gm extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new qo[i.type]().fromJSON(i))}return this}}class vm extends gm{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vl(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new Wl(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){const o=new Gl(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Xl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,a,r,o,l),this}absellipse(e,t,n,i,a,r,o,l){const c=new Ur(e,t,n,i,a,r,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class zr extends zt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Et(i,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],d=1/t,f=new k,h=new fe,u=new k,g=new k,v=new k;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let M=0;M<=t;M++){const y=n+M*d*i,x=Math.sin(y),P=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*P,r.push(f.x,f.y,f.z),h.x=M/t,h.y=E/(e.length-1),o.push(h.x,h.y);const C=l[3*E+0]*x,I=l[3*E+1],T=l[3*E+0]*P;c.push(C,I,T)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){const x=y+M*e.length,P=x,E=x+e.length,C=x+e.length+1,I=x+1;a.push(P,E,I),a.push(C,I,E)}this.setIndex(a),this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.points,e.segments,e.phiStart,e.phiLength)}}class Pn extends zr{constructor(e=1,t=1,n=4,i=8){const a=new vm;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Pn(e.radius,e.length,e.capSegments,e.radialSegments)}}class Te extends zt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],f=[],h=[],u=[];let g=0;const v=[],m=n/2;let p=0;M(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function M(){const x=new k,P=new k;let E=0;const C=(t-e)/n;for(let I=0;I<=a;I++){const T=[],_=I/a,w=_*(t-e)+e;for(let R=0;R<=i;R++){const D=R/i,F=D*l+o,B=Math.sin(F),X=Math.cos(F);P.x=w*B,P.y=-_*n+m,P.z=w*X,f.push(P.x,P.y,P.z),x.set(B,C,X).normalize(),h.push(x.x,x.y,x.z),u.push(D,1-_),T.push(g++)}v.push(T)}for(let I=0;I<i;I++)for(let T=0;T<a;T++){const _=v[T][I],w=v[T+1][I],R=v[T+1][I+1],D=v[T][I+1];(e>0||T!==0)&&(d.push(_,w,D),E+=3),(t>0||T!==a-1)&&(d.push(w,R,D),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){const P=g,E=new fe,C=new k;let I=0;const T=x===!0?e:t,_=x===!0?1:-1;for(let R=1;R<=i;R++)f.push(0,m*_,0),h.push(0,_,0),u.push(.5,.5),g++;const w=g;for(let R=0;R<=i;R++){const F=R/i*l+o,B=Math.cos(F),X=Math.sin(F);C.x=T*X,C.y=m*_,C.z=T*B,f.push(C.x,C.y,C.z),h.push(0,_,0),E.x=B*.5+.5,E.y=X*.5*_+.5,u.push(E.x,E.y),g++}for(let R=0;R<i;R++){const D=P+R,F=w+R;x===!0?d.push(F,F+1,D):d.push(F+1,F,D),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Te(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class et extends Te{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new et(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ys extends zt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),c(n),d(),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(a.slice(),3)),this.setAttribute("uv",new ht(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new k,x=new k,P=new k;for(let E=0;E<t.length;E+=3)u(t[E+0],y),u(t[E+1],x),u(t[E+2],P),l(y,x,P,M)}function l(M,y,x,P){const E=P+1,C=[];for(let I=0;I<=E;I++){C[I]=[];const T=M.clone().lerp(x,I/E),_=y.clone().lerp(x,I/E),w=E-I;for(let R=0;R<=w;R++)R===0&&I===E?C[I][R]=T:C[I][R]=T.clone().lerp(_,R/w)}for(let I=0;I<E;I++)for(let T=0;T<2*(E-I)-1;T++){const _=Math.floor(T/2);T%2===0?(h(C[I][_+1]),h(C[I+1][_]),h(C[I][_])):(h(C[I][_+1]),h(C[I+1][_+1]),h(C[I+1][_]))}}function c(M){const y=new k;for(let x=0;x<a.length;x+=3)y.x=a[x+0],y.y=a[x+1],y.z=a[x+2],y.normalize().multiplyScalar(M),a[x+0]=y.x,a[x+1]=y.y,a[x+2]=y.z}function d(){const M=new k;for(let y=0;y<a.length;y+=3){M.x=a[y+0],M.y=a[y+1],M.z=a[y+2];const x=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;r.push(x,1-P)}g(),f()}function f(){for(let M=0;M<r.length;M+=6){const y=r[M+0],x=r[M+2],P=r[M+4],E=Math.max(y,x,P),C=Math.min(y,x,P);E>.9&&C<.1&&(y<.2&&(r[M+0]+=1),x<.2&&(r[M+2]+=1),P<.2&&(r[M+4]+=1))}}function h(M){a.push(M.x,M.y,M.z)}function u(M,y){const x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const M=new k,y=new k,x=new k,P=new k,E=new fe,C=new fe,I=new fe;for(let T=0,_=0;T<a.length;T+=9,_+=6){M.set(a[T+0],a[T+1],a[T+2]),y.set(a[T+3],a[T+4],a[T+5]),x.set(a[T+6],a[T+7],a[T+8]),E.set(r[_+0],r[_+1]),C.set(r[_+2],r[_+3]),I.set(r[_+4],r[_+5]),P.copy(M).add(y).add(x).divideScalar(3);const w=m(P);v(E,_+0,M,w),v(C,_+2,y,w),v(I,_+4,x,w)}}function v(M,y,x,P){P<0&&M.x===1&&(r[y]=M.x-1),x.x===0&&x.z===0&&(r[y]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.vertices,e.indices,e.radius,e.details)}}class Ht extends Ys{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ht(e.radius,e.detail)}}class Yt extends Ys{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yt(e.radius,e.detail)}}class Wn extends zt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let f=e;const h=(t-e)/i,u=new k,g=new fe;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=a+m/n*r;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,d.push(g.x,g.y)}f+=h}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,y=M,x=M+n+1,P=M+n+2,E=M+1;o.push(y,x,E),o.push(x,P,E)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class at extends zt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],f=new k,h=new k,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&r===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){const E=P/t;f.x=-e*Math.cos(i+E*a)*Math.sin(r+y*o),f.y=e*Math.cos(r+y*o),f.z=e*Math.sin(i+E*a)*Math.sin(r+y*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(E+x,1-y),M.push(c++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=d[p][M+1],x=d[p][M],P=d[p+1][M],E=d[p+1][M+1];(p!==0||r>0)&&u.push(y,x,E),(p!==n-1||l<Math.PI)&&u.push(x,P,E)}this.setIndex(u),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tt extends zt{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],d=new k,f=new k,h=new k;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const v=g/i*a,m=u/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),h.subVectors(f,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const v=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,M=(i+1)*u+g;r.push(v,m,M),r.push(m,p,M)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class dt extends Fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qs extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _m extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pa=new rt,jo=new k,Zo=new k;class $l{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(jo),Zo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zo),t.updateMatrixWorld(),Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Jo=new rt,qi=new k,Da=new k;class ym extends $l{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),qi.setFromMatrixPosition(e.matrixWorld),n.position.copy(qi),Da.copy(n.position),Da.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Da),n.updateMatrixWorld(),i.makeTranslation(-qi.x,-qi.y,-qi.z),Jo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo)}}class Kl extends qs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xm extends $l{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xr extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new xm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Mm extends qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Qo=new rt;class bm{constructor(e,t,n=0,i=1/0){this.ray=new Pr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qo),this}intersectObject(e,t=!0,n=[]){return Mr(e,this,n,t),n.sort(el),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Mr(e[i],this,n,t);return n.sort(el),n}}function el(s,e){return s.distance-e.distance}function Mr(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)Mr(a[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:br}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=br);class Sm{ctx=null;masterGain=null;sfxGain=null;musicGain=null;ambientNodes=[];currentAmbientArena=-1;settings={masterVolume:.8,sfxVolume:.85,musicVolume:.45,muted:!1,quality:"high",showDamageNumbers:!0,difficulty:"normal"};lastPlayedMap={};applySettings(e){if(this.settings={...e},this.ctx&&this.masterGain&&this.sfxGain&&this.musicGain){const t=this.ctx.currentTime,n=e.muted?0:e.masterVolume;this.masterGain.gain.setTargetAtTime(n,t,.04),this.sfxGain.gain.setTargetAtTime(e.sfxVolume,t,.04),this.musicGain.gain.setTargetAtTime(e.musicVolume,t,.06)}}ensureContext(){if(this.settings.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.masterGain.gain.value=this.settings.muted?0:this.settings.masterVolume,this.sfxGain.gain.value=this.settings.sfxVolume,this.musicGain.gain.value=this.settings.musicVolume}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}throttle(e,t){const n=performance.now(),i=this.lastPlayedMap[e]||0;return n-i<t?!1:(this.lastPlayedMap[e]=n,!0)}playTone(e,t,n,i,a,r=0){const o=this.ensureContext();if(!o||!this.sfxGain)return;const l=o.currentTime+r,c=o.createOscillator(),d=o.createGain();c.type=i,c.frequency.setValueAtTime(Math.max(20,e),l),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n),d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(a,l+Math.min(.015,n*.25)),d.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(d),d.connect(this.sfxGain),c.start(l),c.stop(l+n+.02)}playNoise(e,t,n,i=0){const a=this.ensureContext();if(!a||!this.sfxGain)return;const r=a.currentTime+i,o=Math.max(256,Math.floor(a.sampleRate*e)),l=a.createBuffer(1,o,a.sampleRate),c=l.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*Math.pow(1-u/o,1.4);const d=a.createBufferSource();d.buffer=l;const f=a.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(t,r),f.Q.value=1.2;const h=a.createGain();h.gain.setValueAtTime(n,r),h.gain.exponentialRampToValueAtTime(1e-4,r+e),d.connect(f),f.connect(h),h.connect(this.sfxGain),d.start(r)}startArenaAmbience(e){const t=this.ensureContext();if(!t||!this.musicGain||this.currentAmbientArena===e&&this.ambientNodes.length>0)return;this.stopArenaAmbience(),this.currentAmbientArena=e;const n={0:[130.81,196,246.94,293.66],1:[98,146.83,174.61,233.08],2:[146.83,220,261.63,329.63]},i=n[e]||n[0],a=t.currentTime;for(let r=0;r<i.length;r++){const o=t.createOscillator(),l=t.createOscillator(),c=t.createGain(),d=t.createGain();o.type=r===0?"sine":"triangle",o.frequency.setValueAtTime(i[r],a),l.type="sine",l.frequency.setValueAtTime(.12+r*.05,a),c.gain.setValueAtTime(.015,a),d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(r===0?.08:.035,a+1.5),l.connect(c),c.connect(d.gain),o.connect(d),d.connect(this.musicGain),o.start(a),l.start(a),this.ambientNodes.push({osc:o,gain:d})}}stopArenaAmbience(){if(!this.ctx)return;const e=this.ctx.currentTime;for(const t of this.ambientNodes)try{t.gain.gain.setTargetAtTime(1e-4,e,.15),t.osc.stop(e+.5)}catch{}this.ambientNodes=[],this.currentAmbientArena=-1}play(e){switch(e){case"ui_click":this.playTone(520,680,.06,"sine",.14);break;case"card_select":this.playTone(440,660,.09,"triangle",.2),this.playTone(660,880,.08,"sine",.12,.04);break;case"card_cancel":this.playTone(380,240,.09,"triangle",.16);break;case"card_error":if(!this.throttle("err",150))return;this.playTone(170,130,.14,"sawtooth",.18);break;case"deploy_troop":this.playTone(180,95,.16,"sine",.28),this.playTone(480,720,.15,"triangle",.16,.03),this.playNoise(.11,900,.14);break;case"deploy_heavy":this.playTone(120,48,.34,"sawtooth",.34),this.playNoise(.28,350,.3);break;case"deploy_building":this.playTone(210,140,.18,"square",.18),this.playTone(320,420,.14,"triangle",.18,.08),this.playNoise(.15,700,.2);break;case"sword_hit":if(!this.throttle("sword",55))return;this.playNoise(.08,2400,.16),this.playTone(720,320,.07,"triangle",.14);break;case"heavy_slam":if(!this.throttle("slam",90))return;this.playTone(135,52,.22,"sine",.3),this.playNoise(.18,420,.26);break;case"bow_shoot":if(!this.throttle("bow",65))return;this.playTone(620,280,.09,"triangle",.13),this.playNoise(.06,3200,.1);break;case"gun_shoot":if(!this.throttle("gun",80))return;this.playNoise(.14,1600,.26),this.playTone(260,80,.14,"sawtooth",.22);break;case"frost_cast":if(!this.throttle("frost",80))return;this.playTone(980,1480,.16,"sine",.14),this.playNoise(.12,4200,.12);break;case"fire_blast":if(!this.throttle("fire",80))return;this.playNoise(.24,650,.26),this.playTone(220,75,.22,"sawtooth",.2);break;case"laser_tick":if(!this.throttle("laser",130))return;this.playTone(420,580,.11,"sawtooth",.1);break;case"heal_chime":if(!this.throttle("heal",160))return;this.playTone(587,880,.2,"sine",.13),this.playTone(880,1174,.22,"sine",.1,.06);break;case"tower_shoot":if(!this.throttle("tshoot",70))return;this.playTone(540,260,.1,"triangle",.15);break;case"tower_awake":this.playTone(196,392,.35,"sawtooth",.25),this.playTone(293,587,.4,"triangle",.22,.12);break;case"tower_destroy":this.playTone(150,38,.65,"sawtooth",.38),this.playNoise(.6,380,.42),this.playTone(523,659,.35,"triangle",.24,.25);break;case"spell_meteor":this.playTone(420,110,.42,"sawtooth",.26),this.playNoise(.45,480,.38,.18),this.playTone(130,42,.45,"sine",.36,.2);break;case"spell_zap":this.playNoise(.18,3600,.32),this.playTone(1350,220,.18,"sawtooth",.28);break;case"spell_haste":this.playTone(392,587,.25,"triangle",.22),this.playTone(587,784,.32,"sine",.2,.09);break;case"spell_freeze":this.playTone(1200,620,.35,"sine",.24),this.playTone(1650,2100,.28,"triangle",.18,.05),this.playNoise(.28,4600,.22);break;case"match_start":this.playTone(261.6,261.6,.18,"sawtooth",.22,0),this.playTone(329.6,329.6,.18,"sawtooth",.22,.16),this.playTone(392,392,.22,"sawtooth",.24,.32),this.playTone(523.25,523.25,.48,"sawtooth",.28,.5);break;case"phase_up":this.playTone(330,660,.35,"triangle",.24),this.playTone(495,990,.4,"sine",.2,.12);break;case"victory":this.playTone(392,392,.18,"triangle",.28,0),this.playTone(523.25,523.25,.18,"triangle",.28,.18),this.playTone(659.25,659.25,.2,"triangle",.28,.36),this.playTone(783.99,783.99,.65,"sawtooth",.26,.56);break;case"defeat":this.playTone(392,370,.28,"sawtooth",.22,0),this.playTone(349.2,329.6,.28,"sawtooth",.22,.28),this.playTone(311.1,261.6,.65,"sawtooth",.24,.56);break;case"chest_open":this.playNoise(.2,1200,.22),this.playTone(329.6,440,.18,"triangle",.24,.08),this.playTone(440,554.37,.18,"triangle",.24,.22),this.playTone(554.37,659.25,.22,"triangle",.26,.36),this.playTone(880,880,.5,"sine",.28,.52);break;case"upgrade":this.playTone(440,587.3,.15,"triangle",.24,0),this.playTone(587.3,880,.32,"sine",.28,.14);break}}}const Be=new Sm,Kt=9,on=15,gt=1.35,kt=-4.8,Ut=4.8,At=1.45,Yl={player:{left:{x:-4.8,z:9.2},right:{x:4.8,z:9.2},king:{x:0,z:12.6}},enemy:{left:{x:-4.8,z:-9.2},right:{x:4.8,z:-9.2},king:{x:0,z:-12.6}}};function pn(s,e,t){return s<e?e:s>t?t:s}function wm(s,e,t){return s+(e-s)*t}function Lt(s,e,t,n){const i=t-s,a=n-e;return Math.hypot(i,a)}function tl(s,e,t){let n=(e-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*pn(t,0,1)}function Tm(s){return Math.abs(s-kt)<=At||Math.abs(s-Ut)<=At}function Ls(s,e){return Math.abs(e)>gt?!1:!Tm(s)}function Em(s,e,t,n,i,a,r){if(Math.abs(t)>Kt-.75||Math.abs(n)>on-.75)return!1;if(e)return!0;if(Math.abs(n)<=gt+.45)return!1;for(const l of r)if(Lt(t,n,l.x,l.z)<l.radius+.85)return!1;return s==="player"?!!(n>=gt+.5||i&&t<=.2&&n>=-5.4&&n<=-1.85||a&&t>=-.2&&n>=-5.4&&n<=-1.85):!!(n<=-1.85||i&&t<=.2&&n<=5.4&&n>=gt+.5||a&&t>=-.2&&n<=5.4&&n>=gt+.5)}function Vn(s,e,t=.8){return{x:pn(s,-Kt+t,Kt+t),z:pn(e,-on+t,on+t)}}function Am(s,e,t,n,i){if(s)return{x:n,z:i};const a=gt+.45,r=t>.25,o=t<-.25,l=i>.25,c=i<-.25;if(r&&c||o&&l){const d=Math.abs(e-kt)+Math.abs(n-kt)*.65,f=Math.abs(e-Ut)+Math.abs(n-Ut)*.65,h=d<=f?kt:Ut;if(Math.abs(e-h)>At*.72){const v=r?Math.min(t,a+.4):Math.max(t,-2.2);return{x:h,z:v}}const u=r?-2.15:a+.35;return{x:pn(wm(e,h,.35),h-At*.65,h+At*.65),z:u}}if(Math.abs(t)<=a){const d=Math.abs(e-kt)<=Math.abs(e-Ut)?kt:Ut,f=pn(n,d-At*.7,d+At*.7);if(Math.abs(i)>a)return{x:f,z:i>0?a+.35:-2.15}}return{x:n,z:i}}function En(s){return Math.pow(1.09,Math.max(0,s-1))}const An=[{id:"emerald_pass",index:0,name:"Zümrüt Geçidi",subtitle:"Kadim Rün Vadisi",description:"Gökyüzünde asılı kadim kireçtaşı surlar, parlayan turkuaz Eter Nehri ve ikiz kemerli taş köprülerle çevrili dengeli başlangıç savaş alanı.",requiredTrophies:0,skyTopColor:"#1a3b5c",skyBottomColor:"#7ec8d9",fogColor:"#376e33",groundPlayerColor:"#4e8c45",groundEnemyColor:"#3f7848",pathColor:"#d4c3a3",riverType:"aether_water",ambientColor:"#e2f4ff",ambientIntensity:1.05,sunColor:"#fff5d6",sunIntensity:1.7,accentColor:"#2ee6c5"},{id:"obsidian_forges",index:1,name:"Obsidyen Ocakları",subtitle:"Volkanik Demirhane Kalesi",description:"Kaynayan magma yarığının üzerine kurulmuş bazalt burçlar, perçinli dökme demir köprüler, dev çarklar ve kor alev meşaleleriyle dövülmüş sert bir cephe.",requiredTrophies:120,skyTopColor:"#2a121f",skyBottomColor:"#7c2d12",fogColor:"#3b1c22",groundPlayerColor:"#524856",groundEnemyColor:"#483c46",pathColor:"#8c7369",riverType:"molten_lava",ambientColor:"#ffd2b3",ambientIntensity:1.15,sunColor:"#ffb366",sunIntensity:1.85,accentColor:"#ff7a29"},{id:"glacial_skydome",index:2,name:"Buzul Gökadası",subtitle:"Kutup Işıkları Zirvesi",description:"Bulutların üzerinde süzülen kristal buz kuleleri, kutup ışıklarıyla parlayan donmuş uçurum ve dönen gökbilim halkalarıyla çevrili efsanevi zirve.",requiredTrophies:260,skyTopColor:"#0c1633",skyBottomColor:"#2c5e8a",fogColor:"#2d4a2b",groundPlayerColor:"#b7d7eb",groundEnemyColor:"#a2c6e0",pathColor:"#8aaac4",riverType:"aurora_ice",ambientColor:"#dcf2ff",ambientIntensity:1.1,sunColor:"#f0faff",sunIntensity:1.65,accentColor:"#5cd6ff"}],Cm={common:"Sıradan",rare:"Nadir",epic:"Destansı",legendary:"Efsanevi"},Rm={melee:"Yakın Dövüş",ranged:"Uzak Mesafe",air:"Hava Birliği",tank:"Ağır Tank",swarm:"Çoklu Sürü",support:"Destek & Şifa",splash:"Alan Hasarı",building:"Savunma Yapısı",spell:"Büyü",special:"Özel Yetenek"},ln=[{id:"iron_vanguard",name:"Demir Muhafız",subtitle:"Kalkanlı Ön Cephe Şövalyesi",description:"Ağır rün kılıcı ve kule siperiyle koridor tutan disiplinli piyade. Maliyetine göre yüksek dayanıklılık sunar.",abilityTitle:"Çelik Siper",abilityDesc:"Savaşa girdikten sonra aldığı ilk darbeyi %40 azaltarak karşılar.",category:"melee",categoryLabel:"Yakın Dövüş",type:"troop",rarity:"common",cost:3,hp:960,damage:132,attackSpeed:.83,attackInterval:1.2,moveSpeed:2,moveSpeedLabel:"Orta",range:1.25,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:3.2,radius:.52,specialAbility:"first_hit_guard",visualTheme:{primary:"#4b6b94",secondary:"#d1d9e6",accent:"#f5b041",glow:"#60a5fa"},unlockArena:0},{id:"shadow_blade",name:"Gölge Suikastçı",subtitle:"Çift Hançerli Gece Avcısı",description:"Yüksek hızla süzülen suikastçı. Uzak mesafeli destek birliklerini tek hamlede avlamak için idealdir.",abilityTitle:"Gölge Sıçraması",abilityDesc:"İlk hedefine 4m mesafeden gölgeye bürünüp ışınlanır ve 2.2x kritik hasar vurur.",category:"special",categoryLabel:"Özel Yetenek",type:"troop",rarity:"epic",cost:3,hp:610,damage:155,attackSpeed:1.11,attackInterval:.9,moveSpeed:3.15,moveSpeedLabel:"Çok Hızlı",range:1.15,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:1.8,radius:.44,specialAbility:"shadow_blink",visualTheme:{primary:"#2a1b3d",secondary:"#6b21a8",accent:"#e879f9",glow:"#d946ef"},unlockArena:0},{id:"aether_lancer",name:"Koçbaşı Samet",subtitle:"Zırhlı Hücum Şövalyesi",description:"Mekanik boynuzlu savaş atıyla cepheyi yaran ağır süvari. Sürü birliklerine karşı dikkatli kullanılmalıdır.",abilityTitle:"Dörtnala Kargı Hücumu",abilityDesc:"2 saniye kesintisiz koştuğunda hızı %60 artar; ilk çarptığı hedefe 2x hasar ve geri savurma uygular.",category:"melee",categoryLabel:"Yakın Dövüş",type:"troop",rarity:"rare",cost:4,hp:1120,damage:215,attackSpeed:.71,attackInterval:1.4,moveSpeed:2.3,moveSpeedLabel:"Orta",range:1.65,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:4.5,radius:.62,specialAbility:"lance_charge",visualTheme:{primary:"#854d0e",secondary:"#fef08a",accent:"#facc15",glow:"#fde047"},unlockArena:0},{id:"wild_berserker",name:"Vahşi Berserker",subtitle:"Çift Baltalı Kuzey Savaşçısı",description:"Yaralandıkça daha ölümcül hale gelen korkusuz baltacı. Tek hedefli tankları hızla doğrar.",abilityTitle:"Kan Öfkesi",abilityDesc:"Sağlığı %50 altına indiğinde saldırı hızı %65 ve hareket hızı %30 artar.",category:"melee",categoryLabel:"Yakın Dövüş",type:"troop",rarity:"rare",cost:4,hp:940,damage:168,attackSpeed:.95,attackInterval:1.05,moveSpeed:2.6,moveSpeedLabel:"Hızlı",range:1.25,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:2.8,radius:.5,specialAbility:"blood_rage",visualTheme:{primary:"#7f1d1d",secondary:"#d97706",accent:"#ef4444",glow:"#f87171"},unlockArena:1},{id:"rune_archers",name:"Rün Okçuları",subtitle:"Kristal Yaylı Keskin İkili",description:"Omuz omuza savaşan iki çevik okçu. Hem hava hem kara tehditlerine karşı güvenilir savunma sağlar.",abilityTitle:"Çift Nişan",abilityDesc:"Aynı anda iki bağımsız okçu olarak sahaya iner; kristal okları hava ve kara hedeflerini deler.",category:"ranged",categoryLabel:"Uzak Mesafe",type:"troop",rarity:"common",cost:3,hp:285,damage:88,attackSpeed:.91,attackInterval:1.1,moveSpeed:2.1,moveSpeedLabel:"Orta",range:5,splashRadius:0,spawnCount:2,spawnSpread:.75,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:1.4,radius:.4,projectileType:"arrow",projectileSpeed:15,specialAbility:"none",visualTheme:{primary:"#1e6b52",secondary:"#eab308",accent:"#34d399",glow:"#6ee7b7"},unlockArena:0},{id:"aether_sniper",name:"Hamza Göt",subtitle:"Uzun Namlu Eter Tüfekçisi",description:"Çok uzun menzilden ölümcül tekil atışlar yapan usta nişancı. Uçan balonları ve büyücüleri uzaktan avlar.",abilityTitle:"Delici Eter Kurşunu",abilityDesc:"6.4 metre menzilden yüksek hasarlı mermi ateşler.",category:"ranged",categoryLabel:"Uzak Mesafe",type:"troop",rarity:"rare",cost:4,hp:540,damage:198,attackSpeed:.77,attackInterval:1.3,moveSpeed:1.95,moveSpeedLabel:"Orta",range:6.4,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:2,radius:.45,projectileType:"bullet",projectileSpeed:22,specialAbility:"none",visualTheme:{primary:"#1e3a5f",secondary:"#c28e5c",accent:"#38bdf8",glow:"#7dd3fc"},unlockArena:0},{id:"frost_magus",name:"Buzul Büyücüsü",subtitle:"Ayaz Asalı Kontrol Ustası",description:"Düşman ordularının hızını kesen soğukkanlı büyücü. Büyük saldırıları durdurmakta eşsizdir.",abilityTitle:"Ayaz Zinciri",abilityDesc:"Buz küresi alan hasarı verir ve isabet alan tüm düşmanları 2.2sn boyunca %35 yavaşlatır.",category:"ranged",categoryLabel:"Uzak Mesafe",type:"troop",rarity:"epic",cost:3,hp:560,damage:78,attackSpeed:.74,attackInterval:1.35,moveSpeed:1.95,moveSpeedLabel:"Orta",range:5.3,splashRadius:1.6,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:1.9,radius:.44,projectileType:"frost",projectileSpeed:13,specialAbility:"frost_slow",visualTheme:{primary:"#0284c7",secondary:"#e0f2fe",accent:"#38bdf8",glow:"#7dd3fc"},unlockArena:0},{id:"arcane_cannoneer",name:"Arkan Topçusu",subtitle:"Ağır Omuz Toplu Kuşatmacı",description:"Devasa bronz el topu taşıyan zırhlı topçu. Her ateşleyişte kendi geri tepmesiyle geriye kayarak mesafesini korur!",abilityTitle:"Geri Tepmeli Gülle",abilityDesc:"Yüksek hasarlı gülle ateşlerken geri tepmeyle 0.85m geriye kayar ve yakın dövüşçülerden uzaklaşır.",category:"ranged",categoryLabel:"Uzak Mesafe",type:"troop",rarity:"epic",cost:5,hp:760,damage:310,attackSpeed:.5,attackInterval:2,moveSpeed:1.75,moveSpeedLabel:"Yavaş",range:5.6,splashRadius:.8,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:3.4,radius:.55,projectileType:"cannon",projectileSpeed:17,specialAbility:"cannon_recoil",visualTheme:{primary:"#475569",secondary:"#d97706",accent:"#fb923c",glow:"#fdba74"},unlockArena:1},{id:"sky_gargoyles",name:"Gök Gargoyleleri",subtitle:"Kanatlı Taş Avcı Üçlüsü",description:"Gökyüzünden hızla çullanan üç kanatlı gargoyle. Yalnızca karaya vuran tank ve baltacıları cezasızca yok eder.",abilityTitle:"Hava Sürüsü",abilityDesc:"Üç uçan yakın dövüşçü olarak sahaya iner; nehir ve engellerin üzerinden doğrudan uçar.",category:"air",categoryLabel:"Hava Birliği",type:"troop",rarity:"common",cost:3,hp:210,damage:86,attackSpeed:1,attackInterval:1,moveSpeed:2.9,moveSpeedLabel:"Hızlı",range:1.5,splashRadius:0,spawnCount:3,spawnSpread:.85,isFlying:!0,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:1.1,radius:.38,specialAbility:"none",visualTheme:{primary:"#4338ca",secondary:"#94a3b8",accent:"#818cf8",glow:"#a5b4fc"},unlockArena:0},{id:"emerald_wyvern",name:"Zümrüt Ejderi",subtitle:"Plazma Nefesli Gökyüzü Yırtıcısı",description:"Dayanıklı pullara sahip genç ejderha. Ağzından püskürttüğü zümrüt alevlerle hem hava hem kara sürülerini yakar.",abilityTitle:"Zümrüt Alev Nefesi",abilityDesc:"Uçarak hareket eder; hem hava hem kara düşmanlarına alan hasarı veren yakıcı plazma fırlatır.",category:"air",categoryLabel:"Hava Birliği",type:"troop",rarity:"epic",cost:4,hp:940,damage:135,attackSpeed:.67,attackInterval:1.5,moveSpeed:2.25,moveSpeedLabel:"Orta",range:3.6,splashRadius:1.75,spawnCount:1,isFlying:!0,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:3,radius:.58,projectileType:"emerald_fire",projectileSpeed:13,specialAbility:"none",visualTheme:{primary:"#059669",secondary:"#a7f3d0",accent:"#10b981",glow:"#34d399"},unlockArena:0},{id:"storm_zeppelin",name:"Fırtına Zeplini",subtitle:"Zırhlı Kuşatma Hava Gemisi",description:"Doğrudan kulelere ve binalara yönelen buharlı bombardıman zeplini. Kuleye ulaşırsa yıkıcı bombalar bırakır!",abilityTitle:"Son Veda Bombası",abilityDesc:"Yalnızca binaları hedefler. Düşürüldüğünde yere 2sn sonra patlayan ağır bir saatli bomba bırakır.",category:"air",categoryLabel:"Hava Birliği",type:"troop",rarity:"rare",cost:5,hp:1320,damage:480,attackSpeed:.36,attackInterval:2.8,moveSpeed:1.7,moveSpeedLabel:"Yavaş",range:1.4,splashRadius:1.2,spawnCount:1,isFlying:!0,targetPref:"buildings",targetLabel:"Yalnızca Bina",mass:4.2,radius:.68,projectileType:"bomb",projectileSpeed:10,specialAbility:"death_bomb",visualTheme:{primary:"#b45309",secondary:"#fde68a",accent:"#ef4444",glow:"#fb923c"},unlockArena:1},{id:"solar_phoenix",name:"Anka Kuşu",subtitle:"Ölümsüz Güneş Kanadı",description:"Alevden kanatlarıyla gökyüzüne hükmeden efsanevi yırtıcı. Yok edildiğinde bile savaş bitmiş sayılmaz.",abilityTitle:"Küllerinden Doğuş",abilityDesc:"İlk kez öldüğünde yere kor bir Anka Yumurtası düşer. Yumurta 3.5sn içinde kırılmazsa Anka %65 canla yeniden doğar!",category:"special",categoryLabel:"Özel Yetenek",type:"troop",rarity:"legendary",cost:4,hp:860,damage:175,attackSpeed:1,attackInterval:1,moveSpeed:2.55,moveSpeedLabel:"Hızlı",range:1.6,splashRadius:0,spawnCount:1,isFlying:!0,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:2.6,radius:.52,specialAbility:"phoenix_rebirth",visualTheme:{primary:"#ea580c",secondary:"#fef08a",accent:"#facc15",glow:"#fde047"},unlockArena:2},{id:"ancient_golem",name:"Kadim Kaya Golemi",subtitle:"Ametist Çekirdekli Yürüyen Dağ",description:"Oyundaki en yüksek dayanıklılığa sahip dev kaya kolosu. Ağır adımlarla yalnızca düşman yapılarına yürür.",abilityTitle:"Kristal Parçalanma",abilityDesc:"Yıkıldığında sarsıcı bir patlamayla alan hasarı verir ve savaşmaya devam eden 2 Kaya Golemcik oluşturur.",category:"tank",categoryLabel:"Ağır Tank",type:"troop",rarity:"epic",cost:7,hp:3450,damage:235,attackSpeed:.43,attackInterval:2.3,moveSpeed:1.15,moveSpeedLabel:"Yavaş",range:1.45,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"buildings",targetLabel:"Yalnızca Bina",mass:10,radius:.85,specialAbility:"golem_split",visualTheme:{primary:"#57534e",secondary:"#a855f7",accent:"#d8b4fe",glow:"#c084fc"},unlockArena:1},{id:"steam_colossus",name:"Buharlı Dev Zırhlı",subtitle:"Kuşatma Yumruklu Otomaton",description:"Bacalarından dumanlar tüten devasa bronz mekanik dev. Küçük askerleri görmezden gelerek doğrudan kuleleri ezer.",abilityTitle:"Kuşatma Zırhı",abilityDesc:"Yalnızca binaları ve savunma yapılarını hedef alır; arkasına yerleştirilen destek birlikleri için kusursuz siperdir.",category:"tank",categoryLabel:"Ağır Tank",type:"troop",rarity:"rare",cost:5,hp:2580,damage:195,attackSpeed:.59,attackInterval:1.7,moveSpeed:1.35,moveSpeedLabel:"Yavaş",range:1.4,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"buildings",targetLabel:"Yalnızca Bina",mass:8.2,radius:.76,specialAbility:"none",visualTheme:{primary:"#92400e",secondary:"#cbd5e1",accent:"#f59e0b",glow:"#fbbf24"},unlockArena:0},{id:"obsidian_juggernaut",name:"Obsidyen Şövalye",subtitle:"Sıçrayan Kara Zırhlı Yıkıcı",description:"Çift dikenli gürz taşıyan efsanevi zırhlı dev. Hem sahaya inerken hem de düşman hatlarına sıçrarken yeri sarsar!",abilityTitle:"Ezici İniş & Sıçrama",abilityDesc:"Sahaya yerleştirildiğinde şok dalgası vurur; 3.5-5m uzaktaki kara düşmanlarının üstüne sıçrayarak 2x alan hasarı indirir.",category:"tank",categoryLabel:"Ağır Tank",type:"troop",rarity:"legendary",cost:7,hp:2750,damage:190,attackSpeed:.62,attackInterval:1.6,moveSpeed:1.8,moveSpeedLabel:"Orta",range:1.45,splashRadius:1.85,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:8.8,radius:.78,specialAbility:"leap_slam",visualTheme:{primary:"#18181b",secondary:"#dc2626",accent:"#f97316",glow:"#ef4444"},unlockArena:2},{id:"bastion_giant",name:"Kalkanlı Muhafız Dev",subtitle:"Çift Katmanlı Kale Kalkanı",description:"Önünde devasa rünlü kalkan taşıyan ağır piyade devi. Tekil yüksek hasarlı saldırıları ve büyüleri boşa çıkarır.",abilityTitle:"Kırılmaz Eter Kalkanı",abilityDesc:"Ana sağlığından önce kırılması gereken 750 puanlık ayrı bir Zırh Kalkanı ile savaşa girer.",category:"tank",categoryLabel:"Ağır Tank",type:"troop",rarity:"common",cost:5,hp:1580,shieldHp:750,damage:145,attackSpeed:.67,attackInterval:1.5,moveSpeed:1.55,moveSpeedLabel:"Yavaş",range:1.35,splashRadius:0,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:7,radius:.7,specialAbility:"armor_shield",visualTheme:{primary:"#1d4ed8",secondary:"#e2e8f0",accent:"#38bdf8",glow:"#60a5fa"},unlockArena:0},{id:"bone_legion",name:"Kemik Lejyonu",subtitle:"On Kişilik Hızlı İskelet Bölüğü",description:"Yerden fırlayan on çevik iskelet savaşçı. Tek hedefli devleri, süvarileri ve topçuları saniyeler içinde eritir!",abilityTitle:"Kalabalık Kuşatma",abilityDesc:"Aynı anda 10 küçük yakın dövüş birliği oluşturur. Alan hasarına karşı kırılgandır.",category:"swarm",categoryLabel:"Çoklu Sürü",type:"troop",rarity:"common",cost:3,hp:82,damage:58,attackSpeed:1,attackInterval:1,moveSpeed:2.75,moveSpeedLabel:"Hızlı",range:1.05,splashRadius:0,spawnCount:10,spawnSpread:1.65,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:.7,radius:.3,specialAbility:"none",visualTheme:{primary:"#64748b",secondary:"#f1f5f9",accent:"#a855f7",glow:"#c084fc"},unlockArena:0},{id:"clockwork_spiders",name:"Mekanik Örümcekler",subtitle:"Düşük Maliyetli Kurmalı Sürü",description:"Dört adet hızlı kurmalı bronz örümcek. Deste döndürmek, rakibi oyalamak ve ani baskın yapmak için birebirdir.",abilityTitle:"Çevik Dişliler",abilityDesc:"Yalnızca 2 Öz karşılığında 4 hızlı mekanik birim sahaya sürer.",category:"swarm",categoryLabel:"Çoklu Sürü",type:"troop",rarity:"common",cost:2,hp:145,damage:66,attackSpeed:1.05,attackInterval:.95,moveSpeed:3.05,moveSpeedLabel:"Çok Hızlı",range:1.05,splashRadius:0,spawnCount:4,spawnSpread:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:.9,radius:.34,specialAbility:"none",visualTheme:{primary:"#9a3412",secondary:"#fbbf24",accent:"#22d3ee",glow:"#67e8f9"},unlockArena:0},{id:"royal_halberdiers",name:"Kraliyet Mızrakçıları",subtitle:"Kalkanlı Dörtlü Muhafız Kıtası",description:"Uzun teberleri ve kişisel kalkanlarıyla tek bir büyüde yok olmayan seçkin dört kişilik savunma birliği.",abilityTitle:"Kalkanlı Falanks",abilityDesc:"4 birim çıkar; her birinin 190 puanlık kişisel kalkanı vardır, tek bir Göktaşı büyüsüyle yok edilemezler!",category:"swarm",categoryLabel:"Çoklu Sürü",type:"troop",rarity:"rare",cost:4,hp:215,shieldHp:190,damage:92,attackSpeed:.91,attackInterval:1.1,moveSpeed:2.25,moveSpeedLabel:"Orta",range:1.6,splashRadius:0,spawnCount:4,spawnSpread:1.15,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:1.5,radius:.38,specialAbility:"armor_shield",visualTheme:{primary:"#1e40af",secondary:"#fde047",accent:"#60a5fa",glow:"#93c5fd"},unlockArena:1},{id:"light_priestess",name:"Işık Rahibesi",subtitle:"Şifa Saçan Güneş Elçisi",description:"Tankların arkasından ilerleyerek hem düşmana kutsal küreler fırlatan hem de yaralı dost birlikleri iyileştiren şifacı.",abilityTitle:"Kutsal Şifa Dalgası",abilityDesc:"Çevresindeki dost birlikleri sürekli iyileştirir ve her saldırısında hedef bölgedeki dostlara ek şifa halkası yayar.",category:"support",categoryLabel:"Destek & Şifa",type:"troop",rarity:"rare",cost:4,hp:640,damage:96,attackSpeed:.71,attackInterval:1.4,moveSpeed:1.95,moveSpeedLabel:"Orta",range:4.8,splashRadius:1.2,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:1.8,radius:.44,projectileType:"holy",projectileSpeed:14,specialAbility:"holy_heal_aura",visualTheme:{primary:"#fef3c7",secondary:"#f59e0b",accent:"#fde047",glow:"#fef08a"},unlockArena:0},{id:"battle_bard",name:"Savaş Ozanı",subtitle:"İlham Veren Rün Müzisyeni",description:"Büyülü borusuyla ses dalgaları fırlatırken yanındaki bütün müttefik ordusunu coşturarak hızlandıran destek ustası.",abilityTitle:"Zafer Marşı Halesi",abilityDesc:"3.8m yakındaki tüm dost birliklerin saldırı ve hareket hızını %28 artırır.",category:"support",categoryLabel:"Destek & Şifa",type:"troop",rarity:"epic",cost:3,hp:590,damage:82,attackSpeed:.8,attackInterval:1.25,moveSpeed:2.1,moveSpeedLabel:"Orta",range:4.5,splashRadius:1,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:1.8,radius:.44,projectileType:"sonic",projectileSpeed:15,specialAbility:"bard_haste_aura",visualTheme:{primary:"#9d174d",secondary:"#fbcfe8",accent:"#f472b6",glow:"#f9a8d4"},unlockArena:1},{id:"soul_caller",name:"Ruh Çağıran",subtitle:"Kemik Ordusu Uyandıran Şaman",description:"Karanlık feneriyle uzaktan büyü atarken düzenli aralıklarla etrafında iskelet savaşçılar uyandırarak sonsuz baskı kurar.",abilityTitle:"Ölüleri Uyandır",abilityDesc:"Savaşa girdiğinde ve her 5.5 saniyede bir kendi önünde 3 Kemik Savaşçısı çağırır.",category:"special",categoryLabel:"Özel Yetenek",type:"troop",rarity:"epic",cost:5,hp:650,damage:98,attackSpeed:.83,attackInterval:1.2,moveSpeed:1.85,moveSpeedLabel:"Orta",range:5,splashRadius:1.15,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:2,radius:.46,projectileType:"dark",projectileSpeed:14,specialAbility:"necro_summon",visualTheme:{primary:"#3b0764",secondary:"#c084fc",accent:"#a855f7",glow:"#d8b4fe"},unlockArena:1},{id:"flame_lord",name:"Allah Berke",subtitle:"Yakıcı Ateş Küresi Ustası",description:"Ellerinde dönen kor kürelerle kalabalık kara ve hava sürülerini tek atışta küle çeviren kudretli ateş büyücüsü.",abilityTitle:"Cehennem Küresi",abilityDesc:"Geniş yarıçaplı patlayıcı ateş toplarıyla hem hava hem kara hedeflerine yüksek alan hasarı verir.",category:"splash",categoryLabel:"Alan Hasarı",type:"troop",rarity:"rare",cost:5,hp:620,damage:195,attackSpeed:.67,attackInterval:1.5,moveSpeed:2,moveSpeedLabel:"Orta",range:5.2,splashRadius:1.8,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:1.9,radius:.45,projectileType:"fireball",projectileSpeed:15,specialAbility:"none",visualTheme:{primary:"#991b1b",secondary:"#fb923c",accent:"#facc15",glow:"#f97316"},unlockArena:0},{id:"cyclone_axeman",name:"Hugo İlhan",subtitle:"Dönen Çift Ağır Baltalı Savaşçı",description:"Kuşatıldığında bile korkmayan kızıl örgülü savaşçı. Dev baltasını 360 derece savurarak etrafındaki tüm kara düşmanlarını biçer!",abilityTitle:"Kasırga Biçişi",abilityDesc:"Her saldırıda kendi çevresindeki 2.1m yarıçaplı tüm kara hedeflerine aynı anda alan hasarı vurur.",category:"splash",categoryLabel:"Alan Hasarı",type:"troop",rarity:"rare",cost:4,hp:1180,damage:172,attackSpeed:.67,attackInterval:1.5,moveSpeed:2.1,moveSpeedLabel:"Orta",range:1.55,splashRadius:2.1,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:3.5,radius:.54,specialAbility:"whirlwind_360",visualTheme:{primary:"#c2410c",secondary:"#e2e8f0",accent:"#fb923c",glow:"#fdba74"},unlockArena:0},{id:"boulder_troll",name:"Kaya Atıcı Trol",subtitle:"Hat Yaran Mağara Devi",description:"Rün işlemeli dev kayaları bowling topu gibi yuvarlayan iri yarı mağara trolü. Koridordaki düşman dizilimini dağıtır.",abilityTitle:"Yuvarlanan Ezici Kaya",abilityDesc:"Düz bir hatta 6.5m yuvarlanan kaya fırlatır; yolundaki tüm kara birliklerine hasar verir ve onları geriye iter.",category:"splash",categoryLabel:"Alan Hasarı",type:"troop",rarity:"epic",cost:5,hp:1480,damage:210,attackSpeed:.45,attackInterval:2.2,moveSpeed:1.5,moveSpeedLabel:"Yavaş",range:4.8,splashRadius:1.25,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:5.8,radius:.68,projectileType:"boulder",projectileSpeed:9.5,specialAbility:"rolling_boulder",visualTheme:{primary:"#3b4c7a",secondary:"#94a3b8",accent:"#a855f7",glow:"#818cf8"},unlockArena:2},{id:"crossbow_bastion",name:"Arkan Gözetleme Kulesi",subtitle:"Çift Arbaletli Otomatik Burç",description:"Hızlı kurulan savunma kulesi. Düşman devlerini ortaya çekmek ve hem hava hem kara birliklerini eritmek için idealdir.",abilityTitle:"Seri Arbalet",abilityDesc:"30sn boyunca sahada kalır; hem hava hem kara hedeflerine seri ok yağdırır.",category:"building",categoryLabel:"Savunma Yapısı",type:"building",rarity:"common",cost:3,hp:920,damage:95,attackSpeed:1.18,attackInterval:.85,moveSpeed:0,moveSpeedLabel:"Yok",range:6,splashRadius:0,lifetime:30,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:100,radius:.85,projectileType:"arrow",projectileSpeed:18,specialAbility:"none",visualTheme:{primary:"#78350f",secondary:"#94a3b8",accent:"#38bdf8",glow:"#60a5fa"},unlockArena:0},{id:"sun_obelisk",name:"Güneş Dikilitaşı",subtitle:"Tank Eriten Prizma Kulesi",description:"Tepesindeki yüzen güneş kristaliyle tek bir hedefe odaklanan kadim dikilitaş. Ağır tankların en büyük korkusudur!",abilityTitle:"Katlanan Güneş Işını",abilityDesc:"Aynı hedef üzerinde kilitli kaldıkça hasarı katlanarak 1x seviyesinden 4.8x seviyesine kadar yükselir! Sersemletilirse sıfırlanır.",category:"building",categoryLabel:"Savunma Yapısı",type:"building",rarity:"epic",cost:5,hp:1240,damage:65,attackSpeed:2.5,attackInterval:.4,moveSpeed:0,moveSpeedLabel:"Yok",range:6,splashRadius:0,lifetime:30,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Kara ve Hava",mass:100,radius:.85,projectileType:"laser",projectileSpeed:30,specialAbility:"ramp_laser",visualTheme:{primary:"#7c2d12",secondary:"#fde047",accent:"#f97316",glow:"#facc15"},unlockArena:1},{id:"siege_mortar",name:"Havan Bataryası",subtitle:"Nehir Ötesi Kuşatma Topu",description:"Nehir kıyısına kurulduğunda doğrudan rakibin savunma kulesini bombalayabilen uzun menzilli kuşatma silahı!",abilityTitle:"Uzun Menzil & Kör Nokta",abilityDesc:"11.5m menzile aşırtma gülle atar ancak 3.4m yakınına giren düşmanlara ateş edemez (kör nokta).",category:"building",categoryLabel:"Savunma Yapısı",type:"building",rarity:"rare",cost:4,hp:1100,damage:225,attackSpeed:.29,attackInterval:3.4,moveSpeed:0,moveSpeedLabel:"Yok",range:11.5,minRange:3.4,splashRadius:1.85,lifetime:30,spawnCount:1,isFlying:!1,targetPref:"ground",targetLabel:"Kara",mass:100,radius:.9,projectileType:"mortar",projectileSpeed:10,specialAbility:"siege_mortar",visualTheme:{primary:"#334155",secondary:"#b45309",accent:"#fb923c",glow:"#f97316"},unlockArena:1},{id:"ember_hive",name:"Mekanik Kovan",subtitle:"Kor Böceği Üreten Ocak",description:"İçindeki kızgın kazandan düzenli aralıklarla patlayıcı Kor Böcekleri salarak koridorda sürekli baskı oluşturan üretim binası.",abilityTitle:"Kor Böceği Dalgaları",abilityDesc:"33sn boyunca her 6.5 saniyede bir düşmanlara atılıp patlayan 2 adet Kor Böceği üretir.",category:"building",categoryLabel:"Savunma Yapısı",type:"building",rarity:"rare",cost:4,hp:960,damage:115,attackSpeed:0,attackInterval:6.5,moveSpeed:0,moveSpeedLabel:"Yok",range:0,splashRadius:1.6,lifetime:33,spawnCount:1,isFlying:!1,targetPref:"air_ground",targetLabel:"Üretim (Kara/Hava)",mass:100,radius:.88,specialAbility:"ember_spawner",visualTheme:{primary:"#7f1d1d",secondary:"#fbbf24",accent:"#f97316",glow:"#fb923c"},unlockArena:0},{id:"meteor_rain",name:"Göktaşı Yağmuru",subtitle:"Yıkıcı Alevli Göktaşı",description:"Gökyüzünden seçilen noktaya kor bir göktaşı indirerek birikmiş düşman birliklerini dağıtır ve ağır hasar verir.",abilityTitle:"Sarsıcı Çarpışma",abilityDesc:"2.5m yarıçapta yüksek alan hasarı ve geri savurma uygular (Kulelere %35 hasar verir).",category:"spell",categoryLabel:"Büyü",type:"spell",rarity:"rare",cost:4,hp:0,damage:445,crownTowerDamageRatio:.35,attackSpeed:0,attackInterval:0,moveSpeed:0,moveSpeedLabel:"Yok",range:0,splashRadius:2.5,spellRadius:2.5,spawnCount:0,isFlying:!1,targetPref:"area_any",targetLabel:" Kara ve Hava Alanı",mass:0,radius:2.5,specialAbility:"spell_meteor",visualTheme:{primary:"#b91c1c",secondary:"#fde047",accent:"#f97316",glow:"#fb923c"},unlockArena:0},{id:"lightning_strike",name:"Yıldırım Darbesi",subtitle:"Anlık Şok ve Sersemletme",description:"Gökten anında çakan elektrik darbesi. Küçük sürüleri temizler, Süvari hücumunu ve Güneş Dikilitaşı ışınını sıfırlar!",abilityTitle:"Elektro-Şok",abilityDesc:"2.2m yarıçapta anlık hasar verir ve tüm düşmanları 0.85 saniye sersemleterek odaklarını sıfırlar.",category:"spell",categoryLabel:"Büyü",type:"spell",rarity:"common",cost:2,hp:0,damage:148,crownTowerDamageRatio:.35,attackSpeed:0,attackInterval:0,moveSpeed:0,moveSpeedLabel:"Yok",range:0,splashRadius:2.2,spellRadius:2.2,spawnCount:0,isFlying:!1,targetPref:"area_any",targetLabel:"Kara ve Hava Alanı",mass:0,radius:2.2,specialAbility:"spell_zap",visualTheme:{primary:"#0369a1",secondary:"#fef08a",accent:"#38bdf8",glow:"#7dd3fc"},unlockArena:0},{id:"chrono_rage_seal",name:"Zaman ve Öfke Mührü",subtitle:"Hız ve Yenilenme Rün Kubbesi",description:"Savaş alanına kutsal bir zaman rünü işleyerek içindeki dost ordusunu durdurulamaz bir fırtınaya dönüştürür.",abilityTitle:"Hızlandırılmış Eter Alanı",abilityDesc:"6.5sn boyunca 3.6m alandaki tüm dost birlik ve kulelere +%35 saldırı hızı, +%35 hareket hızı ve hafif can yenilenmesi verir.",category:"spell",categoryLabel:"Büyü",type:"spell",rarity:"epic",cost:3,hp:0,damage:45,attackSpeed:0,attackInterval:0,moveSpeed:0,moveSpeedLabel:"Yok",range:0,splashRadius:3.6,spellRadius:3.6,spellDuration:6.5,spawnCount:0,isFlying:!1,targetPref:"allies",targetLabel:"Dost Birlik ve Kuleler",mass:0,radius:3.6,specialAbility:"spell_haste_dome",visualTheme:{primary:"#7e22ce",secondary:"#f472b6",accent:"#e879f9",glow:"#d946ef"},unlockArena:0},{id:"glacial_prison",name:"Buzul Hapsi",subtitle:"Zamanı Durduran Mutlak Sıfır",description:"Hedef bölgedeki tüm düşman askerlerini ve savunma kulelerini kristal buza hapsederek maçın kaderini saniyeler içinde değiştirir!",abilityTitle:"Mutlak Donma",abilityDesc:"2.8m yarıçaptaki tüm düşman birlik ve kulelere hafif ayaz hasarı verir ve 3.8 saniye tamamen dondurur!",category:"spell",categoryLabel:"Büyü",type:"spell",rarity:"legendary",cost:4,hp:0,damage:95,crownTowerDamageRatio:.35,attackSpeed:0,attackInterval:0,moveSpeed:0,moveSpeedLabel:"Yok",range:0,splashRadius:2.8,spellRadius:2.8,spellDuration:3.8,spawnCount:0,isFlying:!1,targetPref:"area_any",targetLabel:"Düşman Birlik ve Kuleler",mass:0,radius:2.8,specialAbility:"spell_freeze",visualTheme:{primary:"#0e7490",secondary:"#ecfeff",accent:"#22d3ee",glow:"#67e8f9"},unlockArena:2}],qe=Object.fromEntries(ln.map(s=>[s.id,s])),Pm=["iron_vanguard","shadow_blade","aether_lancer","rune_archers","aether_sniper","frost_magus","sky_gargoyles","emerald_wyvern","steam_colossus","bastion_giant","bone_legion","clockwork_spiders","light_priestess","flame_lord","cyclone_axeman","crossbow_bastion","ember_hive","meteor_rain","lightning_strike","chrono_rage_seal"],nl=["iron_vanguard","rune_archers","steam_colossus","flame_lord","bone_legion","emerald_wyvern","crossbow_bastion","meteor_rain"],Dm=["bastion_giant","aether_lancer","frost_magus","light_priestess","sky_gargoyles","clockwork_spiders","lightning_strike","chrono_rage_seal"],Lm=["shadow_blade","aether_sniper","cyclone_axeman","emerald_wyvern","ember_hive","bone_legion","meteor_rain","lightning_strike"];function Vs(s,e){if(s>=10)return null;const t={common:1,rare:1.35,epic:1.75,legendary:2.2},n=[2,4,8,15,25,40,65,100,150],i=[100,220,400,700,1100,1700,2500,3600,5e3],a=Math.max(0,Math.min(n.length-1,s-1)),r=e==="legendary"?.5:e==="epic"?.75:1;return{copies:Math.max(1,Math.round(n[a]*r)),gold:Math.round(i[a]*t[e]/10)*10}}const ql="arkan_kuleleri_eter_savaslari_v1";function jl(s,e){const t=`chest_${Date.now()}_${Math.floor(Math.random()*1e5)}`,n=1+e*.25;switch(s){case"wooden":return{id:t,tier:s,name:"Ahşap Muhafız Sandığı",arenaIndex:e,goldMin:Math.round(90*n),goldMax:Math.round(140*n),cardCount:6,guaranteedRare:1,guaranteedEpic:0};case"arcane":return{id:t,tier:s,name:"Arkan Kristal Sandığı",arenaIndex:e,goldMin:Math.round(180*n),goldMax:Math.round(260*n),cardCount:10,guaranteedRare:2,guaranteedEpic:1};case"obsidian":return{id:t,tier:s,name:"Obsidyen Savaş Sandığı",arenaIndex:e,goldMin:Math.round(320*n),goldMax:Math.round(450*n),cardCount:15,guaranteedRare:4,guaranteedEpic:2};case"royal_aether":return{id:t,tier:s,name:"Kraliyet Eter Sandığı",arenaIndex:e,goldMin:Math.round(520*n),goldMax:Math.round(720*n),cardCount:22,guaranteedRare:6,guaranteedEpic:3}}}function Os(){const s={},e=new Set(Pm);for(const t of ln){const n=e.has(t.id);s[t.id]={level:1,copies:n?t.rarity==="common"?3:t.rarity==="rare"?2:1:0,unlocked:n}}return{version:1,playerName:"Komutan",trophies:0,gold:650,selectedArenaIndex:0,practiceMode:!1,activeDeckIndex:0,decks:[{id:"deck_1",name:"Deste 1: Dengeli Kuşatma",cardIds:[...nl]},{id:"deck_2",name:"Deste 2: Hızlı Hücum",cardIds:[...Dm]},{id:"deck_3",name:"Deste 3: Gölge & Kontrol",cardIds:[...Lm]},{id:"deck_4",name:"Deste 4: Özel Deste",cardIds:[...nl]}],collection:s,chests:[jl("arcane",0)],stats:{matchesPlayed:0,wins:0,losses:0,draws:0,threeCrownWins:0,towersDestroyed:0,totalCardsPlayed:0,totalAetherSpent:0,highestTrophies:0,chestsOpened:0,cardUsageCounts:{}},settings:{masterVolume:.8,sfxVolume:.85,musicVolume:.45,muted:!1,quality:"high",showDamageNumbers:!0,difficulty:"normal"}}}function Im(){try{const s=localStorage.getItem(ql);if(!s){const a=Os();return Bt(a),a}const e=JSON.parse(s),t=Os(),n={...t.collection};if(e.collection)for(const[a,r]of Object.entries(e.collection))qe[a]&&(n[a]={level:Math.max(1,Math.min(10,r.level||1)),copies:Math.max(0,r.copies||0),unlocked:!!r.unlocked});const i=(e.decks&&e.decks.length>=3?e.decks:t.decks).map((a,r)=>{const o=(a.cardIds||[]).filter(l=>qe[l]&&n[l]?.unlocked);return o.length===8&&new Set(o).size===8?{id:a.id||`deck_${r+1}`,name:a.name||`Deste ${r+1}`,cardIds:o}:t.decks[r]||t.decks[0]});return{...t,...e,collection:n,decks:i,activeDeckIndex:Math.max(0,Math.min(i.length-1,e.activeDeckIndex||0)),stats:{...t.stats,...e.stats||{}},settings:{...t.settings,...e.settings||{}},chests:Array.isArray(e.chests)?e.chests.slice(0,4):t.chests}}catch{const s=Os();return Bt(s),s}}function Bt(s){try{localStorage.setItem(ql,JSON.stringify(s))}catch{}}function km(){const s=Os();return Bt(s),s}function Fr(s){let e=0;for(const t of An)s>=t.requiredTrophies&&(e=Math.max(e,t.index));return e}function il(s){if(s.length===0)return 0;const e=s.reduce((t,n)=>t+(qe[n]?.cost??0),0);return Math.round(e/s.length*10)/10}function sl(s,e){const t=qe[e],n=s.collection[e];if(!t||!n||!n.unlocked)return!1;const i=Vs(n.level,t.rarity);return i?n.copies>=i.copies&&s.gold>=i.gold:!1}function Um(s,e){const t=qe[e],n=s.collection[e];if(!t||!n||!n.unlocked)return{ok:!1,message:"Bu kart henüz açılmadı."};const i=Vs(n.level,t.rarity);return i?n.copies<i.copies?{ok:!1,message:`Yetersiz kart kopyası (${n.copies}/${i.copies}).`}:s.gold<i.gold?{ok:!1,message:`Yetersiz altın (${s.gold}/${i.gold}).`}:(n.copies-=i.copies,s.gold-=i.gold,n.level+=1,Bt(s),{ok:!0,message:`${t.name} Seviye ${n.level} oldu!`,newLevel:n.level}):{ok:!1,message:"Kart maksimum seviyeye ulaştı!"}}function al(s,e){const t=s.chests.findIndex(f=>f.id===e);if(t===-1)return null;const n=s.chests[t];s.chests.splice(t,1);const i=n.goldMin+Math.floor(Math.random()*(n.goldMax-n.goldMin+1));s.gold+=i;const a=Math.max(n.arenaIndex,Fr(s.trophies)),r=ln.filter(f=>f.unlockArena<=a),o=r.filter(f=>!s.collection[f.id]?.unlocked),l=new Map;let c=n.cardCount;const d=Math.min(4,Math.max(3,Math.ceil(n.cardCount/3)));for(let f=0;f<d&&c>0;f++){const u=f===d-1?c:Math.max(1,Math.round(c/(d-f)));let g=r[Math.floor(Math.random()*r.length)];if(f===0&&o.length>0)g=o[Math.floor(Math.random()*o.length)];else if(f===1&&n.guaranteedEpic>0){const M=r.filter(y=>(y.rarity==="epic"||y.rarity==="legendary")&&!l.has(y.id));M.length>0&&(g=M[Math.floor(Math.random()*M.length)])}else if(f===2&&n.guaranteedRare>0){const M=r.filter(y=>y.rarity==="rare"&&!l.has(y.id));M.length>0&&(g=M[Math.floor(Math.random()*M.length)])}else{const M=r.filter(y=>!l.has(y.id));M.length>0&&(g=M[Math.floor(Math.random()*M.length)])}const v=s.collection[g.id]||{level:1,copies:0,unlocked:!1},m=!v.unlocked;v.unlocked=!0,v.copies+=u,s.collection[g.id]=v;const p=l.get(g.id);p?p.count+=u:l.set(g.id,{count:u,isNewUnlock:m}),c-=u}return s.stats.chestsOpened+=1,Bt(s),{chest:n,goldEarned:i,cards:Array.from(l.entries()).map(([f,h])=>({cardId:f,count:h.count,isNewUnlock:h.isNewUnlock}))}}function Nm(s,e,t,n,i,a,r,o,l){s.stats.matchesPlayed+=1,s.stats.towersDestroyed+=t,s.stats.totalCardsPlayed+=o.cardsPlayed,s.stats.totalAetherSpent+=o.aetherSpent;for(const[u,g]of Object.entries(l))s.stats.cardUsageCounts[u]=(s.stats.cardUsageCounts[u]||0)+g;let c=0,d=0,f=null;const h=r==="hard"?1.3:r==="normal"?1:.8;if(e==="player"){if(s.stats.wins+=1,t>=3&&(s.stats.threeCrownWins+=1),!i){c=Math.round((36+t*6)*h),s.trophies+=c,s.trophies>s.stats.highestTrophies&&(s.stats.highestTrophies=s.trophies);const u=Fr(s.trophies);u>s.selectedArenaIndex&&(s.selectedArenaIndex=u)}if(d=Math.round((75+t*25)*h),s.gold+=d,s.chests.length<4){const u=Math.random();let g="wooden";t===3&&u>.55?g="royal_aether":u>.72?g="obsidian":u>.32&&(g="arcane"),f=jl(g,a),s.chests.push(f)}}else if(e==="enemy"){if(s.stats.losses+=1,!i&&s.trophies>0){const u=Math.round(18*(r==="easy"?1.1:r==="hard"?.75:1));c=-Math.min(s.trophies,u),s.trophies+=c}d=20+t*10,s.gold+=d}else s.stats.draws+=1,d=35+t*12,s.gold+=d;return Bt(s),{trophyDelta:c,goldEarned:d,chestEarned:f}}function zm(s,e,t){const{root:n,body:i,head:a,leftArm:r,rightArm:o,leftLeg:l,rightLeg:c,leftWing:d,rightWing:f,turret:h,propellerOrCore:u,shieldMesh:g,auraMesh:v}=s;if(n.position.set(e.x,0,e.z),!e.isTower&&!e.isBuilding&&(n.rotation.y=tl(n.rotation.y,e.facing,Math.min(1,t*14))),g&&(g.visible=e.shieldHp>0),v&&v instanceof L){const y=v.material;if(e.cardId==="aether_lancer")y.opacity=e.isCharged?.65+Math.sin(e.animTime*14)*.2:0,v.scale.setScalar(1+Math.sin(e.animTime*10)*.08);else if(e.cardId==="wild_berserker"){const x=e.hp<=e.maxHp*.5;y.opacity=x?.6+Math.sin(e.animTime*12)*.2:0}else e.cardId==="battle_bard"&&(y.opacity=.24+Math.sin(e.animTime*5)*.08,v.scale.setScalar(1+Math.sin(e.animTime*4)*.05))}if(u)if(e.cardId==="storm_zeppelin")u.rotation.z+=t*18;else if(e.cardId==="sun_obelisk"){const y=2+Math.min(12,e.rampDuration*3.5);u.rotation.y+=t*y;const x=1+Math.min(.45,e.rampDuration*.1);u.scale.setScalar(x)}else if(e.isBomb){const y=1+Math.sin(e.animTime*20)*.28;u.scale.setScalar(y)}else e.isEgg?u.rotation.z=Math.sin(e.animTime*10)*.12:u.rotation.y+=t*3.2;if(e.dead||e.animState==="dying"){const y=Math.min(1,e.deathTimer/.65);e.isTower||e.isBuilding?(i.position.y=-y*1.45,i.position.x=Math.sin(y*38)*.12*(1-y),i.rotation.z=y*.28,i.scale.setScalar(s.baseBodyScale*Math.max(.2,1-y*.45))):(i.rotation.x=-y*1.35,i.position.y=Math.max(0,s.baseY*(1-y))-y*.15,n.scale.setScalar(Math.max(.05,1-y*.65)));return}const m=e.freezeTimer>0,p=e.stunTimer>0;for(const y of s.materials)e.hitFlashTimer>0?(y.emissive.setHex(16777215),y.emissiveIntensity=.65):m?(y.emissive.setHex(2282478),y.emissiveIntensity=.55):p?(y.emissive.setHex(16707722),y.emissiveIntensity=.45):e.hasteTimer>0||e.bardAuraTimer>0?(y.emissive.setHex(14239471),y.emissiveIntensity=Math.max(y.userData.origEmissiveIntensity||0,.25)):(y.emissive.setHex(y.userData.origEmissive||0),y.emissiveIntensity=y.userData.origEmissiveIntensity||0);if(m)return;const M=e.animTime;if(e.isTower||e.isBuilding){if(h){if(e.isKingTower){const x=e.towerAwake?3.37:2.55;h.position.y+=(x-h.position.y)*Math.min(1,t*8),h.scale.setScalar(e.towerAwake?1:.65)}const y=e.facing-n.rotation.y;if(h.rotation.y=tl(h.rotation.y,y,Math.min(1,t*12)),e.animState==="attack"){const x=Math.sin(e.attackAnimProgress*Math.PI)*.16;h.position.z=-Math.cos(h.rotation.y)*x,h.position.x=-Math.sin(h.rotation.y)*x}else h.position.x*=.85,h.position.z*=.85}return}if(e.isFlying){const y=Math.sin(M*4.2)*.14;if(i.position.y=s.baseY+y,d&&f){const x=e.animState==="attack"?16:9.5,E=Math.sin(M*x)*.52;d.rotation.z=E,f.rotation.z=-E}}else if(e.isLeaping){const y=Math.sin(e.leapProgress*Math.PI)*2.6;i.position.y=s.baseY+y,i.rotation.x=.25}else{const y=e.animState==="walk"?Math.abs(Math.sin(M*10))*.08:Math.sin(M*3)*.025;i.position.y=s.baseY+y}if(e.animState==="walk"){const y=e.isCharged?15:10,x=Math.sin(M*y)*.62;l&&c&&(l.rotation.x=x,c.rotation.x=-x),r&&o&&e.cardId!=="aether_lancer"&&(r.rotation.x=-x*.55,o.rotation.x=x*.55),e.isFlying||(i.rotation.x=e.cardId==="shadow_blade"?.25:.1),i.rotation.y=0}else if(e.animState==="attack"){const y=e.attackAnimProgress;if(l&&c&&(l.rotation.x*=.85,c.rotation.x*=.85),e.cardId==="cyclone_axeman")i.rotation.y=y*Math.PI*2,o&&(o.rotation.x=-.35);else{i.rotation.y=0;const x=y<.45?-(y/.45)*1.15:-1.15+(y-.45)/.55*2.1;o&&(o.rotation.x=-x),r&&(e.cardId==="wild_berserker"||e.cardId==="obsidian_juggernaut"||e.cardId==="flame_lord")&&(r.rotation.x=-x)}}else i.rotation.y=0,e.isFlying||(i.rotation.x=e.cardId==="shadow_blade"?.16:0),l&&c&&(l.rotation.x*=.85,c.rotation.x*=.85),r&&o&&(r.rotation.x=Math.sin(M*2.4)*.06,o.rotation.x=-Math.sin(M*2.4)*.06),a&&(a.rotation.y=Math.sin(M*1.6)*.08)}const wt=new Map;function Hi(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");return[t,n]}function Fm(s){const e=`arena_ground_${s}`;if(wt.has(e))return wt.get(e);const[t,n]=Hi(512,512),i=8,a=512/i,o={emerald:{a:"#4f8f46",b:"#437d3b",detail:"#65ab58",dark:"#2f5e29",fleck:"#a7f3d0"},obsidian:{a:"#524756",b:"#453b49",detail:"#6b5b6e",dark:"#2d2430",fleck:"#fb923c"},glacial:{a:"#b8d8ed",b:"#a5c8e0",detail:"#d6ecfa",dark:"#7ea6c4",fleck:"#ffffff"}}[s];for(let c=0;c<i;c++)for(let d=0;d<i;d++)n.fillStyle=(d+c)%2===0?o.a:o.b,n.fillRect(d*a,c*a,a,a),n.strokeStyle="rgba(0,0,0,0.08)",n.lineWidth=1.5,n.strokeRect(d*a+1,c*a+1,a-2,a-2);for(let c=0;c<420;c++){const d=Math.random()*512,f=Math.random()*512;n.fillStyle=c%5===0?o.fleck:c%2===0?o.detail:o.dark,n.globalAlpha=c%5===0?.35:.25,s==="emerald"?(n.beginPath(),n.moveTo(d,f),n.lineTo(d-2,f-7),n.lineTo(d+2,f-2),n.fill()):s==="obsidian"?n.fillRect(d,f,5+Math.random()*8,1.5):(n.beginPath(),n.arc(d,f,1.5+Math.random()*2.5,0,Math.PI*2),n.fill())}n.globalAlpha=1;const l=new Bi(t);return l.wrapS=qt,l.wrapT=qt,l.repeat.set(3,5),l.colorSpace=bt,wt.set(e,l),l}function Om(){const s="outer_meadow_grass_v1";if(wt.has(s))return wt.get(s);const[e,t]=Hi(512,512);t.fillStyle="#3f7e38",t.fillRect(0,0,512,512);for(let i=0;i<140;i++){const a=Math.random()*512,r=Math.random()*512,o=18+Math.random()*44,l=t.createRadialGradient(a,r,2,a,r,o),c=i%3===0?"rgba(82, 154, 71, 0.28)":i%3===1?"rgba(46, 98, 41, 0.26)":"rgba(69, 136, 59, 0.22)";l.addColorStop(0,c),l.addColorStop(1,"rgba(63, 126, 56, 0)"),t.fillStyle=l,t.beginPath(),t.arc(a,r,o,0,Math.PI*2),t.fill()}for(let i=0;i<1100;i++){const a=Math.random()*512,r=Math.random()*512;if(i%38===0)t.fillStyle=i%76===0?"rgba(254, 240, 138, 0.65)":"rgba(217, 249, 157, 0.55)",t.beginPath(),t.arc(a,r,1.8,0,Math.PI*2),t.fill();else{t.fillStyle=i%3===0?"#58a84d":i%3===1?"#2e6128":"#4a9140",t.globalAlpha=.42;const o=5+Math.random()*6,l=(Math.random()-.5)*4;t.beginPath(),t.moveTo(a,r),t.lineTo(a+l-1.4,r-o),t.lineTo(a+1.5,r-1),t.fill()}}t.globalAlpha=1;const n=new Bi(e);return n.wrapS=qt,n.wrapT=qt,n.repeat.set(18,18),n.colorSpace=bt,wt.set(s,n),n}function Bm(s){const e=`stone_path_${s}`;if(wt.has(e))return wt.get(e);const[t,n]=Hi(256,256);n.fillStyle=s,n.fillRect(0,0,256,256);const i=8,a=256/i;for(let o=0;o<i;o++){let c=-(o%2*20);for(;c<256;){const d=34+(o*17+c)%18;n.fillStyle=(c+o)%3===0?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)",n.fillRect(c+2,o*a+2,d-4,a-4),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=2,n.strokeRect(c+1,o*a+1,d-2,a-2),c+=d}}const r=new Bi(t);return r.wrapS=qt,r.wrapT=qt,r.repeat.set(1.5,6),r.colorSpace=bt,wt.set(e,r),r}function Hm(s){const e=`river_${s}`;if(wt.has(e))return wt.get(e);const[t,n]=Hi(512,256),i=n.createLinearGradient(0,0,0,256);s==="aether_water"?(i.addColorStop(0,"#0d9488"),i.addColorStop(.5,"#06b6d4"),i.addColorStop(1,"#0284c7")):s==="molten_lava"?(i.addColorStop(0,"#7c2d12"),i.addColorStop(.5,"#ea580c"),i.addColorStop(1,"#9a3412")):(i.addColorStop(0,"#1e3a8a"),i.addColorStop(.5,"#38bdf8"),i.addColorStop(1,"#312e81")),n.fillStyle=i,n.fillRect(0,0,512,256);for(let r=0;r<65;r++){const o=Math.random()*256,l=Math.random()*512,c=35+Math.random()*90;n.strokeStyle=s==="aether_water"?"rgba(167, 243, 208, 0.35)":s==="molten_lava"?"rgba(254, 240, 138, 0.55)":"rgba(196, 181, 253, 0.42)",n.lineWidth=2+Math.random()*3,n.beginPath(),n.moveTo(l,o),n.quadraticCurveTo(l+c*.5,o+(Math.random()-.5)*16,l+c,o),n.stroke()}const a=new Bi(t);return a.wrapS=qt,a.wrapT=qt,a.repeat.set(3,1),a.colorSpace=bt,wt.set(e,a),a}function Zl(s){const e=`rune_circle_${s}`;if(wt.has(e))return wt.get(e);const[t,n]=Hi(256,256);n.clearRect(0,0,256,256);const i=128,a=128;n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.arc(i,a,114,0,Math.PI*2),n.stroke(),n.lineWidth=2.5,n.beginPath(),n.arc(i,a,94,0,Math.PI*2),n.stroke();for(let l=0;l<12;l++){const c=l/12*Math.PI*2,d=i+Math.cos(c)*94,f=a+Math.sin(c)*94,h=i+Math.cos(c)*114,u=a+Math.sin(c)*114;n.beginPath(),n.moveTo(d,f),n.lineTo(h,u),n.stroke();const g=i+Math.cos(c+.26)*104,v=a+Math.sin(c+.26)*104;n.fillStyle=s,n.beginPath(),n.arc(g,v,3,0,Math.PI*2),n.fill()}const r=n.createRadialGradient(i,a,10,i,a,116);r.addColorStop(0,"rgba(255,255,255,0.05)"),r.addColorStop(.75,`${s}33`),r.addColorStop(1,`${s}88`),n.fillStyle=r,n.beginPath(),n.arc(i,a,114,0,Math.PI*2),n.fill();const o=new Bi(t);return o.colorSpace=bt,wt.set(e,o),o}function Bs(s,e){const t=`masonry_${s}_${e}`;if(wt.has(t))return wt.get(t);const[n,i]=Hi(256,256);i.fillStyle=s,i.fillRect(0,0,256,256);const a=8,r=256/a;for(let l=0;l<a;l++){const c=l%2*32;for(let d=-c;d<256;d+=64)i.fillStyle=(l+d)%3===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.06)",i.fillRect(d+2,l*r+2,60,r-4),i.strokeStyle=e,i.lineWidth=2.5,i.strokeRect(d,l*r,64,r)}const o=new Bi(n);return o.wrapS=qt,o.wrapT=qt,o.colorSpace=bt,wt.set(t,o),o}function ue(s,e=.55,t=.2,n=0,i=0){return new dt({color:s,roughness:e,metalness:t,emissive:n,emissiveIntensity:i})}function Jl(s){const e=[],t=new Set;return s.traverse(n=>{if(n instanceof L){n.castShadow=!0,n.receiveShadow=!0;const i=n.material;i instanceof dt&&!t.has(i)&&(t.add(i),i.userData.origEmissive=i.emissive.getHex(),i.userData.origEmissiveIntensity=i.emissiveIntensity,e.push(i))}}),e}function Ql(s){return s==="player"?{cloth:"#2563eb",clothDark:"#1e3a8a",accent:"#38bdf8",ring:3718648}:{cloth:"#dc2626",clothDark:"#7f1d1d",accent:"#fb7185",ring:16007006}}function _t(s,e){const t=e.scale??1,n=e.bulky??1,i=new ae;i.scale.setScalar(t);const a=ue(e.skinColor??"#f1c29b",.65,.05),r=ue(e.torsoColor??s.cloth,.45,e.metalness??.35),o=ue(s.cloth,.5,.2),l=ue("#f59e0b",.35,.75),c=ue(e.legColor??"#334155",.65,.2);if(e.robed){const P=new L(new Te(.18*n,.33*n,.72,12),r);P.position.y=.42,i.add(P);const E=new L(new Tt(.19*n,.045,8,16),o);E.rotation.x=Math.PI/2,E.position.y=.76,i.add(E);const C=new L(new Te(.215*n,.225*n,.09,12),o);C.position.y=.5,i.add(C);const I=new L(new Me(.1,.1,.06),l);I.position.set(0,.5,.21*n),i.add(I)}else{const P=new L(new Te(.23*n,.18*n,.46,12),r);P.position.y=.62,i.add(P);for(const T of[-1,1]){const _=new L(new at(.115*n,10,8,0,Math.PI*2,0,Math.PI*.65),o);_.position.set(T*.25*n,.8,0),_.rotation.z=-T*.35,i.add(_)}const E=new L(new Me(.34*n,.52,.04),o);E.position.set(0,.54,-.19*n),E.rotation.x=.14,i.add(E);const C=new L(new Te(.19*n,.23*n,.18,12),o);C.position.y=.38,i.add(C);const I=new L(new Me(.09,.08,.06),l);I.position.set(0,.43,.2*n),i.add(I)}const d=new ae;d.position.set(0,e.robed?.88:.94,0);const f=new L(new at(.16,12,10),a);d.add(f);const h=ue("#1e293b",.3,.1),u=new L(new at(.026,6,6),h),g=u.clone();u.position.set(-.055,.02,.14),g.position.set(.055,.02,.14),d.add(u,g),i.add(d);const v=new ae;v.position.set(-.26*n,e.robed?.72:.78,0);const m=new L(new Pn(.065*n,.24,4,8),r);m.position.y=-.14,v.add(m),i.add(v);const p=new ae;p.position.set(.26*n,e.robed?.72:.78,0);const M=new L(new Pn(.065*n,.24,4,8),r);M.position.y=-.14,p.add(M),i.add(p);let y=null,x=null;if(!e.robed){y=new ae,y.position.set(-.1*n,.34,0);const P=new L(new Pn(.072*n,.22,4,8),c);P.position.y=-.16,y.add(P),i.add(y),x=new ae,x.position.set(.1*n,.34,0);const E=new L(new Pn(.072*n,.22,4,8),c);E.position.y=-.16,x.add(E),i.add(x)}return{body:i,head:d,leftArm:v,rightArm:p,leftLeg:y,rightLeg:x}}function La(s,e){const t=Ql(s),n=new ae,i=new ae;n.add(i);const a=Bs(s==="player"?"#cbd5e1":"#d6c7c7",s==="player"?"#64748b":"#574144"),r=new dt({map:a,roughness:.75,metalness:.1}),o=ue(t.cloth,.45,.25),l=ue("#f59e0b",.35,.75),c=ue("#334155",.4,.75),d=ue(t.accent,.2,.1,t.accent,.85),f=e?2.3:1.7,h=e?2.7:2.15,u=new L(new Me(f*1.16,.45,f*1.16),c);u.position.y=.225,i.add(u);const g=new L(new Te(f*.52,f*.64,h,8),r);if(g.position.y=.45+h*.5,i.add(g),e)for(const x of[-1,1])for(const P of[-1,1]){const E=new L(new Te(.32,.38,h*.82,6),r);E.position.set(x*.86,.45+h*.41,P*.86),i.add(E);const C=new L(new et(.38,.5,6),o);C.position.set(x*.86,.45+h*.82+.25,P*.86),i.add(C)}const v=.45+h,m=new L(new Te(f*.66,f*.56,.32,8),c);m.position.y=v,i.add(m);for(let x=0;x<8;x++){const P=x/8*Math.PI*2,E=new L(new Me(.26,.28,.22),r);E.position.set(Math.cos(P)*f*.58,v+.24,Math.sin(P)*f*.58),E.rotation.y=-P,i.add(E)}const p=new L(new Me(.55,.95,.06),o);p.position.set(0,v-.8,s==="player"?-f*.58:f*.58),i.add(p);const M=new L(new Yt(.18,0),l);M.position.set(0,v-.78,s==="player"?-(f*.58+.05):f*.58+.05),i.add(M);const y=new ae;if(y.position.set(0,v+.22,0),i.add(y),e){const x=new L(new at(.52,12,10),l);y.add(x);const P=new L(new Te(.22,.28,1.15,12),c);P.rotation.x=Math.PI/2,P.position.set(0,.18,.48),y.add(P);const E=new L(new Tt(.23,.05,8,16),l);E.position.set(0,.18,1.02),y.add(E);const C=new L(new Yt(.22,0),d);C.position.set(0,.62,0),y.add(C)}else{const x=new L(new Te(.32,.38,.34,8),l);x.position.y=.15,y.add(x);const P=new L(new Me(.95,.08,.14),l);P.position.set(0,.32,.22),y.add(P);const E=new L(new Me(.16,.14,.85),c);E.position.set(0,.3,.22),y.add(E);const C=new L(new Yt(.2,0),d);C.position.set(0,.5,0),y.add(C)}return{root:n,body:i,head:null,leftArm:null,rightArm:null,leftLeg:null,rightLeg:null,leftWing:null,rightWing:null,turret:y,propellerOrCore:null,shieldMesh:null,auraMesh:null,teamRing:null,materials:Jl(n),baseY:0,baseBodyScale:1}}function ts(s,e,t=!0){const n=Ql(e),i=new ae;let a=null;if(t){const _=new Wn(.48,.6,24);_.rotateX(-Math.PI/2);const w=new ut({color:n.ring,transparent:!0,opacity:.55,side:It});a=new L(_,w),a.position.y=.03,i.add(a)}let r=new ae,o=null,l=null,c=null,d=null,f=null,h=null,u=null,g=null,v=null,m=null,p=null,M=0;const y=ue("#cbd5e1",.3,.8),x=ue("#334155",.4,.75),P=ue("#f59e0b",.32,.78),E=ue("#78350f",.75,.1);switch(s){case"iron_vanguard":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.05,torsoColor:"#94a3b8",metalness:.75,bulky:1.12}));const w=new L(new Te(.17,.18,.24,10),y);w.position.y=.04,o.add(w);const R=new L(new Me(.06,.16,.26),ue(n.cloth,.6,.1));R.position.set(0,.2,-.02),o.add(R);const D=new L(new Me(.18,.04,.05),P);D.position.set(0,-.28,.08);const F=new L(new Me(.06,.03,.68),y);F.position.set(0,-.28,.42),c.add(D,F);const B=new L(new Me(.08,.52,.38),ue(n.cloth,.4,.4));B.position.set(-.08,-.18,.14);const X=new L(new Me(.1,.56,.42),P);X.scale.set(.8,1,1),B.add(X),l.add(B);break}case"shadow_blade":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:.96,skinColor:"#c4b5fd",torsoColor:"#1e1b4b",legColor:"#0f172a",bulky:.88})),r.rotation.x=.18;const w=new L(new et(.21,.3,8),ue("#311042",.7,.1));w.position.y=.08,o.add(w);const R=new L(new Me(.12,.05,.55),ue("#d946ef",.5,.2,"#c026d3",.35));R.position.set(0,-.08,-.26),o.add(R);const D=ue("#e879f9",.2,.6,"#d946ef",.7),F=new L(new et(.045,.42,4),D);F.rotation.x=Math.PI/2,F.position.set(0,-.28,.22);const B=F.clone();c.add(F),l.add(B);break}case"aether_lancer":{r=new ae;const _=ue("#78350f",.6,.2),w=ue(n.cloth,.4,.45),R=new L(new Pn(.24,.58,6,10),_);R.rotation.x=Math.PI/2,R.position.y=.56,r.add(R);const D=new L(new Me(.54,.32,.86),w);D.position.y=.58,r.add(D);const F=new L(new Te(.12,.17,.46,8),_);F.position.set(0,.84,.36),F.rotation.x=.45,r.add(F);const B=new L(new Me(.18,.2,.34),P);B.position.set(0,1.02,.52),B.rotation.x=.3,r.add(B),d=new ae,d.position.set(0,.44,.28);for(const ve of[-.16,.16]){const Pe=new L(new Te(.055,.045,.44,6),_);Pe.position.set(ve,-.22,0),d.add(Pe)}r.add(d),f=new ae,f.position.set(0,.44,-.28);for(const ve of[-.16,.16]){const Pe=new L(new Te(.055,.045,.44,6),_);Pe.position.set(ve,-.22,0),f.add(Pe)}r.add(f);const X=new L(new Te(.19,.16,.42,8),P);X.position.set(0,.96,-.04),r.add(X),o=new ae,o.position.set(0,1.28,-.04);const K=new L(new et(.16,.28,8),P);o.add(K),r.add(o),c=new ae,c.position.set(.24,1,0);const G=new L(new et(.09,1.65,8),y);G.rotation.x=Math.PI/2,G.position.set(0,-.06,.72);const ne=new L(new et(.16,.22,8),P);ne.rotation.x=-Math.PI/2,ne.position.set(0,-.06,.08),c.add(G,ne),r.add(c);const ie=new L(new Wn(.45,.62,20),new ut({color:16436245,transparent:!0,opacity:0,side:It}));ie.rotation.x=-Math.PI/2,ie.position.y=.06,r.add(ie),p=ie;break}case"wild_berserker":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.08,skinColor:"#e5a982",torsoColor:"#b45309",metalness:.15,bulky:1.22}));const w=new L(new at(.17,10,8,0,Math.PI*2,0,Math.PI*.6),x);o.add(w);for(const D of[-1,1]){const F=new L(new et(.05,.26,6),ue("#fef3c7",.4,.1));F.position.set(D*.18,.12,.02),F.rotation.z=-D*.7,o.add(F)}for(const D of[l,c]){const F=new L(new Te(.03,.03,.52,6),E);F.rotation.x=Math.PI/2,F.position.set(0,-.26,.18);const B=new L(new Me(.04,.26,.2),y);B.position.set(0,-.26,.38),D.add(F,B)}const R=new L(new Wn(.38,.54,18),new ut({color:15680580,transparent:!0,opacity:0,side:It}));R.rotation.x=-Math.PI/2,R.position.y=.05,r.add(R),p=R;break}case"rune_archers":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:.92,torsoColor:"#059669",metalness:.15,bulky:.86}));const w=new L(new et(.19,.25,8),ue(n.cloth,.65,.1));w.position.y=.08,o.add(w);const R=new L(new Te(.07,.06,.38,8),E);R.position.set(.08,.65,-.18),R.rotation.z=-.3,r.add(R);const D=new L(new Tt(.28,.032,6,14,Math.PI),ue("#34d399",.2,.4,"#10b981",.6));D.rotation.y=Math.PI/2,D.position.set(0,-.22,.18),l.add(D);break}case"aether_sniper":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1,torsoColor:"#1e3a5f",metalness:.25,bulky:.95}));const w=new L(new Te(.3,.3,.04,3),x);w.position.y=.11;const R=new L(new Te(.13,.15,.14,8),x);R.position.y=.16,o.add(w,R);const D=new L(new Me(.07,.1,.45),E);D.position.set(0,-.22,.16);const F=new L(new Te(.035,.04,.75,8),y);F.rotation.x=Math.PI/2,F.position.set(0,-.19,.56);const B=new L(new Te(.028,.028,.26,8),ue("#38bdf8",.2,.5,"#0ea5e9",.8));B.rotation.x=Math.PI/2,B.position.set(0,-.13,.38),c.add(D,F,B);break}case"frost_magus":{({body:r,head:o,leftArm:l,rightArm:c}=_t(n,{scale:1.02,skinColor:"#e0f2fe",torsoColor:"#0284c7",robed:!0}));for(let D=0;D<5;D++){const F=new L(new et(.038,.2,4),ue("#7dd3fc",.15,.2,"#38bdf8",.7)),B=(D-2)*.35;F.position.set(Math.sin(B)*.13,.18,Math.cos(B)*.06),F.rotation.z=-B*.6,o.add(F)}const w=new L(new Te(.03,.035,1.05,6),E);w.position.set(0,-.1,.18);const R=new L(new Yt(.14,0),ue("#bae6fd",.1,.2,"#38bdf8",1));R.position.set(0,.46,.18),c.add(w,R),v=R;break}case"arcane_cannoneer":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.06,torsoColor:"#475569",metalness:.6,bulky:1.25}));const w=new L(new Me(.24,.08,.1),ue("#fb923c",.2,.5,"#f97316",.7));w.position.set(0,.04,.13),o.add(w);const R=new L(new Te(.18,.14,.85,12),P);R.rotation.x=Math.PI/2,R.position.set(0,-.18,.32);const D=new L(new Tt(.18,.04,8,14),x);D.position.set(0,-.18,.74),c.add(R,D);break}case"sky_gargoyles":{M=1.65,{body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:.78,skinColor:"#6366f1",torsoColor:"#4338ca",legColor:"#312e81",bulky:.95});for(const F of[-1,1]){const B=new L(new et(.04,.18,5),x);B.position.set(F*.1,.16,-.02),B.rotation.z=-F*.4,o.add(B)}const w=ue(n.cloth,.5,.2);h=new ae,h.position.set(-.12,.72,-.12);const R=new L(new Me(.58,.32,.04),w);R.position.set(-.28,.08,0),h.add(R),r.add(h),u=new ae,u.position.set(.12,.72,-.12);const D=new L(new Me(.58,.32,.04),w);D.position.set(.28,.08,0),u.add(D),r.add(u);break}case"emerald_wyvern":{M=1.85,r=new ae;const _=ue("#059669",.38,.25),w=ue("#a7f3d0",.5,.1),R=ue(e==="player"?"#10b981":"#e11d48",.45,.15),D=new L(new Pn(.28,.62,6,12),_);D.rotation.x=Math.PI/2,r.add(D);const F=new L(new et(.16,.85,8),_);F.rotation.x=-Math.PI/2,F.position.set(0,0,-.78),r.add(F),o=new ae,o.position.set(0,.22,.52);const B=new L(new et(.18,.46,6),_);B.rotation.x=Math.PI/2;const X=new L(new at(.1,8,8),ue("#6ee7b7",.1,.1,"#10b981",1.1));X.position.set(0,-.04,.14),o.add(B,X);for(const ne of[-1,1]){const ie=new L(new et(.045,.26,5),w);ie.position.set(ne*.12,.14,-.14),ie.rotation.x=-.7,o.add(ie)}r.add(o),h=new ae,h.position.set(-.22,.18,.05);const K=new L(new Me(.95,.06,.56),R);K.position.set(-.46,.12,-.05),K.rotation.z=.28,h.add(K),r.add(h),u=new ae,u.position.set(.22,.18,.05);const G=new L(new Me(.95,.06,.56),R);G.position.set(.46,.12,-.05),G.rotation.z=-.28,u.add(G),r.add(u);break}case"storm_zeppelin":{M=2.15,r=new ae;const _=ue(n.cloth,.48,.2),w=P,R=new L(new Pn(.52,.9,10,16),_);R.rotation.x=Math.PI/2,R.position.y=.35,r.add(R);for(const K of[-.35,0,.35]){const G=new L(new Tt(.53,.035,8,20),w);G.position.set(0,.35,K),r.add(G)}const D=new L(new Me(.42,.28,.72),E);D.position.y=-.35,r.add(D);const F=new ae;F.position.set(0,.35,-.98);const B=new L(new Me(.68,.1,.04),P),X=new L(new Me(.1,.68,.04),P);F.add(B,X),r.add(F),v=F;break}case"solar_phoenix":{M=1.9,r=new ae;const _=ue("#f59e0b",.25,.3,"#ea580c",.75),w=ue("#fef08a",.2,.1,"#facc15",.95),R=new L(new et(.24,.85,8),_);R.rotation.x=Math.PI/2,r.add(R),o=new ae,o.position.set(0,.16,.42);const D=new L(new et(.14,.38,6),w);D.rotation.x=Math.PI/2,o.add(D),r.add(o),h=new ae,h.position.set(-.18,.08,.05);const F=new L(new Me(.95,.05,.45),w);F.position.set(-.46,0,-.06),h.add(F),r.add(h),u=new ae,u.position.set(.18,.08,.05);const B=new L(new Me(.95,.05,.45),w);B.position.set(.46,0,-.06),u.add(B),r.add(u);break}case"phoenix_egg":{r=new ae;const _=new L(new at(.34,14,12),ue("#fb923c",.25,.2,"#f97316",.9));_.scale.set(1,1.35,1),_.position.y=.45,r.add(_),v=_;break}case"time_bomb":{r=new ae;const _=new L(new at(.34,12,12),x);_.position.y=.34;const w=new L(new at(.12,8,8),ue("#fef08a",.1,.1,"#ef4444",1.2));w.position.y=.7,r.add(_,w),v=w;break}case"ancient_golem":case"golemite":{const w=s==="golemite"?.65:1.35;r=new ae,r.scale.setScalar(w);const R=ue("#57534e",.88,.08),D=ue("#c084fc",.18,.25,"#a855f7",.9),F=new L(new Ht(.48,0),R);F.position.y=.72,r.add(F);for(const[ve,Pe,Je,Y]of[[-.22,1.12,-.15,.3],[.22,1.15,-.12,-.3],[0,1.24,-.22,0]]){const Q=new L(new et(.11,.42,5),D);Q.position.set(ve,Pe,Je),Q.rotation.z=Y,r.add(Q)}o=new ae,o.position.set(0,1.05,.3);const B=new L(new Ht(.22,0),R),X=new L(new Me(.22,.06,.08),D);X.position.set(0,.02,.18),o.add(B,X),r.add(o),l=new ae,l.position.set(-.54,.88,0);const K=new L(new Ht(.24,0),R);K.position.y=-.36,l.add(K),r.add(l),c=new ae,c.position.set(.54,.88,0);const G=new L(new Ht(.24,0),R);G.position.y=-.36,c.add(G),r.add(c),d=new ae,d.position.set(-.22,.36,0);const ne=new L(new Me(.24,.36,.28),R);ne.position.y=-.18,d.add(ne),r.add(d),f=new ae,f.position.set(.22,.36,0);const ie=new L(new Me(.24,.36,.28),R);ie.position.y=-.18,f.add(ie),r.add(f);break}case"steam_colossus":{r=new ae,r.scale.setScalar(1.22);const _=ue("#b45309",.35,.78),w=ue("#fb923c",.2,.2,"#ea580c",.95),R=new L(new Te(.42,.36,.72,12),_);R.position.y=.72,r.add(R);const D=new L(new Te(.2,.2,.1,10),w);D.rotation.x=Math.PI/2,D.position.set(0,.7,.36),r.add(D);for(const ie of[-.28,.28]){const ve=new L(new Te(.07,.09,.45,8),x);ve.position.set(ie,1.24,-.18),r.add(ve)}o=new ae,o.position.set(0,1.18,.06);const F=new L(new at(.22,12,10),y),B=new L(new Me(.26,.07,.12),w);B.position.set(0,.02,.16),o.add(F,B),r.add(o),l=new ae,l.position.set(-.5,.92,0);const X=new L(new Te(.16,.2,.52,8),y);X.position.y=-.26,l.add(X),r.add(l),c=new ae,c.position.set(.5,.92,0);const K=new L(new Te(.16,.2,.52,8),y);K.position.y=-.26,c.add(K),r.add(c),d=new ae,d.position.set(-.2,.36,0);const G=new L(new Te(.13,.15,.36,8),x);G.position.y=-.18,d.add(G),r.add(d),f=new ae,f.position.set(.2,.36,0);const ne=new L(new Te(.13,.15,.36,8),x);ne.position.y=-.18,f.add(ne),r.add(f);break}case"obsidian_juggernaut":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.28,torsoColor:"#18181b",legColor:"#09090b",metalness:.85,bulky:1.35}));const w=new L(new Me(.32,.32,.32),ue("#18181b",.25,.85)),R=new L(new Me(.24,.06,.06),ue("#ef4444",.1,.2,"#dc2626",1));R.position.set(0,.02,.16),o.add(w,R);for(const D of[l,c]){const F=new L(new Ht(.22,0),ue("#27272a",.3,.9));F.position.set(0,-.32,.14),D.add(F)}break}case"bastion_giant":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.22,torsoColor:"#1e40af",metalness:.55,bulky:1.25}));const w=new L(new Te(.18,.19,.22,10),y);o.add(w);const R=new ae,D=new L(new Me(.76,.92,.1),ue("#38bdf8",.25,.6,"#0284c7",.35)),F=new L(new Me(.82,.98,.07),P);R.add(D,F),R.position.set(0,-.1,.34),l.add(R),m=R;break}case"bone_legion":case"skeleton_token":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:.72,skinColor:"#f8fafc",torsoColor:"#e2e8f0",legColor:"#cbd5e1",bulky:.72}));const w=new L(new Me(.05,.03,.48),y);w.position.set(0,-.24,.24),c.add(w);const R=new L(new Te(.165,.165,.08,10),ue(n.cloth,.6,.1));R.position.y=.08,o.add(R);break}case"clockwork_spiders":{r=new ae;const _=ue("#d97706",.32,.8),w=new L(new at(.24,12,10),_);w.scale.set(1,.75,1.2),w.position.y=.24,r.add(w);const R=new L(new at(.09,8,8),ue("#22d3ee",.1,.2,"#06b6d4",1));R.position.set(0,.25,.25),r.add(R);const D=new ae;D.position.set(0,.44,-.04);const F=new L(new Te(.025,.025,.16,6),P),B=new L(new Tt(.08,.02,6,12),P);B.position.y=.1,D.add(F,B),r.add(D),v=D,d=new ae,f=new ae;for(let X=-1;X<=1;X++){const K=new L(new Me(.28,.05,.05),x);K.position.set(-.26,.16,X*.14),K.rotation.z=.45,d.add(K);const G=new L(new Me(.28,.05,.05),x);G.position.set(.26,.16,X*.14),G.rotation.z=-.45,f.add(G)}r.add(d,f);break}case"royal_halberdiers":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:.9,torsoColor:"#1d4ed8",metalness:.65,bulky:.95}));const w=new L(new et(.18,.24,8),P);w.position.y=.1,o.add(w);const R=new L(new Te(.028,.028,1.25,6),E);R.rotation.x=Math.PI*.36,R.position.set(0,-.15,.32);const D=new L(new et(.07,.24,4),y);D.rotation.x=Math.PI*.36,D.position.set(0,.12,.85),c.add(R,D);const F=new L(new Te(.22,.22,.06,12),P);F.rotation.z=Math.PI/2,F.position.set(-.08,-.18,.12),l.add(F),m=F;break}case"light_priestess":{({body:r,head:o,leftArm:l,rightArm:c}=_t(n,{scale:1,torsoColor:"#fef3c7",robed:!0}));const w=new L(new Tt(.26,.03,8,20),ue("#fde047",.1,.3,"#facc15",1));w.position.set(0,.16,-.12),o.add(w);const R=new L(new Te(.028,.028,1,6),P);R.position.set(0,-.1,.18);const D=new L(new at(.12,10,10),ue("#fef08a",.1,.1,"#facc15",1.1));D.position.set(0,.44,.18),c.add(R,D);break}case"battle_bard":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:.98,torsoColor:"#9d174d",bulky:.94}));const w=new L(new Te(.22,.16,.1,10),ue("#be185d",.6,.1));w.position.y=.13,o.add(w);const R=new L(new et(.16,.48,10),P);R.rotation.x=-Math.PI/2,R.position.set(0,-.2,.28),c.add(R);const D=new L(new Wn(1.1,1.25,28),new ut({color:16020150,transparent:!0,opacity:.25,side:It}));D.rotation.x=-Math.PI/2,D.position.y=.04,r.add(D),p=D;break}case"soul_caller":{({body:r,head:o,leftArm:l,rightArm:c}=_t(n,{scale:1.04,skinColor:"#e9d5ff",torsoColor:"#3b0764",robed:!0}));const w=new L(new at(.18,8,8),ue("#f1f5f9",.6,.1));w.position.y=.06,o.add(w);const R=new L(new Te(.03,.035,1.1,6),E);R.position.set(0,-.08,.18);const D=new L(new Yt(.14,0),ue("#d8b4fe",.1,.2,"#a855f7",1.1));D.position.set(0,.46,.28),c.add(R,D),v=D;break}case"flame_lord":{({body:r,head:o,leftArm:l,rightArm:c}=_t(n,{scale:1.02,torsoColor:"#991b1b",robed:!0}));const w=new L(new et(.17,.3,7),ue("#fb923c",.2,.1,"#f97316",.9));w.position.y=.18,o.add(w);for(const R of[l,c]){const D=new L(new at(.11,10,10),ue("#fef08a",.1,.1,"#f97316",1.2));D.position.set(0,-.22,.24),R.add(D)}break}case"cyclone_axeman":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.05,torsoColor:"#c2410c",metalness:.4,bulky:1.08}));const w=new L(new Tt(.16,.025,6,16),P);w.rotation.x=Math.PI/2,w.position.y=.08,o.add(w);const R=new L(new Te(.035,.035,1.1,6),E);R.rotation.z=Math.PI/2,R.position.set(-.2,-.22,.26);const D=new L(new Te(.28,.28,.04,12,1,!1,0,Math.PI),y);D.position.set(.25,-.22,.26),c.add(R,D);break}case"boulder_troll":{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{scale:1.22,skinColor:"#4f46e5",torsoColor:"#312e81",bulky:1.32}));const w=new L(new Ht(.32,0),ue("#64748b",.8,.1));w.position.set(-.26,-.2,.34),c.add(w);break}case"crossbow_bastion":{r=new ae;const _=new L(new Te(.65,.78,.9,8),E);_.position.y=.45;const w=new L(new Te(.72,.72,.16,8),x);w.position.y=.92,r.add(_,w),g=new ae,g.position.y=1.05;const R=new L(new Me(.2,.16,.95),E),D=new L(new Me(1.05,.08,.14),y);D.position.z=.32,g.add(R,D),r.add(g);break}case"sun_obelisk":{r=new ae;const _=new L(new Me(1.3,.3,1.3),x);_.position.y=.15;const w=new L(new Te(.22,.48,1.85,4),ue("#9a3412",.5,.3));w.position.y=1.22,w.rotation.y=Math.PI/4,r.add(_,w);const R=new L(new Yt(.3,0),ue("#fef08a",.1,.2,"#f97316",1.25));R.position.y=2.42,r.add(R),v=R;break}case"siege_mortar":{r=new ae;const _=new L(new Te(.82,.9,.32,10),E);_.position.y=.16,r.add(_),g=new ae,g.position.y=.34;const w=new L(new Me(.62,.32,.72),x);w.position.y=.16;const R=new L(new Te(.28,.22,.92,12),x);R.position.set(0,.52,.12),R.rotation.x=.62;const D=new L(new Tt(.28,.045,8,16),P);D.position.set(0,.88,.38),D.rotation.x=.62-Math.PI/2,g.add(w,R,D),r.add(g);break}case"ember_hive":{r=new ae;const _=new L(new at(.75,12,10,0,Math.PI*2,0,Math.PI*.65),ue("#7f1d1d",.45,.6));_.position.y=.1;const w=new L(new Te(.22,.28,.55,10),P);w.position.y=.85;const R=new L(new at(.32,10,10),ue("#fef08a",.1,.1,"#f97316",1.2));R.position.set(0,.35,.46),r.add(_,w,R),v=R;break}case"ember_bug":{r=new ae;const _=new L(new at(.22,10,10),ue("#fde047",.1,.1,"#f97316",1.25));_.position.y=.24,r.add(_),v=_;break}case"meteor_rain":{r=new ae;const _=new L(new Ht(.52,0),ue("#7f1d1d",.4,.2,"#ea580c",.9));_.position.set(0,.85,0);const w=new L(new Tt(.72,.06,8,24),ue("#fde047",.1,.1,"#f97316",1.2));w.position.set(0,.85,0),w.rotation.set(.8,.4,0),r.add(_,w);break}case"lightning_strike":{r=new ae;const _=ue("#e0f2fe",.1,.1,"#38bdf8",1.4),w=new L(new et(.24,.9,4),_);w.position.set(.1,1.15,0),w.rotation.z=.28;const R=new L(new et(.2,.95,4),_);R.position.set(-.08,.55,0),R.rotation.z=-.25,R.rotation.x=Math.PI,r.add(w,R);break}case"chrono_rage_seal":{r=new ae;const _=ue("#f472b6",.15,.4,"#d946ef",1.1),w=new L(new Tt(.68,.055,8,28),_);w.position.y=.8,w.rotation.x=.55;const R=new L(new Tt(.5,.045,8,24),P);R.position.y=.8,R.rotation.y=.75;const D=new L(new Yt(.24,0),_);D.position.y=.8,r.add(w,R,D);break}case"glacial_prison":{r=new ae;const _=ue("#bae6fd",.1,.25,"#22d3ee",.95);for(const[w,R,D,F]of[[0,0,1.35,0],[-.35,.2,.95,.28],[.36,.15,1,-.26],[.1,-.32,.88,.15]]){const B=new L(new et(.22,D,5),_);B.position.set(w,D*.5,R),B.rotation.z=F,r.add(B)}break}default:{({body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f}=_t(n,{}));break}}const T=s==="meteor_rain"||s==="lightning_strike"||s==="chrono_rage_seal"||s==="glacial_prison"?1:s==="crossbow_bastion"||s==="sun_obelisk"||s==="siege_mortar"||s==="ember_hive"?1.18:1.38;return r.scale.multiplyScalar(T),r.position.y=M,i.add(r),{root:i,body:r,head:o,leftArm:l,rightArm:c,leftLeg:d,rightLeg:f,leftWing:h,rightWing:u,turret:g,propellerOrCore:v,shieldMesh:m,auraMesh:p,teamRing:a,materials:Jl(i),baseY:M,baseBodyScale:r.scale.x}}class Gm{scene;camera;renderer;raycastPlane;arenaGroup;riverMesh=null;riverTexture=null;animatedProps=[];ambientParticles=null;deployOverlayGroup;southZoneMesh;leftPocketMesh;rightPocketMesh;cursorRingMesh;rangeCircleMesh;ghostGroup;ghostCardId=null;currentArena=An[0];constructor(e){this.scene=new Bl,this.camera=new Gt(42,16/9,.5,160),this.camera.position.set(0,34.5,22.8),this.camera.lookAt(0,0,.1),this.renderer=new Ol({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ll,this.renderer.toneMapping=Sr,this.renderer.toneMappingExposure=1.08,e.appendChild(this.renderer.domElement),this.raycastPlane=new Hn(new k(0,1,0),0),this.arenaGroup=new ae,this.scene.add(this.arenaGroup),this.deployOverlayGroup=new ae,this.deployOverlayGroup.visible=!1,this.scene.add(this.deployOverlayGroup);const t=new ut({color:3718648,transparent:!0,opacity:.16,depthWrite:!1}),n=on-(gt+.5);this.southZoneMesh=new L(new Qt((Kt-.6)*2,n),t),this.southZoneMesh.rotation.x=-Math.PI/2,this.southZoneMesh.position.set(0,.04,gt+.5+n*.5-.3),this.deployOverlayGroup.add(this.southZoneMesh);const i=Kt-.6,a=5.4-(gt+.5);this.leftPocketMesh=new L(new Qt(i,a),t),this.leftPocketMesh.rotation.x=-Math.PI/2,this.leftPocketMesh.position.set(-i*.5,.04,-3.625),this.deployOverlayGroup.add(this.leftPocketMesh),this.rightPocketMesh=new L(new Qt(i,a),t),this.rightPocketMesh.rotation.x=-Math.PI/2,this.rightPocketMesh.position.set(i*.5,.04,-3.625),this.deployOverlayGroup.add(this.rightPocketMesh);const r=Zl("#38bdf8");this.cursorRingMesh=new L(new Qt(2,2),new ut({map:r,transparent:!0,opacity:.9,depthWrite:!1})),this.cursorRingMesh.rotation.x=-Math.PI/2,this.cursorRingMesh.position.y=.07,this.deployOverlayGroup.add(this.cursorRingMesh),this.rangeCircleMesh=new L(new Wn(.96,1,48),new ut({color:16707722,transparent:!0,opacity:.45,side:It,depthWrite:!1})),this.rangeCircleMesh.rotation.x=-Math.PI/2,this.rangeCircleMesh.position.y=.06,this.deployOverlayGroup.add(this.rangeCircleMesh),this.ghostGroup=new ae,this.deployOverlayGroup.add(this.ghostGroup),this.loadArena(0),this.resize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight)}setShadowQuality(e){this.renderer.shadowMap.enabled=!0,this.renderer.setPixelRatio(e==="high"?Math.min(window.devicePixelRatio,2):1.25)}resize(e,t){const n=Math.max(320,e),i=Math.max(240,t),a=n/i;this.camera.aspect=a;const r=16/9;this.camera.fov=a<r?42*(r/Math.max(1.1,a))*.92:42,this.camera.fov=Math.min(56,Math.max(40,this.camera.fov)),this.camera.updateProjectionMatrix(),this.renderer.setSize(n,i)}loadArena(e){const t=An[e]||An[0];for(this.currentArena=t;this.arenaGroup.children.length>0;)this.arenaGroup.remove(this.arenaGroup.children[0]);this.animatedProps=[],this.ambientParticles=null,this.scene.background=new Oe(t.fogColor),this.scene.fog=new kr(t.fogColor,.0042);const n=new _m(t.ambientColor,"#2e5929",t.ambientIntensity);this.arenaGroup.add(n);const i=new xr(t.sunColor,t.sunIntensity);i.position.set(14,28,12),i.castShadow=!0,i.shadow.mapSize.width=2048,i.shadow.mapSize.height=2048,i.shadow.camera.near=4,i.shadow.camera.far=75,i.shadow.camera.left=-28,i.shadow.camera.right=28,i.shadow.camera.top=26,i.shadow.camera.bottom=-26,i.shadow.bias=-5e-4,this.arenaGroup.add(i);const a=Om(),r=new dt({map:a,roughness:.88,metalness:.02}),o=170,l=75,c=new L(new Me(o,1.32,l),r);c.position.set(0,-.69,gt+l*.5),c.receiveShadow=!0,this.arenaGroup.add(c);const d=new L(new Me(o,1.32,l),r);d.position.set(0,-.69,-38.85),d.receiveShadow=!0,this.arenaGroup.add(d);const f=new dt({map:Bs("#9ca3af","#4b5563"),roughness:.8});for(const E of[-1,1]){const C=new L(new Me(o,.35,.38),f);C.position.set(0,-.14,E*(gt+.12)),C.receiveShadow=!0,this.arenaGroup.add(C)}const h=t.index===0?"emerald":t.index===1?"obsidian":"glacial",u=Fm(h),g=on-gt,v=new Me(Kt*2,1.4,g),m=new dt({map:u,roughness:.85,metalness:.05}),p=new L(v,m);p.position.set(0,-.7,gt+g*.5),p.receiveShadow=!0,this.arenaGroup.add(p);const M=new L(v,m);M.position.set(0,-.7,-8.175),M.receiveShadow=!0,this.arenaGroup.add(M),this.riverTexture=Hm(t.riverType),this.riverTexture.repeat.set(14,1);const y=new dt({map:this.riverTexture,roughness:t.riverType==="molten_lava"?.35:.15,metalness:.2,emissive:t.riverType==="molten_lava"?new Oe("#ea580c"):t.riverType==="aurora_ice"?new Oe("#0284c7"):new Oe("#0d9488"),emissiveIntensity:t.riverType==="molten_lava"?.75:.35});if(this.riverMesh=new L(new Qt(o,gt*2+.2),y),this.riverMesh.rotation.x=-Math.PI/2,this.riverMesh.position.y=-.32,this.arenaGroup.add(this.riverMesh),t.index===1){const E=new Kl("#ff7a29",2.4,34);E.position.set(0,4.5,0),this.arenaGroup.add(E)}const x=Bm(t.pathColor),P=new dt({map:x,roughness:.8});for(const E of[kt,Ut]){for(const C of[-1,1]){const I=new L(new Qt(2.1,g-2.2),P);I.rotation.x=-Math.PI/2,I.position.set(E,.015,C*(gt+(g-1.6)*.5)),I.receiveShadow=!0,this.arenaGroup.add(I)}for(const C of[-1,1]){const I=new L(new Qt(1.7,5.8),P);I.rotation.x=-Math.PI/2,I.rotation.z=C*(E<0?-.78:.78),I.position.set(E*.5,.014,C*11.1),I.receiveShadow=!0,this.arenaGroup.add(I)}}this.buildBridges(t),this.buildPerimeterAndThemeProps(t)}buildBridges(e){const t=e.index===0?"#d6d3d1":e.index===1?"#44403c":"#bae6fd",n=e.index===0?"#a8a29e":e.index===1?"#b45309":"#38bdf8",i=new dt({map:Bs(t,"#57534e"),roughness:.65,metalness:e.index===1?.5:.15}),a=new dt({color:n,roughness:.4,metalness:.45}),r=new dt({color:e.accentColor,emissive:e.accentColor,emissiveIntensity:1.1});for(const o of[kt,Ut]){const l=new ae;l.position.set(o,0,0);const c=new L(new Me(At*2,.36,gt*2+.9),i);c.position.y=-.1,c.castShadow=!0,c.receiveShadow=!0,l.add(c);for(const d of[-1,1]){const f=new L(new Me(.18,.34,gt*2+.8),a);f.position.set(d*(At-.08),.2,0),f.castShadow=!0,l.add(f);for(const h of[-1,1]){const u=new L(new Me(.32,.65,.32),a);u.position.set(d*(At-.05),.32,h*(gt+.32)),u.castShadow=!0,l.add(u);const g=new L(new Yt(.13,0),r);g.position.set(d*(At-.05),.78,h*(gt+.32)),l.add(g),this.animatedProps.push({obj:g,type:"bob",speed:2.5})}}this.arenaGroup.add(l)}}buildPerimeterAndThemeProps(e){const t=e.index===0?"#cbd5e1":e.index===1?"#292524":"#93c5fd",n=new dt({map:Bs(t,"#475569"),roughness:.75});for(const u of[-1,1]){for(const v of[-1,1]){const m=new L(new Me(.9,1.1,12.6),n);m.position.set(u*(Kt+.45),.4,v*8.4),m.castShadow=!0,m.receiveShadow=!0,this.arenaGroup.add(m)}const g=new L(new Me(Kt*2+1.8,1.35,.9),n);g.position.set(0,.5,u*(on+.45)),g.castShadow=!0,g.receiveShadow=!0,this.arenaGroup.add(g)}const i=new dt({color:"#3b7a34",roughness:.9}),a=new dt({color:"#228b22",roughness:.8}),r=new dt({color:"#78716c",roughness:.85}),o=[[-17.5,-13.5,4.2],[-20,12.8,4.8],[18,-13,4.5],[19.5,13.5,4.6],[-16.2,6.2,2.8],[16.5,-6.5,3]];for(const[u,g,v]of o){const m=new L(new at(v,14,10,0,Math.PI*2,0,Math.PI*.45),i);m.scale.set(1.2,.42,1.1),m.position.set(u,-.1,g),m.receiveShadow=!0,this.arenaGroup.add(m)}const l=[[-10.6,-13.6],[10.6,-13.6],[-10.6,13.6],[10.6,13.6],[-13.4,-7.8],[13.4,-7.8],[-13.4,7.8],[13.4,7.8],[-15.2,-3.2],[15.2,3.2],[-14.8,11.4],[14.8,-11.4]];for(let u=0;u<l.length;u++){const[g,v]=l[u];if(u%2===0){const m=new L(new Ht(.65+u%3*.2,0),r);m.scale.set(1.2,.75,1),m.position.set(g,.25,v),m.castShadow=!0,m.receiveShadow=!0,this.arenaGroup.add(m)}else{const m=new L(new Ht(.62,1),a);m.scale.set(1.25,.85,1.25),m.position.set(g,.35,v),m.castShadow=!0,this.arenaGroup.add(m)}}if(e.index===0){const u=new dt({color:"#78350f",roughness:.85}),g=new dt({color:"#15803d",roughness:.7}),v=new dt({color:"#2dd4bf",emissive:"#14b8a6",emissiveIntensity:.8}),m=[[-11.4,-10.2],[-12.2,-4.5],[-11.2,5.5],[-11.8,11.2],[11.4,-10.5],[12,-4.2],[11.6,5.2],[11.3,11.5],[-15.8,-9.2],[-16.4,8.8],[15.8,-8.8],[16.2,9.4],[-14.2,-15.5],[14.2,-15.5],[-14.2,15.5],[14.2,15.5]];for(const[p,M]of m){const y=new ae;y.position.set(p,0,M);const x=new L(new Te(.22,.32,1.3,7),u);x.position.y=.65;const P=new L(new et(1.15,1.8,7),g);P.position.y=1.8;const E=new L(new et(.88,1.5,7),g);E.position.y=2.75,P.castShadow=!0,E.castShadow=!0,y.add(x,P,E),this.arenaGroup.add(y),this.animatedProps.push({obj:y,type:"sway",speed:1.4})}for(const p of[-11.2,11.2]){const M=new L(new Yt(.75,0),v);M.position.set(p,2.2,0),this.arenaGroup.add(M),this.animatedProps.push({obj:M,type:"spin",speed:.9})}}else if(e.index===1){const u=new dt({color:"#44403c",roughness:.35,metalness:.85}),g=new dt({color:"#fb923c",emissive:"#ea580c",emissiveIntensity:1.2});for(const v of[-11.5,11.5]){for(const M of[-6.5,6.5]){const y=new ae;y.position.set(v,1.6,M);const x=new L(new Tt(1.25,.24,8,16),u);y.add(x);for(let P=0;P<8;P++){const E=new L(new Me(.35,.45,.35),u),C=P/8*Math.PI*2;E.position.set(Math.cos(C)*1.45,Math.sin(C)*1.45,0),E.rotation.z=C,y.add(E)}y.rotation.y=Math.PI/2,this.arenaGroup.add(y),this.animatedProps.push({obj:y,type:"spin",speed:v>0?.65:-.65})}const m=new L(new Te(.85,.5,1.6,8),u);m.position.set(v,.8,0);const p=new L(new Ht(.65,0),g);p.position.set(v,1.9,0),this.arenaGroup.add(m,p),this.animatedProps.push({obj:p,type:"bob",speed:3.2})}}else{const u=new dt({color:"#bae6fd",roughness:.12,metalness:.25,emissive:"#0284c7",emissiveIntensity:.55}),g=new dt({color:"#fcd34d",roughness:.25,metalness:.85}),v=[[-11.4,-10.5],[-11.8,-3.5],[-11.4,4.2],[-11.2,11],[11.4,-10.5],[11.8,-3.5],[11.4,4.2],[11.2,11]];for(const[m,p]of v){const M=new L(new et(.85,3.6,5),u);M.position.set(m,1.8,p),M.rotation.y=m+p,M.castShadow=!0,this.arenaGroup.add(M)}for(const m of[-12,12]){const p=new L(new Tt(1.6,.08,8,32),g);p.position.set(m,2.8,0),this.arenaGroup.add(p),this.animatedProps.push({obj:p,type:"spin",speed:1.1})}}const c=90,d=new Float32Array(c*3);for(let u=0;u<c;u++)d[u*3]=(Math.random()-.5)*28,d[u*3+1]=.5+Math.random()*8,d[u*3+2]=(Math.random()-.5)*34;const f=new zt;f.setAttribute("position",new hn(d,3));const h=new Hl({color:e.index===0?11006928:e.index===1?16486972:16777215,size:.22,transparent:!0,opacity:.7});this.ambientParticles=new im(f,h),this.arenaGroup.add(this.ambientParticles)}updatePlacementPreview(e,t,n,i,a,r){if(!e||!qe[e]){this.deployOverlayGroup.visible=!1,this.ghostCardId=null;return}const o=qe[e];this.deployOverlayGroup.visible=!0;const l=o.type==="spell";this.southZoneMesh.visible=!l,this.leftPocketMesh.visible=!l&&a,this.rightPocketMesh.visible=!l&&r;const c=l?o.spellRadius||2.5:Math.max(.85,(o.spawnSpread||.6)+.35);if(this.cursorRingMesh.scale.set(c*2,c*2,1),this.cursorRingMesh.position.set(t,.08,n),this.cursorRingMesh.material.color.setHex(i?l?16436245:3718648:15680580),!l&&o.range>=2.5?(this.rangeCircleMesh.visible=!0,this.rangeCircleMesh.scale.set(o.range,o.range,1),this.rangeCircleMesh.position.set(t,.07,n)):this.rangeCircleMesh.visible=!1,l)this.ghostGroup.visible=!1;else{if(this.ghostCardId!==e){for(;this.ghostGroup.children.length>0;)this.ghostGroup.remove(this.ghostGroup.children[0]);this.ghostCardId=e;const f=Math.min(o.spawnCount,6);for(let h=0;h<f;h++){const u=ts(e,"player",!1);if(f>1){const g=h/f*Math.PI*2,v=o.spawnSpread||.8;u.root.position.set(Math.cos(g)*v,0,Math.sin(g)*v)}u.root.rotation.y=Math.PI;for(const g of u.materials)g.transparent=!0,g.opacity=.62;this.ghostGroup.add(u.root)}}this.ghostGroup.visible=!0,this.ghostGroup.position.set(t,0,n),this.ghostGroup.traverse(f=>{f instanceof L&&f.material instanceof dt&&(f.material.emissive.setHex(i?959977:15680580),f.material.emissiveIntensity=.45)})}}screenToWorld(e,t){const n=this.renderer.domElement.getBoundingClientRect();if(n.width===0||n.height===0)return null;const i=(e-n.left)/n.width*2-1,a=-((t-n.top)/n.height)*2+1,r=new bm;r.setFromCamera(new fe(i,a),this.camera);const o=new k;return r.ray.intersectPlane(this.raycastPlane,o)?{x:o.x,z:o.z}:null}worldToScreen(e,t,n){const i=new k(e,t,n);i.project(this.camera);const a=this.renderer.domElement.getBoundingClientRect();return{x:(i.x*.5+.5)*a.width,y:(-i.y*.5+.5)*a.height,visible:i.z<1}}updateEnvironment(e,t){this.riverTexture&&(this.riverTexture.offset.x=(this.riverTexture.offset.x+e*.14)%1),this.deployOverlayGroup.visible&&(this.cursorRingMesh.rotation.z+=e*1.1);for(const n of this.animatedProps)n.type==="spin"?(n.obj.rotation.y+=e*n.speed,n.obj.rotation.x+=e*n.speed*.35):n.type==="bob"?n.obj.position.y+=Math.sin(t*n.speed)*e*.25:n.type==="sway"&&(n.obj.rotation.z=Math.sin(t*n.speed+n.obj.position.x)*.035);if(this.ambientParticles){const n=this.ambientParticles.geometry.getAttribute("position"),i=this.currentArena.index===2?-1.2:.85;for(let a=0;a<n.count;a++){let r=n.getY(a)+i*e;r>9&&(r=.5),r<.3&&(r=8.5),n.setY(a,r)}n.needsUpdate=!0}}render(){this.renderer.render(this.scene,this.camera)}}const Ti=new Map;function ec(){if(Ti.size>=ln.length)return Ti;const s=240,e=240,t=document.createElement("canvas");t.width=s,t.height=e;let n=null;try{n=new Ol({canvas:t,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),n.setSize(s,e),n.toneMapping=Sr,n.toneMappingExposure=1.28}catch{n=null}const i=document.createElement("canvas");i.width=s,i.height=e;const a=i.getContext("2d"),r=new Bl,o=new Gt(38,s/e,.1,40),l=new xr(16776171,2.5);l.position.set(4,6,5);const c=new xr(9684477,1.35);c.position.set(-4,3,3);const d=new Kl(16777215,2.8,15);d.position.set(-1,4,-4);const f=new Mm(16777215,1);r.add(l,c,d,f);for(const h of ln){if(Vm(a,h,s,e),n){const u=new ae;r.add(u),d.color.set(h.visualTheme.glow);const g=ts(h.id,"player",!1);g.body.position.y=0;const v=h.isFlying||h.id==="aether_lancer"?.72:h.type==="building"?.62:.48;if(h.spawnCount>=2&&h.spawnCount<=4){g.root.position.set(-.24,0,.22),g.root.rotation.y=v,u.add(g.root);const P=ts(h.id,"player",!1);P.body.position.y=0,P.root.position.set(.32,.04,-.26),P.root.rotation.y=v-.35,P.root.scale.setScalar(.86),u.add(P.root)}else if(h.spawnCount>=8)for(const[P,E,C]of[[0,.24,1],[-.36,-.18,.88],[.36,-.18,.88]]){const I=ts(h.id,"player",!1);I.body.position.y=0,I.root.position.set(P,0,E),I.root.rotation.y=v,I.root.scale.setScalar(C),u.add(I.root)}else g.root.rotation.y=v,u.add(g.root);const m=new zi().setFromObject(u),p=new k,M=new k;m.getCenter(p),m.getSize(M);const y=Math.max(M.x*.95,M.y*1.15,M.z*.95,.95),x=y*2.05;o.position.set(p.x+x*.46,p.y+y*.36,p.z+x*.92),o.lookAt(p.x,p.y+y*.05,p.z),n.clear(),n.render(r,o),a.drawImage(t,0,0),r.remove(u)}Wm(a,h,s,e),Ti.set(h.id,i.toDataURL("image/png"))}return n&&n.dispose(),Ti}function Vm(s,e,t,n){s.clearRect(0,0,t,n);const i=s.createRadialGradient(t*.5,n*.46,14,t*.5,n*.5,t*.78);i.addColorStop(0,e.visualTheme.glow),i.addColorStop(.52,e.visualTheme.primary),i.addColorStop(1,"#090f1d"),s.fillStyle=i,s.fillRect(0,0,t,n),s.save(),s.translate(t*.5,n*.48),s.strokeStyle=`${e.visualTheme.accent}55`,s.lineWidth=2.2,s.beginPath(),s.arc(0,0,t*.35,0,Math.PI*2),s.stroke(),s.strokeStyle=`${e.visualTheme.secondary}33`,s.lineWidth=1.4,s.beginPath(),s.arc(0,0,t*.27,0,Math.PI*2),s.stroke();for(let a=0;a<8;a++){const r=a/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(r)*t*.27,Math.sin(r)*t*.27),s.lineTo(Math.cos(r)*t*.41,Math.sin(r)*t*.41),s.stroke()}s.restore()}function Wm(s,e,t,n){const i=s.createLinearGradient(0,n*.74,0,n);i.addColorStop(0,"rgba(9, 13, 22, 0)"),i.addColorStop(1,"rgba(9, 13, 22, 0.72)"),s.fillStyle=i,s.fillRect(0,n*.74,t,n*.26),s.fillStyle=`${e.visualTheme.secondary}99`;for(let a=0;a<6;a++){const r=26+a*39%(t-52),o=24+a*49%(n-76);s.beginPath(),s.arc(r,o,1.8,0,Math.PI*2),s.fill()}}function ji(s){return Ti.size===0&&ec(),Ti.get(s)||""}class Xm{group;projectileMeshes=new Map;zoneMeshes=new Map;laserLines=new Map;bursts=[];rings=[];bolts=[];constructor(e){this.group=new ae,e.add(this.group)}clearAll(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.projectileMeshes.clear(),this.zoneMeshes.clear(),this.laserLines.clear(),this.bursts=[],this.rings=[],this.bolts=[]}handleBattleEvents(e){for(const t of e)t.type==="deploy"?this.spawnRing(t.x,.08,t.z,t.team==="player"?3718648:16007006,1.5,.45):t.type==="explosion"?(this.spawnExplosion(t.x,t.y,t.z,t.color||"#fb923c",t.radius||1.8,16),this.spawnRing(t.x,.1,t.z,new Oe(t.color||"#fb923c").getHex(),(t.radius||1.8)*1.15,.42)):t.type==="tower_destroyed"?(this.spawnExplosion(t.x,1.2,t.z,"#f97316",3.4,34),this.spawnRing(t.x,.12,t.z,16436245,4.2,.7)):t.type==="heal_pulse"?this.spawnRing(t.x,.12,t.z,4906624,t.radius||2.2,.55):t.type==="spell_cast"?t.cardId==="lightning_strike"?(this.spawnLightning(t.x,t.z),this.spawnRing(t.x,.1,t.z,3718648,t.radius||2.2,.4)):t.cardId==="glacial_prison"&&(this.spawnRing(t.x,.1,t.z,2282478,t.radius||2.8,.6),this.spawnExplosion(t.x,.6,t.z,"#67e8f9",2.4,18)):t.type==="kill"&&this.spawnExplosion(t.x,.6,t.z,t.team==="player"?"#60a5fa":"#fb7185",.9,8)}spawnRing(e,t,n,i,a,r){const o=new Wn(.7,1,32);o.rotateX(-Math.PI/2);const l=new ut({color:i,transparent:!0,opacity:.85,side:It,depthWrite:!1}),c=new L(o,l);c.position.set(e,t,n),c.scale.setScalar(.2),this.group.add(c),this.rings.push({mesh:c,age:0,maxAge:r,maxScale:a})}spawnExplosion(e,t,n,i,a,r){const o=new Oe(i),l=[],c=new Ht(.14,0);for(let d=0;d<r;d++){const f=new ut({color:o,transparent:!0,opacity:.95}),h=new L(c,f);h.position.set(e,t,n);const u=Math.random()*Math.PI*2,g=(.8+Math.random()*1.6)*a;this.group.add(h),l.push({mesh:h,vx:Math.cos(u)*g,vy:2.2+Math.random()*4.2,vz:Math.sin(u)*g,rotSpeed:(Math.random()-.5)*12})}this.bursts.push({meshes:l,age:0,maxAge:.55})}spawnLightning(e,t){const n=new ut({color:14742270,transparent:!0,opacity:.95}),i=new L(new Te(.08,.28,12,6),n);i.position.set(e,6,t),this.group.add(i),this.bolts.push({line:i,age:0,maxAge:.26})}createProjectileVisual(e){const t=new ae;switch(e.type){case"arrow":{const n=new L(new Te(.03,.03,.65,6),new ut({color:3462041}));n.rotation.x=Math.PI/2,t.add(n);break}case"bullet":{const n=new L(new Te(.04,.04,.8,6),new ut({color:8246268}));n.rotation.x=Math.PI/2,t.add(n);break}case"frost":{const n=new L(new Yt(.22,0),new ut({color:3718648}));t.add(n);break}case"fireball":case"meteor":{const n=e.type==="meteor"?.62:.26,i=new L(new at(n,10,10),new ut({color:16707722})),a=new L(new at(n*1.35,10,10),new ut({color:16347926,transparent:!0,opacity:.65}));t.add(i,a);break}case"emerald_fire":{const n=new L(new at(.24,8,8),new ut({color:3462041}));t.add(n);break}case"boulder":{const n=new L(new Ht(.45,0),new dt({color:"#64748b",roughness:.8}));t.add(n);break}case"cannon":case"mortar":case"bomb":{const n=new L(new at(.26,10,10),new dt({color:"#1e293b",metalness:.8,roughness:.3}));t.add(n);break}case"holy":{const n=new L(new at(.2,8,8),new ut({color:16707722}));t.add(n);break}case"sonic":{const n=new L(new Tt(.22,.045,6,14),new ut({color:16020150}));t.add(n);break}default:{const n=e.team==="player"?3718648:16478597,i=new L(new Yt(e.type==="king_bolt"?.28:.18,0),new ut({color:n}));t.add(i);break}}return t}syncSimulation(e,t,n,i){const a=new Set;for(const c of t){if(c.done)continue;a.add(c.uid);let d=this.projectileMeshes.get(c.uid);d||(d=this.createProjectileVisual(c),this.projectileMeshes.set(c.uid,d),this.group.add(d)),d.position.set(c.x,c.y,c.z),c.isRollingBoulder?d.rotation.x+=i*12:d.lookAt(c.targetX,c.targetY,c.targetZ)}for(const[c,d]of this.projectileMeshes.entries())a.has(c)||(this.group.remove(d),this.projectileMeshes.delete(c));const r=new Set;for(const c of n){r.add(c.uid);let d=this.zoneMeshes.get(c.uid);if(!d){d=new ae;const f=c.type==="haste_dome"?"#d946ef":"#22d3ee",h=new L(new Qt(c.radius*2,c.radius*2),new ut({map:Zl(f),transparent:!0,opacity:.72,depthWrite:!1}));if(h.rotation.x=-Math.PI/2,h.position.y=.06,d.add(h),c.type==="freeze_zone")for(let u=0;u<7;u++){const g=u/7*Math.PI*2,v=new L(new et(.18,.75,5),new ut({color:6809849,transparent:!0,opacity:.65}));v.position.set(Math.cos(g)*(c.radius*.78),.37,Math.sin(g)*(c.radius*.78)),d.add(v)}d.position.set(c.x,0,c.z),this.zoneMeshes.set(c.uid,d),this.group.add(d)}d.children[0].rotation.z+=i*(c.type==="haste_dome"?1.4:.25)}for(const[c,d]of this.zoneMeshes.entries())r.has(c)||(this.group.remove(d),this.zoneMeshes.delete(c));const o=new Map;for(const c of e)o.set(c.uid,c);const l=new Set;for(const c of e)if(!c.dead&&c.specialAbility==="ramp_laser"&&c.rampTargetUid&&c.freezeTimer<=0&&c.stunTimer<=0){const d=o.get(c.rampTargetUid);if(d&&!d.dead){l.add(c.uid);let f=this.laserLines.get(c.uid);if(!f){const M=new Te(.06,.06,1,8);M.rotateX(Math.PI/2);const y=new ut({color:16436245});f=new L(M,y),this.laserLines.set(c.uid,f),this.group.add(f)}const h=new k(c.x,2.42,c.z),u=new k(d.x,d.isFlying?1.8:.85,d.z),g=h.distanceTo(u),v=h.clone().add(u).multiplyScalar(.5);f.position.copy(v),f.lookAt(u);const m=1+Math.min(3.2,c.rampDuration*.9);f.scale.set(m,m,g),f.material.color.setHex(c.rampDuration>2.2?15680580:c.rampDuration>1?16347926:16436245)}}for(const[c,d]of this.laserLines.entries())l.has(c)||(this.group.remove(d),this.laserLines.delete(c));for(let c=this.bursts.length-1;c>=0;c--){const d=this.bursts[c];d.age+=i;const f=1-d.age/d.maxAge;if(f<=0){for(const h of d.meshes)this.group.remove(h.mesh);this.bursts.splice(c,1);continue}for(const h of d.meshes)h.vy-=12*i,h.mesh.position.x+=h.vx*i,h.mesh.position.y=Math.max(.05,h.mesh.position.y+h.vy*i),h.mesh.position.z+=h.vz*i,h.mesh.rotation.x+=h.rotSpeed*i,h.mesh.scale.setScalar(f),h.mesh.material.opacity=f}for(let c=this.rings.length-1;c>=0;c--){const d=this.rings[c];d.age+=i;const f=d.age/d.maxAge;if(f>=1){this.group.remove(d.mesh),this.rings.splice(c,1);continue}d.mesh.scale.setScalar(.2+f*(d.maxScale-.2)),d.mesh.material.opacity=(1-f)*.85}for(let c=this.bolts.length-1;c>=0;c--){const d=this.bolts[c];d.age+=i;const f=d.age/d.maxAge;if(f>=1){this.group.remove(d.line),this.bolts.splice(c,1);continue}d.line.material.opacity=1-f,d.line.scale.set(1-f*.6,1,1-f*.6)}}}const $m=180,Km=90;function Ym(s){const e=[...s];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}class qm{entities=[];projectiles=[];zones=[];events=[];playerDeck;enemyDeck;playerCardLevels;enemyCardLevels;phase="normal";timeRemaining=$m;totalElapsed=0;playerCrowns=0;enemyCrowns=0;winner=null;winReason="";arenaIndex;difficulty;practiceMode;revealedPlayerCards=new Set;nextUid=1;healAuraTick=0;constructor(e){this.arenaIndex=e.arenaIndex,this.difficulty=e.difficulty,this.practiceMode=e.practiceMode,this.playerCardLevels={...e.playerCardLevels},this.enemyCardLevels={...e.enemyCardLevels},this.playerDeck=this.createDeckRuntime(e.playerDeckIds),this.enemyDeck=this.createDeckRuntime(e.enemyDeckIds),this.spawnInitialTowers()}createDeckRuntime(e){const t=Ym(e);return{aether:5,hand:t.slice(0,4),drawQueue:t.slice(4),cardsPlayed:0,aetherSpent:0,damageDealtToTowers:0,damageDealtTotal:0,unitsLost:0,unitsKilled:0,cardPlayCounts:{},cardDamageTotals:{}}}avgDeckLevel(e,t){const n=[...t.hand,...t.drawQueue];if(n.length===0)return 1;const i=n.reduce((a,r)=>a+(e[r]||1),0);return Math.max(1,Math.round(i/n.length))}spawnInitialTowers(){const e=this.avgDeckLevel(this.playerCardLevels,this.playerDeck),t=this.avgDeckLevel(this.enemyCardLevels,this.enemyDeck);for(const n of["player","enemy"]){const i=n==="player"?e:t,a=En(i),r=Yl[n],o=n==="player"?Math.PI:0;for(const c of["left","right"]){const d=Math.round(2350*a);this.entities.push(this.makeBaseEntity({cardId:"sentinel_tower",name:c==="left"?"Sol Muhafız Kulesi":"Sağ Muhafız Kulesi",team:n,level:i,isTower:!0,isKingTower:!1,towerSide:c,towerAwake:!0,isBuilding:!0,isFlying:!1,x:r[c].x,z:r[c].z,facing:o,radius:1.15,mass:1e3,hp:d,shieldHp:0,damage:Math.round(86*a),attackInterval:.85,baseMoveSpeed:0,range:7.4,minRange:0,splashRadius:0,targetPref:"air_ground",specialAbility:"none",projectileType:"arrow",projectileSpeed:19}))}const l=Math.round(3900*a);this.entities.push(this.makeBaseEntity({cardId:"citadel_king",name:"Ana Üs",team:n,level:i,isTower:!0,isKingTower:!0,towerSide:"center",towerAwake:!1,isBuilding:!0,isFlying:!1,x:r.king.x,z:r.king.z,facing:o,radius:1.48,mass:1e3,hp:l,shieldHp:0,damage:Math.round(115*a),attackInterval:1,baseMoveSpeed:0,range:7.6,minRange:0,splashRadius:.75,targetPref:"air_ground",specialAbility:"none",projectileType:"cannon",projectileSpeed:18}))}}makeBaseEntity(e){return{uid:this.nextUid++,cardId:e.cardId,name:e.name,team:e.team,level:e.level,isTower:e.isTower,isKingTower:e.isKingTower,towerSide:e.towerSide,towerAwake:e.towerAwake,isBuilding:e.isBuilding,isFlying:e.isFlying,isEgg:e.isEgg,isBomb:e.isBomb,x:e.x,z:e.z,y:e.isFlying?1.8:0,vx:0,vz:0,facing:e.facing,radius:e.radius,mass:e.mass,hp:e.hp,maxHp:e.hp,shieldHp:e.shieldHp,maxShieldHp:e.shieldHp,damage:e.damage,attackInterval:e.attackInterval,baseMoveSpeed:e.baseMoveSpeed,range:e.range,minRange:e.minRange,splashRadius:e.splashRadius,targetPref:e.targetPref,specialAbility:e.specialAbility,projectileType:e.projectileType,projectileSpeed:e.projectileSpeed,attackCooldown:.25,windupTimer:0,pendingTargetUid:null,targetUid:null,retargetTimer:0,firstHitGuardActive:e.specialAbility==="first_hit_guard",shadowBlinkReady:e.specialAbility==="shadow_blink",chargeRunTime:0,isCharged:!1,leapCooldown:1,isLeaping:!1,leapStartX:e.x,leapStartZ:e.z,leapTargetX:e.x,leapTargetZ:e.z,leapProgress:0,phoenixRebornUsed:!!e.phoenixRebornUsed,summonTimer:e.specialAbility==="necro_summon"?1.2:e.specialAbility==="ember_spawner"?1:0,rampTargetUid:null,rampDuration:0,lifetimeRemaining:e.lifetime||0,maxLifetime:e.lifetime||0,stunTimer:0,freezeTimer:0,slowTimer:0,hasteTimer:0,bardAuraTimer:0,hitFlashTimer:0,animState:"idle",animTime:Math.random()*2,attackAnimProgress:0,dead:!1,deathTimer:0}}isTowerDown(e,t){return!this.entities.some(n=>!n.dead&&n.isTower&&n.team===e&&n.towerSide===t)}getExistingBuildings(){return this.entities.filter(e=>!e.dead&&(e.isTower||e.isBuilding)).map(e=>({x:e.x,z:e.z,radius:e.radius}))}canDeployCard(e,t,n,i){if(this.phase==="ended")return!1;const a=qe[t];if(!a)return!1;const r=e==="player"?this.playerDeck:this.enemyDeck;if(!r.hand.includes(t)||r.aether<a.cost-1e-4)return!1;const o=e==="player"?"enemy":"player";return Em(e,a.type==="spell",n,i,this.isTowerDown(o,"left"),this.isTowerDown(o,"right"),this.getExistingBuildings())}playCard(e,t,n,i){if(this.phase==="ended")return!1;const a=e==="player"?this.playerDeck:this.enemyDeck,r=a.hand[t];if(!r)return!1;const o=qe[r];if(!o)return!1;const l=Vn(n,i,.8);if(!this.canDeployCard(e,r,l.x,l.z))return!1;a.aether=Math.max(0,a.aether-o.cost),a.cardsPlayed+=1,a.aetherSpent+=o.cost,a.cardPlayCounts[r]=(a.cardPlayCounts[r]||0)+1;const c=a.drawQueue.shift();c&&(a.hand[t]=c,a.drawQueue.push(r)),e==="player"&&this.revealedPlayerCards.add(r);const d=e==="player"?this.playerCardLevels[r]||1:this.enemyCardLevels[r]||1;return o.type==="spell"?this.executeSpell(e,o,d,l.x,l.z):this.spawnCardEntities(e,o,d,l.x,l.z),!0}spawnCardEntities(e,t,n,i,a){const r=En(n),o=Math.max(1,t.spawnCount),l=e==="player"?Math.PI:0;for(let c=0;c<o;c++){let d=i,f=a;if(o>1){const u=c/o*Math.PI*2+.35,g=(t.spawnSpread||.8)*(o>=8?c%2===0?1:.55:1),v=Vn(i+Math.cos(u)*g,a+Math.sin(u)*g,.75);d=v.x,f=v.z}const h=this.makeBaseEntity({cardId:t.id,name:t.name,team:e,level:n,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:t.type==="building",isFlying:t.isFlying,x:d,z:f,facing:l,radius:t.radius,mass:t.mass,hp:Math.round(t.hp*r),shieldHp:t.shieldHp?Math.round(t.shieldHp*r):0,damage:Math.round(t.damage*r),attackInterval:t.attackInterval,baseMoveSpeed:t.moveSpeed,range:t.range,minRange:t.minRange||0,splashRadius:t.splashRadius,targetPref:t.targetPref,specialAbility:t.specialAbility,projectileType:t.projectileType,projectileSpeed:t.projectileSpeed||14,lifetime:t.lifetime});this.entities.push(h)}if(t.specialAbility==="leap_slam"){const c=Math.round(t.damage*1.25*r);this.dealAreaDamage(e,i,a,2.3,c,1,!1,!0,t.id),this.events.push({type:"explosion",team:e,x:i,y:.2,z:a,radius:2.3,color:"#f97316",soundId:"deploy_heavy"})}else this.events.push({type:"deploy",team:e,x:i,y:.1,z:a,cardId:t.id,soundId:t.type==="building"?"deploy_building":t.cost>=6?"deploy_heavy":"deploy_troop"})}spawnSubUnit(e,t,n,i,a,r){const o=En(i),l=Vn(a,r,.7),c=e==="player"?Math.PI:0;t==="golemite"?this.entities.push(this.makeBaseEntity({cardId:"golemite",name:"Kaya Golemcik",team:e,level:i,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:!1,isFlying:!1,x:l.x,z:l.z,facing:c,radius:.48,mass:3.8,hp:Math.round(720*o),shieldHp:0,damage:Math.round(72*o),attackInterval:1.8,baseMoveSpeed:1.4,range:1.2,minRange:0,splashRadius:0,targetPref:"buildings",specialAbility:"none",projectileSpeed:0})):t==="skeleton_token"?this.entities.push(this.makeBaseEntity({cardId:"skeleton_token",name:"Kemik Savaşçısı",team:e,level:i,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:!1,isFlying:!1,x:l.x,z:l.z,facing:c,radius:.3,mass:.7,hp:Math.round(82*o),shieldHp:0,damage:Math.round(58*o),attackInterval:1,baseMoveSpeed:2.7,range:1.05,minRange:0,splashRadius:0,targetPref:"ground",specialAbility:"none",projectileSpeed:0})):t==="ember_bug"?this.entities.push(this.makeBaseEntity({cardId:"ember_bug",name:"Kor Böceği",team:e,level:i,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:!1,isFlying:!1,x:l.x,z:l.z,facing:c,radius:.32,mass:.8,hp:Math.round(135*o),shieldHp:0,damage:Math.round(120*o),attackInterval:.5,baseMoveSpeed:3.35,range:1.25,minRange:0,splashRadius:1.65,targetPref:"air_ground",specialAbility:"kamikaze_blast",projectileSpeed:0})):t==="phoenix_egg"?this.entities.push(this.makeBaseEntity({cardId:"phoenix_egg",name:"Anka Yumurtası",team:e,level:i,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:!1,isFlying:!1,isEgg:!0,x:l.x,z:l.z,facing:c,radius:.42,mass:4,hp:Math.round(230*o),shieldHp:0,damage:0,attackInterval:99,baseMoveSpeed:0,range:0,minRange:0,splashRadius:0,targetPref:"ground",specialAbility:"none",projectileSpeed:0,lifetime:3.5})):t==="time_bomb"&&this.entities.push(this.makeBaseEntity({cardId:"time_bomb",name:"Saatli Bomba",team:e,level:i,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:!1,isFlying:!1,isBomb:!0,x:l.x,z:l.z,facing:c,radius:.4,mass:10,hp:9999,shieldHp:0,damage:Math.round(240*o),attackInterval:99,baseMoveSpeed:0,range:0,minRange:0,splashRadius:2.3,targetPref:"air_ground",specialAbility:"none",projectileSpeed:0,lifetime:1.8}))}executeSpell(e,t,n,i,a){const r=En(n),o=Math.round(t.damage*r),l=t.spellRadius||2.5,c=t.crownTowerDamageRatio??.35;if(t.specialAbility==="spell_meteor"){const d=e==="player"?a+4.5:a-4.5;this.projectiles.push({uid:this.nextUid++,team:e,sourceUid:0,sourceCardId:t.id,type:"meteor",x:i,y:12.5,z:d,startX:i,startY:12.5,startZ:d,targetX:i,targetY:.2,targetZ:a,targetUid:null,speed:22,arcHeight:0,progress:0,totalDist:Math.hypot(12.3,4.5),damage:o,crownTowerDamageRatio:c,splashRadius:l,appliesSlow:!1,appliesHealPulse:!1,isRollingBoulder:!1,dirX:0,dirZ:0,traveledDist:0,maxTravelDist:0,hitSet:new Set,done:!1}),this.events.push({type:"spell_cast",team:e,x:i,y:.2,z:a,radius:l,cardId:t.id,soundId:"spell_meteor"})}else if(t.specialAbility==="spell_zap")this.dealAreaDamage(e,i,a,l,o,c,!0,!1,t.id,.85,0),this.events.push({type:"spell_cast",team:e,x:i,y:.2,z:a,radius:l,cardId:t.id,soundId:"spell_zap"});else if(t.specialAbility==="spell_haste_dome")this.zones.push({uid:this.nextUid++,team:e,type:"haste_dome",x:i,z:a,radius:l,remaining:t.spellDuration||6.5,duration:t.spellDuration||6.5,healTickTimer:.5}),this.events.push({type:"spell_cast",team:e,x:i,y:.1,z:a,radius:l,cardId:t.id,soundId:"spell_haste"});else if(t.specialAbility==="spell_freeze"){const d=t.spellDuration||3.8;this.dealAreaDamage(e,i,a,l,o,c,!0,!1,t.id,0,d),this.zones.push({uid:this.nextUid++,team:e,type:"freeze_zone",x:i,z:a,radius:l,remaining:d,duration:d,healTickTimer:99}),this.events.push({type:"spell_cast",team:e,x:i,y:.1,z:a,radius:l,cardId:t.id,soundId:"spell_freeze"})}}step(e){if(this.events=[],this.phase==="ended")return this.events;const t=Math.min(.05,Math.max(.001,e));if(this.totalElapsed+=t,this.updateClockAndAether(t),this.phase==="ended")return this.events;this.updateZones(t),this.updateSupportAuras(t);for(const n of this.entities)this.updateEntity(n,t);return this.resolveCollisions(),this.updateProjectiles(t),this.entities=this.entities.filter(n=>!(n.dead&&n.deathTimer>=.7)),this.events}updateClockAndAether(e){let t=1;this.phase==="double_aether"?t=2:this.phase==="overtime"&&(t=this.timeRemaining<=30?3:2);const n=1/2.35;this.playerDeck.aether=Math.min(10,this.playerDeck.aether+n*t*e),this.enemyDeck.aether=Math.min(10,this.enemyDeck.aether+n*t*e),this.timeRemaining-=e,this.phase==="normal"&&this.timeRemaining<=60&&(this.phase="double_aether",this.events.push({type:"phase_change",x:0,y:0,z:0,text:"2x ÖZ AKIŞI BAŞLADI!",soundId:"phase_up"})),this.timeRemaining<=0&&(this.phase==="normal"||this.phase==="double_aether"?this.playerCrowns!==this.enemyCrowns?this.finishMatch(this.playerCrowns>this.enemyCrowns?"player":"enemy","Süre tamamlandı — Kule üstünlüğü!"):(this.phase="overtime",this.timeRemaining=Km,this.events.push({type:"phase_change",x:0,y:0,z:0,text:"UZATMA: ANİ ÖLÜM! İLK KULEYİ YIKAN KAZANIR!",soundId:"phase_up"})):this.phase==="overtime"&&this.evaluateFairTiebreaker())}evaluateFairTiebreaker(){const e=this.entities.filter(a=>!a.dead&&a.isTower&&a.team==="player"),t=this.entities.filter(a=>!a.dead&&a.isTower&&a.team==="enemy"),n=e.length>0?Math.min(...e.map(a=>a.hp)):0,i=t.length>0?Math.min(...t.map(a=>a.hp)):0;if(n>i)this.finishMatch("player",`Eşitlik Bozucu: Kule sağlığı üstünlüğü (${Math.ceil(n)} - ${Math.ceil(i)})`);else if(i>n)this.finishMatch("enemy",`Eşitlik Bozucu: Rakip kule sağlığı üstünlüğü (${Math.ceil(i)} - ${Math.ceil(n)})`);else{const a=e.reduce((o,l)=>o+l.hp,0),r=t.reduce((o,l)=>o+l.hp,0);a>r?this.finishMatch("player","Eşitlik Bozucu: Toplam kule sağlığı üstünlüğü!"):r>a?this.finishMatch("enemy","Eşitlik Bozucu: Rakip toplam kule sağlığı üstünlüğü!"):this.finishMatch("draw","Mutlak Beraberlik!")}}finishMatch(e,t){this.phase!=="ended"&&(this.phase="ended",this.winner=e,this.winReason=t,this.events.push({type:"match_end",x:0,y:0,z:0,text:t,soundId:e==="player"?"victory":"defeat"}))}updateZones(e){for(let t=this.zones.length-1;t>=0;t--){const n=this.zones[t];if(n.remaining-=e,n.remaining<=0){this.zones.splice(t,1);continue}if(n.type==="haste_dome"){n.healTickTimer-=e;const i=n.healTickTimer<=0;i&&(n.healTickTimer=.75);for(const a of this.entities)a.dead||a.team!==n.team||a.isBomb||Lt(a.x,a.z,n.x,n.z)<=n.radius+a.radius&&(a.hasteTimer=Math.max(a.hasteTimer,.25),i&&!a.isTower&&!a.isBuilding&&a.hp<a.maxHp&&(a.hp=Math.min(a.maxHp,a.hp+34)))}}}updateSupportAuras(e){this.healAuraTick-=e;const t=this.healAuraTick<=0;t&&(this.healAuraTick=1.1);for(const n of this.entities)if(!(n.dead||n.freezeTimer>0)){if(n.specialAbility==="bard_haste_aura")for(const i of this.entities)i.dead||i.team!==n.team||i.isTower||i.isBuilding||Lt(n.x,n.z,i.x,i.z)<=3.8&&(i.bardAuraTimer=Math.max(i.bardAuraTimer,.3));else if(n.specialAbility==="holy_heal_aura"&&t){let i=!1;for(const a of this.entities)a.dead||a.team!==n.team||a.isTower||a.isBuilding||a.hp<a.maxHp&&Lt(n.x,n.z,a.x,a.z)<=3.4&&(a.hp=Math.min(a.maxHp,a.hp+Math.round(46*En(n.level))),i=!0);i&&this.events.push({type:"heal_pulse",team:n.team,x:n.x,y:.2,z:n.z,radius:2.2,soundId:"heal_chime"})}}}updateEntity(e,t){if(e.dead){e.deathTimer+=t;return}if(e.animTime+=t,e.hitFlashTimer>0&&(e.hitFlashTimer=Math.max(0,e.hitFlashTimer-t)),e.hasteTimer>0&&(e.hasteTimer=Math.max(0,e.hasteTimer-t)),e.bardAuraTimer>0&&(e.bardAuraTimer=Math.max(0,e.bardAuraTimer-t)),e.slowTimer>0&&(e.slowTimer=Math.max(0,e.slowTimer-t)),e.leapCooldown>0&&(e.leapCooldown=Math.max(0,e.leapCooldown-t)),e.isBomb){e.lifetimeRemaining-=t,e.lifetimeRemaining<=0&&(e.dead=!0,e.deathTimer=.7,this.dealAreaDamage(e.team,e.x,e.z,e.splashRadius,e.damage,1,!0,!0,"storm_zeppelin"),this.events.push({type:"explosion",team:e.team,x:e.x,y:.4,z:e.z,radius:e.splashRadius,color:"#ef4444",soundId:"fire_blast"}));return}if(e.isEgg){if(e.lifetimeRemaining-=t,e.lifetimeRemaining<=0){e.dead=!0,e.deathTimer=.7;const h=qe.solar_phoenix;if(h){const u=En(e.level),g=this.makeBaseEntity({cardId:"solar_phoenix",name:"Anka Kuşu",team:e.team,level:e.level,isTower:!1,isKingTower:!1,towerAwake:!0,isBuilding:!1,isFlying:!0,x:e.x,z:e.z,facing:e.team==="player"?Math.PI:0,radius:h.radius,mass:h.mass,hp:Math.round(h.hp*u*.65),shieldHp:0,damage:Math.round(h.damage*u),attackInterval:h.attackInterval,baseMoveSpeed:h.moveSpeed,range:h.range,minRange:0,splashRadius:0,targetPref:h.targetPref,specialAbility:"phoenix_rebirth",projectileSpeed:0,phoenixRebornUsed:!0});g.maxHp=Math.round(h.hp*u),this.entities.push(g),this.events.push({type:"floating_text",team:e.team,x:e.x,y:1.5,z:e.z,text:"KÜLLERİNDEN DOĞDU!",color:"#facc15",soundId:"fire_blast"})}}return}if(e.isBuilding&&!e.isTower&&e.maxLifetime>0){e.lifetimeRemaining-=t;const h=e.maxHp/e.maxLifetime;if(e.hp-=h*t,e.hp<=0||e.lifetimeRemaining<=0){this.killEntity(e,null);return}}if(e.freezeTimer>0){e.freezeTimer=Math.max(0,e.freezeTimer-t),e.animState="stunned",e.isCharged=!1,e.chargeRunTime=0,e.rampDuration=0,e.windupTimer=0;return}if(e.stunTimer>0){e.stunTimer=Math.max(0,e.stunTimer-t),e.animState="stunned",e.isCharged=!1,e.chargeRunTime=0,e.rampDuration=0,e.rampTargetUid=null,e.windupTimer=0,e.targetUid=null;return}if(e.isKingTower&&!e.towerAwake){e.animState="idle";return}let n=1,i=1;if(e.specialAbility==="blood_rage"&&e.hp<=e.maxHp*.5&&(n*=1.3,i*=1.65),e.hasteTimer>0?(n*=1.35,i*=1.35):e.bardAuraTimer>0&&(n*=1.28,i*=1.28),e.slowTimer>0&&(n*=.65,i*=.65),e.specialAbility==="necro_summon"){if(e.summonTimer-=t,e.summonTimer<=0){e.summonTimer=5.5;const h=e.team==="player"?-.9:.9;for(const u of[-.75,0,.75])this.spawnSubUnit(e.team,"skeleton_token",e.cardId,e.level,e.x+u,e.z+h);this.events.push({type:"deploy",team:e.team,x:e.x,y:.2,z:e.z,soundId:"deploy_troop"})}}else if(e.specialAbility==="ember_spawner"){if(e.summonTimer-=t,e.summonTimer<=0){e.summonTimer=6.5;const h=e.team==="player"?-1.05:1.05;for(const u of[-.45,.45])this.spawnSubUnit(e.team,"ember_bug",e.cardId,e.level,e.x+u,e.z+h)}return}if(e.isLeaping){if(e.leapProgress+=t*2.1,e.animState="leap",e.leapProgress>=1){e.isLeaping=!1,e.x=e.leapTargetX,e.z=e.leapTargetZ;const h=Math.round(e.damage*1.85);this.dealAreaDamage(e.team,e.x,e.z,2.2,h,1,!1,!0,e.cardId),this.events.push({type:"explosion",team:e.team,x:e.x,y:.2,z:e.z,radius:2.2,color:"#ef4444",soundId:"heavy_slam"})}else e.x=e.leapStartX+(e.leapTargetX-e.leapStartX)*e.leapProgress,e.z=e.leapStartZ+(e.leapTargetZ-e.leapStartZ)*e.leapProgress;return}if(e.attackCooldown>0&&(e.attackCooldown=Math.max(0,e.attackCooldown-t*i)),e.windupTimer>0){const h=Math.min(.36,e.attackInterval*.42);if(e.windupTimer-=t*i,e.animState="attack",e.attackAnimProgress=pn(1-e.windupTimer/Math.max(.05,h),0,1),e.windupTimer<=0){const u=this.findEntityByUid(e.pendingTargetUid);u&&!u.dead&&this.performAttackImpact(e,u),e.pendingTargetUid=null,e.attackAnimProgress=0}return}e.retargetTimer-=t;let a=this.findEntityByUid(e.targetUid);if(!a||a.dead||!this.isValidTargetFor(e,a))a=this.acquireBestTarget(e),e.targetUid=a?a.uid:null,e.retargetTimer=.25;else if(e.retargetTimer<=0){e.retargetTimer=.25;const h=Lt(e.x,e.z,a.x,a.z)-a.radius;if(h>e.range+.25||h<e.minRange){const u=this.acquireBestTarget(e);u&&(a=u,e.targetUid=u.uid)}}if(!a){e.animState="idle";return}const r=Lt(e.x,e.z,a.x,a.z),o=Math.max(0,r-a.radius-e.radius*.35);if(e.specialAbility==="shadow_blink"&&e.shadowBlinkReady&&o<=4.1&&o>=1.35){e.shadowBlinkReady=!1;const h=Math.atan2(a.x-e.x,a.z-e.z),u=Vn(a.x-Math.sin(h)*(a.radius+.55),a.z-Math.cos(h)*(a.radius+.55),.75);Ls(u.x,u.z)||(e.x=u.x,e.z=u.z),e.facing=h,this.applyDirectDamage(e,a,Math.round(e.damage*2.2),e.cardId),e.attackCooldown=e.attackInterval,this.events.push({type:"floating_text",team:e.team,x:a.x,y:1.4,z:a.z,text:"GÖLGE KRİTİK!",color:"#e879f9",soundId:"sword_hit"});return}if(e.specialAbility==="leap_slam"&&e.leapCooldown<=0&&!a.isFlying&&o>=2.8&&o<=5){const h=Vn(a.x,a.z,.85);if(!Ls(h.x,h.z)){e.isLeaping=!0,e.leapCooldown=5.5,e.leapStartX=e.x,e.leapStartZ=e.z,e.leapTargetX=h.x,e.leapTargetZ=h.z,e.leapProgress=0,e.facing=Math.atan2(h.x-e.x,h.z-e.z);return}}if(o<=e.range&&r>=e.minRange){if(e.facing=Math.atan2(a.x-e.x,a.z-e.z),e.chargeRunTime=0,e.attackCooldown<=0){if(e.specialAbility==="kamikaze_blast"){this.dealAreaDamage(e.team,e.x,e.z,e.splashRadius,e.damage,1,!0,!1,"ember_hive"),this.events.push({type:"explosion",team:e.team,x:e.x,y:.3,z:e.z,radius:e.splashRadius,color:"#fb923c",soundId:"fire_blast"}),e.dead=!0,e.deathTimer=.7;return}if(e.specialAbility==="ramp_laser"){e.rampTargetUid===a.uid?e.rampDuration+=e.attackInterval:(e.rampTargetUid=a.uid,e.rampDuration=0);const u=Math.min(4.8,1+e.rampDuration*1.15);this.applyDirectDamage(e,a,Math.round(e.damage*u),e.cardId),e.attackCooldown=e.attackInterval,this.events.push({type:"attack",team:e.team,x:e.x,y:2.2,z:e.z,soundId:"laser_tick"});return}const h=Math.min(.36,e.attackInterval*.42);e.windupTimer=h,e.pendingTargetUid=a.uid,e.attackCooldown=e.attackInterval,e.animState="attack",e.attackAnimProgress=0}else e.animState="idle";return}if(e.isBuilding||e.isTower||e.baseMoveSpeed<=0){e.animState="idle",e.rampDuration=0,e.rampTargetUid=null;return}const l=Am(e.isFlying,e.x,e.z,a.x,a.z),c=l.x-e.x,d=l.z-e.z,f=Math.hypot(c,d);if(f>.02){e.specialAbility==="lance_charge"&&(e.chargeRunTime+=t,e.chargeRunTime>=2&&!e.isCharged&&(e.isCharged=!0,this.events.push({type:"floating_text",team:e.team,x:e.x,y:1.4,z:e.z,text:"HÜCUM!",color:"#facc15"})));const h=e.isCharged?1.6:1,u=e.baseMoveSpeed*n*h,g=c/f,v=d/f;e.x+=g*u*t,e.z+=v*u*t,e.facing=Math.atan2(g,v),e.animState="walk"}else e.animState="idle"}performAttackImpact(e,t){if(!e.projectileType&&!e.isTower){if(e.specialAbility==="whirlwind_360"){this.dealAreaDamage(e.team,e.x,e.z,e.splashRadius,e.damage,1,!1,!1,e.cardId),this.events.push({type:"explosion",team:e.team,x:e.x,y:.5,z:e.z,radius:e.splashRadius,color:"#fb923c",soundId:"sword_hit"});return}let d=e.damage;if(e.isCharged){if(d=Math.round(d*2),e.isCharged=!1,e.chargeRunTime=0,!t.isBuilding&&!t.isTower){const f=Math.atan2(t.x-e.x,t.z-e.z);this.pushEntitySafely(t,Math.sin(f)*.85,Math.cos(f)*.85)}this.events.push({type:"floating_text",team:e.team,x:t.x,y:1.4,z:t.z,text:"2x KARGI!",color:"#facc15",soundId:"heavy_slam"})}e.splashRadius>0?this.dealAreaDamage(e.team,t.x,t.z,e.splashRadius,d,1,e.targetPref!=="ground",!1,e.cardId):this.applyDirectDamage(e,t,d,e.cardId),this.events.push({type:"attack",team:e.team,x:t.x,y:.6,z:t.z,soundId:e.mass>=6?"heavy_slam":"sword_hit"});return}const n=e.isTower?e.isKingTower?"king_bolt":"tower_bolt":e.projectileType;if(e.specialAbility==="cannon_recoil"){const d=Math.atan2(t.x-e.x,t.z-e.z);this.pushEntitySafely(e,-Math.sin(d)*.85,-Math.cos(d)*.85)}const i=e.isTower?3.2:e.isFlying?1.85:1.05,a=t.isFlying?1.8:.75,r=Math.max(.4,Lt(e.x,e.z,t.x,t.z)),o=e.specialAbility==="rolling_boulder",l=Math.atan2(t.x-e.x,t.z-e.z);this.projectiles.push({uid:this.nextUid++,team:e.team,sourceUid:e.uid,sourceCardId:e.cardId,type:n,x:e.x,y:o?.45:i,z:e.z,startX:e.x,startY:o?.45:i,startZ:e.z,targetX:t.x,targetY:a,targetZ:t.z,targetUid:n==="mortar"||n==="bomb"||o?null:t.uid,speed:e.projectileSpeed||15,arcHeight:n==="mortar"?4.4:n==="fireball"||n==="cannon"?1.1:.25,progress:0,totalDist:r,damage:e.damage,crownTowerDamageRatio:1,splashRadius:e.splashRadius,appliesSlow:e.specialAbility==="frost_slow",appliesHealPulse:e.specialAbility==="holy_heal_aura",isRollingBoulder:o,dirX:Math.sin(l),dirZ:Math.cos(l),traveledDist:0,maxTravelDist:6.5,hitSet:new Set,done:!1});const c={arrow:"bow_shoot",bullet:"gun_shoot",cannon:"gun_shoot",mortar:"gun_shoot",frost:"frost_cast",fireball:"fire_blast",emerald_fire:"fire_blast",boulder:"heavy_slam",tower_bolt:"tower_shoot",king_bolt:"gun_shoot"};this.events.push({type:"attack",team:e.team,x:e.x,y:i,z:e.z,soundId:c[n]||"bow_shoot"})}updateProjectiles(e){for(const t of this.projectiles)if(!t.done){if(t.isRollingBoulder){const n=t.speed*e;t.x+=t.dirX*n,t.z+=t.dirZ*n,t.traveledDist+=n;for(const i of this.entities)i.dead||i.team===t.team||i.isFlying||i.isBomb||t.hitSet.has(i.uid)||Lt(t.x,t.z,i.x,i.z)<=.65+i.radius&&(t.hitSet.add(i.uid),this.applyDirectDamage(null,i,t.damage,t.sourceCardId,t.team),!i.isBuilding&&!i.isTower&&this.pushEntitySafely(i,t.dirX*1.05,t.dirZ*1.05));(t.traveledDist>=t.maxTravelDist||Math.abs(t.x)>=Kt-.5||Math.abs(t.z)>=on-.5)&&(t.done=!0);continue}if(t.targetUid!==null){const n=this.findEntityByUid(t.targetUid);n&&!n.dead&&(t.targetX=n.x,t.targetZ=n.z,t.targetY=n.isFlying?1.8:.75)}if(t.progress+=t.speed*e/Math.max(.35,t.totalDist),t.progress>=1)t.done=!0,this.onProjectileImpact(t);else{t.x=t.startX+(t.targetX-t.startX)*t.progress,t.z=t.startZ+(t.targetZ-t.startZ)*t.progress;const n=t.startY+(t.targetY-t.startY)*t.progress,i=Math.sin(t.progress*Math.PI)*t.arcHeight;t.y=n+i}}this.projectiles=this.projectiles.filter(t=>!t.done)}onProjectileImpact(e){const t=e.type!=="mortar"&&e.type!=="cannon"&&e.type!=="bomb"&&e.type!=="boulder";if(e.splashRadius>0)this.dealAreaDamage(e.team,e.targetX,e.targetZ,e.splashRadius,e.damage,e.crownTowerDamageRatio,t,e.type==="meteor",e.sourceCardId,0,0,e.appliesSlow?2.2:0),(e.type==="meteor"||e.type==="fireball"||e.type==="mortar"||e.type==="bomb")&&this.events.push({type:"explosion",team:e.team,x:e.targetX,y:.4,z:e.targetZ,radius:e.splashRadius,color:e.type==="meteor"?"#f97316":"#fb923c",soundId:"fire_blast"});else if(e.targetUid!==null){const n=this.findEntityByUid(e.targetUid);n&&!n.dead&&(this.applyDirectDamage(null,n,e.damage,e.sourceCardId,e.team),e.appliesSlow&&(n.slowTimer=Math.max(n.slowTimer,2.2)))}if(e.appliesHealPulse){for(const n of this.entities)n.dead||n.team!==e.team||n.isTower||n.isBuilding||n.hp<n.maxHp&&Lt(e.targetX,e.targetZ,n.x,n.z)<=2.4&&(n.hp=Math.min(n.maxHp,n.hp+Math.round(e.damage*.65)));this.events.push({type:"heal_pulse",team:e.team,x:e.targetX,y:.2,z:e.targetZ,radius:2})}}dealAreaDamage(e,t,n,i,a,r,o,l,c,d=0,f=0,h=0){for(const u of this.entities){if(u.dead||u.team===e||u.isBomb||!o&&u.isFlying)continue;if(Lt(t,n,u.x,u.z)<=i+u.radius*.75){const v=u.isTower?Math.round(a*r):a;if(v>0&&this.applyDirectDamage(null,u,v,c,e),d>0&&(u.stunTimer=Math.max(u.stunTimer,d)),f>0&&(u.freezeTimer=Math.max(u.freezeTimer,f)),h>0&&(u.slowTimer=Math.max(u.slowTimer,h)),l&&!u.isBuilding&&!u.isTower&&u.mass<7.5){const m=Math.atan2(u.x-t,u.z-n);this.pushEntitySafely(u,Math.sin(m)*1.1,Math.cos(m)*1.1)}}}}applyDirectDamage(e,t,n,i,a){if(t.dead||n<=0)return;const r=e?e.team:a||(t.team==="player"?"enemy":"player"),o=r==="player"?this.playerDeck:this.enemyDeck;let l=n;t.firstHitGuardActive&&(t.firstHitGuardActive=!1,l=Math.round(l*.6),this.events.push({type:"floating_text",team:t.team,x:t.x,y:1.3,z:t.z,text:"SİPER!",color:"#93c5fd"})),t.hitFlashTimer=.12,t.isKingTower&&!t.towerAwake&&(t.towerAwake=!0,this.events.push({type:"tower_awake",team:t.team,x:t.x,y:2.5,z:t.z,text:"ANA ÜS AKTİF!",soundId:"tower_awake"}));let c=0;t.shieldHp>0?(c=Math.min(t.shieldHp,l),t.shieldHp-=c,t.shieldHp<=0&&(t.shieldHp=0,this.events.push({type:"floating_text",team:t.team,x:t.x,y:1.4,z:t.z,text:"KALKAN KIRILDI!",color:"#38bdf8"}))):(c=Math.min(t.hp,l),t.hp-=l),o.damageDealtTotal+=c,t.isTower&&(o.damageDealtToTowers+=c),i&&qe[i]&&(o.cardDamageTotals[i]=(o.cardDamageTotals[i]||0)+c),this.events.push({type:"hit",team:r,x:t.x,y:t.isTower?2.2:t.isFlying?2:1.1,z:t.z,value:c}),t.hp<=0&&this.killEntity(t,r)}killEntity(e,t){if(e.dead)return;e.dead=!0,e.hp=0,e.deathTimer=0,e.animState="dying";const n=e.team==="player"?this.playerDeck:this.enemyDeck;if(n.unitsLost+=1,t){const i=t==="player"?this.playerDeck:this.enemyDeck;i.unitsKilled+=1}if(e.specialAbility==="golem_split"){const i=Math.round(165*En(e.level));this.dealAreaDamage(e.team,e.x,e.z,2.2,i,1,!0,!0,e.cardId),this.spawnSubUnit(e.team,"golemite",e.cardId,e.level,e.x-.55,e.z),this.spawnSubUnit(e.team,"golemite",e.cardId,e.level,e.x+.55,e.z),this.events.push({type:"explosion",team:e.team,x:e.x,y:.6,z:e.z,radius:2.2,color:"#c084fc",soundId:"heavy_slam"})}else e.specialAbility==="death_bomb"?this.spawnSubUnit(e.team,"time_bomb",e.cardId,e.level,e.x,e.z):e.specialAbility==="phoenix_rebirth"&&!e.phoenixRebornUsed&&this.spawnSubUnit(e.team,"phoenix_egg",e.cardId,e.level,e.x,e.z);if(e.isTower){e.team==="enemy"?this.playerCrowns=e.isKingTower?3:Math.min(3,this.playerCrowns+1):this.enemyCrowns=e.isKingTower?3:Math.min(3,this.enemyCrowns+1);for(const a of this.entities)!a.dead&&a.team===e.team&&a.isKingTower&&!a.towerAwake&&(a.towerAwake=!0,this.events.push({type:"tower_awake",team:a.team,x:a.x,y:2.5,z:a.z,text:"ANA ÜS AKTİF!",soundId:"tower_awake"}));this.events.push({type:"tower_destroyed",team:e.team,x:e.x,y:1.5,z:e.z,soundId:"tower_destroy"});const i=e.team==="enemy"?"player":"enemy";e.isKingTower?this.finishMatch(i,i==="player"?"Rakip Ana Üs yerle bir edildi! (3 Kule Zaferi)":"Ana Üssümüz yıkıldı!"):this.phase==="overtime"&&this.finishMatch(i,i==="player"?"Uzatma Ani Ölüm Zaferi!":"Uzatmada kulen yıkıldı!")}else this.events.push({type:"kill",team:e.team,x:e.x,y:.5,z:e.z})}isValidTargetFor(e,t){return t.dead||t.team===e.team||t.isBomb?!1:e.targetPref==="buildings"?t.isBuilding||t.isTower:e.targetPref==="ground"?!t.isFlying:!0}acquireBestTarget(e){const t=e.isTower||e.isBuilding?e.range:e.targetPref==="buildings"?9.5:Math.max(6.4,e.range+1.8);let n=null,i=1/0;for(const a of this.entities){if(!this.isValidTargetFor(e,a))continue;const r=Lt(e.x,e.z,a.x,a.z),o=Math.max(0,r-a.radius-e.radius*.35);if(!(r<e.minRange)&&o<=t){const l=a.isTower?.55:0,c=o+l;c<i&&(i=c,n=a)}}if(n)return n;if(!e.isTower&&!e.isBuilding){let a=null,r=1/0;for(const o of this.entities)if(!o.dead&&o.isTower&&o.team!==e.team){const l=e.x<0&&o.towerSide==="left"||e.x>=0&&o.towerSide==="right"?-2.2:0,c=Lt(e.x,e.z,o.x,o.z)+l;c<r&&(r=c,a=o)}return a}return null}pushEntitySafely(e,t,n){const i=pn(e.x+t,-Kt+.65,Kt-.65),a=pn(e.z+n,-on+.65,on-.65);!e.isFlying&&Ls(i,a)||(e.x=i,e.z=a)}resolveCollisions(){const e=this.entities.length;for(let t=0;t<e;t++){const n=this.entities[t];if(!(n.dead||n.isLeaping||n.isBomb)){for(let i=t+1;i<e;i++){const a=this.entities[i];if(a.dead||a.isLeaping||a.isBomb||n.isFlying!==a.isFlying)continue;const r=n.isTower||n.isBuilding||!!n.isEgg,o=a.isTower||a.isBuilding||!!a.isEgg;if(r&&o)continue;const l=a.x-n.x,c=a.z-n.z,d=Math.hypot(l,c),f=(n.radius+a.radius)*.88;if(d<f){const h=f-d,u=d>.001?l/d:t%2===0?1:-1,g=d>.001?c/d:.2;if(r)this.pushEntitySafely(a,u*h,g*h);else if(o)this.pushEntitySafely(n,-u*h,-g*h);else{const v=n.mass+a.mass,m=a.mass/v,p=n.mass/v;this.pushEntitySafely(n,-u*h*m*.75,-g*h*m*.75),this.pushEntitySafely(a,u*h*p*.75,g*h*p*.75)}}}if(!n.isFlying&&!n.isTower&&!n.isBuilding&&(n.x=pn(n.x,-Kt+.6,Kt-.6),n.z=pn(n.z,-on+.6,on-.6),Ls(n.x,n.z))){const i=Math.abs(n.x-kt)-At,a=Math.abs(n.x-Ut)-At,r=gt-Math.abs(n.z);i<r&&i<a?n.x=n.x<kt?kt-At+.05:kt+At-.05:a<r?n.x=n.x<Ut?Ut-At+.05:Ut+At-.05:n.z=n.z>=0?gt+.06:-1.4100000000000001}}}}findEntityByUid(e){if(e===null)return null;for(const t of this.entities)if(t.uid===e)return t;return null}buildMatchSummary(e){let t=null,n=0;for(const[i,a]of Object.entries(this.playerDeck.cardDamageTotals))a>n&&(n=a,t=i);return t||(t=Object.keys(this.playerDeck.cardPlayCounts)[0]||this.playerDeck.hand[0]||null),{winner:this.winner||"draw",reason:this.winReason||"Karşılaşma sona erdi.",playerCrowns:this.playerCrowns,enemyCrowns:this.enemyCrowns,durationSec:Math.round(this.totalElapsed),difficulty:this.difficulty,arenaIndex:this.arenaIndex,practiceMode:this.practiceMode,trophyDelta:e.trophyDelta,goldEarned:e.goldEarned,chestEarned:e.chestEarned,playerStats:{cardsPlayed:this.playerDeck.cardsPlayed,aetherSpent:this.playerDeck.aetherSpent,towerDamage:Math.round(this.playerDeck.damageDealtToTowers),totalDamage:Math.round(this.playerDeck.damageDealtTotal),unitsKilled:this.playerDeck.unitsKilled,mvpCardId:t,mvpCardDamage:Math.round(n)},enemyStats:{cardsPlayed:this.enemyDeck.cardsPlayed,aetherSpent:this.enemyDeck.aetherSpent,towerDamage:Math.round(this.enemyDeck.damageDealtToTowers),totalDamage:Math.round(this.enemyDeck.damageDealtTotal)}}}}function jm(s,e,t){const n=[[e>=1?"ancient_golem":"steam_colossus","flame_lord","light_priestess","sky_gargoyles","bone_legion","crossbow_bastion","meteor_rain","lightning_strike"],["aether_lancer",e>=1?"storm_zeppelin":"emerald_wyvern","frost_magus","cyclone_axeman","clockwork_spiders","rune_archers",e>=1?"sun_obelisk":"ember_hive","chrono_rage_seal"],[e>=2?"obsidian_juggernaut":"bastion_giant","aether_sniper",e>=1?"soul_caller":"emerald_wyvern","shadow_blade",e>=1?"royal_halberdiers":"bone_legion",e>=1?"siege_mortar":"crossbow_bastion","meteor_rain",e>=2?"glacial_prison":"lightning_strike"]],i=[...n[Math.floor(Math.random()*n.length)]],a=s==="easy"?Math.max(1,t-1):s==="normal"?t:Math.min(10,t+(e>=1?1:0)),r={};for(const o of ln)r[o.id]=a;return{deckIds:i,cardLevels:r}}class Zm{decisionTimer=1.4;difficulty;plannedComboLane=null;constructor(e){this.difficulty=e,this.decisionTimer=e==="hard"?.9:e==="normal"?1.5:2.3}update(e,t){if(e.phase==="ended"||(this.decisionTimer-=t,this.decisionTimer>0))return;this.decisionTimer=this.difficulty==="hard"?.55+Math.random()*.35:this.difficulty==="normal"?1.05+Math.random()*.5:1.85+Math.random()*.85;const n=e.enemyDeck.hand,i=e.enemyDeck.aether,a=this.analyzeLane(e,"left"),r=this.analyzeLane(e,"right"),o=a.totalThreat>=r.totalThreat?a:r;if(this.trySmartSpellCast(e,n,i))return;const l=this.difficulty==="easy"?3.2:1.8;if(o.totalThreat>=l&&o.closestEnemyToTower&&this.tryDefensiveCounter(e,n,i,o))return;const c=this.findAdvancingFriendlyTank(e);if(c&&this.trySupportFriendlyTank(e,n,i,c))return;const d=e.enemyCrowns<e.playerCrowns&&e.timeRemaining<55||e.phase==="overtime",h=e.enemyCrowns>e.playerCrowns&&e.timeRemaining<30&&e.phase!=="overtime"?9.5:d?5.8:this.difficulty==="hard"?8.6:this.difficulty==="normal"?8:6.5;i>=h&&this.launchStrategicPush(e,n,i)}analyzeLane(e,t){const n=t==="left"?kt:Ut;let i=0,a=0,r=0,o=null,l=null,c=99;for(const d of e.entities){if(d.dead||d.team!=="player"||d.isTower||d.isBomb||!(t==="left"?d.x<.2:d.x>=-.2)||d.z>4.5&&!d.isBuilding||d.isBuilding&&d.cardId!=="siege_mortar")continue;const h=d.z<0?1.85:1,u=((d.hp+d.shieldHp)/450+d.damage/110)*h;i+=u,d.isFlying&&(a+=u),d.maxHp<=320&&(r+=1),d.maxHp>=1500&&(!o||d.hp>o.hp)&&(o=d),d.z<c&&(c=d.z,l=d)}return{lane:t,laneX:n,totalThreat:i,airThreat:a,swarmCount:r,heavyTank:o,closestEnemyToTower:l,closestZ:c}}trySmartSpellCast(e,t,n){for(let i=0;i<t.length;i++){const a=qe[t[i]];if(!(!a||a.type!=="spell"||n<a.cost)){if(this.difficulty!=="easy"&&(a.specialAbility==="spell_meteor"||a.specialAbility==="spell_zap")){const r=e.enemyCardLevels[a.id]||1,o=Math.round(a.damage*Math.pow(1.09,r-1)*(a.crownTowerDamageRatio||.35));for(const l of e.entities)if(!l.dead&&l.isTower&&l.team==="player"&&l.hp<=o)return e.playCard("enemy",i,l.x,l.z)}if(a.specialAbility==="spell_meteor"){const r=this.findBestEnemyCluster(e,a.spellRadius||2.5,4.2);if(r)return e.playCard("enemy",i,r.x,r.z)}if(a.specialAbility==="spell_zap"){for(const o of e.entities)if(!(o.dead||o.team!=="player")&&(o.specialAbility==="ramp_laser"&&o.rampDuration>=1.2||o.isCharged&&o.z<-2.5))return e.playCard("enemy",i,o.x,o.z);const r=this.findBestEnemyCluster(e,a.spellRadius||2.2,3.4,!0);if(r)return e.playCard("enemy",i,r.x,r.z)}if(a.specialAbility==="spell_freeze"&&this.difficulty!=="easy")for(const r of e.entities){if(r.dead||!r.isTower||r.team!=="player"||r.freezeTimer>.5)continue;if(e.entities.filter(l=>!l.dead&&l.team==="enemy"&&!l.isTower&&Lt(l.x,l.z,r.x,r.z)<=4.2&&l.hp>180).length>=1)return e.playCard("enemy",i,r.x,r.z)}if(a.specialAbility==="spell_haste_dome"){const r=this.findBestAllyPushCluster(e,a.spellRadius||3.5);if(r)return e.playCard("enemy",i,r.x,r.z)}}}return!1}tryDefensiveCounter(e,t,n,i){const a=i.closestEnemyToTower;let r=-1,o=-999;for(let f=0;f<t.length;f++){const h=qe[t[f]];if(!h||h.type==="spell"||n<h.cost)continue;let u=0;i.airThreat>1.2&&i.airThreat>=i.totalThreat*.6&&(h.targetPref==="air_ground"?u+=55:h.type==="building"?u+=18:u-=80),i.swarmCount>=3&&(h.splashRadius>=1.2&&(u+=50),h.spawnCount>=4&&(u+=10),h.cost>=6&&h.targetPref==="buildings"&&(u-=45)),i.heavyTank&&(h.type==="building"&&(u+=48),h.specialAbility==="ramp_laser"&&(u+=35),(h.category==="swarm"||h.id==="wild_berserker")&&(u+=38),h.targetPref==="buildings"&&h.type==="troop"&&(u-=40)),(h.category==="melee"||h.category==="ranged"||h.category==="splash")&&(u+=16),this.difficulty==="easy"&&(u+=(Math.random()-.5)*45),u>o&&(o=u,r=f)}if(r===-1||o<0)return!1;const l=qe[t[r]];let c=i.laneX,d=-6.5;return l.type==="building"?l.specialAbility==="siege_mortar"?(c=i.laneX,d=-3.2):this.difficulty!=="easy"?(c=i.lane==="left"?-.9:.9,d=-5.6):(c=i.laneX,d=-6.8):l.range>=3.8?(c=i.laneX+(this.difficulty==="hard"?i.lane==="left"?-1.1:1.1:0),d=Math.min(-4.2,a.z-Math.min(4.2,l.range*.8)),d=Math.max(-11.2,d)):(c=a.x,d=Math.min(-2.3,a.z-1.1),d=Math.max(-10.8,d)),this.playWithFallbackOffsets(e,r,c,d)}findAdvancingFriendlyTank(e){let t=null;for(const n of e.entities)n.dead||n.team!=="enemy"||n.isTower||n.isBuilding||n.maxHp>=1100&&n.hp>=n.maxHp*.38&&n.z<4.5&&(!t||n.hp>t.hp)&&(t=n);return t}trySupportFriendlyTank(e,t,n,i){for(let a=0;a<t.length;a++){const r=qe[t[a]];if(!(!r||n<r.cost)&&(r.category==="ranged"||r.category==="support"||r.category==="splash"||r.category==="air")){const o=Math.max(-12.5,Math.min(-2.3,i.z-2.1)),l=i.x+(Math.random()-.5)*.9;return this.playWithFallbackOffsets(e,a,l,o)}}return!1}launchStrategicPush(e,t,n){const i=e.entities.find(h=>!h.dead&&h.isTower&&h.team==="player"&&h.towerSide==="left"),a=e.entities.find(h=>!h.dead&&h.isTower&&h.team==="player"&&h.towerSide==="right");let r=Math.random()<.5?"left":"right";this.difficulty!=="easy"&&(i&&a?r=i.hp<=a.hp?"left":"right":!i&&a?r=e.timeRemaining<45?"right":"left":i&&!a&&(r=e.timeRemaining<45?"left":"right")),this.plannedComboLane=r;const o=r==="left"?kt:Ut,l=t.findIndex(h=>h==="siege_mortar"&&n>=qe[h].cost);if(l!==-1&&Math.random()<.65&&this.playWithFallbackOffsets(e,l,o,-2.5))return;const c=t.findIndex(h=>{const u=qe[h];return u&&(u.category==="tank"||u.cost>=5)&&u.type==="troop"&&n>=u.cost});if(c!==-1){const h=this.difficulty==="easy"?-4.2:-11.4;if(this.playWithFallbackOffsets(e,c,o*.7,h))return}const d=r==="left"?e.isTowerDown("player","left"):e.isTowerDown("player","right"),f=t.findIndex(h=>{const u=qe[h];return u&&u.type==="troop"&&n>=u.cost});if(f!==-1){const h=qe[t[f]],u=h.id==="aether_lancer"||h.id==="storm_zeppelin"||h.id==="shadow_blade"||h.id==="clockwork_spiders",g=d&&u&&this.difficulty!=="easy"?3.2:u?-2.4:-8.8;this.playWithFallbackOffsets(e,f,o,g)}}playWithFallbackOffsets(e,t,n,i){const a=[[n,i],[n-1.1,i],[n+1.1,i],[n,i-1.2],[n,-6.5],[kt,-7.2],[Ut,-7.2]];for(const[r,o]of a)if(e.playCard("enemy",t,r,o))return!0;return!1}findBestEnemyCluster(e,t,n,i=!1){const a=e.entities.filter(l=>!l.dead&&l.team==="player"&&!l.isBomb);let r=null,o=0;for(const l of a){if(l.isTower)continue;let c=0,d=0;for(const f of a)Lt(l.x,l.z,f.x,f.z)<=t&&(d++,f.isTower?c+=1.6:i&&f.hp<=220?c+=1.35:c+=1.5);d>=2&&c>=n&&c>o&&(o=c,r={x:l.x,z:l.z})}return r}findBestAllyPushCluster(e,t){const n=e.entities.filter(i=>!i.dead&&i.team==="enemy"&&!i.isTower&&!i.isBuilding&&i.z>-1.5);for(const i of n)if(n.filter(r=>Lt(i.x,i.z,r.x,r.z)<=t).length>=2)return{x:i.x,z:i.z};return null}}class Jm{save;arena3d;vfx;entitiesGroup;menuShowcaseTowersGroup;entityRigs=new Map;entityBars=new Map;uiRoot;worldOverlay;screen="home";activeCategoryFilter="all";pendingSwapCardId=null;engine=null;opponentAI=null;paused=!1;selectedHandSlot=null;pointerWorldPos={x:0,z:6};isDraggingCard=!1;dragSlotIndex=null;dragStartPos={x:0,y:0};dragGhostEl=null;hudRefs=null;bannerTimeout=null;modalEl=null;lastFrameTime=performance.now();totalAppElapsed=0;constructor(e){this.save=Im(),Be.applySettings(this.save.settings),e.innerHTML=`
      <div id="canvas-container"></div>
      <div id="world-overlay"></div>
      <div id="ui-root"></div>
    `;const t=document.getElementById("canvas-container");this.worldOverlay=document.getElementById("world-overlay"),this.uiRoot=document.getElementById("ui-root"),this.arena3d=new Gm(t),this.arena3d.setShadowQuality(this.save.settings.quality),this.vfx=new Xm(this.arena3d.scene),this.entitiesGroup=new ae,this.arena3d.scene.add(this.entitiesGroup),this.menuShowcaseTowersGroup=new ae,this.arena3d.scene.add(this.menuShowcaseTowersGroup),ec(),this.loadShowcaseArena(this.save.selectedArenaIndex),this.bindGlobalInputs(),this.renderScreen("home"),window.addEventListener("resize",()=>{this.arena3d.resize(window.innerWidth,window.innerHeight)}),requestAnimationFrame(n=>this.loop(n))}loadShowcaseArena(e){for(this.arena3d.loadArena(e);this.menuShowcaseTowersGroup.children.length>0;)this.menuShowcaseTowersGroup.remove(this.menuShowcaseTowersGroup.children[0]);this.menuShowcaseTowersGroup.visible=!0;for(const t of["player","enemy"]){const n=Yl[t],i=t==="player"?Math.PI:0;for(const r of["left","right"]){const o=La(t,!1);o.root.position.set(n[r].x,0,n[r].z),o.root.rotation.y=i,this.menuShowcaseTowersGroup.add(o.root)}const a=La(t,!0);a.root.position.set(n.king.x,0,n.king.z),a.root.rotation.y=i,this.menuShowcaseTowersGroup.add(a.root)}}bindGlobalInputs(){window.addEventListener("keydown",e=>{if(!(this.screen!=="battle"||!this.engine)){if(e.key==="Escape"){e.preventDefault(),this.engine.phase!=="ended"&&this.togglePauseMenu();return}if(!(this.paused||this.engine.phase==="ended")&&(e.key==="1"||e.key==="2"||e.key==="3"||e.key==="4")){const t=Number(e.key)-1;this.selectHandSlot(this.selectedHandSlot===t?null:t)}}}),window.addEventListener("contextmenu",e=>{this.screen==="battle"&&(e.preventDefault(),(this.selectedHandSlot!==null||this.isDraggingCard)&&this.cancelDragAndSelection(!0))}),window.addEventListener("pointermove",e=>{if(this.screen!=="battle"||!this.engine||this.paused)return;const t=this.arena3d.screenToWorld(e.clientX,e.clientY);if(t&&(this.pointerWorldPos=Vn(t.x,t.z,.8)),this.dragSlotIndex!==null){const n=Math.hypot(e.clientX-this.dragStartPos.x,e.clientY-this.dragStartPos.y);!this.isDraggingCard&&n>9&&(this.isDraggingCard=!0,this.selectedHandSlot=this.dragSlotIndex,this.createDragGhost(this.engine.playerDeck.hand[this.dragSlotIndex])),this.isDraggingCard&&this.dragGhostEl&&(this.dragGhostEl.style.left=`${e.clientX}px`,this.dragGhostEl.style.top=`${e.clientY}px`)}}),window.addEventListener("pointerup",e=>{if(!(this.screen!=="battle"||!this.engine||this.paused)&&this.dragSlotIndex!==null){const t=this.dragSlotIndex,n=this.isDraggingCard;if(this.dragSlotIndex=null,this.isDraggingCard=!1,this.removeDragGhost(),n){if(!e.target?.closest(".battle-bottom-dock")){const a=this.arena3d.screenToWorld(e.clientX,e.clientY);if(a){const r=Vn(a.x,a.z,.8);this.tryDeploySlotAt(t,r.x,r.z)}}return}}}),this.arena3d.renderer.domElement.addEventListener("pointerdown",e=>{if(!(this.screen!=="battle"||!this.engine||this.paused)){if(e.button===2){this.cancelDragAndSelection(!0);return}if(e.button===0&&this.selectedHandSlot!==null){const t=this.arena3d.screenToWorld(e.clientX,e.clientY);if(t){const n=Vn(t.x,t.z,.8);this.tryDeploySlotAt(this.selectedHandSlot,n.x,n.z)}}}})}createDragGhost(e){this.removeDragGhost();const t=qe[e];if(!t)return;const n=document.createElement("div");n.className=`game-card rarity-${t.rarity} drag-card-ghost`,n.innerHTML=`
      <div class="card-cost-gem"><span>${t.cost}</span></div>
      <img class="card-portrait" src="${ji(t.id)}" alt="${t.name}" />
      <div class="card-footer"><div class="card-title">${t.name}</div></div>
    `,document.body.appendChild(n),this.dragGhostEl=n}removeDragGhost(){this.dragGhostEl&&(this.dragGhostEl.remove(),this.dragGhostEl=null)}selectHandSlot(e){this.selectedHandSlot=e,e!==null&&Be.play("card_select")}cancelDragAndSelection(e=!1){this.selectedHandSlot=null,this.dragSlotIndex=null,this.isDraggingCard=!1,this.removeDragGhost(),this.arena3d.updatePlacementPreview(null,0,0,!1,!1,!1),e&&Be.play("card_cancel")}tryDeploySlotAt(e,t,n){if(!this.engine)return;const i=this.engine.playerDeck.hand[e],a=qe[i];if(!a)return;if(this.engine.playerDeck.aether<a.cost){Be.play("card_error"),this.spawnFloatingScreenToast(t,.8,n,"YETERSİZ ÖZ!","#f43f5e");return}this.engine.playCard("player",e,t,n)?(this.selectedHandSlot=null,this.arena3d.updatePlacementPreview(null,0,0,!1,!1,!1)):(Be.play("card_error"),this.spawnFloatingScreenToast(t,.8,n,"GEÇERSİZ BÖLGE!","#f43f5e"))}spawnFloatingScreenToast(e,t,n,i,a){const r=this.arena3d.worldToScreen(e,t,n);if(!r.visible)return;const o=document.createElement("div");o.className="floating-combat-text",o.style.left=`${r.x}px`,o.style.top=`${r.y}px`,o.style.color=a,o.textContent=i,this.worldOverlay.appendChild(o),window.setTimeout(()=>o.remove(),880)}renderScreen(e){this.screen=e,this.closeModal(),this.hudRefs=null,this.clearWorldBars(),e!=="battle"&&(Be.stopArenaAmbience(),this.menuShowcaseTowersGroup.visible=!0,this.arena3d.updatePlacementPreview(null,0,0,!1,!1,!1)),e==="home"?this.renderHomeScreen():e==="collection"?this.renderCollectionScreen():e==="arenas"?this.renderArenasScreen():e==="battle"&&this.renderBattleHUD()}renderTopBar(e){return`
      <header class="top-bar">
        <div class="brand-block">
          <div class="brand-crest">KYK</div>
          <div>
            <h1 class="brand-title">KYK KULELERİ: Köksanat Liderleri</h1>
            <div class="brand-sub">3D Gerçek Zamanlı Strateji ve Kule Savunması</div>
          </div>
        </div>

        <nav class="nav-tabs">
          <button class="nav-tab ${e==="home"?"active":""}" data-nav="home">Savaş Meydanı</button>
          <button class="nav-tab ${e==="collection"?"active":""}" data-nav="collection">Deste & Koleksiyon</button>
          <button class="nav-tab ${e==="arenas"?"active":""}" data-nav="arenas">Arenalar</button>
        </nav>

        <div class="currency-strip">
          <div class="stat-pill trophy" title="Kupa Puanı">🏆 <span>${this.save.trophies}</span></div>
          <div class="stat-pill gold" title="Oyun İçi Altın">🪙 <span>${this.save.gold}</span></div>
          <button class="btn" id="btn-open-stats" title="Oyuncu İstatistikleri">📊 İstatistik</button>
          <button class="btn" id="btn-open-settings" title="Ayarlar">⚙️ Ayarlar</button>
        </div>
      </header>
    `}bindTopBarEvents(){this.uiRoot.querySelectorAll("[data-nav]").forEach(e=>{e.addEventListener("click",()=>{Be.play("ui_click");const t=e.dataset.nav;this.pendingSwapCardId=null,this.renderScreen(t)})}),document.getElementById("btn-open-stats")?.addEventListener("click",()=>{Be.play("ui_click"),this.openStatsModal()}),document.getElementById("btn-open-settings")?.addEventListener("click",()=>{Be.play("ui_click"),this.openSettingsModal()})}renderCardTileHTML(e,t){const n=qe[e];if(!n)return"";const i=this.save.collection[e]||{level:1,copies:0,unlocked:!1},a=Vs(i.level,n.rarity),r=sl(this.save,e),o=a?Math.min(100,Math.round(i.copies/a.copies*100)):100;return`
      <div class="game-card rarity-${n.rarity} ${i.unlocked?"":"locked"} ${t?.highlightSwap?"swap-highlight":""}" data-card-id="${n.id}">
        <div class="card-cost-gem"><span>${n.cost}</span></div>
        <div class="card-level-tag">${i.unlocked?`Sv.${i.level}`:"Kilitli"}</div>
        <img class="card-portrait" src="${ji(n.id)}" alt="${n.name}" />
        <div class="card-footer">
          <div class="card-title">${n.name}</div>
          ${t?.showUpgradeBar&&i.unlocked?`<div class="card-upgrade-bar"><div class="card-upgrade-fill ${r?"ready":""}" style="width:${o}%"></div></div>`:""}
        </div>
      </div>
    `}renderHomeScreen(){const e=this.save.decks[this.save.activeDeckIndex]||this.save.decks[0],t=il(e.cardIds),n=An[this.save.selectedArenaIndex]||An[0],i=this.save.settings.difficulty,a=[0,1,2,3].map(o=>{const l=this.save.chests[o];return l?`
          <div class="chest-slot filled" data-chest-id="${l.id}">
            <div class="chest-visual-box ${l.tier}"></div>
            <div style="font-size:0.82rem;font-weight:800;color:#fef08a">${l.name}</div>
            <div style="font-size:0.72rem;color:#4ade80;font-weight:800">Hemen Aç! (${l.cardCount} Kart)</div>
          </div>
        `:`
            <div class="chest-slot">
              <div style="font-size:1.3rem;opacity:0.35">🔒</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">Boş Sandık Yuvası</div>
              <div style="font-size:0.7rem;opacity:0.6">Zafer kazanarak doldur</div>
            </div>
          `}).join(""),r=Object.values(this.save.collection).filter(o=>o.unlocked).length;this.uiRoot.innerHTML=`
      <div class="menu-shell">
        ${this.renderTopBar("home")}

        <div class="home-grid">
          <!-- Sol Panel: Aktif Savaş Destesi -->
          <section class="glass-panel">
            <h2 class="panel-heading">
              <span>Aktif Savaş Destesi</span>
              <span style="color:#fde047">Ort. ${t} Öz</span>
            </h2>
            <div class="deck-slots-tabs">
              ${this.save.decks.map((o,l)=>`<button class="deck-slot-btn ${l===this.save.activeDeckIndex?"active":""}" data-quick-deck="${l}">Deste ${l+1}</button>`).join("")}
            </div>
            <div class="mini-deck-grid" style="margin-bottom:14px">
              ${e.cardIds.map(o=>this.renderCardTileHTML(o,{showUpgradeBar:!0})).join("")}
            </div>
            <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:10px">
              <span style="font-size:0.8rem;color:var(--text-muted)">Koleksiyon: <b>${r}/${ln.length}</b> Kart</span>
              <button class="btn btn-cyan" id="btn-goto-deck">Desteyi Düzenle</button>
            </div>
          </section>

          <!-- Merkez Panel: Arena & Savaş Başlatma -->
          <section class="center-stage">
            <div class="arena-banner-card" id="btn-change-arena">
              <div class="arena-tag">${this.save.practiceMode?"ANTRENMAN MODU (KUPASIZ)":`ARENA ${n.index+1} • KUPA SAVAŞI`}</div>
              <div class="arena-name-lg">${n.name}</div>
              <div style="font-size:0.84rem;color:var(--text-muted)">${n.subtitle} — Değiştirmek için tıkla</div>
            </div>

            <div style="display:flex;flex-direction:column;align-items:center;gap:14px;margin:auto 0">
              <div style="font-size:0.82rem;font-weight:800;color:#cbd5e1;letter-spacing:0.05em">RAKİP YAPAY ZEKÂ ZORLUĞU</div>
              <div class="difficulty-selector">
                <button class="diff-btn easy ${i==="easy"?"active":""}" data-diff="easy">Kolay</button>
                <button class="diff-btn normal ${i==="normal"?"active":""}" data-diff="normal">Normal</button>
                <button class="diff-btn hard ${i==="hard"?"active":""}" data-diff="hard">Zor</button>
              </div>
              <div style="font-size:0.78rem;color:var(--text-muted);max-width:420px">
                ${i==="easy"?"Temel mekanikleri öğrenmek için daha sakin tepki veren rakip komutan.":i==="normal"?"Tehditleri analiz eden, karşı hamle ve tank kombinasyonları kuran dengeli stratejist.":"Merkez savunma çekişleri, büyü zamanlaması ve zayıf kule baskısı uygulayan usta yapay zekâ!"}
              </div>

              <button class="btn btn-primary btn-battle" id="btn-start-battle">⚔️ Savaşa Başla!</button>
            </div>

            <div style="font-size:0.78rem;color:var(--text-muted)">
              Normal Süre: <b>3:00</b> • Son Dakika: <b>2x Öz Akışı</b> • Beraberlikte: <b>Ani Ölüm Uzatması</b>
            </div>
          </section>

          <!-- Sağ Panel: Savaş Sandıkları -->
          <section class="glass-panel">
            <h2 class="panel-heading">
              <span>Ganimet Sandıkları</span>
              <span>${this.save.chests.length}/4</span>
            </h2>
            <div class="chest-slots">
              ${a}
            </div>
            <div style="margin-top:12px;font-size:0.78rem;color:var(--text-muted);line-height:1.4">
              Maç kazanarak yeni sandıklar, altın ve kupa elde et. Sandıkları bekleme süresi olmadan hemen açabilirsin!
            </div>
          </section>
        </div>
      </div>
    `,this.bindTopBarEvents(),this.uiRoot.querySelectorAll("[data-quick-deck]").forEach(o=>{o.addEventListener("click",()=>{Be.play("ui_click"),this.save.activeDeckIndex=Number(o.dataset.quickDeck),Bt(this.save),this.renderHomeScreen()})}),this.uiRoot.querySelectorAll(".mini-deck-grid [data-card-id]").forEach(o=>{o.addEventListener("click",()=>{Be.play("ui_click"),this.openCardDetailModal(o.dataset.cardId)})}),document.getElementById("btn-goto-deck")?.addEventListener("click",()=>{Be.play("ui_click"),this.renderScreen("collection")}),document.getElementById("btn-change-arena")?.addEventListener("click",()=>{Be.play("ui_click"),this.renderScreen("arenas")}),this.uiRoot.querySelectorAll("[data-diff]").forEach(o=>{o.addEventListener("click",()=>{Be.play("ui_click"),this.save.settings.difficulty=o.dataset.diff,Bt(this.save),this.renderHomeScreen()})}),this.uiRoot.querySelectorAll("[data-chest-id]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.chestId,c=al(this.save,l);c&&(Be.play("chest_open"),this.renderHomeScreen(),this.openChestRewardModal(c))})}),document.getElementById("btn-start-battle")?.addEventListener("click",()=>{Be.play("match_start"),this.startMatch()})}renderCollectionScreen(){const e=this.save.decks[this.save.activeDeckIndex]||this.save.decks[0],t=il(e.cardIds),n=new Set(e.cardIds),i=[{id:"all",label:`Tümü (${ln.length})`},{id:"melee",label:"Yakın Dövüş"},{id:"ranged",label:"Uzak Mesafe"},{id:"air",label:"Hava"},{id:"tank",label:"Tank"},{id:"swarm",label:"Sürü"},{id:"support",label:"Destek & Şifa"},{id:"splash",label:"Alan Hasarı"},{id:"building",label:"Savunma Yapısı"},{id:"spell",label:"Büyü"},{id:"special",label:"Özel Yetenek"}],a=ln.filter(r=>this.activeCategoryFilter==="all"?!0:r.category===this.activeCategoryFilter).sort((r,o)=>{const l=this.save.collection[r.id]?.unlocked?0:1,c=this.save.collection[o.id]?.unlocked?0:1;return l!==c?l-c:r.cost-o.cost});this.uiRoot.innerHTML=`
      <div class="menu-shell">
        ${this.renderTopBar("collection")}

        <div class="collection-layout">
          <!-- Sol: 8 Kartlık Savaş Destesi Düzenleyici -->
          <section class="glass-panel">
            <h2 class="panel-heading">
              <span>Savaş Destesi (8 Kart)</span>
              <span style="color:#fde047">Ort. Maliyet: ${t} Öz</span>
            </h2>

            <div class="deck-slots-tabs">
              ${this.save.decks.map((r,o)=>`<button class="deck-slot-btn ${o===this.save.activeDeckIndex?"active":""}" data-deck-slot="${o}">Deste ${o+1}</button>`).join("")}
            </div>

            ${this.pendingSwapCardId?`
                  <div class="swap-banner">
                    <span><b>${qe[this.pendingSwapCardId]?.name}</b> için değiştirilecek yuvaya tıkla:</span>
                    <button class="btn" style="padding:4px 10px;font-size:0.76rem" id="btn-cancel-swap">İptal</button>
                  </div>
                `:'<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:6px">İncelemek, yükseltmek veya destene eklemek için herhangi bir karta tıkla.</div>'}

            <div class="active-deck-grid">
              ${e.cardIds.map(r=>this.renderCardTileHTML(r,{showUpgradeBar:!0,highlightSwap:!!this.pendingSwapCardId})).join("")}
            </div>

            <div style="margin-top:auto;display:flex;gap:10px">
              <button class="btn btn-primary" style="flex:1" id="btn-battle-from-deck">⚔️ Bu Desteyle Savaş</button>
            </div>
          </section>

          <!-- Sağ: Tüm Kart Koleksiyonu -->
          <section class="glass-panel" style="min-height:0">
            <div class="filter-bar">
              ${i.map(r=>`<button class="filter-chip ${this.activeCategoryFilter===r.id?"active":""}" data-filter="${r.id}">${r.label}</button>`).join("")}
            </div>

            <div class="collection-scroll">
              ${a.map(r=>{const o=n.has(r.id)?'<div style="font-size:0.68rem;color:#38bdf8;font-weight:800;text-align:center;margin-top:2px">✓ Destede</div>':"";return`<div>${this.renderCardTileHTML(r.id,{showUpgradeBar:!0})}${o}</div>`}).join("")}
            </div>
          </section>
        </div>
      </div>
    `,this.bindTopBarEvents(),this.uiRoot.querySelectorAll("[data-deck-slot]").forEach(r=>{r.addEventListener("click",()=>{Be.play("ui_click"),this.save.activeDeckIndex=Number(r.dataset.deckSlot),this.pendingSwapCardId=null,Bt(this.save),this.renderCollectionScreen()})}),document.getElementById("btn-cancel-swap")?.addEventListener("click",()=>{Be.play("card_cancel"),this.pendingSwapCardId=null,this.renderCollectionScreen()}),this.uiRoot.querySelectorAll("[data-filter]").forEach(r=>{r.addEventListener("click",()=>{Be.play("ui_click"),this.activeCategoryFilter=r.dataset.filter,this.renderCollectionScreen()})}),this.uiRoot.querySelectorAll(".active-deck-grid [data-card-id]").forEach((r,o)=>{r.addEventListener("click",()=>{const l=r.dataset.cardId;this.pendingSwapCardId?(e.cardIds.includes(this.pendingSwapCardId)||(e.cardIds[o]=this.pendingSwapCardId,Bt(this.save),Be.play("card_select")),this.pendingSwapCardId=null,this.renderCollectionScreen()):(Be.play("ui_click"),this.openCardDetailModal(l))})}),this.uiRoot.querySelectorAll(".collection-scroll [data-card-id]").forEach(r=>{r.addEventListener("click",()=>{Be.play("ui_click"),this.openCardDetailModal(r.dataset.cardId)})}),document.getElementById("btn-battle-from-deck")?.addEventListener("click",()=>{Be.play("match_start"),this.startMatch()})}renderArenasScreen(){const e=Fr(this.save.trophies);this.uiRoot.innerHTML=`
      <div class="menu-shell">
        ${this.renderTopBar("arenas")}

        <div class="arenas-grid">
          ${An.map(t=>{const n=t.index<=e,i=this.save.selectedArenaIndex===t.index,a=t.index===0?"linear-gradient(135deg, #15803d, #0d9488, #1e3a8a)":t.index===1?"linear-gradient(135deg, #451a03, #ea580c, #1c1917)":"linear-gradient(135deg, #1e3a8a, #38bdf8, #312e81)",r=ln.filter(o=>o.unlockArena===t.index).slice(0,4).map(o=>o.name).join(", ");return`
              <div class="arena-select-card ${i?"selected":""}">
                <div>
                  <div class="arena-preview-swatch" style="background:${a}">
                    <span>ARENA ${t.index+1} • ${t.requiredTrophies}+ KUPA</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <h2 style="margin:0;font-size:1.35rem">${t.name}</h2>
                    <span style="font-size:0.78rem;font-weight:800;color:${n?"#4ade80":"#fb7185"}">
                      ${n?"✓ AÇIK":`🔒 ${t.requiredTrophies} Kupa Gerekli`}
                    </span>
                  </div>
                  <div style="color:var(--gold);font-size:0.84rem;font-weight:700;margin:4px 0 10px 0">${t.subtitle}</div>
                  <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.45">${t.description}</p>
                  <div style="font-size:0.78rem;color:#cbd5e1;background:rgba(15,23,42,0.7);padding:8px 10px;border-radius:10px;margin-top:10px">
                    <b>Bu Arenanın Öne Çıkan Kartları:</b><br/>${r}...
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px">
                  <button class="btn ${i&&!this.save.practiceMode?"btn-primary":"btn-cyan"}"
                    data-select-ranked="${t.index}" ${n?"":"disabled"}>
                    ${i&&!this.save.practiceMode?"✓ Kupa Savaşı İçin Seçili":"Kupa Savaşı İçin Seç"}
                  </button>
                  <button class="btn" data-select-practice="${t.index}">
                    ${i&&this.save.practiceMode?"✓ Antrenman Arenası Seçili":"Antrenman Modunda Önizle / Oyna"}
                  </button>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `,this.bindTopBarEvents(),this.uiRoot.querySelectorAll("[data-select-ranked]").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.dataset.selectRanked);Be.play("ui_click"),this.save.selectedArenaIndex=n,this.save.practiceMode=!1,Bt(this.save),this.loadShowcaseArena(n),this.renderArenasScreen()})}),this.uiRoot.querySelectorAll("[data-select-practice]").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.dataset.selectPractice);Be.play("ui_click"),this.save.selectedArenaIndex=n,this.save.practiceMode=!0,Bt(this.save),this.loadShowcaseArena(n),this.renderArenasScreen()})})}openCardDetailModal(e){const t=qe[e];if(!t)return;const n=this.save.collection[e]||{level:1,copies:0,unlocked:!1},i=n.level,a=En(i),r=En(i+1),o=Vs(i,t.rarity),l=sl(this.save,e),d=(this.save.decks[this.save.activeDeckIndex]||this.save.decks[0]).cardIds.includes(e),f=Math.round(t.hp*a),h=o&&t.hp>0?Math.round(t.hp*r)-f:0,u=Math.round(t.damage*a),g=o&&t.damage>0?Math.round(t.damage*r)-u:0,v=t.shieldHp?Math.round(t.shieldHp*a):0,m=t.attackInterval>0&&t.type!=="spell"?Math.round(u/t.attackInterval):0;this.showModal(`
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="stat-pill" style="font-size:0.8rem">${Cm[t.rarity]}</span>
            <span class="stat-pill" style="font-size:0.8rem;color:#7dd3fc">${Rm[t.category]}</span>
            <span class="stat-pill" style="font-size:0.8rem;color:#fde047">${n.unlocked?`Seviye ${i}`:`Arena ${t.unlockArena+1}'de Açılır`}</span>
          </div>
          <button class="btn" id="btn-close-modal">✕ Kapat</button>
        </div>

        <div class="card-detail-grid">
          <div>
            <div style="width:195px">${this.renderCardTileHTML(t.id,{showUpgradeBar:!1})}</div>
            ${n.unlocked&&o?`<div style="margin-top:10px;text-align:center;font-size:0.82rem;color:#cbd5e1">
                    Kart Kopyası: <b>${n.copies} / ${o.copies}</b>
                  </div>`:""}
          </div>

          <div>
            <h2 style="margin:0;font-size:1.55rem">${t.name}</h2>
            <div style="color:var(--gold);font-weight:700;font-size:0.9rem;margin-bottom:8px">${t.subtitle}</div>
            <p style="margin:0 0 10px 0;font-size:0.9rem;color:#cbd5e1;line-height:1.45">${t.description}</p>

            <div class="ability-callout">
              <div style="font-weight:900;color:#e879f9;font-size:0.86rem">✨ ÖZEL YETENEK: ${t.abilityTitle}</div>
              <div style="font-size:0.84rem;color:#f1f5f9;margin-top:3px">${t.abilityDesc}</div>
            </div>

            <div class="stats-table">
              <div class="stat-box">
                <div class="stat-label">Öz Maliyeti</div>
                <div class="stat-val" style="color:#38bdf8">💧 ${t.cost} Öz</div>
              </div>
              <div class="stat-box">
                <div class="stat-label">Hedef Türü</div>
                <div class="stat-val">${t.targetLabel}</div>
              </div>
              ${t.hp>0?`<div class="stat-box">
                      <div class="stat-label">Sağlık (HP)</div>
                      <div class="stat-val">❤️ ${f} ${h>0?`<span class="stat-delta">+${h}</span>`:""}</div>
                    </div>`:""}
              ${v>0?`<div class="stat-box">
                      <div class="stat-label">Kalkan Dayanıklılığı</div>
                      <div class="stat-val">🛡️ ${v}</div>
                    </div>`:""}
              <div class="stat-box">
                <div class="stat-label">${t.specialAbility==="spell_haste_dome"?"Saniyelik Şifa":"Saldırı / Büyü Gücü"}</div>
                <div class="stat-val">⚔️ ${u} ${g>0?`<span class="stat-delta">+${g}</span>`:""}</div>
              </div>
              ${m>0?`<div class="stat-box">
                      <div class="stat-label">Saniye Başına Hasar / Hız</div>
                      <div class="stat-val">${m} DPS (${t.attackInterval}sn)</div>
                    </div>`:""}
              ${t.type==="troop"?`<div class="stat-box">
                      <div class="stat-label">Hareket Hızı</div>
                      <div class="stat-val">${t.moveSpeedLabel}</div>
                    </div>`:""}
              ${t.range>0?`<div class="stat-box">
                      <div class="stat-label">Saldırı Menzili</div>
                      <div class="stat-val">${t.minRange?`${t.minRange}m - ${t.range}m`:t.range<=1.7?"Yakın Dövüş":`${t.range}m`}</div>
                    </div>`:""}
              ${t.spawnCount>1?`<div class="stat-box">
                      <div class="stat-label">Birim Sayısı</div>
                      <div class="stat-val">x${t.spawnCount} Birlik</div>
                    </div>`:""}
              ${t.lifetime?`<div class="stat-box">
                      <div class="stat-label">Yaşam Süresi</div>
                      <div class="stat-val">⏱️ ${t.lifetime} Saniye</div>
                    </div>`:""}
              ${t.spellRadius?`<div class="stat-box">
                      <div class="stat-label">Etki Yarıçapı</div>
                      <div class="stat-val">🎯 ${t.spellRadius}m${t.spellDuration?` (${t.spellDuration}sn)`:""}</div>
                    </div>`:""}
            </div>

            <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap">
              ${n.unlocked&&o?`<button class="btn ${l?"btn-emerald":""}" id="btn-upgrade-card" ${l?"":"disabled"}>
                      ⬆️ Seviye Yükselt (${o.gold} 🪙 • ${n.copies}/${o.copies} Kart)
                    </button>`:n.unlocked?'<span class="stat-pill" style="color:#4ade80">★ Maksimum Seviye (10)</span>':""}
              ${n.unlocked&&!d?'<button class="btn btn-primary" id="btn-equip-card">🃏 Destede Kullan</button>':d?'<span class="stat-pill" style="color:#7dd3fc">✓ Aktif Destede</span>':""}
            </div>
          </div>
        </div>
      </div>
    `),document.getElementById("btn-close-modal")?.addEventListener("click",()=>{Be.play("ui_click"),this.closeModal()}),document.getElementById("btn-upgrade-card")?.addEventListener("click",()=>{Um(this.save,t.id).ok&&(Be.play("upgrade"),this.screen==="home"&&this.renderHomeScreen(),this.screen==="collection"&&this.renderCollectionScreen(),this.openCardDetailModal(t.id))}),document.getElementById("btn-equip-card")?.addEventListener("click",()=>{Be.play("card_select"),this.pendingSwapCardId=t.id,this.closeModal(),this.renderScreen("collection")})}openChestRewardModal(e){this.showModal(`
      <div class="modal-card" style="text-align:center">
        <div style="font-size:0.82rem;font-weight:800;color:var(--gold);letter-spacing:0.08em">GANİMET SANDIĞI AÇILDI!</div>
        <h2 style="margin:6px 0 12px 0;font-size:1.75rem">${e.chest.name}</h2>

        <div class="stat-pill gold" style="display:inline-flex;font-size:1.2rem;padding:10px 24px;margin-bottom:8px">
          🪙 +${e.goldEarned} Altın Kazanıldı!
        </div>

        <div class="chest-rewards-grid">
          ${e.cards.map((t,n)=>`
              <div class="chest-pull-item" style="animation-delay:${n*.12}s">
                ${t.isNewUnlock?'<div class="new-badge">★ YENİ KART!</div>':'<div style="height:22px"></div>'}
                ${this.renderCardTileHTML(t.cardId)}
                <div style="margin-top:6px;font-weight:900;color:#fde047">x${t.count} Kopya</div>
              </div>
            `).join("")}
        </div>

        <button class="btn btn-primary" style="padding:12px 34px;font-size:1.05rem" id="btn-claim-chest">Harika! Koleksiyona Ekle</button>
      </div>
    `),document.getElementById("btn-claim-chest")?.addEventListener("click",()=>{Be.play("ui_click"),this.closeModal(),this.screen==="home"&&this.renderHomeScreen()})}openStatsModal(){const e=this.save.stats,t=e.matchesPlayed>0?Math.round(e.wins/e.matchesPlayed*100):0;let n="Henüz Yok",i=0;for(const[r,o]of Object.entries(e.cardUsageCounts))o>i&&qe[r]&&(i=o,n=`${qe[r].name} (${o} kez)`);const a=Object.values(this.save.collection).filter(r=>r.unlocked).length;this.showModal(`
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h2 style="margin:0">📊 Komutan İstatistikleri</h2>
          <button class="btn" id="btn-close-modal">✕ Kapat</button>
        </div>

        <div class="stats-table">
          <div class="stat-box"><div class="stat-label">Mevcut / En Yüksek Kupa</div><div class="stat-val" style="color:#fde047">🏆 ${this.save.trophies} / ${e.highestTrophies}</div></div>
          <div class="stat-box"><div class="stat-label">Kazanma Oranı</div><div class="stat-val" style="color:#4ade80">%${t} (${e.wins}G - ${e.losses}M - ${e.draws}B)</div></div>
          <div class="stat-box"><div class="stat-label">Toplam Karşılaşma</div><div class="stat-val">${e.matchesPlayed}</div></div>
          <div class="stat-box"><div class="stat-label">3 Kule (Ana Üs) Zaferi</div><div class="stat-val">👑 ${e.threeCrownWins}</div></div>
          <div class="stat-box"><div class="stat-label">Yıkılan Düşman Kulesi</div><div class="stat-val">🏰 ${e.towersDestroyed}</div></div>
          <div class="stat-box"><div class="stat-label">Açılan Sandık Sayısı</div><div class="stat-val">📦 ${e.chestsOpened}</div></div>
          <div class="stat-box"><div class="stat-label">Oynanan Kart / Harcanan Öz</div><div class="stat-val">${e.totalCardsPlayed} Kart • ${e.totalAetherSpent} Öz</div></div>
          <div class="stat-box"><div class="stat-label">Açılan Koleksiyon</div><div class="stat-val">${a} / ${ln.length} Kart</div></div>
          <div class="stat-box" style="grid-column:span 2"><div class="stat-label">En Çok Tercih Edilen Kart</div><div class="stat-val" style="color:#7dd3fc">${n}</div></div>
        </div>
      </div>
    `),document.getElementById("btn-close-modal")?.addEventListener("click",()=>{Be.play("ui_click"),this.closeModal()})}openSettingsModal(e=!1){const t=this.save.settings;this.showModal(`
      <div class="modal-card" style="max-width:540px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h2 style="margin:0">${e?"⏸️ Oyun Duraklatıldı":"⚙️ Oyun Ayarları"}</h2>
          <button class="btn" id="btn-close-modal">✕ ${e?"Devam Et":"Kapat"}</button>
        </div>

        <div class="slider-row">
          <span>Genel Ses Seviyesi</span>
          <input type="range" id="rng-master" min="0" max="100" value="${Math.round(t.masterVolume*100)}" />
        </div>
        <div class="slider-row">
          <span>Savaş ve Efekt Sesleri</span>
          <input type="range" id="rng-sfx" min="0" max="100" value="${Math.round(t.sfxVolume*100)}" />
        </div>
        <div class="slider-row">
          <span>Arena Atmosfer Müziği</span>
          <input type="range" id="rng-music" min="0" max="100" value="${Math.round(t.musicVolume*100)}" />
        </div>
        <div class="slider-row">
          <span>Tüm Sesleri Sustur</span>
          <input type="checkbox" id="chk-mute" ${t.muted?"checked":""} style="transform:scale(1.3)" />
        </div>
        <div class="slider-row">
          <span>Hasar Sayılarını Göster</span>
          <input type="checkbox" id="chk-dmg" ${t.showDamageNumbers?"checked":""} style="transform:scale(1.3)" />
        </div>
        <div class="slider-row">
          <span>Grafik Kalitesi</span>
          <button class="btn" id="btn-quality">${t.quality==="high"?"Yüksek (Tam Gölge & 2x DPI)":"Orta (Performans)"}</button>
        </div>

        <div style="display:flex;justify-content:space-between;gap:12px;margin-top:22px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12)">
          ${e?`
                <button class="btn btn-primary" style="flex:1" id="btn-resume-battle">▶️ Savaşa Devam Et</button>
                <button class="btn btn-danger" id="btn-surrender">🏳️ Maçtan Çekil</button>
              `:`
                <button class="btn btn-danger" id="btn-reset-save">🗑️ İlerlemeyi Sıfırla</button>
                <button class="btn btn-primary" id="btn-save-settings">Tamam</button>
              `}
        </div>
      </div>
    `);const n=()=>{t.masterVolume=Number(document.getElementById("rng-master").value)/100,t.sfxVolume=Number(document.getElementById("rng-sfx").value)/100,t.musicVolume=Number(document.getElementById("rng-music").value)/100,t.muted=document.getElementById("chk-mute").checked,t.showDamageNumbers=document.getElementById("chk-dmg").checked,Be.applySettings(t),Bt(this.save)};["rng-master","rng-sfx","rng-music","chk-mute","chk-dmg"].forEach(a=>{document.getElementById(a)?.addEventListener("input",n)}),document.getElementById("btn-quality")?.addEventListener("click",a=>{t.quality=t.quality==="high"?"medium":"high",a.currentTarget.textContent=t.quality==="high"?"Yüksek (Tam Gölge & 2x DPI)":"Orta (Performans)",this.arena3d.setShadowQuality(t.quality),Bt(this.save)});const i=()=>{Be.play("ui_click"),this.paused=!1,this.closeModal()};document.getElementById("btn-close-modal")?.addEventListener("click",i),document.getElementById("btn-save-settings")?.addEventListener("click",i),document.getElementById("btn-resume-battle")?.addEventListener("click",i),document.getElementById("btn-surrender")?.addEventListener("click",()=>{Be.play("defeat"),this.paused=!1,this.closeModal(),this.cleanupBattleScene(),this.loadShowcaseArena(this.save.selectedArenaIndex),this.renderScreen("home")}),document.getElementById("btn-reset-save")?.addEventListener("click",a=>{const r=a.currentTarget;if(r.dataset.confirm!=="yes"){r.dataset.confirm="yes",r.textContent="⚠️ Emin misin? Tekrar Tıkla";return}this.save=km(),Be.applySettings(this.save.settings),this.closeModal(),this.loadShowcaseArena(0),this.renderScreen("home")})}togglePauseMenu(){this.paused?(this.paused=!1,this.closeModal()):(this.paused=!0,this.cancelDragAndSelection(!1),this.openSettingsModal(!0))}showModal(e){this.closeModal();const t=document.createElement("div");t.className="modal-backdrop",t.innerHTML=e,t.addEventListener("click",n=>{n.target===t&&(this.paused&&(this.paused=!1),this.closeModal())}),document.body.appendChild(t),this.modalEl=t}closeModal(){this.modalEl&&(this.modalEl.remove(),this.modalEl=null)}startMatch(){this.cleanupBattleScene(),this.menuShowcaseTowersGroup.visible=!1;const e=this.save.selectedArenaIndex;this.arena3d.loadArena(e),this.arena3d.camera.position.set(0,34.5,22.8),this.arena3d.camera.lookAt(0,0,.1);const t=this.save.decks[this.save.activeDeckIndex]||this.save.decks[0],n={};let i=0;for(const[l,c]of Object.entries(this.save.collection))n[l]=c.level;for(const l of t.cardIds)i+=n[l]||1;const a=Math.max(1,Math.round(i/t.cardIds.length)),r=this.save.settings.difficulty,o=jm(r,e,a);this.engine=new qm({playerDeckIds:t.cardIds,enemyDeckIds:o.deckIds,playerCardLevels:n,enemyCardLevels:o.cardLevels,arenaIndex:e,difficulty:r,practiceMode:this.save.practiceMode}),this.opponentAI=new Zm(r),this.paused=!1,this.selectedHandSlot=null,Be.startArenaAmbience(e),this.renderScreen("battle"),this.showBattleBanner(`${An[e].name.toUpperCase()} — SAVAŞ BAŞLADI!`)}renderBattleHUD(){const e={easy:"Kolay YZ",normal:"Normal YZ",hard:"Usta YZ"},t=this.save.settings.difficulty;this.uiRoot.innerHTML=`
      <div class="battle-hud">
        <!-- Sol Taktik Kanat: Süre ve Skor Tablosu (Kulelerin üstünü kapatmaz!) -->
        <div class="battle-left-wing">
          <div class="clock-box" id="battle-clock-box">
            <div>
              <div class="clock-phase" id="battle-clock-phase">Normal Süre</div>
              <div style="font-size:0.7rem;color:var(--text-muted)">${An[this.save.selectedArenaIndex].name}</div>
            </div>
            <div class="clock-time" id="battle-clock-time">03:00</div>
          </div>

          <div class="combatant-badge enemy">
            <div>
              <div style="font-size:0.68rem;color:#fda4af;font-weight:800">RAKİP (${e[t]})</div>
              <div style="font-weight:900;font-size:0.88rem">Kızıl Köksanat Muhafızı</div>
            </div>
            <div class="crown-pips" id="enemy-crowns">
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
            </div>
          </div>

          <div class="combatant-badge player">
            <div>
              <div style="font-size:0.68rem;color:#7dd3fc;font-weight:800">SAFİR KOMUTAN</div>
              <div style="font-weight:900;font-size:0.88rem">${this.save.playerName}</div>
            </div>
            <div class="crown-pips" id="player-crowns">
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
              <div class="crown-pip">♛</div>
            </div>
          </div>
        </div>

        <!-- Sağ Üst: Duraklatma -->
        <div class="battle-top-right">
          <button class="btn interactive" id="btn-pause-battle" title="Duraklat (ESC)">⏸️ Duraklat (ESC)</button>
        </div>

        <!-- Orta Duyuru Şeridi -->
        <div class="battle-banner" id="battle-banner" style="opacity:0"></div>

        <!-- Sağ Taktik Komuta Paneli: Öz Barı, 4 El Kartı ve Sıradaki Kart -->
        <div class="battle-bottom-dock">
          <div class="dock-header-row">
            <div>
              <div style="font-size:0.74rem;font-weight:900;color:#7dd3fc;letter-spacing:0.05em">SAVAŞ DESTESİ</div>
              <div style="font-size:0.68rem;color:var(--text-muted)">1-4 Tuşu veya Fareyle Seç</div>
            </div>
            <div class="next-card-box">
              <div class="next-label">Sıradaki</div>
              <div class="next-card-mini" id="next-card-slot"></div>
            </div>
          </div>

          <div class="aether-bar-row">
            <div class="aether-count-orb" id="aether-orb">5</div>
            <div class="aether-track">
              <div class="aether-fill" id="aether-fill"></div>
              <div class="aether-ticks">
                <div></div><div></div><div></div><div></div><div></div>
                <div></div><div></div><div></div><div></div><div></div>
              </div>
            </div>
          </div>

          <div class="hand-row">
            <div class="hand-slot-wrap" data-slot="0"></div>
            <div class="hand-slot-wrap" data-slot="1"></div>
            <div class="hand-slot-wrap" data-slot="2"></div>
            <div class="hand-slot-wrap" data-slot="3"></div>
          </div>

          <div class="controls-hint" style="text-align:center">
            Sol Tık / Sürükle: Yerleştir • <b>Sağ Tık</b>: İptal
          </div>
        </div>
      </div>
    `,document.getElementById("btn-pause-battle")?.addEventListener("click",()=>{this.togglePauseMenu()});const n=[];this.uiRoot.querySelectorAll(".hand-slot-wrap").forEach((i,a)=>{const r=document.createElement("div");i.appendChild(r),n.push({root:i,inner:r,cardId:""}),i.addEventListener("pointerdown",o=>{if(o.button===2){this.cancelDragAndSelection(!0);return}o.button!==0||this.paused||!this.engine||(o.stopPropagation(),this.dragSlotIndex=a,this.dragStartPos={x:o.clientX,y:o.clientY},this.selectedHandSlot===a?this.selectHandSlot(null):this.selectHandSlot(a))})}),this.hudRefs={clockBox:document.getElementById("battle-clock-box"),clockTime:document.getElementById("battle-clock-time"),clockPhase:document.getElementById("battle-clock-phase"),banner:document.getElementById("battle-banner"),aetherOrb:document.getElementById("aether-orb"),aetherFill:document.getElementById("aether-fill"),handSlots:n,nextCardContainer:document.getElementById("next-card-slot"),lastNextCardId:"",playerCrowns:Array.from(document.querySelectorAll("#player-crowns .crown-pip")),enemyCrowns:Array.from(document.querySelectorAll("#enemy-crowns .crown-pip"))},this.updateBattleHUDDOM()}showBattleBanner(e){this.hudRefs&&(this.hudRefs.banner.textContent=e,this.hudRefs.banner.style.opacity="1",this.bannerTimeout!==null&&window.clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{this.hudRefs&&(this.hudRefs.banner.style.opacity="0")},2400))}updateBattleHUDDOM(){if(!this.engine||!this.hudRefs)return;const e=this.engine,t=this.hudRefs,n=Math.max(0,Math.ceil(e.timeRemaining)),i=String(Math.floor(n/60)).padStart(2,"0"),a=String(n%60).padStart(2,"0");t.clockTime.textContent=`${i}:${a}`,e.phase==="overtime"?(t.clockBox.classList.add("overtime"),t.clockPhase.textContent=e.timeRemaining<=30?"UZATMA • 3x ÖZ!":"UZATMA • ANİ ÖLÜM"):e.phase==="double_aether"?(t.clockBox.classList.remove("overtime"),t.clockPhase.textContent="2x ÖZ AKIŞI"):(t.clockBox.classList.remove("overtime"),t.clockPhase.textContent="Normal Süre"),t.playerCrowns.forEach((l,c)=>l.classList.toggle("earned",c<e.playerCrowns)),t.enemyCrowns.forEach((l,c)=>l.classList.toggle("earned",c<e.enemyCrowns));const r=e.playerDeck.aether;t.aetherOrb.textContent=String(Math.floor(r)),t.aetherFill.style.width=`${Math.min(100,r*10)}%`;for(let l=0;l<4;l++){const c=e.playerDeck.hand[l],d=t.handSlots[l];if(!c||!qe[c])continue;const f=qe[c],h=e.playerCardLevels[c]||1;d.cardId!==c&&(d.cardId=c,d.inner.className=`game-card hand-card rarity-${f.rarity}`,d.inner.innerHTML=`
          <div class="card-cost-gem"><span>${f.cost}</span></div>
          <div class="card-level-tag">Sv.${h}</div>
          <div class="hotkey-pill">${l+1}</div>
          <img class="card-portrait" src="${ji(f.id)}" alt="${f.name}" />
          <div class="card-footer"><div class="card-title">${f.name}</div></div>
        `),d.inner.classList.toggle("selected",this.selectedHandSlot===l),d.inner.classList.toggle("unaffordable",r<f.cost)}const o=e.playerDeck.drawQueue[0];if(o&&t.lastNextCardId!==o&&qe[o]){t.lastNextCardId=o;const l=qe[o];t.nextCardContainer.innerHTML=`
        <div class="game-card rarity-${l.rarity}" style="width:100%;height:100%;pointer-events:none">
          <div class="card-cost-gem" style="transform:rotate(-45deg) scale(0.75);top:1px;left:1px"><span>${l.cost}</span></div>
          <img class="card-portrait" style="height:100%" src="${ji(l.id)}" alt="${l.name}" />
        </div>
      `}}handleMatchFinished(){if(!this.engine)return;const e=this.engine;this.cancelDragAndSelection(!1);const t=e.buildMatchSummary({trophyDelta:0,goldEarned:0,chestEarned:null}),n=Nm(this.save,e.winner||"draw",e.playerCrowns,e.enemyCrowns,e.practiceMode,e.arenaIndex,e.difficulty,t.playerStats,e.playerDeck.cardPlayCounts),i=e.buildMatchSummary(n),a=i.winner==="player"?"🏆 ZAFER!":i.winner==="enemy"?"⚔️ YENİLGİ":"⚖️ BERABERLİK",r=i.winner==="player"?"#fde047":i.winner==="enemy"?"#fb7185":"#7dd3fc",o=i.playerStats.mvpCardId?qe[i.playerStats.mvpCardId]:null;this.showModal(`
      <div class="modal-card" style="max-width:680px;text-align:center">
        <h1 style="margin:0;font-size:2.3rem;color:${r}">${a}</h1>
        <div style="color:#cbd5e1;font-size:0.95rem;margin:6px 0 14px 0">${i.reason}</div>

        <!-- Kule Skoru -->
        <div style="display:flex;justify-content:center;align-items:center;gap:26px;margin-bottom:16px">
          <div>
            <div style="font-size:0.75rem;color:#7dd3fc;font-weight:800">SEN</div>
            <div style="font-size:2rem;font-weight:900">👑 ${i.playerCrowns}</div>
          </div>
          <div style="font-size:1.4rem;color:var(--text-muted);font-weight:900">—</div>
          <div>
            <div style="font-size:0.75rem;color:#fda4af;font-weight:800">RAKİP</div>
            <div style="font-size:2rem;font-weight:900">${i.enemyCrowns} 👑</div>
          </div>
        </div>

        <!-- Kazanılan Ödüller -->
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:14px">
          <div class="stat-pill trophy">
            🏆 ${i.practiceMode?"Antrenman (0 Kupa)":i.trophyDelta>=0?`+${i.trophyDelta} Kupa`:`${i.trophyDelta} Kupa`}
          </div>
          <div class="stat-pill gold">🪙 +${i.goldEarned} Altın</div>
          ${i.chestEarned?`<div class="stat-pill" style="border-color:#4ade80;color:#4ade80">📦 ${i.chestEarned.name} Kazanıldı!</div>`:""}
        </div>

        <!-- Detaylı Maç Sonu İstatistikleri -->
        <div class="match-stats-compare">
          <div style="font-weight:900;color:#38bdf8">${i.playerStats.towerDamage}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Kulelere Verilen Hasar</div>
          <div style="font-weight:900;color:#fb7185">${i.enemyStats.towerDamage}</div>

          <div style="font-weight:900;color:#38bdf8">${i.playerStats.totalDamage}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Toplam Savaş Hasarı</div>
          <div style="font-weight:900;color:#fb7185">${i.enemyStats.totalDamage}</div>

          <div style="font-weight:900;color:#38bdf8">${i.playerStats.cardsPlayed} Kart (${i.playerStats.aetherSpent} Öz)</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Kullanılan Kart & Öz</div>
          <div style="font-weight:900;color:#fb7185">${i.enemyStats.cardsPlayed} Kart (${i.enemyStats.aetherSpent} Öz)</div>

          <div style="font-weight:900;color:#38bdf8">${i.playerStats.unitsKilled}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Yok Edilen Birlik</div>
          <div style="font-weight:900;color:#fb7185">${Math.floor(i.durationSec/60)}dk ${i.durationSec%60}sn</div>
        </div>

        ${o?`
              <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:18px;background:rgba(15,23,42,0.6);padding:8px 14px;border-radius:12px">
                <img src="${ji(o.id)}" style="width:44px;height:48px;border-radius:8px;border:1.5px solid #fde047;object-fit:cover" />
                <div style="text-align:left">
                  <div style="font-size:0.74rem;color:var(--gold);font-weight:800">★ MAÇIN EN ETKİLİ KARTI</div>
                  <div style="font-weight:800;font-size:0.92rem">${o.name} (${i.playerStats.mvpCardDamage} Hasar)</div>
                </div>
              </div>
            `:""}

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          ${i.chestEarned?'<button class="btn btn-emerald" id="btn-open-earned-chest">📦 Kazanılan Sandığı Aç!</button>':""}
          <button class="btn btn-primary" id="btn-rematch">⚔️ Tekrar Savaş</button>
          <button class="btn" id="btn-back-home">🏠 Ana Menüye Dön</button>
        </div>
      </div>
    `),document.getElementById("btn-open-earned-chest")?.addEventListener("click",()=>{if(!i.chestEarned)return;const l=al(this.save,i.chestEarned.id);this.cleanupBattleScene(),this.loadShowcaseArena(this.save.selectedArenaIndex),this.renderScreen("home"),l&&(Be.play("chest_open"),this.openChestRewardModal(l))}),document.getElementById("btn-rematch")?.addEventListener("click",()=>{this.closeModal(),Be.play("match_start"),this.startMatch()}),document.getElementById("btn-back-home")?.addEventListener("click",()=>{Be.play("ui_click"),this.closeModal(),this.cleanupBattleScene(),this.loadShowcaseArena(this.save.selectedArenaIndex),this.renderScreen("home")})}syncBattle3DEntities(e){if(!this.engine)return;const t=new Set;for(const n of this.engine.entities){t.add(n.uid);let i=this.entityRigs.get(n.uid);i||(i=n.isTower?La(n.team,n.isKingTower):ts(n.cardId,n.team,!n.isBuilding),i.root.position.set(n.x,0,n.z),i.root.rotation.y=n.facing,this.entityRigs.set(n.uid,i),this.entitiesGroup.add(i.root)),zm(i,n,e),this.syncEntityHealthBar(n)}for(const[n,i]of this.entityRigs.entries())t.has(n)||(this.entitiesGroup.remove(i.root),this.entityRigs.delete(n));for(const[n,i]of this.entityBars.entries())t.has(n)||(i.root.remove(),this.entityBars.delete(n))}syncEntityHealthBar(e){if(e.dead||e.isBomb){const a=this.entityBars.get(e.uid);a&&(a.root.remove(),this.entityBars.delete(e.uid));return}let t=this.entityBars.get(e.uid);if(!t){const a=!e.isTower&&!e.isBuilding&&e.maxHp<=220,r=document.createElement("div");if(r.className=`world-hp-bar ${e.isTower?"tower":a?"swarm":""}`,!e.isTower){const h=document.createElement("div");h.className=`unit-name-label ${e.team==="enemy"?"enemy":""}`,h.textContent=e.name,r.appendChild(h)}const o=e.isTower?document.createElement("div"):null;o&&(o.className="tower-hp-num",r.appendChild(o));const l=document.createElement("div");l.className="shield-track";const c=document.createElement("div");c.className="shield-fill",l.appendChild(c),r.appendChild(l);const d=document.createElement("div");d.className="hp-track";const f=document.createElement("div");f.className=`hp-fill ${e.team==="enemy"?"enemy":""}`,d.appendChild(f),r.appendChild(d),this.worldOverlay.appendChild(r),t={root:r,hpFill:f,shieldTrack:l,shieldFill:c,numEl:o},this.entityBars.set(e.uid,t)}const n=e.isTower?e.isKingTower?4.35:3.65:e.isFlying?3.3:e.mass>=4.2?2.55:!e.isBuilding&&e.maxHp<=220?1.65:2.22,i=this.arena3d.worldToScreen(e.x,n,e.z);if(!i.visible){t.root.style.display="none";return}t.root.style.display="flex",t.root.style.left=`${i.x}px`,t.root.style.top=`${i.y}px`,t.hpFill.style.width=`${Math.max(0,Math.min(100,e.hp/e.maxHp*100))}%`,e.maxShieldHp>0&&e.shieldHp>0?(t.shieldTrack.style.display="block",t.shieldFill.style.width=`${Math.max(0,Math.min(100,e.shieldHp/e.maxShieldHp*100))}%`):t.shieldTrack.style.display="none",t.numEl&&(t.numEl.textContent=`${Math.ceil(e.hp)}`)}processBattleEvents(e){this.vfx.handleBattleEvents(e);for(const t of e)t.soundId&&Be.play(t.soundId),t.type==="phase_change"||t.type==="tower_awake"?t.text&&this.showBattleBanner(t.text):t.type==="floating_text"&&t.text?this.spawnFloatingScreenToast(t.x,t.y,t.z,t.text,t.color||"#fde047"):t.type==="hit"&&this.save.settings.showDamageNumbers&&t.value&&t.value>=45?this.spawnFloatingScreenToast(t.x+(Math.random()-.5)*.4,t.y,t.z,`-${t.value}`,t.team==="player"?"#fef08a":"#fda4af"):t.type==="match_end"&&window.setTimeout(()=>this.handleMatchFinished(),450)}clearWorldBars(){this.worldOverlay.innerHTML="",this.entityBars.clear()}cleanupBattleScene(){for(this.engine=null,this.opponentAI=null;this.entitiesGroup.children.length>0;)this.entitiesGroup.remove(this.entitiesGroup.children[0]);this.entityRigs.clear(),this.clearWorldBars(),this.vfx.clearAll(),this.arena3d.updatePlacementPreview(null,0,0,!1,!1,!1)}loop(e){const t=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)/1e3));if(this.lastFrameTime=e,this.totalAppElapsed+=t,this.screen==="battle"&&this.engine){if(!this.paused){this.opponentAI&&this.engine.phase!=="ended"&&this.opponentAI.update(this.engine,t);const n=this.engine.step(t);n.length>0&&this.processBattleEvents(n),this.syncBattle3DEntities(t),this.vfx.syncSimulation(this.engine.entities,this.engine.projectiles,this.engine.zones,t),this.updateBattleHUDDOM();const i=this.selectedHandSlot!==null?this.engine.playerDeck.hand[this.selectedHandSlot]:null;if(i&&this.engine.phase!=="ended"){const a=this.engine.canDeployCard("player",i,this.pointerWorldPos.x,this.pointerWorldPos.z);this.arena3d.updatePlacementPreview(i,this.pointerWorldPos.x,this.pointerWorldPos.z,a,this.engine.isTowerDown("enemy","left"),this.engine.isTowerDown("enemy","right"))}else this.arena3d.updatePlacementPreview(null,0,0,!1,!1,!1)}}else{const n=Math.sin(this.totalAppElapsed*.22)*4.5;this.arena3d.camera.position.set(n,26.5,22.5),this.arena3d.camera.lookAt(0,.5,0)}this.arena3d.updateEnvironment(t,this.totalAppElapsed),this.arena3d.render(),requestAnimationFrame(n=>this.loop(n))}}const rl=document.getElementById("app");rl&&new Jm(rl);
