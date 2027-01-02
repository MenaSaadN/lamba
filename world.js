var World=(()=>{var lr=Object.defineProperty;var Yl=Object.getOwnPropertyDescriptor;var Zl=Object.getOwnPropertyNames;var Jl=Object.prototype.hasOwnProperty;var $l=(i,t)=>{for(var e in t)lr(i,e,{get:t[e],enumerable:!0})},Kl=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Zl(t))!Jl.call(i,s)&&s!==e&&lr(i,s,{get:()=>t[s],enumerable:!(n=Yl(t,s))||n.enumerable});return i};var jl=i=>Kl(lr({},"__esModule",{value:!0}),i);var $p={};$l($p,{start:()=>Jp});var Ql=0,mo=1,tc=2;var Sl=1,ec=2,yn=3,Un=0,ke=1,Mn=2,Qe=0,bi=1,go=2,_o=3,vo=4,as=5,rn=100,nc=101,ic=102,sc=103,rc=104,ac=200,si=201,oc=202,lc=203,Gr=204,$i=205,cc=206,hc=207,uc=208,dc=209,fc=210,pc=211,mc=212,gc=213,_c=214,kr=0,Vr=1,Hr=2,Ai=3,Wr=4,Xr=5,qr=6,Yr=7,bl=0,vc=1,xc=2,Dn=0,yc=1,Mc=2,Sc=3,io=4,bc=5,wc=6,Ec=7;var wl=300,Ci=301,Ri=302,Ki=303,Zr=304,sr=306,Jr=1e3,Qn=1001,$r=1002,Ye=1003,Tc=1004;var cs=1005;var je=1006,cr=1007;var ti=1008;var wn=1009,El=1010,Tl=1011,ji=1012,so=1013,ei=1014,dn=1015,os=1016,ro=1017,ao=1018,Pi=1020,Al=35902,Cl=1021,Rl=1022,an=1023,Pl=1024,Il=1025,wi=1026,Ii=1027,oo=1028,lo=1029,Nl=1030,co=1031;var ho=1033,Ds=33776,Us=33777,Fs=33778,Os=33779,Kr=35840,jr=35841,Qr=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37808,ra=37809,aa=37810,oa=37811,la=37812,ca=37813,ha=37814,ua=37815,da=37816,fa=37817,pa=37818,ma=37819,ga=37820,_a=37821,Bs=36492,va=36494,xa=36495,Ll=36283,ya=36284,Ma=36285,Sa=36286;var zs=2300,ba=2301,hr=2302,xo=2400,yo=2401,Mo=2402;var Ac=3200,Cc=3201;var Dl=0,Rc=1,Ln="",Pe="srgb",Oi="srgb-linear",rr="linear",he="srgb";var oi=7680;var So=519,Pc=512,Ic=513,Nc=514,Ul=515,Lc=516,Dc=517,Uc=518,Fc=519,bo=35044,Fl=35048;var wo="300 es",Sn=2e3,Gs=2001,Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ur=Math.PI/180,wa=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function dr(i,t,e){return(1-e)*i+e*t}function Gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],h=s[6],E=s[1],w=s[4],M=s[7],z=s[2],T=s[5],R=s[8];return r[0]=a*x+o*E+l*z,r[3]=a*m+o*w+l*T,r[6]=a*h+o*M+l*R,r[1]=c*x+u*E+d*z,r[4]=c*m+u*w+d*T,r[7]=c*h+u*M+d*R,r[2]=f*x+p*E+g*z,r[5]=f*m+p*w+g*T,r[8]=f*h+p*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fr.makeScale(t,e)),this}rotate(t){return this.premultiply(fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fr=new Zt;function Ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bc(){let i=Qi("canvas");return i.style.display="block",i}var Eo={};function Yi(i){i in Eo||(Eo[i]=!0,console.warn(i))}function zc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gc(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kc(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?rr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var To=[.64,.33,.3,.6,.15,.06],Ao=[.2126,.7152,.0722],Co=[.3127,.329],Ro=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Po=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Oi]:{primaries:To,whitePoint:Co,transfer:rr,toXYZ:Ro,fromXYZ:Po,luminanceCoefficients:Ao,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:To,whitePoint:Co,transfer:he,toXYZ:Ro,fromXYZ:Po,luminanceCoefficients:Ao,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var li,Ea=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=Qi("canvas")),li.width=t.width,li.height=t.height;let n=li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vc=0,ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pr(s[a].image)):r.push(pr(s[a]))}else r=pr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hc=0,Ve=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=je,a=ti,o=an,l=wn,c=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=ls(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=wl;Ve.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(p+1)/2,z=(h+1)/2,T=(u+f)/4,R=(d+x)/4,L=(g+m)/4;return w>M&&w>z?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=R/n):M>z?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=L/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=R/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-x)/E,this.z=(f-u)/E,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Fn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ks(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vs=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==f||c!==p||u!==g){let m=1-o,h=l*f+c*p+u*g+d*x,E=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let z=Math.sqrt(w),T=Math.atan2(z,h*E);m=Math.sin(m*T)/z,o=Math.sin(o*T)/z}let M=o*E;if(l=l*m+f*M,c=c*m+p*M,u=u*m+g*M,d=d*m+x*M,m===1-o){let z=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=z,c*=z,u*=z,d*=z}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*p-c*f,t[e+1]=l*g+u*f+c*d-o*p,t[e+2]=c*g+u*p+o*f-l*d,t[e+3]=u*g-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Io.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Io.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new U,Io=new On,En=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ki),us.subVectors(this.max,ki),ci.subVectors(t.a,ki),hi.subVectors(t.b,ki),ui.subVectors(t.c,ki),An.subVectors(hi,ci),Cn.subVectors(ui,hi),Wn.subVectors(ci,ui);let e=[0,-An.z,An.y,0,-Cn.z,Cn.y,0,-Wn.z,Wn.y,An.z,0,-An.x,Cn.z,0,-Cn.x,Wn.z,0,-Wn.x,-An.y,An.x,0,-Cn.y,Cn.x,0,-Wn.y,Wn.x,0];return!gr(e,ci,hi,ui,us)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,ci,hi,ui,us))?!1:(ds.crossVectors(An,Cn),e=[ds.x,ds.y,ds.z],gr(e,ci,hi,ui,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mn=[new U,new U,new U,new U,new U,new U,new U,new U],en=new U,hs=new En,ci=new U,hi=new U,ui=new U,An=new U,Cn=new U,Wn=new U,ki=new U,us=new U,ds=new U,Xn=new U;function gr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xn.fromArray(i,r);let o=s.x*Math.abs(Xn.x)+s.y*Math.abs(Xn.y)+s.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),u=n.dot(Xn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Wc=new En,Vi=new U,_r=new U,Bn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vi.subVectors(t,this.center);let e=Vi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vi.copy(t.center).add(_r)),this.expandByPoint(Vi.copy(t.center).sub(_r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new U,vr=new U,fs=new U,Rn=new U,xr=new U,ps=new U,yr=new U,Hs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(vr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fs),o=Rn.dot(this.direction),l=-Rn.dot(fs),c=Rn.lengthSq(),u=Math.abs(1-a*a),d,f,p,g;if(u>0)if(d=a*l-o,f=a*o-l,g=r*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vr).addScaledVector(fs,f),p}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){xr.subVectors(e,t),ps.subVectors(n,t),yr.crossVectors(xr,ps);let a=this.direction.dot(yr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);let l=o*this.direction.dot(ps.crossVectors(Rn,ps));if(l<0)return null;let c=o*this.direction.dot(xr.cross(Rn));if(c<0||l+c>a)return null;let u=-o*Rn.dot(yr);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,a,o,l,c,u,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,f,p,g,x,m)}set(t,e,n,s,r,a,o,l,c,u,d,f,p,g,x,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*d,g=c*u,x=c*d;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*d,g=c*u,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+x,e[5]=a*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xc,t,qc)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Pn.crossVectors(n,Xe),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Pn.crossVectors(n,Xe)),Pn.normalize(),ms.crossVectors(Xe,Pn),s[0]=Pn.x,s[4]=ms.x,s[8]=Xe.x,s[1]=Pn.y,s[5]=ms.y,s[9]=Xe.y,s[2]=Pn.z,s[6]=ms.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],h=n[14],E=n[3],w=n[7],M=n[11],z=n[15],T=s[0],R=s[4],L=s[8],S=s[12],y=s[1],C=s[5],X=s[9],G=s[13],q=s[2],Q=s[6],H=s[10],it=s[14],V=s[3],ht=s[7],pt=s[11],Rt=s[15];return r[0]=a*T+o*y+l*q+c*V,r[4]=a*R+o*C+l*Q+c*ht,r[8]=a*L+o*X+l*H+c*pt,r[12]=a*S+o*G+l*it+c*Rt,r[1]=u*T+d*y+f*q+p*V,r[5]=u*R+d*C+f*Q+p*ht,r[9]=u*L+d*X+f*H+p*pt,r[13]=u*S+d*G+f*it+p*Rt,r[2]=g*T+x*y+m*q+h*V,r[6]=g*R+x*C+m*Q+h*ht,r[10]=g*L+x*X+m*H+h*pt,r[14]=g*S+x*G+m*it+h*Rt,r[3]=E*T+w*y+M*q+z*V,r[7]=E*R+w*C+M*Q+z*ht,r[11]=E*L+w*X+M*H+z*pt,r[15]=E*S+w*G+M*it+z*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],h=t[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+x*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*u-n*c*u)+h*(-s*o*u-e*l*d+e*o*f+s*a*d-n*a*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],h=t[15],E=d*m*c-x*f*c+x*l*p-o*m*p-d*l*h+o*f*h,w=g*f*c-u*m*c-g*l*p+a*m*p+u*l*h-a*f*h,M=u*x*c-g*d*c+g*o*p-a*x*p-u*o*h+a*d*h,z=g*d*l-u*x*l-g*o*f+a*x*f+u*o*m-a*d*m,T=e*E+n*w+s*M+r*z;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=E*R,t[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*h-n*f*h)*R,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*h+n*l*h)*R,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*R,t[4]=w*R,t[5]=(u*m*r-g*f*r+g*s*p-e*m*p-u*s*h+e*f*h)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*h-e*l*h)*R,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*p+e*l*p)*R,t[8]=M*R,t[9]=(g*d*r-u*x*r-g*n*p+e*x*p+u*n*h-e*d*h)*R,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*h+e*o*h)*R,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*p-e*o*p)*R,t[12]=z*R,t[13]=(u*x*s-g*d*s+g*n*f-e*x*f-u*n*m+e*d*m)*R,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*d*s-u*o*s+u*n*l-e*d*l-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,g=r*d,x=a*u,m=a*d,h=o*d,E=l*c,w=l*u,M=l*d,z=n.x,T=n.y,R=n.z;return s[0]=(1-(x+h))*z,s[1]=(p+M)*z,s[2]=(g-w)*z,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+h))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+w)*R,s[9]=(m-E)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=di.set(s[0],s[1],s[2]).length(),a=di.set(s[4],s[5],s[6]).length(),o=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);let c=1/r,u=1/a,d=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Sn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===Sn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn){let l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(a-r),f=(e+t)*c,p=(n+s)*u,g,x;if(o===Sn)g=(a+r)*d,x=-2*d;else if(o===Gs)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},di=new U,nn=new fe,Xc=new U(0,0,0),qc=new U(1,1,1),Pn=new U,ms=new U,Xe=new U,No=new fe,Lo=new On,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return No.makeRotationFromQuaternion(t),this.setFromRotationMatrix(No,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lo.setFromEuler(this),this.setFromQuaternion(Lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yc=0,Do=new U,fi=new On,_n=new fe,gs=new U,Hi=new U,Zc=new U,Jc=new On,Uo=new U(1,0,0),Fo=new U(0,1,0),Oo=new U(0,0,1),Bo={type:"added"},$c={type:"removed"},pi={type:"childadded",child:null},Mr={type:"childremoved",child:null},Be=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new fn,n=new On,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Zt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(Uo,t)}rotateY(t){return this.rotateOnAxis(Fo,t)}rotateZ(t){return this.rotateOnAxis(Oo,t)}translateOnAxis(t,e){return Do.copy(t).applyQuaternion(this.quaternion),this.position.add(Do.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uo,t)}translateY(t){return this.translateOnAxis(Fo,t)}translateZ(t){return this.translateOnAxis(Oo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Hi,gs,this.up):_n.lookAt(gs,Hi,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(_n),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bo),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($c),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bo),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Zc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Jc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new U(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new U,vn=new U,Sr=new U,xn=new U,mi=new U,gi=new U,zo=new U,br=new U,wr=new U,Er=new U,Tr=new xe,Ar=new xe,Cr=new xe,Kn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),vn.subVectors(n,e),Sr.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(vn),l=sn.dot(Sr),c=vn.dot(vn),u=vn.dot(Sr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tr.setScalar(0),Ar.setScalar(0),Cr.setScalar(0),Tr.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Cr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tr,r.x),a.addScaledVector(Ar,r.y),a.addScaledVector(Cr,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),vn.subVectors(t,e),sn.cross(vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),sn.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;mi.subVectors(s,n),gi.subVectors(r,n),br.subVectors(t,n);let l=mi.dot(br),c=gi.dot(br);if(l<=0&&c<=0)return e.copy(n);wr.subVectors(t,s);let u=mi.dot(wr),d=gi.dot(wr);if(u>=0&&d<=u)return e.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(mi,a);Er.subVectors(t,r);let p=mi.dot(Er),g=gi.dot(Er);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gi,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return zo.subVectors(r,s),o=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(zo,o);let h=1/(m+x+f);return a=x*h,o=f*h,e.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Rr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Oc(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rr(a,r,t+1/3),this.g=Rr(a,r,t),this.b=Rr(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Bl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return re.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Oe(Ne.r*255,0,255))*65536+Math.round(Oe(Ne.g*255,0,255))*256+Math.round(Oe(Ne.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Pe){re.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(_s);let n=dr(In.h,_s.h,e),s=dr(In.s,_s.s,e),r=dr(In.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Xt;Xt.NAMES=Bl;var Kc=0,zn=class extends Fn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=ls(),this.name="",this.blending=bi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=$i,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=So,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gr&&(n.blendSrc=this.blendSrc),this.blendDst!==$i&&(n.blendDst=this.blendDst),this.blendEquation!==rn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==So&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xs=class extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new U,vs=new ne,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vs.fromBufferAttribute(this,e),vs.applyMatrix3(t),this.setXY(e,vs.x,vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bo&&(t.usage=this.usage),t}};var qs=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},jc=0,$e=new fe,Pr=new Be,_i=new U,qe=new En,Wi=new En,Ce=new U,He=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ol(t)?Ys:qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Pr.lookAt(t),Pr.updateMatrix(),this.applyMatrix4(Pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(qe.min,Wi.min),qe.expandByPoint(Ce),Ce.addVectors(qe.max,Wi.max),qe.expandByPoint(Ce)):(qe.expandByPoint(Wi.min),qe.expandByPoint(Wi.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ce.fromBufferAttribute(o,c),l&&(_i.fromBufferAttribute(t,c),Ce.add(_i)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;let c=new U,u=new U,d=new U,f=new ne,p=new ne,g=new ne,x=new U,m=new U;function h(L,S,y){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(c),d.sub(c),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),o[L].add(x),o[S].add(x),o[y].add(x),l[L].add(m),l[S].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,S=E.length;L<S;++L){let y=E[L],C=y.start,X=y.count;for(let G=C,q=C+X;G<q;G+=3)h(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new U,M=new U,z=new U,T=new U;function R(L){z.fromBufferAttribute(s,L),T.copy(z);let S=o[L];w.copy(S),w.sub(z.multiplyScalar(z.dot(S))).normalize(),M.crossVectors(T,S);let C=M.dot(l[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,C)}for(let L=0,S=E.length;L<S;++L){let y=E[L],C=y.start,X=y.count;for(let G=C,q=C+X;G<q;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new De(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=new fe,qn=new Hs,xs=new Bn,ko=new U,ys=new U,Ms=new U,Ss=new U,Ir=new U,bs=new U,Vo=new U,ws=new U,me=class extends Be{constructor(t=new He,e=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Ir.fromBufferAttribute(d,t),a?bs.addScaledVector(Ir,u):bs.addScaledVector(Ir.sub(e),u))}e.add(bs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),qn.copy(t.ray).recast(t.near),!(xs.containsPoint(qn.origin)===!1&&(qn.intersectSphere(xs,ko)===null||qn.origin.distanceToSquared(ko)>(t.far-t.near)**2))&&(Go.copy(r).invert(),qn.copy(t.ray).applyMatrix4(Go),!(n.boundingBox!==null&&qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],h=a[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,z=w;M<z;M+=3){let T=o.getX(M),R=o.getX(M+1),L=o.getX(M+2);s=Es(this,h,t,n,c,u,d,T,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let E=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Es(this,a,t,n,c,u,d,E,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],h=a[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,z=w;M<z;M+=3){let T=M,R=M+1,L=M+2;s=Es(this,h,t,n,c,u,d,T,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let E=m,w=m+1,M=m+2;s=Es(this,a,t,n,c,u,d,E,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qc(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;ws.copy(o),ws.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ws);return c<e.near||c>e.far?null:{distance:c,point:ws.clone(),object:i}}function Es(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ys),i.getVertexPosition(l,Ms),i.getVertexPosition(c,Ss);let u=Qc(i,t,e,n,ys,Ms,Ss,Vo);if(u){let d=new U;Kn.getBarycoord(Vo,ys,Ms,Ss,d),s&&(u.uv=Kn.getInterpolatedAttribute(s,o,l,c,d,new ne)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,o,l,c,d,new ne)),a&&(u.normal=Kn.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Kn.getNormal(ys,Ms,Ss,f.normal),u.face=f,u.barycoord=d}return u}var ts=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function g(x,m,h,E,w,M,z,T,R,L,S){let y=M/R,C=z/L,X=M/2,G=z/2,q=T/2,Q=R+1,H=L+1,it=0,V=0,ht=new U;for(let pt=0;pt<H;pt++){let Rt=pt*C-G;for(let Mt=0;Mt<Q;Mt++){let ae=Mt*y-X;ht[x]=ae*E,ht[m]=Rt*w,ht[h]=q,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[h]=T>0?1:-1,u.push(ht.x,ht.y,ht.z),d.push(Mt/R),d.push(1-pt/L),it+=1}}for(let pt=0;pt<L;pt++)for(let Rt=0;Rt<R;Rt++){let Mt=f+Rt+Q*pt,ae=f+Rt+Q*(pt+1),Y=f+(Rt+1)+Q*(pt+1),nt=f+(Rt+1)+Q*pt;l.push(Mt,ae,nt),l.push(ae,Y,nt),V+=6}o.addGroup(p,V,S),p+=V,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function th(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var eh={clone:Ni,merge:Fe},nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=th(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zs=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new U,Ho=new ne,Wo=new ne,Le=class extends Zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,Ho,Wo),e.subVectors(Wo,Ho)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vi=-90,xi=1,Ca=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(vi,xi,t,e);s.layers=this.layers,this.add(s);let r=new Le(vi,xi,t,e);r.layers=this.layers,this.add(r);let a=new Le(vi,xi,t,e);a.layers=this.layers,this.add(a);let o=new Le(vi,xi,t,e);o.layers=this.layers,this.add(o);let l=new Le(vi,xi,t,e);l.layers=this.layers,this.add(l);let c=new Le(vi,xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Js=class extends Ve{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Qe});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=je),new Ca(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nr=new U,sh=new U,rh=new Zt,Ke=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nr.subVectors(n,e).cross(sh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rh.getNormalMatrix(t),s=this.coplanarPoint(Nr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yn=new Bn,Ts=new U,es=class{constructor(t=new Ke,e=new Ke,n=new Ke,s=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],h=s[12],E=s[13],w=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,m-p,M-h).normalize(),n[1].setComponents(l+r,f+c,m+p,M+h).normalize(),n[2].setComponents(l+a,f+u,m+g,M+E).normalize(),n[3].setComponents(l-a,f-u,m-g,M-E).normalize(),n[4].setComponents(l-o,f-d,m-x,M-w).normalize(),e===Sn)n[5].setComponents(l+o,f+d,m+x,M+w).normalize();else if(e===Gs)n[5].setComponents(o,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ts.x=s.normal.x>0?t.max.x:t.min.x,Ts.y=s.normal.y>0?t.max.y:t.min.y,Ts.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ah(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,f=e/l,p=[],g=[],x=[],m=[];for(let h=0;h<u;h++){let E=h*f-a;for(let w=0;w<c;w++){let M=w*d-r;g.push(M,-E,0),x.push(0,0,1),m.push(w/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<o;E++){let w=E+c*h,M=E+c*(h+1),z=E+1+c*(h+1),T=E+1+c*h;p.push(w,M,T),p.push(M,z,T)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},oh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lh=`#ifdef USE_ALPHAHASH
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
#endif`,ch=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fh=`#ifdef USE_AOMAP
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
#endif`,ph=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mh=`#ifdef USE_BATCHING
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
#endif`,gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_h=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yh=`#ifdef USE_IRIDESCENCE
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
#endif`,Mh=`#ifdef USE_BUMPMAP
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
#endif`,Sh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Th=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ph=`#define PI 3.141592653589793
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
} // validated`,Ih=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nh=`vec3 transformedNormal = objectNormal;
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
#endif`,Lh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zh=`#ifdef USE_GRADIENTMAP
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
}`,Jh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$h=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jh=`uniform bool receiveShadow;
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
#endif`,Qh=`#ifdef USE_ENVMAP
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
#endif`,tu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,su=`PhysicalMaterial material;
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
#endif`,ru=`struct PhysicalMaterial {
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
}`,au=`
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
#endif`,ou=`#if defined( RE_IndirectDiffuse )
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
#endif`,lu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,du=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gu=`#if defined( USE_POINTS_UV )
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
#endif`,_u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Su=`#ifdef USE_MORPHTARGETS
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
#endif`,bu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ru=`#ifdef USE_NORMALMAP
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
#endif`,Pu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Du=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ou=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ku=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xu=`float getShadowMask() {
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
}`,qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yu=`#ifdef USE_SKINNING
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
#endif`,Zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,$u=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ku=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ju=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,td=`#ifdef USE_TRANSMISSION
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
#endif`,ed=`#ifdef USE_TRANSMISSION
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
#endif`,nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ad=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,od=`uniform sampler2D t2D;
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
}`,ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ud=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dd=`#include <common>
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
}`,fd=`#if DEPTH_PACKING == 3200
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
}`,pd=`#define DISTANCE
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
}`,md=`#define DISTANCE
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
}`,gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_d=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`uniform float scale;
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
}`,xd=`uniform vec3 diffuse;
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
}`,yd=`#include <common>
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
}`,Md=`uniform vec3 diffuse;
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
}`,Sd=`#define LAMBERT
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
}`,bd=`#define LAMBERT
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
}`,wd=`#define MATCAP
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
}`,Ed=`#define MATCAP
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
}`,Td=`#define NORMAL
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
}`,Ad=`#define NORMAL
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
}`,Cd=`#define PHONG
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
}`,Rd=`#define PHONG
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
}`,Pd=`#define STANDARD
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
}`,Id=`#define STANDARD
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
}`,Nd=`#define TOON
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
}`,Ld=`#define TOON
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
}`,Dd=`uniform float size;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Od=`uniform vec3 color;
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
}`,Bd=`uniform float rotation;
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
}`,zd=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:oh,alphahash_pars_fragment:lh,alphamap_fragment:ch,alphamap_pars_fragment:hh,alphatest_fragment:uh,alphatest_pars_fragment:dh,aomap_fragment:fh,aomap_pars_fragment:ph,batching_pars_vertex:mh,batching_vertex:gh,begin_vertex:_h,beginnormal_vertex:vh,bsdfs:xh,iridescence_fragment:yh,bumpmap_pars_fragment:Mh,clipping_planes_fragment:Sh,clipping_planes_pars_fragment:bh,clipping_planes_pars_vertex:wh,clipping_planes_vertex:Eh,color_fragment:Th,color_pars_fragment:Ah,color_pars_vertex:Ch,color_vertex:Rh,common:Ph,cube_uv_reflection_fragment:Ih,defaultnormal_vertex:Nh,displacementmap_pars_vertex:Lh,displacementmap_vertex:Dh,emissivemap_fragment:Uh,emissivemap_pars_fragment:Fh,colorspace_fragment:Oh,colorspace_pars_fragment:Bh,envmap_fragment:zh,envmap_common_pars_fragment:Gh,envmap_pars_fragment:kh,envmap_pars_vertex:Vh,envmap_physical_pars_fragment:Qh,envmap_vertex:Hh,fog_vertex:Wh,fog_pars_vertex:Xh,fog_fragment:qh,fog_pars_fragment:Yh,gradientmap_pars_fragment:Zh,lightmap_pars_fragment:Jh,lights_lambert_fragment:$h,lights_lambert_pars_fragment:Kh,lights_pars_begin:jh,lights_toon_fragment:tu,lights_toon_pars_fragment:eu,lights_phong_fragment:nu,lights_phong_pars_fragment:iu,lights_physical_fragment:su,lights_physical_pars_fragment:ru,lights_fragment_begin:au,lights_fragment_maps:ou,lights_fragment_end:lu,logdepthbuf_fragment:cu,logdepthbuf_pars_fragment:hu,logdepthbuf_pars_vertex:uu,logdepthbuf_vertex:du,map_fragment:fu,map_pars_fragment:pu,map_particle_fragment:mu,map_particle_pars_fragment:gu,metalnessmap_fragment:_u,metalnessmap_pars_fragment:vu,morphinstance_vertex:xu,morphcolor_vertex:yu,morphnormal_vertex:Mu,morphtarget_pars_vertex:Su,morphtarget_vertex:bu,normal_fragment_begin:wu,normal_fragment_maps:Eu,normal_pars_fragment:Tu,normal_pars_vertex:Au,normal_vertex:Cu,normalmap_pars_fragment:Ru,clearcoat_normal_fragment_begin:Pu,clearcoat_normal_fragment_maps:Iu,clearcoat_pars_fragment:Nu,iridescence_pars_fragment:Lu,opaque_fragment:Du,packing:Uu,premultiplied_alpha_fragment:Fu,project_vertex:Ou,dithering_fragment:Bu,dithering_pars_fragment:zu,roughnessmap_fragment:Gu,roughnessmap_pars_fragment:ku,shadowmap_pars_fragment:Vu,shadowmap_pars_vertex:Hu,shadowmap_vertex:Wu,shadowmask_pars_fragment:Xu,skinbase_vertex:qu,skinning_pars_vertex:Yu,skinning_vertex:Zu,skinnormal_vertex:Ju,specularmap_fragment:$u,specularmap_pars_fragment:Ku,tonemapping_fragment:ju,tonemapping_pars_fragment:Qu,transmission_fragment:td,transmission_pars_fragment:ed,uv_pars_fragment:nd,uv_pars_vertex:id,uv_vertex:sd,worldpos_vertex:rd,background_vert:ad,background_frag:od,backgroundCube_vert:ld,backgroundCube_frag:cd,cube_vert:hd,cube_frag:ud,depth_vert:dd,depth_frag:fd,distanceRGBA_vert:pd,distanceRGBA_frag:md,equirect_vert:gd,equirect_frag:_d,linedashed_vert:vd,linedashed_frag:xd,meshbasic_vert:yd,meshbasic_frag:Md,meshlambert_vert:Sd,meshlambert_frag:bd,meshmatcap_vert:wd,meshmatcap_frag:Ed,meshnormal_vert:Td,meshnormal_frag:Ad,meshphong_vert:Cd,meshphong_frag:Rd,meshphysical_vert:Pd,meshphysical_frag:Id,meshtoon_vert:Nd,meshtoon_frag:Ld,points_vert:Dd,points_frag:Ud,shadow_vert:Fd,shadow_frag:Od,sprite_vert:Bd,sprite_frag:zd},ct={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},un={basic:{uniforms:Fe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Fe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Fe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Fe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Fe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Fe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Fe([ct.points,ct.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Fe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Fe([ct.common,ct.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Fe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Fe([ct.sprite,ct.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Fe([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Fe([ct.lights,ct.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};un.physical={uniforms:Fe([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var As={r:0,b:0,g:0},Zn=new fn,Gd=new fe;function kd(i,t,e,n,s,r,a){let o=new Xt(0),l=r===!0?0:1,c,u,d=null,f=0,p=null;function g(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function x(E){let w=!1,M=g(E);M===null?h(o,l):M&&M.isColor&&(h(M,1),w=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,a):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,w){let M=g(w);M&&(M.isCubeTexture||M.mapping===sr)?(u===void 0&&(u=new me(new ts(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Ni(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zn.copy(w.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gd.makeRotationFromEuler(Zn)),u.material.toneMapped=re.getTransfer(M.colorSpace)!==he,(d!==M||f!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new me(new pn(2,2),new Me({name:"BackgroundMaterial",uniforms:Ni(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=re.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,w){E.getRGB(As,zl(i)),n.buffers.color.setClear(As.r,As.g,As.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(o,l)},render:x,addToRenderList:m}}function Vd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,C,X,G,q){let Q=!1,H=d(G,X,C);r!==H&&(r=H,c(r.object)),Q=p(y,G,X,q),Q&&g(y,G,X,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(y,C,X,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,C,X){let G=X.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let Q=q[C.id];Q===void 0&&(Q={},q[C.id]=Q);let H=Q[G];return H===void 0&&(H=f(l()),Q[G]=H),H}function f(y){let C=[],X=[],G=[];for(let q=0;q<e;q++)C[q]=0,X[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:X,attributeDivisors:G,object:y,attributes:{},index:null}}function p(y,C,X,G){let q=r.attributes,Q=C.attributes,H=0,it=X.getAttributes();for(let V in it)if(it[V].location>=0){let pt=q[V],Rt=Q[V];if(Rt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Rt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Rt=y.instanceColor)),pt===void 0||pt.attribute!==Rt||Rt&&pt.data!==Rt.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function g(y,C,X,G){let q={},Q=C.attributes,H=0,it=X.getAttributes();for(let V in it)if(it[V].location>=0){let pt=Q[V];pt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor));let Rt={};Rt.attribute=pt,pt&&pt.data&&(Rt.data=pt.data),q[V]=Rt,H++}r.attributes=q,r.attributesNum=H,r.index=G}function x(){let y=r.newAttributes;for(let C=0,X=y.length;C<X;C++)y[C]=0}function m(y){h(y,0)}function h(y,C){let X=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;X[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),q[y]!==C&&(i.vertexAttribDivisor(y,C),q[y]=C)}function E(){let y=r.newAttributes,C=r.enabledAttributes;for(let X=0,G=C.length;X<G;X++)C[X]!==y[X]&&(i.disableVertexAttribArray(X),C[X]=0)}function w(y,C,X,G,q,Q,H){H===!0?i.vertexAttribIPointer(y,C,X,q,Q):i.vertexAttribPointer(y,C,X,G,q,Q)}function M(y,C,X,G){x();let q=G.attributes,Q=X.getAttributes(),H=C.defaultAttributeValues;for(let it in Q){let V=Q[it];if(V.location>=0){let ht=q[it];if(ht===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){let pt=ht.normalized,Rt=ht.itemSize,Mt=t.get(ht);if(Mt===void 0)continue;let ae=Mt.buffer,Y=Mt.type,nt=Mt.bytesPerElement,St=Y===i.INT||Y===i.UNSIGNED_INT||ht.gpuType===so;if(ht.isInterleavedBufferAttribute){let ut=ht.data,Pt=ut.stride,Ut=ht.offset;if(ut.isInstancedInterleavedBuffer){for(let Vt=0;Vt<V.locationSize;Vt++)h(V.location+Vt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Vt=0;Vt<V.locationSize;Vt++)w(V.location+Vt,Rt/V.locationSize,Y,pt,Pt*nt,(Ut+Rt/V.locationSize*Vt)*nt,St)}else{if(ht.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)h(V.location+ut,ht.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ut=0;ut<V.locationSize;ut++)w(V.location+ut,Rt/V.locationSize,Y,pt,Rt*nt,Rt/V.locationSize*ut*nt,St)}}else if(H!==void 0){let pt=H[it];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(V.location,pt);break;case 3:i.vertexAttrib3fv(V.location,pt);break;case 4:i.vertexAttrib4fv(V.location,pt);break;default:i.vertexAttrib1fv(V.location,pt)}}}}E()}function z(){L();for(let y in n){let C=n[y];for(let X in C){let G=C[X];for(let q in G)u(G[q].object),delete G[q];delete C[X]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let X in C){let G=C[X];for(let q in G)u(G[q].object),delete G[q];delete C[X]}delete n[y.id]}function R(y){for(let C in n){let X=n[C];if(X[y.id]===void 0)continue;let G=X[y.id];for(let q in G)u(G[q].object),delete G[q];delete X[y.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:z,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function Hd(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,n,1)}function l(c,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:z,maxSamples:T}}function Xd(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ke,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,w=E*4,M=h.clippingState||null;l.value=M,M=u(g,f,w,p);for(let z=0;z!==w;++z)M[z]=e[z];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let h=p+x*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,M=p;w!==x;++w,M+=4)a.copy(d[w]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function qd(i){let t=new WeakMap;function e(a,o){return o===Ki?a.mapping=Ci:o===Zr&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ki||o===Zr)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ra(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $s=class extends Zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Si=4,Xo=[.125,.215,.35,.446,.526,.582],jn=20,Lr=new $s,qo=new Xt,Dr=null,Ur=0,Fr=0,Or=!1,$n=(1+Math.sqrt(5))/2,yi=1/$n,Yo=[new U(-$n,yi,0),new U($n,yi,0),new U(-yi,0,$n),new U(yi,0,$n),new U(0,$n,-yi),new U(0,$n,yi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Li=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Dr=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dr,Ur,Fr),this._renderer.xr.enabled=Or,t.scissorTest=!1,Cs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dr=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:os,format:an,colorSpace:Oi,depthBuffer:!1},s=Zo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zo(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yd(r)),this._blurMaterial=Zd(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Lr)}_sceneToCubeUV(t,e,n,s){let o=new Le(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(qo),u.toneMapping=Dn,u.autoClear=!1;let p=new Xs({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new me(new ts,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(qo),x=!0);for(let h=0;h<6;h++){let E=h%3;E===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):E===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));let w=this._cubeSize;Cs(s,E*w,h>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ci||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$o()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jo());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Cs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Lr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yo[(s-r-1)%Yo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new me(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*jn-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):jn;m>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);let h=[],E=0;for(let R=0;R<jn;++R){let L=R/x,S=Math.exp(-L*L/2);h.push(S),R===0?E+=S:R<m&&(E+=2*S)}for(let R=0;R<h.length;R++)h[R]=h[R]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let M=this._sizeLods[s],z=3*M*(s>w-Si?s-w+Si:0),T=4*(this._cubeSize-M);Cs(e,z,T,3*M,2*M),l.setRenderTarget(e),l.render(d,Lr)}};function Yd(i){let t=[],e=[],n=[],s=i,r=i-Si+1+Xo.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Si?l=Xo[a-i+Si-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,h=1,E=new Float32Array(x*g*p),w=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,L=T>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];E.set(S,x*g*T),w.set(f,m*g*T);let y=[T,T,T,T,T,T];M.set(y,h*g*T)}let z=new He;z.setAttribute("position",new De(E,x)),z.setAttribute("uv",new De(w,m)),z.setAttribute("faceIndex",new De(M,h)),t.push(z),s>Si&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zo(i,t,e){let n=new Ze(i,t,e);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zd(i,t,e){let n=new Float32Array(jn),s=new U(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uo(),fragmentShader:`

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
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function Jo(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uo(),fragmentShader:`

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
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function $o(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function uo(){return`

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
	`}function Jd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ki||l===Zr,u=l===Ci||l===Ri;if(c||u){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Li(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Li(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $d(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kd(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,h=x.length;m<h;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let x=p[g];for(let m=0,h=x.length;m<h;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let E=p.array;x=p.version;for(let w=0,M=E.length;w<M;w+=3){let z=E[w+0],T=E[w+1],R=E[w+2];f.push(z,T,T,R,R,z)}}else if(g!==void 0){let E=g.array;x=g.version;for(let w=0,M=E.length/3-1;w<M;w+=3){let z=w+0,T=w+1,R=w+2;f.push(z,T,T,R,R,z)}}else return;let m=new(Ol(f)?Ys:qs)(f,1);m.version=x;let h=r.get(d);h&&t.remove(h),r.set(d,m)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function jd(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/a,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let h=0;for(let E=0;E<g;E++)h+=p[E]*x[E];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Qd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tf(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,z=1;M>t.maxTextureSize&&(z=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*z*4*d),R=new Vs(T,M,z,d);R.type=dn,R.needsUpdate=!0;let L=w*4;for(let y=0;y<d;y++){let C=m[y],X=h[y],G=E[y],q=M*z*4*y;for(let Q=0;Q<C.count;Q++){let H=Q*L;p===!0&&(s.fromBufferAttribute(C,Q),T[q+H+0]=s.x,T[q+H+1]=s.y,T[q+H+2]=s.z,T[q+H+3]=0),g===!0&&(s.fromBufferAttribute(X,Q),T[q+H+4]=s.x,T[q+H+5]=s.y,T[q+H+6]=s.z,T[q+H+7]=0),x===!0&&(s.fromBufferAttribute(G,Q),T[q+H+8]=s.x,T[q+H+9]=s.y,T[q+H+10]=s.z,T[q+H+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new ne(M,z)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ef(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ks=class extends Ve{constructor(t,e,n,s,r,a,o,l,c,u=wi){if(u!==wi&&u!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===wi&&(n=ei),n===void 0&&u===Ii&&(n=Pi),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kl=new Ve,Ko=new Ks(1,1),Vl=new Vs,Hl=new Aa,Wl=new Js,jo=[],Qo=[],tl=new Float32Array(16),el=new Float32Array(9),nl=new Float32Array(4);function Bi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jo[s];if(r===void 0&&(r=new Float32Array(s),jo[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ar(i,t){let e=Qo[t];e===void 0&&(e=new Int32Array(t),Qo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function rf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function af(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function of(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;nl.set(n),i.uniformMatrix2fv(this.addr,!1,nl),Ae(e,n)}}function lf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;el.set(n),i.uniformMatrix3fv(this.addr,!1,el),Ae(e,n)}}function cf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;tl.set(n),i.uniformMatrix4fv(this.addr,!1,tl),Ae(e,n)}}function hf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function df(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function ff(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function pf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function gf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function _f(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function vf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ko.compareFunction=Ul,r=Ko):r=kl,e.setTexture2D(t||r,s)}function xf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hl,s)}function yf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wl,s)}function Mf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vl,s)}function Sf(i){switch(i){case 5126:return nf;case 35664:return sf;case 35665:return rf;case 35666:return af;case 35674:return of;case 35675:return lf;case 35676:return cf;case 5124:case 35670:return hf;case 35667:case 35671:return uf;case 35668:case 35672:return df;case 35669:case 35673:return ff;case 5125:return pf;case 36294:return mf;case 36295:return gf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return yf;case 36289:case 36303:case 36311:case 36292:return Mf}}function bf(i,t){i.uniform1fv(this.addr,t)}function wf(i,t){let e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function Ef(i,t){let e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function Tf(i,t){let e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function Af(i,t){let e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cf(i,t){let e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rf(i,t){let e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pf(i,t){i.uniform1iv(this.addr,t)}function If(i,t){i.uniform2iv(this.addr,t)}function Nf(i,t){i.uniform3iv(this.addr,t)}function Lf(i,t){i.uniform4iv(this.addr,t)}function Df(i,t){i.uniform1uiv(this.addr,t)}function Uf(i,t){i.uniform2uiv(this.addr,t)}function Ff(i,t){i.uniform3uiv(this.addr,t)}function Of(i,t){i.uniform4uiv(this.addr,t)}function Bf(i,t,e){let n=this.cache,s=t.length,r=ar(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||kl,r[a])}function zf(i,t,e){let n=this.cache,s=t.length,r=ar(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hl,r[a])}function Gf(i,t,e){let n=this.cache,s=t.length,r=ar(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wl,r[a])}function kf(i,t,e){let n=this.cache,s=t.length,r=ar(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vl,r[a])}function Vf(i){switch(i){case 5126:return bf;case 35664:return wf;case 35665:return Ef;case 35666:return Tf;case 35674:return Af;case 35675:return Cf;case 35676:return Rf;case 5124:case 35670:return Pf;case 35667:case 35671:return If;case 35668:case 35672:return Nf;case 35669:case 35673:return Lf;case 5125:return Df;case 36294:return Uf;case 36295:return Ff;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Bf;case 35679:case 36299:case 36307:return zf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return kf}}var Pa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sf(e.type)}},Ia=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vf(e.type)}},Na=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Br=/(\w+)(\])?(\[|\.)?/g;function il(i,t){i.seq.push(t),i.map[t.id]=t}function Hf(i,t,e){let n=i.name,s=n.length;for(Br.lastIndex=0;;){let r=Br.exec(n),a=Br.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){il(e,c===void 0?new Pa(o,i,t):new Ia(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Na(o),il(e,d)),e=d}}}var Ti=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hf(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wf=37297,Xf=0;function qf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rl=new Zt;function Yf(i){re._getMatrix(rl,re.workingColorSpace,i);let t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function al(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qf(i.getShaderSource(t),a)}else return s}function Zf(i,t){let e=Yf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jf(i,t){let e;switch(t){case yc:e="Linear";break;case Mc:e="Reinhard";break;case Sc:e="Cineon";break;case io:e="ACESFilmic";break;case wc:e="AgX";break;case Ec:e="Neutral";break;case bc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rs=new U;function $f(){re.getLuminanceCoefficients(Rs);let i=Rs.x.toFixed(4),t=Rs.y.toFixed(4),e=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function jf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zi(i){return i!==""}function ol(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tp=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(i){return i.replace(tp,np)}var ep=new Map;function np(i,t){let e=$t[t];if(e===void 0){let n=ep.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return La(e)}var ip=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(i){return i.replace(ip,sp)}function sp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function rp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function ap(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function op(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ri&&(t="ENVMAP_MODE_REFRACTION"),t}function lp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:t="ENVMAP_BLENDING_MULTIPLY";break;case vc:t="ENVMAP_BLENDING_MIX";break;case xc:t="ENVMAP_BLENDING_ADD";break}return t}function cp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rp(e),c=ap(e),u=op(e),d=lp(e),f=cp(e),p=Kf(e),g=jf(r),x=s.createProgram(),m,h,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),h.length>0&&(h+=`
`)):(m=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),h=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Jf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Zf("linearToOutputTexel",e.outputColorSpace),$f(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=La(a),a=ol(a,e),a=ll(a,e),o=La(o),o=ol(o,e),o=ll(o,e),a=cl(a),o=cl(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===wo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=E+m+a,M=E+h+o,z=sl(s,s.VERTEX_SHADER,w),T=sl(s,s.FRAGMENT_SHADER,M);s.attachShader(x,z),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(z).trim(),q=s.getShaderInfoLog(T).trim(),Q=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,z,T);else{let it=al(s,z,"vertex"),V=al(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+it+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||q==="")&&(H=!1);H&&(C.diagnostics={runnable:Q,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:h}})}s.deleteShader(z),s.deleteShader(T),L=new Ti(s,x),S=Qf(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Wf)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xf++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=z,this.fragmentShader=T,this}var up=0,Da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ua(t),e.set(t,n)),n}},Ua=class{constructor(t){this.id=up++,this.code=t,this.usedTimes=0}};function dp(i,t,e,n,s,r,a){let o=new Ws,l=new Da,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,X,G){let q=X.fog,Q=G.geometry,H=S.isMeshStandardMaterial?X.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),V=it&&it.mapping===sr?it.image.height:null,ht=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rt=pt!==void 0?pt.length:0,Mt=0;Q.morphAttributes.position!==void 0&&(Mt=1),Q.morphAttributes.normal!==void 0&&(Mt=2),Q.morphAttributes.color!==void 0&&(Mt=3);let ae,Y,nt,St;if(ht){let Qt=un[ht];ae=Qt.vertexShader,Y=Qt.fragmentShader}else ae=S.vertexShader,Y=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),St=l.getFragmentShaderID(S);let ut=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ut=G.isInstancedMesh===!0,Vt=G.isBatchedMesh===!0,pe=!!S.map,Ht=!!S.matcap,ie=!!it,I=!!S.aoMap,Re=!!S.lightMap,Kt=!!S.bumpMap,jt=!!S.normalMap,It=!!S.displacementMap,oe=!!S.emissiveMap,Nt=!!S.metalnessMap,b=!!S.roughnessMap,_=S.anisotropy>0,D=S.clearcoat>0,$=S.dispersion>0,K=S.iridescence>0,W=S.sheen>0,wt=S.transmission>0,lt=_&&!!S.anisotropyMap,gt=D&&!!S.clearcoatMap,Lt=D&&!!S.clearcoatNormalMap,tt=D&&!!S.clearcoatRoughnessMap,vt=K&&!!S.iridescenceMap,Ft=K&&!!S.iridescenceThicknessMap,Ot=W&&!!S.sheenColorMap,_t=W&&!!S.sheenRoughnessMap,ee=!!S.specularMap,qt=!!S.specularColorMap,le=!!S.specularIntensityMap,A=wt&&!!S.transmissionMap,rt=wt&&!!S.thicknessMap,k=!!S.gradientMap,Z=!!S.alphaMap,j=S.alphaTest>0,ft=!!S.alphaHash,Gt=!!S.extensions,ce=Dn;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ye={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:Y,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&G._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&G.instanceColor!==null,instancingMorph:Ut&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Oi,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:Ht,envMap:ie,envMapMode:ie&&it.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Re,bumpMap:Kt,normalMap:jt,displacementMap:f&&It,emissiveMap:oe,normalMapObjectSpace:jt&&S.normalMapType===Rc,normalMapTangentSpace:jt&&S.normalMapType===Dl,metalnessMap:Nt,roughnessMap:b,anisotropy:_,anisotropyMap:lt,clearcoat:D,clearcoatMap:gt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:K,iridescenceMap:vt,iridescenceThicknessMap:Ft,sheen:W,sheenColorMap:Ot,sheenRoughnessMap:_t,specularMap:ee,specularColorMap:qt,specularIntensityMap:le,transmission:wt,transmissionMap:A,thicknessMap:rt,gradientMap:k,opaque:S.transparent===!1&&S.blending===bi&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:j,alphaHash:ft,combine:S.combine,mapUv:pe&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:Re&&x(S.lightMap.channel),bumpMapUv:Kt&&x(S.bumpMap.channel),normalMapUv:jt&&x(S.normalMap.channel),displacementMapUv:It&&x(S.displacementMap.channel),emissiveMapUv:oe&&x(S.emissiveMap.channel),metalnessMapUv:Nt&&x(S.metalnessMap.channel),roughnessMapUv:b&&x(S.roughnessMap.channel),anisotropyMapUv:lt&&x(S.anisotropyMap.channel),clearcoatMapUv:gt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(S.sheenRoughnessMap.channel),specularMapUv:ee&&x(S.specularMap.channel),specularColorMapUv:qt&&x(S.specularColorMap.channel),specularIntensityMapUv:le&&x(S.specularIntensityMap.channel),transmissionMapUv:A&&x(S.transmissionMap.channel),thicknessMapUv:rt&&x(S.thicknessMap.channel),alphaMapUv:Z&&x(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(jt||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Q.attributes.uv&&(pe||Z),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:G.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function h(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(E(y,S),w(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=g[S.type],C;if(y){let X=un[y];C=eh.clone(X.uniforms)}else C=S.uniforms;return C}function z(S,y){let C;for(let X=0,G=u.length;X<G;X++){let q=u[X];if(q.cacheKey===y){C=q,++C.usedTimes;break}}return C===void 0&&(C=new hp(i,y,S,r),u.push(C)),C}function T(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:z,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:L}}function fp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ul(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,g,x,m){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=m),t++,h}function o(d,f,p,g,x,m){let h=a(d,f,p,g,x,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):e.push(h)}function l(d,f,p,g,x,m){let h=a(d,f,p,g,x,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,f){e.length>1&&e.sort(d||pp),n.length>1&&n.sort(f||ul),s.length>1&&s.sort(f||ul)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function mp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dl,i.set(n,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function _p(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vp=0;function xp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yp(i){let t=new gp,e=_p(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new fe,a=new fe;function o(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,h=0,E=0,w=0,M=0,z=0,T=0,R=0;c.sort(xp);for(let S=0,y=c.length;S<y;S++){let C=c[S],X=C.color,G=C.intensity,q=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=X.r*G,d+=X.g*G,f+=X.b*G;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],G);R++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let it=C.shadow,V=e.get(C);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=H,p++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(X).multiplyScalar(G),H.distance=q,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[x]=H;let it=C.shadow;if(C.map&&(n.spotLightMap[z]=C.map,z++,it.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=it.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=Q,M++}x++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(X).multiplyScalar(G),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let it=C.shadow,V=e.get(C);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,V.shadowCameraNear=it.camera.near,V.shadowCameraFar=it.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(G),H.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[h]=H,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==h||L.numDirectionalShadows!==E||L.numPointShadows!==w||L.numSpotShadows!==M||L.numSpotMaps!==z||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+z-T,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=h,L.numDirectionalShadows=E,L.numPointShadows=w,L.numSpotShadows=M,L.numSpotMaps=z,L.numLightProbes=R,n.version=vp++)}function l(c,u){let d=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){let w=c[h];if(w.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(w.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function fl(i){let t=new yp(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Mp(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fl(i),t.set(s,[o])):r>=a.length?(o=new fl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fa=class extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ac,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bp=`uniform sampler2D shadow_pass;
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
}`;function wp(i,t,e){let n=new es,s=new ne,r=new ne,a=new xe,o=new Fa({depthPacking:Cc}),l=new Oa,c={},u=e.maxTextureSize,d={[Un]:ke,[ke]:Un,[Mn]:Mn},f=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Sp,fragmentShader:bp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let h=this.type;this.render=function(T,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Qe),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let G=h!==yn&&this.type===yn,q=h===yn&&this.type!==yn;for(let Q=0,H=T.length;Q<H;Q++){let it=T[Q],V=it.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ht=V.getFrameExtents();if(s.multiply(ht),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ht.x),s.x=r.x*ht.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ht.y),s.y=r.y*ht.y,V.mapSize.y=r.y)),V.map===null||G===!0||q===!0){let Rt=this.type!==yn?{minFilter:Ye,magFilter:Ye}:{};V.map!==null&&V.map.dispose(),V.map=new Ze(s.x,s.y,Rt),V.map.texture.name=it.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let pt=V.getViewportCount();for(let Rt=0;Rt<pt;Rt++){let Mt=V.getViewport(Rt);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),X.viewport(a),V.updateMatrices(it,Rt),n=V.getFrustum(),M(R,L,V.camera,it,this.type)}V.isPointLightShadow!==!0&&this.type===yn&&E(V,L),V.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function E(T,R){let L=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ze(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,L,p,x,null)}function w(T,R,L,S){let y=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let X=y.uuid,G=R.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let Q=q[G];Q===void 0&&(Q=y.clone(),q[G]=Q,R.addEventListener("dispose",z)),y=Q}if(y.visible=R.visible,y.wireframe=R.wireframe,S===yn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:d[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=i.properties.get(y);X.light=L}return y}function M(T,R,L,S,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===yn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let G=t.update(T),q=T.material;if(Array.isArray(q)){let Q=G.groups;for(let H=0,it=Q.length;H<it;H++){let V=Q[H],ht=q[V.materialIndex];if(ht&&ht.visible){let pt=w(T,ht,S,y);T.onBeforeShadow(i,T,R,L,G,pt,V),i.renderBufferDirect(L,null,G,pt,T,V),T.onAfterShadow(i,T,R,L,G,pt,V)}}}else if(q.visible){let Q=w(T,q,S,y);T.onBeforeShadow(i,T,R,L,G,Q,null),i.renderBufferDirect(L,null,G,Q,T,null),T.onAfterShadow(i,T,R,L,G,Q,null)}}let X=T.children;for(let G=0,q=X.length;G<q;G++)M(X[G],R,L,S,y)}function z(T){T.target.removeEventListener("dispose",z);for(let L in c){let S=c[L],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Ep={[kr]:Vr,[Hr]:qr,[Wr]:Yr,[Ai]:Xr,[Vr]:kr,[qr]:Hr,[Yr]:Wr,[Xr]:Ai};function Tp(i,t){function e(){let A=!1,rt=new xe,k=null,Z=new xe(0,0,0,0);return{setMask:function(j){k!==j&&!A&&(i.colorMask(j,j,j,j),k=j)},setLocked:function(j){A=j},setClear:function(j,ft,Gt,ce,ye){ye===!0&&(j*=ce,ft*=ce,Gt*=ce),rt.set(j,ft,Gt,ce),Z.equals(rt)===!1&&(i.clearColor(j,ft,Gt,ce),Z.copy(rt))},reset:function(){A=!1,k=null,Z.set(-1,0,0,0)}}}function n(){let A=!1,rt=!1,k=null,Z=null,j=null;return{setReversed:function(ft){if(rt!==ft){let Gt=t.get("EXT_clip_control");rt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let ce=j;j=null,this.setClear(ce)}rt=ft},getReversed:function(){return rt},setTest:function(ft){ft?ut(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ft){k!==ft&&!A&&(i.depthMask(ft),k=ft)},setFunc:function(ft){if(rt&&(ft=Ep[ft]),Z!==ft){switch(ft){case kr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ft}},setLocked:function(ft){A=ft},setClear:function(ft){j!==ft&&(rt&&(ft=1-ft),i.clearDepth(ft),j=ft)},reset:function(){A=!1,k=null,Z=null,j=null,rt=!1}}}function s(){let A=!1,rt=null,k=null,Z=null,j=null,ft=null,Gt=null,ce=null,ye=null;return{setTest:function(Qt){A||(Qt?ut(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Qt){rt!==Qt&&!A&&(i.stencilMask(Qt),rt=Qt)},setFunc:function(Qt,we,Ee){(k!==Qt||Z!==we||j!==Ee)&&(i.stencilFunc(Qt,we,Ee),k=Qt,Z=we,j=Ee)},setOp:function(Qt,we,Ee){(ft!==Qt||Gt!==we||ce!==Ee)&&(i.stencilOp(Qt,we,Ee),ft=Qt,Gt=we,ce=Ee)},setLocked:function(Qt){A=Qt},setClear:function(Qt){ye!==Qt&&(i.clearStencil(Qt),ye=Qt)},reset:function(){A=!1,rt=null,k=null,Z=null,j=null,ft=null,Gt=null,ce=null,ye=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,h=null,E=null,w=null,M=null,z=null,T=null,R=new Xt(0,0,0),L=0,S=!1,y=null,C=null,X=null,G=null,q=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=it>=2);let ht=null,pt={},Rt=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),ae=new xe().fromArray(Rt),Y=new xe().fromArray(Mt);function nt(A,rt,k,Z){let j=new Uint8Array(4),ft=i.createTexture();i.bindTexture(A,ft),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<k;Gt++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(rt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return ft}let St={};St[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Ai),Kt(!1),jt(mo),ut(i.CULL_FACE),I(Qe);function ut(A){u[A]!==!0&&(i.enable(A),u[A]=!0)}function Pt(A){u[A]!==!1&&(i.disable(A),u[A]=!1)}function Ut(A,rt){return d[A]!==rt?(i.bindFramebuffer(A,rt),d[A]=rt,A===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=rt),A===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Vt(A,rt){let k=p,Z=!1;if(A){k=f.get(rt),k===void 0&&(k=[],f.set(rt,k));let j=A.textures;if(k.length!==j.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Gt=j.length;ft<Gt;ft++)k[ft]=i.COLOR_ATTACHMENT0+ft;k.length=j.length,Z=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Z=!0);Z&&i.drawBuffers(k)}function pe(A){return g!==A?(i.useProgram(A),g=A,!0):!1}let Ht={[rn]:i.FUNC_ADD,[nc]:i.FUNC_SUBTRACT,[ic]:i.FUNC_REVERSE_SUBTRACT};Ht[sc]=i.MIN,Ht[rc]=i.MAX;let ie={[ac]:i.ZERO,[si]:i.ONE,[oc]:i.SRC_COLOR,[Gr]:i.SRC_ALPHA,[fc]:i.SRC_ALPHA_SATURATE,[uc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[$i]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[hc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function I(A,rt,k,Z,j,ft,Gt,ce,ye,Qt){if(A===Qe){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),A!==as){if(A!==m||Qt!==S){if((h!==rn||M!==rn)&&(i.blendEquation(i.FUNC_ADD),h=rn,M=rn),Qt)switch(A){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}E=null,w=null,z=null,T=null,R.set(0,0,0),L=0,m=A,S=Qt}return}j=j||rt,ft=ft||k,Gt=Gt||Z,(rt!==h||j!==M)&&(i.blendEquationSeparate(Ht[rt],Ht[j]),h=rt,M=j),(k!==E||Z!==w||ft!==z||Gt!==T)&&(i.blendFuncSeparate(ie[k],ie[Z],ie[ft],ie[Gt]),E=k,w=Z,z=ft,T=Gt),(ce.equals(R)===!1||ye!==L)&&(i.blendColor(ce.r,ce.g,ce.b,ye),R.copy(ce),L=ye),m=A,S=!1}function Re(A,rt){A.side===Mn?Pt(i.CULL_FACE):ut(i.CULL_FACE);let k=A.side===ke;rt&&(k=!k),Kt(k),A.blending===bi&&A.transparent===!1?I(Qe):I(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let Z=A.stencilWrite;o.setTest(Z),Z&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),oe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(A){y!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),y=A)}function jt(A){A!==Ql?(ut(i.CULL_FACE),A!==C&&(A===mo?i.cullFace(i.BACK):A===tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),C=A}function It(A){A!==X&&(H&&i.lineWidth(A),X=A)}function oe(A,rt,k){A?(ut(i.POLYGON_OFFSET_FILL),(G!==rt||q!==k)&&(i.polygonOffset(rt,k),G=rt,q=k)):Pt(i.POLYGON_OFFSET_FILL)}function Nt(A){A?ut(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function b(A){A===void 0&&(A=i.TEXTURE0+Q-1),ht!==A&&(i.activeTexture(A),ht=A)}function _(A,rt,k){k===void 0&&(ht===null?k=i.TEXTURE0+Q-1:k=ht);let Z=pt[k];Z===void 0&&(Z={type:void 0,texture:void 0},pt[k]=Z),(Z.type!==A||Z.texture!==rt)&&(ht!==k&&(i.activeTexture(k),ht=k),i.bindTexture(A,rt||St[A]),Z.type=A,Z.texture=rt)}function D(){let A=pt[ht];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Lt(){try{i.texStorage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ot(A){ae.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),ae.copy(A))}function _t(A){Y.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),Y.copy(A))}function ee(A,rt){let k=c.get(rt);k===void 0&&(k=new WeakMap,c.set(rt,k));let Z=k.get(A);Z===void 0&&(Z=i.getUniformBlockIndex(rt,A.name),k.set(A,Z))}function qt(A,rt){let Z=c.get(rt).get(A);l.get(rt)!==Z&&(i.uniformBlockBinding(rt,Z,A.__bindingPointIndex),l.set(rt,Z))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ht=null,pt={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,h=null,E=null,w=null,M=null,z=null,T=null,R=new Xt(0,0,0),L=0,S=!1,y=null,C=null,X=null,G=null,q=null,ae.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Pt,bindFramebuffer:Ut,drawBuffers:Vt,useProgram:pe,setBlending:I,setMaterial:Re,setFlipSided:Kt,setCullFace:jt,setLineWidth:It,setPolygonOffset:oe,setScissorTest:Nt,activeTexture:b,bindTexture:_,unbindTexture:D,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:vt,texImage3D:Ft,updateUBOMapping:ee,uniformBlockBinding:qt,texStorage2D:Lt,texStorage3D:tt,texSubImage2D:W,texSubImage3D:wt,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Ot,viewport:_t,reset:le}}function pl(i,t,e,n){let s=Ap(n);switch(e){case Cl:return i*t;case Pl:return i*t;case Il:return i*t*2;case oo:return i*t/s.components*s.byteLength;case lo:return i*t/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case co:return i*t*2/s.components*s.byteLength;case Rl:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case ho:return i*t*4/s.components*s.byteLength;case Ds:case Us:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jr:case ta:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bs:case va:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ap(i){switch(i){case wn:case El:return{byteLength:1,components:1};case ji:case Tl:case os:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case ei:case so:case dn:return{byteLength:4,components:1};case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cp(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):Qi("canvas")}function x(b,_,D){let $=1,K=Nt(b);if((K.width>D||K.height>D)&&($=D/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let W=Math.floor($*K.width),wt=Math.floor($*K.height);d===void 0&&(d=g(W,wt));let lt=_?g(W,wt):d;return lt.width=W,lt.height=wt,lt.getContext("2d").drawImage(b,0,0,W,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+wt+")."),lt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function m(b){return b.generateMipmaps}function h(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,_,D,$,K=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=_;if(_===i.RED&&(D===i.FLOAT&&(W=i.R32F),D===i.HALF_FLOAT&&(W=i.R16F),D===i.UNSIGNED_BYTE&&(W=i.R8)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.R8UI),D===i.UNSIGNED_SHORT&&(W=i.R16UI),D===i.UNSIGNED_INT&&(W=i.R32UI),D===i.BYTE&&(W=i.R8I),D===i.SHORT&&(W=i.R16I),D===i.INT&&(W=i.R32I)),_===i.RG&&(D===i.FLOAT&&(W=i.RG32F),D===i.HALF_FLOAT&&(W=i.RG16F),D===i.UNSIGNED_BYTE&&(W=i.RG8)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.RG8UI),D===i.UNSIGNED_SHORT&&(W=i.RG16UI),D===i.UNSIGNED_INT&&(W=i.RG32UI),D===i.BYTE&&(W=i.RG8I),D===i.SHORT&&(W=i.RG16I),D===i.INT&&(W=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.RGB8UI),D===i.UNSIGNED_SHORT&&(W=i.RGB16UI),D===i.UNSIGNED_INT&&(W=i.RGB32UI),D===i.BYTE&&(W=i.RGB8I),D===i.SHORT&&(W=i.RGB16I),D===i.INT&&(W=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),D===i.UNSIGNED_INT&&(W=i.RGBA32UI),D===i.BYTE&&(W=i.RGBA8I),D===i.SHORT&&(W=i.RGBA16I),D===i.INT&&(W=i.RGBA32I)),_===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),_===i.RGBA){let wt=K?rr:re.getTransfer($);D===i.FLOAT&&(W=i.RGBA32F),D===i.HALF_FLOAT&&(W=i.RGBA16F),D===i.UNSIGNED_BYTE&&(W=wt===he?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function M(b,_){let D;return b?_===null||_===ei||_===Pi?D=i.DEPTH24_STENCIL8:_===dn?D=i.DEPTH32F_STENCIL8:_===ji&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===Pi?D=i.DEPTH_COMPONENT24:_===dn?D=i.DEPTH_COMPONENT32F:_===ji&&(D=i.DEPTH_COMPONENT16),D}function z(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ye&&b.minFilter!==je?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function T(b){let _=b.target;_.removeEventListener("dispose",T),L(_),_.isVideoTexture&&u.delete(_)}function R(b){let _=b.target;_.removeEventListener("dispose",R),y(_)}function L(b){let _=n.get(b);if(_.__webglInit===void 0)return;let D=b.source,$=f.get(D);if($){let K=$[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(b),Object.keys($).length===0&&f.delete(D)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let D=b.source,$=f.get(D);delete $[_.__cacheKey],a.memory.textures--}function y(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let K=0;K<_.__webglFramebuffer[$].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[$][K]);else i.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)i.deleteFramebuffer(_.__webglFramebuffer[$]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=b.textures;for(let $=0,K=D.length;$<K;$++){let W=n.get(D[$]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(D[$])}n.remove(b)}let C=0;function X(){C=0}function G(){let b=C;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),C+=1,b}function q(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Q(b,_){let D=n.get(b);if(b.isVideoTexture&&It(b),b.isRenderTargetTexture===!1&&b.version>0&&D.__version!==b.version){let $=b.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(D,b,_);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function H(b,_){let D=n.get(b);if(b.version>0&&D.__version!==b.version){Y(D,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function it(b,_){let D=n.get(b);if(b.version>0&&D.__version!==b.version){Y(D,b,_);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function V(b,_){let D=n.get(b);if(b.version>0&&D.__version!==b.version){nt(D,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let ht={[Jr]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},pt={[Ye]:i.NEAREST,[Tc]:i.NEAREST_MIPMAP_NEAREST,[cs]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[cr]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Rt={[Pc]:i.NEVER,[Fc]:i.ALWAYS,[Ic]:i.LESS,[Ul]:i.LEQUAL,[Nc]:i.EQUAL,[Uc]:i.GEQUAL,[Lc]:i.GREATER,[Dc]:i.NOTEQUAL};function Mt(b,_){if(_.type===dn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===je||_.magFilter===cr||_.magFilter===cs||_.magFilter===ti||_.minFilter===je||_.minFilter===cr||_.minFilter===cs||_.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ht[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ht[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ht[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,pt[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,pt[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ye||_.minFilter!==cs&&_.minFilter!==ti||_.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ae(b,_){let D=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",T));let $=_.source,K=f.get($);K===void 0&&(K={},f.set($,K));let W=q(_);if(W!==b.__cacheKey){K[W]===void 0&&(K[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[W].usedTimes++;let wt=K[b.__cacheKey];wt!==void 0&&(K[b.__cacheKey].usedTimes--,wt.usedTimes===0&&S(_)),b.__cacheKey=W,b.__webglTexture=K[W].texture}return D}function Y(b,_,D){let $=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=i.TEXTURE_3D);let K=ae(b,_),W=_.source;e.bindTexture($,b.__webglTexture,i.TEXTURE0+D);let wt=n.get(W);if(W.version!==wt.__version||K===!0){e.activeTexture(i.TEXTURE0+D);let lt=re.getPrimaries(re.workingColorSpace),gt=_.colorSpace===Ln?null:re.getPrimaries(_.colorSpace),Lt=_.colorSpace===Ln||lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let tt=x(_.image,!1,s.maxTextureSize);tt=oe(_,tt);let vt=r.convert(_.format,_.colorSpace),Ft=r.convert(_.type),Ot=w(_.internalFormat,vt,Ft,_.colorSpace,_.isVideoTexture);Mt($,_);let _t,ee=_.mipmaps,qt=_.isVideoTexture!==!0,le=wt.__version===void 0||K===!0,A=W.dataReady,rt=z(_,tt);if(_.isDepthTexture)Ot=M(_.format===Ii,_.type),le&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Ot,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,tt.width,tt.height,0,vt,Ft,null));else if(_.isDataTexture)if(ee.length>0){qt&&le&&e.texStorage2D(i.TEXTURE_2D,rt,Ot,ee[0].width,ee[0].height);for(let k=0,Z=ee.length;k<Z;k++)_t=ee[k],qt?A&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,_t.width,_t.height,vt,Ft,_t.data):e.texImage2D(i.TEXTURE_2D,k,Ot,_t.width,_t.height,0,vt,Ft,_t.data);_.generateMipmaps=!1}else qt?(le&&e.texStorage2D(i.TEXTURE_2D,rt,Ot,tt.width,tt.height),A&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,vt,Ft,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,tt.width,tt.height,0,vt,Ft,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){qt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Ot,ee[0].width,ee[0].height,tt.depth);for(let k=0,Z=ee.length;k<Z;k++)if(_t=ee[k],_.format!==an)if(vt!==null)if(qt){if(A)if(_.layerUpdates.size>0){let j=pl(_t.width,_t.height,_.format,_.type);for(let ft of _.layerUpdates){let Gt=_t.data.subarray(ft*j/_t.data.BYTES_PER_ELEMENT,(ft+1)*j/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,ft,_t.width,_t.height,1,vt,Gt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,_t.width,_t.height,tt.depth,vt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Ot,_t.width,_t.height,tt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?A&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,_t.width,_t.height,tt.depth,vt,Ft,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,Ot,_t.width,_t.height,tt.depth,0,vt,Ft,_t.data)}else{qt&&le&&e.texStorage2D(i.TEXTURE_2D,rt,Ot,ee[0].width,ee[0].height);for(let k=0,Z=ee.length;k<Z;k++)_t=ee[k],_.format!==an?vt!==null?qt?A&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,k,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?A&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,_t.width,_t.height,vt,Ft,_t.data):e.texImage2D(i.TEXTURE_2D,k,Ot,_t.width,_t.height,0,vt,Ft,_t.data)}else if(_.isDataArrayTexture)if(qt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Ot,tt.width,tt.height,tt.depth),A)if(_.layerUpdates.size>0){let k=pl(tt.width,tt.height,_.format,_.type);for(let Z of _.layerUpdates){let j=tt.data.subarray(Z*k/tt.data.BYTES_PER_ELEMENT,(Z+1)*k/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,vt,Ft,j)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Ft,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,tt.width,tt.height,tt.depth,0,vt,Ft,tt.data);else if(_.isData3DTexture)qt?(le&&e.texStorage3D(i.TEXTURE_3D,rt,Ot,tt.width,tt.height,tt.depth),A&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Ft,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,tt.width,tt.height,tt.depth,0,vt,Ft,tt.data);else if(_.isFramebufferTexture){if(le)if(qt)e.texStorage2D(i.TEXTURE_2D,rt,Ot,tt.width,tt.height);else{let k=tt.width,Z=tt.height;for(let j=0;j<rt;j++)e.texImage2D(i.TEXTURE_2D,j,Ot,k,Z,0,vt,Ft,null),k>>=1,Z>>=1}}else if(ee.length>0){if(qt&&le){let k=Nt(ee[0]);e.texStorage2D(i.TEXTURE_2D,rt,Ot,k.width,k.height)}for(let k=0,Z=ee.length;k<Z;k++)_t=ee[k],qt?A&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,vt,Ft,_t):e.texImage2D(i.TEXTURE_2D,k,Ot,vt,Ft,_t);_.generateMipmaps=!1}else if(qt){if(le){let k=Nt(tt);e.texStorage2D(i.TEXTURE_2D,rt,Ot,k.width,k.height)}A&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ft,tt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,vt,Ft,tt);m(_)&&h($),wt.__version=W.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function nt(b,_,D){if(_.image.length!==6)return;let $=ae(b,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+D);let W=n.get(K);if(K.version!==W.__version||$===!0){e.activeTexture(i.TEXTURE0+D);let wt=re.getPrimaries(re.workingColorSpace),lt=_.colorSpace===Ln?null:re.getPrimaries(_.colorSpace),gt=_.colorSpace===Ln||wt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Lt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,vt=[];for(let Z=0;Z<6;Z++)!Lt&&!tt?vt[Z]=x(_.image[Z],!0,s.maxCubemapSize):vt[Z]=tt?_.image[Z].image:_.image[Z],vt[Z]=oe(_,vt[Z]);let Ft=vt[0],Ot=r.convert(_.format,_.colorSpace),_t=r.convert(_.type),ee=w(_.internalFormat,Ot,_t,_.colorSpace),qt=_.isVideoTexture!==!0,le=W.__version===void 0||$===!0,A=K.dataReady,rt=z(_,Ft);Mt(i.TEXTURE_CUBE_MAP,_);let k;if(Lt){qt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,ee,Ft.width,Ft.height);for(let Z=0;Z<6;Z++){k=vt[Z].mipmaps;for(let j=0;j<k.length;j++){let ft=k[j];_.format!==an?Ot!==null?qt?A&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,0,0,ft.width,ft.height,Ot,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,ee,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,0,0,ft.width,ft.height,Ot,_t,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j,ee,ft.width,ft.height,0,Ot,_t,ft.data)}}}else{if(k=_.mipmaps,qt&&le){k.length>0&&rt++;let Z=Nt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,ee,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,vt[Z].width,vt[Z].height,Ot,_t,vt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ee,vt[Z].width,vt[Z].height,0,Ot,_t,vt[Z].data);for(let j=0;j<k.length;j++){let Gt=k[j].image[Z].image;qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,0,0,Gt.width,Gt.height,Ot,_t,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,ee,Gt.width,Gt.height,0,Ot,_t,Gt.data)}}else{qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ot,_t,vt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ee,Ot,_t,vt[Z]);for(let j=0;j<k.length;j++){let ft=k[j];qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,0,0,Ot,_t,ft.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j+1,ee,Ot,_t,ft.image[Z])}}}m(_)&&h(i.TEXTURE_CUBE_MAP),W.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function St(b,_,D,$,K,W){let wt=r.convert(D.format,D.colorSpace),lt=r.convert(D.type),gt=w(D.internalFormat,wt,lt,D.colorSpace),Lt=n.get(_),tt=n.get(D);if(tt.__renderTarget=_,!Lt.__hasExternalTextures){let vt=Math.max(1,_.width>>W),Ft=Math.max(1,_.height>>W);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,W,gt,vt,Ft,_.depth,0,wt,lt,null):e.texImage2D(K,W,gt,vt,Ft,0,wt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),jt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,tt.__webglTexture,0,Kt(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,tt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(b,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let $=_.depthTexture,K=$&&$.isDepthTexture?$.type:null,W=M(_.stencilBuffer,K),wt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Kt(_);jt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,W,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,W,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,W,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,b)}else{let $=_.textures;for(let K=0;K<$.length;K++){let W=$[K],wt=r.convert(W.format,W.colorSpace),lt=r.convert(W.type),gt=w(W.internalFormat,wt,lt,W.colorSpace),Lt=Kt(_);D&&jt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,gt,_.width,_.height):jt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,gt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,gt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);let K=$.__webglTexture,W=Kt(_);if(_.depthTexture.format===wi)jt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===Ii)jt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ut(b){let _=n.get(b),D=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=$}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Pt(_.__webglFramebuffer,b)}else if(D){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=i.createRenderbuffer(),ut(_.__webglDepthbuffer[$],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ut(_.__webglDepthbuffer,b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(b,_,D){let $=n.get(b);_!==void 0&&St($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ut(b)}function pe(b){let _=b.texture,D=n.get(b),$=n.get(_);b.addEventListener("dispose",R);let K=b.textures,W=b.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=_.version,a.memory.textures++),W){D.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[lt]=[];for(let gt=0;gt<_.mipmaps.length;gt++)D.__webglFramebuffer[lt][gt]=i.createFramebuffer()}else D.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let lt=0;lt<_.mipmaps.length;lt++)D.__webglFramebuffer[lt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(wt)for(let lt=0,gt=K.length;lt<gt;lt++){let Lt=n.get(K[lt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&jt(b)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let lt=0;lt<K.length;lt++){let gt=K[lt];D.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[lt]);let Lt=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),vt=w(gt.internalFormat,Lt,tt,gt.colorSpace,b.isXRRenderTarget===!0),Ft=Kt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,vt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,D.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(D.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,_);for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0)for(let gt=0;gt<_.mipmaps.length;gt++)St(D.__webglFramebuffer[lt][gt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else St(D.__webglFramebuffer[lt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(_)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let lt=0,gt=K.length;lt<gt;lt++){let Lt=K[lt],tt=n.get(Lt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Mt(i.TEXTURE_2D,Lt),St(D.__webglFramebuffer,b,Lt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(Lt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(lt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Mt(lt,_),_.mipmaps&&_.mipmaps.length>0)for(let gt=0;gt<_.mipmaps.length;gt++)St(D.__webglFramebuffer[gt],b,_,i.COLOR_ATTACHMENT0,lt,gt);else St(D.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,lt,0);m(_)&&h(lt),e.unbindTexture()}b.depthBuffer&&Ut(b)}function Ht(b){let _=b.textures;for(let D=0,$=_.length;D<$;D++){let K=_[D];if(m(K)){let W=E(b),wt=n.get(K).__webglTexture;e.bindTexture(W,wt),h(W),e.unbindTexture()}}}let ie=[],I=[];function Re(b){if(b.samples>0){if(jt(b)===!1){let _=b.textures,D=b.width,$=b.height,K=i.COLOR_BUFFER_BIT,W=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(b),lt=_.length>1;if(lt)for(let gt=0;gt<_.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<_.length;gt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Lt=n.get(_[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,D,$,0,0,D,$,K,i.NEAREST),l===!0&&(ie.length=0,I.length=0,ie.push(i.COLOR_ATTACHMENT0+gt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ie.push(W),I.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<_.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Lt=n.get(_[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Kt(b){return Math.min(s.maxSamples,b.samples)}function jt(b){let _=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function It(b){let _=a.render.frame;u.get(b)!==_&&(u.set(b,_),b.update())}function oe(b,_){let D=b.colorSpace,$=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||D!==Oi&&D!==Ln&&(re.getTransfer(D)===he?($!==an||K!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function Nt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=X,this.setTexture2D=Q,this.setTexture2DArray=H,this.setTexture3D=it,this.setTextureCube=V,this.rebindTextures=Vt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=St,this.useMultisampledRTT=jt}function Rp(i,t){function e(n,s=Ln){let r,a=re.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return i.BYTE;if(n===Tl)return i.SHORT;if(n===ji)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Rl)return i.RGB;if(n===an)return i.RGBA;if(n===Pl)return i.LUMINANCE;if(n===Il)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Nl)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Ds||n===Us||n===Fs||n===Os)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===jr||n===Qr||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bs||n===va||n===xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bs)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===ya||n===Ma||n===Sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ba=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ip=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Np=`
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

}`,za=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:Ip,fragmentShader:Np,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ga=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null,x=new za,m=e.getContextAttributes(),h=null,E=null,w=[],M=[],z=new ne,T=null,R=new Le;R.viewport=new xe;let L=new Le;L.viewport=new xe;let S=[R,L],y=new Ba,C=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=w[Y];return nt===void 0&&(nt=new Ji,w[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=w[Y];return nt===void 0&&(nt=new Ji,w[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=w[Y];return nt===void 0&&(nt=new Ji,w[Y]=nt),nt.getHandSpace()};function G(Y){let nt=M.indexOf(Y.inputSource);if(nt===-1)return;let St=w[nt];St!==void 0&&(St.update(Y.inputSource,Y.frame,c||a),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<w.length;Y++){let nt=M[Y];nt!==null&&(M[Y]=null,w[Y].disconnect(nt))}C=null,X=null,x.reset(),t.setRenderTarget(h),p=null,f=null,d=null,s=null,E=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Ze(p.framebufferWidth,p.framebufferHeight,{format:an,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,St=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Ii:wi,St=m.stencil?Pi:ei);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Ze(f.textureWidth,f.textureHeight,{format:an,type:wn,depthTexture:new Ks(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(Y){for(let nt=0;nt<Y.removed.length;nt++){let St=Y.removed[nt],ut=M.indexOf(St);ut>=0&&(M[ut]=null,w[ut].disconnect(St))}for(let nt=0;nt<Y.added.length;nt++){let St=Y.added[nt],ut=M.indexOf(St);if(ut===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=M.length){M.push(St),ut=Ut;break}else if(M[Ut]===null){M[Ut]=St,ut=Ut;break}if(ut===-1)break}let Pt=w[ut];Pt&&Pt.connect(St)}}let H=new U,it=new U;function V(Y,nt,St){H.setFromMatrixPosition(nt.matrixWorld),it.setFromMatrixPosition(St.matrixWorld);let ut=H.distanceTo(it),Pt=nt.projectionMatrix.elements,Ut=St.projectionMatrix.elements,Vt=Pt[14]/(Pt[10]-1),pe=Pt[14]/(Pt[10]+1),Ht=(Pt[9]+1)/Pt[5],ie=(Pt[9]-1)/Pt[5],I=(Pt[8]-1)/Pt[0],Re=(Ut[8]+1)/Ut[0],Kt=Vt*I,jt=Vt*Re,It=ut/(-I+Re),oe=It*-I;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(oe),Y.translateZ(It),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Nt=Vt+It,b=pe+It,_=Kt-oe,D=jt+(ut-oe),$=Ht*pe/b*Nt,K=ie*pe/b*Nt;Y.projectionMatrix.makePerspective(_,D,$,K,Nt,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ht(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,St=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(St=x.depthFar)),y.near=L.near=R.near=nt,y.far=L.far=R.far=St,(C!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,X=y.far),R.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,y.layers.mask=R.layers.mask|L.layers.mask;let ut=Y.parent,Pt=y.cameras;ht(y,ut);for(let Ut=0;Ut<Pt.length;Ut++)ht(Pt[Ut],ut);Pt.length===2?V(y,R,L):y.projectionMatrix.copy(R.projectionMatrix),pt(Y,y,ut)};function pt(Y,nt,St){St===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=wa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Rt=null;function Mt(Y,nt){if(u=nt.getViewerPose(c||a),g=nt,u!==null){let St=u.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let ut=!1;St.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Ut=0;Ut<St.length;Ut++){let Vt=St[Ut],pe=null;if(p!==null)pe=p.getViewport(Vt);else{let ie=d.getViewSubImage(f,Vt);pe=ie.viewport,Ut===0&&(t.setRenderTargetTextures(E,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(E))}let Ht=S[Ut];Ht===void 0&&(Ht=new Le,Ht.layers.enable(Ut),Ht.viewport=new xe,S[Ut]=Ht),Ht.matrix.fromArray(Vt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Vt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(pe.x,pe.y,pe.width,pe.height),Ut===0&&(y.matrix.copy(Ht.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(Ht)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let Ut=d.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let St=0;St<w.length;St++){let ut=M[St],Pt=w[St];ut!==null&&Pt!==void 0&&Pt.update(ut,nt,c||a)}Rt&&Rt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ae=new Gl;ae.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){Rt=Y},this.dispose=function(){}}},Jn=new fn,Lp=new fe;function Dp(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,zl(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,E,w,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,E,w):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===ke&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===ke&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let E=t.get(h),w=E.envMap,M=E.envMapRotation;w&&(m.envMap.value=w,Jn.copy(M),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),m.envMapRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(Jn)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,E,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=w*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ke&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let E=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Up(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let M=w.program;n.uniformBlockBinding(E,M)}function c(E,w){let M=s[E.id];M===void 0&&(g(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",m));let z=w.program;n.updateUBOMapping(E,z);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function u(E){let w=d();E.__bindingPointIndex=w;let M=i.createBuffer(),z=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,z,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let w=s[E.id],M=E.uniforms,z=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,R=M.length;T<R;T++){let L=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,y=L.length;S<y;S++){let C=L[S];if(p(C,T,S,z)===!0){let X=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],q=0;for(let Q=0;Q<G.length;Q++){let H=G[Q],it=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,X+q,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,q),q+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,w,M,z){let T=E.value,R=w+"_"+M;if(z[R]===void 0)return typeof T=="number"||typeof T=="boolean"?z[R]=T:z[R]=T.clone(),!0;{let L=z[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return z[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(E){let w=E.uniforms,M=0,z=16;for(let R=0,L=w.length;R<L;R++){let S=Array.isArray(w[R])?w[R]:[w[R]];for(let y=0,C=S.length;y<C;y++){let X=S[y],G=Array.isArray(X.value)?X.value:[X.value];for(let q=0,Q=G.length;q<Q;q++){let H=G[q],it=x(H),V=M%z,ht=V%it.boundary,pt=V+ht;M+=ht,pt!==0&&z-pt<it.storage&&(M+=z-pt),X.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=it.storage}}}let T=M%z;return T>0&&(M+=z-T),E.__size=M,E.__cache={},this}function x(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){let w=E.target;w.removeEventListener("dispose",m);let M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}var js=class{constructor(t={}){let{canvas:e=Bc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Dn,this.toneMappingExposure=1;let M=this,z=!1,T=0,R=0,L=null,S=-1,y=null,C=new xe,X=new xe,G=null,q=new Xt(0),Q=0,H=e.width,it=e.height,V=1,ht=null,pt=null,Rt=new xe(0,0,H,it),Mt=new xe(0,0,H,it),ae=!1,Y=new es,nt=!1,St=!1,ut=new fe,Pt=new fe,Ut=new U,Vt=new xe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ie(){return L===null?V:1}let I=n;function Re(v,P){return e.getContext(v,P)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){let P="webgl2";if(I=Re(P,v),I===null)throw Re(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Kt,jt,It,oe,Nt,b,_,D,$,K,W,wt,lt,gt,Lt,tt,vt,Ft,Ot,_t,ee,qt,le,A;function rt(){Kt=new $d(I),Kt.init(),qt=new Rp(I,Kt),jt=new Wd(I,Kt,t,qt),It=new Tp(I,Kt),jt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),oe=new Qd(I),Nt=new fp,b=new Cp(I,Kt,It,Nt,jt,qt,oe),_=new qd(M),D=new Jd(M),$=new ah(I),le=new Vd(I,$),K=new Kd(I,$,oe,le),W=new ef(I,K,$,oe),Ot=new tf(I,jt,b),tt=new Xd(Nt),wt=new dp(M,_,D,Kt,jt,le,tt),lt=new Dp(M,Nt),gt=new mp,Lt=new Mp(Kt),Ft=new kd(M,_,D,It,W,p,l),vt=new wp(M,W,jt),A=new Up(I,oe,jt,It),_t=new Hd(I,Kt,oe),ee=new jd(I,Kt,oe),oe.programs=wt.programs,M.capabilities=jt,M.extensions=Kt,M.properties=Nt,M.renderLists=gt,M.shadowMap=vt,M.state=It,M.info=oe}rt();let k=new Ga(M,I);this.xr=k,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=Kt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Kt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(v){v!==void 0&&(V=v,this.setSize(H,it,!1))},this.getSize=function(v){return v.set(H,it)},this.setSize=function(v,P,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=v,it=P,e.width=Math.floor(v*V),e.height=Math.floor(P*V),F===!0&&(e.style.width=v+"px",e.style.height=P+"px"),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(H*V,it*V).floor()},this.setDrawingBufferSize=function(v,P,F){H=v,it=P,V=F,e.width=Math.floor(v*F),e.height=Math.floor(P*F),this.setViewport(0,0,v,P)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,P,F,O){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,P,F,O),It.viewport(C.copy(Rt).multiplyScalar(V).round())},this.getScissor=function(v){return v.copy(Mt)},this.setScissor=function(v,P,F,O){v.isVector4?Mt.set(v.x,v.y,v.z,v.w):Mt.set(v,P,F,O),It.scissor(X.copy(Mt).multiplyScalar(V).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(v){It.setScissorTest(ae=v)},this.setOpaqueSort=function(v){ht=v},this.setTransparentSort=function(v){pt=v},this.getClearColor=function(v){return v.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(v=!0,P=!0,F=!0){let O=0;if(v){let N=!1;if(L!==null){let st=L.texture.format;N=st===ho||st===co||st===lo}if(N){let st=L.texture.type,dt=st===wn||st===ei||st===ji||st===Pi||st===ro||st===ao,bt=Ft.getClearColor(),xt=Ft.getClearAlpha(),zt=bt.r,Bt=bt.g,B=bt.b;dt?(g[0]=zt,g[1]=Bt,g[2]=B,g[3]=xt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=zt,x[1]=Bt,x[2]=B,x[3]=xt,I.clearBufferiv(I.COLOR,0,x))}else O|=I.COLOR_BUFFER_BIT}P&&(O|=I.DEPTH_BUFFER_BIT),F&&(O|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),Lt.dispose(),Nt.dispose(),_.dispose(),D.dispose(),W.dispose(),le.dispose(),A.dispose(),wt.dispose(),k.dispose(),k.removeEventListener("sessionstart",tn),k.removeEventListener("sessionend",ze),Je.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let v=oe.autoReset,P=vt.enabled,F=vt.autoUpdate,O=vt.needsUpdate,N=vt.type;rt(),oe.autoReset=v,vt.enabled=P,vt.autoUpdate=F,vt.needsUpdate=O,vt.type=N}function ft(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Gt(v){let P=v.target;P.removeEventListener("dispose",Gt),ce(P)}function ce(v){ye(v),Nt.remove(v)}function ye(v){let P=Nt.get(v).programs;P!==void 0&&(P.forEach(function(F){wt.releaseProgram(F)}),v.isShaderMaterial&&wt.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,F,O,N,st){P===null&&(P=pe);let dt=N.isMesh&&N.matrixWorld.determinant()<0,bt=kn(v,P,F,O,N);It.setMaterial(O,dt);let xt=F.index,zt=1;if(O.wireframe===!0){if(xt=K.getWireframeAttribute(F),xt===void 0)return;zt=2}let Bt=F.drawRange,B=F.attributes.position,J=Bt.start*zt,ot=(Bt.start+Bt.count)*zt;st!==null&&(J=Math.max(J,st.start*zt),ot=Math.min(ot,(st.start+st.count)*zt)),xt!==null?(J=Math.max(J,0),ot=Math.min(ot,xt.count)):B!=null&&(J=Math.max(J,0),ot=Math.min(ot,B.count));let yt=ot-J;if(yt<0||yt===1/0)return;le.setup(N,O,bt,F,xt);let Wt,mt=_t;if(xt!==null&&(Wt=$.get(xt),mt=ee,mt.setIndex(Wt)),N.isMesh)O.wireframe===!0?(It.setLineWidth(O.wireframeLinewidth*ie()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(N.isLine){let et=O.linewidth;et===void 0&&(et=1),It.setLineWidth(et*ie()),N.isLineSegments?mt.setMode(I.LINES):N.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else N.isPoints?mt.setMode(I.POINTS):N.isSprite&&mt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)mt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))mt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let et=N._multiDrawStarts,se=N._multiDrawCounts,Et=N._multiDrawCount,kt=xt?$.get(xt).bytesPerElement:1,ue=Nt.get(O).currentProgram.getUniforms();for(let Ct=0;Ct<Et;Ct++)ue.setValue(I,"_gl_DrawID",Ct),mt.render(et[Ct]/kt,se[Ct])}else if(N.isInstancedMesh)mt.renderInstances(J,yt,N.count);else if(F.isInstancedBufferGeometry){let et=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,se=Math.min(F.instanceCount,et);mt.renderInstances(J,yt,se)}else mt.render(J,yt)};function Qt(v,P,F){v.transparent===!0&&v.side===Mn&&v.forceSinglePass===!1?(v.side=ke,v.needsUpdate=!0,hn(v,P,F),v.side=Un,v.needsUpdate=!0,hn(v,P,F),v.side=Mn):hn(v,P,F)}this.compile=function(v,P,F=null){F===null&&(F=v),h=Lt.get(F),h.init(P),w.push(h),F.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),v!==F&&v.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();let O=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let bt=st[dt];Qt(bt,F,N),O.add(bt)}else Qt(st,F,N),O.add(st)}),w.pop(),h=null,O},this.compileAsync=function(v,P,F=null){let O=this.compile(v,P,F);return new Promise(N=>{function st(){if(O.forEach(function(dt){Nt.get(dt).currentProgram.isReady()&&O.delete(dt)}),O.size===0){N(v);return}setTimeout(st,10)}Kt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let we=null;function Ee(v){we&&we(v)}function tn(){Je.stop()}function ze(){Je.start()}let Je=new Gl;Je.setAnimationLoop(Ee),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(v){we=v,k.setAnimationLoop(v),v===null?Je.stop():Je.start()},k.addEventListener("sessionstart",tn),k.addEventListener("sessionend",ze),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(P),P=k.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,P,L),h=Lt.get(v,w.length),h.init(P),w.push(h),Pt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Y.setFromProjectionMatrix(Pt),St=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,St),m=gt.get(v,E.length),m.init(),E.push(m),k.enabled===!0&&k.isPresenting===!0){let st=M.xr.getDepthSensingMesh();st!==null&&ve(st,P,-1/0,M.sortObjects)}ve(v,P,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,pt),Ht=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ht&&Ft.addToRenderList(m,v),this.info.render.frame++,nt===!0&&tt.beginShadows();let F=h.state.shadowsArray;vt.render(F,v,P),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=m.opaque,N=m.transmissive;if(h.setupLights(),P.isArrayCamera){let st=P.cameras;if(N.length>0)for(let dt=0,bt=st.length;dt<bt;dt++){let xt=st[dt];zi(O,N,v,xt)}Ht&&Ft.render(v);for(let dt=0,bt=st.length;dt<bt;dt++){let xt=st[dt];Tn(m,v,xt,xt.viewport)}}else N.length>0&&zi(O,N,v,P),Ht&&Ft.render(v),Tn(m,v,P);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),v.isScene===!0&&v.onAfterRender(M,v,P),le.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(h=w[w.length-1],nt===!0&&tt.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ve(v,P,F,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)F=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Y.intersectsSprite(v)){O&&Vt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Pt);let dt=W.update(v),bt=v.material;bt.visible&&m.push(v,dt,bt,F,Vt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Y.intersectsObject(v))){let dt=W.update(v),bt=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Vt.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Vt.copy(dt.boundingSphere.center)),Vt.applyMatrix4(v.matrixWorld).applyMatrix4(Pt)),Array.isArray(bt)){let xt=dt.groups;for(let zt=0,Bt=xt.length;zt<Bt;zt++){let B=xt[zt],J=bt[B.materialIndex];J&&J.visible&&m.push(v,dt,J,F,Vt.z,B)}}else bt.visible&&m.push(v,dt,bt,F,Vt.z,null)}}let st=v.children;for(let dt=0,bt=st.length;dt<bt;dt++)ve(st[dt],P,F,O)}function Tn(v,P,F,O){let N=v.opaque,st=v.transmissive,dt=v.transparent;h.setupLightsView(F),nt===!0&&tt.setGlobalState(M.clippingPlanes,F),O&&It.viewport(C.copy(O)),N.length>0&&cn(N,P,F),st.length>0&&cn(st,P,F),dt.length>0&&cn(dt,P,F),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function zi(v,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[O.id]===void 0&&(h.state.transmissionRenderTarget[O.id]=new Ze(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?os:wn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let st=h.state.transmissionRenderTarget[O.id],dt=O.viewport||C;st.setSize(dt.z,dt.w);let bt=M.getRenderTarget();M.setRenderTarget(st),M.getClearColor(q),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),Ht&&Ft.render(F);let xt=M.toneMapping;M.toneMapping=Dn;let zt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),h.setupLightsView(O),nt===!0&&tt.setGlobalState(M.clippingPlanes,O),cn(v,F,O),b.updateMultisampleRenderTarget(st),b.updateRenderTargetMipmap(st),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let B=0,J=P.length;B<J;B++){let ot=P[B],yt=ot.object,Wt=ot.geometry,mt=ot.material,et=ot.group;if(mt.side===Mn&&yt.layers.test(O.layers)){let se=mt.side;mt.side=ke,mt.needsUpdate=!0,ri(yt,F,O,Wt,mt,et),mt.side=se,mt.needsUpdate=!0,Bt=!0}}Bt===!0&&(b.updateMultisampleRenderTarget(st),b.updateRenderTargetMipmap(st))}M.setRenderTarget(bt),M.setClearColor(q,Q),zt!==void 0&&(O.viewport=zt),M.toneMapping=xt}function cn(v,P,F){let O=P.isScene===!0?P.overrideMaterial:null;for(let N=0,st=v.length;N<st;N++){let dt=v[N],bt=dt.object,xt=dt.geometry,zt=O===null?dt.material:O,Bt=dt.group;bt.layers.test(F.layers)&&ri(bt,P,F,xt,zt,Bt)}}function ri(v,P,F,O,N,st){v.onBeforeRender(M,P,F,O,N,st),v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(M,P,F,O,v,st),N.transparent===!0&&N.side===Mn&&N.forceSinglePass===!1?(N.side=ke,N.needsUpdate=!0,M.renderBufferDirect(F,P,O,N,v,st),N.side=Un,N.needsUpdate=!0,M.renderBufferDirect(F,P,O,N,v,st),N.side=Mn):M.renderBufferDirect(F,P,O,N,v,st),v.onAfterRender(M,P,F,O,N,st)}function hn(v,P,F){P.isScene!==!0&&(P=pe);let O=Nt.get(v),N=h.state.lights,st=h.state.shadowsArray,dt=N.state.version,bt=wt.getParameters(v,N.state,st,P,F),xt=wt.getProgramCacheKey(bt),zt=O.programs;O.environment=v.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(v.isMeshStandardMaterial?D:_).get(v.envMap||O.environment),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",Gt),zt=new Map,O.programs=zt);let Bt=zt.get(xt);if(Bt!==void 0){if(O.currentProgram===Bt&&O.lightsStateVersion===dt)return ai(v,bt),Bt}else bt.uniforms=wt.getUniforms(v),v.onBeforeCompile(bt,M),Bt=wt.acquireProgram(bt,xt),zt.set(xt,Bt),O.uniforms=bt.uniforms;let B=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(B.clippingPlanes=tt.uniform),ai(v,bt),O.needsLights=Hn(v),O.lightsStateVersion=dt,O.needsLights&&(B.ambientLightColor.value=N.state.ambient,B.lightProbe.value=N.state.probe,B.directionalLights.value=N.state.directional,B.directionalLightShadows.value=N.state.directionalShadow,B.spotLights.value=N.state.spot,B.spotLightShadows.value=N.state.spotShadow,B.rectAreaLights.value=N.state.rectArea,B.ltc_1.value=N.state.rectAreaLTC1,B.ltc_2.value=N.state.rectAreaLTC2,B.pointLights.value=N.state.point,B.pointLightShadows.value=N.state.pointShadow,B.hemisphereLights.value=N.state.hemi,B.directionalShadowMap.value=N.state.directionalShadowMap,B.directionalShadowMatrix.value=N.state.directionalShadowMatrix,B.spotShadowMap.value=N.state.spotShadowMap,B.spotLightMatrix.value=N.state.spotLightMatrix,B.spotLightMap.value=N.state.spotLightMap,B.pointShadowMap.value=N.state.pointShadowMap,B.pointShadowMatrix.value=N.state.pointShadowMatrix),O.currentProgram=Bt,O.uniformsList=null,Bt}function Gn(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Ti.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function ai(v,P){let F=Nt.get(v);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function kn(v,P,F,O,N){P.isScene!==!0&&(P=pe),b.resetTextureUnits();let st=P.fog,dt=O.isMeshStandardMaterial?P.environment:null,bt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Oi,xt=(O.isMeshStandardMaterial?D:_).get(O.envMap||dt),zt=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Bt=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),B=!!F.morphAttributes.position,J=!!F.morphAttributes.normal,ot=!!F.morphAttributes.color,yt=Dn;O.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(yt=M.toneMapping);let Wt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,mt=Wt!==void 0?Wt.length:0,et=Nt.get(O),se=h.state.lights;if(nt===!0&&(St===!0||v!==y)){let at=v===y&&O.id===S;tt.setState(O,v,at)}let Et=!1;O.version===et.__version?(et.needsLights&&et.lightsStateVersion!==se.state.version||et.outputColorSpace!==bt||N.isBatchedMesh&&et.batching===!1||!N.isBatchedMesh&&et.batching===!0||N.isBatchedMesh&&et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&et.instancing===!1||!N.isInstancedMesh&&et.instancing===!0||N.isSkinnedMesh&&et.skinning===!1||!N.isSkinnedMesh&&et.skinning===!0||N.isInstancedMesh&&et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&et.instancingMorph===!1&&N.morphTexture!==null||et.envMap!==xt||O.fog===!0&&et.fog!==st||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==tt.numPlanes||et.numIntersection!==tt.numIntersection)||et.vertexAlphas!==zt||et.vertexTangents!==Bt||et.morphTargets!==B||et.morphNormals!==J||et.morphColors!==ot||et.toneMapping!==yt||et.morphTargetsCount!==mt)&&(Et=!0):(Et=!0,et.__version=O.version);let kt=et.currentProgram;Et===!0&&(kt=hn(O,P,N));let ue=!1,Ct=!1,de=!1,Dt=kt.getUniforms(),te=et.uniforms;if(It.useProgram(kt.program)&&(ue=!0,Ct=!0,de=!0),O.id!==S&&(S=O.id,Ct=!0),ue||y!==v){It.buffers.depth.getReversed()?(ut.copy(v.projectionMatrix),Gc(ut),kc(ut),Dt.setValue(I,"projectionMatrix",ut)):Dt.setValue(I,"projectionMatrix",v.projectionMatrix),Dt.setValue(I,"viewMatrix",v.matrixWorldInverse);let At=Dt.map.cameraPosition;At!==void 0&&At.setValue(I,Ut.setFromMatrixPosition(v.matrixWorld)),jt.logarithmicDepthBuffer&&Dt.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Dt.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Ct=!0,de=!0)}if(N.isSkinnedMesh){Dt.setOptional(I,N,"bindMatrix"),Dt.setOptional(I,N,"bindMatrixInverse");let at=N.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Dt.setValue(I,"boneTexture",at.boneTexture,b))}N.isBatchedMesh&&(Dt.setOptional(I,N,"batchingTexture"),Dt.setValue(I,"batchingTexture",N._matricesTexture,b),Dt.setOptional(I,N,"batchingIdTexture"),Dt.setValue(I,"batchingIdTexture",N._indirectTexture,b),Dt.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&Dt.setValue(I,"batchingColorTexture",N._colorsTexture,b));let Yt=F.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&Ot.update(N,F,kt),(Ct||et.receiveShadow!==N.receiveShadow)&&(et.receiveShadow=N.receiveShadow,Dt.setValue(I,"receiveShadow",N.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(te.envMap.value=xt,te.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(te.envMapIntensity.value=P.environmentIntensity),Ct&&(Dt.setValue(I,"toneMappingExposure",M.toneMappingExposure),et.needsLights&&Vn(te,de),st&&O.fog===!0&&lt.refreshFogUniforms(te,st),lt.refreshMaterialUniforms(te,O,V,it,h.state.transmissionRenderTarget[v.id]),Ti.upload(I,Gn(et),te,b)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ti.upload(I,Gn(et),te,b),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Dt.setValue(I,"center",N.center),Dt.setValue(I,"modelViewMatrix",N.modelViewMatrix),Dt.setValue(I,"normalMatrix",N.normalMatrix),Dt.setValue(I,"modelMatrix",N.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let at=O.uniformsGroups;for(let At=0,Tt=at.length;At<Tt;At++){let Jt=at[At];A.update(Jt,kt),A.bind(Jt,kt)}}return kt}function Vn(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Hn(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,P,F){Nt.get(v.texture).__webglTexture=P,Nt.get(v.depthTexture).__webglTexture=F;let O=Nt.get(v);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,P){let F=Nt.get(v);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,F=0){L=v,T=P,R=F;let O=!0,N=null,st=!1,dt=!1;if(v){let xt=Nt.get(v);if(xt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(I.FRAMEBUFFER,null),O=!1;else if(xt.__webglFramebuffer===void 0)b.setupRenderTarget(v);else if(xt.__hasExternalTextures)b.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let B=v.depthTexture;if(xt.__boundDepthTexture!==B){if(B!==null&&Nt.has(B)&&(v.width!==B.image.width||v.height!==B.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(v)}}let zt=v.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(dt=!0);let Bt=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Bt[P])?N=Bt[P][F]:N=Bt[P],st=!0):v.samples>0&&b.useMultisampledRTT(v)===!1?N=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[F]:N=Bt,C.copy(v.viewport),X.copy(v.scissor),G=v.scissorTest}else C.copy(Rt).multiplyScalar(V).floor(),X.copy(Mt).multiplyScalar(V).floor(),G=ae;if(It.bindFramebuffer(I.FRAMEBUFFER,N)&&O&&It.drawBuffers(v,N),It.viewport(C),It.scissor(X),It.setScissorTest(G),st){let xt=Nt.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,xt.__webglTexture,F)}else if(dt){let xt=Nt.get(v.texture),zt=P||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.__webglTexture,F||0,zt)}S=-1},this.readRenderTargetPixels=function(v,P,F,O,N,st,dt){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){It.bindFramebuffer(I.FRAMEBUFFER,bt);try{let xt=v.texture,zt=xt.format,Bt=xt.type;if(!jt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-O&&F>=0&&F<=v.height-N&&I.readPixels(P,F,O,N,qt.convert(zt),qt.convert(Bt),st)}finally{let xt=L!==null?Nt.get(L).__webglFramebuffer:null;It.bindFramebuffer(I.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(v,P,F,O,N,st,dt){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let xt=v.texture,zt=xt.format,Bt=xt.type;if(!jt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=v.width-O&&F>=0&&F<=v.height-N){It.bindFramebuffer(I.FRAMEBUFFER,bt);let B=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,B),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),I.readPixels(P,F,O,N,qt.convert(zt),qt.convert(Bt),0);let J=L!==null?Nt.get(L).__webglFramebuffer:null;It.bindFramebuffer(I.FRAMEBUFFER,J);let ot=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zc(I,ot,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,B),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(B),I.deleteSync(ot),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,P=null,F=0){v.isTexture!==!0&&(Yi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,v=arguments[1]);let O=Math.pow(2,-F),N=Math.floor(v.image.width*O),st=Math.floor(v.image.height*O),dt=P!==null?P.x:0,bt=P!==null?P.y:0;b.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,F,0,0,dt,bt,N,st),It.unbindTexture()},this.copyTextureToTexture=function(v,P,F=null,O=null,N=0){v.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,v=arguments[1],P=arguments[2],N=arguments[3]||0,F=null);let st,dt,bt,xt,zt,Bt,B,J,ot,yt=v.isCompressedTexture?v.mipmaps[N]:v.image;F!==null?(st=F.max.x-F.min.x,dt=F.max.y-F.min.y,bt=F.isBox3?F.max.z-F.min.z:1,xt=F.min.x,zt=F.min.y,Bt=F.isBox3?F.min.z:0):(st=yt.width,dt=yt.height,bt=yt.depth||1,xt=0,zt=0,Bt=0),O!==null?(B=O.x,J=O.y,ot=O.z):(B=0,J=0,ot=0);let Wt=qt.convert(P.format),mt=qt.convert(P.type),et;P.isData3DTexture?(b.setTexture3D(P,0),et=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(b.setTexture2DArray(P,0),et=I.TEXTURE_2D_ARRAY):(b.setTexture2D(P,0),et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);let se=I.getParameter(I.UNPACK_ROW_LENGTH),Et=I.getParameter(I.UNPACK_IMAGE_HEIGHT),kt=I.getParameter(I.UNPACK_SKIP_PIXELS),ue=I.getParameter(I.UNPACK_SKIP_ROWS),Ct=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,yt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bt);let de=v.isDataArrayTexture||v.isData3DTexture,Dt=P.isDataArrayTexture||P.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let te=Nt.get(v),Yt=Nt.get(P),at=Nt.get(te.__renderTarget),At=Nt.get(Yt.__renderTarget);It.bindFramebuffer(I.READ_FRAMEBUFFER,at.__webglFramebuffer),It.bindFramebuffer(I.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<bt;Tt++)de&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,N,Bt+Tt),v.isDepthTexture?(Dt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.get(P).__webglTexture,N,ot+Tt),I.blitFramebuffer(xt,zt,st,dt,B,J,st,dt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Dt?I.copyTexSubImage3D(et,N,B,J,ot+Tt,xt,zt,st,dt):I.copyTexSubImage2D(et,N,B,J,ot+Tt,xt,zt,st,dt);It.bindFramebuffer(I.READ_FRAMEBUFFER,null),It.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Dt?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(et,N,B,J,ot,st,dt,bt,Wt,mt,yt.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(et,N,B,J,ot,st,dt,bt,Wt,yt.data):I.texSubImage3D(et,N,B,J,ot,st,dt,bt,Wt,mt,yt):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,B,J,st,dt,Wt,mt,yt.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,B,J,yt.width,yt.height,Wt,yt.data):I.texSubImage2D(I.TEXTURE_2D,N,B,J,st,dt,Wt,mt,yt);I.pixelStorei(I.UNPACK_ROW_LENGTH,se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct),N===0&&P.generateMipmaps&&I.generateMipmap(et),It.unbindTexture()},this.copyTextureToTexture3D=function(v,P,F=null,O=null,N=0){return v.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,v=arguments[2],P=arguments[3],N=arguments[4]||0),Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,P,F,O,N)},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&b.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?b.setTextureCube(v,0):v.isData3DTexture?b.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?b.setTexture2DArray(v,0):b.setTexture2D(v,0),It.unbindTexture()},this.resetState=function(){T=0,R=0,L=null,It.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ns=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ka=class extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,u=Ye,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mi=new fe,ml=new fe,Ps=[],gl=new En,Fp=new fe,Xi=new me,qi=new Bn,Qs=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),gl.copy(t.boundingBox).applyMatrix4(Mi),this.boundingBox.union(gl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),qi.copy(t.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mi),ml.multiplyMatrices(n,Mi),Xi.matrixWorld=ml,Xi.raycast(t,Ps);for(let a=0,o=Ps.length;a<o;a++){let l=Ps[a];l.instanceId=r,l.object=this,e.push(l)}Ps.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(s*this.count),s,this.count,oo,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Va=class extends zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_l=new fe,Ha=new Hs,Is=new Bn,Ns=new U,tr=class extends Be{constructor(t=new He,e=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(s),Is.radius+=r,t.ray.intersectsSphere(Is)===!1)return;_l.copy(s).invert(),Ha.copy(t.ray).applyMatrix4(_l);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Ns.fromBufferAttribute(d,m),vl(Ns,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Ns.fromBufferAttribute(d,g),vl(Ns,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vl(i,t,e,n,s,r,a){let o=Ha.distanceSqToPoint(i);if(o<e){let l=new U;Ha.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var is=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new U,f=new U,p=[],g=[],x=[],m=[];for(let h=0;h<=n;h++){let E=[],w=h/n,M=0;h===0&&a===0?M=.5/e:h===n&&l===Math.PI&&(M=-.5/e);for(let z=0;z<=e;z++){let T=z/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(T+M,1-w),E.push(c++)}u.push(E)}for(let h=0;h<n;h++)for(let E=0;E<e;E++){let w=u[h][E+1],M=u[h][E],z=u[h+1][E],T=u[h+1][E+1];(h!==0||a>0)&&p.push(w,M,T),(h!==n-1||l<Math.PI)&&p.push(M,z,T)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class extends zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},er=class extends ss{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ls(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xo,endingEnd:xo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yo:r=t,o=2*e-n;break;case Mo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yo:a=t,l=2*n-e;break;case Mo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,h=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let z=0;z!==o;++z)r[z]=h*a[u+z]+E*a[c+z]+w*a[l+z]+M*a[d+z];return r}},Xa=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},qa=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case hr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return hr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Op(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ba;var ni=class extends ln{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=zs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends ln{};Ya.prototype.ValueTypeName="color";var Za=class extends ln{};Za.prototype.ValueTypeName="number";var Ja=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends ln{InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends ln{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=zs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends ln{};$a.prototype.ValueTypeName="vector";var xl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Bp=new Ka,rs=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=class extends rs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=xl.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Qi("img");function l(){u(),xl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var ir=class extends rs{constructor(t){super(t)}load(t,e,n,s){let r=new Ve,a=new ja(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qa=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var zr=new fe,yl=new U,Ml=new U,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var eo=class extends to{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new eo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fo="\\[\\]\\.:\\/",zp=new RegExp("["+fo+"]","g"),po="[^"+fo+"]",Gp="[^"+fo.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",po),Vp=/(WCOD+)?/.source.replace("WCOD",Gp),Hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",po),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",po),Xp=new RegExp("^"+kp+Vp+Hp+Wp+"$"),qp=["material","materials","bones","map"],no=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=no;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Xl=Uint8Array.fromBase64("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HQAUAB4AHQAcAB8AFwAUABQAHQAfACAAGQAXABcAHwAgABoAGQAgABsAGgAhACEAIgAbACIAIQAjACMAJAAiACQAIwAlACUAJgAkACcAJgAlACgAJwAlACkAJwAoACoAKQAoACsAKQAqACoALAArAC0AKwAsACsALQAuAC4ALwArACkAKwAvAC8AJwApACcALwAmAC8ALgAwAC8AMAAmACYAMAAkADEAMAAuADEAMgAwADAAMgAkADMAMgAxADQAMwAxADQAMQA1ADUANgA0ADcANgA1ADgANwA1ADcAOAA5ADkAOgA3ADoAOQA7ADwAOwA5ADsAPAA9AD0APAA+AD4APwA9AD4APABAADkAQAA8AEAAOQA4AEAAQQA+AEIAPwA+AD4AQwBCAEMAPgBBAEQAQwBBAD0ARQA7AEYAOwBFADsARgA6AEUARwBGAEIASAA/AEkAPwBIAD8ASQA9AEkASgA9AEUAPQBKAEoASwBFAEcARQBLAEsATABHAEAATQBBADgATQBAAE4ATQA4ADgANQBOAE4ANQAxADEALgBOAC0ATgAuAE8ATgAtAE8AUABOAE0ATgBQAFAAQQBNAE8ALQBRACwAUQAtAFEAUgBPAFAATwBSAFIARABQAEQAQQBQAEwASwAGAAYACQBMAAkADgBMAEcATAAOAA4AEABHAEYARwAQABAAEgBGAEYAEgAVABUAOgBGADoAFQA3ABYANwAVADcAFgA2ABgANgAWADYAGAAbABsANAA2ADQAGwAiACIAMwA0ADIAMwAiACIAJAAyAFUAVABTAFMAVgBVAFUAVgBXAFgAVwBWAFcAWABZAFoAWQBYAFkAWgBbAFwAWwBaAFsAXABdAF4AXQBcAF0AXgBfAGAAXwBeAF8AYABhAGIAYQBgAGEAYgBjAGQAYwBiAGMAZABlAGYAZQBkAGMAZQBnAGcAaABjAGcAaQBoAGcAagBpAGoAZwBrAGsAbABqAGwAawBtAG0AbgBsAG4AbQBvAG8AcABuAHAAbwBxAHEAcgBwAHMAZQBmAGcAZQBzAGsAZwBzAHQAcwBmAHUAdABmAHUAZgB2AHUAdgB3AHgAdwB2AHcAeAB5AHkAegB3AHoAeQB7AHsAfAB6AHwAewB9AH0AfgB8AH4AfQB/AH8AgAB+AIEAeQB4AHgAggCBAIIAgwCBAIEAgwCEAIEAhACFAIUAhgCBAIYAewB5AHkAgQCGAIYAhQCHAIcAiACGAHsAhgCIAIgAfQB7AIgAhwCJAIkAigCIAH0AiACKAIoAfwB9AIMAiwCEAIQAiwCMAIUAhACMAIwAiwCNAI0AjgCMAI8AjACOAIwAjwCFAI4AkACPAJEAjwCQAIUAjwCRAJEAhwCFAJAAkgCRAJEAkgCTAJMAlACRAIcAkQCUAJQAiQCHAI0AlQCOAI4AlQCWAJAAjgCWAJcAlgCVAJUAmACXAJcAmACZAJgAmgCZAJcAmQCbAJwAlwCbAJcAnACdAJ0AlgCXAJYAnQCQAJAAnQCSAJ4AnACbAJsAnwCeAJwAngCgAKAAnQCcAJIAnQCgAKAAngChAKEAngCfAKIAoAChAJ8AowChAJIAoACiAKIAkwCSAJoAmACkAKUApACYAJgAlQClAJUApgClAI0ApgCVAKcApgCNAI0AiwCnAIsAqACnAIMAqACLAKkAqACDAIMAggCpAIIAqgCpAHgAqgCCAHYAqgB4AFYApAClAKsApABWAFYAUwCrAKYApwBcAFwAWgCmAKYAWgBYAKUAWABWAFgApQCmAKgAqQBgAGAAXgCoAF4AXACnAKcAqABeAKoAdgBkAGQAYgCqAGAAqQBiAKoAYgCpAKsAUwAFAAQABQBTAFMAVAAEAEgABQADAAMASQBIAEoASQADAAMAAQBKAEsASgABAAEABgBLAKsABQBIAKsASABCAEIAmgCrAKQAqwCaAJoAQgBDAEMAmQCaAJkAQwBEAJsAmQBEAJsARACfAJ8ARABSAJ8AUgCjAKMAUgBRAKMAUQCsAKMArACtAK0AoQCjAKEArQCuAK4AogChAKIArgCvAK8AkwCiAJMArwCwALAAlACTAJQAsACxALEAiQCUAIoAiQCxALEAsgCKAH8AigCyALIAswB/AIAAfwCzALMAtACAALUAgAC0AIAAtQC2ALYAfgCAAH4AtgC3ALcAfAB+AHwAtwC4ALgAegB8ALgAuQB6ALkAdwB6ALkAdQB3ALoAuQC4ALgAuwC6ALsAuAC3ALcAvAC7ALwAtwC2ALQAvQC1AL4AuQC6ALoAvwC+ALkAvgDAAMAAdQC5AMAAdAB1AL4AvwDBAMEAwgC+AMIAdADAAMAAvgDCAMIAwQDDAMMAxADCAHQAwgDEAMQAcwB0AMQAxQBzAHMAxQDGAMYAawBzAMYAbQBrAMcAbQDGAMcAxgDIAMcAyADJAMgAygDJAMsAyQDKAMkAywDMAMwAzQDJAM0AzADOAM8AzQDOANAAygDIAMgA0QDQAMYA0QDIANEAxgDFANIA0ADRANIA0QDFANAA0gDTANMA0gDUANQA1QDTANUA1ADWANYA1wDVANcA1gDYANgA2QDXANkA2ADaANoA2wDZANsA2gDcAN0A3ADaAHEAzwDOAM8AcQBvAG8A3gDPAM0AzwDeAN4AyQDNAMkA3gDHAMcA3gBvAG8AbQDHAN8A2ADWANgA3wDgAOAA2gDYAOAA3wDhAOAA4QDiAOIA4wDgAOQA4wDiAOMA5ADlAOUA5gDjAOYA5QDnAOgA5wDlAOcA6ADpAOkA6gDnAOIA6wDkAOsA4gDsAO0A7ADiAOwA7QDuAO8A7gDtAO4A7wDwAPAA8QDuAPEA8ADyAPIA8wDxAPMA8gD0APQA9QDzAPQA9gD1APcA9QD2APcA9gD4APYA+QD4APQA8gD5APIA8AD5APQA+QD2APgA+QD6APoA7wDtAPoA+QDwAPAA7wD6APgA+gD7APsA+gD8APwA+gDtAPsA/AD9AP4A/QD8AP0A/gD/AAAB/wD+AP4AAQEAAQIBAAEBAQEBAwECAeIA/gD8AO0A4gD8AOIA4QD+AAEB/gDhAAQBAQHhAAEBBAEDAQMBBAEFAQUBBgEDAQIBAwEGAQYBBQEHAeEACAEEAd8ACAHhAAgB3wAJAQkBCgEIAQoBCQHEAMQACQHFAMQAwwAKAQoBwwALAQsBBAEIAQgBCgELAdIAxQAJAdQA0gAJAQkB1gDUANYACQHfAAsBwwAMAQwBDQELAQ0BDAEOAQ4BDAEPAQ8BEAEOARABDwERAREBEgEQARIBEQETARMBFAESARQBEwEVARUBFgEUARYBFQEXARcBGAEWARgBFwEZARoBGQEXARcBvAAaAbwAFwEVARkBGgEbARsBHAEZARkBHQEYAR0BGQEcARwBHgEdARwBGwEfAR8BIAEcAR4BHAEgASABIQEeASABHwEiASIBIwEgASEBIAEjASMBJAEhASMBIgElASUBJgEjASQBIwEmASYBJQEnAScBKAEmASkBJgEoASYBKQEkASgBKgEpASsBKAEnASoBKAErAScBLAErASsBLQEqAS0BKwEuAS4BKwEsAS4BLwEtAS8BLgEwATABMQEvATABMgExATIBMAEzATQBJAEpASkBNQE0ATUBKQEqATYBNAE1ATQBNgE3ATgBNwE2ATcBOAE5ATkBOgE3AToBOQE7ATsBPAE6ATwBOwE9AT0BPgE8AT4BPQE/AT8BQAE+AUABPwFBAUEBQgFAAUMBQQE/AT8BRAFDAUQBPwE9AT0BRQFEAUUBPQE7ATsBRgFFAUYBOwE5ATkBRwFGAUcBOQE4ATgBSAFHAUIBQQFJAUkBSgFCAUsBSQFBAUEBQwFLAUoBSQFMAUwBTQFKAU4BTQFMAUwBTwFOAVABTwFMAUwBUQFQAVEBTAFJAUsBUQFJAUgBOAFSATYBUgE4AVIBUwFIAVIBNgFUAVQBVQFSAVMBUgFVAVUBVAFWAVYBVwFVAVgBVQFXAVUBWAFTAVcBWQFYAVoBVwFWAVsBVwFaAVwBWQFXAVcBWwFcAVsBWgFdAV0BXgFbAVwBWwFeAV4BXwFcAV4BXQFgAWEBXgFgAV4BYQFfAWIBXAFfAWIBYwFcAVkBXAFjAWQBYwFiAWQBZQFjAWQBZgFlAWcBZQFmAWYBaAFnAWMBaQFZAWkBYwFlAWUBagFpAWoBawFpAWkBawFYAWkBWAFZAVgBawFsAWwBUwFYAVMBbAFtAW0BSAFTAUgBbQFuAW4BRwFIAUcBbgFvAW8BRgFHAUYBbwFwAXABRQFGAUUBcAFxAXEBRAFFAUQBcQFyAXIBQwFEAUMBcgFzAXMBSwFDAUsBcwF0AXQBUQFLAVABUQF0AVABdAF1AXUBdgFQAXYBdwFQAVABdwF4AXkBeAF3AXgBeQF6AXoBewF4AXcBfAF5AXsBegF9AX4BfQF6AX8BfQF+AYABfwF+AX8BgAGBAYEBggF/AYIBgQGDAYQBgwGBAYMBhAGFAYUBhgGDAYYBhQGHAYcBiAGGAYgBhwGJAYkBigGIAYoBiQGLAYYBiAGLAYgBigGLAYsBiQGMAY0BiwGMAYYBiwGNAYwBjgGNAY0BjgGPAZABjwGOAY8BkAGRAZIBkQGQAZEBkgGTAZQBkwGSAZMBlAGVAZYBlQGUAZUBlgGXAZgBlwGWAZcBmAGZAZoBlwGZAZUBlwGaAZoBmQEHAZMBlQEHAZoBBwGVAZsBBwGZAZwBjQGPAY8BnQGcAZ0BjwGRAZwBnQGeAZ4BnwGcAZ8BngGgAYMBnAGfAZ8BoQGDAaEBnwGgAYIBgwGhAaEBTgGCAU4BoQFNAaABTQGhAYIBTgF/AU4BfQF/AU8BfQFOAX0BTwF7AXgBewFPAVABeAFPAU0BoAGiAaIBSgFNAaIBowFKAUIBSgGjAUIBowGkAaQBQAFCAUABpAGlAaUBPgFAAT4BpQGmAaYBPAE+ATwBpgGnAacBOgE8AToBpwGoAagBNwE6ATcBqAE0ARQBowGiAaIBEgEUARIBogGgAaABEAESAaABngEQAakBEAGeAaoBqQGeAZ4BnQGqAR4BpwGmAacBHgEhASEBqAGnAagBIQEkASQBNAGoAakBqgGrAasBDgGpAakBDgEQAQ4BqwENAZEBqgGdAaoBkQGTAZMBqwGqAasBkwEFAQUBDQGrAQ0BBQEEAQQBCwENAQcBBQGTAaYBHQEeAR0BpgGlAaUBGAEdARgBpQGkAaQBFgEYARYBpAGjAaMBFAEWAQcBmwGsAawBBgEHAQYBrAECAa8BrgGtAa0BsAGvAbEBsAGtAa0BsgGxAbMBsQGyAbQBswGyAbQBsgGtAbMBtAG1AbUBtAHqAK4B6gCtAeoAtAGtAbUB6gDpAOoArgG2AbYB5wDqALcBrgGvAbcBtgGuAd0AtgG3AbYB3QDnALcB3ADdAN0A5gDnAN0A4wDmAOMA3QDaANoA4ADjABEAuAEcAB4AHAC4AbgBuQEeALkBuAG6AboBuAERALoBuwG5AbsBugG8AbwBvQG7Ab0BvAG+Ab4BvwG9AcABvwG+Ab8BwAHBAcIBvwHBAb0BvwHCAcEBwwHCAcQBwgHDAcMBxQHEAcQBxQHGAcYBxwHEAccBxgHIAcgByQHHAckByAHKAcoBywHJAcsBygHMAcwBzQHLAc4BzQHMAcwBzwHOAdABzgHPAc8B0QHQAdAB0QHSAdIB0wHQAdMB0gHUAdQB1QHTAdUB1AHWAdYB1wHVAdcB1gHYAdgB2QHXAdkB2AHaAdoB2wHZAdsB2gHcAdwB3QHbAd0B3AHeAd4B3wHdAd4B4AHfAeAB4QHfAeAB3gHiAeIB3gHcAeIB4wHgAeQB4QHgAeAB4wHkAeUB4QHkAeQB5gHlAecB5QHmAeYB6AHnAekB5wHoAegB6gHpAekB6gHrAesB7AHpAeoB6AHtAe0B6AHmAe0B7gHqAe8B6wHqAeoB7gHvAe4B7QHwAfAB8QHuAe8B7gHxAfEB8gHvAfIB8wHvAfMBLAHvAesB7wEsAfEB8AH0AfQB9QHxAfUB8gHxAfYB8gH1AfcB8wHyAfIB9gH3AfUB9AH4AfgB+QH1AfUB+QH6AfUB+gH2AfsB9wH2AfsB9gH8AfoB/AH2AfgB/QH5Af4B+QH9AfoB+QH+Af4B/QH/Af8BAAL+Af8BAQIAAgICAAIBAgECAwICAgQCAQL/AQMCAQIEAv8BBQIEAgUC/wH9AQUCBgIEAgYCBwIEAgQCBwIIAggCCQIEAgQCCQIDAv0BCgIFAgoC/QH4AfgBCwIKAgsC+AH0AfQBDAILAgwC9AHwAfABDQIMAg4CDQLwAeMBDQIOAg4C5AHjAQ4C5gHkAeYBDgLtAfAB7QEOAg0C4wEPAgwCDQIPAuMB4gEPAg8C4gEQAtwBEALiARACEQIPAhICDwIRAg8CEgIMAgsCDAISAhECEwISAtwB2gEQAhAC2gEUAhACFAIRAhECFAIVAhECFQITAhYCEwIVAtoB2AEUAhQC2AEXAhQCFwIVAhUCFwIYAhUCGAIWAhkCFgIYAtgB1gEXAhcC1gEaAhcCGgIYAhgCGgIbAhgCGwIZAtYB1AEaAhoC1AEcAhoCHAIbAh0CGwIcAtQB0gEcAhwC0gEeAhwCHgIdAtIB0QEeAh8CEwIWAhMCHwIgAiACEgITAhICIAILAiECCwIgAgsCIQIiAiICCgILAgoCIgIjAiMCJAIKAgoCJAIFAgYCBQIkAiUCBgIkAiQCIwIlAgYCJQImAiYCBwIGAggCBwImAicCCAImAigCCAInAggCKAIJAigCKQIJAioCKQIoAigCKwIqAicCKwIoAiwCKQIqAiwCLQIpAikCLQIJAi4CLQIsAi0CLgIJAiwCLwIuAjACLgIvAi4CMAIxAgkCLgIxAjICMQIwAjICMwIxAjQCMwIyAjICNQI0AjYCNAI1AjYCNwI0AjgCNwI2AjYCOQI4AvoBOAI5AjkCOgL6AQACNwI4AjgC/gEAAv4BOAL6ATMCNAICAjcCAAICAgICNAI3AjMCAgIDAgMCMQIzAjECAwIJAvoBOgL8AWYAZAB2AKwAUQAsADsCrAAsAKwAOwI8AjwCrQCsAK0APAI9Aj0CrgCtAK4APQI+Aj4CrwCuAK8APgI/Aj8CsACvALAAPwJAAkACsQCwAEACsgCxAEECsgBAArMAsgBBAkECQgKzAEICtACzAEMCtABCAr0AtABDAkMCRAK9AD4CPQLdAd0BPQLbAT0CPALbAdsBPALZATwCOwLZAdkBOwLXATsCRQLXASwARQI7AkUCLAAqACoARgJFAkYCKgAoACgARwJGAkcCKABIAigAJQBIAkgCJQAjACMASQJIAkkCIwAhAEkCIQBKAiEAGgBKAksCSgIaABoAIABLAkwCSwIgAB8ATAIgAE0CTAIfAB0ATQIfAE0CHQBOAh4ATgIdAE8CTgIeALkBTwIeAE8CuQG7AU4CTwLCAcQBTgLCAU0CTgLEAccBTQLEAU0CxwHJAckBTAJNAskBywFMAssBSwJMAssBzQFLAk8CuwG9AcIBTwK9Ac0BSgJLAkkCSgLNAc4BSQLNAUgCSQLOAdABSALOAUcCSALQAdMBRwLQAUYCRwLTAdUBRgLTAUUCRgLVAdcBRQLVATEBUQJQAlICUAJRAlACUwIxAVMCUAJdAVMCXQFaAVoBVAJTAloBVgFUAlQCVgFVAlUCVgFUAVQBNQFVAjUBVAE2AWABXQFQAmABUAJSAioBVQI1AVUCKgEtAS0BVAJVAlQCLQEvAS8BUwJUAjEBUwIvATEBMgFRAlICVgJgAWABVgJXAmABVwJhAVgCYQFXAlgCWQJhAVkCWgJhAVoCWQJbAlsCXAJaAl0CWgJcAlwCXgJdAl8CXgJcAlwCYAJfAmACXAJbAmECXwJgAmACYgJhAmMCYQJiAmICZAJjAmUCYwJkAmQCZgJlAmcCZQJmAmYCaAJnAmkCZwJoAmgCagJpAmsCaQJqAmoCbAJrAm0CawJsAmwCbgJtAm8CbQJuAm4CcAJvAnECbwJwAnACcgJxAnECcgJzAnECcwJ0AnQCcwJ1AnQCdQJ2AnYCdQJ3AncCeAJ2AngCdwJ5AnkCegJ4AnkCewJ6AnwCegJ7AnwCewJ9An0CfgJ8An8CfgJ9An8CgAJ+AoACfwKBAoICgAKBAoMCggKBAoEChAKDAoMChAKFAoUChgKDAocChQKEAoQCiAKHAogChAKJAoECiQKEAokCigKIAoACggKLAosCjAKAAoACjAJ+AowCiwKNAosCjgKNAo4CgwKGAo4CiwKCAoICgwKOAo4CjwKNAo0CjwJnAZACZwGPAmUBZwGQApACagFlAZACkQJqAWoBkQJrAWsBkQKSApICbAFrAWwBkgKTApMCbQFsAW0BkwKUApQCbgFtAW4BlAKVApUCbwFuAW8BlQKWApYCcAFvAXABlgKXApcCcQFwAXEBlwKYApgCcgFxAXIBmAKZApkCcwFyAZoCcwGZApoCmQKbAnUBmgKbAnQBmgJ1AXQBcwGaApsCmQKcAp0CmAKXApcCngKdAp4ClwKWApYCnwKeAp8ClgKVApUCoAKfAqAClQKUApQCoQKgAqEClAKTApMCogKhAqICkwKSApICowKiAqMCkgKRApECpAKjApACpAKRAp4CpQKdAqUCngKfAqACpgKfAqYCoAKhAp8CpgKlAqECpwKmAqICpwKhAqcCogKjAqMCqAKnApACqAKkAqQCqAKjAo8CqAKQAqkCpgKnAqcCqgKpAqcCqAKrAqsCqgKnAqwCqAKPAqwCqwKoAo8CjgKsAq0CpQKmAqYCqQKtAqUCrQKuAqUCrgKvAq8CrgKwArECsAKuAqUCrwKyArICrwKzArQCswKvAq8CsAK0ArMCtAK1ArYCtQK0ArYCtAKwArcCtQK2ArYCuAK3ArACsQK5ArkCtgKwAroCuQKxArsCuQK6ArwCuQK7ArYCuQK8ArwCuAK2Ar0CuwK6AroCvgK9Ar0CvgK/Ar8CwAK9AsACvwLBAr8CwgLBAsECwgLDAsQCwwLCAsICxQLEAsUCwgK/Ar8CvgLFAsUCvgK6AsMCxALGAsYCxwLDAsgCwQLDAsMCxwLIAsgCyQLBAsoCyQLIAsoCywLJAswCyALHAsoCyALMAswCzQLKAscCxgLOAs4CzwLHAswCxwLPAs8CzgLQAtAC0QLPAtIC0QLQAtMCzwLRAs8C0wLMAs0CzALTAtEC1ALTAtQC0QLSAtIC1QLUAtYC0wLUAtMC1gLNAtQC1wLWAtcC1ALVAtUC2ALXAoUC2ALVAocC2AKFAoYC1QLSAoUC1QKGAtkCzQLWAs0C2QLaAtsC2gLZAtoC2wLcAt0C3ALbAtsC3gLdAtwC3wLaAuAC2wLZAt4C2wLgAuAC4QLeAuIC3QLeAt4C4wLiAuIC4wLkAuIC5ALlAuYC5ALjAuMC5wLmAt4C4QLnAucC4wLeAugC5QLkAuQC6QLoAuoC6ALpAukC6wLqAusC6QLsAuQC5gLsAuwC6QLkAuwC7QLrAu4C6gLrAusC7wLuAu8C6wLtAvAC7gLvAvAC8QLuAvAC7wLyAu0C8gLvAvIC8wLwAvAC8wL0AvEC8AL0AvUC5gLnAucC9gL1AvcC9QL2AvYC+AL3AvkC9wL4AvgC+gL5AvgC9gL7AvsC/AL4AvoC+AL8Av0C/AL7AvsC/gL9Av8C/AL9AvwC/wL6Av0CAAP/AgED/QL+Av4CAgMBA/0CAQMDAwMDAAP9AvUC9wIEAwQDBQP1AgUDBAMGAwcDBgMEAwcDBAMIAwYDCQMFAwgDBAP3AggD9wL5AgkDBgMKAwoDBgMHAwoDCwMJAwwDCwMKAwoDDQMMAw0DCgMOAwcDDgMKAw4DDwMNAxADDAMNAw0DEQMQAxEDDQMPAw8DEgMRAwUDCQPtAu0CCQMLA+0C7AIFAwUD7ALmAuYC9QIFAwsD8gLtAvMC8gILAwwD8wILA/QCDAMQA/QC8wIMAxIDDwMTAxMDFAMSAxQDEwMVAxYDFQMTAxYDFwMVAxcDFgMYAxMDGQMWAxUDGgMUAxoDFQMbAxcDGwMVAxgDHAMXAxsDFwMdAxYDGQMeAx4DHwMWAx8DGAMWAx8DHgMgAyADIQMfAyIDHwMhAxgDHwMiAxwDGAMiAyIDIQMjAyQDIgMjAyIDJAMcAyMDJQMkAyYDJAMlAyUDJwMmAyEDIAMoAygDKQMhAyMDIQMpAyoDKQMoAysDKQMqAyMDKQMrAyUDIwMrAysDKgMsAygDLQMqAysDLAMuAy4DLwMrAysDLwMlAycDJQMvAzADLwMuAzADJwMvAy4DMQMwAyoDLQMyAzIDMwMqAzQDMwMyAzMDNAM1AzUDNgMzAyoDMwM2AzYDLAMqAzIDNwM0AzgDNAM3AzUDNAM4AzcDOQM4AzUDOAM6AzsDNQM6AzYDNQM7AzsDOgM8AzsDPAM9Az0DPgM7AzsDPgM/Az8DQAM7AzsDQAM2AzEDQAM/AywDNgNAA0ADLgMsAzEDLgNAAzkDNwMAA/8CAAM3AzcDMgP/Ai0D/wIyAy0D+gL/AigD+gItAygD+QL6AiAD+QIoAyADCAP5AgcDCAMgAyADHgMHAw4DBwMeAx4DGQMOAw8DDgMZAxkDEwMPAwADAwM5A4cCOQMDAwMD2AKHAtgCAwMBAwED1wLYAgEDAgPXAtcCAgPWAtYCAgPZAuAC2QICAwID/gLgAuEC4AL+Av4C+wLhAuEC+wL2AvYC5wLhAjkDhwKIAogCOAM5A4gCigI4AzoDOAOKAooCQQM6A0IDQQOKAooCiQJCA0EDQgNDA0QDQQNDAzwDOgNBA0EDRAM8Az0DPANEA0IDiQKBAn8CQgOBAkIDfwJFA0UDQwNCA0UDfwJ9An0CRgNFA0YDfQJ7AnsCRwNGA0cDewJ5AnkCSANHA0kDSAN5AncCSQN5AkkDdwJKA3cCdQJKA0oDdQJzAnMCSwNKA0sDcwJyAnICTANLA0wDcgJwAnACTQNMA00DcAJuAm4CTgNNA04DbgJPA24CbAJPA08DbAJQA2wCagJQA1ADagJRA2gCUQNqAlEDaAJSA2gCZgJSA1IDZgJTA2QCUwNmAlMDZAJUA2ICVANkAlUDVANiAmICYAJVA1UDYAJbAlgDVwNWA1kDVgNXA1gDVgNaA1oDWwNYA1wDWANbA10DXANbA1oDVgNeA1YDWQNeA14DXwNaA18DYANaA2EDWgNgA2EDYANiA2MDYgNgA2ADZANjA2QDYANfA2UDYwNkA2UDZANmA2cDZQNmA2YDaANnA2cDaANpA2kDagNnA2oDaQNrA2sDbANqA20DbANrA2sDbgNtA28DbQNuA24DcANvA28DcQNtA3EDcgNtA2wDbQNyA3MDcgNxA3EDdANzA3IDdQNsA3MDdQNyA3MDdgN1A3cDagNsA2wDdQN3A3UDdgN3A3YDeAN3A2oDdwN5A3gDeQN3A3kDZwNqA3oDeQN4A2cDeQN7A3kDfAN7A3wDeQN6A3oDfQN8A34DbwNwA3ADfwN+A4ADfgN/A4ADfwOBA4IDgAOBA4IDgwOAA4QDgwOCA4UDhAOCA4UDggOGA4EDhgOCA4YDhwOFA4gDhQOHA4cDiQOIA4oDiAOJA4kDiwOKA4wDigOLA4sDjQOMA40DiwOOA44DjwONA5ADjwOOA44DkQOQA5IDkQOOA44DkwOSA5MDjgOLA4sDiQOTA5QDkgOTA5MDlQOUA4kDhwOVA5UDkwOJA5YDlAOVA5UDlwOWA5gDkAORA5EDmQOYA5kDkQOSA5oDmAOZA5kDmwOaA5sDmQOcA5IDnAOZA5wDnQObA50DnAOeA5IDlAOeA54DnAOSA54DnwOdA58DngOgA5QDlgOgA6ADngOUA6ADoQOfA5oDmwOiA6IDmwOdA6IDowOaA6MDogOkA6QDpQOjA6YDpQOkA6UDpgOnA6QDogOoA50DqAOiA6gDnQOfA6gDqQOkA6QDqgOmA6QDqQOqA6oDqQOrA6sDrAOqA60DqwOpA6kDqAOtA58DrQOoA60DnwOhA64DqwOtA6wDqwOuA60DrwOuA6EDrwOtA64DsAOsA7EDowOlA5oDowOxA7EDsgOaA5gDmgOyA7IDswOYA7QDmAOzA7QDkAOYA5ADtAO1A7UDjwOQA7YDjwO1A7YDjQOPA40DtgO3A7cDjAONA7cDuAOMA7gDuQOMA4oDjAO5A7kDugOKA4oDugOIA7oDuwOIA4gDuwOFA7sDhAOFA7oDuQO8A7wDvQO6A7oDvQO7A70DvgO7A7sDvgOEA74DvwOEA4QDvwODA78DwAODA4MDwAPBA4MDwQOAA8ADwgPBA7wDuQPDA8MDxAO8A8UDwwO5A7kDuAPFA7gDxgPFA8YDuAPHA8cDyAPGA8gDxwPJA8kDxwPKA8kDygPLA8sDygPMA8wDzQPLA84DyQPLA8kDzgPIA8sDzwPOA84DzwPQA9AD0QPOA80DzAPSA9ID0wPNA9QD0wPSA9ID1QPUA9YD1APVA9UD1wPWA9YD1wPYA9kD2APXA9oD2APZA9kD2wPaA9oD2wPcA90D3APbA9wD3QPeA98D3gPdA98D3QPgA9sD4APdA+AD4QPfA+ADpwPhA+ADpQOnA7EDpQPgA9sDsQPgA9kDsQPbA9kDsgOxA9cDsgPZA9cDswOyA7MD1wPVA9UDtAOzA7QD1QPSA9IDtQO0A7YDtQPSA9IDzAO2A7YDzAPKA8oDtwO2A8oDxwO3A8cDuAO3A6cD4wPiA+ID4wPkA+QD4wPlA+UD5gPkA+cD5APmA+YD6APnA+kD6APmA+YD6gPpA+oD5gPlA+UD6wPqA+cD6APsA+wD7QPnA+gD6QPuA+4D7APoA+0D7APvA+8D8APtA+wD7gPxA/ED7wPsA+QD5wPyA+ID5APyA/ID5wPzA+0D8wPnA/MD7QP0A+0D8AP0A/UD9APwA/ED7gP2A/cD9gPuA+4D6QP3A/YD9wP4A/YD+AP5A/oD+QP4A/gD+wP6A/wD+gP7A/0D/AP7A/0D+wP+A/4D+wP/A/8DAAT+AwEE+AP3A/sDAQT/A/gDAQT7A/cDAgQBBPcD6QMCBAMEAAT/A/8DBAQDBAEEBAT/AwUEAwQEBAQEBgQFBAEEBwQEBAYEBAQHBAgEBwQBBAEEAgQIBOoDCAQCBAIE6QPqAwcECQQGBAkEBwQIBAgE6wMJBOoD6wMIBAMEBQQKBAoECwQDBAAEAwQLBAwECwQKBAwEDQQLBA0EDAQOBA4EDwQNBBAEDwQOBA4EEQQQBBIEEAQRBBEEEwQSBBQEEgQTBBMEFQQUBBYEFAQVBBUEFwQWBBgEFgQXBBYEGAQZBBoEGQQYBBkEGgQbBBwEGwQaBBoEHQQcBB4EHAQdBBwEHgQfBCAEHwQeBB8EIAQhBB0EGgQiBB4EHQQiBCIEGgQjBCMEJAQiBBoEGAQlBCUEIwQaBBgEFwQmBCYEJQQYBCYEFwQVBBsE9gMZBPYDGwTxAxsEHATvA+8D8QMbBO8DHwTwAyEE8AMfBB8E7wMcBPUD8AMhBCcEIgQkBCIEJwQeBCQEKAQnBCgEKQQnBCcEKQQeBCoEKQQoBCsEKQQqBCoELAQrBC0EKwQsBC4ELQQsBC8ELQQuBDAELwQuBDAELgQxBC4ELAQxBDEEMgQwBDEEMwQyBDMENAQyBDMENQQ0BDYENQQzBDYENwQ1BDgENwQ2BDgEOQQ3BDkEOAQ6BDsEOQQ6BDoEPAQ7BDsEPAQ9BD0EPgQ7BD4EPQQ/BD8EQAQ+BD8EQQRABD8EQgRBBEMEQQRCBEIERARDBEUEQwREBEQERgRFBEcERQRGBEYESARHBEkERwRIBEgESgRJBEsESQRKBEoETARLBE0ESwRMBEwETgRNBE8ETQROBE4EUARPBE0ETwRRBEsETQRRBE8EUgRRBFAEUwRPBE8EUwRSBFMEUARUBFQEVQRTBFQEcANVBHADbgNVBFUEVgRTBFYEUgRTBGsDVgRVBFUEbgNrA1EEVwRLBFcEUQRYBFgEUQRSBFgEWQRXBFIEWgRYBFoEUgRWBGkDWgRWBFYEawNpA1oEaQNoA2gDWwRaBFgEWgRbBFkEWARcBFsEXARYBFwEXQRZBF4EVwRZBFcEXgRJBEkESwRXBFkEXwReBF8EWQRdBF8EXQRgBEcESQReBF4EYQRHBGEEXgRfBF8EYgRhBGIEXwRgBGAEYwRiBEUERwRhBGEEZARFBGQEYQRiBGQEYgRlBGUEYgRjBEMERQRkBGQEZgRDBGYEZARlBGUEZwRmBEEEQwRmBEEEZgRoBGgEZgRnBEAEQQRoBF0EaQRgBGoEaQRdBF0EXARqBGsEagRcBGsEbARqBG0EbARrBGsEbgRtBG4EawRmA2gDZgNrBFsEaANrBFwEWwRrBGYDZANuBF8DbgRkA18DbwRuBF8DXgNvBG4EbwRwBHAEbQRuBHEEcARvBG8EXgNxBFkDcQReAz4C3QHfAd8BPwI+AkACPwLfAd8B4QFAAuEBQQJAAuUBQQLhAUICQQLlAeUB5wFCAkMCQgLnAecB6QFDAkMC6QHsAewBRAJDAiIBRALsAUQCIgEfAR8BvQBEAr0AHwEbARsBtQC9ALUAGwEaARoBtgC1ALYAGgG8AOwBJQEiAScBJQHsAesBJwHsASwBJwHrARUBuwC8ALsAFQETARMBugC7ALoAEwERAREBvwC6AL8AEQEPAQ8BwQC/AMEADwEMAQwBwwDBAPMBLgEsAS4B8wH3AfcBMAEuATMBMAH3AfcB+wEzAXwBdwFyBHYBcgR3AXIEdgFzBHQEcwR2AXUEcwR0BHQEdgR1BHQEdwR2BHYEdwR4BHkEdgR4BHUEdgR6BHkEegR2BHUBdwR0BHQEdgF1AZsCdwR1AXcEmwJ7BHcEewR4BHsEmwKcApwCfAR7BH0EewR8BHgEewR9BHkEeAR9BHwEfgR9BH8EfQR+BH0EfwR5BH4EgAR/BIAEgQR/BIIEfwSBBHkEfwSCBIIEegR5BIEEgASDBIMEhASBBIUEhASDBIYEhQSDBIMEhwSGBIcEgwSABH4EhwSABIUEhgSIBIgEiQSFBIoEiQSIBIgEiwSKBIsEiASGBIwEhgSHBIYEjASLBI0EjASHBI0EhwR+BIUEjgSEBI4EhQSPBIkEjwSFBI8EiQSQBIoEkASJBIwEjQSRBJEEkgSMBJIEkQSTBJQEkwSRBJ0CkwSUBJ0ClASYApMEsgKSBJ0CsgKTBJ0CpQKyArMCkgSyApIEswKVBJUEjASSBIsEjASVBLUClQSzApUEtQK3ArcClgSVBLcClwSWBJcEtwKYBLcCuAKYBJgEuAKZBLwCmQS4ApoEmQS8ArwCuwKaBJoEuwKbBLsCvQKbBJsEvQKcBL0CwAKcBMECnATAApcEnQSWBIoElgSdBJUElgSKBIoEiwSVBJ0EkASKBI0CaAGeBI0CZwFoAY0CngSMAowCngSfBJ8EfgKMAnwCfgKfBHoCfAKfBKAEnwSeBJ4EaAGgBKEEoARoAWgBZgGhBGYBogShBKMEogRmAWYBZAGjBGQBpASjBGMCowSkBKQEYQJjAl8CYQKkBKQEpQRfAl4CXwKlBF0CXgKlBGIBpQSkBGIBpARkAV0CpQRiAWIBXwFdAloCXQJfAVoCXwFhAaMEZQKiBGMCZQKjBGcCogRlAqIEZwJpAqIEaQJrAqIEawJtAqEEogRtAm0CbwKhBKEEbwJxAnECdAKhBKAEoQR0AnQCdgKgBKAEdgJ4Ap8EoAR4Ap8EeAJ6AqYEHAMkAyQDJgOmBBwDpgSnBBcDHAOnBKcEHQMXA98CywLKAsoC2gLfAtoCygLNAs4AcgBxAI0BnAGGAYYBnAGDAboCsQLFArECxALFAq4CxAKxAsQCrgKtAq0CxgLEAsYCrQKpAqkCzgLGAs4CqQKqAqoC0ALOAtACqgKrAqsC0gLQAtICqwKsAqwChgLSAoYCrAKOAnwEjQR+BJEEjQR8BHwEnAKRBJwClASRBJkClAScApgClASZAqoEqQSoBKgEqwSqBKwEqwSoBKwErQSrBKkEqgSuBKkErgSvBLAErwSuBK4EsQSwBLIEsASxBLEEswSyBLQEsgSzBLQEswS1BLUEswQhBCEEswSxBCEEIAS1BLEE9QMhBPUDsQSuBK4E9AP1A/QDrgSqBKoE8wP0A/MDqgSrBKsE8gPzA60E8gOrBK0E4gPyA+ED4gOtBK0E3wPhA94D3wOtBK0ErATeA+ID4QOnAysEtQQgBCsEIAQpBCkEIAQeBOMDpwOmA6YD5QPjA+sD5QOmA6YDqgPrA+sDqgOsA6wDCQTrAwkErAOwA7ADBgQJBAYEsAO2BLcEtgSwA7ADrgO3BLgEtwSuA64DrwO4BLkEuASvA68DoQO5BLoEuQShA6EDoAO6BLsEugSgA6ADlgO7BLsElgOXA5cDvAS7BJcDhgO8BIcDhgOXA5cDlQOHA4YDgQO8BLoEuwS9BLwEvQS7BL0EvgS6BLkEugS+BL4EvwS5BLwEwAS9BLwEgQPABIEDfwPABL8EvgROBL4EvQROBE4ETAS/BMEEvwRMBL8EwQS4BLgEuQS/BLcEuATBBMEEwgS3BLYEtwTCBMIEwwS2BAUEtgTDBLYEBQQGBMMExAQFBAoEBQTEBMQExQQKBAwECgTFBMUExgQMBAwExgTHBAwExwQOBBEEDgTHBMcEyAQRBBEEyAQTBMkEEwTIBBUEEwTJBBUEyQTKBMoEJgQVBCYEygTLBMsEJQQmBCUEywTMBMwEIwQlBCMEzATNBM0EJAQjBCQEzQTOBM4EKAQkBCoEKATOBCwEKgTOBCwEzgQxBDEEzgTNBM0EMwQxBDMEzQTMBMwENgQzBDgENgTMBMwEywQ4BDoEOATLBMsEygQ6BDwEOgTKBMoEyQQ8BMkEyAQ8BMgEPQQ8BMgExwQ9BD8EPQTHBMcExgQ/BEIEPwTGBMYExQRCBEQEQgTFBMUExAREBEYERATEBMQEwwRGBEgERgTDBMMEwgRIBEoESATCBMIEwQRKBEwESgTBBNED0ATPBM8EzgPRA9EEzwTQBNAE0gTRBNME0QTSBNIE1ATTBNUE0wTUBNQE1gTVBM4DzwTIA9UE1gTXBNcE2ATVBNME1QTYBNkE2ATXBNcE2gTZBNsE2QTaBNoE3ATbBN0E2wTcBN0E3gTbBN4E3QTfBN8E4ATeBOEE4ATfBN8E4gThBOME4QTiBOIE5ATjBOUE4wTkBOQE5gTlBOcE5QTmBOYE6ATnBOkE5wToBOgE6gTpBOkE6gTrBOkE6wTsBO0E3gTgBO0E7gTeBNEE7gTtBO4E0QTTBNME7wTuBO4E7wTbBNkE2wTvBO8E2ATZBNgE7wTTBNsE3gTuBNEE7QTPBM8E7QTIA+0E8ATIA/AE8QTIA8YDyAPxBPEE8gTGA/ME8gTxBPME9ATyBPQEwwPyBPQExAPDA/IEwwPFA8UDxgPyBPUE8QTwBPYE8wTxBPEE9QT2BPME9gT3BPgE9gT1BPcE9gT4BPUE+QT4BPkE+gT4BPoE+QT7BPwE+gT7BPsE/QT8BPwE/QT+BP8E/gT9BP0EAAX/BAEF/wQABQEFAgX/BAMFAgUBBQEFBAUDBf4EBQX8BAYF/AQFBQYFBwX8BAgFBwUGBQgFCQUHBQoFCQUIBQgFCwUKBQwFCgULBQsFDQUMBQ4FDAUNBQ0FDwUOBQ8FEAUOBRAFDwURBRIFEAURBRMFEAUSBRMFDAUOBQoFDAUTBRAFEwUOBRMFEgUUBQcFCQUUBRQFCgUTBQkFCgUUBRIFFQUUBRYFFAUVBRQFFgUHBRcFFgUVBRYFFwUYBRcFGQUYBRgFGQUaBRoFGwUYBfwEFgUYBfwEBwUWBfoE/AQYBRgFGwX6BPoEGwUcBR0FHAUbBRwFHQUeBR8FHgUdBRwF+AT6BBwF9wT4BB4FIAUcBSAF9wQcBSAFIQX3BCIFIQUgBSIFIwUhBSIFJAUjBSQFJQUjBSYFJQUkBSUFJgUnBSYFKAUnBSkFJwUoBSgFKgUpBSkFKgUrBSoFLAUrBSsFLAUtBSwFLgUtBS0FLgUvBS4FMAUvBS8FMAUxBTAFMgUxBTEFMgUzBTIFNAUzBTMFNAU1BTQFNgU1BTUFNgU3BTcFOAU1BTkFOAU3BTcFOgU5BTkFOgU7BToFPAU7BTsFPAU9BTwFPgU9BT0FPgU/BT8FQAU9BTQFMgVBBUIFQQUyBUEFQgVDBUQFQwVCBUMFRAVFBUYFRQVEBUYFRwVFBUcFRgVIBUkFSAVGBUoFSAVJBUkFSwVKBUgFSgVMBUwFTQVIBU0FRwVIBUcFTgVFBUUFTgVPBUUFTwVDBU4FUAVPBVEFRwVNBUcFUQVOBVIFTgVRBU4FUgVQBVIFUwVQBU8FUAVUBVAFVQVUBVAFUwVVBVMFVgVVBVcFSgVLBUsFWAVXBVkFSgVXBUwFSgVZBVoFVwVYBVoFWAVbBVoFWwVcBVwFWwVdBV4FWgVcBV8FWgVeBV8FVwVaBV8FWQVXBVUFVgVgBVYFYQVgBWAFYQViBWEFYwViBWIFYwVkBWIFZAVlBWYFYgVlBWAFYgVmBWMFZwVkBWQFaAVlBWQFaQVoBWoFaQVkBWQFZwVqBWgFaQVrBWkFagVrBWsFbAVoBW0FawVqBW4FawVtBWYFZQVvBW8FcAVmBXEFZgVwBXAFcgVxBVQFcQVyBXMFVAVyBU8FVAVzBXMFQwVPBWgFbAV0BXQFdQVoBXUFbwVlBWUFaAV1BW4FbQV2BXcFdgVtBXYFdwV4BXcFeQV4BXgFeQV6BXoFewV4BXsFegV8BXwFfQV7BX0FfAV+BX4FfwV9BX8FfgWABYAFgQV/BYEFgAWCBYIFgwWBBYMFggWEBYQFhQWDBYUFhAWGBYYFhwWFBYcFhgWIBYgFiQWHBYkFiAWKBYoFiwWJBYsFigWMBYwFjQWLBY0FjAWOBY4FjAWPBY4FjwWQBZAFjwWRBZAFkQWSBZMFkgWRBZIFkwWUBZUFlAWTBZQFlQWWBZcFlgWVBZgFlgWXBZcFmQWYBZgFmQWaBZsFmgWZBZwFmgWbBZwFmwWdBZwFnQWeBZ4FnwWcBaAFnwWeBZ4FoQWgBaAFogWfBaIFowWfBaQFnwWjBaQFnAWfBaMFpQWkBaYFnQWbBZsFpwWmBacFmwWZBagFpgWnBakFpgWoBaEFngWpBaYFqQWdBZ4FnQWpBakFqAWqBaoFqAWrBaoFqwWsBawFqwWtBa0FqwWuBa4FrwWtBa0FrwWwBbEFsAWvBbAFsQVqBWoFsQVtBbIFrgWrBasFqAWyBbAFagVnBWcFswWwBa0FsAWzBWMFswVnBbQFswVjBbUFtAVjBWMFYQW1BbYFtQVhBWEFVgW2BbcFtgVWBVYFUwW3BbgFtwVTBVMFUgW4BbkFuAVSBVIFUQW5BbkFUQW6BboFUQVNBbsFugVNBU0FTAW7BbwFuwVMBUwFWQW8Bb0FvAVZBVkFXwW9Bb0FXwVeBb4FvQVeBb8FvgVeBV4FwAW/BcAFXgXBBcAFwQXCBcMFwgXBBcEFxAXDBcIFxQXABcMFxAXGBcMFxgXHBcgFxwXGBccFyAXJBcoFyQXIBcgFywXKBcoFywXMBcoFzAXNBc4FzQXMBcwFzwXOBdAFzgXPBc8F0QXQBdIF0AXRBdEF0wXSBdIF0wXUBdQF0QXPBdMF0QXUBdIF1AXVBdQF1gXVBdYF1AXPBdUF1gXXBdcF1gXYBdcF2AXZBdoF2QXYBdkF2gXbBdwF2wXaBdsF3AXdBd4F3QXcBd4F3wXdBeAF3wXeBd8F4AXhBeIF4QXgBeAF4wXiBd4F4wXgBeIF4wXkBeQF3gXcBeQF4wXeBeIF5AXlBeYF5QXkBeQFHwXmBdoF2AXnBegF5wXYBekF5wXoBegF6gXpBeoF6wXpBeoF6AXMBcwF7AXqBewFzAXLBcsFXQXsBe0F7AVdBe0F6wXqBeoF7AXtBV0FWwXtBe4F7QVbBVsFWAXuBe8F7gVYBVgFSwXvBfAF7wVLBUsFSQXwBfAFSQXxBUYF8QVJBUQF8QVGBV0FywXIBV0FyAXGBV0FxgVcBVwFxgXEBcQFwQVcBcEFXgVcBfIF7gXvBe4F8gXzBe0F7gXzBfMF6wXtBfAF8QX0BfQF9QXwBfUF8gXvBe8F8AX1BesF8wUmBSYFJAXrBekF6wUkBSQF9gXpBfcF6QX2BecF6QX3BfMF8gUoBSgFJgXzBSoFKAXyBfIF9QUqBfUF9AUsBSwFKgX1BS4FLAX0BfQF+AUuBfgF9AXxBfEFRAX4BUIF+AVEBfgFQgUwBTAFLgX4BTIFMAVCBfYF+QX3BfYFIgX5BSAF+QUiBSIF9gUkBfkFIAUeBdwF+QUeBfcF+QXcBdoF9wXcBecF9wXaBdwFHgXkBeQFHgUfBfoF5gUfBR8FHQX6BfoFHQUbBRsFGgX6Bf0F/AX7BfsF/gX9BfsF/AX/Bf8FAAb7Bf8FAQYABgAGAQYCBgAGAgb7BQIGAQYDBgIGAwYEBQQF+wUCBgQF/gX7BQMFBAUDBgQFBAb+BQEFBAYEBf0F/gUFBgQGBQb+BQUGBAbsBAEF7AQEBuwE6wQFBuwEAQUABf0E7AQABekE7AT9BP0E+wTpBOcE6QT7BPsE+QTnBOUE5wT5BPkE9QTlBOUE9QTjBOEE4wT1BPAE4QT1BPAE4AThBPAE7QTgBAsEDQQABAAEDQQPBA8E/gMABBAE/gMPBP4DEAT9A/0DEAQSBPwD/QMSBPoD/AMSBBIEFAT6A/kD+gMUBBQEFgT5A/kDFgQZBPkDGQT2A4ADwQN+A8EDBgZ+A8EDwgMGBsIDBwYGBn4DBgZvAwYGcQNvAwYGBwZxAwcGdANxAwcGwgMxBS8FMQXCA8IDwAMvBS0FLwXAA8ADvwMtBSsFLQW/A78DvgMrBSkFKwW+A74DvQMpBScFKQW9A70DvAMnBSUFJwW8A7wDxAMlBSMFJQXEA8QD9AQjBSEFIwX0BPQE8wQhBfME9wQhBW4FCQYIBggGCQYKBgoGCwYIBm4FDAYJBg0GDAZuBXYFDQZuBQ4GDQZ2BXYFeAUOBnsFDgZ4BXsFDwYOBn0FDwZ7BX0FEAYPBhAGfQV/BRAGfwURBoEFEQZ/BYEFEgYRBoMFEgaBBYMFEwYSBoUFEwaDBYUFFAYTBocFFAaFBYcFFQYUBokFFQaHBYkFFgYVBhcGFgaJBYkFiwUXBhgGFwaLBYsFjQUYBhkGGAaNBY0FjgUZBhoGGQaOBY4FkAUaBpIFGgaQBRoGkgUbBpQFGwaSBZQFHAYbBh0GHAaUBZQFlgUdBh4GHQaWBZYFmAUeBh8GHgaYBZgFmgUfBh8GmgUgBiAGmgWcBZwFpAUgBqQFpQUgBqUFIQYgBiEGIgYgBiAGIgYfBiEGIwYiBiQGIQalBSQGpQWjBaMFJQYkBiQGJQYmBicGJgYlBiYGJwYoBigGKQYmBioGJwYlBisGKgYlBisGJQajBSoGLAYnBiwGKAYnBiYGLQYkBikGLQYmBi4GJAYtBiQGLgYhBi4GIwYhBi8GLgYtBiMGLgYvBi0GMAYvBjEGMAYtBi0GMgYxBjIGLQYpBjMGKAYsBikGKAYzBiwGNAYzBjQGNQYzBjYGMwY1BjYGNwYzBjcGOAYzBjMGOAYpBjIGKQY4BjcGOQY4BjgGOQYyBjoGOQY3BjkGOgY7BjsGPAY5BjwGMQYyBjIGOQY8Bj0GNgY1BjUGPgY9Bj8GPQY+Bj8GQAY9BkAGQQY9Bj0GQQY2BkEGNwY2Bj4GQgY/BkEGQAZDBkMGRAZBBjcGQQZEBkQGOgY3BkQGQwZFBkUGRgZEBkYGOwY6BkQGRgY6BkIGRwY/BkgGPwZHBkcGSQZIBkoGSAZJBkoGSwZIBksGTAZIBkgGTAY/BkwGQAY/BkkGTQZKBk4GSgZNBk8GSgZOBk8GSwZKBksGTwZQBlEGTAZLBkwGUQZABlEGQwZABlEGUgZDBlIGRQZDBlMGTQZJBkkGVAZTBlQGSQZHBlUGUwZUBlQGVgZVBlYGVAZXBlcGWAZWBlkGVgZYBlgGWgZZBlYGWQZbBlsGVQZWBloGWAZcBlwGWAZdBlwGXQZeBl4GXQZfBl0GYAZfBlgGVwZgBmAGXQZYBl8GYAZhBl4GXwZiBmIGXwZjBl8GYQZjBmIGYwZkBmQGYwZlBmMGZgZlBmMGYQZmBmUGZgZnBmQGZQZoBmgGZQZpBmUGZwZpBmgGaQZqBmoGawZoBmwGagZpBmkGbQZsBmkGZwZtBmsGagZuBm4GbwZrBmoGbAZwBnAGbgZqBnEGawZvBm8GcgZxBnMGcQZyBnQGcwZyBnMGdAZ1BnMGdQZ2BnYGdwZzBnEGcwZ3BnUGdAZ4BncGeQZxBmsGcQZ5BncGdgZ6BnoGewZ3BnsGegZ8Bn0GfAZ6BnwGfgZ7Bn8GewZ+BnkGdwZ/BnsGfwZ3BnwGfQaABn0GgQaABoAGgQaCBoIGgwaABoQGgAaDBn4GfAaEBnwGgAaEBoMGhQaEBoMGggaGBoUGgwaGBocGhgaCBoYGhwaIBokGiAaHBooGhgaIBoYGigaFBogGiwaKBogGjAaLBowGiAaJBn8GfgZiBmIGZAZ/BnkGfwZkBmQGaAZ5BnkGaAZrBoQGhQZcBlwGXgaEBl4GYgZ+Bn4GhAZeBooGiwZaBoUGigZaBloGXAaFBosGWQZaBlkGiwaMBowGWwZZBo8GjgaNBo0GPgWPBo4GjwYLBgsGCgaOBo0GPwU+BZAGjwY+BT4FPAWQBpEGkAY8BZAGkQZ1BW8FdQWRBm8FkQaSBnAFbwWSBpIGkwZwBXIFcAWTBpMGlAZyBXMFcgWUBpQGQQVzBUMFcwVBBXUFdAWQBkEFlAY0BZQGkwY2BTYFNAWUBpMGkgY3BTcFNgWTBpIGkQY6BToFNwWSBjwFOgWRBnQFCwaPBo8GkAZ0BQsGdAVsBWwFCAYLBmwFawUIBmsFbgUIBpYGYQOVBmIDlQZhA1oDYQOWBpYGWwNaA5YGlQaXBpgGlwaVBpcGmQaWBlsDlgaZBpUGYgOaBpoGmAaVBpsGmgZiA2IDYwObBpsGYwN7A3sDYwNlA5kGnAZbA5wGnQZbA50GXQNbA10DnQaeBp4GnwZdA1wDXQOfBqAGXAOfBlgDXAOgBqAGVwNYA6EGngadBp0GnAahBpkGoQacBqEGmQaiBpcGogaZBqIGlwajBqQGowaXBpcGmAakBqQGmAaaBpoGpQakBqYGpQaaBpsGpgaaBqYGmwanBpsGewOnBqcGewN8A3sDZQNnA70EUAROBMAEUAS9BMAEVARQBMAEfwNUBH8DcANUBKgGwAXFBagGvwXABakGvwWoBr8FqQaqBqoGqQarBqsGrAaqBq0GqgasBq0GrAauBqwGrwauBrAGrAarBqwGsAavBqoGrQa+Bb4FvwWqBrEGvgWtBrIGvgWxBrIGvQW+BbMGsgaxBrMGsQa0BrwFvQWyBrwFsgazBrsFvAWzBrMGtQa7BboFuwW1BrUGtga6BbYGuQW6BbcGuQW2BrgFuQW3BrcGuAa4BbcFuAW4BrgGuQa3BbYFtwW5BrkGuga2BbUFtgW6BroGuwa1BbQFtQW7BrsGvAa0BbwGvQa0BbQFvQazBbMFvQatBbcGtga+Br8Gvga2BrYGtQa/BrkGuAbABsEGwAa4Br4GwQa3BrgGtwbBBr8GtQbCBsMGvwbCBsMGwgbEBsQGxQbDBqwFvQa8Bq0FvQasBcYGvga/Br4GxgbBBscGwAbBBscGwQbGBsgGwAbHBsAGyAa5BroGuQbIBsgGyQa6BrsGugbJBskGyga7BrwGuwbKBrwGywasBcoGywa8BscGzAbIBswGyQbIBsoGyQbMBswGzQbKBs0GrAXLBs0GywbKBqwFzQaqBcwGxwbOBs4GzwbMBtAGzQbMBswGzwbQBs0G0QaqBdAG0QbNBtEGqQWqBc8GzgbSBtMG0gbOBtMG1AbSBtUG1AbTBtMG1gbVBtcG1QbWBtYG2AbXBtkG1AbVBtUG2gbZBtcG2gbVBtsG2QbaBtwG2QbbBtsG3QbcBtQG2QbeBt4G2QbcBtwG3wbeBtoG1wbgBuAG1wbYBtoG4AbhBuEG4AbiBuMG4gbgBtgG4wbgBuQG1AbeBt4G5QbkBuUG3gbfBuYG5AblBuQG5gbnBucG0gbkBuYG6AbnBuUG6QbmBugG5gbpBukG6gboBukG5QbrBt8G6wblBusG7AbpBuoG6QbsBuwG7QbqBtQG5AbSBu0GoAXqBu0GogWgBeoGoQXoBuoGoAWhBW8G7AbrBnIGbwbrBusG3wZyBnQGcgbfBt8G3AZ0BngGdAbcBtwG3QZ4Bm8GbgbsBu0G7AZuBm4GcAbtBqIF7QZwBnAGKwaiBXAGbAYrBmwGKgYrBioGbAZtBm0GLAYqBm0GNAYsBmcGNAZtBmcGNQY0BmYGNQZnBmYGPgY1BmEGPgZmBj4GYQZgBmAGQgY+BkIGYAZXBlcGRwZCBkcGVwZUBqMFogUrBvAG7wbuBu4G8QbwBu8G8AbyBvIG8wbvBvQG8wbyBvIG9Qb0Bu4GxgbxBsYG9gbxBvEG9gb3BvcG+AbxBvAG8Qb4BsYGvwb2BvgG9wb5BvkG+gb4BvUG8gb6BvoG8gbwBvAG+Ab6BvoG+Qb7BvsG/Ab6BvoG/Ab1BvQG4gbzBuMG8wbiBvMG4wbYBtgG7wbzBu8G2AbWBtYG7gbvBv0GxgbuBv0G7gbWBscGxgb9Bv0GzgbHBtYG0wb9Bs4G/QbTBv4G/Ab7BvsG/wb+BvwG/gYAB/wGAAf1BvUGAAcBBwEH9Ab1BvQGAgfiBvQGAQcCB+IGAgcDB+IGAwfhBgMH2gbhBgQH/wb7BgQHBQf/BgYHBAf7BvsG+QYGBwYH+Qb3BvcGxQYGB8UG9wb2BvYGwwbFBvYGvwbDBgcHBgfFBsUGxAYHBwcHxAYIBwkHBwcIBwcHCQcKBwoHCQcLBwsHDAcKBw0HCgcMBwwHDgcNBw0HDgcPBw8HEAcNBxAHBwcKBwoHDQcQBwsHEQcMBxIHDAcRBxMHDAcSBwwHEwcOBxQHDgcTBxQHDwcOBwcHEAcGBwYHEAcPBw8HBAcGBwUHBAcPBw8HFAcFBxUHEQcLBwsHFgcVBxUHFgcXBxcHFgcYBxgHGQcXBxkHGAcaBxoHGwcZBxUHFwccBxoHtAYbB7QGsQYbBxsHsQatBhsHrgYZB64GGwetBhkHrgavBq8GFwcZBxwHFwevBq8GsAYcBwkHGAcWBwsHCQcWBwgHGAcJBxgHCAcaB7QGGgfEBhoHCAfEBsIGtAbEBsIGswa0BsIGtQazBrIFqAUdB6cFHQeoBR4HHQenBacFmQUeBx4HmQWXBZcFlQUeBx0HHgcfBx8HsgUdB7IFHwcgByAHrgWyBSEHrgUgB64FIQciB68FrgUiByIHIwevBSIHfgUjB34FfAUjB3wFegUjByMHegUkB3oFeQUkByQHeQV3Ba8FIwexBSMHJAexBbEFJAd3BXcFbQWxBYAFIgchB4AFfgUiB4IFgAUhByEHhAWCBYYFhAUhByEHiAWGBYgFIQcgByAHigWIBSAHjAWKBSAHjwWMBY8FIAcfBx8HkQWPBR8HkwWRBZMFHwceB5MFHgeVBc8F6AXWBegFzwXMBdgF1gXoBTEFMwUHBnQDBwYzBTMFNQV0A3QDNQU4BTgFcwN0AzgFdgNzAzgFOQV2A3gDdgM5BTkFOwV4A3oDeAM7BTsFPQV6A30DegM9BT0FQAV9A9IG5wbPBtAGzwbnBucG6AbQBugGoQXQBtEG0AahBakF0QahBREADwC6AQ8AvAG6AQ0AvAEPALwBDQC+AQwAvgENAAwAwAG+AS8EtAQtBLQEtQQtBC0EtQQrBCUHUgZRBiUHUQZLBksGUAYlBygHJwcmByYHKQcoByoHKQcmByoHKwcpBysHKgcsBywHLQcrBy0HLAcuBy4HLwctBy8HLgcwBzAHMQcvBzIHMQcwBzMHMgcwBzQHMgczBzQHMwc1BzYHNAc1BzYHNQc3BzgHNgc3BzcHOQc4BzkHOgc4BzoHOQc7BzsHPAc6BzsHPQc8Bz4HMAcuBzAHPgc/Bz8HMwcwBzMHPwdAB0AHNQczBzcHNQdAB0EHNwdABzcHQQc5B0IHPQc7B0MHOAc6BzoHRAdDB0QHOgc8BzgHQwdFB0UHNgc4BzYHRQc0B0YHNAdFBzQHRgcyB0cHMgdGBzIHRwcxB0gHMQdHBzEHSAcvB0kHLwdIBy8HSQctB0oHLQdJBysHLQdKB0sHKwdKBysHSwcpB0wHKQdLBykHTAcoB00HKAdMBycHKAdNB00HTgcnB08HJwdOB04HUAdPBycHTwdRB1EHJgcnByYHUQdSB1IHKgcmByoHUgdTB1MHLAcqBywHUwdUB1QHLgcsBy4HVAc+B08HUAdVB1UHVgdPB1cHVgdVB1cHWAdWB1kHWAdXB1oHWAdZB1kHWwdaB1wHWgdbB10HXAdbB14HXAddB10HXwdeB2AHXgdfB2EHYAdfB2AHYQdiB2IHYwdgB2MHYgdkB2QHZQdjB2YHZQdkB2cHZgdkB2YHZwdoB2kHaAdnB2kHagdoB2oHaQdrB2sHaQdsB2cHbQdpB2wHaQdtB24HbQdnB28HbgdnB2cHZAdvB28HZAdiB24HbwdwB3AHbwdxB2IHcQdvB3EHcgdwB3MHcgdxB3EHdAdzB3UHcwd0B3QHdgd1B3cHdQd2B3YHeAd3B3cHeAd5B3oHeQd4B3sHeQd6B3wHewd6B30Hewd8B3kHewd9B3wHfgd9B38HeQd9B3kHfwd3B4AHcAdyB3IHgQeAB4EHcgdzB4IHdwd/B3UHdweCB4MHdQeCB3MHdQeDB4QHcweDB3MHhAeBB3YHXwd4B2EHXwd2B3YHdAdhB2EHdAdxB3EHYgdhB4UHfgd8B34Hhgd9B4UHhgd+B4UHhweGB4cHhQdXB4UHWQdXB3wHWQeFB1sHWQd8B3wHegdbB1sHegddB3gHXwddB3gHXQd6B1cHiAeHB4kHiAdXB4kHVwdVB4oHiQdVB1UHUAeKB4oHUAdOB4oHTgeLB00HiwdOB4sHTQdMB0wHjAeLB4wHTAdLB0sHjQeMB44HjQdLB0sHSgeOB48HjgdKB0oHSQePB5AHjwdJB0kHSAeQB5AHSAdHB0cHkQeQB5IHkQdHB0cHRgeSB5MHkgdGB0YHRQeTB5QHkwdFB0UHQweUB5QHQwdEB0QHlQeUB5UHRAeWBzwHlgdEB5YHPAc9Bz0HlweWB5cHPQdCB0IHmAeXB5gHQgeZBzsHmQdCBzsHmgeZB5sHmQeaB5kHmweYB5oHnAebB5wHmgedB50HngecB54HnQdqB2oHaweeB2oHnQefB58HaAdqB2gHnwegB2gHoAdmB2YHoAehB6EHZQdmB2UHoQdjB6EHogdjB2MHogejB6MHYAdjB2AHowdeB6MHpAdeB1wHXgekB6QHpQdcB1wHpQdaB6YHWgelB1gHWgemB6YHVgdYB08HVgemB6YHUQdPB1EHpgelB6UHUgdRB6QHUgelB1MHUgekB6MHUwekB1QHUwejB6IHVAejBz4HVAeiBz8HPgeiB6IHoQc/B0AHPwehB6EHoAdAB0EHQAegB6AHnwdBBzkHQQefB50HOQefBzkHnQeaBzsHOQeaB3AHgAenB6cHbgdwB24HpweoB6gHbQduB2wHbQeoB6kHbAeoB2wHqQeqB6oHawdsB2sHqgerB6sHngdrB5wHngerB6sHrAecB5wHrAebB60HmwesB60HmAebB5gHrQeuB64HlweYB5cHrgevB68HlgeXB5YHrweVB6gHsAepB7AHqAenB6cHsQewB7EHpweyB4AHsgenB7IHgAezB4EHsweAB7QHsweBB4EHhAe0B7QHhAeDB4MHtQe0B7UHgweCB4IHtge1B7YHgge3B4IHfwe3B7cHfwe4B38HfQe4B30Hhge4B7sHuge5B7wHuge7B7wHuwe9B7wHvQe+B78Hvge9B70HwAe/B8EHwAe9B70HwgfBB8IHvQfDB8MHvQfEB8QHxQfDB8UHxAfGB8YHxwfFB8YHyAfHB8gHxgfJB8oHyAfJB8kHywfKB8wHygfLB8wHywfNB80HywfOB84HzwfNB88HzgfQB9EH0AfOB9EHzgfSB9MH0QfSB9QH0wfSB9QH1QfTB9YH0wfVB9UH1wfWB9cH2AfWB9sH2gfZB9kH3AfbB9sH3AfdB94H3QfcB98H3QfeB94H4AffB+EH3wfgB+AH4gfhB+MH4QfiB+IH5AfjB+UH4wfkB+UH5gfjB+UH5wfmB+YH5wfoB+cH6QfoB+gH6QfqB+oH6QfrB+wH6gfrB+sH7QfsB+0H7gfsB+0H7wfuB+4H7wfwB+EH4wfxB/EH8gfhB98H4QfyB/IH8wffB90H3wfzB/MH9AfdB9sH3Qf0B/QH9QfbB9oH2wf1B/UH9gfaB/cH2gf2B9oH9wf4B/gH2QfaB/YH+Qf3B9kH+Af6B/oH3AfZB9wH+gf7B/sH3gfcB94H+wf8B/wH4AfeB+AH/Af9B/0H4gfgB+IH/Qf+B/4H5AfiB+QH/gf/B/8H5QfkB+UH/wcACAAI5wflB+cHAAgBCAEI6QfnB+sH6QcBCAEIAgjrB+0H6wcCCAIIAwjtB+8H7QcDCAMIBAjvB/AH7wcECAQIBQjwBwYI8AcFCPAHBgjuBwUIBwgGCO4HBggICAYIBwgICAkI7gcICAkICAgKCAcICggICAoICwgJCAwICQgLCAsIDQgMCAwIDQgOCA0IDwgOCBAIDggPCA4IEAgRCA8IEggQCBMIEQgQCBMIFAgRCBQIEwgVCBUIFggUCBcIFggVCBUIGAgXCBkIFwgYCBgIGggZCBkIGggbCBkIGwgcCBwIGwgdCB4IHAgdCB4IHQgfCB4IHwggCB8IIQggCCIIIAghCCEIIwgiCCMIIQgkCBgIFQglCBUIEwglCCYIJQgTCCcIJggTCCgIJQgmCCkIJQgoCCgIKggpCCkIKggrCCsILAgpCCwIKwgtCC4ILAgtCC4ILQgvCC8IMAguCDAILwgxCDAIMQgyCDEIMwgyCDIIMwg0CDQIMwg1CDUIMwgxCDUINgg0CDEINwg1CDcIMQgvCCoIKAg4CDgIOQgqCC8IOgg3CDoILwgtCC0IOwg6CDsILQgrCCsIPAg7CDkIPAgrCCsIKgg5CD0IOAgoCCgIJgg9CD4IPQgmCCYIJwg+CBIIPggnCCcIEAgSCBAIJwgTCD4IEgg/CEAIPwgSCBIIDwhACEEIQAgPCA8IDQhBCAsIQQgNCEEICwhCCAoIQggLCEIICghDCAcIQwgKCEQIQwgHCAcIBQhECEUIRAgFCAUIBAhFCEYIRQgECAQIAwhGCEcIRggDCAMIAghHCAIIAQhHCEcIAQhICAEIAAhICEgIAAhJCAAI/wdJCEkI/wdKCEsISgj/B/8H/gdLCP4H/QdLCEsI/QdMCP0H/AdMCEwI/AdNCPsHTQj8B00I+wdOCE8ITgj7B/sH+gdPCFAITwj6B/oH+AdQCPcHUAj4B/cHUQhQCPkHUQj3B1EI+QdSCFII+Qf2B/YHUwhSCCMIUghTCFMIIggjCCIIUwhUCFQIUwj2B1QIIAgiCFUIIAhUCFUIHgggCFYIHghVCFYIHAgeCFcIHAhWCFcIGQgcCBkIVwgXCFgIFwhXCBcIWAhZCFkIFggXCBYIWQgUCFoIFAhZCFoIEQgUCFsIEQhaCA4IEQhbCFsIDAgOCFYIVQj0B/UH9AdVCFUIVAj1B/YH9QdUCFwIWQhYCFgI8QdcCFwI8QfjB+MH5gdcCF0IXAjmB+YH6AddCOoHXQjoB+oHXghdCF4I6gfsB1kIXAhdCF0IWghZCFoIXQheCF4IWwhaCFsIXgjsB+wHDAhbCOwHCQgMCOwH7gcJCPIH8QdYCFgIVwjyB/MH8gdXCFcIVgjzB/QH8wdWCCUIKQgYCBgIKQgaCCwIGggpCBoILAguCC4IGwgaCBsILggwCBsIMAgdCB0IMAgyCB0IMggfCB8IMgg0CDQIIQgfCCQIIQg0CDQINggkCF8IJAg2CF8INgg1CF8INQhgCGEIJAhfCCMIJAhhCGEIYggjCGIIYwgjCCMIYwhSCFIIYwhRCDcIYAg1CGAINwhkCDoIZAg3CGQIOghlCGYIZQg6CDoIOwhmCGcIZgg7CDsIPAhnCDkIZwg8CGcIOQhoCGgIOQg4CDgIaQhoCD0IaQg4CGkIPQhqCGsIagg9CD0IPghrCD8Iawg+CG4IbQhsCG0IbghvCHAIbQhvCHAIbwhxCHAIcQhyCHIIcwhwCHAIcwh0CHQIdQhwCHAIdQh2CHcIcAh2CHYIeAh3CHkIdwh4CHgIegh5CHkIegh7CHsIfAh5CHwIewh9CH0Ifgh8CH0Ifwh+CH4IfwiACH4IgAiBCIEIgAiCCIEIggiDCIMIhAiBCIQIhQiBCIUIhAiGCIYIhwiFCIgIhwiGCIYIiQiICIoIiAiJCIkIiwiKCFQFVQVxBVUFYAVxBXEFYAVmBQ==");var ql=Uint8Array.fromBase64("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8TRxP5KFCT+Ebm8/0isLP6Kgaj8bIwk/8AtsP1wrCz+1Qm0/QvcLPwAAAQACAAMABAACAAMABQAEAAYABwAIAAgABwAJAAoACwAJAAwACwAKAA0ACwAMAAkACwANAAgACQANAA4ACAANAA4ADwAIABAADgARABIAEAARAA4ABAAPABAAAAAOAAQADgAAAA4ADQARAAwAEQANABMAEQAMABMAEgARAAQABQAPAA8ABQAIABQAAQAAABUAFAAAABQAFQAWABcAGAAZABcAGQAaABsAFwAaABwAHQAeAB8AIAAeACAAHwAhAB8AHgAdAB8AEgAiACIAIQAfAB8AHQAQABAAEgAfACIAEgATAB0AFQAQAB0AGgAVABwAGgAdABkAFgAaABoAFgAVAAIABAAAABUAAAAQAAwAIgATACMAIQAiACAAIQAjACQAHAAeACQAHgAgACMAJQAgABwAJgAaABoAJgAnACcAKAAaABoAKAAbACkAKAAqACkAKgArACgALAAbACoALQAuAC4ALwAqADAALgAxAC4ALQAxADIAMQAtADIALQAzAC0AKgAoACgAJwAtADQAJwAmADUAJgAcADUAHAAkACAANgAkADcAJQA4ADkAJAA2ADkAOgAkADoAOwA8ADkAPQA6AD4APwBAAD8APgBBAD8AQgBAAEMAQABCAEQANwBDADoAPQBFAEUARgA6ADoARgA7AEcASABJAEkASgBLAEwAMwBLAE0ASQA0ADQAPABNADwANAA1AE4ATQA8ADsATgA8ADoAPAA1ADoANQAkACAATwA2AE8AIAAlACUANwBPADUANAAmADQASQBLADQASwAzADMAJwA0ACcAMwAtAC8AKwAqAAYACAAFAAUAUAAGAAMAUAAFAFAAUQBSAFIAUQBTAFMAVABSAFQAUwBVAFQAVQBWAFYACgBUAFYAVwAKAAwAVwBYAFkAIgBYAFoAWQBYAFoAWwBZAFwAOABbAF0APgBcAF4AXwBdAGAAPgBdAF0AXwBgAGEAYABfAGEAXwBiAGMAZABlAGQAYwBfAGQAZgBlAF8AXgBkAF0AXABbAF0AWwBaAF4AXQBaAFoAZwBeAFoAWABXAFoAVwBnAFcAVgBnAGcAVgBoAGcAaABpAFYAVQBoAGoAZwBpAGcAagBeAGsAXgBqAF4AawBkAGUAbABjAG0AXwBjAF8AbQBiAFgAIgAMAAoACQBUAAcAVAAJAFIAVAAHAFIABwAGAFIABgBQAAwACgBXAG4APgBgAEAAXAA+AEAAQwBcAFwAQwA4ADgAQwA3AEEAPgBuAEEAbwA/AHAAPwBvAHEAcgBzAHQAdQB2AHQAdwB1AHgAdQB3AHgAdwB5AHgAeQB6AHoAewB8AHgAegB9AEIAfQBEAEQAQwBCAH4ATwA3AH8ANgBPAH8AOQA2ADkAfwA9AEUAPQCAAH4ANwBEAIEATwB+AH0AegBEAIEAfwBPAIIAgwB/AIQAhQB/AH8AgwCEAIYAhQCEAIQAgwCGAIcAgwCCAIcAggCIAIgAiQCHAIkAiACKAIoAiACBAIsAigCBAIwAiwCBAIwAgQB+AH4AjQCMAI0AfgBEAEQAfACNAI4AjwCMAIwAkACOAJAAkQCOAJIAkQCQAJAAkwCSAI0AlACQAI0AfACUAJAAlACVAJYAlQCUAJUAlwCQAJYAmACVAJAAlwCTAJkAmgCYAJoAmQCbAJsAmQCcAJYAnQCZAJ0AlgCeAJ4AnwCdAKAAnQCfAKEAoACfAJ4AewCfAKEAnwCiAJQAfAB7AJ4AlAB7AJYAlACeAJYAmQCYAJAAjACNAJ8AewB6AHoAowCfAKIAnwCjAHkAowB6AHQAdgCkAKQAdgBxAHEApQCkAKUAcQBzAHMAcgCmAHAApgByAKYAcACnAKcAcABvAKgAqQCqAKoAqQCrAKwArQCqAK4ArwCwAK4AsQCyALEAswCyALQAswCxAKwAswC0ALQAtQCsALYAtwC4ALgAuQC2ALYAugC7ALYAvAC3ALYAuwC9AL0AvAC2AL4AtwC8ALwAvwC+AL0AwAC8AL0AwQDAAL4AwgC3AMIAuAC3ALgAwgDDAMQAxQC4ALgAxQC5AMUAxgC5ALkAxgC6ALoAxgDHAMQAuADIAMMAyAC4AMkAygDDAMkAywDKAMwAvgDNAL4AzgDNAM4AvgC/AMIAvgDMAMwAyQDCAMkAwwDCAM8AvwC8ANAAzwC8AM8A0ADRANEA0gDPAL8AzwDTANIA0wDPANEA0ADUANEA1ADVANYA1QDUANcA1gDUANQAwADXANAAwADUANYA1wDYANkA2gDRANEA1QDZANEA2wDSANsA0QDaANoA3ADbAN0A2wDcAN4A3wDcAN4A4ADfAOEA4ADeAOEA4gDgAOIA4wDgAMEA5ADlAOYA5QDkAOUA5gDnAOYArwDnAOQArwDmAOQAsACvAK8AsgDnAK8ArgCyAOcAsgCzALMA6ADnAOcA6QDlAOcA6ADpAOgA4gDpAOIA6ADqAOoA4wDiAOgA6wDqAOwA6wDoALMArADsAOgAswDsAKwAqgDsAKoAqwDsACIAWQAjAFsAIwBZAFsAOAAjADgAJQAjAGAAYQBuAO0ARgBFAO0ARQCAAIAA7gDtAO8A8ADuAIUA7gCAAO4AhQDvAIUAgAA9AD0AfwCFAO8AhQCGAIYA8QDvAIcAhgCDAO8A8QDwAEIAPwBwAEIAcgB9AHAAcgBCAH0AcgBxAHEAdgB9AH0AdgB1AHgAfQB1AJ0AoADyAJ0A8gCcAJkAnQCcAI8AiwCMAEcASQBNAH8AiACCAIgAfwCBAHwARAB6ANMA8wD0APQAzgDTAPMA2wDdAPMA0gDbANIA8wDTAM4AvwDTANAAvADAAOQAwQC9AL0AuwDkAOQAuwC6ALoAtgC5AMEA5QDAANcAwADlANcA6QDiANcA4gDYAOEA2ADiAOEA1QDYAOEA2QDVANkA4QDeANkA3gDaANwA2gDeAOUA6QDXAMoA9QDDAPYA9wD4APYA+AD5APUA+gD3APUA9wDDAPsAyADDAMMA9wD7APcA9gD7APwA+wD2APYA/QD8APwA/gD/APsA/AD/AP8AAAH7APsAAAEBAQEByAD7AMUAAgHGAMYAAwHHAMcABAGwAAIBBQEDAQYBAgEHAQcBCAEJAQQBCgELAQwBDQEOAQ8BDAEQAREBEgETARQBFQEWARUBFAEXARgBFwEUARkBFwEYARoBGwEcAR0BHAEbAR0BGAEcARwBHgEKAQoBHgEOAQwBDgEeAQYBHwECASABIQEHASABBwEJASIBIwEkASUBJgEiAQEBJwElASgBIgEpASkBCAEoAQgBKQEqAQgBKgEJAQgBBwHEAMQAKAEIAcUAxAAHAQcBAgHFAMQAyAAoASIBKAElAQMBxgACASgByAABASUBKAEBAfYA+QD9ANUA1gDYALoAxwDkAOQAxwCwAA8BKwEMARABLAEPASwBEAEtARIBLQEQAREBLQESARMBLgERAS8BLgETARMBFgEvARUBLwEWARkBGAEdATABHQEbATABGwExATEBMgEzATEBMwEwATABMwE0ATUBMwEyATMBNQE2ATcBNAEzATYBNwEzATgBNQE5AToBOAE5ATYBNQE4ATsBNwE2ATwBOQE9AT4BPAE9ATwBPgE/AT4BPQFAAUABPQFBAT0BMgFBAUIBQwFBAUEBMgFCAUMBRAFFAUYBQQFFAUMBRQFBAUYBRwFBAUcBQAFBAUcBPgFAAbEAtQC0ALEArgAOAQsBDgGuAA4BDQGxAAMBBAHHAAQBCwGwAK4AsAALAQ0BKwG1ALUAsQANAQ0BDAErAaoArQBIAUgBSQGqAEkBqACqACABSgEhAQYBBwEhAQYBIQFLAQUBAgEfAQUBTAEDAQQBAwFMAUsBTQEGAQ4BCwEKAUwBCgEEARoBCgFMAQoBGgEcAU4BTwEFAVABUQFOAU4BUgFPAVMBTwFUAVIBTgFVAVUBTgFWAVEBVgFOAQUBTwFTAUwBBQFTARoBTAFTAVMBQgEaAUQBQwFTAVMBVAFEAUIBUwFDAUIBGwEaAUIBMQEbAUIBMgExAT0BNQEyATUBPQE5AVcBUQFQAVABWAFXAVYBUQFXAVcBWQFWAVABHwFYAVcBWAFaAVkBVwFaAVoBWAFZAQUBHwFQAQUBUAFOAVsBXAFZAVkBWAFbAVgBTQFbAVgBBgFNAVgBHwEGAU0BSwFdAV0BXgFbAVsBTQFdAV4BXAFbAUoBXQFLAUsBIQFKARgBHgEcAV8BEAEMAR4BXwEMARIBXwEeARIBEAFfARMBEgEeAR4BFgETAR4BFAEWARQBHgEYASIBJAEpAWABOwE2AWABNgE4AWEBYgFjAWIBYQFkAWUBYgFkAWQBZgFlAWMBZwFhAWcBaAFhAWkBYQFoAWkBagFhAWoBawFsAWsBagFpAWkBbQFrAW4BbQFpAWgBbgFpAWcBbwFwAXEBbwFnAXEBZwFyAWMBcgFnAWMBcwFyAXMBYwFiAXQBcwFiAXUBdAFiAXUBYgFlAWUBdgF1AXcBdgFlAXgBZgFsAWQBagFsAWoBZAFhAWQBbAFmAXkBbAFrAXgBbAF5AXoBZgF4AXoBZQFmAWUBegF3AWsBewF5AXsBawF8AXwBawFtAW0BbgF9AX0BbgFoAWgBfgF9AX4BaAFwAWgBZwFwAX8BgAGBAYABfwGCAX8BgwGCAX8BhAGDAYQBfwGFAYUBhgGEAYYBhQGHAYcBiAGGAYcBiQGIAYoBiQGHAYcBiwGKAYwBigGLAYsBjQGMAY4BjQGLAY8BjgGLAY8BkAGOAZEBjgGQAZIBkwGUAZUBlAGTAZMBlgGVAZUBlgGXAZQBmAGSAZkBlwGaAZQBmwGcAZQBnAGdAZ0BmAGUAZwBmwGeAZ4BnwGcAZwBnwGgAZwBoAGdAZkBngGbAZ4BmQGhAZoBoQGZAZoBlwGiAZcBlgGiAaMBogGWAaMBlgGkAaUBpAGWAZYBkwGlAaUBkwGmAaYBkwGnAZMBkgGnAagBpwGSAZgBqAGSAZgBqQGoAZUBmwGUAZkBmwGVAZUBlwGZAaoBmAGrAaoBqQGYAZ0BqwGYAasBnQGsAa0BrAGdAZ0BoAGtAZ8BrQGgAZ4BrgGfAa4BngGvAaEBrwGeAbABsQGyAbEBsAGzAbMBtAGxAbQBtQGxAbYBsQG1AbUBtwG2AbgBtgG3AbcBuQG4AbgBuQG6AbgBugG7AbsBvAG4AbsBvQG8AbwBvQG+AbwBvgG/Ab8BwAG8AcEBwAG/Ab8BwgHBAQ==");function Jp(i,t){let e=matchMedia("(prefers-reduced-motion:reduce)").matches,n=new js({canvas:i,alpha:!0,premultipliedAlpha:!0,antialias:!0,powerPreference:"high-performance"});n.outputColorSpace=Pe,n.toneMapping=io,n.toneMappingExposure=1.12;let s=new ns,r=new Le,a=new Le,o=new ir,l=1.3,c=14,u=document.querySelector("#world img"),d=B=>document.getElementById(B),f={l:{u:"land.webp",t:.4,b:-.26,w:.58665},t:{u:"tall.webp",t:.7,b:-.3,w:.2799}},p,g,x=1,m=1,h={l:-1,r:1,t:1,b:-1},E=0,w=B=>{E|=B,Bt()},M={uL:{value:-1},uA:{value:.01},uT:{value:0},uS:{value:new ne(1,1)},uM:{value:0},uG:{value:0}},z=`uniform float uL,uA,uT,uM,uG;uniform vec2 uS;float ln(float x){return uL+uA*(.6*sin(x*4.6+uT*1.3)+.3*sin(x*10.7-uT*2.1)+.12*sin(x*25.+uT*3.4));}
`,T={ph:{value:0},am:{value:.05},cv:{value:0}},R=(B,J)=>(B.onBeforeCompile=ot=>{Object.assign(ot.uniforms,T,M),J||(ot.fragmentShader="varying float vWy;"+z+ot.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float lnD=uM>.5?ln(gl_FragCoord.x/uS.y)-gl_FragCoord.y/uS.y:-1.;if(uM>.5&&vWy<0.&&lnD<0.)discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(lnD>0.){float k=smoothstep(0.,.03,lnD);gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.72,.84,1.12)+vec3(.02,.05,.13),k);}`)),ot.vertexShader=`uniform float ph,am,cv;${J?"attribute float ap;":"varying float vWy;"}
`+ot.vertexShader.replace("#include <beginnormal_vertex>",`float fs=.5+position.z; float fw=fs*5.4-ph${J?"*1.5-ap":""}; float fa=am*(.10+1.15*fs*fs); float dx=fa*cos(fw)*5.4+am*2.3*fs*sin(fw)+cv*2.*fs; vec3 objectNormal=normalize(vec3(normal.x,normal.y,normal.z-normal.x*dx));
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif`).replace("#include <begin_vertex>","vec3 transformed=position; transformed.x+=fa*sin(fw)+cv*fs*fs;"+(J?"":"vWy=(modelMatrix*vec4(transformed,1.)).y;"))},B),L=B=>{let J=B.buffer.slice(B.byteOffset,B.byteOffset+B.byteLength),ot=new DataView(J),yt=ot.getUint32(0,!0),Wt=ot.getUint32(4,!0),mt=new He,et=8;for(let[se,Et]of[["position",3],["normal",3],["uv",2]])mt.setAttribute(se,new De(new Float32Array(J.slice(et,et+yt*Et*4)),Et)),et+=yt*Et*4;return mt.setIndex(new De(new Uint16Array(J.slice(et,et+Wt*2)),1)),mt},S=(B,J,ot)=>{let yt=o.load(B,ot?()=>w(ot):Bt,void 0,ot?()=>w(ot):void 0);return J&&(yt.colorSpace=Pe),yt.flipY=!1,yt.anisotropy=8,yt},y=new on,C=new on;C.rotation.order="YXZ",y.add(C),s.add(y);{let B=S("fish-r.webp"),J=R(new er({map:S("fish-c.webp",1,4),normalMap:S("fish-n.webp"),normalScale:new ne(1.1,1.1),roughnessMap:B,metalnessMap:B,roughness:1,metalness:1,iridescence:.55,iridescenceIOR:1.35,side:2})),ot=new me(L(Xl),J);ot.rotation.y=Math.PI,ot.frustumCulled=!1,C.add(ot)}let X=34,G=[],q=L(ql),Q=new Qs(q,R(new ss({map:S("fish-s.webp",1),roughness:.42,metalness:.25,color:"#c3ccff",side:2}),!0),X);Q.instanceMatrix.setUsage(Fl),Q.frustumCulled=!1;{let B=new Float32Array(X);for(let J=0;J<X;J++)B[J]=J*1.7,G.push({x:J*.7549%1,y:J*.5698%1-.5,z:J*.377%1,s:.7+.6*(J*.53%1)});q.setAttribute("ap",new Di(B,1))}s.add(Q);let H=new Ze(4,4),it=new Ze(4,4),V=new Ze(4,4,{depthBuffer:!1}),ht=new ns,pt="vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}",Rt="vec3 en(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031)),vec3(1./2.4))-.055,step(.0031308,c));}",Mt={m:{value:null},r:{value:H.texture},d:{value:it.texture},sk:{value:0},f:{value:[0,0,0,0]},p:{value:[1,1,1]},t:{value:0},w:{value:new U(0,14,0)},s:{value:new ne(1,1)},fo:{value:new U(0,0,9)},wl:{value:0},hz:{value:.4},dp:{value:.3}},ae={value:null},Y=new me(new pn(2,2),new Me({uniforms:Mt,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Qe,vertexShader:"varying vec2 v;uniform float hz;void main(){v=vec2(uv.x,uv.y*hz);gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D m,r,d;uniform float f[4];uniform float p[3];uniform float t,wl,sk;uniform vec3 w,fo;varying vec2 v;${pt}${Rt}
    void main(){ vec4 O=vec4(0.); vec2 a=vec2(mix(f[0],f[1],v.x),mix(f[2],f[3],v.y));
      if(a.y<-.003){ float z=${l.toFixed(2)}/-a.y; vec2 q=vec2(a.x*z,z); float wt=smoothstep(.003,.022,-a.y); float n=ns(vec2(q.x*.9,q.y*2.6-t*.55))+.6*ns(vec2(q.x*2.3+t*.2,q.y*6.-t*.9)); float n2=ns(vec2(q.x*1.7+9.,q.y*3.4-t*.7));
        float e=distance(q,w.xy), rg=(sin(e*5.5-w.z*11.)*exp(-pow(e-w.z*2.,2.)*.55)*exp(-w.z*.55)*1.5*step(.001,w.z)+sin(e*7.-t*6.)*exp(-e*.8)*.55*fo.x);
        vec2 d2=vec2(n*.010+rg*.020,n2*.014+rg*.030)*wt, b=a+d2*vec2(.35,.55); if(b.y>0.) b.y=-b.y; vec3 c=texture2D(m,vec2(b.x/(2.*p[0])+.5,(b.y-p[2])/(p[1]-p[2]))).rgb;
        vec2 u=v+d2*vec2(1.3,1.5); vec4 h=texture2D(r,u)*.4+texture2D(r,u+vec2(.0018,.004))*.3+texture2D(r,u-vec2(.0018,.004))*.3; float fr=mix(.74,.46,smoothstep(.02,.24,-a.y)); c=c*(1.-h.a*fr*wt)+h.rgb*vec3(.86,.82,.98)*fr*wt; { float k=smoothstep(0.,.16,-a.y); c=mix(c,c*vec3(.50,.66,1.04)+vec3(.0,.015,.06),.30+.42*k); c+=vec3(.55,.5,.62)*smoothstep(.34,.62,n)*.16*wt; }
        c+=vec3(.95,.92,1.)*max(0.,rg)*.42-vec3(.10,.10,.04)*max(0.,-rg)*.6;
        { vec4 g=texture2D(d,v+d2*vec2(1.6,1.9)); c=c*(1.-g.a*sk*wt)+mix(g.rgb,g.a*vec3(.42,.36,.62),.30)*sk*wt; } // foam: a broken white collar round the body, and a patch that spreads and breaks up after the splash
        { vec2 o=q-w.xy; float an=atan(o.y*.8,o.x), fz=.5+.5*ns(vec2(o.x*2.6-t*.25,o.y*2.2+t*.2))+.35*ns(o*6.3+t*.3)+.2*ns(o*13.), co=exp(-pow((e-.62-.10*ns(vec2(an*2.,t*1.3)))*3.2,2.))*fo.x; float R0=.5+3.1*(1.-exp(-fo.y*1.3)), pa=smoothstep(R0,R0*.45,e)*exp(-fo.y*.75)*step(.001,fo.y)*step(fo.y,8.); float fm=smoothstep(.62-.5*co,.92-.5*co,fz*(.35+co))*co+smoothstep(.42+.28*min(1.,fo.y*.5),.80+.2*min(1.,fo.y*.5),fz)*pa; c=mix(c,vec3(.93,.93,1.),clamp(fm,0.,1.)*.92); }
        float al=smoothstep(.003,.014,-a.y); O=vec4(en(c)*al,al); }
      gl_FragColor=O; }`}));Y.frustumCulled=!1,ht.add(Y);let nt=new me(new pn(2,2),new Me({uniforms:{b:{value:V.texture},hz:Mt.hz},transparent:!1,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Qe,vertexShader:"varying vec2 v;uniform float hz;void main(){v=uv;gl_Position=vec4(position.x,uv.y*hz*2.-1.,1.,1.);}",fragmentShader:"uniform sampler2D b;varying vec2 v;void main(){gl_FragColor=texture2D(b,v);}"}));nt.frustumCulled=!1,nt.renderOrder=-10,s.add(nt);let St={transparent:!0,depthWrite:!1,toneMapped:!1,side:2,blending:as,blendEquation:rn,blendSrc:si,blendDst:$i},ut=(B,J)=>{let ot=[],yt=[],Wt=[];for(let se=0;se<B;se++){let Et=[Math.random(),Math.random(),Math.random(),Math.random()];for(let[ue,Ct]of[[-1,-1],[1,-1],[1,1],[-1,1]])ot.push(...Et),yt.push(ue,Ct,0);let kt=se*4;Wt.push(kt,kt+1,kt+2,kt,kt+2,kt+3)}let mt=new He;mt.setAttribute("position",new be(yt,3)),mt.setAttribute("a",new be(ot,4)),mt.setIndex(Wt);let et=new me(mt,new Me({...St,uniforms:{o:{value:new U},u:{value:-1},k:{value:1}},vertexShader:`attribute vec4 a;uniform vec3 o;uniform float u,k;varying vec2 v;varying float al,bt;void main(){v=position.xy;bt=a.w;float an=a.x*6.28318,t,sp,el;
      ${J?"float cy=fract(a.y*7.3+u*(.9+.5*a.z));t=cy*.75;el=.25+.75*a.z;sp=(1.4+2.6*a.w)*k;al=step(.02,k)*(1.-cy*.5);":"t=u-.10*a.z*a.z;el=.12+.95*pow(a.y,1.4);sp=(1.6+5.6*a.w*a.w*a.w+2.6*(1.-a.y)*a.w+1.1*(1.-a.y))*k;al=step(0.,t)*clamp((2.-t)*1.6,0.,1.);"}
      vec3 d=vec3(cos(an)*sin(el),cos(el),sin(an)*sin(el)),p=o+vec3(cos(an),0.,sin(an)*.8)*(.30+.45*a.z)+d*sp*t-vec3(0.,4.6*t*t,0.),vl=d*sp-vec3(0.,9.2*t,0.); al*=step(0.,p.y);
      float r=(.009+.050*pow(a.z,9.)+.011*a.w*a.w)*${J?"1.":"1.1"}; vec4 m=modelMatrix*vec4(p,1.);vec4 q=viewMatrix*m;vec2 dr=(viewMatrix*modelMatrix*vec4(vl,0.)).xy;float L=length(dr)+1e-4;dr/=L;q.xy+=dr*position.x*(r+min(.15,L*.017))+vec2(-dr.y,dr.x)*position.y*r;gl_Position=al>.001?projectionMatrix*q:vec4(2.,2.,2.,1.);}`,fragmentShader:"varying vec2 v;varying float al,bt;void main(){float d=dot(v,v);if(d>1.)discard;float e=sqrt(1.-d);vec3 c=mix(vec3(.66,.72,.98),vec3(1.,.97,1.),smoothstep(.1,.8,e)*.6+.4*smoothstep(-.2,.9,v.y));c+=.35*smoothstep(.35,.0,length(v-vec2(.25,.3)));float A=al*mix(.55,.96,smoothstep(.0,.5,e));gl_FragColor=vec4(c*A,A);}"}));return et.frustumCulled=!1,et.renderOrder=5,et.visible=!1,s.add(et),et},Pt=ut(1500),Ut=ut(260,!0),Vt=(()=>{let B=new pn(1,1,120,12),J=new Me({...St,uniforms:{o:{value:new U},u:{value:-1},k:{value:1}},vertexShader:`uniform vec3 o;uniform float u,k;varying vec2 v;varying float n1;${pt}void main(){v=uv;float an=uv.x*6.28318,t=u,h=uv.y;vec2 c=vec2(cos(an),sin(an));n1=.5+.5*ns(c*2.7+3.)+.35*ns(c*7.);float H=max(0.,(6.2*t-7.*t*t))*k*(.45+.95*n1);float R=.34+1.15*(1.-exp(-t*2.6))+h*H*.42*(.7+.6*n1);vec3 p=o+vec3(c.x*R,h*H-.02,c.y*R*.8);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);}`,fragmentShader:`uniform float u;varying vec2 v;varying float n1;${pt}void main(){float a=v.x*6.28318;vec2 c=vec2(cos(a),sin(a));float s=.5+.5*ns(vec2(c.x*9.+c.y*4.,v.y*1.6-u*3.))+.3*ns(vec2(c.y*21.-c.x*8.,v.y*5.-u*6.));float br=smoothstep(v.y*.95+u*.55-.10,v.y*.95+u*.55+.28,s+.22);float A=br*mix(.92,.55,v.y)*smoothstep(.86,.35,u)*smoothstep(1.,.86,v.y);vec3 k=mix(vec3(.60,.68,.98),vec3(1.,.97,1.),smoothstep(.35,.95,s));gl_FragColor=vec4(k*A,A);}`}),ot=new me(B,J);return ot.frustumCulled=!1,ot.renderOrder=4,ot.visible=!1,s.add(ot),ot})(),pe={uniforms:M,depthTest:!1,depthWrite:!1,toneMapped:!1},Ht=new me(new pn(2,2),new Me({blending:Qe,...pe,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`${z}varying vec2 v;${pt}void main(){float x=v.x*uS.x/uS.y,d=ln(x)-v.y;if(d<0.)discard;vec3 c=mix(vec3(.50,.68,.99),vec3(.24,.37,.90),smoothstep(0.,.30,d));c=mix(c,vec3(.085,.13,.52),smoothstep(.18,1.05,d));
    float sl=x*2.1+(v.y-1.)*.75,ry=.5+.5*ns(vec2(sl*2.2,uT*.16))+.5*ns(vec2(sl*6.5+4.,uT*.23));c+=vec3(.45,.55,.62)*pow(max(0.,ry),2.2)*exp(-d*1.9)*.42;
    float sh=ns(vec2(x*7.+uT*.5,d*46.-uT*1.1))+.5*ns(vec2(x*17.-uT*.8,d*90.));c=mix(c,vec3(.86,.94,1.),clamp(exp(-d*24.)*(.62+.55*sh),0.,1.));
    vec3 g=mix(vec3(.0275,.0392,.1647),vec3(.102,.1569,.5608),v.y);c=mix(c,g,uG);gl_FragColor=vec4(c,1.);}`}));Ht.frustumCulled=!1,Ht.renderOrder=-9,Ht.visible=!1,s.add(Ht);let ie=new me(new pn(2,2),new Me({...St,...pe,vertexShader:"uniform float uL;varying vec2 v;void main(){v=vec2(uv.x,uL-.09+uv.y*.16);gl_Position=vec4(position.x,v.y*2.-1.,0.,1.);}",fragmentShader:`${z}varying vec2 v;${pt}void main(){float x=v.x*uS.x/uS.y,d=v.y-ln(x),w=.0045*(1.+.7*ns(vec2(x*3.,uT*.6)));float a=smoothstep(w*1.6,w*.5,abs(d-w*.4)),g=exp(-max(0.,d)*70.)*step(0.,d)*.34+exp(max(-.1,min(0.,d))*48.)*step(d,0.)*.30,k=smoothstep(.0,-.004,d+w*1.2)*smoothstep(-.026,-.010,d)*.34;vec3 c=vec3(1.)*a+vec3(.88,.94,1.)*g*(1.-a)+vec3(.10,.16,.55)*k*(1.-a);gl_FragColor=vec4(c,max(a,min(1.,g+k)));}`}));ie.frustumCulled=!1,ie.renderOrder=60,ie.visible=!1,s.add(ie);let I=[],Re=[],Kt=new is(1,56,40),jt=new Me({uniforms:{m:Mt.m,f:Mt.f,p:Mt.p,e:ae,s:Mt.s,wl:Mt.wl,dp:Mt.dp},toneMapped:!1,vertexShader:"varying vec3 n,q;void main(){vec4 w=modelMatrix*vec4(position,1.);q=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D m,e;uniform float p[3];uniform vec2 s;uniform float wl,dp;varying vec3 n,q;
      vec3 sky(vec3 d){ return texture2D(e,vec2(atan(d.x,-d.z)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5)).rgb; }
      void main(){ vec3 N=normalize(n),I=normalize(q-cameraPosition); float c=clamp(-dot(N,I),0.,1.),fr=pow(1.-c,3.2),un=step(gl_FragCoord.y/s.y,wl); vec3 o;
        if(un<.5){ for(int i=0;i<3;i++){ vec3 r=refract(I,N,1./(1.28+.018*float(i))); r=normalize(r-N*(.55*c)); vec2 a=r.xy/max(.2,-r.z); a.x=clamp(a.x,-p[0]*.98,p[0]*.98); a.y=clamp(a.y,p[2]*.98,p[1]*.98); o[i]=texture2D(m,vec2(a.x/(2.*p[0])+.5,(a.y-p[2])/(p[1]-p[2])))[i]; } }
        else { float y=clamp(gl_FragCoord.y/s.y-N.y*.8*c+.1,0.,1.); o=mix(vec3(.035,.06,.36),vec3(.16,.27,.86),y)*mix(1.25,.6,dp)+vec3(.35,.12,.30)*max(0.,-N.y)*.5; }
        vec3 R=reflect(I,N),film=.5+.5*cos(6.28318*(vec3(0.,.33,.67)+c*1.7+N.y*.25)); vec3 k=mix(o*1.02,mix(sky(R)*1.05,vec3(.35,.45,1.),un*.8),fr*.75)+film*fr*mix(.34,.42,un)*vec3(1.,.8,1.1);
        k+=vec3(1.,.86,.74)*pow(max(0.,dot(R,normalize(vec3(.55,.42,-.5)))),90.)*1.6+vec3(1.)*pow(max(0.,dot(N,normalize(vec3(-.45,.7,.55)))),60.)*.55; k*=1.-.28*pow(1.-c,6.); gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }`});for(let B=0;B<2;B++){let J=new me(Kt,jt);s.add(J),I.push(J)}for(let B=0;B<12;B++){let J=new me(Kt,jt);J.visible=!1,J.r=[(B*.618+.07)%1,B*.377%1,.35+.65*(B*.73%1)],s.add(J),Re.push(J)}let It=60,oe=new Float32Array(It*3),Nt=new Float32Array(It);for(let B=0;B<It;B++)oe[3*B]=(Math.random()-.5)*11,oe[3*B+1]=Math.random()*4.4,oe[3*B+2]=-3.5-Math.random()*8,Nt[B]=Math.random();let b=new He;b.setAttribute("position",new be(oe,3)),b.setAttribute("s",new be(Nt,1));let _=new tr(b,new Me({uniforms:{t:Mt.t,z:{value:1}},transparent:!0,depthWrite:!1,blending:as,blendEquation:rn,blendSrc:si,blendDst:si,toneMapped:!1,vertexShader:"attribute float s;uniform float t,z;varying float a;void main(){vec3 q=position+vec3(sin(t*.21+s*40.)*.35,sin(t*.17+s*90.)*.3,0.);vec4 w=viewMatrix*vec4(q,1.);a=.25+.75*pow(.5+.5*sin(t*(.6+s)+s*60.),2.);gl_Position=projectionMatrix*w;gl_PointSize=z*(9.+16.*s)/-w.z;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.93,.88)*smoothstep(.5,0.,d)*a*.7,0.);}"}));_.frustumCulled=!1,s.add(_);let D={value:0},$=(()=>{let B={transparent:!0,depthWrite:!1,side:2,toneMapped:!1,blending:as,blendEquation:rn,blendSrc:si,blendDst:si},J=new is(1,72,40,0,Math.PI*2,0,1.78),ot=new Me({...B,uniforms:{t:D,c1:{value:new Xt("#8fb4ff")},c2:{value:new Xt("#ff8fd0")},k:{value:1}},vertexShader:"uniform float t;varying vec3 n,q;varying vec2 v;void main(){v=uv;float h=1.-uv.y;float b=sin(t*2.1-h*2.2);vec3 p=position;p.xz*=1.+.13*b*h*h+.05*sin(uv.x*50.26)*h*h*h;p.y=p.y*(.80-.07*b)+.05*b;vec4 w=modelMatrix*vec4(p,1.);q=w.xyz;n=normalize(mat3(modelMatrix)*normalize(vec3(normal.x,normal.y*1.2,normal.z)));gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform float t,k;uniform vec3 c1,c2;varying vec3 n,q;varying vec2 v;void main(){float h=1.-v.y;vec3 I=normalize(cameraPosition-q);float f=pow(1.-abs(dot(normalize(n),I)),2.1);float r=pow(.5+.5*cos(v.x*100.53),14.)*smoothstep(.05,.55,h);float rim=smoothstep(.90,1.,h);float core=smoothstep(.42,.0,h)*(.5+.5*cos(v.x*25.13));vec3 c=mix(c1,c2,smoothstep(.1,.95,h)+.15*sin(t+v.x*12.));float a=f*1.15+r*.42+rim*.9+core*.55+.05;gl_FragColor=vec4(c*a*k,0.);}"}),yt=[],Wt=[],mt=[],et=[];for(let kt=0;kt<26;kt++){let ue=kt/26*6.283,Ct=kt%3===0,de=Ct?.28:.93,Dt=Ct?.085:.014,te=34,Yt=yt.length/3;for(let at=0;at<=te;at++)for(let At of[-1,1])yt.push(Math.cos(ue)*de,-.12,Math.sin(ue)*de),Wt.push(at/te,At),mt.push(ue,Dt,Ct?2.5:3.1+kt*.37%1*.9,kt*1.7);for(let at=0;at<te;at++){let At=Yt+2*at;et.push(At,At+1,At+2,At+1,At+3,At+2)}}let se=new He;se.setAttribute("position",new be(yt,3)),se.setAttribute("uv",new be(Wt,2)),se.setAttribute("a",new be(mt,4)),se.setIndex(et);let Et=new Me({...B,uniforms:ot.uniforms,vertexShader:"attribute vec4 a;uniform float t;varying vec2 v;varying float g;void main(){v=uv;g=a.y;float s=uv.x;vec3 p=position;float am=s*(.10+.34*s);p.x+=am*sin(s*5.2-t*1.7+a.w)+.10*s*sin(t*.6+a.w);p.z+=am*cos(s*4.6-t*1.5+a.w*1.3);p.xz*=1.-.22*s;p.y-=s*a.z+.10*sin(t*2.1)*(1.-s);vec4 w=modelMatrix*vec4(p,1.);vec4 c=viewMatrix*w;float sc=length(modelMatrix[0].xyz);c.x+=uv.y*a.y*sc*(a.y>.05?(.55+.45*sin(s*22.-t*2.+a.w))*(1.-s*.7):1.-s*.6);gl_Position=projectionMatrix*c;}",fragmentShader:"uniform vec3 c1,c2;uniform float k;varying vec2 v;varying float g;void main(){float e=1.-abs(v.y);float f=pow(1.-v.x,1.35);float a=g>.05?(.16+.55*pow(abs(v.y),5.)+.2*e)*f:.85*f*smoothstep(0.,.6,e);gl_FragColor=vec4(mix(c2,c1,v.x)*a*k,0.);}"});return(kt,ue)=>{let Ct={t:D,c1:{value:new Xt(kt)},c2:{value:new Xt(ue)},k:{value:1}},de=ot.clone(),Dt=Et.clone();de.uniforms=Dt.uniforms=Ct;let te=new on,Yt=new me(J,de),at=new me(se,Dt);return Yt.frustumCulled=at.frustumCulled=!1,te.add(Yt,at),te.u=Ct,te.visible=!1,s.add(te),te}})(),K=[$("#86b6ff","#ff94d6"),$("#7fe0ff","#b79bff"),$("#a9b4ff","#ffa3b5")],W=new Fi("#ffd0b0",2.2);W.position.set(5,4,1),s.add(W);let wt=new Fi("#bcd0ff",.9);wt.position.set(-4,3,5),s.add(wt);let lt=new Fi("#dfe8ff",0);lt.position.set(-1,6,3),s.add(lt),o.load("env.jpg",B=>{B.mapping=Ki,B.colorSpace=Pe;let J=new Li(n);s.environment=J.fromEquirectangular(B).texture,ae.value=B,J.dispose(),w(2)},void 0,()=>w(2));let gt=0,Lt=[],tt=1,vt=1,Ft=0,Ot=1e9,_t=1e9,ee=1.2,qt=[],le=Math.PI*2,A=B=>B.getBoundingClientRect().top+scrollY;function rt(){let B=u.closest("#world").getBoundingClientRect(),J=x,ot=m,yt=gt;x=Math.max(1,B.width),m=Math.max(1,B.height),gt=ze;let Wt=J===x&&ot===m&&yt===ze,mt=Math.min(devicePixelRatio||1,2,Math.sqrt(175e4/(x*m)));Wt||(n.setPixelRatio(mt*ze),n.setSize(x,m,!1));let et=x/m,se=et<.92;if(se!==p){p=se,g=p?f.t:f.l;let Tt=g;o.load(g.u,Jt=>{Tt===g&&(Jt.colorSpace=Pe,Jt.generateMipmaps=!1,Jt.minFilter=je,Mt.m.value=Jt,w(1))},void 0,()=>w(1))}let Et,kt,ue=p?.155:.075;p?(Et=Math.min(.9,2*g.w*.98/et,g.t-g.b),kt=Et*et,h.b=Math.max(g.b,-.235),h.t=h.b+Et,h.t>g.t&&(h.t=g.t,h.b=h.t-Et)):(Et=Math.min(g.t-g.b,2*g.w*.97/et),kt=Et*et,h.b=Math.max(g.b,ue-Et/2),h.t=h.b+Et,h.t>g.t&&(h.t=g.t,h.b=h.t-Et)),h.l=-kt/2,h.r=kt/2,h.h=Et,h.w=kt,r.position.set(0,l,0),a.position.copy(r.position),Mt.p.value=[g.w,g.t,g.b],Mt.s.value.set(Math.round(x*mt*ze),Math.round(m*mt*ze)),u.style.cssText=`inset:auto;object-fit:fill;max-width:none;width:${2*g.w/kt*x}px;height:${(g.t-g.b)/Et*m}px;left:${(-g.w-h.l)/kt*x}px;top:${(h.t-g.t)/Et*m}px;will-change:transform`,Wt||H.setSize(Math.round(x*.4),Math.round(m*.4)),Wt||it.setSize(Math.round(x*.4),Math.round(m*.4)),Wt||V.setSize(Math.round(x*mt*ze*.62),Math.round(m*mt*ze*.62)),_.material.uniforms.z.value=mt*ze*m/260,tt=kt*c,vt=Et*c,Ft=l+h.b*c;let Ct=m,de=(Tt,Jt)=>A(d(Tt))+d(Tt).offsetHeight*Jt-Ct/2,Dt=-1.1,te=1.1,Yt=p?1.95:1,at=p?.5:.47,At=p?Math.max(0,x/m-.5)*.55:0;Lt=[[0,at,p?.54+At:.42,.33*Yt,.02,Dt,0],[.16*Ct,at+.005,p?.56+At*.9:.465,.33*Yt,.1,Dt,0],[.32*Ct,at+.01,p?.64:.58,.32*Yt,.44,Dt+.05,0],[.48*Ct,at,p?.7:.635,.315*Yt,.74,Dt+.08,0],[.64*Ct,at-.005,p?.755:.685,.31*Yt,.88,Dt+.06,0],[.8*Ct,at-.01,p?.81:.75,.3*Yt,.92,Dt,0],[.98*Ct,p?.44:.36,p?.78:.86,.29*Yt,.78,Dt-.03,0],[1.25*Ct,p?.4:.28,p?.6:.93,.29*Yt,p?.2:.42,Dt-.05,0],[1.6*Ct,p?-.35:.2,p?.56:.86,.3*Yt,.1,Dt,0],[2.05*Ct,-.45,.8,.3*Yt,-.05,Dt,0],...[1,2,3].flatMap(Tt=>{let Jt=A(d("work"))+(d("work").offsetHeight-Ct)*Tt/4,ge=Tt%2;return[[Jt-Ct*.5,ge?-.45:1.45,p?1.4:.86,.34*Yt,.06,ge?te:Dt,0],[Jt+Ct*.5,ge?1.45:-.45,p?1.4:.94,.34*Yt,.04,ge?te:Dt,0]]}),[A(d("steps"))-Ct*.5,-.4,.3,.28*Yt,.1,te,0],[de("steps",.5),.3,.62,.28*Yt,-.02,te,0],[de("steps",1)+Ct*.1,1.4,.55,.28*Yt,-.1,te,0],[de("steps",1)+Ct*.1+1,-.4,.3,.32*Yt,.1,te,0],[de("launch",.5),p?.34:.205,p?.74:.52,.33*Yt,.26,te-.12,.05],[de("launch",.5)+Ct*.34,p?.55:.33,p?.9:.62,.33*Yt,.34,te+.1,0],[de("launch",1)+Ct*.4,1.4,.85,.3*Yt,.1,te,0],[A(d("end"))-Ct,1.35,.3,.3*Yt,.06,Dt,0],[A(d("end"))-Ct*.15,.62,.36,.29*Yt,.04,Dt,0],[A(d("end"))+Ct*.35,.5,.4,.29*Yt,.05,Dt+.1,0],[document.documentElement.scrollHeight-innerHeight,.49,p?.27:.285,.3*Yt,.1,Dt+.22,0]];for(let Tt=1;Tt<Lt.length;Tt++)Lt[Tt][0]<=Lt[Tt-1][0]&&(Lt[Tt][0]=Lt[Tt-1][0]+1);Ot=A(d("end")),_t=A(d("jelly")),Mt.w.value.set((at-.5)*tt,c,0),I[0].u=p?[.855,.69,.078,-15]:[.835,.4,.062,-15],I[1].u=p?[.2,.735,.055,-13]:[.265,.685,.042,-13],Bt()}let k=0,Z=0,j=0,ft=0,Gt=0,ce=0,ye=0,Qt=0,we=0,Ee=null,tn=-1,ze=1,Je=[],ve=scrollY,Tn=0,zi=0,cn=0,ri=0,hn=-99,Gn=1,ai=0,kn=0,Vn=new on,Hn=new U,v=new U,P=new U(0,0,-c),F=B=>B<0?0:B>1?1:B,O=(B,J,ot)=>{let yt=F((ot-B)/(J-B));return yt*yt*(3-2*yt)},N=new fe().makeScale(1,-1,1),st=[new Ke(new U(0,-1,0),0)],dt=[new Ke(new U(0,1,0),1e4)],bt=B=>{let J=0;for(;J<Lt.length-2&&B>Lt[J+1][0];)J++;let ot=Lt[Math.max(0,J-1)],yt=Lt[J],Wt=Lt[J+1],mt=Lt[Math.min(Lt.length-1,J+2)],et=F((B-yt[0])/(Wt[0]-yt[0])),se=Wt[0]-yt[0],Et=et*et,kt=Et*et;return se<2?yt.slice(1):yt.slice(1).map((ue,Ct)=>{let de=Ct+1,Dt=J?(Wt[de]-ot[de])/(Wt[0]-ot[0])*se:0,te=(mt[de]-ue)/Math.max(1,mt[0]-yt[0])*se,Yt=Math.abs(ot[de]-ue)>.8&&Ct===0,at=Yt||yt[0]-ot[0]<2?0:Dt,At=mt[0]-Wt[0]<2?0:te;return(2*kt-3*Et+1)*ue+(kt-2*Et+et)*at+(3*Et-2*kt)*Wt[de]+(kt-Et)*At})},xt=(B,J,ot,yt)=>B.position.set((J-.5)*h.w*yt,l+(h.b+(1-ot)*h.h)*yt,-yt);function zt(B){if(k=0,document.hidden){Z=0;return}let J=Z?Math.min(.05,Math.max(.001,(B-Z)/1e3)):.016,ot=m;if(Z&&j>3&&Je.push(B-Z)>=60){Je.sort((At,Tt)=>At-Tt);let at=Je[30];Je=[],at>20&&ze>.62&&(ze-=.13,rt())}if(Z=B,e||(j+=J),!ri&&E===7&&Lt.length){ri=1;let at=[Q,...Re,...I,...K,y,Pt,Ut,Vt,Ht,ie],At=at.map(Tt=>Tt.visible);at.forEach(Tt=>{Tt.visible=!0}),n.clippingPlanes=dt,n.setRenderTarget(H),n.render(s,a),n.setRenderTarget(null),n.render(s,r),at.forEach((Tt,Jt)=>{Tt.visible=At[Jt]}),tn=j,document.documentElement.classList.add("on"),t.ready&&t.ready()}let yt=ve;if(ve+=(scrollY-ve)*(e||Math.abs(scrollY-ve)>ot*4?1:1-Math.exp(-J*5.5)),Math.abs(scrollY-ve)<.3&&(ve=scrollY),Tn+=((ve-yt)/J/ot-Tn)*(1-Math.exp(-J*6)),ce+=(ft-ce)*(1-Math.exp(-J*3.2)),ye+=(Gt-ye)*(1-Math.exp(-J*3.2)),!Ee){Qt+=we*J,we*=Math.exp(-J*2.6);let at=Math.round(Qt/le)*le;Qt+=(at-Qt)*(1-Math.exp(-J*1.7))}let Wt=ve/ot,mt=Wt<2.1,et=ve>Ot-ot*1.1,se=mt?O(.62,1.35,Wt)*.42:0;{let At=-se*h.h,Tt=ce*.01*h.w*(mt?1:0),Jt=ye*.006*h.h;for(let ge of[r,a])ge.projectionMatrix.makePerspective((h.l+Tt)*.1,(h.r+Tt)*.1,(h.t+At+Jt)*.1,(h.b+At+Jt)*.1,.1,80),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert();Mt.f.value=[h.l+Tt,h.r+Tt,h.b+At+Jt,h.t+At+Jt],Mt.hz.value=Math.min(1,Math.max(.05,(-h.b-At-Jt)/h.h)),mt&&(u.style.transform=`translate3d(${(-Tt/h.w*x).toFixed(1)}px,${(-(se-Jt/h.h)*m).toFixed(1)}px,0)`)}t.move&&t.move(Wt,0);let Et=e?1:tn<0?0:F((j-tn)/1.9),kt=1-Math.pow(1-Et,4);Mt.t.value=j,D.value=j;let ue=mt?-.06+1.24*O(.6,1.22,Wt):2;Mt.wl.value=ue,M.uL.value=ue,M.uT.value=j,M.uS.value.copy(Mt.s.value),M.uG.value=O(1.25,1.95,Wt),Ht.visible=ie.visible=mt&&ue>-.05,ie.visible=ie.visible&&ue<1.1,Mt.sk.value=.1+.75*O(.55,1,Wt);let Ct=bt(ve),de=Math.min(1,Math.abs(Tn)*.9+Math.abs(cn)*.1),Dt=1-Math.min(1,Math.abs(Tn)*2),te=Ct[4]+Math.sin(j*.62)*.24*(.45+.55*Dt)+ce*.28+Qt+(1-kt)*1.6;if(cn+=((te-zi)/J-cn)*(1-Math.exp(-J*5)),zi=te,y.visible=Ct[0]>-.34&&Ct[0]<1.34&&(Wt<2.09||ve>Lt[10][0])&&tn>=0,xt(y,Ct[0]+Math.sin(j*.41)*.012-(1-kt)*(p?.5:.28)*-1,Ct[1]+Math.sin(j*.85)*.01+Math.sin(j*.37)*.006,c),y.scale.setScalar(Ct[2]*tt),C.rotation.set(Ct[3]+Math.sin(j*.7+1)*.06+ye*.1,te,Ct[5]-Math.max(-.45,Math.min(.45,cn*.1))+Math.sin(j*.6)*.035),T.ph.value+=J*(5.4+6*de),T.am.value+=(.062+.035*de-T.am.value)*(1-Math.exp(-J*4)),T.cv.value+=(Math.max(-.2,Math.min(.2,cn*.075))-T.cv.value)*(1-Math.exp(-J*5)),mt){y.updateMatrixWorld(!0),C.localToWorld(Hn.set(0,0,.5)),C.localToWorld(v.set(0,0,-.5));let at=Hn.y<0,At=v.y<0,Tt=Hn.y-v.y;at!==At&&P.copy(Hn).lerp(v,F(Hn.y/Tt)).setY(0);let Jt=(at?1:0)+(At?1:0);if(Jt!==ai&&tn>=0&&!e){let ge=ai===0;(ge||j-hn>.5)&&(hn=j,Gn=ge?1:.62),ai=Jt}kn+=((Jt===1?1:0)-kn)*(1-Math.exp(-J*(Jt===1?9:3)))}{let at=j-hn,At=y.scale.x/5*Gn;Pt.visible=mt&&at<2.1,Vt.visible=mt&&at<.9,Ut.visible=mt&&kn>.05&&!e,(-l/c-h.b)/h.h+se<ue&&(Pt.visible=Vt.visible=Ut.visible=!1);for(let Tt of[Pt,Vt])Tt.material.uniforms.u.value=at,Tt.material.uniforms.k.value=Math.sqrt(Math.max(.1,At))*Gn,Tt.material.uniforms.o.value.copy(P);Ut.material.uniforms.u.value=j,Ut.material.uniforms.k.value=kn*(.45+Math.min(.75,Math.abs(Tn)*1.4)),Ut.material.uniforms.o.value.copy(P),Mt.w.value.set(P.x,-P.z,at<6?at:0),Mt.fo.value.set(kn,at<7?at:9,0),M.uA.value=.01+.02*Math.exp(-Math.max(0,at)*1.1)}I.forEach((at,At)=>{let Tt=at.u,Jt=F((j-tn)/1.2-.2-At*.2),ge=e?1:tn<0?0:1+2.2*Math.pow(Jt-1,3)+1.2*Math.pow(Jt-1,2);at.visible=mt&&ge>.01,at.visible&&(xt(at,Tt[0]+ce*(At?-.012:.018),Tt[1]+Math.sin(j*.55+At*2.1)*(At?.006:.01),-Tt[3]),at.scale.setScalar(Math.max(.001,Tt[2]*h.w*-Tt[3]*ge)))}),Re.forEach((at,At)=>{let[Tt,Jt,ge]=at.r,We=5.2+5*ge,Ue=(Jt+j*(.02+.022*ge))%1.2;at.visible=et||mt&&1.1-Ue>1.03-ue,at.visible&&(xt(at,Tt+Math.sin(j*.5+At)*.01,1.1-Ue+se,We),at.scale.setScalar((p?.011:.008)*(1.35-ge)*h.h*We*(At%4?1:2.1)))}),_.visible=mt||et,Q.visible=et,et&&(G.forEach((at,At)=>{let Tt=At%2?1:-1,Jt=16+at.z*6,ge=((at.x*.5+j*.02*Tt+At%2*.5)%1.6+1.6)%1.6-.3;xt(Vn,ge,.2+at.y*.22+At%2*.22+.008*Math.sin(j*.9+At),Jt),Vn.rotation.set(0,Tt>0?-1.4:1.4,0),Vn.scale.setScalar(.052*at.s*h.h*Jt*(p?.7:1)),Vn.updateMatrix(),Q.setMatrixAt(At,Vn.matrix)}),Q.instanceMatrix.needsUpdate=!0);{let at=K[0],At=(ve-_t)/ot,Tt=At>-1.15&&At<1&&!et;if(at.visible=Tt||et,Tt&&(xt(at,p?.5:.3,(p?.62:.42)-At*.62+Math.sin(j*.5)*.018,9),at.scale.setScalar((p?.125:.165)*h.h*9),at.rotation.set(.16+Math.sin(j*.5)*.06,j*.12,.2+Math.sin(j*.4)*.07)),et){let Jt=(ve-Ot)/ot,ge=p?[[.88,.86,.046],[.1,.4,.038],[.91,.22,.024]]:[[.175,.5,.115],[.8,.3,.07],[.375,.66,.032]];K.forEach((We,Ue)=>{let or=ge[Ue];We.visible=!0,xt(We,or[0]+Math.sin(j*.22+Ue*2)*.012,or[1]-Jt*(.12+.05*Ue)+Math.sin(j*.5+Ue*1.6)*.02,10+Ue),We.scale.setScalar(or[2]*h.h*(10+Ue)),We.rotation.set(.14+Math.sin(j*.45+Ue)*.06,j*.1+Ue,(Ue?-.16:.22)+Math.sin(j*.4+Ue)*.06)})}else K[1].visible=K[2].visible=!1}let Yt=mt?0:1;if(s.environmentIntensity=1.2-.25*Yt,W.intensity=2.2-.6*Yt,wt.intensity=.9+.6*Yt,lt.intensity=1.6*Yt,nt.visible=!1,mt&&Mt.m.value){let at=_.visible,At=Ht.visible,Tt=ie.visible;if(_.visible=Ht.visible=ie.visible=!1,M.uM.value=0,n.setClearColor(0,0),s.matrixAutoUpdate=!1,s.matrix.copy(N),s.matrixWorldNeedsUpdate=!0,n.clippingPlanes=st,n.setRenderTarget(H),n.render(s,a),s.matrix.identity(),s.matrixWorldNeedsUpdate=!0,Wt>.3){let Jt=[...I,...Re,Pt,Ut,Vt],ge=Jt.map(We=>We.visible);Jt.forEach(We=>{We.visible=!1}),n.setRenderTarget(it),n.render(s,a),Jt.forEach((We,Ue)=>{We.visible=ge[Ue]})}else Mt.sk.value=0;n.clippingPlanes=dt,n.setRenderTarget(V),n.render(ht,r),n.setRenderTarget(null),_.visible=at,Ht.visible=At,ie.visible=Tt,nt.visible=!0,M.uM.value=1}else M.uM.value=0;n.clippingPlanes=dt,n.render(s,r),(!e||ve!==scrollY||tn<0)&&Bt()}function Bt(){k||(k=requestAnimationFrame(zt))}addEventListener("resize",rt),addEventListener("load",rt),document.fonts&&document.fonts.ready.then(rt),addEventListener("scroll",Bt,{passive:!0}),document.addEventListener("visibilitychange",()=>{Z=0,Bt()}),addEventListener("pointerdown",B=>{if(B.target.closest("a,button")||!Lt.length)return;let J=bt(ve),ot=J[0]*x,yt=(J[1]-(ve/m<2?O(.62,1.35,ve/m)*.42:0))*m;Math.abs(B.clientX-ot)<J[2]*x*.55&&Math.abs(B.clientY-yt)<J[2]*x*.4&&(Ee={id:B.pointerId,x:B.clientX,t:B.timeStamp},we=0)}),addEventListener("pointermove",B=>{if(B.pointerType==="mouse"&&(ft=B.clientX/innerWidth*2-1,Gt=B.clientY/innerHeight*2-1),Ee&&B.pointerId===Ee.id){let J=(B.clientX-Ee.x)*.0085;Qt+=J,we=J/Math.max(.008,(B.timeStamp-Ee.t)/1e3),Ee.x=B.clientX,Ee.t=B.timeStamp,Bt()}},{passive:!0});for(let B of["pointerup","pointercancel"])addEventListener(B,()=>{Ee=null,Math.abs(we)>14&&(we=14*Math.sign(we))});return setTimeout(()=>w(7),6e3),rt(),{_hit:()=>{hn=j,Gn=1},_s:()=>({q:+ze.toFixed(2),ready:E,warm:ri,sy:Math.round(ve),hit:j-hn,kf:Lt.map(B=>Math.round(B[0]))})}}return jl($p);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
