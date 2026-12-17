(()=>{var kf=0,su=1,Vf=2;var pd=1,th=2,fi=3,ki=0,$e=1,Kt=2,Oi=0,Pn=1,re=2,ru=3,ou=4,Gf=5,os=100,Wf=101,Xf=102,qf=103,Yf=104,Kf=200,Zf=201,$f=202,Jf=203,Rc=204,Cc=205,jf=206,Qf=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,op=214,Pc=0,Ic=1,Lc=2,qs=3,Dc=4,Uc=5,Nc=6,zc=7,eh=0,ap=1,cp=2,Bi=0,lp=1,hp=2,up=3,nh=4,dp=5,fp=6,pp=7;var md=300,Ys=301,Ks=302,Fc=303,Oc=304,ma=306,jn=1e3,$n=1001,Bc=1002,vn=1003,mp=1004;var so=1005;var Cn=1006,Xa=1007;var mi=1008;var xi=1009,gd=1010,yd=1011,Dr=1012,ih=1013,cs=1014,Jn=1015,Hr=1016,sh=1017,rh=1018,Zs=1020,xd=35902,_d=1021,vd=1022,Hn=1023,Md=1024,bd=1025,Gs=1026,$s=1027,oh=1028,ah=1029,Ed=1030,ch=1031;var lh=1033,zo=33776,Fo=33777,Oo=33778,Bo=33779,Hc=35840,kc=35841,Vc=35842,Gc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,Kc=37809,Zc=37810,$c=37811,Jc=37812,jc=37813,Qc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,Ho=36492,al=36494,cl=36495,wd=36283,ll=36284,hl=36285,ul=36286;var ko=2300,dl=2301,qa=2302,au=2400,cu=2401,lu=2402;var gp=3200,yp=3201;var hh=0,xp=1,zi="",Pe="srgb",nr="srgb-linear",ga="linear",ue="srgb";var Es=7680;var hu=519,_p=512,vp=513,Mp=514,Sd=515,bp=516,Ep=517,wp=518,Sp=519,fl=35044,dn=35048;var uu="300 es",gi=2e3,Vo=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ya=Math.PI/180,pl=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Tp(i,t){return(i%t+t)%t}function Ka(i,t,e){return(1-e)*i+e*t}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],b=s[1],v=s[4],x=s[7],S=s[2],E=s[5],w=s[8];return r[0]=a*y+o*b+c*S,r[3]=a*m+o*v+c*E,r[6]=a*f+o*x+c*w,r[1]=l*y+u*b+d*S,r[4]=l*m+u*v+d*E,r[7]=l*f+u*x+d*w,r[2]=h*y+p*b+g*S,r[5]=h*m+p*v+g*E,r[8]=h*f+p*x+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,p=l*r-a*c,g=e*d+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Za=new kt;function Td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=Go("canvas");return i.style.display="block",i}var du={};function Rr(i){i in du||(du[i]=!0,console.warn(i))}function Rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fu=[.64,.33,.3,.6,.15,.06],pu=[.2126,.7152,.0722],mu=[.3127,.329],gu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[nr]:{primaries:fu,whitePoint:mu,transfer:ga,toXYZ:gu,fromXYZ:yu,luminanceCoefficients:pu,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:fu,whitePoint:mu,transfer:ue,toXYZ:gu,fromXYZ:yu,luminanceCoefficients:pu,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var ws,ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ws===void 0&&(ws=Go("canvas")),ws.width=t.width,ws.height=t.height;let n=ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,mn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=Cn,a=mi,o=Hn,c=xi,l=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Hi(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=md;mn.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,S=(f+1)/2,E=(u+h)/4,w=(d+y)/4,C=(g+m)/4;return v>x&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=w/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(d!==y||c!==h||l!==p||u!==g){let m=1-o,f=c*h+l*p+u*g+d*y,b=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,f*b);m=Math.sin(m*E)/S,o=Math.sin(o*E)/S}let x=o*b;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,d=d*m+y*x,m===1-o){let S=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=S,l*=S,u*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*d+c*p-l*h,t[e+1]=c*g+u*h+l*d-o*p,t[e+2]=l*g+u*p+o*h-c*d,t[e+3]=u*g-o*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new P,xu=new hn,vi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),oo.subVectors(this.max,yr),Ss.subVectors(t.a,yr),Ts.subVectors(t.b,yr),As.subVectors(t.c,yr),Pi.subVectors(Ts,Ss),Ii.subVectors(As,Ts),Qi.subVectors(Ss,As);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Qi.y,Qi.x,0];return!ja(e,Ss,Ts,As,oo)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Ss,Ts,As,oo))?!1:(ao.crossVectors(Pi,Ii),e=[ao.x,ao.y,ao.z],ja(e,Ss,Ts,As,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new P,new P,new P,new P,new P,new P,new P,new P],Fn=new P,ro=new vi,Ss=new P,Ts=new P,As=new P,Pi=new P,Ii=new P,Qi=new P,yr=new P,oo=new P,ao=new P,ts=new P;function ja(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Dp=new vi,xr=new P,Qa=new P,Mi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Qa)),this.expandByPoint(xr.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new P,tc=new P,co=new P,Li=new P,ec=new P,lo=new P,nc=new P,Ur=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=Li.dot(this.direction),c=-Li.dot(co),l=Li.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tc).addScaledVector(co,h),p}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){ec.subVectors(e,t),lo.subVectors(n,t),nc.crossVectors(ec,lo);let a=this.direction.dot(nc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,t);let c=o*this.direction.dot(lo.crossVectors(Li,lo));if(c<0)return null;let l=o*this.direction.dot(ec.cross(Li));if(l<0||c+l>a)return null;let u=-o*Li.dot(nc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,h,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,h,p,g,y,m)}set(t,e,n,s,r,a,o,c,l,u,d,h,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,g=o*u,y=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=h-y*l,e[9]=-o*c,e[2]=y-h*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,p=c*d,g=l*u,y=l*d;e[0]=h+y*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=y+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,p=c*d,g=l*u,y=l*d;e[0]=h-y*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,p=a*d,g=o*u,y=o*d;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+y,e[1]=c*d,e[5]=y*l+h,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=y-h*d,e[8]=g*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*d+g,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+y,e[5]=a*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Np)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Di.crossVectors(n,xn),Di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Di.crossVectors(n,xn)),Di.normalize(),ho.crossVectors(xn,Di),s[0]=Di.x,s[4]=ho.x,s[8]=xn.x,s[1]=Di.y,s[5]=ho.y,s[9]=xn.y,s[2]=Di.z,s[6]=ho.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],b=n[3],v=n[7],x=n[11],S=n[15],E=s[0],w=s[4],C=s[8],M=s[12],_=s[1],T=s[5],L=s[9],I=s[13],U=s[2],k=s[6],N=s[10],W=s[14],z=s[3],Q=s[7],et=s[11],pt=s[15];return r[0]=a*E+o*_+c*U+l*z,r[4]=a*w+o*T+c*k+l*Q,r[8]=a*C+o*L+c*N+l*et,r[12]=a*M+o*I+c*W+l*pt,r[1]=u*E+d*_+h*U+p*z,r[5]=u*w+d*T+h*k+p*Q,r[9]=u*C+d*L+h*N+p*et,r[13]=u*M+d*I+h*W+p*pt,r[2]=g*E+y*_+m*U+f*z,r[6]=g*w+y*T+m*k+f*Q,r[10]=g*C+y*L+m*N+f*et,r[14]=g*M+y*I+m*W+f*pt,r[3]=b*E+v*_+x*U+S*z,r[7]=b*w+v*T+x*k+S*Q,r[11]=b*C+v*L+x*N+S*et,r[15]=b*M+v*I+x*W+S*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*h+n*l*h+s*o*p-n*c*p)+y*(+e*c*p-e*l*h+r*a*h-s*a*p+s*l*u-r*c*u)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*u-n*l*u)+f*(-s*o*u-e*c*d+e*o*h+s*a*d-n*a*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],b=d*m*l-y*h*l+y*c*p-o*m*p-d*c*f+o*h*f,v=g*h*l-u*m*l-g*c*p+a*m*p+u*c*f-a*h*f,x=u*y*l-g*d*l+g*o*p-a*y*p-u*o*f+a*d*f,S=g*d*c-u*y*c-g*o*h+a*y*h+u*o*m-a*d*m,E=e*b+n*v+s*x+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=b*w,t[1]=(y*h*r-d*m*r-y*s*p+n*m*p+d*s*f-n*h*f)*w,t[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*f+n*c*f)*w,t[3]=(d*c*r-o*h*r-d*s*l+n*h*l+o*s*p-n*c*p)*w,t[4]=v*w,t[5]=(u*m*r-g*h*r+g*s*p-e*m*p-u*s*f+e*h*f)*w,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*w,t[7]=(a*h*r-u*c*r+u*s*l-e*h*l-a*s*p+e*c*p)*w,t[8]=x*w,t[9]=(g*d*r-u*y*r-g*n*p+e*y*p+u*n*f-e*d*f)*w,t[10]=(a*y*r-g*o*r+g*n*l-e*y*l-a*n*f+e*o*f)*w,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*p-e*o*p)*w,t[12]=S*w,t[13]=(u*y*s-g*d*s+g*n*h-e*y*h-u*n*m+e*d*m)*w,t[14]=(g*o*s-a*y*s-g*n*c+e*y*c+a*n*m-e*o*m)*w,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*h+e*o*h)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,p=r*u,g=r*d,y=a*u,m=a*d,f=o*d,b=c*l,v=c*u,x=c*d,S=n.x,E=n.y,w=n.z;return s[0]=(1-(y+f))*S,s[1]=(p+x)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(h+f))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+v)*w,s[9]=(m-b)*w,s[10]=(1-(h+y))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),o=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let l=1/r,u=1/a,d=1/o;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=gi){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,g;if(o===gi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Vo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gi){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(a-r),h=(e+t)*l,p=(n+s)*u,g,y;if(o===gi)g=(a+r)*d,y=-2*d;else if(o===Vo)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new P,On=new qt,Up=new P(0,0,0),Np=new P(1,1,1),Di=new P,ho=new P,xn=new P,_u=new qt,vu=new hn,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Mu=new P,Cs=new hn,hi=new qt,uo=new P,_r=new P,Fp=new P,Op=new hn,bu=new P(1,0,0),Eu=new P(0,1,0),wu=new P(0,0,1),Su={type:"added"},Bp={type:"removed"},Ps={type:"childadded",child:null},ic={type:"childremoved",child:null},Ke=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new un,n=new hn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(_r,uo,this.up):hi.lookAt(uo,_r,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(hi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new P(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new P,ui=new P,sc=new P,di=new P,Is=new P,Ls=new P,Tu=new P,rc=new P,oc=new P,ac=new P,cc=new fe,lc=new fe,hc=new fe,Fi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ui.subVectors(n,e),sc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ui),c=Bn.dot(sc),l=ui.dot(ui),u=ui.dot(sc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return cc.setScalar(0),lc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ui.subVectors(t,e),Bn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Bn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ls.subVectors(r,n),rc.subVectors(t,n);let c=Is.dot(rc),l=Ls.dot(rc);if(c<=0&&l<=0)return e.copy(n);oc.subVectors(t,s);let u=Is.dot(oc),d=Ls.dot(oc);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Is,a);ac.subVectors(t,r);let p=Is.dot(ac),g=Ls.dot(ac);if(g>=0&&p<=g)return e.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ls,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Tu.subVectors(r,s),o=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(Tu,o);let f=1/(m+y+h);return a=y*f,o=h*f,e.copy(n).addScaledVector(Is,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},fo={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Tp(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uc(a,r,t+1/3),this.g=uc(a,r,t),this.b=uc(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ee.fromWorkingColorSpace(nn.copy(this),t),Math.round(sn(nn.r*255,0,255))*65536+Math.round(sn(nn.g*255,0,255))*256+Math.round(sn(nn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Pe){ee.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(fo);let n=Ka(Ui.h,fo.h,e),s=Ka(Ui.s,fo.s,e),r=Ka(Ui.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ot;ot.NAMES=Ad;var Hp=0,kn=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Hi(),this.name="",this.blending=Pn,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pn&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Cc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pe=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new P,po=new _t,Wt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}};var Yo=class extends Wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends Wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},kp=0,Rn=new qt,dc=new Ke,Ds=new P,_n=new vi,vr=new vi,Ye=new P,xe=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?Ko:Yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(_n.min,vr.min),_n.expandByPoint(Ye),Ye.addVectors(_n.max,vr.max),_n.expandByPoint(Ye)):(_n.expandByPoint(vr.min),_n.expandByPoint(vr.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ye.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(t,l),Ye.add(Ds)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let l=new P,u=new P,d=new P,h=new _t,p=new _t,g=new _t,y=new P,m=new P;function f(C,M,_){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,_),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),u.sub(l),d.sub(l),p.sub(h),g.sub(h);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(T),o[C].add(y),o[M].add(y),o[_].add(y),c[C].add(m),c[M].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,M=b.length;C<M;++C){let _=b[C],T=_.start,L=_.count;for(let I=T,U=T+L;I<U;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new P,x=new P,S=new P,E=new P;function w(C){S.fromBufferAttribute(s,C),E.copy(S);let M=o[C];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),x.crossVectors(E,M);let T=x.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,T)}for(let C=0,M=b.length;C<M;++C){let _=b[C],T=_.start,L=_.count;for(let I=T,U=T+L;I<U;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,d=new P;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new Wt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new qt,es=new Ur,mo=new Mi,Ru=new P,go=new P,yo=new P,xo=new P,fc=new P,_o=new P,Cu=new P,vo=new P,ft=class extends Ke{constructor(t=new xe,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(fc.fromBufferAttribute(d,t),a?_o.addScaledVector(fc,u):_o.addScaledVector(fc.sub(e),u))}e.add(_o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(mo.containsPoint(es.origin)===!1&&(es.intersectSphere(mo,Ru)===null||es.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Au.copy(r).invert(),es.copy(t.ray).applyMatrix4(Au),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,S=v;x<S;x+=3){let E=o.getX(x),w=o.getX(x+1),C=o.getX(x+2);s=Mo(this,f,t,n,l,u,d,E,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let b=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Mo(this,a,t,n,l,u,d,b,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,S=v;x<S;x+=3){let E=x,w=x+1,C=x+2;s=Mo(this,f,t,n,l,u,d,E,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let b=m,v=m+1,x=m+2;s=Mo(this,a,t,n,l,u,d,b,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vp(i,t,e,n,s,r,a,o){let c;if(t.side===$e?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ki,o),c===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:i}}function Mo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,go),i.getVertexPosition(c,yo),i.getVertexPosition(l,xo);let u=Vp(i,t,e,n,go,yo,xo,Cu);if(u){let d=new P;Fi.getBarycoord(Cu,go,yo,xo,d),s&&(u.uv=Fi.getInterpolatedAttribute(s,o,c,l,d,new _t)),r&&(u.uv1=Fi.getInterpolatedAttribute(r,o,c,l,d,new _t)),a&&(u.normal=Fi.getInterpolatedAttribute(a,o,c,l,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};Fi.getNormal(go,yo,xo,h.normal),u.face=h,u.barycoord=d}return u}var Ie=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(d,2));function g(y,m,f,b,v,x,S,E,w,C,M){let _=x/w,T=S/C,L=x/2,I=S/2,U=E/2,k=w+1,N=C+1,W=0,z=0,Q=new P;for(let et=0;et<N;et++){let pt=et*T-I;for(let Lt=0;Lt<k;Lt++){let Yt=Lt*_-L;Q[y]=Yt*b,Q[m]=pt*v,Q[f]=U,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[f]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Lt/w),d.push(1-et/C),W+=1}}for(let et=0;et<C;et++)for(let pt=0;pt<w;pt++){let Lt=h+pt+k*et,Yt=h+pt+k*(et+1),K=h+(pt+1)+k*(et+1),nt=h+(pt+1)+k*et;c.push(Lt,Yt,nt),c.push(Yt,K,nt),z+=6}o.addGroup(p,z,M),p+=z,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Wp={clone:Js,merge:ln},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zo=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new P,Pu=new _t,Iu=new _t,rn=class extends Zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,xl=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new rn(Us,Ns,t,e);r.layers=this.layers,this.add(r);let a=new rn(Us,Ns,t,e);a.layers=this.layers,this.add(a);let o=new rn(Us,Ns,t,e);o.layers=this.layers,this.add(o);let c=new rn(Us,Ns,t,e);c.layers=this.layers,this.add(c);let l=new rn(Us,Ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$o=class extends mn{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_l=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Oi});r.uniforms.tEquirect.value=e;let a=new ft(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=Cn),new xl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pc=new P,Yp=new P,Kp=new kt,pi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Mi,bo=new P,Nr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],b=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,h-l,m-p,x-f).normalize(),n[1].setComponents(c+r,h+l,m+p,x+f).normalize(),n[2].setComponents(c+a,h+u,m+g,x+b).normalize(),n[3].setComponents(c-a,h-u,m-g,x-b).normalize(),n[4].setComponents(c-o,h-d,m-y,x-v).normalize(),e===gi)n[5].setComponents(c+o,h+d,m+y,x+v).normalize();else if(e===Vo)n[5].setComponents(o,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zp(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var oe=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let b=f*h-a;for(let v=0;v<l;v++){let x=v*d-r;g.push(x,-b,0),y.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){let v=b+l*f,x=b+l*(f+1),S=b+1+l*(f+1),E=b+1+l*f;p.push(v,x,E),p.push(x,S,E)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,K0=`struct PhysicalMaterial {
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
}`,Z0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:$p,alphahash_pars_fragment:Jp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:c0,iridescence_fragment:l0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:y0,color_vertex:x0,common:_0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:M0,displacementmap_pars_vertex:b0,displacementmap_vertex:E0,emissivemap_fragment:w0,emissivemap_pars_fragment:S0,colorspace_fragment:T0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:V0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:U0,fog_fragment:N0,fog_pars_fragment:z0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:H0,lights_pars_begin:k0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:K0,lights_fragment_begin:Z0,lights_fragment_maps:$0,lights_fragment_end:J0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:cm,morphcolor_vertex:lm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:ym,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Em,packing:wm,premultiplied_alpha_fragment:Sm,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Lm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Um,skinbase_vertex:Nm,skinning_pars_vertex:zm,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:Hm,tonemapping_fragment:km,tonemapping_pars_fragment:Vm,transmission_fragment:Gm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:Km,background_vert:Zm,background_frag:$m,backgroundCube_vert:Jm,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:cg,meshbasic_vert:lg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:yg,meshphong_frag:xg,meshphysical_vert:_g,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Eg,points_frag:wg,shadow_vert:Sg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg},at={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ot(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ln([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ln([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ln([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ln([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ln([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ln([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ln([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ln([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ln([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ln([at.lights,at.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Eo={r:0,b:0,g:0},is=new un,Cg=new qt;function Pg(i,t,e,n,s,r,a){let o=new ot(0),c=r===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function y(b){let v=!1,x=g(b);x===null?f(o,c):x&&x.isColor&&(f(x,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===ma)?(u===void 0&&(u=new ft(new Ie(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Js(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(is)),u.material.toneMapped=ee.getTransfer(x.colorSpace)!==ue,(d!==x||h!==x.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ft(new oe(2,2),new Je({name:"BackgroundMaterial",uniforms:Js(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,v){b.getRGB(Eo,Rd(i)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:y,addToRenderList:m}}function Ig(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(_,T,L,I,U){let k=!1,N=d(I,L,T);r!==N&&(r=N,l(r.object)),k=p(_,I,L,U),k&&g(_,I,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(_,T,L,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,T,L){let I=L.wireframe===!0,U=n[_.id];U===void 0&&(U={},n[_.id]=U);let k=U[T.id];k===void 0&&(k={},U[T.id]=k);let N=k[I];return N===void 0&&(N=h(c()),k[I]=N),N}function h(_){let T=[],L=[],I=[];for(let U=0;U<e;U++)T[U]=0,L[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function p(_,T,L,I){let U=r.attributes,k=T.attributes,N=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let et=U[z],pt=k[z];if(pt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),et===void 0||et.attribute!==pt||pt&&et.data!==pt.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(_,T,L,I){let U={},k=T.attributes,N=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let et=k[z];et===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));let pt={};pt.attribute=et,et&&et.data&&(pt.data=et.data),U[z]=pt,N++}r.attributes=U,r.attributesNum=N,r.index=I}function y(){let _=r.newAttributes;for(let T=0,L=_.length;T<L;T++)_[T]=0}function m(_){f(_,0)}function f(_,T){let L=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;L[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),U[_]!==T&&(i.vertexAttribDivisor(_,T),U[_]=T)}function b(){let _=r.newAttributes,T=r.enabledAttributes;for(let L=0,I=T.length;L<I;L++)T[L]!==_[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function v(_,T,L,I,U,k,N){N===!0?i.vertexAttribIPointer(_,T,L,U,k):i.vertexAttribPointer(_,T,L,I,U,k)}function x(_,T,L,I){y();let U=I.attributes,k=L.getAttributes(),N=T.defaultAttributeValues;for(let W in k){let z=k[W];if(z.location>=0){let Q=U[W];if(Q===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let et=Q.normalized,pt=Q.itemSize,Lt=t.get(Q);if(Lt===void 0)continue;let Yt=Lt.buffer,K=Lt.type,nt=Lt.bytesPerElement,gt=K===i.INT||K===i.UNSIGNED_INT||Q.gpuType===ih;if(Q.isInterleavedBufferAttribute){let rt=Q.data,At=rt.stride,Dt=Q.offset;if(rt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<z.locationSize;Ot++)f(z.location+Ot,rt.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<z.locationSize;Ot++)m(z.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Ot=0;Ot<z.locationSize;Ot++)v(z.location+Ot,pt/z.locationSize,K,et,At*nt,(Dt+pt/z.locationSize*Ot)*nt,gt)}else{if(Q.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)f(z.location+rt,Q.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let rt=0;rt<z.locationSize;rt++)v(z.location+rt,pt/z.locationSize,K,et,pt*nt,pt/z.locationSize*rt*nt,gt)}}else if(N!==void 0){let et=N[W];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(z.location,et);break;case 3:i.vertexAttrib3fv(z.location,et);break;case 4:i.vertexAttrib4fv(z.location,et);break;default:i.vertexAttrib1fv(z.location,et)}}}}b()}function S(){C();for(let _ in n){let T=n[_];for(let L in T){let I=T[L];for(let U in I)u(I[U].object),delete I[U];delete T[L]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let L in T){let I=T[L];for(let U in I)u(I[U].object),delete I[U];delete T[L]}delete n[_.id]}function w(_){for(let T in n){let L=n[T];if(L[_.id]===void 0)continue;let I=L[_.id];for(let U in I)u(I[U].object),delete I[U];delete L[_.id]}}function C(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,n,1)}function c(l,u,d,h){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Hn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let C=w===Hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==xi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Jn&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:E}}function Ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pi,o=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,v=b*4,x=f.clippingState||null;c.value=x,x=u(g,h,v,p);for(let S=0;S!==v;++S)x[S]=e[S];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==y;++v,x+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Ng(i){let t=new WeakMap;function e(a,o){return o===Fc?a.mapping=Ys:o===Oc&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fc||o===Oc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new _l(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jo=class extends Zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,Lu=[.125,.215,.35,.446,.526,.582],as=20,mc=new Jo,Du=new ot,gc=null,yc=0,xc=0,_c=!1,rs=(1+Math.sqrt(5))/2,zs=1/rs,Uu=[new P(-rs,zs,0),new P(rs,zs,0),new P(-zs,0,rs),new P(zs,0,rs),new P(0,rs,-zs),new P(0,rs,zs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,yc,xc),this._renderer.xr.enabled=_c,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Hr,format:Hn,colorSpace:nr,depthBuffer:!1},s=Nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Fg(r,t,e)}return s}_compileMaterial(t){let e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,n,s){let o=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Du),u.toneMapping=Bi,u.autoClear=!1;let p=new pe({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new ft(new Ie,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Du),y=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):b===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;wo(s,b*v,f>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Uu[(s-r-1)%Uu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ft(this._lodPlanes[s],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*as-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let f=[],b=0;for(let w=0;w<as;++w){let C=w/y,M=Math.exp(-C*C/2);f.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let x=this._sizeLods[s],S=3*x*(s>v-Vs?s-v+Vs:0),E=4*(this._cubeSize-x);wo(e,S,E,3*x,2*x),c.setRenderTarget(e),c.render(d,mc)}};function zg(i){let t=[],e=[],n=[],s=i,r=i-Vs+1+Lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Vs?c=Lu[a-i+Vs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,y=3,m=2,f=1,b=new Float32Array(y*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,C=E>2?0:-1,M=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(M,y*g*E),v.set(h,m*g*E);let _=[E,E,E,E,E,E];x.set(_,f*g*E)}let S=new xe;S.setAttribute("position",new Wt(b,y)),S.setAttribute("uv",new Wt(v,m)),S.setAttribute("faceIndex",new Wt(x,f)),t.push(S),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nu(i,t,e){let n=new _i(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fg(i,t,e){let n=new Float32Array(as),s=new P(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function zu(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Fu(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Og(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Fc||c===Oc,u=c===Ys||c===Ks;if(l||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new jo(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new jo(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let y=h.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)t.remove(y[m])}h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)t.update(h[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,f=y.length;m<f;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(d){let h=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let b=p.array;y=p.version;for(let v=0,x=b.length;v<x;v+=3){let S=b[v+0],E=b[v+1],w=b[v+2];h.push(S,E,E,w,w,S)}}else if(g!==void 0){let b=g.array;y=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){let S=v+0,E=v+1,w=v+2;h.push(S,E,E,w,w,S)}}else return;let m=new(Td(h)?Ko:Yo)(h,1);m.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function kg(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,p){i.drawElements(n,p,r,h*a),e.update(p,n,1)}function l(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*a,g),e.update(p,n,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(h,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,y,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*y[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Vg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=o.attributes.position.count*v,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*S*4*d),w=new Xo(E,x,S,d);w.type=Jn,w.needsUpdate=!0;let C=v*4;for(let _=0;_<d;_++){let T=m[_],L=f[_],I=b[_],U=x*S*4*_;for(let k=0;k<T.count;k++){let N=k*C;p===!0&&(s.fromBufferAttribute(T,k),E[U+N+0]=s.x,E[U+N+1]=s.y,E[U+N+2]=s.z,E[U+N+3]=0),g===!0&&(s.fromBufferAttribute(L,k),E[U+N+4]=s.x,E[U+N+5]=s.y,E[U+N+6]=s.z,E[U+N+7]=0),y===!0&&(s.fromBufferAttribute(I,k),E[U+N+8]=s.x,E[U+N+9]=s.y,E[U+N+10]=s.z,E[U+N+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new _t(x,S)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Wg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Qo=class extends mn{constructor(t,e,n,s,r,a,o,c,l,u=Gs){if(u!==Gs&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Gs&&(n=cs),n===void 0&&u===$s&&(n=Zs),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:vn,this.minFilter=c!==void 0?c:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pd=new mn,Ou=new Qo(1,1),Id=new Xo,Ld=new yl,Dd=new $o,Bu=[],Hu=[],ku=new Float32Array(16),Vu=new Float32Array(9),Gu=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Gu.set(n),i.uniformMatrix2fv(this.addr,!1,Gu),Ge(e,n)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Ge(e,n)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),Ge(e,n)}}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Sd,r=Ou):r=Pd,e.setTexture2D(t||r,s)}function ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dd,s)}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function hy(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Kg;case 35674:return Zg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}function uy(i,t){i.uniform1fv(this.addr,t)}function dy(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function fy(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function py(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function my(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gy(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xy(i,t){i.uniform1iv(this.addr,t)}function _y(i,t){i.uniform2iv(this.addr,t)}function vy(i,t){i.uniform3iv(this.addr,t)}function My(i,t){i.uniform4iv(this.addr,t)}function by(i,t){i.uniform1uiv(this.addr,t)}function Ey(i,t){i.uniform2uiv(this.addr,t)}function wy(i,t){i.uniform3uiv(this.addr,t)}function Sy(i,t){i.uniform4uiv(this.addr,t)}function Ty(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pd,r[a])}function Ay(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function Ry(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Dd,r[a])}function Cy(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function Py(i){switch(i){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return yy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return vy;case 35669:case 35673:return My;case 5125:return by;case 36294:return Ey;case 36295:return wy;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}var vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hy(e.type)}},Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Py(e.type)}},bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,t){i.seq.push(t),i.map[t.id]=t}function Iy(i,t,e){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),a=vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wu(e,l===void 0?new vl(o,i,t):new Ml(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new bl(o),Wu(e,d)),e=d}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Iy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ly=37297,Dy=0;function Uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qu=new kt;function Ny(i){ee._getMatrix(qu,ee.workingColorSpace,i);let t=`mat3( ${qu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Uy(i.getShaderSource(t),a)}else return s}function zy(i,t){let e=Ny(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fy(i,t){let e;switch(t){case lp:e="Linear";break;case hp:e="Reinhard";break;case up:e="Cineon";break;case nh:e="ACESFilmic";break;case fp:e="AgX";break;case pp:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new P;function Oy(){ee.getLuminanceCoefficients(So);let i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Hy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ky(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cr(i){return i!==""}function Ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(Vy,Wy)}var Gy=new Map;function Wy(i,t){let e=Gt[t];if(e===void 0){let n=Gy.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(Xy,qy)}function qy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Yy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ky(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Ks:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function $y(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case cp:t="ENVMAP_BLENDING_ADD";break}return t}function Jy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Yy(e),l=Ky(e),u=Zy(e),d=$y(e),h=Jy(e),p=By(e),g=Hy(r),y=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(m=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,zy("linearToOutputTexel",e.outputColorSpace),Oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=El(a),a=Ku(a,e),a=Zu(a,e),o=El(o),o=Ku(o,e),o=Zu(o,e),a=$u(a),o=$u(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=b+m+a,x=b+f+o,S=Xu(s,s.VERTEX_SHADER,v),E=Xu(s,s.FRAGMENT_SHADER,x);s.attachShader(y,S),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(y).trim(),I=s.getShaderInfoLog(S).trim(),U=s.getShaderInfoLog(E).trim(),k=!0,N=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,E);else{let W=Yu(s,S,"vertex"),z=Yu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+W+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||U==="")&&(N=!1);N&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:f}})}s.deleteShader(S),s.deleteShader(E),C=new Xs(s,y),M=ky(s,y)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Ly)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=E,this}var Qy=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sl(t),e.set(t,n)),n}},Sl=class{constructor(t){this.id=Qy++,this.code=t,this.usedTimes=0}};function tx(i,t,e,n,s,r,a){let o=new qo,c=new wl,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,T,L,I){let U=L.fog,k=I.geometry,N=M.isMeshStandardMaterial?L.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),z=W&&W.mapping===ma?W.image.height:null,Q=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pt=et!==void 0?et.length:0,Lt=0;k.morphAttributes.position!==void 0&&(Lt=1),k.morphAttributes.normal!==void 0&&(Lt=2),k.morphAttributes.color!==void 0&&(Lt=3);let Yt,K,nt,gt;if(Q){let le=Kn[Q];Yt=le.vertexShader,K=le.fragmentShader}else Yt=M.vertexShader,K=M.fragmentShader,c.update(M),nt=c.getVertexShaderID(M),gt=c.getFragmentShaderID(M);let rt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Dt=I.isInstancedMesh===!0,Ot=I.isBatchedMesh===!0,we=!!M.map,Qt=!!M.matcap,ze=!!W,H=!!M.aoMap,Tn=!!M.lightMap,$t=!!M.bumpMap,Jt=!!M.normalMap,Pt=!!M.displacementMap,Se=!!M.emissiveMap,Rt=!!M.metalnessMap,D=!!M.roughnessMap,A=M.anisotropy>0,G=M.clearcoat>0,$=M.dispersion>0,tt=M.iridescence>0,Z=M.sheen>0,wt=M.transmission>0,lt=A&&!!M.anisotropyMap,mt=G&&!!M.clearcoatMap,te=G&&!!M.clearcoatNormalMap,it=G&&!!M.clearcoatRoughnessMap,yt=tt&&!!M.iridescenceMap,It=tt&&!!M.iridescenceThicknessMap,Ut=Z&&!!M.sheenColorMap,xt=Z&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Vt=!!M.specularColorMap,Me=!!M.specularIntensityMap,F=wt&&!!M.transmissionMap,ct=wt&&!!M.thicknessMap,Y=!!M.gradientMap,J=!!M.alphaMap,dt=M.alphaTest>0,ht=!!M.alphaHash,Bt=!!M.extensions,Ue=Bi;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let tn={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:K,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&I._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&I.instanceColor!==null,instancingMorph:Dt&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:nr,alphaToCoverage:!!M.alphaToCoverage,map:we,matcap:Qt,envMap:ze,envMapMode:ze&&W.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:Tn,bumpMap:$t,normalMap:Jt,displacementMap:h&&Pt,emissiveMap:Se,normalMapObjectSpace:Jt&&M.normalMapType===xp,normalMapTangentSpace:Jt&&M.normalMapType===hh,metalnessMap:Rt,roughnessMap:D,anisotropy:A,anisotropyMap:lt,clearcoat:G,clearcoatMap:mt,clearcoatNormalMap:te,clearcoatRoughnessMap:it,dispersion:$,iridescence:tt,iridescenceMap:yt,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:jt,specularColorMap:Vt,specularIntensityMap:Me,transmission:wt,transmissionMap:F,thicknessMap:ct,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Pn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:dt,alphaHash:ht,combine:M.combine,mapUv:we&&y(M.map.channel),aoMapUv:H&&y(M.aoMap.channel),lightMapUv:Tn&&y(M.lightMap.channel),bumpMapUv:$t&&y(M.bumpMap.channel),normalMapUv:Jt&&y(M.normalMap.channel),displacementMapUv:Pt&&y(M.displacementMap.channel),emissiveMapUv:Se&&y(M.emissiveMap.channel),metalnessMapUv:Rt&&y(M.metalnessMap.channel),roughnessMapUv:D&&y(M.roughnessMap.channel),anisotropyMapUv:lt&&y(M.anisotropyMap.channel),clearcoatMapUv:mt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&y(M.sheenRoughnessMap.channel),specularMapUv:jt&&y(M.specularMap.channel),specularColorMapUv:Vt&&y(M.specularColorMap.channel),specularIntensityMapUv:Me&&y(M.specularIntensityMap.channel),transmissionMapUv:F&&y(M.transmissionMap.channel),thicknessMapUv:ct&&y(M.thicknessMap.channel),alphaMapUv:J&&y(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Jt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(we||J),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:we&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Se&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===$e,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(b(_,M),v(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=g[M.type],T;if(_){let L=Kn[_];T=Wp.clone(L.uniforms)}else T=M.uniforms;return T}function S(M,_){let T;for(let L=0,I=u.length;L<I;L++){let U=u[L];if(U.cacheKey===_){T=U,++T.usedTimes;break}}return T===void 0&&(T=new jy(i,_,M,r),u.push(T)),T}function E(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:C}}function ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,p,g,y,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),t++,f}function o(d,h,p,g,y,m){let f=a(d,h,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,h,p,g,y,m){let f=a(d,h,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,h){e.length>1&&e.sort(d||nx),n.length>1&&n.sort(h||ju),s.length>1&&s.sort(h||ju)}function u(){for(let d=t,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qu,i.set(n,[a])):s>=r.length?(a=new Qu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ot};break;case"SpotLight":e={position:new P,direction:new P,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ox=0;function ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){let t=new sx,e=rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new qt,a=new qt;function o(l){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,b=0,v=0,x=0,S=0,E=0,w=0;l.sort(ax);for(let M=0,_=l.length;M<_;M++){let T=l[M],L=T.color,I=T.intensity,U=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=L.r*I,d+=L.g*I,h+=L.b*I;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],I);w++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,z=e.get(T);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=T.shadow.matrix,b++}n.directional[p]=N,p++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(L).multiplyScalar(I),N.distance=U,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[y]=N;let W=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,W.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[y]=W.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=k,x++}y++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(L).multiplyScalar(I),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=N,m++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let W=T.shadow,z=e.get(T);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=T.shadow.matrix,v++}n.point[g]=N,g++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(I),N.groundColor.copy(T.groundColor).multiplyScalar(I),n.hemi[f]=N,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==S||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=S,C.numLightProbes=w,n.version=ox++)}function c(l,u){let d=0,h=0,p=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let v=l[f];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function td(i){let t=new cx(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function lx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new td(i),t.set(s,[o])):r>=a.length?(o=new td(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tl=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`;function dx(i,t,e){let n=new Nr,s=new _t,r=new _t,a=new fe,o=new Tl({depthPacking:yp}),c=new Al,l={},u=e.maxTextureSize,d={[ki]:$e,[$e]:ki,[Kt]:Kt},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pd;let f=this.type;this.render=function(E,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Oi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=f!==fi&&this.type===fi,U=f===fi&&this.type!==fi;for(let k=0,N=E.length;k<N;k++){let W=E[k],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||I===!0||U===!0){let pt=this.type!==fi?{minFilter:vn,magFilter:vn}:{};z.map!==null&&z.map.dispose(),z.map=new _i(s.x,s.y,pt),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let et=z.getViewportCount();for(let pt=0;pt<et;pt++){let Lt=z.getViewport(pt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),L.viewport(a),z.updateMatrices(W,pt),n=z.getFrustum(),x(w,C,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===fi&&b(z,C),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,T)};function b(E,w){let C=t.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _i(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,C,h,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,C,p,y,null)}function v(E,w,C,M){let _=null,T=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)_=T;else if(_=C.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let L=_.uuid,I=w.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let k=U[I];k===void 0&&(k=_.clone(),U[I]=k,w.addEventListener("dispose",S)),_=k}if(_.visible=w.visible,_.wireframe=w.wireframe,M===fi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:d[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=C}return _}function x(E,w,C,M,_){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===fi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let I=t.update(E),U=E.material;if(Array.isArray(U)){let k=I.groups;for(let N=0,W=k.length;N<W;N++){let z=k[N],Q=U[z.materialIndex];if(Q&&Q.visible){let et=v(E,Q,M,_);E.onBeforeShadow(i,E,w,C,I,et,z),i.renderBufferDirect(C,null,I,et,E,z),E.onAfterShadow(i,E,w,C,I,et,z)}}}else if(U.visible){let k=v(E,U,M,_);E.onBeforeShadow(i,E,w,C,I,k,null),i.renderBufferDirect(C,null,I,k,E,null),E.onAfterShadow(i,E,w,C,I,k,null)}}let L=E.children;for(let I=0,U=L.length;I<U;I++)x(L[I],w,C,M,_)}function S(E){E.target.removeEventListener("dispose",S);for(let C in l){let M=l[C],_=E.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var fx={[Pc]:Ic,[Lc]:Nc,[Dc]:zc,[qs]:Uc,[Ic]:Pc,[Nc]:Lc,[zc]:Dc,[Uc]:qs};function px(i,t){function e(){let F=!1,ct=new fe,Y=null,J=new fe(0,0,0,0);return{setMask:function(dt){Y!==dt&&!F&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){F=dt},setClear:function(dt,ht,Bt,Ue,tn){tn===!0&&(dt*=Ue,ht*=Ue,Bt*=Ue),ct.set(dt,ht,Bt,Ue),J.equals(ct)===!1&&(i.clearColor(dt,ht,Bt,Ue),J.copy(ct))},reset:function(){F=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,Y=null,J=null,dt=null;return{setReversed:function(ht){if(ct!==ht){let Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Ue=dt;dt=null,this.setClear(Ue)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?rt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!F&&(i.depthMask(ht),Y=ht)},setFunc:function(ht){if(ct&&(ht=fx[ht]),J!==ht){switch(ht){case Pc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ht}},setLocked:function(ht){F=ht},setClear:function(ht){dt!==ht&&(ct&&(ht=1-ht),i.clearDepth(ht),dt=ht)},reset:function(){F=!1,Y=null,J=null,dt=null,ct=!1}}}function s(){let F=!1,ct=null,Y=null,J=null,dt=null,ht=null,Bt=null,Ue=null,tn=null;return{setTest:function(le){F||(le?rt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(le){ct!==le&&!F&&(i.stencilMask(le),ct=le)},setFunc:function(le,Nn,oi){(Y!==le||J!==Nn||dt!==oi)&&(i.stencilFunc(le,Nn,oi),Y=le,J=Nn,dt=oi)},setOp:function(le,Nn,oi){(ht!==le||Bt!==Nn||Ue!==oi)&&(i.stencilOp(le,Nn,oi),ht=le,Bt=Nn,Ue=oi)},setLocked:function(le){F=le},setClear:function(le){tn!==le&&(i.clearStencil(le),tn=le)},reset:function(){F=!1,ct=null,Y=null,J=null,dt=null,ht=null,Bt=null,Ue=null,tn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,b=null,v=null,x=null,S=null,E=null,w=new ot(0,0,0),C=0,M=!1,_=null,T=null,L=null,I=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=W>=2);let Q=null,et={},pt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Yt=new fe().fromArray(pt),K=new fe().fromArray(Lt);function nt(F,ct,Y,J){let dt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(F,ht),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Y;Bt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ht}let gt={};gt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(qs),$t(!1),Jt(su),rt(i.CULL_FACE),H(Oi);function rt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function At(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Dt(F,ct){return d[F]!==ct?(i.bindFramebuffer(F,ct),d[F]=ct,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ot(F,ct){let Y=p,J=!1;if(F){Y=h.get(ct),Y===void 0&&(Y=[],h.set(ct,Y));let dt=F.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Bt=dt.length;ht<Bt;ht++)Y[ht]=i.COLOR_ATTACHMENT0+ht;Y.length=dt.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function we(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Qt={[os]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};Qt[qf]=i.MIN,Qt[Yf]=i.MAX;let ze={[Kf]:i.ZERO,[Zf]:i.ONE,[$f]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[np]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[ip]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function H(F,ct,Y,J,dt,ht,Bt,Ue,tn,le){if(F===Oi){y===!0&&(At(i.BLEND),y=!1);return}if(y===!1&&(rt(i.BLEND),y=!0),F!==Gf){if(F!==m||le!==M){if((f!==os||x!==os)&&(i.blendEquation(i.FUNC_ADD),f=os,x=os),le)switch(F){case Pn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case re:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case re:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,v=null,S=null,E=null,w.set(0,0,0),C=0,m=F,M=le}return}dt=dt||ct,ht=ht||Y,Bt=Bt||J,(ct!==f||dt!==x)&&(i.blendEquationSeparate(Qt[ct],Qt[dt]),f=ct,x=dt),(Y!==b||J!==v||ht!==S||Bt!==E)&&(i.blendFuncSeparate(ze[Y],ze[J],ze[ht],ze[Bt]),b=Y,v=J,S=ht,E=Bt),(Ue.equals(w)===!1||tn!==C)&&(i.blendColor(Ue.r,Ue.g,Ue.b,tn),w.copy(Ue),C=tn),m=F,M=!1}function Tn(F,ct){F.side===Kt?At(i.CULL_FACE):rt(i.CULL_FACE);let Y=F.side===$e;ct&&(Y=!Y),$t(Y),F.blending===Pn&&F.transparent===!1?H(Oi):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let J=F.stencilWrite;o.setTest(J),J&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function Jt(F){F!==kf?(rt(i.CULL_FACE),F!==T&&(F===su?i.cullFace(i.BACK):F===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),T=F}function Pt(F){F!==L&&(N&&i.lineWidth(F),L=F)}function Se(F,ct,Y){F?(rt(i.POLYGON_OFFSET_FILL),(I!==ct||U!==Y)&&(i.polygonOffset(ct,Y),I=ct,U=Y)):At(i.POLYGON_OFFSET_FILL)}function Rt(F){F?rt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function D(F){F===void 0&&(F=i.TEXTURE0+k-1),Q!==F&&(i.activeTexture(F),Q=F)}function A(F,ct,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+k-1:Y=Q);let J=et[Y];J===void 0&&(J={type:void 0,texture:void 0},et[Y]=J),(J.type!==F||J.texture!==ct)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(F,ct||gt[F]),J.type=F,J.texture=ct)}function G(){let F=et[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Yt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Yt.copy(F))}function xt(F){K.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function jt(F,ct){let Y=l.get(ct);Y===void 0&&(Y=new WeakMap,l.set(ct,Y));let J=Y.get(F);J===void 0&&(J=i.getUniformBlockIndex(ct,F.name),Y.set(F,J))}function Vt(F,ct){let J=l.get(ct).get(F);c.get(ct)!==J&&(i.uniformBlockBinding(ct,J,F.__bindingPointIndex),c.set(ct,J))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,et={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,b=null,v=null,x=null,S=null,E=null,w=new ot(0,0,0),C=0,M=!1,_=null,T=null,L=null,I=null,U=null,Yt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Dt,drawBuffers:Ot,useProgram:we,setBlending:H,setMaterial:Tn,setFlipSided:$t,setCullFace:Jt,setLineWidth:Pt,setPolygonOffset:Se,setScissorTest:Rt,activeTexture:D,bindTexture:A,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:yt,texImage3D:It,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:te,texStorage3D:it,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:Ut,viewport:xt,reset:Me}}function ed(i,t,e,n){let s=mx(n);switch(e){case _d:return i*t;case Md:return i*t;case bd:return i*t*2;case oh:return i*t/s.components*s.byteLength;case ah:return i*t/s.components*s.byteLength;case Ed:return i*t*2/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case vd:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case zo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case Gc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wd:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mx(i){switch(i){case xi:case gd:return{byteLength:1,components:1};case Dr:case yd:case Hr:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case cs:case ih:case Jn:return{byteLength:4,components:1};case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return p?new OffscreenCanvas(D,A):Go("canvas")}function y(D,A,G){let $=1,tt=Rt(D);if((tt.width>G||tt.height>G)&&($=G/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Z=Math.floor($*tt.width),wt=Math.floor($*tt.height);d===void 0&&(d=g(Z,wt));let lt=A?g(Z,wt):d;return lt.width=Z,lt.height=wt,lt.getContext("2d").drawImage(D,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+wt+")."),lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(D,A,G,$,tt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=A;if(A===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),A===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),A===i.RGBA){let wt=tt?ga:ee.getTransfer($);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=wt===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(D,A){let G;return D?A===null||A===cs||A===Zs?G=i.DEPTH24_STENCIL8:A===Jn?G=i.DEPTH32F_STENCIL8:A===Dr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===cs||A===Zs?G=i.DEPTH_COMPONENT24:A===Jn?G=i.DEPTH_COMPONENT32F:A===Dr&&(G=i.DEPTH_COMPONENT16),G}function S(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==vn&&D.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){let A=D.target;A.removeEventListener("dispose",E),C(A),A.isVideoTexture&&u.delete(A)}function w(D){let A=D.target;A.removeEventListener("dispose",w),_(A)}function C(D){let A=n.get(D);if(A.__webglInit===void 0)return;let G=D.source,$=h.get(G);if($){let tt=$[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(D),Object.keys($).length===0&&h.delete(G)}n.remove(D)}function M(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let G=D.source,$=h.get(G);delete $[A.__cacheKey],a.memory.textures--}function _(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let tt=0;tt<A.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)i.deleteFramebuffer(A.__webglFramebuffer[$]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=D.textures;for(let $=0,tt=G.length;$<tt;$++){let Z=n.get(G[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(D)}let T=0;function L(){T=0}function I(){let D=T;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function U(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function k(D,A){let G=n.get(D);if(D.isVideoTexture&&Pt(D),D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){let $=D.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,D,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function N(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function W(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function z(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){nt(G,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Q={[jn]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},et={[vn]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},pt={[_p]:i.NEVER,[Sp]:i.ALWAYS,[vp]:i.LESS,[Sd]:i.LEQUAL,[Mp]:i.EQUAL,[wp]:i.GEQUAL,[bp]:i.GREATER,[Ep]:i.NOTEQUAL};function Lt(D,A){if(A.type===Jn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===Xa||A.magFilter===so||A.magFilter===mi||A.minFilter===Cn||A.minFilter===Xa||A.minFilter===so||A.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Q[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,et[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,et[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===vn||A.minFilter!==so&&A.minFilter!==mi||A.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Yt(D,A){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));let $=A.source,tt=h.get($);tt===void 0&&(tt={},h.set($,tt));let Z=U(A);if(Z!==D.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[Z].usedTimes++;let wt=tt[D.__cacheKey];wt!==void 0&&(tt[D.__cacheKey].usedTimes--,wt.usedTimes===0&&M(A)),D.__cacheKey=Z,D.__webglTexture=tt[Z].texture}return G}function K(D,A,G){let $=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=i.TEXTURE_3D);let tt=Yt(D,A),Z=A.source;e.bindTexture($,D.__webglTexture,i.TEXTURE0+G);let wt=n.get(Z);if(Z.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let lt=ee.getPrimaries(ee.workingColorSpace),mt=A.colorSpace===zi?null:ee.getPrimaries(A.colorSpace),te=A.colorSpace===zi||lt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let it=y(A.image,!1,s.maxTextureSize);it=Se(A,it);let yt=r.convert(A.format,A.colorSpace),It=r.convert(A.type),Ut=v(A.internalFormat,yt,It,A.colorSpace,A.isVideoTexture);Lt($,A);let xt,jt=A.mipmaps,Vt=A.isVideoTexture!==!0,Me=wt.__version===void 0||tt===!0,F=Z.dataReady,ct=S(A,it);if(A.isDepthTexture)Ut=x(A.format===$s,A.type),Me&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ut,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ut,it.width,it.height,0,yt,It,null));else if(A.isDataTexture)if(jt.length>0){Vt&&Me&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,jt[0].width,jt[0].height);for(let Y=0,J=jt.length;Y<J;Y++)xt=jt[Y],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,xt.width,xt.height,yt,It,xt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,xt.width,xt.height,0,yt,It,xt.data);A.generateMipmaps=!1}else Vt?(Me&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,it.width,it.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,yt,It,it.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,it.width,it.height,0,yt,It,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Vt&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,jt[0].width,jt[0].height,it.depth);for(let Y=0,J=jt.length;Y<J;Y++)if(xt=jt[Y],A.format!==Hn)if(yt!==null)if(Vt){if(F)if(A.layerUpdates.size>0){let dt=ed(xt.width,xt.height,A.format,A.type);for(let ht of A.layerUpdates){let Bt=xt.data.subarray(ht*dt/xt.data.BYTES_PER_ELEMENT,(ht+1)*dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ht,xt.width,xt.height,1,yt,Bt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,yt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,xt.width,xt.height,it.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,yt,It,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,xt.width,xt.height,it.depth,0,yt,It,xt.data)}else{Vt&&Me&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,jt[0].width,jt[0].height);for(let Y=0,J=jt.length;Y<J;Y++)xt=jt[Y],A.format!==Hn?yt!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,xt.width,xt.height,yt,It,xt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,xt.width,xt.height,0,yt,It,xt.data)}else if(A.isDataArrayTexture)if(Vt){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,it.width,it.height,it.depth),F)if(A.layerUpdates.size>0){let Y=ed(it.width,it.height,A.format,A.type);for(let J of A.layerUpdates){let dt=it.data.subarray(J*Y/it.data.BYTES_PER_ELEMENT,(J+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,yt,It,dt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,it.width,it.height,it.depth,0,yt,It,it.data);else if(A.isData3DTexture)Vt?(Me&&e.texStorage3D(i.TEXTURE_3D,ct,Ut,it.width,it.height,it.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,it.width,it.height,it.depth,0,yt,It,it.data);else if(A.isFramebufferTexture){if(Me)if(Vt)e.texStorage2D(i.TEXTURE_2D,ct,Ut,it.width,it.height);else{let Y=it.width,J=it.height;for(let dt=0;dt<ct;dt++)e.texImage2D(i.TEXTURE_2D,dt,Ut,Y,J,0,yt,It,null),Y>>=1,J>>=1}}else if(jt.length>0){if(Vt&&Me){let Y=Rt(jt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Ut,Y.width,Y.height)}for(let Y=0,J=jt.length;Y<J;Y++)xt=jt[Y],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt,It,xt):e.texImage2D(i.TEXTURE_2D,Y,Ut,yt,It,xt);A.generateMipmaps=!1}else if(Vt){if(Me){let Y=Rt(it);e.texStorage2D(i.TEXTURE_2D,ct,Ut,Y.width,Y.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,It,it)}else e.texImage2D(i.TEXTURE_2D,0,Ut,yt,It,it);m(A)&&f($),wt.__version=Z.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function nt(D,A,G){if(A.image.length!==6)return;let $=Yt(D,A),tt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);let Z=n.get(tt);if(tt.version!==Z.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let wt=ee.getPrimaries(ee.workingColorSpace),lt=A.colorSpace===zi?null:ee.getPrimaries(A.colorSpace),mt=A.colorSpace===zi||wt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let te=A.isCompressedTexture||A.image[0].isCompressedTexture,it=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let J=0;J<6;J++)!te&&!it?yt[J]=y(A.image[J],!0,s.maxCubemapSize):yt[J]=it?A.image[J].image:A.image[J],yt[J]=Se(A,yt[J]);let It=yt[0],Ut=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),jt=v(A.internalFormat,Ut,xt,A.colorSpace),Vt=A.isVideoTexture!==!0,Me=Z.__version===void 0||$===!0,F=tt.dataReady,ct=S(A,It);Lt(i.TEXTURE_CUBE_MAP,A);let Y;if(te){Vt&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,jt,It.width,It.height);for(let J=0;J<6;J++){Y=yt[J].mipmaps;for(let dt=0;dt<Y.length;dt++){let ht=Y[dt];A.format!==Hn?Ut!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ht.width,ht.height,Ut,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ht.width,ht.height,Ut,xt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,jt,ht.width,ht.height,0,Ut,xt,ht.data)}}}else{if(Y=A.mipmaps,Vt&&Me){Y.length>0&&ct++;let J=Rt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,jt,J.width,J.height)}for(let J=0;J<6;J++)if(it){Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,yt[J].width,yt[J].height,Ut,xt,yt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,yt[J].width,yt[J].height,0,Ut,xt,yt[J].data);for(let dt=0;dt<Y.length;dt++){let Bt=Y[dt].image[J].image;Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Bt.width,Bt.height,Ut,xt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,jt,Bt.width,Bt.height,0,Ut,xt,Bt.data)}}else{Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,xt,yt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Ut,xt,yt[J]);for(let dt=0;dt<Y.length;dt++){let ht=Y[dt];Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Ut,xt,ht.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,jt,Ut,xt,ht.image[J])}}}m(A)&&f(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function gt(D,A,G,$,tt,Z){let wt=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),mt=v(G.internalFormat,wt,lt,G.colorSpace),te=n.get(A),it=n.get(G);if(it.__renderTarget=A,!te.__hasExternalTextures){let yt=Math.max(1,A.width>>Z),It=Math.max(1,A.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,mt,yt,It,A.depth,0,wt,lt,null):e.texImage2D(tt,Z,mt,yt,It,0,wt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Jt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,it.__webglTexture,0,$t(A)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(D,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let $=A.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Z=x(A.stencilBuffer,tt),wt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=$t(A);Jt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,D)}else{let $=A.textures;for(let tt=0;tt<$.length;tt++){let Z=$[tt],wt=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),mt=v(Z.internalFormat,wt,lt,Z.colorSpace),te=$t(A);G&&Jt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,mt,A.width,A.height):Jt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,mt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,mt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let tt=$.__webglTexture,Z=$t(A);if(A.depthTexture.format===Gs)Jt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(A.depthTexture.format===$s)Jt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Dt(D){let A=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=$}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");At(A.__webglFramebuffer,D)}else if(G){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=i.createRenderbuffer(),rt(A.__webglDepthbuffer[$],D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),rt(A.__webglDepthbuffer,D,!1);else{let $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(D,A,G){let $=n.get(D);A!==void 0&&gt($.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Dt(D)}function we(D){let A=D.texture,G=n.get(D),$=n.get(A);D.addEventListener("dispose",w);let tt=D.textures,Z=D.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=A.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let mt=0;mt<A.mipmaps.length;mt++)G.__webglFramebuffer[lt][mt]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(wt)for(let lt=0,mt=tt.length;lt<mt;lt++){let te=n.get(tt[lt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Jt(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let mt=tt[lt];G.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let te=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),yt=v(mt.internalFormat,te,it,mt.colorSpace,D.isXRRenderTarget===!0),It=$t(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,yt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)gt(G.__webglFramebuffer[lt][mt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else gt(G.__webglFramebuffer[lt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let lt=0,mt=tt.length;lt<mt;lt++){let te=tt[lt],it=n.get(te);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Lt(i.TEXTURE_2D,te),gt(G.__webglFramebuffer,D,te,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(te)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Lt(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)gt(G.__webglFramebuffer[mt],D,A,i.COLOR_ATTACHMENT0,lt,mt);else gt(G.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,lt,0);m(A)&&f(lt),e.unbindTexture()}D.depthBuffer&&Dt(D)}function Qt(D){let A=D.textures;for(let G=0,$=A.length;G<$;G++){let tt=A[G];if(m(tt)){let Z=b(D),wt=n.get(tt).__webglTexture;e.bindTexture(Z,wt),f(Z),e.unbindTexture()}}}let ze=[],H=[];function Tn(D){if(D.samples>0){if(Jt(D)===!1){let A=D.textures,G=D.width,$=D.height,tt=i.COLOR_BUFFER_BIT,Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(D),lt=A.length>1;if(lt)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);let te=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,tt,i.NEAREST),c===!0&&(ze.length=0,H.length=0,ze.push(i.COLOR_ATTACHMENT0+mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ze.push(Z),H.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);let te=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function $t(D){return Math.min(s.maxSamples,D.samples)}function Jt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pt(D){let A=a.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function Se(D,A){let G=D.colorSpace,$=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==nr&&G!==zi&&(ee.getTransfer(G)===ue?($!==Hn||tt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Ot,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Jt}function yx(i,t){function e(n,s=zi){let r,a=ee.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.BYTE;if(n===yd)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Hr)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===vd)return i.RGB;if(n===Hn)return i.RGBA;if(n===Md)return i.LUMINANCE;if(n===bd)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===Ed)return i.RG;if(n===ch)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===zo||n===Fo||n===Oo||n===Bo)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===kc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===al||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wd||n===ll||n===hl||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:_x,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null,y=new Cl,m=e.getContextAttributes(),f=null,b=null,v=[],x=[],S=new _t,E=null,w=new rn;w.viewport=new fe;let C=new rn;C.viewport=new fe;let M=[w,C],_=new Rl,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=v[K];return nt===void 0&&(nt=new Pr,v[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=v[K];return nt===void 0&&(nt=new Pr,v[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=v[K];return nt===void 0&&(nt=new Pr,v[K]=nt),nt.getHandSpace()};function I(K){let nt=x.indexOf(K.inputSource);if(nt===-1)return;let gt=v[nt];gt!==void 0&&(gt.update(K.inputSource,K.frame,l||a),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let K=0;K<v.length;K++){let nt=x[K];nt!==null&&(x[K]=null,v[K].disconnect(nt))}T=null,L=null,y.reset(),t.setRenderTarget(f),p=null,h=null,d=null,s=null,b=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new _i(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,gt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?$s:Gs,gt=m.stencil?Zs:cs);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(At),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new _i(h.textureWidth,h.textureHeight,{format:Hn,type:xi,depthTexture:new Qo(h.textureWidth,h.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(K){for(let nt=0;nt<K.removed.length;nt++){let gt=K.removed[nt],rt=x.indexOf(gt);rt>=0&&(x[rt]=null,v[rt].disconnect(gt))}for(let nt=0;nt<K.added.length;nt++){let gt=K.added[nt],rt=x.indexOf(gt);if(rt===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=x.length){x.push(gt),rt=Dt;break}else if(x[Dt]===null){x[Dt]=gt,rt=Dt;break}if(rt===-1)break}let At=v[rt];At&&At.connect(gt)}}let N=new P,W=new P;function z(K,nt,gt){N.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(gt.matrixWorld);let rt=N.distanceTo(W),At=nt.projectionMatrix.elements,Dt=gt.projectionMatrix.elements,Ot=At[14]/(At[10]-1),we=At[14]/(At[10]+1),Qt=(At[9]+1)/At[5],ze=(At[9]-1)/At[5],H=(At[8]-1)/At[0],Tn=(Dt[8]+1)/Dt[0],$t=Ot*H,Jt=Ot*Tn,Pt=rt/(-H+Tn),Se=Pt*-H;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Se),K.translateZ(Pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Rt=Ot+Pt,D=we+Pt,A=$t-Se,G=Jt+(rt-Se),$=Qt*we/D*Rt,tt=ze*we/D*Rt;K.projectionMatrix.makePerspective(A,G,$,tt,Rt,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let nt=K.near,gt=K.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(gt=y.depthFar)),_.near=C.near=w.near=nt,_.far=C.far=w.far=gt,(T!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,L=_.far),w.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,_.layers.mask=w.layers.mask|C.layers.mask;let rt=K.parent,At=_.cameras;Q(_,rt);for(let Dt=0;Dt<At.length;Dt++)Q(At[Dt],rt);At.length===2?z(_,w,C):_.projectionMatrix.copy(w.projectionMatrix),et(K,_,rt)};function et(K,nt,gt){gt===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=pl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let pt=null;function Lt(K,nt){if(u=nt.getViewerPose(l||a),g=nt,u!==null){let gt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let rt=!1;gt.length!==_.cameras.length&&(_.cameras.length=0,rt=!0);for(let Dt=0;Dt<gt.length;Dt++){let Ot=gt[Dt],we=null;if(p!==null)we=p.getViewport(Ot);else{let ze=d.getViewSubImage(h,Ot);we=ze.viewport,Dt===0&&(t.setRenderTargetTextures(b,ze.colorTexture,h.ignoreDepthValues?void 0:ze.depthStencilTexture),t.setRenderTarget(b))}let Qt=M[Dt];Qt===void 0&&(Qt=new rn,Qt.layers.enable(Dt),Qt.viewport=new fe,M[Dt]=Qt),Qt.matrix.fromArray(Ot.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ot.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(we.x,we.y,we.width,we.height),Dt===0&&(_.matrix.copy(Qt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),rt===!0&&_.cameras.push(Qt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let Dt=d.getDepthInformation(gt[0]);Dt&&Dt.isValid&&Dt.texture&&y.init(t,Dt,s.renderState)}}for(let gt=0;gt<v.length;gt++){let rt=x[gt],At=v[gt];rt!==null&&At!==void 0&&At.update(rt,nt,l||a)}pt&&pt(K,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Yt=new Cd;Yt.setAnimationLoop(Lt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}},ss=new un,Mx=new qt;function bx(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Rd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$e&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$e&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),v=b.envMap,x=b.envMapRotation;v&&(m.envMap.value=v,ss.copy(x),ss.x*=-1,ss.y*=-1,ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(ss)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ex(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let x=v.program;n.uniformBlockBinding(b,x)}function l(b,v){let x=s[b.id];x===void 0&&(g(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(b,S);let E=t.render.frame;r[b.id]!==E&&(h(b),r[b.id]=E)}function u(b){let v=d();b.__bindingPointIndex=v;let x=i.createBuffer(),S=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let v=s[b.id],x=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,w=x.length;E<w;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,_=C.length;M<_;M++){let T=C[M];if(p(T,E,M,S)===!0){let L=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],U=0;for(let k=0;k<I.length;k++){let N=I[k],W=y(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,L+U,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,x,S){let E=b.value,w=v+"_"+x;if(S[w]===void 0)return typeof E=="number"||typeof E=="boolean"?S[w]=E:S[w]=E.clone(),!0;{let C=S[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return S[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(b){let v=b.uniforms,x=0,S=16;for(let w=0,C=v.length;w<C;w++){let M=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,T=M.length;_<T;_++){let L=M[_],I=Array.isArray(L.value)?L.value:[L.value];for(let U=0,k=I.length;U<k;U++){let N=I[U],W=y(N),z=x%S,Q=z%W.boundary,et=z+Q;x+=Q,et!==0&&S-et<W.storage&&(x+=S-et),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=W.storage}}}let E=x%S;return E>0&&(x+=S-E),b.__size=x,b.__cache={},this}function y(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ta=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Bi,this.toneMappingExposure=1;let x=this,S=!1,E=0,w=0,C=null,M=-1,_=null,T=new fe,L=new fe,I=null,U=new ot(0),k=0,N=e.width,W=e.height,z=1,Q=null,et=null,pt=new fe(0,0,N,W),Lt=new fe(0,0,N,W),Yt=!1,K=new Nr,nt=!1,gt=!1,rt=new qt,At=new qt,Dt=new P,Ot=new fe,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ze(){return C===null?z:1}let H=n;function Tn(R,O){return e.getContext(R,O)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),H===null){let O="webgl2";if(H=Tn(O,R),H===null)throw Tn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let $t,Jt,Pt,Se,Rt,D,A,G,$,tt,Z,wt,lt,mt,te,it,yt,It,Ut,xt,jt,Vt,Me,F;function ct(){$t=new Bg(H),$t.init(),Vt=new yx(H,$t),Jt=new Dg(H,$t,t,Vt),Pt=new px(H,$t),Jt.reverseDepthBuffer&&h&&Pt.buffers.depth.setReversed(!0),Se=new Vg(H),Rt=new ex,D=new gx(H,$t,Pt,Rt,Jt,Vt,Se),A=new Ng(x),G=new Og(x),$=new Zp(H),Me=new Ig(H,$),tt=new Hg(H,$,Se,Me),Z=new Wg(H,tt,$,Se),Ut=new Gg(H,Jt,D),it=new Ug(Rt),wt=new tx(x,A,G,$t,Jt,Me,it),lt=new bx(x,Rt),mt=new ix,te=new lx($t),It=new Pg(x,A,G,Pt,Z,p,c),yt=new dx(x,Z,Jt),F=new Ex(H,Se,Jt,Pt),xt=new Lg(H,$t,Se),jt=new kg(H,$t,Se),Se.programs=wt.programs,x.capabilities=Jt,x.extensions=$t,x.properties=Rt,x.renderLists=mt,x.shadowMap=yt,x.state=Pt,x.info=Se}ct();let Y=new Pl(x,H);this.xr=Y,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=$t.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$t.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(N,W,!1))},this.getSize=function(R){return R.set(N,W)},this.setSize=function(R,O,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,W=O,e.width=Math.floor(R*z),e.height=Math.floor(O*z),X===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(N*z,W*z).floor()},this.setDrawingBufferSize=function(R,O,X){N=R,W=O,z=X,e.width=Math.floor(R*X),e.height=Math.floor(O*X),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,O,X,q){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,O,X,q),Pt.viewport(T.copy(pt).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,O,X,q){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,O,X,q),Pt.scissor(L.copy(Lt).multiplyScalar(z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(R){Pt.setScissorTest(Yt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(R=!0,O=!0,X=!0){let q=0;if(R){let B=!1;if(C!==null){let st=C.texture.format;B=st===lh||st===ch||st===ah}if(B){let st=C.texture.type,ut=st===xi||st===cs||st===Dr||st===Zs||st===sh||st===rh,vt=It.getClearColor(),Mt=It.getClearAlpha(),Nt=vt.r,Ht=vt.g,bt=vt.b;ut?(g[0]=Nt,g[1]=Ht,g[2]=bt,g[3]=Mt,H.clearBufferuiv(H.COLOR,0,g)):(y[0]=Nt,y[1]=Ht,y[2]=bt,y[3]=Mt,H.clearBufferiv(H.COLOR,0,y))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT),X&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),mt.dispose(),te.dispose(),Rt.dispose(),A.dispose(),G.dispose(),Z.dispose(),Me.dispose(),F.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",$h),Y.removeEventListener("sessionend",Jh),ji.stop()};function J(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Se.autoReset,O=yt.enabled,X=yt.autoUpdate,q=yt.needsUpdate,B=yt.type;ct(),Se.autoReset=R,yt.enabled=O,yt.autoUpdate=X,yt.needsUpdate=q,yt.type=B}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){let O=R.target;O.removeEventListener("dispose",Bt),Ue(O)}function Ue(R){tn(R),Rt.remove(R)}function tn(R){let O=Rt.get(R).programs;O!==void 0&&(O.forEach(function(X){wt.releaseProgram(X)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,X,q,B,st){O===null&&(O=we);let ut=B.isMesh&&B.matrixWorld.determinant()<0,vt=Of(R,O,X,q,B);Pt.setMaterial(q,ut);let Mt=X.index,Nt=1;if(q.wireframe===!0){if(Mt=tt.getWireframeAttribute(X),Mt===void 0)return;Nt=2}let Ht=X.drawRange,bt=X.attributes.position,ne=Ht.start*Nt,be=(Ht.start+Ht.count)*Nt;st!==null&&(ne=Math.max(ne,st.start*Nt),be=Math.min(be,(st.start+st.count)*Nt)),Mt!==null?(ne=Math.max(ne,0),be=Math.min(be,Mt.count)):bt!=null&&(ne=Math.max(ne,0),be=Math.min(be,bt.count));let Te=be-ne;if(Te<0||Te===1/0)return;Me.setup(B,q,vt,X,Mt);let pn,ae=xt;if(Mt!==null&&(pn=$.get(Mt),ae=jt,ae.setIndex(pn)),B.isMesh)q.wireframe===!0?(Pt.setLineWidth(q.wireframeLinewidth*ze()),ae.setMode(H.LINES)):ae.setMode(H.TRIANGLES);else if(B.isLine){let St=q.linewidth;St===void 0&&(St=1),Pt.setLineWidth(St*ze()),B.isLineSegments?ae.setMode(H.LINES):B.isLineLoop?ae.setMode(H.LINE_LOOP):ae.setMode(H.LINE_STRIP)}else B.isPoints?ae.setMode(H.POINTS):B.isSprite&&ae.setMode(H.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let St=B._multiDrawStarts,ai=B._multiDrawCounts,ce=B._multiDrawCount,zn=Mt?$.get(Mt).bytesPerElement:1,bs=Rt.get(q).currentProgram.getUniforms();for(let yn=0;yn<ce;yn++)bs.setValue(H,"_gl_DrawID",yn),ae.render(St[yn]/zn,ai[yn])}else if(B.isInstancedMesh)ae.renderInstances(ne,Te,B.count);else if(X.isInstancedBufferGeometry){let St=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ai=Math.min(X.instanceCount,St);ae.renderInstances(ne,Te,ai)}else ae.render(ne,Te)};function le(R,O,X){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,io(R,O,X),R.side=ki,R.needsUpdate=!0,io(R,O,X),R.side=Kt):io(R,O,X)}this.compile=function(R,O,X=null){X===null&&(X=R),f=te.get(X),f.init(O),v.push(f),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),R!==X&&R.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let vt=st[ut];le(vt,X,B),q.add(vt)}else le(st,X,B),q.add(st)}),v.pop(),f=null,q},this.compileAsync=function(R,O,X=null){let q=this.compile(R,O,X);return new Promise(B=>{function st(){if(q.forEach(function(ut){Rt.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){B(R);return}setTimeout(st,10)}$t.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Nn=null;function oi(R){Nn&&Nn(R)}function $h(){ji.stop()}function Jh(){ji.start()}let ji=new Cd;ji.setAnimationLoop(oi),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(R){Nn=R,Y.setAnimationLoop(R),R===null?ji.stop():ji.start()},Y.addEventListener("sessionstart",$h),Y.addEventListener("sessionend",Jh),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,O,C),f=te.get(R,v.length),f.init(O),v.push(f),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(At),gt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,gt),m=mt.get(R,b.length),m.init(),b.push(m),Y.enabled===!0&&Y.isPresenting===!0){let st=x.xr.getDepthSensingMesh();st!==null&&Wa(st,O,-1/0,x.sortObjects)}Wa(R,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,et),Qt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Qt&&It.addToRenderList(m,R),this.info.render.frame++,nt===!0&&it.beginShadows();let X=f.state.shadowsArray;yt.render(X,R,O),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){let st=O.cameras;if(B.length>0)for(let ut=0,vt=st.length;ut<vt;ut++){let Mt=st[ut];Qh(q,B,R,Mt)}Qt&&It.render(R);for(let ut=0,vt=st.length;ut<vt;ut++){let Mt=st[ut];jh(m,R,Mt,Mt.viewport)}}else B.length>0&&Qh(q,B,R,O),Qt&&It.render(R),jh(m,R,O);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,O),Me.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(f=v[v.length-1],nt===!0&&it.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Wa(R,O,X,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){q&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(At);let ut=Z.update(R),vt=R.material;vt.visible&&m.push(R,ut,vt,X,Ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){let ut=Z.update(R),vt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ot.copy(ut.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(At)),Array.isArray(vt)){let Mt=ut.groups;for(let Nt=0,Ht=Mt.length;Nt<Ht;Nt++){let bt=Mt[Nt],ne=vt[bt.materialIndex];ne&&ne.visible&&m.push(R,ut,ne,X,Ot.z,bt)}}else vt.visible&&m.push(R,ut,vt,X,Ot.z,null)}}let st=R.children;for(let ut=0,vt=st.length;ut<vt;ut++)Wa(st[ut],O,X,q)}function jh(R,O,X,q){let B=R.opaque,st=R.transmissive,ut=R.transparent;f.setupLightsView(X),nt===!0&&it.setGlobalState(x.clippingPlanes,X),q&&Pt.viewport(T.copy(q)),B.length>0&&no(B,O,X),st.length>0&&no(st,O,X),ut.length>0&&no(ut,O,X),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Qh(R,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new _i(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?Hr:xi,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let st=f.state.transmissionRenderTarget[q.id],ut=q.viewport||T;st.setSize(ut.z,ut.w);let vt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(U),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Qt&&It.render(X);let Mt=x.toneMapping;x.toneMapping=Bi;let Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),nt===!0&&it.setGlobalState(x.clippingPlanes,q),no(R,X,q),D.updateMultisampleRenderTarget(st),D.updateRenderTargetMipmap(st),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let bt=0,ne=O.length;bt<ne;bt++){let be=O[bt],Te=be.object,pn=be.geometry,ae=be.material,St=be.group;if(ae.side===Kt&&Te.layers.test(q.layers)){let ai=ae.side;ae.side=$e,ae.needsUpdate=!0,tu(Te,X,q,pn,ae,St),ae.side=ai,ae.needsUpdate=!0,Ht=!0}}Ht===!0&&(D.updateMultisampleRenderTarget(st),D.updateRenderTargetMipmap(st))}x.setRenderTarget(vt),x.setClearColor(U,k),Nt!==void 0&&(q.viewport=Nt),x.toneMapping=Mt}function no(R,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,st=R.length;B<st;B++){let ut=R[B],vt=ut.object,Mt=ut.geometry,Nt=q===null?ut.material:q,Ht=ut.group;vt.layers.test(X.layers)&&tu(vt,O,X,Mt,Nt,Ht)}}function tu(R,O,X,q,B,st){R.onBeforeRender(x,O,X,q,B,st),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(x,O,X,q,R,st),B.transparent===!0&&B.side===Kt&&B.forceSinglePass===!1?(B.side=$e,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,R,st),B.side=ki,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,R,st),B.side=Kt):x.renderBufferDirect(X,O,q,B,R,st),R.onAfterRender(x,O,X,q,B,st)}function io(R,O,X){O.isScene!==!0&&(O=we);let q=Rt.get(R),B=f.state.lights,st=f.state.shadowsArray,ut=B.state.version,vt=wt.getParameters(R,B.state,st,O,X),Mt=wt.getProgramCacheKey(vt),Nt=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?G:A).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Nt===void 0&&(R.addEventListener("dispose",Bt),Nt=new Map,q.programs=Nt);let Ht=Nt.get(Mt);if(Ht!==void 0){if(q.currentProgram===Ht&&q.lightsStateVersion===ut)return nu(R,vt),Ht}else vt.uniforms=wt.getUniforms(R),R.onBeforeCompile(vt,x),Ht=wt.acquireProgram(vt,Mt),Nt.set(Mt,Ht),q.uniforms=vt.uniforms;let bt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(bt.clippingPlanes=it.uniform),nu(R,vt),q.needsLights=Hf(R),q.lightsStateVersion=ut,q.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.directionalShadowMap.value=B.state.directionalShadowMap,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotShadowMap.value=B.state.spotShadowMap,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMap.value=B.state.pointShadowMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Ht,q.uniformsList=null,Ht}function eu(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Xs.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function nu(R,O){let X=Rt.get(R);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Of(R,O,X,q,B){O.isScene!==!0&&(O=we),D.resetTextureUnits();let st=O.fog,ut=q.isMeshStandardMaterial?O.environment:null,vt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:nr,Mt=(q.isMeshStandardMaterial?G:A).get(q.envMap||ut),Nt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ht=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),bt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,Te=Bi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=x.toneMapping);let pn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ae=pn!==void 0?pn.length:0,St=Rt.get(q),ai=f.state.lights;if(nt===!0&&(gt===!0||R!==_)){let An=R===_&&q.id===M;it.setState(q,R,An)}let ce=!1;q.version===St.__version?(St.needsLights&&St.lightsStateVersion!==ai.state.version||St.outputColorSpace!==vt||B.isBatchedMesh&&St.batching===!1||!B.isBatchedMesh&&St.batching===!0||B.isBatchedMesh&&St.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&St.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&St.instancing===!1||!B.isInstancedMesh&&St.instancing===!0||B.isSkinnedMesh&&St.skinning===!1||!B.isSkinnedMesh&&St.skinning===!0||B.isInstancedMesh&&St.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&St.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&St.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&St.instancingMorph===!1&&B.morphTexture!==null||St.envMap!==Mt||q.fog===!0&&St.fog!==st||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==it.numPlanes||St.numIntersection!==it.numIntersection)||St.vertexAlphas!==Nt||St.vertexTangents!==Ht||St.morphTargets!==bt||St.morphNormals!==ne||St.morphColors!==be||St.toneMapping!==Te||St.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,St.__version=q.version);let zn=St.currentProgram;ce===!0&&(zn=io(q,O,B));let bs=!1,yn=!1,mr=!1,Ae=zn.getUniforms(),Yn=St.uniforms;if(Pt.useProgram(zn.program)&&(bs=!0,yn=!0,mr=!0),q.id!==M&&(M=q.id,yn=!0),bs||_!==R){Pt.buffers.depth.getReversed()?(rt.copy(R.projectionMatrix),Cp(rt),Pp(rt),Ae.setValue(H,"projectionMatrix",rt)):Ae.setValue(H,"projectionMatrix",R.projectionMatrix),Ae.setValue(H,"viewMatrix",R.matrixWorldInverse);let Ri=Ae.map.cameraPosition;Ri!==void 0&&Ri.setValue(H,Dt.setFromMatrixPosition(R.matrixWorld)),Jt.logarithmicDepthBuffer&&Ae.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ae.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,yn=!0,mr=!0)}if(B.isSkinnedMesh){Ae.setOptional(H,B,"bindMatrix"),Ae.setOptional(H,B,"bindMatrixInverse");let An=B.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ae.setValue(H,"boneTexture",An.boneTexture,D))}B.isBatchedMesh&&(Ae.setOptional(H,B,"batchingTexture"),Ae.setValue(H,"batchingTexture",B._matricesTexture,D),Ae.setOptional(H,B,"batchingIdTexture"),Ae.setValue(H,"batchingIdTexture",B._indirectTexture,D),Ae.setOptional(H,B,"batchingColorTexture"),B._colorsTexture!==null&&Ae.setValue(H,"batchingColorTexture",B._colorsTexture,D));let gr=X.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0)&&Ut.update(B,X,zn),(yn||St.receiveShadow!==B.receiveShadow)&&(St.receiveShadow=B.receiveShadow,Ae.setValue(H,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Yn.envMap.value=Mt,Yn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Yn.envMapIntensity.value=O.environmentIntensity),yn&&(Ae.setValue(H,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&Bf(Yn,mr),st&&q.fog===!0&&lt.refreshFogUniforms(Yn,st),lt.refreshMaterialUniforms(Yn,q,z,W,f.state.transmissionRenderTarget[R.id]),Xs.upload(H,eu(St),Yn,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Xs.upload(H,eu(St),Yn,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ae.setValue(H,"center",B.center),Ae.setValue(H,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(H,"normalMatrix",B.normalMatrix),Ae.setValue(H,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let An=q.uniformsGroups;for(let Ri=0,Ci=An.length;Ri<Ci;Ri++){let iu=An[Ri];F.update(iu,zn),F.bind(iu,zn)}}return zn}function Bf(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Hf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,O,X){Rt.get(R.texture).__webglTexture=O,Rt.get(R.depthTexture).__webglTexture=X;let q=Rt.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,O){let X=Rt.get(R);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,X=0){C=R,E=O,w=X;let q=!0,B=null,st=!1,ut=!1;if(R){let Mt=Rt.get(R);if(Mt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(H.FRAMEBUFFER,null),q=!1;else if(Mt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Mt.__hasExternalTextures)D.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let bt=R.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Rt.has(bt)&&(R.width!==bt.image.width||R.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}let Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ut=!0);let Ht=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?B=Ht[O][X]:B=Ht[O],st=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?B=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[X]:B=Ht,T.copy(R.viewport),L.copy(R.scissor),I=R.scissorTest}else T.copy(pt).multiplyScalar(z).floor(),L.copy(Lt).multiplyScalar(z).floor(),I=Yt;if(Pt.bindFramebuffer(H.FRAMEBUFFER,B)&&q&&Pt.drawBuffers(R,B),Pt.viewport(T),Pt.scissor(L),Pt.setScissorTest(I),st){let Mt=Rt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,X)}else if(ut){let Mt=Rt.get(R.texture),Nt=O||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.__webglTexture,X||0,Nt)}M=-1},this.readRenderTargetPixels=function(R,O,X,q,B,st,ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){Pt.bindFramebuffer(H.FRAMEBUFFER,vt);try{let Mt=R.texture,Nt=Mt.format,Ht=Mt.type;if(!Jt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&X>=0&&X<=R.height-B&&H.readPixels(O,X,q,B,Vt.convert(Nt),Vt.convert(Ht),st)}finally{let Mt=C!==null?Rt.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(R,O,X,q,B,st,ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){let Mt=R.texture,Nt=Mt.format,Ht=Mt.type;if(!Jt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=R.width-q&&X>=0&&X<=R.height-B){Pt.bindFramebuffer(H.FRAMEBUFFER,vt);let bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.bufferData(H.PIXEL_PACK_BUFFER,st.byteLength,H.STREAM_READ),H.readPixels(O,X,q,B,Vt.convert(Nt),Vt.convert(Ht),0);let ne=C!==null?Rt.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,ne);let be=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Rp(H,be,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,st),H.deleteBuffer(bt),H.deleteSync(be),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,O=null,X=0){R.isTexture!==!0&&(Rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,R=arguments[1]);let q=Math.pow(2,-X),B=Math.floor(R.image.width*q),st=Math.floor(R.image.height*q),ut=O!==null?O.x:0,vt=O!==null?O.y:0;D.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,ut,vt,B,st),Pt.unbindTexture()},this.copyTextureToTexture=function(R,O,X=null,q=null,B=0){R.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let st,ut,vt,Mt,Nt,Ht,bt,ne,be,Te=R.isCompressedTexture?R.mipmaps[B]:R.image;X!==null?(st=X.max.x-X.min.x,ut=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,Mt=X.min.x,Nt=X.min.y,Ht=X.isBox3?X.min.z:0):(st=Te.width,ut=Te.height,vt=Te.depth||1,Mt=0,Nt=0,Ht=0),q!==null?(bt=q.x,ne=q.y,be=q.z):(bt=0,ne=0,be=0);let pn=Vt.convert(O.format),ae=Vt.convert(O.type),St;O.isData3DTexture?(D.setTexture3D(O,0),St=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),St=H.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),St=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let ai=H.getParameter(H.UNPACK_ROW_LENGTH),ce=H.getParameter(H.UNPACK_IMAGE_HEIGHT),zn=H.getParameter(H.UNPACK_SKIP_PIXELS),bs=H.getParameter(H.UNPACK_SKIP_ROWS),yn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Mt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Nt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ht);let mr=R.isDataArrayTexture||R.isData3DTexture,Ae=O.isDataArrayTexture||O.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Yn=Rt.get(R),gr=Rt.get(O),An=Rt.get(Yn.__renderTarget),Ri=Rt.get(gr.__renderTarget);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,An.__webglFramebuffer),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ci=0;Ci<vt;Ci++)mr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,B,Ht+Ci),R.isDepthTexture?(Ae&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.get(O).__webglTexture,B,be+Ci),H.blitFramebuffer(Mt,Nt,st,ut,bt,ne,st,ut,H.DEPTH_BUFFER_BIT,H.NEAREST)):Ae?H.copyTexSubImage3D(St,B,bt,ne,be+Ci,Mt,Nt,st,ut):H.copyTexSubImage2D(St,B,bt,ne,be+Ci,Mt,Nt,st,ut);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ae?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(St,B,bt,ne,be,st,ut,vt,pn,ae,Te.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(St,B,bt,ne,be,st,ut,vt,pn,Te.data):H.texSubImage3D(St,B,bt,ne,be,st,ut,vt,pn,ae,Te):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,B,bt,ne,st,ut,pn,ae,Te.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,B,bt,ne,Te.width,Te.height,pn,Te.data):H.texSubImage2D(H.TEXTURE_2D,B,bt,ne,st,ut,pn,ae,Te);H.pixelStorei(H.UNPACK_ROW_LENGTH,ai),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ce),H.pixelStorei(H.UNPACK_SKIP_PIXELS,zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,bs),H.pixelStorei(H.UNPACK_SKIP_IMAGES,yn),B===0&&O.generateMipmaps&&H.generateMipmap(St),Pt.unbindTexture()},this.copyTextureToTexture3D=function(R,O,X=null,q=null,B=0){return R.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,R=arguments[2],O=arguments[3],B=arguments[4]||0),Rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,X,q,B)},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,Pt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}},ea=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var js=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Il=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new P,na=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Wt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gn=class extends kn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Mr=new P,Os=new P,Bs=new P,Hs=new _t,br=new _t,Ud=new qt,To=new P,Er=new P,Ao=new P,nd=new _t,Mc=new _t,id=new _t,Mn=class extends Ke{constructor(t=new gn){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Il(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new na(n,3,0,!1)),Fs.setAttribute("uv",new na(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ro(To.set(-.5,-.5,0),Bs,a,Os,s,r),Ro(Er.set(.5,-.5,0),Bs,a,Os,s,r),Ro(Ao.set(.5,.5,0),Bs,a,Os,s,r),nd.set(0,0),Mc.set(1,0),id.set(1,1);let o=t.ray.intersectTriangle(To,Er,Ao,!1,Mr);if(o===null&&(Ro(Er.set(-.5,.5,0),Bs,a,Os,s,r),Mc.set(0,1),o=t.ray.intersectTriangle(To,Ao,Er,!1,Mr),o===null))return;let c=t.ray.origin.distanceTo(Mr);c<t.near||c>t.far||e.push({distance:c,point:Mr.clone(),uv:Fi.getInterpolation(Mr,To,Er,Ao,nd,Mc,id,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ro(i,t,e,n,s,r){Hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Hs.x-s*Hs.y,br.y=s*Hs.x+r*Hs.y):br.copy(Hs),i.copy(t),i.x+=br.x,i.y+=br.y,i.applyMatrix4(Ud)}var Ll=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=vn,u=vn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends Wt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new qt,sd=new qt,Co=[],rd=new vi,wx=new qt,wr=new ft,Sr=new Mi,Gi=class extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),rd.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Sr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),sd.multiplyMatrices(n,ks),wr.matrixWorld=sd,wr.raycast(t,Co);for(let a=0,o=Co.length;a<o;a++){let c=Co[a];c.instanceId=r,c.object=this,e.push(c)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,oh,Jn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zr=class extends kn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new P,ra=new P,od=new qt,Tr=new Ur,Po=new Mi,bc=new P,ad=new P,oa=class extends Ke{constructor(t=new xe,e=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;od.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=l){let f=u.getX(y),b=u.getX(y+1),v=Io(this,t,Tr,c,f,b);v&&e.push(v)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(p),f=Io(this,t,Tr,c,y,m);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=l){let f=Io(this,t,Tr,c,y,y+1);f&&e.push(f)}if(this.isLineLoop){let y=Io(this,t,Tr,c,g-1,p);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Io(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,bc,ad)>n)return;bc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bc);if(!(c<t.near||c>t.far))return{distance:c,point:ad.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Fr=class extends kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cd=new qt,Dl=new Ur,Lo=new Mi,Do=new P,ls=class extends Ke{constructor(t=new xe,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;cd.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(cd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=h,y=p;g<y;g++){let m=l.getX(g);Do.fromBufferAttribute(d,m),ld(Do,m,c,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,y=p;g<y;g++)Do.fromBufferAttribute(d,g),ld(Do,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ld(i,t,e,n,s,r,a){let o=Dl.distanceSqToPoint(i);if(o<e){let c=new P;Dl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var In=class extends mn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new _t:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new qt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(sn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(sn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},aa=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*d+this.aX,l=h*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends aa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Uo=new P,Ec=new dh,wc=new dh,Sc=new dh,Or=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Uo.subVectors(s[0],s[1]).add(s[0]),l=Uo);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ec.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,y,m),wc.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,y,m),Sc.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),wc.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Sc.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Ec.calc(c),wc.calc(c),Sc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Sx(i,t){let e=1-i;return e*e*t}function Tx(i,t){return 2*(1-i)*i*t}function Ax(i,t){return i*i*t}function Ir(i,t,e,n){return Sx(i,t)+Tx(i,e)+Ax(i,n)}function Rx(i,t){let e=1-i;return e*e*e*t}function Cx(i,t){let e=1-i;return 3*e*e*i*t}function Px(i,t){return 3*(1-i)*i*i*t}function Ix(i,t){return i*i*i*t}function Lr(i,t,e,n,s){return Rx(i,t)+Cx(i,e)+Px(i,n)+Ix(i,s)}var Nl=class extends Vn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends Vn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y),Lr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends Vn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Vn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends Vn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(t,s.x,r.x,a.x),Ir(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qs=class extends Vn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(t,s.x,r.x,a.x),Ir(t,s.y,r.y,a.y),Ir(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(hd(o,c.x,l.x,u.x,d.x),hd(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Lx=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Or,CubicBezierCurve:Nl,CubicBezierCurve3:zl,EllipseCurve:aa,LineCurve:Fl,LineCurve3:Ol,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Qs,SplineCurve:Hl});var _e=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],g=0,y=[],m=n/2,f=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function b(){let x=new P,S=new P,E=0,w=(e-t)/n;for(let C=0;C<=r;C++){let M=[],_=C/r,T=_*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,U=I*c+o,k=Math.sin(U),N=Math.cos(U);S.x=T*k,S.y=-_*n+m,S.z=T*N,d.push(S.x,S.y,S.z),x.set(k,w,N).normalize(),h.push(x.x,x.y,x.z),p.push(I,1-_),M.push(g++)}y.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let _=y[M][C],T=y[M+1][C],L=y[M+1][C+1],I=y[M][C+1];(t>0||M!==0)&&(u.push(_,T,I),E+=3),(e>0||M!==r-1)&&(u.push(T,L,I),E+=3)}l.addGroup(f,E,0),f+=E}function v(x){let S=g,E=new _t,w=new P,C=0,M=x===!0?t:e,_=x===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*_,0),h.push(0,_,0),p.push(.5,.5),g++;let T=g;for(let L=0;L<=s;L++){let U=L/s*c+o,k=Math.cos(U),N=Math.sin(U);w.x=M*N,w.y=m*_,w.z=M*k,d.push(w.x,w.y,w.z),h.push(0,_,0),E.x=k*.5+.5,E.y=N*.5*_+.5,p.push(E.x,E.y),g++}for(let L=0;L<s;L++){let I=S+L,U=T+L;x===!0?u.push(U,U+1,I):u.push(U+1,U,I),C+=3}l.addGroup(f,C,x===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kl=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new P,x=new P,S=new P;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],x),p(e[E+2],S),c(v,x,S,b)}function c(b,v,x,S){let E=S+1,w=[];for(let C=0;C<=E;C++){w[C]=[];let M=b.clone().lerp(x,C/E),_=v.clone().lerp(x,C/E),T=E-C;for(let L=0;L<=T;L++)L===0&&C===E?w[C][L]=M:w[C][L]=M.clone().lerp(_,L/T)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){let _=Math.floor(M/2);M%2===0?(h(w[C][_+1]),h(w[C+1][_]),h(w[C][_])):(h(w[C][_+1]),h(w[C+1][_+1]),h(w[C+1][_]))}}function l(b){let v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(b),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let b=new P;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let x=m(b)/2/Math.PI+.5,S=f(b)/Math.PI+.5;a.push(x,1-S)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let v=a[b+0],x=a[b+2],S=a[b+4],E=Math.max(v,x,S),w=Math.min(v,x,S);E>.9&&w<.1&&(v<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,v){let x=b*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let b=new P,v=new P,x=new P,S=new P,E=new _t,w=new _t,C=new _t;for(let M=0,_=0;M<r.length;M+=9,_+=6){b.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),E.set(a[_+0],a[_+1]),w.set(a[_+2],a[_+3]),C.set(a[_+4],a[_+5]),S.copy(b).add(v).add(x).divideScalar(3);let T=m(S);y(E,_+0,b,T),y(w,_+2,v,T),y(C,_+4,x,T)}}function y(b,v,x,S){S<0&&b.x===1&&(a[v]=b.x-1),x.x===0&&x.z===0&&(a[v]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wi=class i extends kl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Le=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new P,h=new P,p=[],g=[],y=[],m=[];for(let f=0;f<=n;f++){let b=[],v=f/n,x=0;f===0&&a===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let E=S/e;d.x=-t*Math.cos(s+E*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+E*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(E+x,1-v),b.push(l++)}u.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let v=u[f][b+1],x=u[f][b],S=u[f+1][b],E=u[f+1][b+1];(f!==0||a>0)&&p.push(v,x,E),(f!==n-1||c<Math.PI)&&p.push(x,S,E)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tr=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new P,d=new P,h=new P;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,b=(s+1)*p+g;a.push(y,m,b),a.push(m,f,b)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ca=class i extends xe{constructor(t=new Qs(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new _t,u=new P,d=[],h=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),f()}function m(v){u=t.getPointAt(v/e,u);let x=a.normals[v],S=a.binormals[v];for(let E=0;E<=s;E++){let w=E/s*Math.PI*2,C=Math.sin(w),M=-Math.cos(w);c.x=M*x.x+C*S.x,c.y=M*x.y+C*S.y,c.z=M*x.z+C*S.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let S=(s+1)*(v-1)+(x-1),E=(s+1)*v+(x-1),w=(s+1)*v+x,C=(s+1)*(v-1)+x;g.push(S,E,C),g.push(E,w,C)}}function b(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ne=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var la=class extends kn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function No(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cu:r=t,o=2*e-n;break;case lu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:a=t,c=2*n-e;break;case lu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,f=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,v=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let S=0;S!==o;++S)r[S]=f*a[u+S]+b*a[l+S]+v*a[c+S]+x*a[d+S];return r}},Gl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Wl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Dx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[h+g]||y!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=dl;var hs=class extends Gn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ko;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Gn{};Xl.prototype.ValueTypeName="color";var ql=class extends Gn{};ql.prototype.ValueTypeName="number";var Yl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ha=class extends Gn{InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Gn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ko;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Gn{};Kl.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Ux=new Zl,$l=class{constructor(t){this.manager=t!==void 0?t:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ua=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tc=new qt,ud=new P,dd=new P,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fd=new qt,Ar=new P,Ac=new P,Jl=class extends da{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ar),Ac.copy(n.position),Ac.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ac),n.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd)}},fa=class extends Br{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jl=class extends da{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fh="\\[\\]\\.:\\/",Nx=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",zx="[^"+fh.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",ph),Ox=/(WCOD+)?/.source.replace("WCOD",zx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),kx=new RegExp("^"+Fx+Ox+Bx+Hx+"$"),Vx=["material","materials","bones","map"],Ql=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ql;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var je=Math.PI*2,Gx=new Set;function Ee(i=1){let t=i>>>0||1;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var se=(i,t,e)=>i<t?t:i>e?e:i,Zt=(i,t,e)=>i+(t-i)*e,Xe=(i,t,e)=>{let n=se((e-i)/(t-i),0,1);return n*n*(3-2*n)};function xa(i,t,e=0){let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function Wx(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),c=a*a*(3-2*a),l=xa(n,s,e),u=xa(n+1,s,e),d=xa(n,s+1,e),h=xa(n+1,s+1,e);return l+(u-l)*o+(d-l)*c+(l-u-d+h)*o*c}function We(i,t,e=4,n=0){let s=.5,r=0,a=0;for(let o=0;o<e;o++)r+=s*Wx(i,t,n+o*13.7),a+=s,i*=2.03,t*=2.01,s*=.5;return r/a}function sr(i,t,e=0){let n=0,s=[[1,2,.55],[2,3,.3],[4,5,.18],[7,6,.1],[11,9,.05]];for(let[r,a,o]of s)n+=o*Math.sin(je*(r*i+a*t)+e*1.7+1.9*Math.sin(je*(a*i-r*t)+e));return n/1.18}function Ln(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Wn(i,t,e){let n=Ln(i,t),s=n.getContext("2d"),r=s.createImageData(i,t),a=r.data,o=0;for(let c=0;c<t;c++)for(let l=0;l<i;l++){let u=e(l/(i-1||1),c/(t-1||1),l,c);a[o++]=se(u[0],0,255),a[o++]=se(u[1],0,255),a[o++]=se(u[2],0,255),a[o++]=u.length>3?se(u[3]*255,0,255):255}return s.putImageData(r,0,0),n}function Re(i,{wrap:t="repeat",shared:e=!0,aniso:n=4}={}){let s=new In(i);return s.colorSpace=Pe,t==="clamp"?s.wrapS=s.wrapT=$n:t==="x"?(s.wrapS=jn,s.wrapT=$n):s.wrapS=s.wrapT=jn,s.anisotropy=n,s.needsUpdate=!0,e&&Gx.add(s),s}var gh='"Lingxu Serif", "Noto Serif SC", "Songti SC", "STSong", "SimSun", "NSimSun", serif';function yh(i,t,e,n,s,r,a="rgba(26,32,31,0.42)",o=1.2){let c=e,l=n,u=r;i.strokeStyle=a,i.lineWidth=o,i.beginPath(),i.moveTo(c,l);let d=4+Math.floor(t()*5);for(let h=0;h<d;h++)u+=(t()-.5)*1.1,c+=Math.cos(u)*(s/d),l+=Math.sin(u)*(s/d),i.lineTo(c,l);i.stroke()}function Xx(i=256,t=256,e=3){return Wn(i,t,(n,s,r,a)=>{let o=We(r/46,a/46,4,e),c=We(r/6,a/6,2,e+11),l=We(r/90+5,a/90+2,3,e+23),u=.76+(o-.5)*.34+(c-.5)*.13+(l-.5)*.18;return[174*u,178*u,168*u]})}function qx(i){let t=i.getContext("2d"),e=Ee(77);for(let n=0;n<7;n++)yh(t,e,e()*i.width,e()*i.height,30+e()*60,e()*je,"rgba(24,30,29,0.36)",1+e());for(let n=0;n<9;n++){let s=t.createRadialGradient(0,0,0,0,0,20+e()*34);s.addColorStop(0,"rgba(86,104,62,0.24)"),s.addColorStop(1,"rgba(86,104,62,0)"),t.save(),t.translate(e()*i.width,e()*i.height),t.fillStyle=s,t.fillRect(-60,-60,120,120),t.restore()}return i}function Yx(i=512,t=512,e=7){let n=Ln(i,t),s=n.getContext("2d"),r=4,a=i/r,o=Ee(e*31+5);for(let c=0;c<r;c++)for(let l=0;l<r;l++){let u=.8+(o()-.5)*.18,d=[146*u,150*u,140*u];s.fillStyle=`rgb(${d[0]|0},${d[1]|0},${d[2]|0})`,s.fillRect(l*a,c*a,a,a);for(let h=0;h<900;h++){let p=l*a+o()*a,g=c*a+o()*a,y=.05+o()*.12;s.fillStyle=o()>.48?`rgba(235,232,215,${y})`:`rgba(24,30,28,${y})`;let m=.6+o()*1.6;s.fillRect(p,g,m,m)}for(let h=0;h<3;h++){let p=l*a+o()*a,g=c*a+o()*a,y=14+o()*34,m=s.createRadialGradient(p,g,0,p,g,y),f=o()>.4;m.addColorStop(0,f?"rgba(38,46,42,0.20)":"rgba(210,206,188,0.16)"),m.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=m,s.fillRect(p-y,g-y,y*2,y*2)}o()>.35&&yh(s,o,l*a+o()*a,c*a+o()*a,20+o()*40,o()*je,"rgba(22,28,27,0.38)",1+o()*.8)}s.strokeStyle="rgba(18,23,22,0.82)";for(let c=0;c<=r;c++)s.lineWidth=5,s.beginPath(),s.moveTo(0,c*a),s.lineTo(i,c*a),s.stroke(),s.beginPath(),s.moveTo(c*a,0),s.lineTo(c*a,t),s.stroke();s.strokeStyle="rgba(228,224,206,0.16)",s.lineWidth=1.2;for(let c=0;c<=r;c++)for(let l of[-3,0])s.beginPath(),s.moveTo(0,c*a+3+l),s.lineTo(i,c*a+3+l),s.stroke(),s.beginPath(),s.moveTo(c*a+3+l,0),s.lineTo(c*a+3+l,t),s.stroke();for(let c=0;c<42;c++){let l=o()>.5,u=Math.round(o()*r)*a+(o()-.5)*5,d=o()*(l?t:i),h=s.createRadialGradient(0,0,0,0,0,10+o()*22);h.addColorStop(0,`rgba(74,96,56,${.22+o()*.25})`),h.addColorStop(1,"rgba(74,96,56,0)"),s.save(),s.translate(l?u:d,l?d:u),s.fillStyle=h,s.fillRect(-40,-40,80,80),s.restore()}return n}function Kx(i=512,t=512,e=11){let n=Wn(i,t,(a,o,c,l)=>{let u=We(c/30,l/90,4,e)*.6+We(c/90,l/26,3,e+7)*.4,d=We(c/13,l/13,3,e+31),h=.52+(u-.5)*.62+(d-.5)*.22,p=.04*We(c/70,l/70,2,e+44)-.02;return[112*h*(1+p),118*h,114*h*(1-p)]}),s=n.getContext("2d"),r=Ee(e*17+3);for(let a=0;a<16;a++){let o=r()*i,c=r()*t*.5,l=s.createLinearGradient(o,c,o+(r()-.5)*20,c+80+r()*120);l.addColorStop(0,"rgba(14,20,20,0.42)"),l.addColorStop(1,"rgba(14,20,20,0)"),s.strokeStyle=l,s.lineWidth=1+r()*2.4,s.beginPath(),s.moveTo(o,c),s.bezierCurveTo(o+(r()-.5)*16,c+30,o+(r()-.5)*22,c+70,o+(r()-.5)*28,c+110+r()*80),s.stroke()}for(let a=0;a<12;a++){let o=s.createRadialGradient(0,0,0,0,0,24+r()*46);o.addColorStop(0,`rgba(66,88,54,${.16+r()*.18})`),o.addColorStop(1,"rgba(66,88,54,0)"),s.save(),s.translate(r()*i,r()*t),s.fillStyle=o,s.fillRect(-80,-80,160,160),s.restore()}for(let a=0;a<10;a++)yh(s,r,r()*i,r()*t,30+r()*70,r()*je,"rgba(8,12,12,0.55)",1+r()*1.6);return n}function Zx(i=256,t=512,e=5){return Wn(i,t,(n,s,r,a)=>{let o=.16*sr(n*2,s*1,e)+.06*sr(n*4,s*2,e+9),c=.5+.5*Math.sin(je*(n*9+o*4)),l=.5+.5*Math.sin(je*(n*31+o*9+.3)),u=We(r/26,a/40,2,e+3),d=.68+c*.26+(l-.5)*.1+(u-.5)*.16;return u>.72&&(d*=.82),[176*d,132*d,92*d]})}function $x(i=256,t=256,e=9){let n=Wn(i,t,(c,l,u,d)=>{let p=.72+(We(u/30,d/30,3,e)-.5)*.3;return[62*p,74*p,78*p]}),s=n.getContext("2d"),r=Ee(e*7+1),a=8,o=i/a;for(let c=0;c<a;c++){let l=c*o,u=s.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(10,14,15,0.62)"),u.addColorStop(.38,"rgba(182,196,196,0.22)"),u.addColorStop(.55,"rgba(182,196,196,0.10)"),u.addColorStop(.82,"rgba(8,12,13,0.55)"),u.addColorStop(1,"rgba(8,12,13,0.7)"),s.fillStyle=u,s.fillRect(l,0,o,t)}for(let c=0;c<t;c+=32){let l=s.createLinearGradient(0,c,0,c+32);l.addColorStop(0,"rgba(8,11,12,0.62)"),l.addColorStop(.16,"rgba(8,11,12,0.3)"),l.addColorStop(.34,"rgba(200,210,206,0.10)"),l.addColorStop(1,"rgba(8,11,12,0.12)"),s.fillStyle=l,s.fillRect(0,c,i,32)}for(let c=0;c<26;c++){let l=s.createRadialGradient(0,0,0,0,0,6+r()*16);l.addColorStop(0,`rgba(84,104,60,${.18+r()*.24})`),l.addColorStop(1,"rgba(84,104,60,0)"),s.save(),s.translate(r()*i,r()*t),s.fillStyle=l,s.fillRect(-30,-30,60,60),s.restore()}return n}function Jx(i=128,t=256,e=13){return Wn(i,t,(n,s,r,a)=>{let o=sr(n*5,s*1.2,e)*.5+.5,c=sr(n*13+.2,s*2.5,e+5)*.5+.5,l=.42+o*.42+(c-.5)*.26,u=.06*o;return[118*l*(1+u),104*l,84*l]})}function jx(i=256,t=21){let e=Ln(i,i),n=e.getContext("2d"),s=Ee(t),r=["#1d3a32","#27493d","#335a48","#466b53","#5b7d5f"],a=[[.5,.5,1],[.28,.36,.62],[.72,.38,.6],[.38,.72,.56],[.68,.7,.58],[.18,.62,.45],[.84,.62,.42]];for(let[o,c,l]of a){let u=55+Math.floor(s()*25);for(let d=0;d<u;d++){let h=s()*je,p=(.12+s()*.24)*i*l,g=o*i+(s()-.5)*14*l,y=c*i+(s()-.5)*14*l,m=(s()-.5)*.7,f=g+Math.cos(h)*p,b=y+Math.sin(h)*p,v=(g+f)/2+Math.cos(h+1.3+m)*p*.16,x=(y+b)/2+Math.sin(h+1.3+m)*p*.16;n.strokeStyle=r[Math.floor(s()*r.length)],n.lineWidth=1.1+s()*1.6,n.lineCap="round",n.beginPath(),n.moveTo(g,y),n.quadraticCurveTo(v,x,f,b),n.stroke()}}return e}function Qx(i=256,t=31){let e=Ln(i,i),n=e.getContext("2d"),s=Ee(t),r=["#1f3c2c","#2a4c36","#355c40","#456d4a","#567c54","#3c5a3a"],a=[[.5,.5,1],[.27,.35,.66],[.72,.4,.64],[.36,.74,.6],[.7,.72,.58],[.16,.66,.46],[.84,.62,.44],[.5,.2,.5]];for(let[o,c,l]of a)for(let u=0;u<34;u++){let d=s()*je,h=Math.sqrt(s())*.22*i*l,p=o*i+Math.cos(d)*h,g=c*i+Math.sin(d)*h*.8,y=s()*je,m=(.035+s()*.05)*i*l;n.fillStyle=r[Math.floor(s()*r.length)],n.beginPath(),n.ellipse(p,g,m,m*(.34+s()*.16),y,0,je),n.fill()}return e}function t_(i=128,t=41){let e=Ln(i,i),n=e.getContext("2d"),s=Ee(t),r=["#294638","#355746","#456a50","#54775a","#3a5a44"];for(let a=0;a<46;a++){let o=.2*i+s()*.6*i,c=(.3+s()*.58)*i,l=(s()-.5)*.5*i;n.strokeStyle=r[Math.floor(s()*r.length)],n.lineWidth=1.4+s()*1.6,n.lineCap="round",n.beginPath(),n.moveTo(o,i),n.quadraticCurveTo(o+l*.3,i-c*.55,o+l,i-c),n.stroke()}return e}function e_(i=256,t=51){return Wn(i,i,(e,n)=>{let s=(e-.5)*2,r=(n-.5)*2,a=Math.sqrt(s*s+r*r*1.5),o=We(e*4.2+3,n*4.2+7,4,t),c=We(e*9+1,n*9+2,3,t+5),l=Xe(.92,.18,a+(o-.5)*.5);return l*=.38+.62*Xe(.28,.78,o*.7+c*.3),l=se(l*1.12,0,1),[255,255,255,l]})}function n_(i=128){return Wn(i,i,(t,e)=>{let n=(t-.5)*2,s=(e-.5)*2,r=Math.min(1,Math.sqrt(n*n+s*s)),a=Math.pow(Math.max(0,1-r),2.6)+Math.pow(Math.max(0,1-r*2.4),1.6)*.5;return[255,255,255,se(a,0,1)]})}function i_(i=128){return Wn(i,i,(t,e)=>{let n=(t-.5)*2,s=(e-.5)*2,r=Math.sqrt(n*n+s*s),a=Math.pow(Math.max(0,1-r*2.2),2.2),o=Math.exp(-Math.abs(n)*16)*Math.pow(Math.max(0,1-Math.abs(s)),3)+Math.exp(-Math.abs(s)*16)*Math.pow(Math.max(0,1-Math.abs(n)),3),c=Math.exp(-Math.abs(n-s)*22)*Math.pow(Math.max(0,1-Math.abs(n+s)*.9),4)+Math.exp(-Math.abs(n+s)*22)*Math.pow(Math.max(0,1-Math.abs(n-s)*.9),4);return[255,255,255,se(a+o*.65+c*.22,0,1)]})}function s_(i=64,t=256){return Wn(i,t,(e,n)=>{let s=(e-.5)*2,r=Math.exp(-s*s*5.2),a=Math.pow(n,1.9)*Xe(1,.86,n)+0;return[255,255,255,se(r*(.2+.8*a),0,1)]})}function mh(i=128,t=192,{warm:e=!0,seed:n=5,dense:s=!1}={}){let r=Ln(i,t),a=r.getContext("2d");if(e){let p=a.createRadialGradient(i*.5,t*.44,4,i*.5,t*.5,i*.78);p.addColorStop(0,"#fff0c8"),p.addColorStop(.45,"#ffd995"),p.addColorStop(.82,"#e8a960"),p.addColorStop(1,"#b57a3e"),a.fillStyle=p}else{let p=a.createLinearGradient(0,0,0,t);p.addColorStop(0,"#d8cba8"),p.addColorStop(1,"#8a7a5e"),a.fillStyle=p}a.fillRect(0,0,i,t);let o=Ee(n);for(let p=0;p<160;p++)a.fillStyle=`rgba(${o()>.5?"255,240,210":"70,40,20"},${.04+o()*.06})`,a.fillRect(o()*i,o()*t,1+o()*3,1+o()*2);a.strokeStyle="#231812",a.lineCap="square";let c=Math.max(4,i*.045),l=()=>{a.lineWidth=c*1.8,a.strokeRect(c*.7,c*.7,i-c*1.4,t-c*1.4)};a.lineWidth=c;let u=s?4:3,d=s?6:5;for(let p=1;p<u;p++){let g=i*p/u;a.beginPath(),a.moveTo(g,0),a.lineTo(g,t),a.stroke()}for(let p=1;p<d;p++){let g=t*p/d;a.beginPath(),a.moveTo(0,g),a.lineTo(i,g),a.stroke()}l(),a.lineWidth=c*.6;let h=Math.min(i,t)*.16;for(let[p,g,y,m]of[[0,0,1,1],[i,0,-1,1],[0,t,1,-1],[i,t,-1,-1]])a.strokeRect(p+y*h*.55,g+m*h*.55,y*h*.7,m*h*.9);return r}function Nd(i,{w:t=512,h:e=176,size:n,sub:s="",seed:r=3}={}){let a=Ln(t,e),o=a.getContext("2d"),c=o.createLinearGradient(0,0,0,e);c.addColorStop(0,"#2a2018"),c.addColorStop(.5,"#1b1510"),c.addColorStop(1,"#120e0b"),o.fillStyle=c,o.fillRect(0,0,t,e);let l=Ee(r);for(let b=0;b<60;b++){o.strokeStyle=`rgba(${l()>.5?"120,90,55":"0,0,0"},${.04+l()*.08})`,o.lineWidth=1+l()*2,o.beginPath();let v=l()*e;o.moveTo(0,v),o.bezierCurveTo(t*.33,v+(l()-.5)*14,t*.66,v+(l()-.5)*14,t,v+(l()-.5)*8),o.stroke()}let u=o.createLinearGradient(0,0,0,e);u.addColorStop(0,"#f4dfa8"),u.addColorStop(.45,"#c9a86a"),u.addColorStop(1,"#8f7442"),o.strokeStyle=u,o.lineWidth=Math.max(3,e*.03),o.strokeRect(e*.06,e*.07,t-e*.12,e-e*.14),o.lineWidth=Math.max(1.5,e*.012),o.strokeStyle="rgba(201,168,106,0.65)",o.strokeRect(e*.115,e*.13,t-e*.23,e-e*.26),o.fillStyle="rgba(201,168,106,0.55)";for(let[b,v,x,S]of[[0,0,1,1],[t,0,-1,1],[0,e,1,-1],[t,e,-1,-1]])o.beginPath(),o.arc(b+x*e*.32,v+S*e*.32,e*.035,0,je),o.fill();let d=[...i],h=t*.78,p=n||Math.min(e*.56,h/Math.max(d.length,1)*.92);o.font=`700 ${p}px ${gh}`,o.textAlign="center",o.textBaseline="middle";let g=p*.16,y=d.length*p+(d.length-1)*g,m=(t-y)/2+p/2,f=e*(s?.46:.5);for(let b of d){o.save(),o.shadowColor="rgba(0,0,0,0.75)",o.shadowBlur=p*.14,o.shadowOffsetY=p*.05;let v=o.createLinearGradient(0,f-p*.52,0,f+p*.52);v.addColorStop(0,"#fff2c8"),v.addColorStop(.42,"#f0d79a"),v.addColorStop(.72,"#c9a86a"),v.addColorStop(1,"#9b7d48"),o.fillStyle=v,o.fillText(b,m,f),o.restore(),o.strokeStyle="rgba(60,40,18,0.55)",o.lineWidth=1.2,o.strokeText(b,m,f),m+=p+g}return s&&(o.font=`500 ${p*.26}px ${gh}`,o.fillStyle="rgba(201,168,106,0.85)",o.textAlign="center",o.fillText(s,t/2,e*.82)),a}function zd(i,{w:t=128,h:e=384,bg:n="#7b332b",bg2:s="#5a231e",fg:r="#f0d79a",seed:a=4}={}){let o=Ln(t,e),c=o.getContext("2d"),l=c.createLinearGradient(0,0,t,0);l.addColorStop(0,s),l.addColorStop(.22,n),l.addColorStop(.5,n),l.addColorStop(.78,n),l.addColorStop(1,s),c.fillStyle=l,c.fillRect(0,0,t,e);let u=c.getImageData(0,0,t,e),d=u.data;for(let m=0;m<e;m++)for(let f=0;f<t;f++){let b=(m*t+f)*4,v=.86+.24*sr(f/t*2,m/e*6,a)+.08*sr(f/t*8,m/e*3,a+5);d[b]=se(d[b]*v,0,255),d[b+1]=se(d[b+1]*v,0,255),d[b+2]=se(d[b+2]*v,0,255);let x=.7+.3*Math.sin(Math.PI*m/e);d[b]*=x,d[b+1]*=x,d[b+2]*=x}c.putImageData(u,0,0),c.fillStyle="rgba(201,168,106,0.9)",c.fillRect(t*.08,e*.025,t*.84,5),c.fillRect(t*.08,e*.955,t*.84,5),c.strokeStyle="rgba(201,168,106,0.45)",c.lineWidth=2,c.strokeRect(t*.12,e*.055,t*.76,e*.89);let h=[...i],p=Math.min(t*.6,e*.66/h.length);c.font=`700 ${p}px ${gh}`,c.textAlign="center",c.textBaseline="middle",c.shadowColor="rgba(0,0,0,0.5)",c.shadowBlur=4,c.fillStyle=r;let g=h.length*p*1.12,y=e*.12+(e*.76-g)/2+p*.56;for(let m of h)c.fillText(m,t/2,y),y+=p*1.12;c.shadowBlur=0,c.fillStyle="rgba(201,168,106,0.65)";for(let m=t*.14;m<t*.9;m+=t*.1)c.fillRect(m,e*.96,2.5,e*.035);return o}function Fd({w:i=2048,h:t=512,seed:e=1,peaks:n=5,height:s=.72,base:r=.9,colorTop:a="#8ea6b0",colorBot:o="#6b8592",trees:c=!0,treeColor:l="#3d5760",fade:u=.55}={}){let d=Ln(i,t),h=d.getContext("2d"),p=Ee(e*101+7),g=(v,x,S,E=1.45)=>Math.pow(1-Math.abs(Math.sin(Math.PI*(v*x+S))),E),y=v=>{let x=g(v,n,.13+e*.07,1.6)*.62,S=g(v,n*2+1,.41+e*.11,1.5)*.26,E=g(v,n*3+2,.73+e*.17,1.4)*.12,w=x+S+E;return se(.18+w*.82,0,1)},m=v=>t*(r-y(v)*s),f=(v,x,S,E=1,w=l)=>{h.beginPath(),h.moveTo(0,t);for(let M=0;M<=i;M+=2)h.lineTo(M,v(M/i));h.lineTo(i,t),h.closePath();let C=h.createLinearGradient(0,0,0,t);if(C.addColorStop(0,x),C.addColorStop(1,S),h.globalAlpha=E,h.fillStyle=C,h.fill(),c){h.fillStyle=w;for(let M=0;M<i;M+=7+Math.floor(p()*12)){let _=M/i,T=v(_);if(T>t*.78)continue;let L=6+p()*14,I=2+p()*3.4;h.globalAlpha=E*(.55+p()*.35),h.beginPath(),h.moveTo(M,T+2),h.lineTo(M-I,T-L*.45),h.lineTo(M-I*.3,T-L*.5),h.lineTo(M-I*.8,T-L),h.lineTo(M+I*.2,T-L*.55),h.lineTo(M+I*.7,T-L*.6),h.lineTo(M+I,T-L*.35),h.closePath(),h.fill()}h.globalAlpha=E}h.save(),h.globalCompositeOperation="source-atop";for(let M=0;M<90;M++){let _=p()*i,T=v(_/i)+6+p()*80;h.strokeStyle=p()>.5?"rgba(255,255,255,0.055)":"rgba(6,14,18,0.12)",h.lineWidth=1+p()*2.4,h.beginPath(),h.moveTo(_,T),h.bezierCurveTo(_+(p()-.5)*18,T+18,_+(p()-.5)*24,T+40,_+(p()-.5)*40,T+60+p()*60),h.stroke()}h.lineWidth=2.4,h.strokeStyle="rgba(255,240,214,0.22)",h.beginPath();for(let M=0;M<=i;M+=3){let _=M/i,T=v(_);_===0?h.moveTo(M,T):h.lineTo(M,T)}h.stroke(),h.restore()};f(v=>{let x=g(v,n+2,.57+e*.13,1.3)*.6+g(v,n*2+3,.21,1.5)*.4;return t*(r-(.24+x*.72)*s*.86)},a,o,.72,l),h.globalAlpha=1,f(m,a,o,1,l),h.globalCompositeOperation="destination-out";let b=h.createLinearGradient(0,t*(r-s*.04),0,t);return b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(u,"rgba(0,0,0,0.5)"),b.addColorStop(1,"rgba(0,0,0,1)"),h.fillStyle=b,h.fillRect(0,0,i,t),h.globalCompositeOperation="source-over",d}function Od(i=1024,{ring:t=!0,glow:e=.9,tone:n="#ffe2ad",tone2:s="#ffb878",accent:r="#e8c078"}={}){let a=Ln(i,i),o=a.getContext("2d"),c=i/2,l=i/2,u=i*.46;o.translate(c,l);let d=n;o.strokeStyle=d,o.fillStyle=d,o.shadowColor=e?s:"transparent",o.shadowBlur=i*.012*e,o.lineCap="round",o.lineJoin="round";let h=(f,b,v=1)=>{o.globalAlpha=v,o.lineWidth=b,o.beginPath(),o.arc(0,0,f,0,je),o.stroke(),o.globalAlpha=1};h(u,i*.011),h(u*.93,i*.004,.8);for(let f=0;f<64;f++){let b=f/64*je,v=f%8===0,x=u*(v?.86:.895),S=u*.925;o.globalAlpha=v?.95:.55,o.lineWidth=v?i*.008:i*.004,o.beginPath(),o.moveTo(Math.cos(b)*x,Math.sin(b)*x),o.lineTo(Math.cos(b)*S,Math.sin(b)*S),o.stroke()}o.globalAlpha=1;let p=[[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]],g=je/8,y=u*.76;for(let f=0;f<8;f++){let b=-Math.PI/2+f*g;o.save(),o.translate(Math.cos(b)*y,Math.sin(b)*y),o.rotate(b+Math.PI/2);let v=i*.115,x=i*.022,S=i*.034;for(let E=0;E<3;E++){let w=(E-1)*S;o.globalAlpha=.95,o.lineWidth=x,p[f][E]?(o.beginPath(),o.moveTo(-v/2,w),o.lineTo(v/2,w),o.stroke()):(o.beginPath(),o.moveTo(-v/2,w),o.lineTo(-v*.13,w),o.stroke(),o.beginPath(),o.moveTo(v*.13,w),o.lineTo(v/2,w),o.stroke())}o.restore()}o.globalAlpha=1,h(u*.62,i*.008,.9),h(u*.56,i*.003,.7);let m=Ee(97);for(let f=0;f<8;f++){let b=-Math.PI/2+(f+.5)*g;o.save(),o.translate(Math.cos(b)*u*.67,Math.sin(b)*u*.67),o.rotate(b+Math.PI/2),o.strokeStyle=n,o.lineWidth=i*.007,o.globalAlpha=.9,o.beginPath();let v=i*.028;o.moveTo(-v*.6,-v),o.lineTo(v*.5,-v),o.lineTo(v*.5,-v*.2),o.lineTo(-v*.3,-v*.2),o.lineTo(-v*.3,v*.5),o.lineTo(v*.6,v*.5),o.moveTo(-v*.7,v),o.lineTo(v*.2,v),m()>.4&&(o.moveTo(0,-v*.1),o.lineTo(0,v*.8)),o.stroke(),o.restore()}o.globalAlpha=1,o.lineWidth=i*.008,o.globalAlpha=.9,o.beginPath();for(let f=0;f<=100;f++){let b=f/100,v=b*je*2.2,x=u*(.1+.3*b),S=Math.cos(v)*x,E=Math.sin(v)*x;f===0?o.moveTo(S,E):o.lineTo(S,E)}o.stroke(),o.globalAlpha=1,h(u*.2,i*.006,.9),h(u*.11,i*.005,.85),o.globalAlpha=.32,o.lineWidth=i*.004,o.beginPath();for(let f=0;f<8;f++){let b=-Math.PI/2+f*3*g%je,v=Math.cos(b)*u*.6,x=Math.sin(b)*u*.6;f===0?o.moveTo(v,x):o.lineTo(v,x)}return o.closePath(),o.stroke(),o.globalAlpha=1,o.shadowBlur=0,a}function r_(i=64){return Wn(i,i,(t,e)=>{let n=(t-.5)*2,s=(e-.5)*2,r=Math.sqrt(n*n+s*s),a=Math.pow(Math.max(0,1-r),1.8)+Math.pow(Math.max(0,1-r*2.5),2)*.7;return[255,255,255,se(a,0,1)]})}var _a=null;function me(){if(_a)return _a;let i=qx(Xx(256,256,3)),t=Yx(512,512,7),e=Kx(512,512,11),n=Zx(256,512,5),s=$x(256,256,9),r=Jx(128,256,13),a=jx(256,21),o=Qx(256,31),c=t_(128,41),l=e_(256,51),u=n_(128),d=i_(128),h=s_(64,256),p=r_(64);return _a={stone:Re(i,{aniso:4}),slab:Re(t,{aniso:8}),cliff:Re(e,{aniso:4}),wood:Re(n,{aniso:4}),roof:Re(s,{aniso:8}),bark:Re(r,{aniso:2}),needle:Re(a,{wrap:"clamp",aniso:2}),leaf:Re(o,{wrap:"clamp",aniso:2}),grass:Re(c,{wrap:"clamp",aniso:2}),cloud:Re(l,{wrap:"clamp",aniso:1}),glow:Re(u,{wrap:"clamp",aniso:1}),star:Re(d,{wrap:"clamp",aniso:1}),beam:Re(h,{wrap:"x",aniso:1}),spore:Re(p,{wrap:"clamp",aniso:1}),latticeWarm:Re(mh(128,192,{warm:!0,seed:5}),{wrap:"clamp",aniso:2}),latticeWarmTall:Re(mh(128,256,{warm:!0,seed:8,dense:!0}),{wrap:"clamp",aniso:2}),latticeDim:Re(mh(128,192,{warm:!1,seed:6}),{wrap:"clamp",aniso:2})},_a}var o_=new P(0,1,0),Hd=new P,kd=new P,va=new hn,Ma=new qt,Bd=new un;function kr(i,t,e){let n=i.mats[t];return n||(n=e(),n.userData.sjKey=t,i.mats[t]=n),n}function De(i,t,e){return kr(i,t,()=>new Ne(e))}function fs(i,t,e){return kr(i,t,()=>new pe(e))}function rr(i,t=10003357,e){let n=me();return De(i,e||"stone_"+t,{map:n.stone,color:t,roughness:.94,metalness:.02})}function ps(i,t=9081740,e){let n=me();return De(i,e||"cliff_"+t,{map:n.cliff,color:t,roughness:.97,metalness:0})}function ba(i,t=7031350,e){let n=me();return De(i,e||"wood_"+t,{map:n.wood,color:t,roughness:.86,metalness:.02})}function a_(i,t=16777215,e){let n=me();return De(i,e||"roof_"+t,{map:n.roof,color:t,roughness:.7,metalness:.14,side:Kt,shadowSide:Kt})}function Fe(i,t="gold"){return De(i,t,{color:14202488,roughness:.36,metalness:.82,emissive:4862998,emissiveIntensity:.35})}function Vr(i,t="iron"){return De(i,t,{color:4870484,roughness:.52,metalness:.78,emissive:658960,emissiveIntensity:.3})}function xh(i,t="steel"){return De(i,t,{color:11056310,roughness:.3,metalness:.92,emissive:1713192,emissiveIntensity:.35})}function Xn(i,t=1841688,e){return De(i,e||"dark_"+t,{color:t,roughness:.9,metalness:.05})}function Gr(i,{p:t=[0,0,0],r:e=[0,0,0],s:n=[1,1,1]}={}){Bd.set(e[0],e[1],e[2],"YXZ"),va.setFromEuler(Bd);let s=typeof n=="number"?[n,n,n]:n;return Ma.compose(Hd.set(t[0],t[1],t[2]),va,kd.set(s[0],s[1],s[2])),i.applyMatrix4(Ma),i}function Qn(i){let t=[],e=0;for(let c of i){if(!c)continue;let l=c.index?c.toNonIndexed():c;t.push(l),e+=l.attributes.position.count}let n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),a=0;for(let c of t)n.set(c.attributes.position.array,a*3),c.attributes.normal&&s.set(c.attributes.normal.array,a*3),c.attributes.uv&&r.set(c.attributes.uv.array,a*2),a+=c.attributes.position.count;let o=new xe;return o.setAttribute("position",new Wt(n,3)),o.setAttribute("normal",new Wt(s,3)),o.setAttribute("uv",new Wt(r,2)),o.computeBoundingSphere(),o}function Et(i,t,e,n=[1,1]){let s=new Ie(i,t,e);return(n[0]!==1||n[1]!==1)&&c_(s,n[0],n[1]),s}function c_(i,t,e){let n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}function ds(i,t,e,n=8,s=!1){return new _e(i,t,e,n,1,s)}function j(i,t,e,n={}){let s=new ft(t,e);return(n.x!==void 0||n.y!==void 0||n.z!==void 0)&&s.position.set(n.x||0,n.y||0,n.z||0),(n.rx||n.ry||n.rz)&&s.rotation.set(n.rx||0,n.ry||0,n.rz||0),n.s!==void 0&&(typeof n.s=="number"?s.scale.setScalar(n.s):s.scale.set(n.s[0],n.s[1],n.s[2])),s.castShadow=!!n.cast,s.receiveShadow=!!n.recv,n.order!==void 0&&(s.renderOrder=n.order),i.add(s),s}function Oe(i,t=0,e=0,n=0,s=0){let r=new ie;return r.position.set(t,e,n),r.rotation.y=s,i.add(r),r}function l_({w:i,d:t,h:e,rw:n=i*.42,lift:s=.5,seg:r=8,uSeg:a=8,tile:o=1.8,slopeTile:c=1.25}){let l=i/2*1.07,u=t/2*1.07,d=Math.max(.002,n/2),h=[],p=[],g=[],y=(E,w)=>e*(.3*E+.7*E*E)+s*Math.pow(1-E,3)*Math.pow(Math.abs(w),3),m=E=>Zt(l,d,E),f=E=>Zt(u,0,E),b=(E,w)=>{let C=h.length/3;for(let M=0;M<=r;M++){let _=M/r;for(let T=0;T<=a;T++){let L=T/a*2-1,I=E(_,L);h.push(I[0],I[1],I[2]);let U=w(_,L);p.push(U[0],U[1])}}for(let M=0;M<r;M++)for(let _=0;_<a;_++){let T=C+M*(a+1)+_,L=T+1,I=T+a+1,U=I+1;g.push(T,I,L,L,I,U)}},v=Math.hypot(u,e)/c,x=Math.hypot(l-d,e)/c;b((E,w)=>[w*m(E),y(E,w),f(E)],(E,w)=>[(w+1)/2*(l*2/o),E*v]),b((E,w)=>[-w*m(E),y(E,w),-f(E)],(E,w)=>[(w+1)/2*(l*2/o),E*v]),b((E,w)=>[-m(E),y(E,w),w*f(E)],(E,w)=>[(w+1)/2*(u*2/o),E*x]),b((E,w)=>[m(E),y(E,w),-w*f(E)],(E,w)=>[(w+1)/2*(u*2/o),E*x]);let S=new xe;return S.setAttribute("position",new he(h,3)),S.setAttribute("uv",new he(p,2)),S.setIndex(g),S.computeVertexNormals(),S}function or(i,t,e){let{x:n=0,y:s=0,z:r=0,ry:a=0,w:o,d:c,h:l,rw:u=o*.42,lift:d=.5,tileColor:h=16777215,ridgeColor:p=4016716,gold:g=!0,finial:y=!1,shadow:m=!0,tileScale:f=1,ridgeTint:b=16777215}=e,v=Oe(t,n,s,r,a),x=me(),S=a_(i,h,"roof_"+h+"_"+f),E=l_({w:o,d:c,h:l,rw:u,lift:d,tile:Math.max(.8,1.8*f),slopeTile:Math.max(.7,1.25*f)});j(v,E,S,{cast:m&&i.shadow});let w=De(i,"ridge_"+p,{color:p,roughness:.62,metalness:.2,map:x.roof,emissive:1053718,emissiveIntensity:.3}),C=o/2*1.07,M=c/2*1.07,_=se(.06+o*.011,.07,.17);if(u>.6){let T=u+.42;if(j(v,Et(T,.2+o*.008,.26),w,{y:l+.1,cast:!1}),g)for(let L of[-1,1]){j(v,Et(.16,.34+o*.008,.2),Fe(i),{x:L*(T/2-.04),y:l+.28,cast:!1});let I=new Ze(.1,.36,4);j(v,I,Fe(i),{x:L*(T/2+.02),y:l+.52,rz:L*-.35,cast:!1})}}else{let T=Oe(v,0,l+.06,0);j(T,new Le(.2,12,10),g?Fe(i):w,{y:.14,s:[1,.85,1]}),j(T,new _e(.03,.1,.34,8),g?Fe(i):w,{y:.42}),j(T,new Le(.075,10,8),g?Fe(i):w,{y:.62})}if(y&&u>.6&&(j(v,new Le(.17,12,10),Fe(i),{y:l+.36,s:[1,.9,1],cast:!1}),j(v,new Ze(.09,.34,8),Fe(i),{y:l+.62,cast:!1})),d>.08){let T=De(i,"hip_"+p,{color:p,roughness:.6,metalness:.22,map:x.roof,side:Kt});for(let L of[-1,1])for(let I of[-1,1]){let U=[];for(let W=0;W<=6;W++){let z=1-W/6,Q=1,et=l*(.3*z+.7*z*z)+d*Math.pow(1-z,3)*1;U.push(new P(L*Zt(C,u/2,z),et+.06,I*Zt(M,0,z)))}let k=new Or(U),N=new ca(k,12,_,5,!1);j(v,N,T,{cast:!1}),g&&(j(v,new Le(_*1.55,8,6),Fe(i),{x:L*C,y:d+.06+_,z:I*M,cast:!1}),j(v,new Ze(_*1.1,_*4.6,5),Fe(i),{x:L*(C+.04),y:d+.2+_*1.8,z:I*(M+.04),rx:I*-.55,rz:L*-.55,cast:!1}))}}return v}function _h(i,t,{x:e=0,y:n=0,z:s=0,ry:r=0,s:a=1,color:o=16763274,glow:c=1,stone:l=10134426}={}){let u=Oe(t,e,n,s,r);u.scale.setScalar(a);let d=rr(i,l,"lampstone"),h=Xn(i,2762274,"lampdark");j(u,Et(.62,.16,.62),d,{y:.08,cast:i.shadow,recv:!0}),j(u,Et(.46,.12,.46),d,{y:.22}),j(u,Et(.22,1,.22),d,{y:.76,cast:i.shadow}),j(u,Et(.5,.12,.5),d,{y:1.32});let p=fs(i,"lamp_glow_"+o,{color:o,toneMapped:!1});j(u,Et(.36,.4,.36),p,{y:1.58});for(let[y,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])j(u,Et(.07,.46,.07),h,{x:y*.2,y:1.58,z:m*.2});j(u,Et(.52,.08,.52),d,{y:1.84});let g=new Ze(.46,.34,4);if(j(u,g,d,{y:2.06,ry:Math.PI/4,cast:i.shadow}),j(u,new Le(.06,8,6),Fe(i),{y:2.28}),c>0){let y=me(),m=new gn({map:y.glow,color:o,transparent:!0,opacity:.62*c,blending:re,depthWrite:!1,toneMapped:!1}),f=new Mn(m);f.scale.set(2.4,2.4,1),f.position.set(0,1.6,0),f.renderOrder=6,u.add(f),i.anims.push(b=>{m.opacity=(.5+.12*Math.sin(b*2.1+e*.7+s))*c})}return u}function Ea(i,t,{x:e=0,y:n=0,z:s=0,s:r=1,color:a=16759144,glow:o=1,hang:c=0,tassel:l=!0}={}){let u=Oe(t,e,n,s);u.scale.setScalar(r);let d=me(),h=fs(i,"lantern_"+a,{color:a,toneMapped:!1});j(u,new Le(.26,14,10),h,{s:[1,1.16,1]});let p=Xn(i,2825234,"lanternrib");for(let y=0;y<6;y++){let m=y/6*Math.PI*2;j(u,new tr(.262,.011,4,12,Math.PI),p,{rz:Math.PI/2,ry:m,s:[1,1.16,1],cast:!1})}let g=Fe(i);if(j(u,ds(.13,.17,.09,10),g,{y:.32}),j(u,ds(.17,.13,.09,10),g,{y:-.32}),l&&(j(u,ds(.014,.014,.26,5),Xn(i,6957602,"tassel"),{y:-.48}),j(u,new Le(.05,8,6),Xn(i,9058860,"tassel2"),{y:-.64,s:[.8,1.5,.8]})),c>0&&j(u,ds(.012,.012,c,5),Xn(i,2366486,"cord"),{y:.36+c/2}),o>0){let y=new gn({map:d.glow,color:a,transparent:!0,opacity:.6*o,blending:re,depthWrite:!1,toneMapped:!1}),m=new Mn(y);m.scale.set(2.6*r,2.6*r,1),m.renderOrder=6,u.add(m),i.anims.push(f=>{y.opacity=(.48+.14*Math.sin(f*2.4+e*1.3))*o})}return u}function wa(i,t,{text:e,x:n=0,y:s=0,z:r=0,w:a=2.4,h:o=.82,ry:c=0,sub:l="",frame:u=!0,rx:d=0}={}){let h=Re(Nd(e,{w:512,h:l?200:176,sub:l}),{wrap:"clamp",shared:!1,aniso:8}),p=new pe({map:h,toneMapped:!1}),g=new ie;if(g.position.set(n,s,r),g.rotation.set(d,c,0),t.add(g),j(g,new oe(a,o),p),u){let y=ba(i,2891028,"plaque_frame");j(g,Et(a+.14,.09,.12),y,{y:o/2+.035,z:-.03}),j(g,Et(a+.14,.09,.12),y,{y:-o/2-.035,z:-.03}),j(g,Et(.09,o+.16,.12),y,{x:a/2+.035,z:-.03}),j(g,Et(.09,o+.16,.12),y,{x:-a/2-.035,z:-.03})}return g}function ms(i,t,{text:e,x:n=0,y:s=0,z:r=0,ry:a=0,h:o=6.6,w:c=.95,clothH:l=3,bg:u="#7b332b",bg2:d="#57231d",fg:h="#f0d79a",pole:p=!0,seed:g=1}={}){let y=Oe(t,n,s,r,a),m=ba(i,4863271,"banner_pole"),f=rr(i,9607826,"banner_base");if(p){j(y,Et(.62,.22,.62),f,{y:.11,recv:!0,cast:i.shadow}),j(y,Et(.4,.16,.4),f,{y:.3});let _=ds(.055,.075,o,7);j(y,_,m,{y:o/2+.2,cast:i.shadow}),j(y,ds(.04,.04,c+.5,6),m,{y:o-.15,rz:Math.PI/2}),j(y,new Ze(.09,.34,6),Fe(i),{y:o+.42}),j(y,new Le(.075,8,6),Fe(i),{y:o+.2}),y.userData.clothTop=[0,o-.18,.06]}else y.userData.clothTop=[0,0,0];let b=zd(e,{w:128,h:384,bg:u,bg2:d,fg:h,seed:g}),v=Re(b,{wrap:"clamp",shared:!1,aniso:4}),x=new Ne({map:v,side:Kt,roughness:.94,metalness:0,emissive:16777215,emissiveMap:v,emissiveIntensity:.12}),S=new oe(c,l,4,10);S.translate(0,-l/2,0);let E=new ft(S,x),w=y.userData.clothTop;E.position.set(w[0]+0,w[1]+.02,w[2]),E.castShadow=i.shadow,y.add(E);let C=S.attributes.position.array.slice(),M=g*1.7+n*.4;return i.anims.push(_=>{let T=S.attributes.position.array;for(let L=0;L<T.length;L+=3){let I=C[L],U=C[L+1],k=C[L+2],N=-U/l,W=Math.sin(_*2+N*3.2+M)*.26*N*N+Math.sin(_*1.27+I*2.1+M*.6)*.1*N;T[L]=I+Math.sin(_*1.6+N*2.4+M)*.1*N*N,T[L+1]=U,T[L+2]=k+W}S.attributes.position.needsUpdate=!0,S.computeVertexNormals()}),y.userData.cloth=E,y}function qi(i,t,e,n,s,r=6){let a=Hd.copy(e).sub(t),o=a.length();if(o<1e-4)return;let c=new _e(s,n,o,r,1,!1);va.setFromUnitVectors(o_,a.clone().normalize()),Ma.compose(kd.copy(t).add(e).multiplyScalar(.5),va,new P(1,1,1)),c.applyMatrix4(Ma),i.push(c)}function Wr(i,t,{x:e=0,y:n=0,z:s=0,h:r=8,lean:a=[.2,0],seed:o=1,scale:c=1,shadow:l=!0,sparse:u=!1,color:d=16777215}={}){let h=Ee(o*77+13),p=Oe(t,e,n,s),g=[],y=[],m=.17+r*.017,f=.045,b=5,v=[];for(let L=0;L<=b;L++){let I=L/b;v.push(new P(a[0]*Math.pow(I,1.55)*r*.36+(h()-.5)*.28*(1-I*.5),I*r*.97,a[1]*Math.pow(I,1.55)*r*.36+(h()-.5)*.28*(1-I*.5)))}for(let L=0;L<b;L++){let I=v[L],U=v[L+1];qi(g,I,U,Zt(m,f,L/b),Zt(m,f,(L+1)/b),7)}for(let L=0;L<3;L++){let I=L/3*Math.PI*2+h();qi(g,new P(Math.cos(I)*m*.4,.05,Math.sin(I)*m*.4),new P(Math.cos(I)*m*2.1,-.12,Math.sin(I)*m*2.1),m*.55,m*.22,5)}let x=(L,I,U=4)=>{for(let k=0;k<U;k++){let N=h()*Math.PI*2,W=-Math.PI/2+(h()-.5)*.55+(k===0?0:(h()-.5)*.9),z=I*(.8+h()*.5),Q=z*(.68+h()*.2),et=new oe(z,Q,1,1);Gr(et,{p:[L.x+(h()-.5)*I*.55,L.y+(h()-.5)*I*.26,L.z+(h()-.5)*I*.55],r:[W,N,(h()-.5)*.5]}),y.push(et)}},S=u?4:6;for(let L=0;L<S;L++){let I=.34+.58*(L/Math.max(1,S-1))+(h()-.5)*.08,U=L*2.35+h()*.9+o*.7,k=v[Math.min(b,Math.round(I*b))].clone();k.y=I*r*.97;let N=(1.2+h()*1.5)*(.75+r*.045),W=.25+h()*.5,z=new P(k.x+Math.cos(U)*N,k.y+N*W*.55,k.z+Math.sin(U)*N),Q=new P((k.x+z.x)/2,(k.y+z.y)/2-N*.1,(k.z+z.z)/2);qi(g,k,Q,.085*(.6+r*.045),.05*(.6+r*.045),5),qi(g,Q,z,.05*(.6+r*.045),.022,5);let et=(1.5+h()*1)*(.72+r*.045);x(z,et,4),h()>.45&&x(new P(Zt(k.x,z.x,.55),Zt(k.y,z.y,.55)+.15,Zt(k.z,z.z,.55)),et*.75,3)}let E=v[b].clone();x(new P(E.x,E.y+.2,E.z),(1.6+h()*.8)*(.72+r*.045),5),x(new P(E.x+(h()-.5)*1.4,E.y-.5,E.z+(h()-.5)*1.4),1.5*(.72+r*.045),3);let w=me(),C=De(i,"bark",{map:w.bark,color:9075304,roughness:.96,metalness:0}),M=kr(i,"pineleaf",()=>new Ne({map:w.needle,color:d,alphaTest:.34,side:Kt,roughness:1,metalness:0,transparent:!1})),_=j(p,Qn(g),C,{cast:l&&i.shadow,recv:!1}),T=j(p,Qn(y),M,{cast:l&&i.shadow});return p.scale.setScalar(c),p.userData={tMesh:_,lMesh:T},p}function vh(i,t,{x:e=0,y:n=0,z:s=0,h:r=9,r:a=.45,seed:o=2,canopyY:c=.68,canopyR:l=1.1,leafSize:u=3.4,shadow:d=!0,roots:h=!0,lean:p=[.1,0],color:g=16777215,fog:y=!0}={}){let m=Ee(o*53+9),f=Oe(t,e,n,s),b=[],v=[],x=5,S=[];for(let U=0;U<=x;U++){let k=U/x;S.push(new P(p[0]*Math.pow(k,1.4)*r*.3+(m()-.5)*.3*(1-k*.6),k*r,p[1]*Math.pow(k,1.4)*r*.3+(m()-.5)*.3*(1-k*.6)))}for(let U=0;U<x;U++){let k=S[U],N=S[U+1];qi(b,k,N,Zt(a,a*.6,U/x),Zt(a,a*.6,(U+1)/x),8)}if(h)for(let U=0;U<5;U++){let k=U/5*Math.PI*2+m()*.6,N=a*(2.2+m()*1.4);qi(b,new P(Math.cos(k)*a*.35,a*.55,Math.sin(k)*a*.35),new P(Math.cos(k)*N,-.18,Math.sin(k)*N),a*.55,a*.2,6)}let E=S[Math.round(x*c*.9)].clone(),w=S[x],C=5,M=[];for(let U=0;U<C;U++){let k=U/C*Math.PI*2+m()*.8,N=r*(.16+m()*.14)*l,W=new P(E.x+Math.cos(k)*N,E.y+N*(.55+m()*.35),E.z+Math.sin(k)*N),z=new P((E.x+W.x)/2,(E.y+W.y)/2+.2,(E.z+W.z)/2);qi(b,E,z,a*.5,a*.32,6),qi(b,z,W,a*.32,a*.12,5),M.push(W)}M.push(new P(w.x,w.y+.3,w.z));let _=(U,k)=>{for(let N=0;N<5;N++){let W=k*(.75+m()*.55),z=new oe(W,W*(.72+m()*.3));Gr(z,{p:[U.x+(m()-.5)*k*.8,U.y+(m()-.5)*k*.6,U.z+(m()-.5)*k*.8],r:[-Math.PI/2+(m()-.5)*1.3,m()*Math.PI*2,(m()-.5)*.8]}),v.push(z)}};for(let U of M)_(U,u*(.8+m()*.4));_(new P(w.x,w.y-.6,w.z),u*1.1);let T=me(),L=De(i,"bark2",{map:T.bark,color:9075304,roughness:.96,metalness:0}),I=kr(i,"broadleaf",()=>new Ne({map:T.leaf,color:g,alphaTest:.34,side:Kt,roughness:1,metalness:0}));return j(f,Qn(b),L,{cast:d&&i.shadow}),j(f,Qn(v),I,{cast:d&&i.shadow}),f}function ti(i,t,{x:e=0,y:n=0,z:s=0,sx:r=1,sy:a=1,sz:o=1,seed:c=1,ry:l=0,color:u=9081740,shadow:d=!1,detail:h=2,mat:p,flat:g=!1}={}){let y=Ee(c*31+3),m=new Wi(1,h),f=m.attributes.position,b=y()*10,v=y()*10,x=y()*5,S=y()*5;for(let w=0;w<f.count;w++){let C=f.getX(w),M=f.getY(w),_=f.getZ(w),L=.72+h_(C*1.7+x,M*1.7+b,_*1.7+v,3)*.56;C*=L,M*=L,_*=L,M<-.3&&(M=-.3+(M+.3)*.5),f.setXYZ(w,C,M,_)}m.computeVertexNormals(),m.scale(r,a,o);let E=p||ps(i,u);return j(t,m,E,{x:e,y:n,z:s,ry:l,cast:d,recv:!0})}function h_(i,t,e,n=3){let s=0,r=.5,a=0;for(let o=0;o<n;o++)s+=r*(.5+.5*Math.sin(i*1.7+o*2.1)*Math.cos(t*1.9+o*1.3)*Math.sin(e*1.5+o*.7)),a+=r,r*=.5,i*=1.9,t*=1.9,e*=1.9;return s/a}function Mh(i,t,{x:e=0,y:n=0,z:s=0,w:r=5,n:a=12,rise:o=.18,run:c=.42,mat:l,shadow:u=!0}={}){let d=l||rr(i,10134172,"stepstone"),h=[];for(let y=0;y<a;y++){let m=Et(r,o+.02,c+.02,[r/2.2,.85]);Gr(m,{p:[0,(y+.5)*o,-(y+.5)*c]}),h.push(m)}let p=Qn(h);return{mesh:j(t,p,d,{x:e,y:n,z:s,cast:u&&i.shadow,recv:!0}),top:n+a*o,endZ:s-a*c}}function Xr(i,t,{x0:e,z0:n,x1:s,z1:r,y:a=0,h:o=1,mat:c,posts:l=!0,postEvery:u=1.6,thick:d=.09}={}){let h=s-e,p=r-n,g=Math.hypot(h,p),y=Math.atan2(h,p),m=Math.atan2(-p,h),f=Oe(t,e,a,n,m),b=c||ba(i,5060135,"railwood");j(f,Et(g,d,d*1.1),b,{x:g/2,y:o,cast:i.shadow}),j(f,Et(g,d*.8,d),b,{x:g/2,y:o*.55}),j(f,Et(g,d*.9,d),b,{x:g/2,y:o*.18});let v=Math.max(2,Math.round(g/u));for(let x=0;x<=v;x++){let S=x/v*g;j(f,Et(d*1.5,o+.16,d*1.5),b,{x:S,y:(o+.16)/2,cast:i.shadow}),j(f,new Ze(d*1.3,.18,4),Fe(i),{x:S,y:o+.26,ry:Math.PI/4})}return f}function Sa(i,t,{x:e=0,y:n=0,z:s=0,len:r=1.9,tilt:a=.14,tiltZ:o=0,yaw:c=0,scale:l=1,glow:u=0,giant:d=!1,stoneBase:h=!1,mat:p,runeGlow:g=0}={}){let y=Oe(t,e,n,s,c),m=p||xh(i),f=Fe(i),b=Xn(i,2760474,"swordwrap"),v=Oe(y),x=r*.76,S=d?r*.085:.085,E=d?r*.022:.022,w=Et(S,x,E,[1,1]);j(v,w,m,{y:r*.18+x/2});let C=new Ze(S*.71,r*.1,4);if(j(v,C,m,{y:r*.18+x+r*.05,ry:Math.PI/4,s:[1,1,E/S*1.1]}),j(v,Et(d?r*.24:.28,d?.22:.045,d?.2:.075),f,{y:r*.18-.02}),j(v,ds(d?.085:.034,d?.1:.04,r*.18,7),b,{y:r*.18-r*.09}),j(v,new Le(d?.13:.055,8,6),f,{y:r*.18-r*.185}),g>0||d){let M=fs(i,"sword_rune",{color:16769704,toneMapped:!1,transparent:!0,opacity:.75,blending:re,depthWrite:!1});for(let _=0;_<(d?6:3);_++){let T=r*.3+x*(_+.5)/(d?6:3)*.8;j(v,Et(S*.34,d?.42:.12,E*1.4),M,{y:T,order:4})}}if(v.rotation.x=a,v.rotation.z=o,v.position.y=-r*.16,y.scale.setScalar(l),h){let M=ps(i,8358018,"swordstone");j(y,new Wi(.42,1),M,{y:.06,s:[1.1,.5,1],recv:!0})}if(u>0){let M=me(),_=new gn({map:M.star,color:14216432,transparent:!0,opacity:.5*u,blending:re,depthWrite:!1,toneMapped:!1}),T=new Mn(_);T.scale.setScalar((d?3.4:.85)*u*(.8+.4*u_(e+s))),T.position.set(0,r*.62,.08),T.renderOrder=5,y.add(T);let L=e*1.3+s*.7;i.anims.push(I=>{let U=.5+.5*Math.sin(I*1.7+L);_.opacity=(.12+.5*U*U)*u,T.scale.setScalar((d?3.4:.85)*u*(.7+.5*U))})}return y}function u_(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function bh(i,t,{from:e,to:n,sag:s=.8,links:r=0,mat:a,radius:o=.065,thickness:c=.02,spacing:l=.16}={}){let u=new P(...e),d=new P(...n),h=u.distanceTo(d),p=r||Math.max(5,Math.round(h/l)),g=a||Vr(i,"chainiron"),y=u.clone().add(d).multiplyScalar(.5);y.y-=s*2;let m=new Qs(u,y,d),f=new tr(o,c,5,10),b=new Gi(f,g,p),v=new qt,x=new hn,S=new P,E=new P,w=new P,C=new P,M=new P,_=new P(0,1,0);for(let T=0;T<p;T++){let L=(T+.5)/p;m.getPoint(L,S),m.getTangent(L,E).normalize(),w.copy(E);let I=T%2===0?1:-1;M.crossVectors(w,_),M.lengthSq()<1e-4&&M.set(1,0,0),M.normalize(),I<0&&M.multiplyScalar(-1),C.crossVectors(M,w).normalize(),v.makeBasis(w.clone().multiplyScalar(1.45),C,M),v.setPosition(S),b.setMatrixAt(T,v)}return b.instanceMatrix.needsUpdate=!0,b.castShadow=!1,t.add(b),b}function bn(i,t,{x:e=0,y:n=0,z:s=0,color:r=16761466,size:a=2,opacity:o=.5,map:c="glow",order:l=6,pulse:u=0,phase:d=0}={}){let h=me(),p=new gn({map:h[c],color:r,transparent:!0,opacity:o,blending:re,depthWrite:!1,toneMapped:!1}),g=new Mn(p);return g.position.set(e,n,s),g.scale.set(a,a,1),g.renderOrder=l,t.add(g),u&&i.anims.push(y=>{p.opacity=o*(1-u+u*(.5+.5*Math.sin(y*2.3+d)))}),g}var Eh=(i,t)=>{let e=i&&i.quality?i.quality.mob:i&&i.mobile?.5:1;return e>=1?t:Math.max(e<.5?2:3,Math.round(t*e))},f_=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,p_=`
uniform vec3 uTop, uMid, uHorizon, uBottom, uSunColor, uCloudColor, uCloudDark, uCloudWarm, uSunDir;
uniform float uTime, uSunPow, uSunGlow, uCloudAmt, uCloudScale, uStars, uFlash, uHorizonBand;
varying vec3 vDir;
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uMid, smoothstep(-0.03, 0.24, h));
  col = mix(col, uTop, smoothstep(0.16, 0.66, h));
  col = mix(col, uBottom, smoothstep(0.0, -0.24, h));
  // \u5730\u5E73\u7EBF\u5FAE\u5149\u5E26
  col += uSunColor * uHorizonBand * exp(-abs(h + 0.015) * 24.0) * 0.35;
  vec3 sd3 = normalize(uSunDir);
  float sd = max(dot(d, sd3), 0.0);
  float core = pow(sd, uSunPow);
  float halo = pow(sd, 22.0);
  float broad = pow(sd, 4.0);
  col += uSunColor * (core * 3.6 + halo * 0.55 + broad * 0.28) * uSunGlow;
  // H-05 \u5927\u6C14\u6563\u5C04\uFF1A\u8FD1\u65E5\u6655\u5C42 + \u5730\u5E73\u7EBF\u8584\u972D\uFF0C\u51CF\u5C11\u8FDC\u666F\u5E73\u6D82\u611F
  col += uSunColor * pow(sd, 64.0) * 0.16 * uSunGlow * (0.55 + 0.45 * smoothstep(-0.06, 0.28, h));
  col = mix(col, uHorizon, 0.1 * exp(-abs(h + 0.02) * 20.0));
  // \u4E91
  vec2 cuv = d.xz / max(0.12, d.y + 0.34) * uCloudScale;
  cuv += vec2(uTime * 0.007, uTime * 0.0028);
  float n = fbm(cuv * 1.25 + 2.0);
  float n2 = fbm(cuv * 3.1 + 9.0);
  float m = n * 0.64 + n2 * 0.36;
  float lo = 0.52 - uCloudAmt * 0.17;
  float c = smoothstep(lo, lo + 0.27, m);
  c *= smoothstep(-0.01, 0.13, h);
  vec3 cc = mix(uCloudDark, uCloudColor, smoothstep(0.4, 0.92, m));
  cc = mix(cc, uCloudWarm, pow(sd, 2.2) * 0.8);
  col = mix(col, cc, c * (0.5 + 0.5 * uCloudAmt));
  // \u661F\uFF08\u5728\u7F51\u683C\u5185\u53D6\u5C0F\u5706\u70B9\uFF0C\u907F\u514D\u6574\u683C\u65B9\u5757\uFF09
  vec2 sp = d.xz / max(0.06, d.y + 0.14) * 44.0;
  vec2 sf = fract(sp) - 0.5;
  float st = hash21(floor(sp));
  float tw = 0.62 + 0.38 * sin(uTime * 1.6 + st * 43.0);
  float sdot = smoothstep(0.2, 0.03, length(sf));
  col += vec3(0.82, 0.9, 1.0) * sdot * smoothstep(0.975, 0.998, st) * uStars * tw * smoothstep(0.18, 0.55, h);
  // \u96F7\u5149
  if (uFlash > 0.001) {
    float fn = fbm((cuv * 1.25 + 2.0) * 1.35 + 4.0);
    col += vec3(0.6, 0.72, 1.0) * uFlash * (0.12 + 0.95 * smoothstep(0.22, 0.95, fn)) * smoothstep(-0.03, 0.4, h);
  }
  // \u6296\u52A8\uFF1A\u538B\u4F4F\u5929\u7A7A\u6E10\u53D8\u8272\u5E26
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 200.0;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Vd(i,t={}){let{top:e="#243a4e",mid:n="#5b7688",horizon:s="#d8c4a6",bottom:r="#8a9490",sunDir:a=[.4,.18,-.85],sunColor:o="#ffd9a8",sunGlow:c=1,sunPow:l=1400,cloudColor:u="#f2e6d0",cloudDark:d="#66727e",cloudWarm:h="#ffd0a0",cloudAmt:p=.5,cloudScale:g=1.15,stars:y=0,horizonBand:m=.6}=t,f={uTop:{value:new ot(e)},uMid:{value:new ot(n)},uHorizon:{value:new ot(s)},uBottom:{value:new ot(r)},uSunColor:{value:new ot(o)},uSunDir:{value:new P(a[0],a[1],a[2]).normalize()},uCloudColor:{value:new ot(u)},uCloudDark:{value:new ot(d)},uCloudWarm:{value:new ot(h)},uTime:{value:0},uSunPow:{value:l},uSunGlow:{value:c},uCloudAmt:{value:p},uCloudScale:{value:g},uStars:{value:y},uFlash:{value:0},uHorizonBand:{value:m}},b=new Je({uniforms:f,vertexShader:f_,fragmentShader:p_,side:$e,depthWrite:!1,depthTest:!1,fog:!1}),v=new ft(new Le(320,40,24),b);return v.frustumCulled=!1,v.renderOrder=-100,v.position.copy(i.camera.position),i.scene.add(v),i.sky={mesh:v,u:f},i.anims.push(x=>{f.uTime.value=x,v.position.copy(i.camera.position)}),i.sky}function Gd(i,t={}){let{radius:e=220,height:n=92,y:s=-38,seed:r=1,peaks:a=5,colorTop:o="#93aab2",colorBot:c="#6f8794",trees:l=!0,treeColor:u="#3f5964",opacity:d=1,renderOrder:h=-20,heroIndex:p=null}=t,g=Fd({w:2048,h:512,seed:r,peaks:a,colorTop:o,colorBot:c,trees:l,treeColor:u,height:.8,base:.95,fade:.55}),y=Re(g,{wrap:"x",shared:!1,aniso:2}),m=new _e(e,e,n,64,1,!0),f=new pe({map:y,transparent:!0,depthWrite:!1,side:$e,fog:!1,opacity:d,toneMapped:!0}),b=new ft(m,f);return b.position.y=s+n/2,b.renderOrder=h,b.frustumCulled=!1,i.scene.add(b),b}function Wd(i,t,e={}){let{count:n=8,x:s=[-20,20],y:r=[.5,3],z:a=[-20,0],size:o=[10,22],color:c="#e2e8e2",opacity:l=.2,seed:u=1,order:d=20,drift:h=[1.2,.35],speed:p=1}=e,g=me(),y=Ee(u*71+3),m=new gn({map:g.cloud,color:c,transparent:!0,opacity:l,depthWrite:!1,fog:!1,toneMapped:!0}),f=Oe(t),b=[],v=Eh(i,n);for(let x=0;x<v;x++){let S=new Mn(m),E=Zt(o[0],o[1],y());S.scale.set(E,E*(.42+y()*.2),1);let w=Zt(s[0],s[1],y()),C=Zt(r[0],r[1],y()),M=Zt(a[0],a[1],y());S.position.set(w,C,M),S.renderOrder=d+Math.floor(y()*3),f.add(S),b.push({sp:S,bx:w,by:C,bz:M,ph:y()*Math.PI*2,k:.5+y()*.7})}return i.anims.push(x=>{for(let S of b)S.sp.position.x=S.bx+Math.sin(x*.07*p+S.ph)*h[0]*S.k*3,S.sp.position.y=S.by+Math.sin(x*.11*p+S.ph*1.7)*.5,S.sp.position.z=S.bz+Math.cos(x*.05*p+S.ph)*h[1]*S.k*3}),f}function Xd(i,t,e={}){let{y:n=-7,spread:s=7,rMin:r=16,rMax:a=58,count:o=24,size:c=[16,34],color:l="#f2ead8",opacity:u=.42,seed:d=1,angle:h=[-Math.PI,Math.PI],plane:p=null,order:g=-5,drift:y=3}=e,m=me(),f=Ee(d*37+11),b=Oe(t);if(p){let{y:E=n+1.5,size:w=240,opacity:C=.5,color:M=l}=p,_=m.cloud.clone();_.wrapS=_.wrapT=jn,_.repeat.set(5,5),_.needsUpdate=!0;let T=new oe(w,w,1,1),L=new pe({map:_,color:M,transparent:!0,opacity:C,depthWrite:!1,fog:!1,toneMapped:!0}),I=new ft(T,L);I.rotation.x=-Math.PI/2,I.position.y=E,I.renderOrder=g-2,b.add(I),i.anims.push(U=>{_.offset.x=U*.004%1,_.offset.y=U*.002%1})}let v=new gn({map:m.cloud,color:l,transparent:!0,opacity:u,depthWrite:!1,fog:!1,toneMapped:!0}),x=[],S=Eh(i,o);for(let E=0;E<S;E++){let w=new Mn(v),C=Zt(h[0],h[1],f()),M=Zt(r,a,Math.pow(f(),.8)),_=Zt(c[0],c[1],f());w.scale.set(_,_*(.34+f()*.18),1);let T=Math.cos(C)*M,L=Math.sin(C)*M,I=n+(f()-.5)*s;w.position.set(T,I,L),w.renderOrder=g+Math.floor(f()*3),b.add(w),x.push({sp:w,bx:T,by:I,bz:L,ph:f()*Math.PI*2,k:.5+f()*.8})}return i.anims.push(E=>{for(let w of x)w.sp.position.x=w.bx+Math.sin(E*.045+w.ph)*y*w.k,w.sp.position.z=w.bz+Math.cos(E*.04+w.ph*1.4)*y*.6*w.k,w.sp.position.y=w.by+Math.sin(E*.09+w.ph)*.4}),b}function wh(i,t,e={}){let{count:n=40,area:s={x:[-6,6],y:[.4,3.2],z:[-6,6]},center:r=[0,0,0],color:a=16769162,size:o=.17,opacity:c=.9,speed:l=.35,rise:u=.12,seed:d=1,twinkle:h=.6,order:p=0,additive:g=!0}=e,y=me(),m=Ee(d*43+5),f=Eh(i,n),b=new Float32Array(f*3),v=new Float32Array(f*3),x=[],S=new ot(a);for(let M=0;M<f;M++){let _=r[0]+Zt(s.x[0],s.x[1],m()),T=r[1]+Zt(s.y[0],s.y[1],m()),L=r[2]+Zt(s.z[0],s.z[1],m());x.push({bx:_,by:T,bz:L,ph:m()*Math.PI*2,k:.4+m()*.8,y0:T}),b[M*3]=_,b[M*3+1]=T,b[M*3+2]=L}let E=new xe;E.setAttribute("position",new Wt(b,3)),E.setAttribute("color",new Wt(v,3));let w=new Fr({map:y.spore,color:16777215,size:o,sizeAttenuation:!0,transparent:!0,opacity:c,blending:g?re:Pn,depthWrite:!1,toneMapped:!1,vertexColors:!0}),C=new ls(E,w);return C.frustumCulled=!1,C.renderOrder=p,t.add(C),i.anims.push(M=>{let _=E.attributes.position.array,T=E.attributes.color.array;for(let L=0;L<x.length;L++){let I=x[L];_[L*3]=I.bx+Math.sin(M*.33*I.k+I.ph)*.7+Math.sin(M*.71+I.ph*2.1)*.25,_[L*3+1]=I.by+Math.sin(M*.41*I.k+I.ph*1.7)*.4+u*Math.sin(M*.13+I.ph),_[L*3+2]=I.bz+Math.cos(M*.27*I.k+I.ph*1.3)*.7;let U=.45+.55*Math.pow(.5+.5*Math.sin(M*(.9+I.k*.8)+I.ph*3),2),k=1-h+h*U;T[L*3]=S.r*k,T[L*3+1]=S.g*k,T[L*3+2]=S.b*k}E.attributes.position.needsUpdate=!0,E.attributes.color.needsUpdate=!0}),C}var qd=`
varying vec2 vUv; varying float vDist; varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,m_=`
uniform float uTime, uOpacity, uSpeed, uRipple, uFogDensity;
uniform vec3 uDeep, uShallow, uSky, uFog;
varying vec2 vUv; varying float vDist; varying vec3 vWorld;
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(11.3, 7.1); a *= 0.5; } return s; }
void main() {
  vec2 p = vUv * vec2(5.0, 4.0);
  float t = uTime * uSpeed;
  float n1 = fbm(p * 1.4 + vec2(t * 0.22, t * 0.08));
  float n2 = fbm(p * 2.6 - vec2(t * 0.3, -t * 0.12) + 4.0);
  float h = n1 * 0.62 + n2 * 0.38;
  vec3 col = mix(uDeep, uShallow, smoothstep(0.32, 0.78, h));
  // H-05 \u6C34\u9762\uFF1A\u63A0\u5C04\u89D2\u83F2\u6D85\u5C14\u6620\u5929\u8272 + \u4E24\u5C42\u7EC6\u788E\u9AD8\u5149
  float fres = pow(1.0 - clamp(normalize(cameraPosition - vWorld).y, 0.0, 1.0), 3.0);
  col = mix(col, uSky * 0.92, clamp(fres * 0.42 * uRipple + 0.05, 0.0, 0.55));
  float sp = smoothstep(0.64, 0.9, fbm(p * 3.4 + vec2(t * 0.5, -t * 0.4) + 8.0));
  float glint = smoothstep(0.84, 0.99, fbm(p * 5.6 + vec2(-t * 0.42, t * 0.28) + 17.0));
  col += uSky * (sp * 0.55 + glint * 0.35) * uRipple;
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
  col = mix(col, uFog, f);
  gl_FragColor = vec4(col, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Yd(i,t,e={}){let{x:n=0,y:s=.02,z:r=0,w:a=10,d:o=8,ry:c=0,deep:l="#12343a",shallow:u="#3f6f72",sky:d="#b6cfc8",opacity:h=.86,speed:p=.6,ripple:g=1}=e,y=i.scene.fog,m=new Je({uniforms:{uTime:{value:0},uOpacity:{value:h},uSpeed:{value:p},uRipple:{value:g},uDeep:{value:new ot(l)},uShallow:{value:new ot(u)},uSky:{value:new ot(d)},uFog:{value:y?y.color:new ot("#9aadae")},uFogDensity:{value:y&&y.isFogExp2?y.density:.01}},vertexShader:qd,fragmentShader:m_,transparent:!0,depthWrite:!1,fog:!1}),f=new ft(new oe(a,o,1,1),m);return f.rotation.x=-Math.PI/2,f.rotation.z=c,f.position.set(n,s,r),f.renderOrder=1,t.add(f),i.anims.push(b=>{m.uniforms.uTime.value=b}),f}var g_=`
uniform float uTime, uOpacity, uFogDensity;
uniform vec3 uDark, uLight, uFog;
varying vec2 vUv; varying float vDist;
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(5.3, 3.1); a *= 0.5; } return s; }
void main() {
  float t = uTime;
  float n = fbm(vec2(vUv.x * 7.0 + 2.0, vUv.y * 2.0 + t * 1.35));
  float s = fbm(vec2(vUv.x * 23.0, vUv.y * 5.5 + t * 2.5));
  float streak = smoothstep(0.33, 0.78, n * 0.52 + s * 0.48);
  vec3 col = mix(uDark, uLight, streak);
  float edge = smoothstep(0.0, 0.13, vUv.x) * smoothstep(1.0, 0.87, vUv.x);
  float topFade = 0.45 + 0.55 * smoothstep(1.0, 0.78, vUv.y);
  float a = edge * (0.5 + 0.45 * streak) * topFade * uOpacity;
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
  col = mix(col, uFog, f);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Kd(i,t,e={}){let{x:n=0,y:s=0,z:r=0,w:a=3.4,h:o=11,ry:c=0,dark:l="#4c737c",light:u="#e6f2f0",opacity:d=.95}=e,h=i.scene.fog,p=new Je({uniforms:{uTime:{value:0},uOpacity:{value:d},uDark:{value:new ot(l)},uLight:{value:new ot(u)},uFog:{value:h?h.color:new ot("#9aadae")},uFogDensity:{value:h&&h.isFogExp2?h.density:.01}},vertexShader:qd,fragmentShader:g_,transparent:!0,depthWrite:!1,side:Kt,fog:!1}),g=new oe(a,o,1,1);g.translate(0,o/2,0);let y=new ft(g,p);return y.position.set(n,s,r),y.rotation.y=c,y.renderOrder=3,t.add(y),i.anims.push(m=>{p.uniforms.uTime.value=m}),y}function Zd(i,t,{id:e,label:n,x:s,y:r,z:a,color:o="#ffe4b2",phase:c=0,beam:l=!0}={}){let u=me(),d=Oe(t,s,r,a),h=new ot(o),p=(w,C,M,_,T,L)=>{let I=new gn({map:u[w],color:C,transparent:!0,opacity:M,blending:re,depthWrite:!1,toneMapped:!1}),U=new Mn(I);return U.scale.set(_,T,1),U.renderOrder=L,d.add(U),{sp:U,m:I}},g=p("glow",h,.62,1.5,1.5,7),y=p("star",new ot("#fff3d6"),.8,1.35,1.35,8),m=p("glow",new ot("#fff9ec"),.95,.5,.5,9),f=null;l&&(f=p("beam",h,.42,.75,3.4,6),f.sp.center.set(.5,.08),f.sp.position.y=0);let b=new oe(1.6,1.6),v=new pe({map:u.glow,color:h,transparent:!0,opacity:.32,blending:re,depthWrite:!1,toneMapped:!1}),x=new ft(b,v);x.rotation.x=-Math.PI/2,x.position.y=-1.2,x.renderOrder=5,d.add(x);let S=r;i.anims.push(w=>{let C=Math.sin(w*1.05+c)*.11;d.position.y=S+C;let M=.5+.5*Math.sin(w*1.55+c*1.7);g.m.opacity=.5+.24*M,g.sp.scale.setScalar(1.4+.28*M),y.m.opacity=.55+.4*M,y.sp.scale.setScalar(1.15+.45*M),y.sp.material.rotation=w*.22+c,m.m.opacity=.8+.2*M,f&&(f.m.opacity=.3+.16*M),v.opacity=.2+.14*M,x.scale.setScalar(.9+.14*M)});let E={id:e,label:n,root:d,pos:new P(s,r,a),phase:c,el:null,seen:!1,near:!1};return i.points.push(E),E}function Sh(i,t,e={}){let{x:n=0,y:s=.04,z:r=0,size:a=13,opacity:o=.85,spin:c=.025,pulse:l=.22,order:u=2,tone:d="#ffe2ad",tone2:h="#ffb878",color:p=16777215}=e,g=Od(1024,{tone:d,tone2:h,glow:.9}),y=Re(g,{wrap:"clamp",shared:!1,aniso:8}),m=new pe({map:y,color:p,transparent:!0,opacity:o,blending:re,depthWrite:!1,toneMapped:!1,side:Kt}),f=new oe(a,a,1,1),b=new ft(f,m);return b.rotation.x=-Math.PI/2,b.position.set(n,s,r),b.renderOrder=u,t.add(b),i.anims.push(v=>{c&&(b.rotation.z=v*c),m.opacity=o*(1-l*.5+l*.5*Math.sin(v*1.35))}),b}function gs(i,t,{x:e=0,y:n=2,z:s=0,color:r=16757865,intensity:a=10,distance:o=12,decay:c=2,flicker:l=0,phase:u=0}={}){let d=new fa(new ot(r),a,o,c);if(d.position.set(e,n,s),t.add(d),l){let h=a;i.anims.push(p=>{d.intensity=h*(1-l+l*(.55+.45*Math.sin(p*7.3+u)*Math.sin(p*3.1+u*1.7)))})}return d}function $d(){let i=[];return{arr:i,add:(e,n,s,r)=>i.push(Gr(e,{p:n||[0,0,0],r:s||[0,0,0],s:r===void 0?1:r}))}}function Jd(i,t,{x:e=0,y:n=0,z:s=0,ry:r=0,s:a=.86,color:o=10003098}={}){let c=Oe(t,e,n,s,r);c.scale.setScalar(a);let l=rr(i,o,"lionstone"),u=Xn(i,2301724,"lioneye"),d=$d(),h=(f,b=12)=>new Le(f,b,Math.max(7,b-2)),p=(f,b,v)=>new Ie(f,b,v);d.add(p(1.42,.2,1.96),[0,.1,0]),d.add(p(1.16,.52,1.66),[0,.46,0]),d.add(p(1.5,.16,2.04),[0,.8,0]);for(let f of[-1,1])for(let b of[-1,1])d.add(h(.12,8),[f*.62,.5,b*.74],null,[1,.9,1]);let g=.88;d.add(h(.52,14),[0,g+.5,-.36],null,[.96,1.14,1.16]),d.add(h(.46,14),[0,g+.76,.06],null,[.96,1.06,1.28]),d.add(h(.44,14),[0,g+.92,.34],null,[.9,1,.96]);for(let f of[-1,1])d.add(new _e(.13,.17,.8,8),[f*.27,g+.42,.52],[.14,0,f*-.05]),d.add(h(.16,10),[f*.27,g+.09,.65],null,[1.18,.66,1.36]),d.add(h(.16,10),[f*.33,g+.09,-.2],null,[1.12,.66,1.4]),d.add(new _e(.17,.22,.44,8),[f*.33,g+.26,-.24],[.35,0,0]);let y=g+1.38;d.add(h(.37,16),[0,y,.35],null,[.98,.98,1.02]),d.add(h(.28,12),[0,y-.09,.67],null,[.88,.74,.84]),d.add(h(.13,10),[0,y-.01,.86],null,[1.05,.82,.7]),d.add(p(.36,.11,.22),[0,y+.13,.63],[.22,0,0]),d.add(h(.16,10),[0,y-.27,.62],null,[1.02,.74,.82]);for(let f of[-1,1])d.add(new Ze(.1,.24,6),[f*.28,y+.3,.28],[.15,0,f*-.45]);for(let f=0;f<12;f++){let b=f/12*Math.PI*2;d.add(h(.16,8),[Math.cos(b)*.43,y+.12+Math.sin(b*2+.4)*.17,.1+Math.sin(b)*.34],null,[1,.92,1])}for(let f=0;f<7;f++){let b=(f/6-.5)*2.3;d.add(h(.17,8),[Math.sin(b)*.46,y-.22-Math.abs(b)*.12,.06+Math.cos(b)*.12],null,[.95,1.04,.95])}for(let f=0;f<4;f++)d.add(h(.15-f*.012,8),[.05*f,g+.86+f*.03,-.72-f*.09],null,[1,.9,1]);d.add(h(.17,12),[.27,g+.14,.76],null,[1,1,1]),j(c,Qn(d.arr),l,{cast:i.shadow,recv:!0});let m=$d();for(let f of[-1,1])m.add(h(.052,8),[f*.17,y+.07,.69]);return j(c,Qn(m.arr),u,{}),c}function x_(i){let n=Ln(256,640),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,640);r.addColorStop(0,"#414b48"),r.addColorStop(.5,"#38423f"),r.addColorStop(1,"#2c3432"),s.fillStyle=r,s.fillRect(0,0,256,640);let a=Ee(77);for(let u=0;u<240;u++){let d=a()*256,h=a()*640,p=1+a()*8;s.fillStyle=a()>.5?`rgba(200,205,190,${.02+a()*.05})`:`rgba(10,14,12,${.05+a()*.1})`,s.beginPath(),s.arc(d,h,p,0,7),s.fill()}for(let u=0;u<26;u++){let d=a()*256,h=a()*640*.5;s.strokeStyle=`rgba(20,26,20,${.12+a()*.16})`,s.lineWidth=1+a()*2,s.beginPath(),s.moveTo(d,h),s.lineTo(d+(a()-.5)*10,h+40+a()*160),s.stroke()}for(let u=0;u<40;u++){let d=a()*256,h=640-a()*90;s.fillStyle=`rgba(70,96,58,${.15+a()*.3})`,s.beginPath(),s.arc(d,h,4+a()*14,0,7),s.fill()}let o=4,c=3;s.textAlign="center",s.textBaseline="middle",s.font='600 42px "Lingxu Serif","Noto Serif SC","Songti SC","STSong","SimSun",serif';for(let u=0;u<o;u++){let d=206-u*52;for(let h=0;h<c;h++){let p=i[(u*c+h)%i.length],g=92+h*150;s.fillStyle="rgba(8,10,9,0.85)",s.fillText(p,d+2,g+2),s.fillStyle="rgba(214,201,168,0.68)",s.fillText(p,d,g)}}s.strokeStyle="rgba(8,10,9,0.7)",s.lineWidth=2,s.beginPath(),s.moveTo(0,60),s.lineTo(60,90),s.lineTo(96,80),s.lineTo(130,120),s.stroke(),s.beginPath(),s.moveTo(210,0),s.lineTo(190,60),s.lineTo(220,100),s.stroke();let l=s.createLinearGradient(0,640*.72,0,640);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(6,10,9,0.75)"),s.fillStyle=l,s.fillRect(0,0,256,640),n}function Ta(i,t,{x:e=0,y:n=0,z:s=0,ry:r=0,tilt:a=.1,h:o=2.5,w:c=1.05,names:l=["\u9646\u9752\u5D16","\u6C88\u65E0\u548E","\u67F3\u4E09\u66F4","\u767D\u9732","\u987E\u957F\u98CE","\u8C22\u65E0\u8863","\u9648\u62FE","\u963F\u8605","\u5468\u884D","\u82CF\u665A","\u95FB\u4EBA\u6E21","\u5C0F\u6EE1"],seed:u=1,text:d=!0}={}){let h=Oe(t,e,n,s,r),p=rr(i,6910831,"stele_stone"),g=ps(i,6187365,"stele_cliff");j(h,Et(c+.62,.32,.78,[2,1]),p,{y:.16,cast:i.shadow,recv:!0}),j(h,Et(c+.34,.2,.6,[2,1]),p,{y:.42,cast:i.shadow,recv:!0});let y=Oe(h,0,.52,0);y.rotation.x=a,y.rotation.z=a*.7;let m=o*.78;if(j(y,Et(c,m,.26,[1.2,2.4]),p,{y:m/2,cast:i.shadow,recv:!0}),d){let f=Re(x_(l),{wrap:"clamp",shared:!1,aniso:8}),b=new Ne({map:f,roughness:.92,metalness:.02,emissive:16777215,emissiveMap:f,emissiveIntensity:.1});j(y,new oe(c*.94,m*.96),b,{y:m/2,z:.136})}return j(y,Et(c*.86,.36,.24),g,{x:-.1,y:m+.12,z:.02,rx:.22,rz:-.16,cast:i.shadow}),j(y,Et(c*.5,.3,.22),g,{x:.24,y:m+.06,z:-.06,rx:.1,rz:.3,cast:i.shadow}),j(h,new Wi(.34,1),g,{x:.72,y:.14,z:.5,s:[1.1,.55,.9],recv:!0}),j(h,new Wi(.24,1),g,{x:-.78,y:.1,z:.42,s:[1.2,.5,.9],recv:!0}),h}var Ah=[{id:"gate",ch:"\u58F9",name:"\u5C71\u95E8 \xB7 \u4E91\u9636",sub:"\u77F3\u9636\u81EA\u4E91\u91CC\u4E0B\u6765\uFF0C\u4EBA\u81EA\u77F3\u9636\u4E0A\u8FDB\u53BB\u3002"},{id:"sword",ch:"\u8D30",name:"\u5251\u51A2 \xB7 \u4E07\u5251",sub:"\u5343\u767E\u67C4\u5251\u63D2\u5728\u571F\u91CC\uFF0C\u90FD\u5728\u7B49\u4E00\u4E2A\u80FD\u62D4\u5B83\u4EEC\u7684\u4EBA\u3002"},{id:"backhill",ch:"\u53C1",name:"\u540E\u5C71 \xB7 \u4E09\u754C\u95E8",sub:"\u4E09\u754C\u95E8\u5F84\u5E76\u7ACB\u5728\u5C71\u5773\u91CC\uFF0C\u98CE\u4ECE\u4E09\u9053\u95E8\u91CC\u5404\u8D70\u5404\u7684\u3002"}],En={x:0,z:-27,r:10},ke={x:0,z:-58,y:-.8,rx:24,rz:12.5},Ms=[{id:"gate_arch",label:"\u5C71\u95E8\u724C\u574A",zone:"gate",text:"\u4E09\u5341\u4E08\u724C\u574A\uFF0C\u533E\u4E66\u300C\u7075\u589F\u300D\u3002\u77F3\u9636\u81EA\u4E91\u91CC\u4E0B\u6765\uFF0C\u4EBA\u81EA\u77F3\u9636\u4E0A\u8FDB\u53BB\u3002"},{id:"gate_steps",label:"\u77F3\u9636\u4E91\u6D77",zone:"gate",text:"\u4E91\u6D77\u5728\u9636\u4E0B\u7FFB\u6D8C\u3002\u5C71\u95E8\u4E4B\u5916\uFF0C\u5DF2\u662F\u4EBA\u95F4\u3002"},{id:"giant_sword",label:"\u5251\u51A2\u5DE8\u5251",zone:"sword",text:"\u56DB\u5341\u4E8C\u4E08\u6298\u5251\u9547\u4E8E\u51A2\u5FC3\uFF0C\u56DB\u6761\u7C97\u94C1\u7D22\u9501\u7740\u5C71\u9AA8\u3002"},{id:"sword_array",label:"\u5251\u9635\u77F3\u53F0",zone:"sword",text:"\u6B8B\u9635\u5C1A\u8F6C\uFF0C\u4E5D\u67C4\u63D2\u5251\u5728\u571F\u91CC\u7B49\u4E00\u4E2A\u80FD\u62D4\u5B83\u4EEC\u7684\u4EBA\u3002"},{id:"three_gates",label:"\u4E09\u754C\u95E8",zone:"backhill",text:"\u5FC3\u6E0A\u3001\u5251\u72F1\u3001\u70EC\u706F\uFF0C\u4E09\u9053\u95E8\u5F84\u5E76\u7ACB\uFF1B\u98CE\u4ECE\u4E09\u9053\u95E8\u91CC\u5404\u8D70\u5404\u7684\u3002"},{id:"heart_tower",label:"\u5FC3\u6E0A\u5854",zone:"backhill",text:"\u5854\u7ACB\u6DF1\u6F6D\u4E4B\u5FC3\uFF0C\u4E09\u5C42\u706F\u706B\u7167\u4E0D\u89C1\u5E95\u3002"}],Rh=320,Ch=200,Yi=128,Ki=96,ys=Rh/2,xs=Ch/2,_s=Rh/Yi,vs=Ch/Ki,Dn=Yi+1,jd=Ki+1,bi={grassA:new ot("#3f5442"),grassB:new ot("#788b5c"),rock:new ot("#747e75"),rockD:new ot("#46555a"),slab:new ot("#8f9188"),scorch:new ot("#181410"),scorchGold:new ot("#3c2a1a"),scorchCyan:new ot("#1e2d32"),bed:new ot("#243638")};function Th(i,t,e,n,s,r,a){return(1-Xe(s,s+a,Math.abs(i-e)))*(1-Xe(r,r+a,Math.abs(t-n)))}function Ei(i,t,e,n,s,r){let a=s-e,o=r-n,c=se(((i-e)*a+(t-n)*o)/(a*a+o*o||1),0,1);return Math.hypot(i-(e+a*c),t-(n+o*c))}function v_(i,t,e,n,s,r,a,o){let c=(p,g,y,m)=>p*m-g*y,l=c(e-i,n-t,s-i,r-t),u=c(e-i,n-t,a-i,o-t),d=c(a-s,o-r,i-s,t-r),h=c(a-s,o-r,e-s,n-r);return(l>0&&u<0||l<0&&u>0)&&(d>0&&h<0||d<0&&h>0)?0:Math.min(Ei(i,t,s,r,a,o),Ei(e,n,s,r,a,o),Ei(s,r,i,t,e,n),Ei(a,o,i,t,e,n))}function M_(i,t){let e=We(i*.018,t*.018,4,11)*2.6+.3;e+=Xe(48,134,Math.abs(i))*27*(.55+.45*We(i*.026,t*.026,3,3)),e+=Xe(66,100,t)*21*(.6+.4*We(i*.02,t*.02,3,7)),e+=Xe(68,100,-t)*34*(.55+.45*We(i*.024,t*.02,3,9)),e=Zt(e,.45,Th(i,t,0,50,10,8,4)*.93),e=Zt(e,1.6,Th(i,t,0,38.5,9,4.6,3.2)*.97);{let n=Ei(i,t,0,33,14,4),r=1.6+se((33-t)/29,0,1)*4.4;e=Zt(e,r,(1-Xe(3.2,11.5,n))*.9)}{let n=Math.hypot(i-14,t+12);e=Zt(e,6,(1-Xe(14,30,n))*.95);let s=Math.hypot(i-14,t+14);e+=(1-Xe(3.5,12,s))*2}e=Zt(e,3,Th(i,t,0,-34,14,8.5,3.2)*.97);{let n=Math.hypot((i-ke.x)/ke.rx,(t-ke.z)/ke.rz);e=Zt(e,-3.6,(1-Xe(.72,1.18,n))*.96)}return e+=Xe(65,76,-t)*19*(.72+.28*We(i*.03,t*.02,3,5)),e+=Xe(74,100,-t)*12,e}function b_(){let i=document.createElement("canvas");i.width=128,i.height=128;let t=i.getContext("2d"),e=t.createImageData(128,128),n=Ee(91);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=(r*128+a)*4,c=205+Math.floor((We(a*.09,r*.09,3,3)*.5+.5)*42+(n()-.5)*10);e.data[o]=e.data[o+1]=e.data[o+2]=se(c,150,255),e.data[o+3]=255}t.putImageData(e,0,0);let s=new In(i);return s.wrapS=s.wrapT=jn,s.colorSpace=Pe,s.anisotropy=4,s}function E_(){let i=document.createElement("canvas");i.width=64,i.height=96;let t=i.getContext("2d"),e=Ee(77);for(let s=0;s<9;s++){let r=8+e()*48,a=r+(e()-.5)*28,o=44+e()*46,c=2+e()*2.4,l=t.createLinearGradient(0,96,0,96-o);l.addColorStop(0,"rgba(112,112,112,0.95)"),l.addColorStop(.55,"rgba(190,190,190,0.95)"),l.addColorStop(1,"rgba(255,255,255,0.92)"),t.fillStyle=l,t.beginPath(),t.moveTo(r-c,96),t.quadraticCurveTo(r-c*.4,96-o*.55,a,96-o),t.quadraticCurveTo(r+c*.5,96-o*.5,r+c,96),t.closePath(),t.fill()}let n=new In(i);return n.colorSpace=Pe,n.minFilter=mi,n.magFilter=Cn,n}function w_(i,t){let e=new oe(Rh,Ch,Yi,Ki);e.rotateX(-Math.PI/2);let n=e.attributes.position,s=new Float32Array(Dn*jd),r=new Int32Array(Dn*jd);for(let f=0;f<n.count;f++){let b=n.getX(f),v=n.getZ(f),x=se(Math.round((b+ys)/_s),0,Yi),E=se(Math.round((v+xs)/vs),0,Ki)*Dn+x,w=M_(b,v);n.setY(f,w),s[E]=w,r[E]=f}e.computeVertexNormals();let a=new Float32Array(n.count*3),o=new ot,c=Ee(424242);for(let f=0;f<n.count;f++){let b=n.getX(f),v=n.getZ(f),x=n.getY(f),S=se(Math.round((b+ys)/_s),0,Yi),E=se(Math.round((v+xs)/vs),0,Ki),w=s[E*Dn+Math.max(0,S-1)],C=s[E*Dn+Math.min(Yi,S+1)],M=s[Math.max(0,E-1)*Dn+S],_=s[Math.min(Ki,E+1)*Dn+S],T=Math.hypot((C-w)/(2*_s),(_-M)/(2*vs)),L=We(b*.05,v*.05,3,5);o.copy(bi.grassA).lerp(bi.grassB,se(.5+.5*L,0,1)),o.lerp(bi.rock,Xe(.55,1.35,T+x/90)*.88),T>1.4&&o.lerp(bi.rockD,.5),x<-.6&&o.lerp(bi.bed,Xe(-.6,-3.2,x)*.8);let I=0;Math.abs(b)<8.6&&v>33&&v<45.5&&(I=.95),Math.abs(b)<7.2&&v>=45.5&&v<58&&(I=.6),Ei(b,v,0,33,14,4)<3&&(I=Math.max(I,.68)),Math.hypot(b-14,v+12)<19&&(I=Math.max(I,.55*(1-Xe(12,19,Math.hypot(b-14,v+12))))),Math.abs(b)<15&&v>-44&&v<-23&&(I=Math.max(I,.42)),Math.abs(b)<3.4&&v>-44&&v<-23&&(I=.72),Math.hypot(b-En.x,v-En.z)<7.2&&(I=.88),I>0&&o.lerp(bi.slab,I);let U=.9+c()*.18;a[f*3]=o.r*U,a[f*3+1]=o.g*U,a[f*3+2]=o.b*U}e.setAttribute("color",new Wt(a,3));let l=e.attributes.color,u=a.slice(),d=s.slice(),h=new Ne({vertexColors:!0,roughness:.97,metalness:0,map:b_()});h.map.repeat.set(26,18);let p=new ft(e,h);p.receiveShadow=t,p.castShadow=!1,i.add(p);function g(f,b){let v=(f+ys)/_s,x=(b+xs)/vs,S=se(Math.floor(v),0,Yi-1),E=se(Math.floor(x),0,Ki-1),w=se(v-S,0,1),C=se(x-E,0,1),M=s[E*Dn+S],_=s[E*Dn+S+1],T=s[(E+1)*Dn+S],L=s[(E+1)*Dn+S+1];return Zt(Zt(M,_,w),Zt(T,L,w),C)}function y(f,b,v,x,S={}){let E=S.tint==="gold"?bi.scorchGold:S.tint==="cyan"?bi.scorchCyan:bi.scorch,w=v+3,C=Math.max(0,Math.floor((f-w+ys)/_s)),M=Math.min(Yi,Math.ceil((f+w+ys)/_s)),_=Math.max(0,Math.floor((b-w+xs)/vs)),T=Math.min(Ki,Math.ceil((b+w+xs)/vs));for(let L=_;L<=T;L++)for(let I=C;I<=M;I++){let U=L*Dn+I,k=-ys+I*_s,N=-xs+L*vs,W=Math.hypot(k-f,N-b);if(W>w)continue;let z=1-Xe(0,w,W),Q=Math.pow(z,1.35);s[U]-=x*Q;let et=r[U];if(et===void 0)continue;n.setY(et,s[U]);let pt=se(Q*1.3,0,1);l.setXYZ(et,Zt(l.getX(et),E.r,pt),Zt(l.getY(et),E.g,pt),Zt(l.getZ(et),E.b,pt))}n.needsUpdate=!0,l.needsUpdate=!0,e.computeVertexNormals()}function m(){s.set(d);for(let f=0;f<s.length;f++){let b=r[f];b!==void 0&&n.setY(b,s[f])}l.array.set(u),n.needsUpdate=!0,l.needsUpdate=!0,e.computeVertexNormals()}return{mesh:p,geo:e,heightAt:g,crater:y,reset:m,H:s,interior:(f,b)=>Math.abs(f)<ys||Math.abs(b)<xs}}function S_(i,t,e){let n=Ee(20261216),s=[],r=0;for(;s.length<6200&&r<42e3;){r++;let w=(n()*2-1)*64,C=-84+n()*154,M=t.heightAt(w,C);M<-.55||Math.abs(w)<9.2&&C>32&&C<59||Ei(w,C,0,33,14,4)<4.6||Math.hypot(w-14,C+12)<16||Math.abs(w)<16&&C>-46&&C<-22||((w-ke.x)/(ke.rx+2))**2+((C-ke.z)/(ke.rz+2))**2<1||Math.hypot(t.heightAt(w+1.5,C)-t.heightAt(w-1.5,C),t.heightAt(w,C+1.5)-t.heightAt(w,C-1.5))/3>.85||s.push([w,M,C])}let a=new oe(.95,1);a.translate(0,.5,0);let o=a.attributes.position.count;a.setAttribute("color",new Wt(new Float32Array(o*3).fill(1),3));let c=new la({map:E_(),alphaTest:.32,side:Kt,transparent:!1,vertexColors:!0}),l={value:0},u={value:new P(0,0,0)};c.onBeforeCompile=w=>{w.uniforms.uTime=l,w.uniforms.uPlayer=u,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec3 uPlayer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          vec3 iPos = instanceMatrix[3].xyz;
          float bend = clamp(position.y, 0.0, 1.0);
          bend *= bend;
          float ph = iPos.x * 0.31 + iPos.z * 0.27;
          float w = sin(uTime * 1.6 + ph) * 0.6 + sin(uTime * 2.7 + ph * 1.7) * 0.4;
          transformed.x += bend * (0.10 + 0.17 * w);
          transformed.z += bend * (0.07 * sin(uTime * 1.2 + ph * 0.7));
          vec2 d = iPos.xz - uPlayer.xz;
          float dist = length(d);
          float push = smoothstep(8.0, 1.4, dist);
          transformed.xz += normalize(d + vec2(0.001)) * (push * 1.25 * bend);
        }`)},c.customProgramCacheKey=()=>"yj-grass";let d=new Gi(a,c,s.length);d.frustumCulled=!1,d.receiveShadow=e;let h=new qt,p=new hn,g=new P,y=new P,m=new ot,f=new ot("#597047"),b=new ot("#96a468"),v=[],x=new ot("#2b231d");for(let w=0;w<s.length;w++){let[C,M,_]=s[w],T=.75+n()*.95,L=.55+n()*.9,I=n()<.5?-1:1,U=f.clone().lerp(b,n()).multiplyScalar(.8+n()*.35);v.push({x:C,h:M,z:_,sc:T,sy:L,flip:I,baseCol:U}),y.set(C,M-.04,_),g.set(T*I,L,1),h.compose(y,p.identity(),g),d.setMatrixAt(w,h),d.setColorAt(w,U)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),i.add(d);function S(w,C,M){if(!(M>0))return;let _=M*M,T=!1;for(let L=0;L<v.length;L++){let I=v[L],U=I.x-w,k=I.z-C,N=U*U+k*k;if(N>_)continue;let z=Math.sqrt(N)<M*.8,Q=t.heightAt(I.x,I.z)-.04,et=z?.15:1;y.set(I.x,Q,I.z),g.set(I.sc*I.flip*et,I.sy*(z?.32:.9),1),h.compose(y,p.identity(),g),d.setMatrixAt(L,h),z&&d.setColorAt(L,x),T=!0}T&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0))}function E(){for(let w=0;w<v.length;w++){let C=v[w];y.set(C.x,C.h-.04,C.z),g.set(C.sc*C.flip,C.sy,1),h.compose(y,p.identity(),g),d.setMatrixAt(w,h),d.setColorAt(w,C.baseCol)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}return{mesh:d,uTime:l,uPlayer:u,relevel:S,resetGrass:E}}function on(i){return{id:i.id,label:i.label,kind:i.kind,hp:i.hp,maxHp:i.hp,radius:i.radius,center:i.center,group:i.group,alive:!0,giant:!!i.giant,cracked:!1,shake:0,phase:Math.random()*6.28,basePos:i.group.position.clone(),debris:i.debris||{count:12,size:.5,color:null}}}function Ph(i,t,e,n,s,r={}){let a=new ie;return a.position.set(e,n,s),t.add(a),_h(i,a,{x:0,y:0,z:0,s:r.s||1.08,color:r.color||16763274,glow:1}),bn(i,a,{x:0,y:2.05,z:0,color:r.color||16765850,size:3,opacity:.34,map:"glow"}),a}function T_(i,t,e,n){let s=(y,m)=>e.heightAt(y,m),r=De(i,"yj_slab",{map:me().slab,color:10989738,roughness:.95}),a=De(i,"yj_stone",{map:me().stone,color:10134172,roughness:.9}),o=ps(i,7701375,"yj_cliff"),c=De(i,"yj_wood",{map:me().wood,color:9072470,roughness:.86}),l=Fe(i),u=1.6;j(t,Et(18.4,.5,9.6,[8,4]),r,{y:u-.25,z:38.4,recv:!0,cast:i.shadow}),Mh(i,t,{x:0,y:.4,z:44.6,w:8.6,n:6,rise:.2,run:.5,mat:r,shadow:i.shadow}),Xr(i,t,{x0:-5.6,z0:44.6,x1:-5.6,z1:41.5,y:.42,h:.92,mat:a,postEvery:1.1}),Xr(i,t,{x0:5.6,z0:44.6,x1:5.6,z1:41.5,y:.42,h:.92,mat:a,postEvery:1.1});let d=Oe(t,0,u,41.5,0),h=10.4;for(let y of[-6.8,-2.6,2.6,6.8])j(d,Et(.86,h,.86),a,{x:y,y:h/2,z:0,cast:i.shadow,recv:!0}),j(d,Et(1.3,.72,1.3),a,{x:y,y:.36,z:0,recv:!0,cast:i.shadow}),j(d,Et(1.1,.32,1.1),a,{x:y,y:h+.16,z:0}),j(d,Et(1.14,.14,1.14),l,{x:y,y:h+.4,z:0});j(d,Et(15.6,.52,.78),c,{y:h-1.05,z:0,cast:i.shadow}),j(d,Et(15.8,.1,.86),l,{y:h-.72,z:0}),j(d,Et(14.4,.4,.6),c,{y:h-3.2,z:0}),j(d,Et(14.6,.08,.66),l,{y:h-2.94,z:0}),j(d,Et(10.2,.32,.46),c,{y:h-4.2,z:0}),wa(i,d,{text:"\u7075\u589F",x:0,y:h-2.1,z:.62,w:3.1,h:1.12,sub:""}),bn(i,d,{x:0,y:h-2.1,z:1.05,color:16767398,size:4.6,opacity:.3,map:"glow"}),gs(i,d,{x:0,y:h-1.8,z:2.4,color:16765600,intensity:10,distance:22,flicker:.16,phase:1.3}),or(i,d,{x:0,y:h+.72,z:0,w:10.6,d:3.2,h:1.36,rw:4.1,lift:.8,tileColor:"#3b464a",ridgeColor:"#1f2528",gold:!0,finial:!0,tileScale:.86,shadow:i.shadow});for(let y of[-5.25,5.25])or(i,d,{x:y,y:h+.16,z:0,w:4.9,d:2.5,h:.9,rw:1.9,lift:.5,tileColor:"#3b464a",ridgeColor:"#1f2528",gold:!0,finial:!0,tileScale:.8,shadow:i.shadow});for(let y of[-3.1,3.1])Ea(i,d,{x:y,y:h-2.9,z:.68,s:.82,hang:.55}),bn(i,d,{x:y,y:h-3.55,z:.72,color:16759144,size:2.2,opacity:.32,map:"glow"});for(let y of[-4.7,4.7]){let m=new ie;m.position.set(y,u,40.2),t.add(m),Jd(i,m,{x:0,y:0,z:0,ry:y<0?.22:-.22,s:1.25}),n.push(on({id:"lion_"+(y<0?"l":"r"),label:"\u77F3\u72EE",kind:"lion",hp:2,radius:1.7,center:new P(y,u+1.2,40.2),group:m,debris:{count:12,size:.5}}))}for(let y of[-1,1]){let m=new ie;t.add(m),Xr(i,m,{x0:y*9.1,z0:35.6,x1:y*9.1,z1:42.2,y:u,h:.98,mat:a,postEvery:1.7}),n.push(on({id:"gate_rail_"+y,label:"\u77F3\u680F\u6746",kind:"rail",hp:2,radius:2.8,center:new P(y*9.1,u+.8,38.9),group:m,debris:{count:12,size:.42}}))}[[5.6,46.6],[-5.6,46.6],[5.9,52.4],[-5.9,52.4],[6.2,57.5],[-6.2,57.5]].forEach(([y,m],f)=>{let b=s(y,m)-.04,v=Ph(i,t,y,b,m,{s:1.06});f<4&&n.push(on({id:"gate_lamp_"+f,label:"\u77F3\u706F",kind:"lamp",hp:2,radius:1.5,center:new P(y,b+1.5,m),group:v,debris:{count:14,size:.55}}))});for(let y of[-7.4,7.4]){let f=new ie;f.position.set(y,s(y,49.5)-.05,49.5),t.add(f),Ta(i,f,{x:0,y:0,z:0,ry:y<0?.22:-.22,tilt:.1,h:2.8,w:1.18,seed:y<0?4:9}),n.push(on({id:"gate_stele_"+(y<0?"l":"r"),label:"\u5C71\u95E8\u7891",kind:"stele",hp:2,radius:1.7,center:new P(y,s(y,49.5)+1.4,49.5),group:f,debris:{count:14,size:.55}}))}let g=[[-14.5,44,10.5,.24,3],[-16.5,38,12,-.22,7],[-17,50,8.2,.28,11],[17.2,49,8.8,-.3,13],[-21,60,7.2,.15,17],[21.5,59,7.6,-.15,19],[-12.5,28,10.5,.18,23],[31,23,11.5,-.18,29],[-27,37,9.2,.3,31],[30,36,9.6,-.3,37],[24,68,7.2,.2,41],[-24,69,7.6,-.2,43]];for(let[y,m,f,b,v]of g)Wr(i,t,{x:y,y:s(y,m)-.12,z:m,h:f,lean:[b,b*.5],seed:v,shadow:i.shadow});vh(i,t,{x:-19,y:s(-19,33)-.1,z:33,h:9.6,r:.5,seed:5,canopyR:1.2,leafSize:3.8,shadow:i.shadow}),vh(i,t,{x:29,y:s(29,30)-.1,z:30,h:10.2,r:.55,seed:8,canopyR:1.25,leafSize:3.8,shadow:i.shadow});for(let[y,m,f,b]of[[-15,38,2.6,1.7],[15.5,42,3,1.9],[-13.5,57,2,1.3],[14,58,2.4,1.6],[-19,31,3.5,2.4],[19.5,29,3.8,2.6],[-29,48,3.4,2.1],[30,50,3.8,2.3]])ti(i,t,{x:y,y:s(y,m)-.2,z:m,sx:f,sy:b,sz:f*.9,seed:y*7+m*3|0||3,color:9081740,shadow:i.shadow,detail:2});return ms(i,t,{text:"\u95EE\u9053",x:-8.6,y:s(-8.6,47.8),z:47.8,ry:.1,h:7,w:.95,clothH:3,seed:3}),ms(i,t,{text:"\u767B\u4ED9",x:8.6,y:s(8.6,47.8),z:47.8,ry:-.1,h:7,w:.95,clothH:3,seed:5}),{TOP:u}}function A_(i,t,e,n,s){let r=(x,S)=>e.heightAt(x,S),a=De(i,"yj_slab",{map:me().slab,color:10989738,roughness:.95}),o=De(i,"yj_stone",{map:me().stone,color:10134172,roughness:.9}),c=Vr(i),l=xh(i),u=14,d=-14,h=r(u,d)+.6;ti(i,t,{x:u,y:h-.4,z:d,sx:7.5,sy:2.8,sz:6.5,seed:21,color:8224888,shadow:i.shadow,detail:3});let p=new ie;p.position.set(0,0,0),t.add(p);let g=new Ne({color:12833494,roughness:.34,metalness:.55,emissive:3494492,emissiveIntensity:.55});Sa(i,p,{x:u,y:h+.8,z:d,len:42,tilt:.06,tiltZ:.02,yaw:.42,scale:1,glow:1,giant:!0,mat:g,runeGlow:1}),Sh(i,t,{x:u,y:r(u,-13)+.14,z:-13,size:27,opacity:.32,spin:.02,pulse:.22,tone:"#ffd7a2",tone2:"#c98a52"}),bn(i,t,{x:u,y:h+17,z:d+1.5,color:16767400,size:13,opacity:.26,map:"star"}),gs(i,t,{x:u,y:h+9,z:d+5,color:16765850,intensity:16,distance:42,flicker:.16,phase:2.1});let y=on({id:"giant_sword",label:"\u9547\u51A2\u5DE8\u5251",kind:"giant",hp:12,radius:7,center:new P(u,h+6,d),group:p,giant:!0,debris:{count:20,size:.9}});n.push(y),s&&s.push(y),[[-7,-2,2.6],[35,-5,2.8],[-18,-26,3],[43,-30,2.8]].forEach(([x,S,E],w)=>{let C=r(x,S);ti(i,t,{x,y:C+.2,z:S,sx:4.6,sy:3*E,sz:4.2,seed:x*3+S|0||5,color:7632751,shadow:i.shadow,detail:3});let M=new ie;t.add(M),bh(i,M,{from:[u+(x<u?-.9:.9),h+15+(S<d?3:7),d+(S<d?-.8:.8)],to:[x,C+4.2*E,S],sag:2.7,mat:c,radius:.09,thickness:.03,spacing:.22});let _=on({id:"chain_"+w,label:"\u9501\u5C71\u94C1\u94FE",kind:"chain",hp:1,radius:2,center:new P((u+x)/2,(h+15+C+4.2*E)/2,(d+S)/2),group:M,debris:{count:18,size:.5}});_.line={x1:u,z1:d,x2:x,z2:S},n.push(_)}),[[5,2],[23,0],[6.5,-7],[22,-8],[1,-12],[27,-15],[8.5,-21],[20.5,-22],[-1,-22]].forEach(([x,S],E)=>{let w=r(x,S)+.25,C=new ie;C.position.set(x,w,S),t.add(C);let M=4.6+E%3*.5;Sa(i,C,{x:0,y:0,z:0,len:M,tilt:.16+E%4*.045,tiltZ:(E%3-1)*.07,yaw:E*.9,scale:1,glow:0,mat:l,runeGlow:0}),ti(i,C,{x:0,y:-.1,z:0,sx:.9,sy:.45,sz:.8,seed:E+5,color:8619132,shadow:i.shadow}),n.push(on({id:"sword_"+E,label:"\u63D2\u5251",kind:"sword",hp:2,radius:2,center:new P(x,w+1.9,S),group:C,debris:{count:12,size:.42}}))});for(let[x,S,E]of[[-5,-8,.9],[33,-10,1],[-9,-23,1.05],[37,-28,.95],[14,-31,1.1],[4,-36,.9],[24,-38,1],[-2,8,.85],[30,10,.9],[9,-1,.62],[19,-2.5,.66]])Sa(i,t,{x,y:r(x,S)-.1,z:S,len:5.8*E,tilt:.2+(x+S)%5*.02,tiltZ:(x-S)%3*.03,yaw:x*.6+S*.3,glow:0,mat:l,runeGlow:0});[[3.5,7,.3],[24.5,6,-.3],[-2,-16,.4],[29,-18,-.42],[7,-27,.18],[21,-28,-.2],[-4,0,.12],[32,-2,-.16]].forEach(([x,S,E],w)=>{let C=r(x,S)-.06,M=new ie;M.position.set(x,C,S),t.add(M),Ta(i,M,{x:0,y:0,z:0,ry:E,tilt:.1+w%3*.04,h:2.5+w%2*.55,w:1.06,seed:3+w*2}),n.push(on({id:"sword_stele_"+w,label:"\u5251\u7891",kind:"stele",hp:2,radius:1.7,center:new P(x,C+1.35,S),group:M,debris:{count:14,size:.52}}))}),[[-2.5,4,6.2,3],[31,2,6.6,5]].forEach(([x,S,E,w],C)=>{let M=r(x,S)-.1,_=new ie;_.position.set(x,M,S),t.add(_),Wr(i,_,{x:0,y:0,z:0,h:E,lean:[.25,.1],seed:w,sparse:!0,color:13222578,shadow:i.shadow}),n.push(on({id:"deadpine_"+C,label:"\u67AF\u677E",kind:"tree",hp:2,radius:1.7,center:new P(x,M+2,S),group:_,debris:{count:12,size:.44}}))});for(let[x,S]of[[7.5,12.5],[21,12.5]]){let E=r(x,S)-.03,w=Ph(i,t,x,E,S,{s:1});n.push(on({id:"sword_lamp_"+(x<14?"l":"r"),label:"\u77F3\u706F",kind:"lamp",hp:2,radius:1.5,center:new P(x,E+1.5,S),group:w,debris:{count:12,size:.5}}))}for(let x of[-1,1]){let S=new ie;t.add(S),Xr(i,S,{x0:14+x*6,z0:7.5,x1:14+x*16,z1:8.6,y:r(14+x*12,8)+.05,h:1,mat:o,postEvery:2}),n.push(on({id:"sword_rail_"+x,label:"\u77F3\u680F\u6746",kind:"rail",hp:2,radius:3.2,center:new P(14+x*11,r(14+x*11,8)+.9,8.1),group:S,debris:{count:12,size:.42}}))}for(let[x,S,E,w]of[[-12,16,6.5,3],[42,16,7,5],[-16,-36,6,9],[44,-38,6.4,13],[-10,-28,5.6,17],[38,-2,5.8,19],[-18,4,6.8,23],[46,2,7,29],[-6,-4,4.8,31],[34,12,5,37]])Wr(i,t,{x,y:r(x,S)-.1,z:S,h:E,lean:[.25,.1],seed:w,sparse:!0,color:13222578,shadow:i.shadow});for(let[x,S,E,w]of[[-8,28,2.8,1.6],[36,29,2.4,1.4],[-20,-8,3.8,2.4],[48,-16,4,2.5],[-14,-34,3.8,2.4],[42,-36,3.6,2.2]])ti(i,t,{x,y:r(x,S)-.2,z:S,sx:E,sy:w,sz:E*.9,seed:x*5+S*7|0||7,color:8158582,shadow:i.shadow,detail:2});ms(i,t,{text:"\u5251\u51A2",x:4.4,y:r(4.4,16.5),z:16.5,ry:.12,h:6,w:.9,clothH:2.6,bg:"#4a3b32",bg2:"#332822",fg:"#e8d5a6",seed:3}),ms(i,t,{text:"\u4E07\u5251",x:23.6,y:r(23.6,16.5),z:16.5,ry:-.12,h:6,w:.9,clothH:2.6,bg:"#4a3b32",bg2:"#332822",fg:"#e8d5a6",seed:5})}function R_(i,t,e,n,s,{text:r,accent:a,accentCss:o},c){let l=new ie;l.position.set(e,n,s),t.add(l);let u=De(i,"yj_stone",{map:me().stone,color:10134172,roughness:.9}),d=Xn(i,1843750,"yj_dark"),h=De(i,"yj_wood",{map:me().wood,color:9072470,roughness:.86}),p=Fe(i);j(l,Et(4.6,.46,2.6),u,{y:.23,z:.5,recv:!0,cast:i.shadow}),j(l,Et(3.9,.26,1),u,{y:.13,z:1.85,recv:!0});for(let m of[-1.78,1.78])j(l,Et(.56,4.8,.56),u,{x:m,y:2.78,z:0,cast:i.shadow,recv:!0}),j(l,Et(.8,.38,.8),u,{x:m,y:5.3,z:0}),j(l,Et(.72,.11,.72),p,{x:m,y:5.54,z:0});j(l,Et(3.3,4.3,.38),d,{y:2.6,z:-.24}),j(l,Et(4.5,.44,.62),h,{y:4.92,z:0,cast:i.shadow}),j(l,Et(4.6,.09,.68),p,{y:5.16,z:0});let g=new pe({color:a,transparent:!0,opacity:.42,blending:re,depthWrite:!1,side:Kt,toneMapped:!1});for(let m of[-.86,.86]){let f=new ft(new oe(1.56,4.1),g);f.position.set(m,2.55,0),l.add(f)}let y=new ft(new oe(.14,4),new pe({color:o,transparent:!0,opacity:.85,blending:re,depthWrite:!1,toneMapped:!1}));y.position.set(0,2.55,.06),l.add(y),wa(i,l,{text:r,x:0,y:4.46,z:.38,w:1.66,h:.58}),or(i,l,{x:0,y:5.6,z:0,w:5.2,d:2.3,h:.88,rw:2.05,lift:.46,tileColor:"#333c40",ridgeColor:"#1b2124",gold:!0,finial:!0,tileScale:.72,shadow:i.shadow});for(let m of[-2.5,2.5])Ea(i,l,{x:m,y:3.65,z:.55,s:.66,color:a,hang:.5}),bn(i,l,{x:m,y:3.25,z:.6,color:a,size:2,opacity:.34,map:"glow"});return bn(i,l,{x:0,y:2.5,z:.34,color:a,size:4.8,opacity:.24,map:"glow"}),c.push(on({id:"gate_"+r,label:r+"\u95E8",kind:"giant",hp:6,radius:3,center:new P(e,n+2.9,s),group:l,giant:!0,debris:{count:18,size:.62}})),l}function C_(i,t,e,n,s){let r=(M,_)=>e.heightAt(M,_),a=De(i,"yj_stone",{map:me().stone,color:10134172,roughness:.9}),o=De(i,"yj_slab",{map:me().slab,color:10989738,roughness:.95}),c=ps(i,6187879,"yj_cliff"),l=Fe(i),u=Vr(i),d=3,h=[{x:-7.4,text:"\u5FC3\u6E0A",accent:8380624,accentCss:"#9ff2e4"},{x:0,text:"\u5251\u72F1",accent:10471423,accentCss:"#c2dcff"},{x:7.4,text:"\u70EC\u706F",accent:16758122,accentCss:"#ffc98a"}];for(let M of h){let _=R_(i,t,M.x,d,-41.5,M,n);s.push(n[n.length-1]),Mh(i,t,{x:M.x,y:d-.1,z:-37.5,w:3.8,n:3,rise:.14,run:.46,mat:o,shadow:i.shadow})}wa(i,t,{text:"\u4E09\u754C\u95E8\u5F84",x:0,y:d+7.4,z:-42.7,w:2.8,h:.78}),gs(i,t,{x:0,y:d+3.4,z:-38.6,color:12183260,intensity:9,distance:22,flicker:.2,phase:1.1});let p=0,g=-58,y=-1.4;j(t,Et(10.4,3.8,10.4,[4,4]),c,{x:p,y:y-1.6,z:g,recv:!0,cast:i.shadow}),j(t,Et(9.2,.6,9.2,[4,4]),o,{x:p,y:y+.3,z:g,recv:!0,cast:i.shadow});let m=Oe(t,p,y+.6,g,0),f=fs(i,"yj_win",{color:16768166,toneMapped:!1,transparent:!0,opacity:.9}),b=0,v=[{w:6.8,h:5.8},{w:5.4,h:5},{w:4.2,h:4.4}];for(let M=0;M<v.length;M++){let{w:_,h:T}=v[M];j(m,Et(_,T,_),a,{y:b+T/2,recv:!0,cast:i.shadow}),j(m,Et(_*.6,T*.66,_+.08),Xn(i,1383199,"yj_tower_dark"),{y:b+T*.52,z:0}),j(m,Et(M%2?.5:.62,1.1,.1),f,{y:b+T*.58,z:_/2+.04,order:4}),j(m,Et(.1,1,M%2?.5:.6),f,{x:_/2+.04,y:b+T*.58,z:0,order:4}),or(i,m,{x:0,y:b+T+.08,z:0,w:_+2.4,d:_+2.4,h:1.06,rw:(_+2.4)*.4,lift:.6,tileColor:"#333c40",ridgeColor:"#1b2124",gold:!0,finial:M===v.length-1,tileScale:.82,shadow:i.shadow}),b+=T+.42}j(m,new _e(.3,.42,2.6,8),l,{y:b+1.3}),j(m,new Le(.44,12,10),l,{y:b+2.9}),bn(i,m,{x:0,y:b+2.4,z:0,color:16769200,size:8.5,opacity:.4,map:"glow"}),bn(i,m,{x:0,y:b+2.4,z:0,color:16771524,size:3.4,opacity:.55,map:"star"}),gs(i,m,{x:0,y:b+1.5,z:2.6,color:16768174,intensity:16,distance:36,flicker:.2,phase:4.2});let x=on({id:"heart_tower",label:"\u5FC3\u6E0A\u5854",kind:"giant",hp:10,radius:5.5,center:new P(p,y+12,g),group:m,giant:!0,debris:{count:30,size:1}});n.push(x),s.push(x);let S=Yd(i,t,{x:ke.x,y:ke.y,z:ke.z,w:56,d:32,deep:863024,shallow:2054744,sky:5931144,opacity:.86,speed:.6,ripple:.55});for(let[M,_,T,L]of[[-17,-45,2.8,1.6],[17,-46,3,1.7],[-22,-57,3.8,2.3],[22,-59,3.6,2.1],[-12,-67,4.4,2.9],[13,-68,4.2,2.7],[-26,-40,3,1.9],[27,-42,3.2,2.1]])ti(i,t,{x:M,y:Math.max(r(M,_),-2.4)-.3,z:_,sx:T,sy:L,sz:T*.9,seed:M*3+_*5|0||11,color:6713966,shadow:i.shadow,detail:3});[[-11,-53],[11,-54]].forEach(([M,_],T)=>{let L=Math.max(r(M,_),-2.2);ti(i,t,{x:M,y:L-.2,z:_,sx:3.4,sy:2.6,sz:3,seed:M*7+_|0||13,color:6582123,shadow:i.shadow,detail:2});let I=new ie;t.add(I),bh(i,I,{from:[p+(M<0?-2.6:2.6),y+8.2,g+1.5],to:[M,L+3.4,_],sag:1.6,mat:u,radius:.07,thickness:.026,spacing:.2});let U=on({id:"tower_chain_"+T,label:"\u5854\u7D22",kind:"chain",hp:1,radius:2,center:new P((p+M)/2,y+6,(g+_)/2),group:I,debris:{count:14,size:.46}});U.line={x1:p,z1:g,x2:M,z2:_},n.push(U)}),Kd(i,t,{x:18,y:-.8,z:-66.2,w:5.6,h:20.5,dark:"#3e666f",light:"#e2f0ee",opacity:.92}),bn(i,t,{x:18,y:.1,z:-65.2,color:12575974,size:9,opacity:.28,map:"glow"});for(let[M,_,T,L]of[[12,-65.6,3.4,2.6],[24,-65.8,3.8,2.9]])ti(i,t,{x:M,y:Math.max(r(M,_),-2.2)-.4,z:_,sx:T,sy:L,sz:T*.9,seed:M*3+_|0||23,color:6253931,shadow:i.shadow,detail:3});let E=En.x,w=En.z,C=3;j(t,Et(10.6,.7,10.6,[4,4]),o,{x:E,y:C-.36,z:w,recv:!0,cast:i.shadow}),Sh(i,t,{x:E,y:C+.04,z:w,size:8,opacity:.3,spin:.03,pulse:.2,tone:"#cfe4da",tone2:"#7fae9f"});for(let M of[-5.2,5.2])_h(i,t,{x:M,y:C,z:w+3.8,s:1}),bn(i,t,{x:M,y:C+2,z:w+3.8,color:16766626,size:2.6,opacity:.32,map:"glow"});for(let[M,_]of[[-6.6,-24.5],[6.6,-24.5]])j(t,Et(.66,4.8,.66),a,{x:M,y:C+2.4,z:_,cast:i.shadow}),j(t,Et(.88,.28,.88),l,{x:M,y:C+4.9,z:_}),Ea(i,t,{x:M,y:C+4.1,z:_+.6,s:.62,color:16763274,hang:.42});gs(i,t,{x:0,y:C+3.2,z:w,color:16766116,intensity:5,distance:16,flicker:.2,phase:.7});for(let M=0;M<6;M++){let _=-31.5-M*1.7;j(t,Et(3.4-M*.16,.16,1.35),o,{x:0,y:C+.03,z:_,recv:!0})}for(let[M,_]of[[-5.2,-38.6],[5.2,-38.6]]){let T=Ph(i,t,M,d-.02,_,{s:1,color:16763274});n.push(on({id:"blamp_"+(M<0?"l":"r"),label:"\u65E7\u706F",kind:"lamp",hp:2,radius:1.4,center:new P(M,d+1.5,_),group:T,debris:{count:12,size:.5}}))}for(let[M,_,T,L]of[[-11.5,-34,.24,14],[11.8,-35,-.22,18]]){let I=r(M,_)-.05,U=new ie;U.position.set(M,I,_),t.add(U),Ta(i,U,{x:0,y:0,z:0,ry:T,tilt:.12,h:2.5,w:1.05,seed:L}),n.push(on({id:"bh_stele_"+(M<0?"l":"r"),label:"\u65E7\u7891",kind:"stele",hp:2,radius:1.7,center:new P(M,I+1.3,_),group:U,debris:{count:12,size:.5}}))}for(let[M,_,T,L,I]of[[-16,-29,8.4,.22,3],[16.5,-30,8.6,-.22,7],[-20,-37,7.2,.25,11],[21,-38,7.4,-.25,13],[-17,-47,7.8,.15,17],[18,-47,8,-.15,19],[-30,-31,9.2,.3,23],[31,-32,9.4,-.3,29],[-24,-55,6.2,.1,31],[25,-56,6.4,-.1,37],[-34,-45,7.4,.2,41],[35,-46,7.6,-.2,43]])Wr(i,t,{x:M,y:Math.max(r(M,_),-1.2)-.12,z:_,h:T,lean:[L,L*.5],seed:I,shadow:i.shadow});for(let[M,_,T,L]of[[-12,-29,2.4,1.5],[12.5,-29,2.6,1.6],[-14,-41,2.8,1.8],[14,-42,3,1.9],[-21,-47,2.6,1.7],[22,-48,2.8,1.8]])ti(i,t,{x:M,y:Math.max(r(M,_),-1.5)-.2,z:_,sx:T,sy:L,sz:T*.9,seed:M*5+_*3|0||17,color:6976881,shadow:i.shadow,detail:2});return ms(i,t,{text:"\u540E\u5C71",x:-9.4,y:r(-9.4,-28.5),z:-28.5,ry:.1,h:6.2,w:.9,clothH:2.7,bg:"#2f4b52",bg2:"#203439",fg:"#e8d9b0",seed:3}),ms(i,t,{text:"\u79D8\u5883",x:9.4,y:r(9.4,-28.5),z:-28.5,ry:-.1,h:6.2,w:.9,clothH:2.7,bg:"#2f4b52",bg2:"#203439",fg:"#e8d9b0",seed:6}),{landing:{x:E,y:C,z:w,r:En.r},water:S,tower:m}}function P_(i,t){let e={sky:{top:"#162a3a",mid:"#35566a",horizon:"#dcc8a2",bottom:"#5d6e6c",sunDir:[.52,.16,-.66],sunColor:"#ffd8a4",sunGlow:.95,sunPow:10,cloudColor:"#8ea8af",cloudDark:"#3a5560",cloudWarm:"#f2d3aa",cloudAmt:.55,cloudScale:1.35,stars:.2,horizonBand:.38},fog:["#aebfbb",.0055],expo:1.03,hemi:[12572898,3817524,.92],sun:[16769208,2.3],sunOff:[48,42,34],rings:[{radius:280,height:110,y:-58,seed:11,colorTop:"#5f7f86",colorBot:"#2c4652",opacity:.78,renderOrder:-60,peaks:9},{radius:200,height:74,y:-40,seed:23,colorTop:"#45666e",colorBot:"#243c46",opacity:.85,renderOrder:-58,peaks:8},{radius:132,height:48,y:-24,seed:37,colorTop:"#2f4d54",colorBot:"#1b2c32",opacity:.92,renderOrder:-56,peaks:7}],cloud:{y:-8,spread:150,rMin:34,rMax:150,count:22,size:[70,130],color:14214624,opacity:.44,seed:9,plane:{y:-12,size:560,opacity:.5,color:13819866}},mist:[{count:12,x:[-40,40],y:[2.5,7],z:[30,62],size:[24,38],color:"#d9e5e0",opacity:.13,seed:3},{count:10,x:[-46,46],y:[2.5,9],z:[-70,-40],size:[26,42],color:"#cfe2e2",opacity:.16,seed:7},{count:8,x:[-40,40],y:[5,12],z:[-24,16],size:[30,46],color:"#cdd8d2",opacity:.09,seed:11}],motes:{count:100,area:{x:[-48,48],y:[-17,17],z:[-48,48]},center:[0,14,0],color:16770752,size:2.2,opacity:.5,speed:1.2,rise:.6,seed:5}};t.fog=new ea(new ot(e.fog[0]),e.fog[1]),t.background=new ot(e.sky.bottom||"#000"),Vd(i,e.sky);for(let r of e.rings)Gd(i,r);Xd(i,t,e.cloud);for(let r of e.mist)Wd(i,t,r);wh(i,t,e.motes);let n=new ua(e.hemi[0],e.hemi[1],e.hemi[2]);t.add(n);let s=new pa(e.sun[0],e.sun[1]);if(s.position.set(e.sunOff[0],e.sunOff[1],e.sunOff[2]),s.castShadow=!!i.shadow,s.castShadow){s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=-52,r.right=52,r.top=52,r.bottom=-52,r.near=1,r.far=190,s.shadow.bias=-8e-4,s.shadow.normalBias=.06}return t.add(s),t.add(s.target),{fog:t.fog,expo:e.expo,hemi:n,sun:s,sunOff:new P(...e.sunOff)}}function Qd(i,t,e){if(!i||i.length<2)return null;let n=[],s=!1,r=!1;for(let c of i){let l=c.mesh;if(!(!l.geometry||!l.geometry.attributes.position||!l.geometry.attributes.position.count))try{let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();l.updateMatrixWorld(!0);let d=e?new qt().multiplyMatrices(e,l.matrixWorld):l.matrixWorld;u.applyMatrix4(d),n.push(u),s=s||l.castShadow,r=r||l.receiveShadow}catch{}}if(n.length<2)return null;let a=Qn(n),o=new ft(a,i[0].mat);return o.castShadow=s&&!!t.shadow,o.receiveShadow=r,{mesh:o,entries:i}}function I_(i,t,e,n,s){let r=l=>{if(!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||Array.isArray(l.material))return!1;let u=l.material;return!(!u||u.transparent||u.isShaderMaterial||u.blending!==Pn||u.opacity<.98||l.userData&&l.userData.noBatch||!l.geometry||!l.geometry.attributes.position||!l.geometry.attributes.position.count)},a=new Set(s.map(l=>l.group));for(let l of s){let u=l.group;if(!u)continue;u.updateMatrixWorld(!0);let d=new qt().copy(u.matrixWorld).invert(),h=new Map;u.traverse(p=>{if(!r(p))return;let g=p.material.uuid,y=h.get(g);y||(y=[],h.set(g,y)),y.push({mesh:p,mat:p.material})});for(let p of h.values()){let g=Qd(p,t,d);if(g){for(let y of g.entries)y.mesh.parent&&y.mesh.parent.remove(y.mesh);u.add(g.mesh)}}}i.updateMatrixWorld(!0);let o=new Map;for(let l of s){if(!l.group)continue;let u=d=>{d.userData&&(d.userData._yjBreakable=!0)};u(l.group),l.group.traverse(u)}let c=l=>{let u=l;for(;u&&u!==i;){if(u.userData&&u.userData._yjBreakable||a.has(u))return!0;u=u.parent}return!1};i.traverse(l=>{if(!r(l)||l===e||l===n||l.material.vertexColors||c(l))return;let u=l.material.uuid,d=o.get(u);d||(d=[],o.set(u,d)),d.push({mesh:l,mat:l.material})});for(let l of o.values()){let u=Qd(l,t,null);if(u){for(let d of u.entries)d.mesh.parent&&d.mesh.parent.remove(d.mesh);i.add(u.mesh)}}}function tf({renderer:i,scene:t,camera:e,mobile:n=!1,shadow:s=!0}){let r=t||new js,a=performance.now(),o={},c=_=>{let T=performance.now();o[_]=Math.round(T-a)},l={scene:r,camera:e,renderer:i,shadow:s,mobile:n,mats:{},anims:[],points:[],sky:null,flash:null},u=w_(r,s);c("terrain");let d=P_(l,r);c("env");let h=[],p=[];T_(l,r,u,h),c("gate"),A_(l,r,u,h,p),c("sword");let g=C_(l,r,u,h,p);c("backhill");let y=S_(r,u,s);c("grass"),I_(r,l,u.mesh,g.water,h),c("batch");let m=(_,T)=>u.heightAt(_,T),f={gate_arch:{x:0,y:m(0,44)+4.6,z:44.8,color:"#ffe1b0"},gate_steps:{x:-8.2,y:m(-8.2,47)+3.1,z:47,color:"#ffe8c0"},giant_sword:{x:14,y:m(14,-4)+6.4,z:-4.4,color:"#ffd49a"},sword_array:{x:5,y:m(5,-9)+2.5,z:-9,color:"#bcdfe8"},three_gates:{x:0,y:3+4.8,z:-36.6,color:"#c7efe6"},heart_tower:{x:0,y:5,z:-45.6,color:"#ffe0b4"}},b=Ms.map((_,T)=>{let L=f[_.id],I=Zd(l,r,{id:_.id,label:_.label,x:L.x,y:L.y,z:L.z,color:L.color,phase:T*.9});return I.text=_.text,I.zone=_.zone,I});function v(_,T,L,I){for(let U of l.anims)U(T);if(y.uTime.value=T,I&&y.uPlayer.value.copy(I),d.sun){let U=I?I.x:0,k=I?I.y:0,N=I?I.z:0;d.sun.position.set(d.sunOff.x+U,d.sunOff.y+k*.35,d.sunOff.z+N),d.sun.target.position.set(U,k,N),d.sun.target.updateMatrixWorld()}for(let U of h)if(U.giant){if(U.shake>.001){U.shake=Math.max(0,U.shake-_*3);let k=U.group;k.position.set(U.basePos.x+Math.sin(T*47+U.phase)*.24*U.shake,U.basePos.y+Math.sin(T*39+U.phase)*.1*U.shake,U.basePos.z+Math.cos(T*53+U.phase)*.2*U.shake),k.rotation.z=Math.sin(T*41+U.phase)*.014*U.shake}else U.shake===0&&(U.group.position.x!==U.basePos.x||U.group.rotation.z!==0)&&U._shaken&&(U.group.position.copy(U.basePos),U.group.rotation.z=0,U.shake=0,U._shaken=!1);U.shake>0&&(U._shaken=!0)}}function x(_,T,L,I){if(_.alive){if(_.giant){_.hp-=T,_.shake=Math.min(1.8,_.shake+.45+T*.12),L.push({type:"shake",b:_,power:T}),_.hp<=0&&!_.cracked&&(_.cracked=!0,L.push({type:"crack",b:_,power:T}));return}_.hp-=T,_.hp<=0?(_.alive=!1,_.group.visible=!1,L.push({type:"break",b:_,power:T})):(_.shake=.6,L.push({type:"hit",b:_,power:T}))}}function S(_,T,L,I,U,k={}){let N=[];for(let W of h){if(!W.alive||W.kind==="chain"&&k.skipChains)continue;let z=I+W.radius;if(W.line){if(Ei(_,L,W.line.x1,W.line.z1,W.line.x2,W.line.z2)>z)continue}else{let Q=W.center.x-_,et=W.center.z-L;if(Q*Q+et*et>z*z)continue;if(!W.giant){let pt=W.center.y-T;if(Math.abs(pt)>Math.max(9,I+5))continue}}x(W,U,N,k)}return N}function E(_,T,L,I,U,k,N={}){let W=[];for(let z of h){if(!z.alive)continue;let Q=Ei(z.center.x,z.center.z,_,T,L,I);z.line&&(Q=Math.min(Q,v_(_,T,L,I,z.line.x1,z.line.z1,z.line.x2,z.line.z2))),!(Q>U+Math.min(z.radius,4.5))&&x(z,k,W,N)}return W}function w(){u.reset(),y.resetGrass();for(let _ of h)_.alive=!0,_.hp=_.maxHp,_.cracked=!1,_.shake=0,_._shaken=!1,_.group.visible=!0,_.group.position.copy(_.basePos),_.group.rotation.z=0}let C={x:0,y:u.heightAt(0,48)+1.5,z:48,yaw:0,pitch:-.06},M={gate:{x:0,y:u.heightAt(0,69)+8.5,z:69,yaw:0,pitch:-.05},sword:{x:14,y:u.heightAt(14,38)+11,z:38,yaw:0,pitch:.06},backhill:{x:0,y:u.heightAt(0,-22)+9.5,z:-22,yaw:0,pitch:.02}};return{scene:r,ctx:l,terrain:u,grass:y,env:d,spawn:C,teleports:M,points:b,breakables:h,giantRef:p,landing:g.landing,water:ke,waterMesh:g.water,tower:g.tower,timings:o,update:v,damageAt:S,damageLine:E,resetWorld:w}}var ef=new P(0,1,0),an=new P,I1=new P,L_=new P,Ih=class{constructor(t,{nodes:e=14,width:n=.2,length:s=3,color:r=11680302,opacity:a=.95,taper:o=.35,phase:c=0}){this.nodes=e,this.width=n,this.seg=s/(e-1),this.taper=o,this.phase=c,this.pts=[],this.prev=[];for(let h=0;h<e;h++)this.pts.push(new P),this.prev.push(new P);this.init=!1;let l=e*2;this.pos=new Float32Array(l*3),this.col=new Float32Array(l*3),this.geo=new xe,this.geo.setAttribute("position",new Wt(this.pos,3).setUsage(dn)),this.geo.setAttribute("color",new Wt(this.col,3).setUsage(dn));let u=[];for(let h=0;h<e-1;h++){let p=h*2,g=p+1,y=p+2,m=p+3;u.push(p,g,y,g,m,y)}this.geo.setIndex(u),this.base=new ot(r);let d=new pe({vertexColors:!0,side:Kt,transparent:!0,opacity:a,depthWrite:!1});this.mesh=new ft(this.geo,d),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,t.add(this.mesh)}reset(t,e){for(let n=0;n<this.nodes;n++)this.pts[n].copy(t).addScaledVector(e,-this.seg*n),this.pts[n].y+=Math.sin(n*.5)*.05,this.prev[n].copy(this.pts[n]);this.init=!0}step(t,e,n,s,r,a){this.init||this.reset(e,n);let o=this.pts,c=this.prev,l=this.nodes,u=Math.pow(.955,t*60),d=t*t,h=-n.x*s*.42,p=-n.z*s*.42;for(let m=1;m<l;m++){let f=o[m],b=c[m],v=f.x,x=f.y,S=f.z,E=(v-b.x)*u,w=(x-b.y)*u,C=(S-b.z)*u,M=r*2.5+m*.55+this.phase,_=a+Math.sin(M)*1.8+h,T=-3.2+Math.sin(M*1.4+1.1)*1.4,L=Math.cos(M*.86)*1.4+p;b.set(v,x,S),f.set(v+E+_*d,x+w+T*d,S+C+L*d)}o[0].copy(e),c[0].copy(e);for(let m=1;m<l;m++){let f=o[m],b=o[m-1];an.subVectors(f,b);let v=an.length()||1e-4,x=this.seg/v;f.copy(b).addScaledVector(an,x)}let g=this.pos,y=this.col;for(let m=0;m<l;m++){let f=o[m],b=o[Math.max(0,m-1)],v=o[Math.min(l-1,m+1)];an.subVectors(v,b),an.lengthSq()<1e-8&&an.set(0,0,-1),an.cross(ef),an.lengthSq()<1e-8&&an.set(1,0,0),an.normalize();let x=m/(l-1),S=this.width*.5*(1-(1-this.taper)*x),E=m*6;g[E]=f.x+an.x*S,g[E+1]=f.y+an.y*S,g[E+2]=f.z+an.z*S,g[E+3]=f.x-an.x*S,g[E+4]=f.y-an.y*S,g[E+5]=f.z-an.z*S;let w=1-.62*x;for(let C=0;C<2;C++){let M=E+C*3;y[M]=this.base.r*w,y[M+1]=this.base.g*w,y[M+2]=this.base.b*w}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Aa=class{constructor(t,{max:e=18,color:n=12579583}={}){this.max=e,this.base=new ot(n),this.samples=[],this.pos=new Float32Array(e*2*3),this.col=new Float32Array(e*2*3),this.geo=new xe,this.geo.setAttribute("position",new Wt(this.pos,3).setUsage(dn)),this.geo.setAttribute("color",new Wt(this.col,3).setUsage(dn));let s=[];for(let a=0;a<e-1;a++){let o=a*2,c=o+1,l=o+2,u=o+3;s.push(o,c,l,c,u,l)}this.geo.setIndex(s),this.geo.setDrawRange(0,0);let r=new pe({vertexColors:!0,transparent:!0,opacity:.9,blending:re,side:Kt,depthWrite:!1,toneMapped:!1});this.mesh=new ft(this.geo,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=14,t.add(this.mesh)}push(t,e,n,s=null){for(this.samples.push({b:t.clone(),t:e.clone(),time:n,c:s?new ot(s):null});this.samples.length>this.max;)this.samples.shift()}update(t,e=1){let n=this.samples;for(;n.length&&t-n[0].time>.3;)n.shift();let s=n.length;if(s<2){this.geo.setDrawRange(0,0);return}for(let r=0;r<s;r++){let a=n[r],o=r/(s-1)*(1-(t-a.time)/.3),c=r*6;this.pos[c]=a.b.x,this.pos[c+1]=a.b.y,this.pos[c+2]=a.b.z,this.pos[c+3]=a.t.x,this.pos[c+4]=a.t.y,this.pos[c+5]=a.t.z;let l=a.c||this.base,u=Math.max(.05,o)*e;for(let d=0;d<2;d++){let h=c+d*3;this.col[h]=l.r*u,this.col[h+1]=l.g*u,this.col[h+2]=l.b*u}}this.geo.setDrawRange(0,(s-1)*6),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Ra=class{constructor(t){this.scene=t,this.root=new ie,this.root.rotation.order="YXZ",t.add(this.root),this.body=new ie,this.root.add(this.body);let e=(N,W={})=>new Ne({color:N,roughness:.82,metalness:.05,...W}),n=e(2503741,{roughness:.9}),s=e(3821401,{roughness:.88}),r=e(13621458,{roughness:.86}),a=e(14202488,{roughness:.38,metalness:.8,emissive:3811858,emissiveIntensity:.4}),o=e(1448736,{roughness:.8}),c=e(14927008,{roughness:.75}),l=e(1185049,{roughness:.55,metalness:.1}),u=e(11023659,{roughness:.8}),d=(N,W,z,Q,et,pt)=>{let Lt=new P(...W),Yt=new P(...z),K=new P().subVectors(Yt,Lt),nt=K.length(),gt=new _e(et,Q,nt,7,1),rt=new ft(gt,pt);return rt.position.copy(Lt).addScaledVector(K,.5),rt.quaternion.setFromUnitVectors(ef,K.normalize()),N.add(rt),rt},h=(N,W,z,Q,et,pt,Lt=1)=>{let Yt=new ft(new Le(et,10,8),pt);return Yt.position.set(W,z,Q),Yt.scale.y=Lt,N.add(Yt),Yt};d(this.body,[0,.04,.02],[0,.74,-.06],.3,.24,n);let p=new ft(new _e(.27,.31,.4,10,1,!0),s);p.position.set(0,.5,-.05),this.body.add(p),d(this.body,[.1,.76,-.16],[-.08,.36,-.2],.055,.07,r),d(this.body,[-.09,.76,-.15],[.09,.38,-.2],.045,.055,r);let g=new ft(new _e(.3,.32,.14,12),u);g.position.set(0,.14,0),this.body.add(g);let y=new ft(new _e(.315,.325,.045,12),a);y.position.set(0,.19,0),this.body.add(y);let m=new _e(.31,.62,.82,10,1,!0),f=new ft(m,n);f.material=n.clone(),f.material.side=Kt,f.position.set(0,-.28,.06),f.rotation.x=-.16,this.body.add(f);let b=new ft(new _e(.29,.5,.62,10,1,!0),r.clone());b.material.side=Kt,b.material.transparent=!0,b.material.opacity=.55,b.position.set(0,-.22,.04),b.rotation.x=-.12,this.body.add(b);for(let N=0;N<8;N++){let W=N/8*Math.PI*2,z=Math.cos(W)*.5,Q=Math.sin(W)*.34+.02;if(Q>.12&&Math.abs(z)<.22)continue;let et=new ft(new Ie(.07,.1,.04),a);et.position.set(z,-.64,Q+.12),et.rotation.y=-W,this.body.add(et)}h(this.body,.36,.72,-.02,.17,s,.9),h(this.body,-.36,.72,-.02,.17,s,.9),d(this.body,[.38,.68,-.04],[.52,.44,-.3],.11,.09,n),d(this.body,[.52,.44,-.3],[.44,.56,-.6],.085,.07,s);let v=new ft(new _e(.12,.16,.22,8,1,!0),r.clone());v.material.side=Kt,v.position.set(.46,.52,-.52),v.rotation.x=.9,v.rotation.z=.3,this.body.add(v),h(this.body,.42,.57,-.64,.07,c,.9),d(this.body,[-.38,.68,-.04],[-.52,.5,.06],.11,.09,n),d(this.body,[-.52,.5,.06],[-.3,.82,-.26],.085,.065,s);let x=new ft(new _e(.1,.15,.24,8,1,!0),r.clone());x.material.side=Kt,x.position.set(-.36,.72,-.18),x.rotation.set(-.9,0,-.5),this.body.add(x),h(this.body,-.27,.86,-.29,.065,c,.9),d(this.body,[-.26,.88,-.3],[-.2,1,-.42],.022,.018,c),d(this.body,[-.28,.87,-.3],[-.24,.98,-.44],.022,.018,c),d(this.body,[.17,-.02,.02],[.24,-.36,-.34],.13,.1,o),d(this.body,[.24,-.36,-.34],[.16,-.74,.02],.1,.075,o),d(this.body,[-.17,-.02,.02],[-.2,-.42,-.22],.13,.1,o),d(this.body,[-.2,-.42,-.22],[-.28,-.84,.1],.1,.075,o);let S=new ft(new Ie(.15,.13,.34),o);S.position.set(.16,-.78,.06),S.rotation.x=-.25,this.body.add(S);let E=new ft(new Ie(.15,.13,.34),o);E.position.set(-.28,-.88,.14),E.rotation.x=-.35,this.body.add(E),d(this.body,[.2,-.26,-.18],[.24,-.38,-.33],.105,.095,a),d(this.body,[0,.76,-.05],[0,.92,-.06],.09,.08,c),h(this.body,0,1.04,-.07,.195,c,1.02),h(this.body,0,1.08,.02,.205,l,.98);let w=new ft(new Le(.2,10,8,0,Math.PI*2,0,Math.PI*.55),l);w.position.set(0,1.1,-.03),w.rotation.x=-.12,this.body.add(w),d(this.body,[.16,1.06,-.1],[.2,.82,-.14],.035,.022,l),d(this.body,[-.16,1.06,-.1],[-.2,.84,-.14],.035,.022,l),h(this.body,0,1.26,.06,.095,l,.9),d(this.body,[0,1.26,.12],[.02,1.02,.46],.06,.035,l),d(this.body,[.02,1.02,.46],[.03,.6,.72],.035,.016,l);let C=new ft(new _e(.014,.014,.34,6),a);C.position.set(0,1.28,.05),C.rotation.z=Math.PI/2,C.rotation.y=.3,this.body.add(C),this.sword=new ie,this.sword.position.set(.42,.6,-.66),this.sword.rotation.set(.1,.06,.08),this.body.add(this.sword);let M=new Ne({color:14675698,roughness:.22,metalness:.85,emissive:8378598,emissiveIntensity:.9}),_=new ft(new Ie(.085,.03,1.52),M);_.position.z=-.92,this.sword.add(_);let T=new ft(new Ze(.062,.24,4),M);T.rotation.x=-Math.PI/2,T.rotation.y=Math.PI/4,T.position.z=-1.8,this.sword.add(T);let L=new ft(new Ie(.3,.07,.09),a);L.position.z=-.16,this.sword.add(L);let I=new ft(new _e(.038,.044,.32,8),o);I.rotation.x=Math.PI/2,I.position.z=.02,this.sword.add(I);let U=new ft(new Le(.06,8,6),a);U.position.z=.2,this.sword.add(U),this.bladeMat=M,this.ribbons=[{def:{nodes:16,width:.24,length:3.4,color:11023659,phase:.3},anchor:[-.24,.12,.26],rb:null},{def:{nodes:15,width:.2,length:3.2,color:9124400,phase:1.7},anchor:[.06,.08,.28],rb:null},{def:{nodes:14,width:.12,length:2.9,color:15328210,phase:2.8},anchor:[0,1.24,.18],rb:null},{def:{nodes:14,width:.3,length:3.1,color:7314076,phase:4.1},anchor:[-.34,.7,.16],rb:null},{def:{nodes:14,width:.28,length:2.9,color:8826539,phase:5.2},anchor:[.34,.7,.16],rb:null}];for(let N of this.ribbons)N.rb=new Ih(t,N.def);this.wing={open:0,mats:[],root:new ie,arcs:[]},this.wing.root.position.set(0,.82,.24),this.body.add(this.wing.root);let k=()=>new pe({color:9431295,transparent:!0,opacity:0,blending:re,depthWrite:!1,side:Kt,toneMapped:!1});for(let N of[-1,1]){let W=new ie;W.position.set(N*.12,0,0),W.userData.side=N,this.wing.root.add(W);let z=k();this.wing.mats.push(z);let Q=6;for(let gt=0;gt<Q;gt++){let rt=gt/(Q-1),At=1+1.3*Math.sin(rt*Math.PI*.62+.2),Dt=new oe(.15+.11*(1-rt),At,1,4);Dt.translate(0,At/2,0);let Ot=new ft(Dt,z),we=.42+.92*rt;Ot.rotation.set(.62+.22*rt,.13*N*(1-rt),N*we),Ot.position.set(N*.04,-.1*rt,.02-.05*rt),W.add(Ot)}let et=new oe(.95,1.4,1,2);et.translate(0,.7,0);let pt=new ft(et,z);pt.rotation.set(.64,.12*N,N*.72),pt.scale.set(.62,1,1),W.add(pt);let Lt=new ft(new Le(.12,8,6),z);Lt.position.set(N*.08,.05,.02),W.add(Lt);let Yt=new zr({color:11465471,transparent:!0,opacity:0,blending:re,depthWrite:!1,toneMapped:!1}),K=new xe;K.setAttribute("position",new Wt(new Float32Array(15),3));let nt=new oa(K,Yt);nt.frustumCulled=!1,W.add(nt),this.wing.arcs.push({arc:nt,arcMat:Yt,side:N}),this.wing[N<0?"left":"right"]=W,W.visible=!1}this.trail=new Aa(t,{max:18,color:12579583}),this.trailGold=new Aa(t,{max:18,color:16767136}),this._anchor=new P,this._fwd=new P(0,0,-1),this._turn=0,this._arcT=0}swordPoints(){this.root.updateMatrixWorld(!0);let t=new P(0,0,-.25).applyMatrix4(this.sword.matrixWorld),e=new P(0,0,-1.85).applyMatrix4(this.sword.matrixWorld);return{base:t,tip:e}}update(t,e,n){let{pos:s,yaw:r,pitch:a=0,roll:o=0,speed:c=0,sprint:l=!1,trailOn:u=!0,trailColor:d=null,turn:h=0}=n;this.root.position.copy(s),this.root.rotation.set(a*.62,-r,o),this.body.position.y=Math.sin(e*2.2)*.07,this.body.rotation.x=-.04+Math.sin(e*1.7)*.03-Math.min(.28,c*.006),this.body.rotation.z=Math.sin(e*1.9)*.035+h*.22,this.body.rotation.y=Math.sin(e*1.3)*.025,this._turn=h,this.root.updateMatrixWorld(!0);let p=L_.set(Math.sin(r),0,-Math.cos(r)),g=Math.sin(e*.7)*2.4+1.2;for(let x of this.ribbons)this._anchor.set(x.anchor[0],x.anchor[1],x.anchor[2]),this.body.localToWorld(this._anchor),x.rb.step(t,this._anchor,p,c,e,g);let y=l?1:0,m=y>this.wing.open?5.2:3.4;this.wing.open+=(y-this.wing.open)*Math.min(1,t*m*1.6);let f=this.wing.open,b=f>.02;for(let x of[this.wing.left,this.wing.right]){if(!x)continue;x.visible=b;let S=x.userData.side,E=.32+.72*f;x.scale.set(E,E,E),x.rotation.z=S*(-.55*(1-f)),x.rotation.x=.35*(1-f)}for(let x of this.wing.mats)x.opacity=.55*f;this._arcT+=t;let v=this._arcT>.055;v&&(this._arcT=0);for(let x of this.wing.arcs)if(x.arc.visible=f>.15,x.arcMat.opacity=.85*f,v&&f>.15){let S=x.arc.geometry.attributes.position.array;for(let E=0;E<5;E++){let w=E/4;S[E*3]=x.side*(.2+w*2.2)+(Math.random()-.5)*.35*(E?1:0),S[E*3+1]=.1+w*1.6+(Math.random()-.5)*.32*(E?1:0),S[E*3+2]=-.1-w*.8+(Math.random()-.5)*.3*(E?1:0)}x.arc.geometry.attributes.position.needsUpdate=!0}if(this.bladeMat.emissiveIntensity=.8+.5*(l?1:0)+.25*Math.sin(e*3.1),u){let{base:x,tip:S}=this.swordPoints(),E=d==="gold"?this.trailGold:this.trail,w=d==="gold"?this.trail:this.trailGold;E.push(x,S,e),w.update(e,.35)}else this.trail.update(e,.5),this.trailGold.update(e,.5)}};function Uh(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new In(n);return s.colorSpace=Pe,s}var Un={};function nf(){return Un.glow||(Un.glow=Uh(64,64,(i,t,e)=>{let n=i.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)})),Un.glow}function D_(){return Un.ring||(Un.ring=Uh(256,256,(i,t,e)=>{i.clearRect(0,0,t,e);let n=i.createRadialGradient(t/2,e/2,t*.28,t/2,e/2,t*.5);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.72,"rgba(255,255,255,0.12)"),n.addColorStop(.86,"rgba(255,255,255,0.95)"),n.addColorStop(.93,"rgba(255,255,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)})),Un.ring}function U_(){return Un.streak||(Un.streak=Uh(32,128,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.25,"rgba(255,255,255,0.9)"),n.addColorStop(.7,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e);let s=i.createLinearGradient(0,0,t,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-in",i.fillStyle=s,i.fillRect(0,0,t,e)})),Un.streak}var sf=new qt,rf=new hn,of=new un,af=new P,cf=new P,Lh=new P,Dh=new P,Ca=new P,N_=new P(0,0,1),Pa=class{constructor(t){this.scene=t,this.time=0,this.maxP=900,this.parts=[];let e=new xe;this.pPos=new Float32Array(this.maxP*3),this.pCol=new Float32Array(this.maxP*3),this.pSize=new Float32Array(this.maxP),this.pAlpha=new Float32Array(this.maxP),e.setAttribute("position",new Wt(this.pPos,3).setUsage(dn)),e.setAttribute("aColor",new Wt(this.pCol,3).setUsage(dn)),e.setAttribute("aSize",new Wt(this.pSize,1).setUsage(dn)),e.setAttribute("aAlpha",new Wt(this.pAlpha,1).setUsage(dn)),e.setDrawRange(0,0);let n=new Je({uniforms:{},vertexShader:`
        attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
        varying vec3 vC; varying float vA;
        void main() {
          vC = aColor; vA = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (220.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vC; varying float vA;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float a = smoothstep(0.5, 0.06, d);
          gl_FragColor = vec4(vC, a * vA);
        }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:re});this.points=new ls(e,n),this.points.frustumCulled=!1,this.points.renderOrder=30,t.add(this.points),this.maxDust=420,this.dusts=[];let s=new xe;this.dPos=new Float32Array(this.maxDust*3),this.dCol=new Float32Array(this.maxDust*3),this.dSize=new Float32Array(this.maxDust),this.dAlpha=new Float32Array(this.maxDust),s.setAttribute("position",new Wt(this.dPos,3).setUsage(dn)),s.setAttribute("aColor",new Wt(this.dCol,3).setUsage(dn)),s.setAttribute("aSize",new Wt(this.dSize,1).setUsage(dn)),s.setAttribute("aAlpha",new Wt(this.dAlpha,1).setUsage(dn)),s.setDrawRange(0,0);let r=new Je({uniforms:{uTex:{value:nf()}},vertexShader:`
        attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
        varying vec3 vC; varying float vA;
        void main() {
          vC = aColor; vA = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (190.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex;
        varying vec3 vC; varying float vA;
        void main() {
          float a = texture2D(uTex, gl_PointCoord).a;
          gl_FragColor = vec4(vC, a * vA * 0.42);
        }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:Pn});this.dustPoints=new ls(s,r),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=29,t.add(this.dustPoints),this.maxD=96,this.debris=[];let a=new Ie(1,1,1),o=new Ne({color:8226431,roughness:.96,metalness:.02,flatShading:!0});this.dMesh=new Gi(a,o,this.maxD),this.dMesh.instanceMatrix.setUsage(dn),this.dMesh.frustumCulled=!1,this.dMesh.castShadow=!1,this.dMesh.count=0,t.add(this.dMesh),this.rings=[];let c=new oe(1,1);for(let h=0;h<10;h++){let p=new pe({map:D_(),color:16770744,transparent:!0,opacity:0,blending:re,depthWrite:!1,side:Kt,toneMapped:!1}),g=new ft(c,p);g.rotation.x=-Math.PI/2,g.visible=!1,g.renderOrder=26,t.add(g),this.rings.push({mesh:g,mat:p,t:0,dur:.5,r0:1,r1:8,alpha:.8})}this.flashes=[];for(let h=0;h<12;h++){let p=new gn({map:nf(),color:16773324,transparent:!0,opacity:0,blending:re,depthWrite:!1,toneMapped:!1}),g=new Mn(p);g.visible=!1,g.renderOrder=28,t.add(g),this.flashes.push({sp:g,t:0,dur:.3,size:6,alpha:.9})}this.beams=[];let l=new oe(1,1);for(let h=0;h<26;h++){let p=new pe({map:U_(),color:14677759,transparent:!0,opacity:0,blending:re,depthWrite:!1,side:Kt,toneMapped:!1}),g=new ft(l,p);g.visible=!1,g.renderOrder=27,t.add(g),this.beams.push({mesh:g,mat:p,t:0,dur:.4,alpha:.9,w:.6,h:18})}this.lines=[];let u=new Ie(1,1,1);for(let h=0;h<8;h++){let p=new pe({color:14677759,transparent:!0,opacity:0,blending:re,depthWrite:!1,toneMapped:!1}),g=new ft(u,p);g.visible=!1,g.renderOrder=27,t.add(g),this.lines.push({mesh:g,mat:p,t:0,dur:.32,alpha:.95,w:.3,h:.3})}this.rainSwords=[];let d=new Ze(.16,2.6,4);d.rotateX(Math.PI);for(let h=0;h<16;h++){let p=new pe({color:14677247,transparent:!0,opacity:0,blending:re,depthWrite:!1,toneMapped:!1}),g=new ft(d,p);g.visible=!1,g.renderOrder=27,t.add(g),this.rainSwords.push({mesh:g,mat:p,t:0,dur:.4,alpha:.9})}}emit(t,e,n,s,r,a,o={}){if(this.parts.length>=this.maxP)return;let{life:c=.8,size:l=6,color:u=[1,1,1],alpha:d=1,grav:h=-7,drag:p=1.2}=o;this.parts.push({x:t,y:e,z:n,vx:s,vy:r,vz:a,t:0,life:c,size:l,color:u,alpha:d,grav:h,drag:p})}burst(t,e,n,s={}){let{count:r=22,speed:a=9,up:o=3,spread:c=1,size:l=5,color:u=[1,.82,.55],life:d=.75,grav:h=-8,drag:p=1.6,alpha:g=1,dir:y=null}=s;for(let m=0;m<r;m++){let f=Math.random()*Math.PI*2,b=Math.sqrt(Math.random()),v=a*(.35+Math.random()*.9),x=Math.cos(f)*b*v*c,S=Math.sin(f)*b*v*c,E=o*(.3+Math.random())+(Math.random()-.3)*3;y&&(x+=y.x*v,E+=y.y*v*.6,S+=y.z*v),this.emit(t+(Math.random()-.5)*.6,e+Math.random()*.7,n+(Math.random()-.5)*.6,x,E,S,{life:d*(.6+Math.random()*.8),size:l*(.6+Math.random()*.9),color:u,alpha:g*(.55+Math.random()*.45),grav:h,drag:p})}}dustAt(t,e,n,s={}){let{count:r=12,spread:a=2.2,size:o=14,color:c=[.65,.61,.54],life:l=1.6,rise:u=1.4,alpha:d=.75}=s;for(let h=0;h<r;h++){this.dusts.length>=this.maxDust&&this.dusts.shift();let p=Math.random()*Math.PI*2,g=Math.random()*a;this.dusts.push({x:t+Math.cos(p)*g,y:e+.3+Math.random()*.8,z:n+Math.sin(p)*g,vx:Math.cos(p)*(.5+Math.random())*1.6,vy:(.4+Math.random())*u*.7,vz:Math.sin(p)*(.5+Math.random())*1.6,t:0,life:l*(.6+Math.random()*.7),size:o*(.55+Math.random()*.8),color:c,alpha:d*(.55+Math.random()*.45)})}}debrisAt(t,e,n,s={}){let{count:r=10,speed:a=8,size:o=.5,up:c=7,dir:l=null}=s;for(let u=0;u<r;u++){this.debris.length>=this.maxD&&this.debris.shift();let d=Math.random()*Math.PI*2,h=Math.sqrt(Math.random()),p=Math.cos(d)*h*a,g=Math.sin(d)*h*a,y=c*(.5+Math.random()*.9);l&&(p+=l.x*a*1.2,y+=l.y*a*.5,g+=l.z*a*1.2),this.debris.push({x:t+(Math.random()-.5)*2.2,y:e+.4+Math.random()*.8,z:n+(Math.random()-.5)*2.2,vx:p,vy:y,vz:g,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,ax:(Math.random()-.5)*9,ay:(Math.random()-.5)*9,az:(Math.random()-.5)*9,sx:o*(.5+Math.random()),sy:o*(.35+Math.random()*.7),sz:o*(.5+Math.random()),t:0,life:1.2+Math.random()*1})}}ring(t,e,n,s={}){let{r0:r=1,r1:a=9,dur:o=.55,alpha:c=.85,color:l=16769712}=s;for(let u of this.rings)if(!u.mesh.visible)return u.mesh.position.set(t,e,n),u.mesh.scale.setScalar(r*2),u.mat.color.set(l),u.t=0,u.dur=o,u.r0=r,u.r1=a,u.alpha=c,u.mesh.visible=!0,!0;return!1}flash(t,e,n,s={}){let{size:r=7,dur:a=.28,alpha:o=.9,color:c=16773324}=s;for(let l of this.flashes)if(!l.sp.visible)return l.sp.position.set(t,e,n),l.sp.material.color.set(c),l.sp.scale.setScalar(r),l.t=0,l.dur=a,l.size=r,l.alpha=o,l.sp.visible=!0,!0;return!1}beam(t,e,n,s,r={}){let{w:a=.55,dur:o=.35,alpha:c=.85,color:l=14677759}=r;for(let u of this.beams)if(!u.mesh.visible)return u.mesh.position.set(t,(e+n)/2,s),u.mat.color.set(l),u.w=a,u.h=Math.abs(n-e),u.t=0,u.dur=o,u.alpha=c,u.mesh.visible=!0,!0;return!1}line(t,e,n={}){let{w:s=.35,h:r=.35,dur:a=.32,alpha:o=.95,color:c=14677759}=n;for(let l of this.lines){if(l.mesh.visible)continue;Lh.copy(t),Dh.copy(e),l.mesh.position.addVectors(Lh,Dh).multiplyScalar(.5),Ca.subVectors(Dh,Lh);let u=Math.max(.01,Ca.length());return Ca.normalize(),l.mesh.quaternion.setFromUnitVectors(N_,Ca),l.mesh.scale.set(s,r,u),l.mat.color.set(c),l.t=0,l.dur=a,l.alpha=o,l.w=s,l.h=r,l.mesh.visible=!0,!0}return!1}rainSword(t,e,n,s={}){let{dur:r=.4,alpha:a=.9,color:o=14677247,tilt:c=0}=s;for(let l of this.rainSwords)if(!l.mesh.visible)return l.mesh.position.set(t,e,n),l.mesh.rotation.set(Math.PI,0,c),l.mesh.scale.setScalar(1),l.mat.color.set(o),l.t=0,l.dur=r,l.alpha=a,l.mesh.visible=!0,!0;return!1}update(t,e){this.time+=t;let n=this.parts,s=0;for(let d=0;d<n.length;d++){let h=n[d];if(h.t+=t,h.t>=h.life)continue;h.vy+=h.grav*t;let p=Math.exp(-h.drag*t);h.vx*=p,h.vz*=p,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;let g=h.t/h.life,y=h.alpha*(1-g*g)*(g<.12?g/.12:1);this.pPos[s*3]=h.x,this.pPos[s*3+1]=h.y,this.pPos[s*3+2]=h.z,this.pCol[s*3]=h.color[0],this.pCol[s*3+1]=h.color[1],this.pCol[s*3+2]=h.color[2],this.pSize[s]=h.size*(.6+.6*(1-g)),this.pAlpha[s]=y,n[s]=h,s++}n.length=s;let r=this.points.geometry;r.setDrawRange(0,s),r.attributes.position.needsUpdate=!0,r.attributes.aColor.needsUpdate=!0,r.attributes.aSize.needsUpdate=!0,r.attributes.aAlpha.needsUpdate=!0;let a=this.dusts,o=0;for(let d=0;d<a.length;d++){let h=a[d];if(h.t+=t,h.t>=h.life)continue;let p=Math.exp(-1.4*t);h.vx*=p,h.vz*=p,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;let g=h.t/h.life,y=h.alpha*Math.sin(Math.min(1,g)*Math.PI)*(g<.15?g/.15:1);this.dPos[o*3]=h.x,this.dPos[o*3+1]=h.y,this.dPos[o*3+2]=h.z,this.dCol[o*3]=h.color[0],this.dCol[o*3+1]=h.color[1],this.dCol[o*3+2]=h.color[2],this.dSize[o]=h.size*(.7+1.1*g),this.dAlpha[o]=y,a[o]=h,o++}a.length=o;let c=this.dustPoints.geometry;c.setDrawRange(0,o),c.attributes.position.needsUpdate=!0,c.attributes.aColor.needsUpdate=!0,c.attributes.aSize.needsUpdate=!0,c.attributes.aAlpha.needsUpdate=!0;let l=this.debris;for(let d=l.length-1;d>=0;d--){let h=l[d];h.t+=t,h.vy-=22*t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.rx+=h.ax*t,h.ry+=h.ay*t,h.rz+=h.az*t,h.t>h.life&&l.splice(d,1)}let u=0;for(let d=0;d<l.length;d++){let h=l[d],p=Math.min(1,(h.life-h.t)/.35);of.set(h.rx,h.ry,h.rz),rf.setFromEuler(of),af.set(h.sx*p,h.sy*p,h.sz*p),cf.set(h.x,Math.max(-20,h.y),h.z),sf.compose(cf,rf,af),this.dMesh.setMatrixAt(u,sf),u++}this.dMesh.count=u,this.dMesh.instanceMatrix.needsUpdate=!0;for(let d of this.rings){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur),p=1-(1-h)*(1-h),g=d.r0+(d.r1-d.r0)*p;d.mesh.scale.setScalar(g*2),d.mat.opacity=d.alpha*(1-h)*(1-h),h>=1&&(d.mesh.visible=!1)}for(let d of this.flashes){if(!d.sp.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur);d.sp.material.opacity=d.alpha*(1-h)*(1-h),d.sp.scale.setScalar(d.size*(.7+.7*h)),h>=1&&(d.sp.visible=!1)}for(let d of this.beams){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur),p=.75+.5*h;d.mesh.scale.set(d.w*p,d.h,1),d.mat.opacity=d.alpha*(1-h)*(1-h),e&&d.mesh.quaternion.copy(e.quaternion),h>=1&&(d.mesh.visible=!1)}for(let d of this.lines){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur),p=1-h;d.mat.opacity=d.alpha*p*p,d.mesh.scale.x=d.w*(.5+.8*p),d.mesh.scale.y=d.h*(.5+.8*p),h>=1&&(d.mesh.visible=!1)}for(let d of this.rainSwords){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur);d.mat.opacity=d.alpha*(1-h)*(1-h),d.mesh.position.y-=t*34,h>=1&&(d.mesh.visible=!1)}}},Ia=class{constructor(){this.ac=null,this.on=!0,this.master=null,this.noiseBuf=null}enable(){if(this.on)try{if(this.ac){this.ac.resume&&this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ac=new t,this.master=this.ac.createGain(),this.master.gain.value=.5,this.master.connect(this.ac.destination);let e=Math.floor(this.ac.sampleRate*1.2),n=this.ac.createBuffer(1,e,this.ac.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;this.noiseBuf=n}catch{}}toggle(){return this.on=!this.on,this.master&&(this.master.gain.value=this.on?.5:0),this.on&&this.enable(),this.on}_noise({dur:t=.3,type:e="bandpass",f0:n=800,f1:s=300,q:r=.9,gain:a=.3,delay:o=0}){try{let c=this.ac;if(!c||!this.on||!this.noiseBuf)return;let l=c.currentTime+o,u=c.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;let d=c.createBiquadFilter();d.type=e,d.Q.value=r,d.frequency.setValueAtTime(n,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,s),l+t);let h=c.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(a,l+Math.min(.04,t*.2)),h.gain.exponentialRampToValueAtTime(1e-4,l+t),u.connect(d).connect(h).connect(this.master),u.start(l),u.stop(l+t+.05)}catch{}}_tone({freq:t=440,freq2:e=null,dur:n=.25,type:s="sine",gain:r=.2,delay:a=0}){try{let o=this.ac;if(!o||!this.on)return;let c=o.currentTime+a,l=o.createOscillator();l.type=s,l.frequency.setValueAtTime(t,c),e&&l.frequency.exponentialRampToValueAtTime(Math.max(30,e),c+n);let u=o.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+.012),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(u).connect(this.master),l.start(c),l.stop(c+n+.05)}catch{}}slash(){this._noise({dur:.22,type:"bandpass",f0:2600,f1:500,q:1.6,gain:.26}),this._tone({freq:1800,freq2:900,dur:.12,type:"triangle",gain:.08})}whoosh(){this._noise({dur:.34,type:"bandpass",f0:500,f1:1800,q:.8,gain:.22})}clink(){this._tone({freq:2400,freq2:1500,dur:.18,type:"triangle",gain:.16}),this._noise({dur:.1,type:"highpass",f0:3200,f1:4200,q:.5,gain:.12})}boom(t=1){this._noise({dur:.55+.3*t,type:"lowpass",f0:320+200*t,f1:60,q:.6,gain:.42+.15*t}),this._tone({freq:120,freq2:34,dur:.55+.2*t,type:"sine",gain:.32+.1*t}),this._noise({dur:.2,type:"bandpass",f0:1800,f1:700,q:.7,gain:.2})}thunder(){this._noise({dur:1.1,type:"lowpass",f0:900,f1:80,q:.8,gain:.36,delay:.04}),this._tone({freq:70,freq2:30,dur:.9,type:"sine",gain:.3,delay:.02}),this._noise({dur:.18,type:"highpass",f0:2400,f1:1800,q:.5,gain:.2})}splash(){this._noise({dur:.5,type:"bandpass",f0:900,f1:240,q:.7,gain:.3}),this._noise({dur:.22,type:"highpass",f0:2200,f1:1500,q:.5,gain:.16})}dash(){this._noise({dur:.4,type:"bandpass",f0:380,f1:2400,q:.9,gain:.26})}seal(){this._tone({freq:320,freq2:180,dur:.6,type:"sine",gain:.22}),this._noise({dur:.5,type:"lowpass",f0:700,f1:120,q:.7,gain:.3})}chime(){this._tone({freq:880,dur:.9,type:"sine",gain:.12}),this._tone({freq:1320,dur:.8,type:"sine",gain:.07,delay:.06})}collect(){this.chime(),this._tone({freq:660,dur:.7,type:"triangle",gain:.09,delay:.04}),this._tone({freq:1760,dur:.5,type:"sine",gain:.05,delay:.12})}rain(){for(let t=0;t<4;t++)this._noise({dur:.12,type:"highpass",f0:2600+t*300,f1:1400,q:.6,gain:.14,delay:.04+t*.13}),this._tone({freq:1900+t*220,freq2:1100,dur:.09,type:"triangle",gain:.06,delay:.05+t*.13})}land(){this._tone({freq:196,freq2:98,dur:1.2,type:"sine",gain:.16}),this._tone({freq:293.66,dur:1.4,type:"sine",gain:.08,delay:.08}),this._noise({dur:.8,type:"lowpass",f0:500,f1:90,q:.5,gain:.16})}};var lf=performance.now(),Ef="lingxu.yujian.v1",ye=i=>document.getElementById(i),fn=(i,t,e)=>i<t?t:i>e?e:i,Fh=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),wf={nine:{key:"1",name:"\u4E5D\u5251",cd:0,cost:0,gain:8},slash:{key:"2",name:"\u65A9\u7A7A\u8BC0",cd:1.5,cost:0},rain:{key:"3",name:"\u4E03\u5341\u4E8C\u5251",cd:6,cost:0},seal:{key:"4",name:"\u7FFB\u5929\u5370",cd:7,cost:0},allsword:{key:"5",name:"\u4E07\u5251\u5F52\u4E00",cd:10,cost:100}},to=["nine","slash","rain","seal","allsword"];function z_(){try{let i=JSON.parse(localStorage.getItem(Ef)||"null");if(i&&typeof i=="object"&&i.v===1)return{v:1,seen:i.seen&&typeof i.seen=="object"?i.seen:{},cgShown:!!i.cgShown,routes:Array.isArray(i.routes)?i.routes:[],best:i.best&&typeof i.best=="object"?i.best:{}}}catch{}return{v:1,seen:{},cgShown:!1,routes:[],best:{}}}var ve=z_();function ni(){try{ve.best={...ve.best,seen:Object.keys(ve.seen).filter(i=>ve.seen[i]).length,broken:ii.broken,lastZone:Xt.zone},localStorage.setItem(Ef,JSON.stringify(ve))}catch{}}var F_=new URLSearchParams(location.search),za=ye("stage"),Sf=(()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!1}})(),Da=window.innerWidth<=760||Sf,O_=!F_.has("noshadow"),qe,Si,ge,Ft,Tt,pr,zt,$r=!1,B_=!1,Ua=0;try{qe=new ta({canvas:za,antialias:!Da,alpha:!1,powerPreference:"high-performance"}),qe.outputColorSpace=Pe,qe.toneMapping=nh,qe.toneMappingExposure=1.03,$r=O_&&!Da,qe.shadowMap.enabled=$r,qe.shadowMap.type=th,qe.shadowMap.autoUpdate=!1,qe.shadowMap.needsUpdate=!0,qe.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),qe.setSize(window.innerWidth,window.innerHeight,!1),Si=new js,ge=new rn(60,window.innerWidth/Math.max(1,window.innerHeight),.1,520),ge.rotation.order="YXZ",Si.add(ge),Ft=tf({renderer:qe,scene:Si,camera:ge,mobile:Da,shadow:$r}),qe.toneMappingExposure=Ft.env.expo*1.1,Tt=new Pa(Si),pr=new Ra(Si),zt=new Ia}catch(i){console.error("[yujian] \u521D\u59CB\u5316\u5931\u8D25",i);let t=ye("loading");t&&(t.classList.add("error"),t.textContent="\u4E91\u6E38\u65E0\u6CD5\u5448\u73B0\uFF1A"+(i&&i.message||i))}var V={pos:new P(0,4,48),yaw:0,pitch:-.06,roll:0,speed:0,vy:0,sprint:!1,energy:100,turn:0,firstPerson:!1},ei={nine:0,slash:0,rain:0,seal:0,allsword:0},ii={broken:0,craters:0},Oh=null,$i=0,Kr=0,hf=60,Bh=60;var Hh=0,qr=0,Nh=0,Fa=60,uf=new P(9999,0,0),wn="gate",Oa=!1,qn=!1,Ba=null,Na=!1,H_=null,df=0,ff=0,Sn=0,Ji=!1;var Ct={active:!1,phase:"",t:0,from:new P,to:new P,navigated:!1},ar=new P,Jr=new P,Qe=new Set,cr=[],hr=[],Xt={ready:!1,zone:"gate",pos:[0,0,0],yaw:0,pitch:0,speed:0,energy:100,sprinting:!1,firstPerson:!1,cooldowns:{...ei},destroyed:0,broken:0,breakablesTotal:0,breakablesAlive:0,seen:{},seenCount:0,cgShown:!!ve.cgShown,cgPhase:"",fps:60,loadMs:0,buildMs:0,landingDist:0,journalOpen:!1,paused:!1,shadow:$r,lastImpact:null},k_=ye("loading"),pf=ye("zone-pill"),mf=ye("hud-seen"),gf=ye("hud-broken"),yf=ye("hud-fps"),xf=ye("energy-fill"),V_=ye("energy-num"),Zr=ye("prompt"),La=ye("toast"),zh=ye("card"),G_=ye("card-title"),W_=ye("card-text"),kh=ye("journal"),_f=ye("j-list"),X_=ye("j-prog"),ka=ye("cg"),Wh=ye("cg-fade"),q_=ye("cg-img"),F1=ye("skillbar"),vf=ye("audio-txt"),Vh={};function Y_(){let i=ye("skills");if(i){i.innerHTML=to.map(t=>{let e=wf[t];return`<button class="sk" type="button" data-skill="${t}" aria-label="${e.name}"><span class="sk-key">${e.key}</span><span class="sk-name">${e.name}</span><span class="sk-cd" aria-hidden="true"></span></button>`}).join(""),Vh={};for(let t of i.querySelectorAll(".sk"))Vh[t.dataset.skill]=t,t.addEventListener("click",e=>{e.preventDefault(),zt&&zt.enable(),Ti(t.dataset.skill)})}}function K_(i){return Ah.find(t=>t.id===i)||Ah[0]}function Ai(i=!1){let t=Ms.reduce((s,r)=>s+(ve.seen[r.id]?1:0),0);(i||mf.textContent!==`${t}/6`)&&(mf.textContent=`${t}/6`),(i||gf.textContent!==String(ii.broken))&&(gf.textContent=String(ii.broken));let e=K_(wn);pf.textContent=`${e.ch} \xB7 ${e.name}`,pf.dataset.zone=wn;let n=`${fn(V.energy,0,100).toFixed(0)}%`;xf.style.width=n,V_.textContent=String(Math.round(V.energy)),xf.classList.toggle("full",V.energy>=99.5);for(let s of to){let r=Vh[s];if(!r)continue;let a=ei[s]||0,o=a>.05?(a>=1,a.toFixed(1)):"",c=r.querySelector(".sk-cd");c&&c.textContent!==o&&(c.textContent=o),r.classList.toggle("cooling",a>.05),r.classList.toggle("need",s==="allsword"&&V.energy<99.5)}yf&&(yf.textContent=Hh?`${Math.round(Hh)} fps`:"-- fps"),kh.classList.toggle("show",qn),Xt.journalOpen=qn,Xt.paused=Oa}function Xh(){if(!_f)return;let i=Ms.reduce((t,e)=>t+(ve.seen[e.id]?1:0),0);X_.textContent=`\u5DF2\u5F97 ${i} / ${Ms.length}`,_f.innerHTML=Ms.map(t=>{let e=!!ve.seen[t.id];return`<div class="j-item ${e?"got":""}">
      <div class="j-mark">${e?"\u89C1":"\u9690"}</div>
      <div class="j-body"><div class="j-label">${Fh(t.label)}</div><div class="j-text">${e?Fh(t.text):"\u5C1A\u5728\u4E91\u5C71\u4E4B\u4E2D\uFF0C\u672A\u66FE\u89C1\u5230\u3002"}</div></div>
    </div>`}).join("")}function ur(i=null){return qn=i===null?!qn:!!i,qn&&Xh(),Ai(!0),qn}function Va(i,t=1600){La&&(La.textContent=i,La.classList.add("show"),clearTimeout(ff),ff=setTimeout(()=>La.classList.remove("show"),t))}function Z_(i,t){zh&&(G_.textContent=i,W_.textContent=t,zh.classList.add("show"),clearTimeout(df),df=setTimeout(()=>zh.classList.remove("show"),2800))}function lr(i,t){if(H_=t||null,!i){Zr.classList.remove("show"),Zr.textContent="";return}Zr.innerHTML=`<span class="p-key">E</span><span>${Fh(i)}</span>`,Zr.classList.add("show")}function Ha(i){V.pos.set(i.x,i.y,i.z),V.yaw=i.yaw||0,V.pitch=i.pitch==null?-.06:i.pitch,V.speed=0,V.vy=0,V.roll=0,V.turn=0}function Gh(i,t){let e=V.pos,n=Math.cos(V.pitch),s=Math.sin(V.pitch),r=Math.sin(V.yaw),a=-Math.cos(V.yaw),o=new P(r*n,s,a*n),c=new P(e.x,e.y+1.35,e.z);if(V.firstPerson)i.set(e.x+r*.35,e.y+1.42,e.z+a*.35),t.copy(i).add(o);else{let u=Math.cos(V.yaw),d=Math.sin(V.yaw);i.set(c.x-o.x*8+u*1.7,c.y-o.y*8+1.15,c.z-o.z*8+d*1.7);let h=Ft.terrain.heightAt(i.x,i.z)+1.4;i.y<h&&(i.y=h),t.set(c.x+o.x*5+u*.35,c.y+o.y*5,c.z+o.z*5+d*.35)}}function dr(){Gh(ar,Jr),ge.position.copy(ar),ge.lookAt(Jr),ge.updateMatrixWorld()}function Ga(){return Ft?Ft.points:[]}function qh(i){return!i||ve.seen[i.id]?!1:(ve.seen[i.id]=!0,i.root.visible=!1,ni(),zt&&zt.collect(),Z_(i.label,i.text||""),Ai(!0),lr(null),!0)}function Yh(i=!1){if(Ct.active||!Ji||!i&&Ct.phase)return;Ct.active=!0,Ct.phase="dive",Ct.t=0,Ct.navigated=!1;let t=En.x,e=En.z-4.5;Ct.from.copy(V.pos),Ct.to.set(t,3.6,e),Ct.from.distanceTo(Ct.to)>70&&Ct.from.set(t,24,e+26),V.yaw=0,V.pitch=-.5,V.speed=0,V.vy=0,qn=!1,lr(null),zt&&zt.enable(),zt&&zt.land(),ve.routes.includes("backhill")||(ve.routes.push("backhill"),ni()),Xt.cgShown=!0}function eo(){Ct.navigated||(Ct.navigated=!0,window.location.href="./shijing.html?from=yujian")}function Tf(i){if(Ct.active){if(Ct.t+=i,Ct.phase==="dive"){let t=Math.min(1,Ct.t/.8),e=t*t*(3-2*t);V.pos.lerpVectors(Ct.from,Ct.to,e),V.pitch=-.5-.35*e,V.yaw=0,t>=1&&(Ct.phase="fade",Ct.t=0,Wh.classList.add("show"),Xt.cgPhase="fade");return}if(Ct.phase==="fade"){Ct.t>=.4&&(Ct.phase="show",Ct.t=0,ve.cgShown=!0,ni(),ka.classList.add("show"),$_(),Xt.cgPhase="show",Xt.cgShown=!0,zt&&zt.land());return}Ct.phase==="show"&&Ct.t>=3&&eo()}}function $_(){let i=document.querySelector(".cg-kicker");i&&(i.textContent="\u7075\u589F \xB7 \u540E\u5C71")}var wi=new P;function J_(){ge.getWorldDirection(wi);let i=ge.position.x,t=ge.position.y,e=ge.position.z,n=null,s=2.5;for(let r=0;r<110;r++){let a=s+1.2,o=i+wi.x*a,c=t+wi.y*a,l=e+wi.z*a;if(c<=Ft.terrain.heightAt(o,l)){let u=s,d=a;for(let y=0;y<6;y++){let m=(u+d)/2,f=i+wi.x*m,b=t+wi.y*m,v=e+wi.z*m;b<=Ft.terrain.heightAt(f,v)?d=m:u=m}let h=(u+d)/2,p=fn(i+wi.x*h,-si+4,si-4),g=fn(e+wi.z*h,-ri+4,ri-4);n=new P(p,Ft.terrain.heightAt(p,g),g);break}if(a>110||c<-25)break;s=a}if(!n){let r=Af(V.pos.x+Math.sin(V.yaw)*22,V.pos.z-Math.cos(V.yaw)*22);n=new P(r.x,Ft.terrain.heightAt(r.x,r.z),r.z)}return n}var si=160,ri=100;function Af(i,t){return{x:fn(i,-si+5,si-5),z:fn(t,-ri+5,ri-5)}}function Rf(i,t){return((i-ke.x)/ke.rx)**2+((t-ke.z)/ke.rz)**2>=1||Ft.terrain.heightAt(i,t)>ke.y+.15?null:ke.y}function jr(i,t,e,n){if(!(!i||!i.length)){for(let s of i){let r=s.b,a=r.center,o=Ft.terrain.heightAt(a.x,a.z);s.type==="break"?(Tt.debrisAt(a.x,Math.max(a.y-.4,o+.3),a.z,{count:r.debris&&r.debris.count||12,speed:9,size:r.debris&&r.debris.size||.5,up:8}),Tt.dustAt(a.x,o,a.z,{count:10,size:14,spread:2.4}),Tt.ring(a.x,o+.15,a.z,{r0:.6,r1:5.2,dur:.45,alpha:.6,color:16770752}),r.kind==="chain"?(zt.clink(),zt.whoosh()):(zt.boom(.35),zt.clink()),ii.broken++):s.type==="hit"?(Tt.debrisAt(a.x,a.y,a.z,{count:4,speed:5,size:.3,up:5}),zt.clink()):s.type==="shake"?(Tt.debrisAt(t,e+.6,n,{count:6,speed:6,size:.5,up:7}),Tt.dustAt(t,e,n,{count:6,size:15,spread:2.6})):s.type==="crack"&&(Tt.debrisAt(a.x,Math.min(a.y,o+4),a.z,{count:24,speed:11,size:.85,up:10}),Tt.dustAt(a.x,Math.max(o,e),a.z,{count:16,size:22,spread:4}),Tt.flash(a.x,a.y,a.z,{size:14,dur:.4,alpha:.8}),Tt.ring(a.x,Math.max(o,e)+.2,a.z,{r0:1,r1:12,dur:.7,alpha:.7,color:16767136}),zt.boom(1.1),zt.thunder(),ii.broken++)}Ai(!0)}}function j_(i,t,e){let n=Rf(i,t);return n===null?!1:(Tt.ring(i,n+.06,t,{r0:1,r1:4+e*1.5,dur:.9,alpha:.85,color:14218495}),Tt.beam(i,n,n+6+e*.6,t,{w:.9+e*.14,dur:.55,alpha:.85,color:13628159}),Tt.burst(i,n+.4,t,{count:22,speed:8,up:9,size:5,color:[.75,.92,1],life:.9}),Tt.dustAt(i,n+.4,t,{count:8,size:14,color:[.82,.9,.92],spread:2.2}),zt.splash(),!0)}function fr(i,t,e,n,s={}){let r=fn(i,-si+4,si-4),a=fn(t,-ri+4,ri-4),o=Rf(r,a)!==null,c=Ft.terrain.heightAt(r,a);return Ft.terrain.crater(r,a,e,n,s),Ft.grass.relevel(r,a,e*1.15),ii.craters++,Oh={x:+r.toFixed(2),z:+a.toFixed(2),y:+c.toFixed(2),r:e,depth:n},!o&&s.debris!==!1&&Tt.debrisAt(r,c+.4,a,{count:s.debrisCount||Math.min(40,Math.round(6+e*1.6)),speed:6+e*.55,size:s.debrisSize||Math.min(1,.36+e*.035),up:5+e*.35}),s.dust!==!1&&Tt.dustAt(r,c,a,{count:s.dustCount||Math.min(22,Math.round(5+e*.8)),size:5+e*.55,spread:1.6+e*.28,color:[.44,.41,.36]}),o&&j_(r,a,e),{x:r,z:a,y:c}}function Mf(i,t,e,n){return hr.push({obj:i,t:0,dur:t,update:e,onDone:n}),i}function Cf(i){for(let t=hr.length-1;t>=0;t--){let e=hr[t];e.t+=i;let n=Math.min(1,e.t/e.dur);try{e.update&&e.update(n,e)}catch{}if(e.t>=e.dur){try{e.onDone&&e.onDone(e)}catch{}e.obj&&e.obj.parent&&e.obj.parent.remove(e.obj),e.obj&&e.dispose&&e.obj.traverse&&e.obj.traverse(s=>{s.geometry&&s.geometry.dispose()}),hr.splice(t,1)}}}function Q_(){let i=document.createElement("canvas");i.width=256,i.height=256;let t=i.getContext("2d");t.fillStyle="#c9a25a",t.fillRect(0,0,256,256),t.strokeStyle="#4a2f14",t.lineWidth=12,t.strokeRect(16,16,224,224),t.fillStyle="#3a220e",t.font='bold 168px "Noto Serif SC", "Songti SC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("\u5370",128,138);let e=new In(i);return e.colorSpace=Pe,e}function t1(){let i=new ie,t=Q_(),e=new Ne({map:t,color:16777215,roughness:.42,metalness:.55,emissive:6965786,emissiveIntensity:.65}),n=new ft(new Ie(7.2,2.8,7.2),e);i.add(n);let s=new ft(new Ie(3.6,1.8,3.6),e);s.position.y=2.2,i.add(s);let r=new ft(new oe(16,16),new pe({map:Pf(),color:16767120,transparent:!0,opacity:.5,blending:re,depthWrite:!1,side:Kt,toneMapped:!1}));return r.rotation.x=-Math.PI/2,r.position.y=-1.55,i.add(r),i}var Yr=null;function Pf(){if(Yr)return Yr;let i=document.createElement("canvas");i.width=128,i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,10,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.7,"rgba(255,255,255,0.2)"),e.addColorStop(.86,"rgba(255,255,255,0.95)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Yr=new In(i),Yr.colorSpace=Pe,Yr}function e1(){let i=new ie,t=new Ne({color:14676212,roughness:.22,metalness:.88,emissive:7320772,emissiveIntensity:.8}),e=new Ne({color:14202488,roughness:.36,metalness:.8,emissive:4862998,emissiveIntensity:.4}),n=new ft(new Ie(2.4,26,.8),t);n.position.y=13,i.add(n);let s=new ft(new Ze(1.7,6,4),t);s.position.y=29,s.rotation.y=Math.PI/4,i.add(s);let r=new ft(new Ie(7.4,1.2,1.6),e);r.position.y=-.6,i.add(r);let a=new ft(new _e(.5,.6,5,8),new Ne({color:2760474,roughness:.8}));a.position.y=-3.8,i.add(a);let o=new ft(new oe(20,20),new pe({map:Pf(),color:16769446,transparent:!0,opacity:.45,blending:re,depthWrite:!1,side:Kt,toneMapped:!1}));return o.rotation.x=-Math.PI/2,o.position.y=6,i.add(o),i}function Ti(i){if(!Ji||Ct.active)return!1;let t=wf[i];if(!t||ei[i]>0)return!1;if(t.cost&&V.energy<99.5)return Va("\u5251\u610F\u672A\u6EE1"),!1;zt&&zt.enable(),ei[i]=t.cd,t.cost&&(V.energy=Math.max(0,V.energy-t.cost)),t.gain&&(V.energy=Math.min(100,V.energy+t.gain));let e=J_(),n=Math.sin(V.yaw),s=-Math.cos(V.yaw);if(i==="nine"){ei.nine=0;let r=e,a=fr(r.x,r.z,2.6,1.2,{tint:"gold",debrisCount:5,debrisSize:.34,dustCount:4}),o=Ft.damageAt(r.x,r.y+1,r.z,3.4,2);jr(o,r.x,r.y,r.z);let c=new P(V.pos.x+n*1.4,V.pos.y+.7,V.pos.z+s*1.4);return Tt.line(c,new P(r.x,r.y+1.1,r.z),{w:.2,h:.2,dur:.16,color:14349567}),Tt.flash(r.x,r.y+1,r.z,{size:4.5,dur:.2,color:15398655}),Tt.ring(r.x,r.y+.15,r.z,{r0:.4,r1:4.2,dur:.34,alpha:.7,color:13626111}),Tt.burst(r.x,r.y+.6,r.z,{count:10,speed:7,size:4,color:[.72,.9,1]}),zt.slash(),!0}if(i==="slash"){let r=e.x-V.pos.x,a=e.z-V.pos.z,o=Math.hypot(r,a);o<6&&(r=n,a=s,o=26),r/=o,a/=o,o=fn(o+6,18,40);let c=V.pos.x+r*2.5,l=V.pos.z+a*2.5,u=c+r*o,d=l+a*o,h=(b,v)=>Ft.terrain.heightAt(fn(b,-si+4,si-4),fn(v,-ri+4,ri-4)),p=[],g=7;for(let b=0;b<g;b++){let v=(b+.6)/g,x=c+r*o*v,S=l+a*o*v,E=fr(x,S,1.65,1.55,{tint:"gold",debris:b%2===0,debrisCount:3,debrisSize:.3,dustCount:4}),w=Ft.damageAt(x,E.y+1,S,2.4,3);p.push(...w)}let y=Ft.damageLine(c,l,u,d,2.8,3);jr([...p,...y],u,h(u,d),d);let m=h(c,l)+1,f=h(u,d)+1.2;Tt.line(new P(c,m,l),new P(u,f,d),{w:.95,h:.95,dur:.36,color:14284543}),Tt.line(new P(c,m+.35,l),new P(u,f+.35,d),{w:.4,h:.4,dur:.28,color:16777215}),Tt.flash((c+u)/2,(m+f)/2+.6,(l+d)/2,{size:8,dur:.26,alpha:.7,color:14218495});for(let b=1;b<5;b++){let v=b/5,x=c+r*o*v,S=l+a*o*v;Tt.burst(x,h(x,S)+.6,S,{count:4,speed:5,up:4,size:3.4,color:[.75,.92,1],life:.5})}return zt.slash(),zt.whoosh(),Sn=Math.max(Sn,.35),!0}if(i==="rain"){let r=e.x,a=e.z;Tt.ring(r,e.y+.2,a,{r0:1,r1:15,dur:.8,alpha:.35,color:12575999}),zt.rain(),zt.whoosh();for(let o=0;o<12;o++){let c=o/12*Math.PI*2+Math.random()*.5,l=Math.sqrt((o+.5)/12)*13.5,u=Af(r+Math.cos(c)*l,a+Math.sin(c)*l),d=.12+Math.random()*.72;s1(d,()=>{let h=Ft.terrain.heightAt(u.x,u.z);fr(u.x,u.z,4,2,{tint:"cyan",debrisCount:8,debrisSize:.5,dustCount:6});let p=Ft.damageAt(u.x,h+1,u.z,5,2);jr(p,u.x,h,u.z),Tt.beam(u.x,h+1,h+32,u.z,{w:.75,dur:.32,alpha:.85,color:14086399}),Tt.rainSword(u.x,h+18,u.z,{dur:.42,alpha:.95,color:14874367}),Tt.flash(u.x,h+1.4,u.z,{size:6,dur:.22,alpha:.8,color:14677247}),Tt.ring(u.x,h+.18,u.z,{r0:.6,r1:6,dur:.45,alpha:.65,color:13626111}),Tt.burst(u.x,h+.8,u.z,{count:8,speed:7,up:5,size:4,color:[.74,.9,1],life:.5}),zt.clink(),Sn=Math.max(Sn,.2)})}return!0}if(i==="seal"){let r=e.x,a=e.z,o=Ft.terrain.heightAt(r,a),c=t1(),l=o+62;return c.position.set(r,l,a),Si.add(c),Tt.ring(r,o+.3,a,{r0:4,r1:14,dur:.55,alpha:.5,color:16765322}),Tt.flash(r,o+3,a,{size:12,dur:.2,alpha:.5,color:16769712}),zt.seal(),zt.whoosh(),Mf(c,.55,u=>{c.position.set(r,l+(o+1.5-l)*(u*u),a),c.rotation.y=u*1.6;let d=.8+u*.5;c.scale.setScalar(d)},()=>{n1(r,a)}),!0}if(i==="allsword"){let r=e.x,a=e.z,o=Ft.terrain.heightAt(r,a),c=e1(),l=o+70;return c.position.set(r,l,a),c.rotation.set(-.28,.4,.18),Si.add(c),Tt.ring(r,o+.3,a,{r0:6,r1:22,dur:.6,alpha:.55,color:16767392}),Tt.flash(r,o+8,a,{size:20,dur:.3,alpha:.6,color:16771264}),zt.thunder(),zt.whoosh(),Mf(c,.6,u=>{let d=u*u;c.position.set(r,l+(o+10-l)*d,a),c.rotation.y=.4+u*.8},()=>{i1(r,a)}),!0}return!1}function n1(i,t){let e=Ft.terrain.heightAt(i,t);fr(i,t,11,3.5,{tint:"gold",debrisCount:30,debrisSize:.85,dustCount:22});let n=Ft.damageAt(i,e+1,t,12,5);jr(n,i,e+1,t),Tt.flash(i,e+4,t,{size:26,dur:.42,alpha:.95,color:16770744}),Tt.ring(i,e+.3,t,{r0:2,r1:20,dur:.75,alpha:.9,color:16766874}),Tt.ring(i,e+.45,t,{r0:1,r1:12,dur:.55,alpha:.7,color:16777215}),Tt.beam(i,e+1,e+18,t,{w:2.2,dur:.42,alpha:.6,color:16769192}),Tt.burst(i,e+1.5,t,{count:28,speed:16,up:10,size:4.2,color:[1,.82,.5],life:.9}),Tt.burst(i,e+1.2,t,{count:12,speed:9,up:5,size:3,color:[1,.95,.8],life:.6}),zt.boom(1.5),Sn=Math.max(Sn,1.8),ni()}function i1(i,t){let e=Ft.terrain.heightAt(i,t);fr(i,t,16,5,{tint:"gold",debrisCount:40,debrisSize:1,dustCount:28});let n=Math.sin(V.yaw),s=-Math.cos(V.yaw);for(let a=1;a<=3;a++){let o=i+n*a*5.2,c=t+s*a*5.2;fr(o,c,6.2-a*.8,3.2-a*.45,{tint:"gold",debris:a<3,debrisCount:12,dustCount:10})}let r=Ft.damageAt(i,e+1,t,18,10);jr(r,i,e+1,t),Tt.flash(i,e+6,t,{size:38,dur:.5,alpha:1,color:16773328}),Tt.ring(i,e+.35,t,{r0:3,r1:30,dur:.95,alpha:1,color:16767392}),Tt.ring(i,e+.5,t,{r0:2,r1:18,dur:.7,alpha:.8,color:16777215}),Tt.beam(i,e+2,e+44,t,{w:4.2,dur:.55,alpha:.85,color:16772552}),Tt.beam(i,e+2,e+30,t,{w:1.6,dur:.4,alpha:.9,color:16777215}),Tt.burst(i,e+2,t,{count:42,speed:22,up:14,size:4.6,color:[1,.84,.55],life:1.1}),Tt.burst(i,e+1,t,{count:18,speed:12,up:19,size:3.4,color:[1,.97,.86],life:.9}),zt.thunder(),zt.boom(1.8),Sn=Math.max(Sn,2.6),ni()}function s1(i,t){cr.push({t:$i+i,fn:t})}function If(){for(let i=cr.length-1;i>=0;i--)if($i>=cr[i].t){let t=cr[i].fn;cr.splice(i,1);try{t()}catch(e){console.warn("[yujian] scheduled failed",e)}}}function Kh(){return Ct.active||!Ji?!1:(zt&&zt.enable(),Ba?qh(Ba):Na?(Yh(),!0):!1)}function Lf(){return V.firstPerson=!V.firstPerson,pr.root.visible=!V.firstPerson,Va(V.firstPerson?"\u7B2C\u4E00\u4EBA\u79F0\u89C2\u666F \xB7 V \u5207\u56DE":"\u7B2C\u4E09\u4EBA\u79F0\u5FA1\u5251 \xB7 V \u5207\u7B2C\u4E00\u4EBA\u79F0"),dr(),V.firstPerson}function r1(i){if(zt&&zt.enable(),Ct.active){Ct.phase==="show"&&eo();return}let t=i.target;if(!(t&&t.closest&&(t.closest("button")||t.closest("a")||t.closest("#journal")))){if(i.pointerType==="mouse"&&i.button===2){Ti("slash");return}Be.active=!0,Be.id=i.pointerId,Be.x=i.clientX,Be.y=i.clientY,Be.moved=0,Be.startedAt=performance.now(),Be.button=i.button;try{za.setPointerCapture(i.pointerId)}catch{}}}var Be={active:!1,id:-1,x:0,y:0,moved:0,startedAt:0,button:0};function o1(i){if(!Be.active||i.pointerId!==Be.id)return;let t=i.clientX-Be.x,e=i.clientY-Be.y;Be.x=i.clientX,Be.y=i.clientY,Be.moved+=Math.abs(t)+Math.abs(e);let n=i.pointerType==="touch"?.0042:.0026;V.yaw+=t*n,V.pitch=fn(V.pitch-e*n*.82,-.95,.72)}function bf(i){if(!Be.active||i.pointerId!==Be.id)return;let t=Be.moved>6,e=performance.now()-Be.startedAt;if(Be.active=!1,Be.id=-1,Ct.active){Ct.phase==="show"&&eo();return}!t&&e<450&&i.pointerType==="mouse"&&Be.button===0&&Ti("nine")}function a1(i){if(Ct.active){Ct.phase==="show"&&(i.preventDefault(),eo());return}let t=i.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&i.preventDefault(),!i.repeat&&(zt&&zt.enable(),Qe.add(t),t==="Digit1"?Ti("nine"):t==="Digit2"?Ti("slash"):t==="Digit3"?Ti("rain"):t==="Digit4"?Ti("seal"):t==="Digit5"?Ti("allsword"):t==="KeyE"?Kh():t==="KeyJ"?ur():t==="KeyV"?Lf():t==="Escape"?qn&&ur(!1):t==="KeyR"&&i.shiftKey&&Zh())}function c1(i){Qe.delete(i.code)}function Df(i){if(!Ji||Ct.active)return;if(qn){V.speed*=Math.exp(-6*i),V.turn=0;return}let t=Qe.has("KeyW")||Qe.has("ArrowUp"),e=Qe.has("KeyS")||Qe.has("ArrowDown"),n=Qe.has("KeyA")||Qe.has("ArrowLeft"),s=Qe.has("KeyD")||Qe.has("ArrowRight"),r=Qe.has("Space"),a=Qe.has("KeyC"),o=Qe.has("ShiftLeft")||Qe.has("ShiftRight"),c=(s?1:0)-(n?1:0);V.turn+=(c-V.turn)*Math.min(1,i*8),V.yaw+=c*1.65*i,V.roll+=(-c*.34-V.roll)*Math.min(1,i*6);let l=o&&V.energy>.5&&!e;V.sprint=l,V.sprint?V.energy=Math.max(0,V.energy-22*i):V.energy=Math.min(100,V.energy+7*i);let u=0;V.sprint?u=38:t?u=21:e&&(u=-7);let d=u-V.speed;V.speed+=d*Math.min(1,i*3.2),Math.abs(V.speed)<.02&&(V.speed=0);let h=(r?11:0)-(a?11:0);V.vy+=(h-V.vy)*Math.min(1,i*5),Math.abs(V.vy)<.02&&(V.vy=0);let p=Math.sin(V.yaw),g=-Math.cos(V.yaw),y=c*.25*Math.max(0,Math.abs(V.speed));V.pos.x+=(p*V.speed+Math.cos(V.yaw)*y)*i,V.pos.z+=(g*V.speed+Math.sin(V.yaw)*y)*i,V.pos.y+=V.vy*i,V.pos.x=fn(V.pos.x,-si+5,si-5),V.pos.z=fn(V.pos.z,-ri+5,ri-5);let m=Ft.terrain.heightAt(V.pos.x,V.pos.z),f=Math.max(m,ke.y)+1.35;V.pos.y<f&&(V.pos.y<f-.6&&Tt.dustAt(V.pos.x,f,V.pos.z,{count:4,size:10}),V.pos.y=f,V.vy<0&&(V.vy=0)),V.pos.y>92&&(V.pos.y=92,V.vy=Math.min(0,V.vy));let b=V.pos.z,v=b>40?"gate":b>-22?"sword":"backhill";v!==wn&&(wn=v,ve.routes.includes(wn)||(ve.routes.push(wn),ni()),Xt.zone=wn,Ai(!0))}function Uf(i){for(let t of to)ei[t]>0&&(ei[t]=Math.max(0,ei[t]-i))}function Nf(){if(!Ji||Ct.active){lr(null),Ba=null,Na=!1;return}let i=null,t=999;for(let r of Ga()){if(ve.seen[r.id])continue;let a=r.pos.x-V.pos.x,o=r.pos.y-V.pos.y,c=r.pos.z-V.pos.z,l=Math.hypot(a,c);l<6.6&&Math.abs(o)<12&&l<t&&(i=r,t=l)}Ba=i;let e=En.x-V.pos.x,n=En.z-V.pos.z,s=Math.hypot(e,n);Xt.landingDist=s,Na=s<En.r,i?lr(`\u6536\u96C6\u89C1\u95FB \xB7 ${i.label}`,()=>qh(i)):Na?lr("\u843D\u5730 \xB7 \u8FDB\u540E\u5C71\u79D8\u5883",()=>Yh()):lr(null)}function zf(i){let t=new P,e=new P;if(Ct.active&&Ct.phase==="dive")Gh(t,e),ar.lerp(t,1-Math.exp(-i*7)),ge.position.copy(ar),ge.lookAt(Jr.lerp(e,1-Math.exp(-i*7)));else{if(Ct.active)return;{Gh(t,e);let n=1-Math.exp(-i*7.5);ar.lerp(t,n),Jr.lerp(e,n),ge.position.copy(ar),ge.lookAt(Jr)}}if(Sn>.002){let n=Sn*.18;ge.position.x+=(Math.random()-.5)*n,ge.position.y+=(Math.random()-.5)*n*.7,ge.position.z+=(Math.random()-.5)*n,ge.rotation.z+=(Math.random()-.5)*Sn*.012,Sn=Math.max(0,Sn-i*4.2)}ge.updateMatrixWorld()}function Qr(){if(Ft){Xt.ready=Ji,Xt.zone=wn,Xt.pos[0]=+V.pos.x.toFixed(2),Xt.pos[1]=+V.pos.y.toFixed(2),Xt.pos[2]=+V.pos.z.toFixed(2),Xt.yaw=+V.yaw.toFixed(3),Xt.pitch=+V.pitch.toFixed(3),Xt.speed=+V.speed.toFixed(2),Xt.energy=+V.energy.toFixed(1),Xt.sprinting=V.sprint,Xt.firstPerson=V.firstPerson;for(let i of to)Xt.cooldowns[i]=+ei[i].toFixed(2);Xt.destroyed=ii.craters,Xt.broken=ii.broken,Xt.breakablesTotal=Ft.breakables.length,Xt.breakablesAlive=Ft.breakables.reduce((i,t)=>i+(t.alive?1:0),0),Xt.seen={...ve.seen},Xt.seenCount=Ms.reduce((i,t)=>i+(ve.seen[t.id]?1:0),0),Xt.cgShown=!!ve.cgShown,Xt.cgPhase=Ct.phase,Xt.lastImpact=Oh?{...Oh}:null,Xt.fps=+Fa.toFixed(1),Xt.loadMs=Ua,window.__yujian&&(window.__yujian.fps=+Fa.toFixed(1))}}function Ff(i){requestAnimationFrame(Ff),Kr||(Kr=i);let t=(i-Kr)/1e3;Kr=i,t>0||(t=.016),hf=1/Math.min(1,t),Bh=Bh*.9+hf*.1,qr||(qr=i),Nh++,i-qr>=420&&(Fa=Nh*1e3/(i-qr),Nh=0,qr=i);let e=Math.min(.05,t);$i+=e,Ji&&(Oa||(Ct.active?Tf(e):(Df(e),Uf(e)),pr.update(e,$i,{pos:V.pos,yaw:V.yaw,pitch:V.pitch,roll:V.roll,speed:V.speed,sprint:V.sprint,trailOn:V.sprint||Math.abs(V.speed)>3,trailColor:V.sprint?"gold":null,turn:V.turn}),V.firstPerson&&(pr.root.visible=!1),Ft.update(e,$i,ge,V.pos),Tt.update(e,ge),Cf(e),If(),zf(e),Nf()),$r&&V.pos.distanceToSquared(uf)>6.25&&(uf.copy(V.pos),qe.shadowMap.needsUpdate=!0),qe.render(Si,ge),Ai(),Hh=Fa,Qr())}function Zh(){if(!Ft)return!1;Ft.resetWorld(),ii.broken=0,ii.craters=0;for(let i of to)ei[i]=0;cr.length=0;for(let i of hr)i.obj&&i.obj.parent&&i.obj.parent.remove(i.obj);hr.length=0,V.energy=100,V.firstPerson=!1,pr.root.visible=!0,Ct.active=!1,Ct.phase="",Ct.t=0,Ct.navigated=!1,ka.classList.remove("show"),Wh.classList.remove("show");for(let i of Ga())i.root.visible=!ve.seen[i.id];return qn=!1,wn="gate",Ha(Ft.spawn),dr(),Ai(!0),Xh(),Qr(),Va("\u4E00\u7A0B\u91CD\u5F00"),!0}var Zi={ready:!1,state:Xt,fps:60,_scene:null,_world:null,_renderer:null,teleport(i){if(!Ft)return null;let t=i==="sword"||i==="backhill"||i==="gate"?i:"gate",e=Ft.teleports[t];return e?(Ha(e),wn=t,ve.routes.includes(t)||(ve.routes.push(t),ni()),Ct.active=!1,Ct.phase="",ka.classList.remove("show"),Wh.classList.remove("show"),dr(),Ai(!0),Qr(),{zone:wn,pos:Xt.pos}):null},cast(i){return i==="allsword"&&V.energy<99.5&&(V.energy=100),Ti(i)},spot(i){let t=Ga().find(e=>e.id===i);return t?(ve.seen[i]||qh(t),Qr(),!0):!1},landNow(){return Ft?(Math.hypot(V.pos.x-En.x,V.pos.z-En.z)>40&&(Ha({x:0,y:13,z:-18,yaw:0,pitch:-.2}),dr()),Yh(!0),!0):!1},reset(){return Zh()},firstPerson(i){return!!i!==V.firstPerson&&Lf(),V.firstPerson},pause(i){return Oa=!!i,Oa},journal(i){return ur(i==null?!qn:!!i)},interact(){return Kh()},setEnergy(i){return V.energy=fn(Number(i)||0,0,100),V.energy},look(i,t){return i!=null&&Number.isFinite(Number(i))&&(V.yaw=Number(i)),t!=null&&Number.isFinite(Number(t))&&(V.pitch=fn(Number(t),-.95,.72)),dr(),{yaw:+V.yaw.toFixed(3),pitch:+V.pitch.toFixed(3)}},sim(i,t={}){let e=Math.max(1,Math.round((Number(i)||1)*30));for(let n=0;n<e;n++){if($i+=1/30,Ct.active)Tf(1/30);else{if(t.keys)for(let s of t.keys)Qe.add(s);Df(1/30),Uf(1/30)}pr.update(1/30,$i,{pos:V.pos,yaw:V.yaw,pitch:V.pitch,roll:V.roll,speed:V.speed,sprint:V.sprint}),Ft.update(1/30,$i,ge,V.pos),Tt.update(1/30,ge),Cf(1/30),If(),zf(1/30),Nf()}if(t.keys)for(let n of t.keys)Qe.delete(n);return Ai(!0),Qr(),{zone:wn,pos:V.pos.toArray().map(n=>+n.toFixed(2)),energy:+V.energy.toFixed(1)}}};function l1(){Y_(),ye("btn-journal")?.addEventListener("click",()=>{ur()}),ye("btn-journal-close")?.addEventListener("click",()=>ur(!1)),ye("btn-audio")?.addEventListener("click",()=>{zt&&zt.enable();let t=zt?zt.toggle():!1;vf&&(vf.textContent=t?"\u5F00":"\u5173"),ye("btn-audio")?.classList.toggle("on",t)}),ye("btn-restart")?.addEventListener("click",()=>Zh()),Zr?.addEventListener("click",t=>{t.preventDefault(),Kh()}),ka?.addEventListener("click",()=>{Ct.phase==="show"&&eo()}),kh?.addEventListener("click",t=>{t.target===kh&&ur(!1)});let i=q_;i&&(i.addEventListener("error",()=>{i.style.display="none"}),i.complete&&i.naturalWidth===0&&(i.style.display="none")),za.addEventListener("pointerdown",r1),window.addEventListener("pointermove",o1),window.addEventListener("pointerup",bf),window.addEventListener("pointercancel",bf),za.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("keydown",a1),window.addEventListener("keyup",c1),window.addEventListener("blur",()=>Qe.clear()),window.addEventListener("resize",h1),window.addEventListener("pagehide",ni),document.addEventListener("visibilitychange",()=>{document.hidden&&ni()})}function h1(){if(!qe||!ge)return;let i=window.innerWidth,t=window.innerHeight;Da=i<=760||Sf,qe.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),qe.setSize(i,t,!1),ge.aspect=i/Math.max(1,t),ge.updateProjectionMatrix()}function u1(){if(!(!Ft||!qe)){l1(),window.__yujian=Zi,Zi._scene=Si,Zi._world=Ft,Zi._renderer=qe,Ha(Ft.spawn),dr();for(let i of Ga())i.root.visible=!ve.seen[i.id];ve.routes.includes("gate")||(ve.routes.push("gate"),ni()),wn="gate",Xh(),Ai(!0),Ji=!0,Zi.ready=!0,Xt.ready=!0,Zi.buildMs=Math.round(performance.now()-lf),Xt.buildMs=Zi.buildMs,requestAnimationFrame(i=>{Kr=i,Ff(i),Ua=Math.round(performance.now()-lf),Xt.loadMs=Ua,Zi.loadMs=Ua,k_?.classList.add("done"),Xt.fps=+Bh.toFixed(1),Xt.breakablesTotal=Ft.breakables.length})}}Ft&&(B_=!0,u1());window.addEventListener("webglcontextlost",i=>{i.preventDefault(),Va("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u8BF7\u5237\u65B0\u9875\u9762",4e3)},!1);})();
