(()=>{var cp=0,mu=1,lp=2;var wd=1,oh=2,pi=3,Vi=0,Je=1,Kt=2,Bi=0,In=1,oe=2,gu=3,yu=4,hp=5,ls=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,yp=202,xp=203,Uc=204,Nc=205,_p=206,vp=207,Mp=208,bp=209,Ep=210,Sp=211,wp=212,Tp=213,Ap=214,zc=0,Fc=1,Oc=2,Js=3,Bc=4,Hc=5,kc=6,Vc=7,ah=0,Rp=1,Cp=2,Hi=0,Pp=1,Ip=2,Lp=3,ch=4,Dp=5,Up=6,Np=7;var Td=300,$s=301,js=302,Gc=303,Wc=304,va=306,ei=1e3,Qn=1001,Xc=1002,Mn=1003,zp=1004;var lo=1005;var Pn=1006,$a=1007;var gi=1008;var _i=1009,Ad=1010,Rd=1011,Or=1012,lh=1013,us=1014,ti=1015,Xr=1016,hh=1017,uh=1018,Qs=1020,Cd=35902,Pd=1021,Id=1022,Vn=1023,Ld=1024,Dd=1025,Ys=1026,tr=1027,dh=1028,fh=1029,Ud=1030,ph=1031;var mh=1033,ko=33776,Vo=33777,Go=33778,Wo=33779,qc=35840,Yc=35841,Kc=35842,Zc=35843,Jc=36196,$c=37492,jc=37496,Qc=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,hl=37819,ul=37820,dl=37821,Xo=36492,fl=36494,pl=36495,Nd=36283,ml=36284,gl=36285,yl=36286;var qo=2300,xl=2301,ja=2302,xu=2400,_u=2401,vu=2402;var Fp=3200,Op=3201;var gh=0,Bp=1,Fi="",Pe="srgb",or="srgb-linear",Ma="linear",fe="srgb";var As=7680;var Mu=519,Hp=512,kp=513,Vp=514,zd=515,Gp=516,Wp=517,Xp=518,qp=519,_l=35044,dn=35048;var bu="300 es",yi=2e3,Yo=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,vl=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function sn(n,t,e){return Math.max(t,Math.min(e,n))}function Yp(n,t){return(n%t+t)%t}function tc(n,t,e){return(1-e)*n+e*t}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],y=s[0],m=s[3],f=s[6],b=s[1],v=s[4],x=s[7],w=s[2],E=s[5],S=s[8];return r[0]=a*y+o*b+c*w,r[3]=a*m+o*v+c*E,r[6]=a*f+o*x+c*S,r[1]=l*y+u*b+d*w,r[4]=l*m+u*v+d*E,r[7]=l*f+u*x+d*S,r[2]=h*y+p*b+g*w,r[5]=h*m+p*v+g*E,r[8]=h*f+p*x+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,p=l*r-a*c,g=e*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*l-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=h*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*c-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new kt;function Fd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kp(){let n=Ko("canvas");return n.style.display="block",n}var Eu={};function Dr(n){n in Eu||(Eu[n]=!0,console.warn(n))}function Zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Jp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=xi(n.r),n.g=xi(n.g),n.b=xi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=Ks(n.r),n.g=Ks(n.g),n.b=Ks(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fi?Ma:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Su=[.64,.33,.3,.6,.15,.06],wu=[.2126,.7152,.0722],Tu=[.3127,.329],Au=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[or]:{primaries:Su,whitePoint:Tu,transfer:Ma,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:wu,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Su,whitePoint:Tu,transfer:fe,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:wu,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var Rs,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=Ko("canvas")),Rs.width=t.width,Rs.height=t.height;let i=Rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xi(e[i]/255)*255):e[i]=xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jp=0,Zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nc(s[a].image)):r.push(nc(s[a]))}else r=nc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qp=0,gn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qn,s=Qn,r=Pn,a=gi,o=Vn,c=_i,l=n.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ki(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Td;gn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,w=(f+1)/2,E=(u+h)/4,S=(d+y)/4,C=(g+m)/4;return v>x&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=S/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=S/r,s=C/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Gi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends bl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Jo=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(d!==y||c!==h||l!==p||u!==g){let m=1-o,f=c*h+l*p+u*g+d*y,b=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let w=Math.sqrt(v),E=Math.atan2(w,f*b);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}let x=o*b;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,d=d*m+y*x,m===1-o){let w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*d+c*p-l*h,t[e+1]=c*g+u*h+l*d-o*p,t[e+2]=l*g+u*p+o*h-c*d,t[e+3]=u*g-o*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),h=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new P,Cu=new hn,Mi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),uo.subVectors(this.max,br),Cs.subVectors(t.a,br),Ps.subVectors(t.b,br),Is.subVectors(t.c,br),Ii.subVectors(Ps,Cs),Li.subVectors(Is,Ps),ns.subVectors(Cs,Is);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];return!sc(e,Cs,Ps,Is,uo)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,Cs,Ps,Is,uo))?!1:(fo.crossVectors(Ii,Li),e=[fo.x,fo.y,fo.z],sc(e,Cs,Ps,Is,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new P,new P,new P,new P,new P,new P,new P,new P],Bn=new P,ho=new Mi,Cs=new P,Ps=new P,Is=new P,Ii=new P,Li=new P,ns=new P,br=new P,uo=new P,fo=new P,is=new P;function sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){is.fromArray(n,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),u=i.dot(is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var t0=new Mi,Er=new P,rc=new P,bi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(rc)),this.expandByPoint(Er.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new P,oc=new P,po=new P,Di=new P,ac=new P,mo=new P,cc=new P,Br=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){oc.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=Di.dot(this.direction),c=-Di.dot(po),l=Di.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oc).addScaledVector(po,h),p}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){ac.subVectors(e,t),mo.subVectors(i,t),cc.crossVectors(ac,mo);let a=this.direction.dot(cc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);let c=o*this.direction.dot(mo.crossVectors(Di,mo));if(c<0)return null;let l=o*this.direction.dot(ac.cross(Di));if(l<0||c+l>a)return null;let u=-o*Di.dot(cc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(t,e,i,s,r,a,o,c,l,u,d,h,p,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,d,h,p,g,y,m)}set(t,e,i,s,r,a,o,c,l,u,d,h,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,g=o*u,y=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=h-y*l,e[9]=-o*c,e[2]=y-h*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,p=c*d,g=l*u,y=l*d;e[0]=h+y*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=y+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,p=c*d,g=l*u,y=l*d;e[0]=h-y*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,p=a*d,g=o*u,y=o*d;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+y,e[1]=c*d,e[5]=y*l+h,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=y-h*d,e[8]=g*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*d+g,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+y,e[5]=a*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e0,t,n0)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ui.crossVectors(i,_n),Ui.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ui.crossVectors(i,_n)),Ui.normalize(),go.crossVectors(_n,Ui),s[0]=Ui.x,s[4]=go.x,s[8]=_n.x,s[1]=Ui.y,s[5]=go.y,s[9]=_n.y,s[2]=Ui.z,s[6]=go.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],b=i[3],v=i[7],x=i[11],w=i[15],E=s[0],S=s[4],C=s[8],M=s[12],_=s[1],T=s[5],L=s[9],I=s[13],U=s[2],k=s[6],N=s[10],W=s[14],z=s[3],Q=s[7],et=s[11],pt=s[15];return r[0]=a*E+o*_+c*U+l*z,r[4]=a*S+o*T+c*k+l*Q,r[8]=a*C+o*L+c*N+l*et,r[12]=a*M+o*I+c*W+l*pt,r[1]=u*E+d*_+h*U+p*z,r[5]=u*S+d*T+h*k+p*Q,r[9]=u*C+d*L+h*N+p*et,r[13]=u*M+d*I+h*W+p*pt,r[2]=g*E+y*_+m*U+f*z,r[6]=g*S+y*T+m*k+f*Q,r[10]=g*C+y*L+m*N+f*et,r[14]=g*M+y*I+m*W+f*pt,r[3]=b*E+v*_+x*U+w*z,r[7]=b*S+v*T+x*k+w*Q,r[11]=b*C+v*L+x*N+w*et,r[15]=b*M+v*I+x*W+w*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*h+i*l*h+s*o*p-i*c*p)+y*(+e*c*p-e*l*h+r*a*h-s*a*p+s*l*u-r*c*u)+m*(+e*l*d-e*o*p-r*a*d+i*a*p+r*o*u-i*l*u)+f*(-s*o*u-e*c*d+e*o*h+s*a*d-i*a*h+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],b=d*m*l-y*h*l+y*c*p-o*m*p-d*c*f+o*h*f,v=g*h*l-u*m*l-g*c*p+a*m*p+u*c*f-a*h*f,x=u*y*l-g*d*l+g*o*p-a*y*p-u*o*f+a*d*f,w=g*d*c-u*y*c-g*o*h+a*y*h+u*o*m-a*d*m,E=e*b+i*v+s*x+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=b*S,t[1]=(y*h*r-d*m*r-y*s*p+i*m*p+d*s*f-i*h*f)*S,t[2]=(o*m*r-y*c*r+y*s*l-i*m*l-o*s*f+i*c*f)*S,t[3]=(d*c*r-o*h*r-d*s*l+i*h*l+o*s*p-i*c*p)*S,t[4]=v*S,t[5]=(u*m*r-g*h*r+g*s*p-e*m*p-u*s*f+e*h*f)*S,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*S,t[7]=(a*h*r-u*c*r+u*s*l-e*h*l-a*s*p+e*c*p)*S,t[8]=x*S,t[9]=(g*d*r-u*y*r-g*i*p+e*y*p+u*i*f-e*d*f)*S,t[10]=(a*y*r-g*o*r+g*i*l-e*y*l-a*i*f+e*o*f)*S,t[11]=(u*o*r-a*d*r-u*i*l+e*d*l+a*i*p-e*o*p)*S,t[12]=w*S,t[13]=(u*y*s-g*d*s+g*i*h-e*y*h-u*i*m+e*d*m)*S,t[14]=(g*o*s-a*y*s-g*i*c+e*y*c+a*i*m-e*o*m)*S,t[15]=(a*d*s-u*o*s+u*i*c-e*d*c-a*i*h+e*o*h)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,p=r*u,g=r*d,y=a*u,m=a*d,f=o*d,b=c*l,v=c*u,x=c*d,w=i.x,E=i.y,S=i.z;return s[0]=(1-(y+f))*w,s[1]=(p+x)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(h+f))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+v)*S,s[9]=(m-b)*S,s[10]=(1-(h+y))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,u=1/a,d=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=yi){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),h=(i+s)/(i-s),p,g;if(o===yi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=yi){let c=this.elements,l=1/(e-t),u=1/(i-s),d=1/(a-r),h=(e+t)*l,p=(i+s)*u,g,y;if(o===yi)g=(a+r)*d,y=-2*d;else if(o===Yo)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ls=new P,Hn=new qt,e0=new P(0,0,0),n0=new P(1,1,1),Ui=new P,go=new P,_n=new P,Pu=new qt,Iu=new hn,un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i0=0,Lu=new P,Ds=new hn,ui=new qt,yo=new P,Sr=new P,s0=new P,r0=new hn,Du=new P(1,0,0),Uu=new P(0,1,0),Nu=new P(0,0,1),zu={type:"added"},o0={type:"removed"},Us={type:"childadded",child:null},lc={type:"childremoved",child:null},Ke=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new un,i=new hn,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yo.copy(t):yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Sr,yo,this.up):ui.lookAt(yo,Sr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(ui),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,r0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new P(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new P,di=new P,hc=new P,fi=new P,Ns=new P,zs=new P,Fu=new P,uc=new P,dc=new P,fc=new P,pc=new me,mc=new me,gc=new me,Oi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),di.subVectors(i,e),hc.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(di),c=kn.dot(hc),l=di.dot(di),u=di.dot(hc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,i),gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),di.subVectors(t,e),kn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),kn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,i),zs.subVectors(r,i),uc.subVectors(t,i);let c=Ns.dot(uc),l=zs.dot(uc);if(c<=0&&l<=0)return e.copy(i);dc.subVectors(t,s);let u=Ns.dot(dc),d=zs.dot(dc);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(Ns,a);fc.subVectors(t,r);let p=Ns.dot(fc),g=zs.dot(fc);if(g>=0&&p<=g)return e.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(zs,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Fu.subVectors(r,s),o=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(Fu,o);let f=1/(m+y+h);return a=y*f,o=h*f,e.copy(i).addScaledVector(Ns,a).addScaledVector(zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},xo={h:0,s:0,l:0};function yc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Yp(t,1),e=sn(e,0,1),i=sn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yc(a,r,t+1/3),this.g=yc(a,r,t),this.b=yc(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ee.fromWorkingColorSpace(nn.copy(this),t),Math.round(sn(nn.r*255,0,255))*65536+Math.round(sn(nn.g*255,0,255))*256+Math.round(sn(nn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Pe){ee.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(xo);let i=tc(Ni.h,xo.h,e),s=tc(Ni.s,xo.s,e),r=tc(Ni.l,xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ot;ot.NAMES=Od;var a0=0,Gn=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ki(),this.name="",this.blending=In,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==In&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==Nc&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ge=class extends Gn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new P,_o=new _t,Wt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}};var jo=class extends Wt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qo=class extends Wt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Wt{constructor(t,e,i){super(new Float32Array(t),e,i)}},c0=0,Cn=new qt,xc=new Ke,Fs=new P,vn=new Mi,wr=new Mi,Ye=new P,_e=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?Qo:jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(vn.min,wr.min),vn.expandByPoint(Ye),Ye.addVectors(vn.max,wr.max),vn.expandByPoint(Ye)):(vn.expandByPoint(wr.min),vn.expandByPoint(wr.max))}vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ye.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(t,l),Ye.add(Fs)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new P,c[C]=new P;let l=new P,u=new P,d=new P,h=new _t,p=new _t,g=new _t,y=new P,m=new P;function f(C,M,_){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,_),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),u.sub(l),d.sub(l),p.sub(h),g.sub(h);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(T),o[C].add(y),o[M].add(y),o[_].add(y),c[C].add(m),c[M].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,M=b.length;C<M;++C){let _=b[C],T=_.start,L=_.count;for(let I=T,U=T+L;I<U;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new P,x=new P,w=new P,E=new P;function S(C){w.fromBufferAttribute(s,C),E.copy(w);let M=o[C];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(E,M);let T=x.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,T)}for(let C=0,M=b.length;C<M;++C){let _=b[C],T=_.start,L=_.count;for(let I=T,U=T+L;I<U;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,d=new P;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new Wt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=t(h,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new qt,ss=new Br,vo=new bi,Bu=new P,Mo=new P,bo=new P,Eo=new P,_c=new P,So=new P,Hu=new P,wo=new P,ft=class extends Ke{constructor(t=new _e,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(_c.fromBufferAttribute(d,t),a?So.addScaledVector(_c,u):So.addScaledVector(_c.sub(e),u))}e.add(So)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(vo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(vo,Bu)===null||ss.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Ou),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,w=v;x<w;x+=3){let E=o.getX(x),S=o.getX(x+1),C=o.getX(x+2);s=To(this,f,t,i,l,u,d,E,S,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let b=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=To(this,a,t,i,l,u,d,b,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,w=v;x<w;x+=3){let E=x,S=x+1,C=x+2;s=To(this,f,t,i,l,u,d,E,S,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let b=m,v=m+1,x=m+2;s=To(this,a,t,i,l,u,d,b,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function l0(n,t,e,i,s,r,a,o){let c;if(t.side===Je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Vi,o),c===null)return null;wo.copy(o),wo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(wo);return l<e.near||l>e.far?null:{distance:l,point:wo.clone(),object:n}}function To(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Mo),n.getVertexPosition(c,bo),n.getVertexPosition(l,Eo);let u=l0(n,t,e,i,Mo,bo,Eo,Hu);if(u){let d=new P;Oi.getBarycoord(Hu,Mo,bo,Eo,d),s&&(u.uv=Oi.getInterpolatedAttribute(s,o,c,l,d,new _t)),r&&(u.uv1=Oi.getInterpolatedAttribute(r,o,c,l,d,new _t)),a&&(u.normal=Oi.getInterpolatedAttribute(a,o,c,l,d,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};Oi.getNormal(Mo,bo,Eo,h.normal),u.face=h,u.barycoord=d}return u}var Ie=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function g(y,m,f,b,v,x,w,E,S,C,M){let _=x/S,T=w/C,L=x/2,I=w/2,U=E/2,k=S+1,N=C+1,W=0,z=0,Q=new P;for(let et=0;et<N;et++){let pt=et*T-I;for(let Dt=0;Dt<k;Dt++){let Yt=Dt*_-L;Q[y]=Yt*b,Q[m]=pt*v,Q[f]=U,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[f]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Dt/S),d.push(1-et/C),W+=1}}for(let et=0;et<C;et++)for(let pt=0;pt<S;pt++){let Dt=h+pt+k*et,Yt=h+pt+k*(et+1),K=h+(pt+1)+k*(et+1),nt=h+(pt+1)+k*et;c.push(Dt,Yt,nt),c.push(Yt,K,nt),z+=6}o.addGroup(p,z,M),p+=z,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function h0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var u0={clone:er,merge:ln},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Gn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=h0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ta=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new P,ku=new _t,Vu=new _t,rn=class extends ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Vu),e.subVectors(Vu,ku)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Bs=1,Sl=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new rn(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new rn(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new rn(Os,Bs,t,e);o.layers=this.layers,this.add(o);let c=new rn(Os,Bs,t,e);c.layers=this.layers,this.add(c);let l=new rn(Os,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ea=class extends gn{constructor(t,e,i,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wl=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Bi});r.uniforms.tEquirect.value=e;let a=new ft(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Pn),new Sl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},vc=new P,p0=new P,m0=new kt,mi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vc.subVectors(i,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||m0.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new bi,Ao=new P,Hr=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],b=s[13],v=s[14],x=s[15];if(i[0].setComponents(c-r,h-l,m-p,x-f).normalize(),i[1].setComponents(c+r,h+l,m+p,x+f).normalize(),i[2].setComponents(c+a,h+u,m+g,x+b).normalize(),i[3].setComponents(c-a,h-u,m-g,x-b).normalize(),i[4].setComponents(c-o,h-d,m-y,x-v).normalize(),e===yi)i[5].setComponents(c+o,h+d,m+y,x+v).normalize();else if(e===Yo)i[5].setComponents(o,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g0(n){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ae=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let b=f*h-a;for(let v=0;v<l;v++){let x=v*d-r;g.push(x,-b,0),y.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){let v=b+l*f,x=b+l*(f+1),w=b+1+l*(f+1),E=b+1+l*f;p.push(v,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:y0,alphahash_pars_fragment:x0,alphamap_fragment:_0,alphamap_pars_fragment:v0,alphatest_fragment:M0,alphatest_pars_fragment:b0,aomap_fragment:E0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:z0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:H0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:V0,displacementmap_pars_vertex:G0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:K0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:$0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:lm,envmap_vertex:Q0,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:cm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:ym,lights_fragment_end:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:bm,map_fragment:Em,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:zm,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Km,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:cg,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:yg,backgroundCube_vert:xg,backgroundCube_frag:_g,cube_vert:vg,cube_frag:Mg,depth_vert:bg,depth_frag:Eg,distanceRGBA_vert:Sg,distanceRGBA_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:zg,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:Hg,meshphysical_frag:kg,meshtoon_vert:Vg,meshtoon_frag:Gg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Kg,sprite_frag:Zg},at={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},$n={basic:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ot(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ln([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ln([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ln([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ln([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ln([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ln([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ln([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ln([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ln([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ln([at.lights,at.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Ro={r:0,b:0,g:0},os=new un,Jg=new qt;function $g(n,t,e,i,s,r,a){let o=new ot(0),c=r===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function y(b){let v=!1,x=g(b);x===null?f(o,c):x&&x.isColor&&(f(x,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===va)?(u===void 0&&(u=new ft(new Ie(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:er($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),os.copy(v.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(os)),u.material.toneMapped=ee.getTransfer(x.colorSpace)!==fe,(d!==x||h!==x.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ft(new ae(2,2),new $e({name:"BackgroundMaterial",uniforms:er($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,v){b.getRGB(Ro,Bd(n)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:y,addToRenderList:m}}function jg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(_,T,L,I,U){let k=!1,N=d(I,L,T);r!==N&&(r=N,l(r.object)),k=p(_,I,L,U),k&&g(_,I,L,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(_,T,L,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,T,L){let I=L.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let k=U[T.id];k===void 0&&(k={},U[T.id]=k);let N=k[I];return N===void 0&&(N=h(c()),k[I]=N),N}function h(_){let T=[],L=[],I=[];for(let U=0;U<e;U++)T[U]=0,L[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function p(_,T,L,I){let U=r.attributes,k=T.attributes,N=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let et=U[z],pt=k[z];if(pt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),et===void 0||et.attribute!==pt||pt&&et.data!==pt.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(_,T,L,I){let U={},k=T.attributes,N=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let et=k[z];et===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));let pt={};pt.attribute=et,et&&et.data&&(pt.data=et.data),U[z]=pt,N++}r.attributes=U,r.attributesNum=N,r.index=I}function y(){let _=r.newAttributes;for(let T=0,L=_.length;T<L;T++)_[T]=0}function m(_){f(_,0)}function f(_,T){let L=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;L[_]=1,I[_]===0&&(n.enableVertexAttribArray(_),I[_]=1),U[_]!==T&&(n.vertexAttribDivisor(_,T),U[_]=T)}function b(){let _=r.newAttributes,T=r.enabledAttributes;for(let L=0,I=T.length;L<I;L++)T[L]!==_[L]&&(n.disableVertexAttribArray(L),T[L]=0)}function v(_,T,L,I,U,k,N){N===!0?n.vertexAttribIPointer(_,T,L,U,k):n.vertexAttribPointer(_,T,L,I,U,k)}function x(_,T,L,I){y();let U=I.attributes,k=L.getAttributes(),N=T.defaultAttributeValues;for(let W in k){let z=k[W];if(z.location>=0){let Q=U[W];if(Q===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let et=Q.normalized,pt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let Yt=Dt.buffer,K=Dt.type,nt=Dt.bytesPerElement,gt=K===n.INT||K===n.UNSIGNED_INT||Q.gpuType===lh;if(Q.isInterleavedBufferAttribute){let rt=Q.data,Rt=rt.stride,Ut=Q.offset;if(rt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<z.locationSize;Ot++)f(z.location+Ot,rt.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<z.locationSize;Ot++)m(z.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let Ot=0;Ot<z.locationSize;Ot++)v(z.location+Ot,pt/z.locationSize,K,et,Rt*nt,(Ut+pt/z.locationSize*Ot)*nt,gt)}else{if(Q.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)f(z.location+rt,Q.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let rt=0;rt<z.locationSize;rt++)v(z.location+rt,pt/z.locationSize,K,et,pt*nt,pt/z.locationSize*rt*nt,gt)}}else if(N!==void 0){let et=N[W];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(z.location,et);break;case 3:n.vertexAttrib3fv(z.location,et);break;case 4:n.vertexAttrib4fv(z.location,et);break;default:n.vertexAttrib1fv(z.location,et)}}}}b()}function w(){C();for(let _ in i){let T=i[_];for(let L in T){let I=T[L];for(let U in I)u(I[U].object),delete I[U];delete T[L]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let T=i[_.id];for(let L in T){let I=T[L];for(let U in I)u(I[U].object),delete I[U];delete T[L]}delete i[_.id]}function S(_){for(let T in i){let L=i[T];if(L[_.id]===void 0)continue;let I=L[_.id];for(let U in I)u(I[U].object),delete I[U];delete L[_.id]}}function C(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Qg(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),e.update(u,i,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,i,1)}function c(l,u,d,h){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ty(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Vn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let C=S===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==_i&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ti&&!C)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:w,maxSamples:E}}function ey(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mi,o=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:i,v=b*4,x=f.clippingState||null;c.value=x,x=u(g,h,v,p);for(let w=0;w!==v;++w)x[w]=e[w];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==y;++v,x+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function ny(n){let t=new WeakMap;function e(a,o){return o===Gc?a.mapping=$s:o===Wc&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Gc||o===Wc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new wl(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var na=class extends ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,Gu=[.125,.215,.35,.446,.526,.582],hs=20,Mc=new na,Wu=new ot,bc=null,Ec=0,Sc=0,wc=!1,cs=(1+Math.sqrt(5))/2,Hs=1/cs,Xu=[new P(-cs,Hs,0),new P(cs,Hs,0),new P(-Hs,0,cs),new P(Hs,0,cs),new P(0,cs,-Hs),new P(0,cs,Hs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ia=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,Ec,Sc),this._renderer.xr.enabled=wc,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Xr,format:Vn,colorSpace:or,depthBuffer:!1},s=qu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iy(r)),this._blurMaterial=sy(r,t,e)}return s}_compileMaterial(t){let e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,i,s){let o=new rn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Wu),u.toneMapping=Hi,u.autoClear=!1;let p=new ge({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new ft(new Ie,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Wu),y=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):b===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;Co(s,b*v,f>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===$s||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Co(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Mc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xu[(s-r-1)%Xu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ft(this._lodPlanes[s],l),h=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hs-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let f=[],b=0;for(let S=0;S<hs;++S){let C=S/y,M=Math.exp(-C*C/2);f.push(M),S===0?b+=M:S<m&&(b+=2*M)}for(let S=0;S<f.length;S++)f[S]=f[S]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-i;let x=this._sizeLods[s],w=3*x*(s>v-qs?s-v+qs:0),E=4*(this._cubeSize-x);Co(e,w,E,3*x,2*x),c.setRenderTarget(e),c.render(d,Mc)}};function iy(n){let t=[],e=[],i=[],s=n,r=n-qs+1+Gu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-qs?c=Gu[a-n+qs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,y=3,m=2,f=1,b=new Float32Array(y*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let E=0;E<p;E++){let S=E%3*2/3-1,C=E>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];b.set(M,y*g*E),v.set(h,m*g*E);let _=[E,E,E,E,E,E];x.set(_,f*g*E)}let w=new _e;w.setAttribute("position",new Wt(b,y)),w.setAttribute("uv",new Wt(v,m)),w.setAttribute("faceIndex",new Wt(x,f)),t.push(w),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qu(n,t,e){let i=new vi(n,t,e);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sy(n,t,e){let i=new Float32Array(hs),s=new P(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Yu(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ku(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function ry(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Gc||c===Wc,u=c===$s||c===js;if(l||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new ia(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new ia(n)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function oy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ay(n,t,e,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let y=h.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)t.remove(y[m])}h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)t.update(h[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,f=y.length;m<f;m++)t.update(y[m],n.ARRAY_BUFFER)}}function l(d){let h=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let b=p.array;y=p.version;for(let v=0,x=b.length;v<x;v+=3){let w=b[v+0],E=b[v+1],S=b[v+2];h.push(w,E,E,S,S,w)}}else if(g!==void 0){let b=g.array;y=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){let w=v+0,E=v+1,S=v+2;h.push(w,E,E,S,S,w)}}else return;let m=new(Fd(h)?Qo:jo)(h,1);m.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function cy(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,p){n.drawElements(i,p,r,h*a),e.update(p,i,1)}function l(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*a,g),e.update(p,i,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(h,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,y,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*y[b];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ly(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hy(n,t,e){let i=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let M=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=o.attributes.position.count*v,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*w*4*d),S=new Jo(E,x,w,d);S.type=ti,S.needsUpdate=!0;let C=v*4;for(let _=0;_<d;_++){let T=m[_],L=f[_],I=b[_],U=x*w*4*_;for(let k=0;k<T.count;k++){let N=k*C;p===!0&&(s.fromBufferAttribute(T,k),E[U+N+0]=s.x,E[U+N+1]=s.y,E[U+N+2]=s.z,E[U+N+3]=0),g===!0&&(s.fromBufferAttribute(L,k),E[U+N+4]=s.x,E[U+N+5]=s.y,E[U+N+6]=s.z,E[U+N+7]=0),y===!0&&(s.fromBufferAttribute(I,k),E[U+N+8]=s.x,E[U+N+9]=s.y,E[U+N+10]=s.z,E[U+N+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new _t(x,w)},i.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function uy(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var sa=class extends gn{constructor(t,e,i,s,r,a,o,c,l,u=Ys){if(u!==Ys&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ys&&(i=us),i===void 0&&u===tr&&(i=Qs),super(null,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kd=new gn,Zu=new sa(1,1),Vd=new Jo,Gd=new El,Wd=new ea,Ju=[],$u=[],ju=new Float32Array(16),Qu=new Float32Array(9),td=new Float32Array(4);function ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ba(n,t){let e=$u[t];e===void 0&&(e=new Int32Array(t),$u[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Ge(e,i)}}function yy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Qu.set(i),n.uniformMatrix3fv(this.addr,!1,Qu),Ge(e,i)}}function xy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;ju.set(i),n.uniformMatrix4fv(this.addr,!1,ju),Ge(e,i)}}function _y(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function Ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zu.compareFunction=zd,r=Zu):r=kd,e.setTexture2D(t||r,s)}function Ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gd,s)}function Cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wd,s)}function Py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vd,s)}function Iy(n){switch(n){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return yy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return vy;case 35668:case 35672:return My;case 35669:case 35673:return by;case 5125:return Ey;case 36294:return Sy;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(n,t){n.uniform1fv(this.addr,t)}function Dy(n,t){let e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function Uy(n,t){let e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function Ny(n,t){let e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function zy(n,t){let e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fy(n,t){let e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Oy(n,t){let e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function By(n,t){n.uniform1iv(this.addr,t)}function Hy(n,t){n.uniform2iv(this.addr,t)}function ky(n,t){n.uniform3iv(this.addr,t)}function Vy(n,t){n.uniform4iv(this.addr,t)}function Gy(n,t){n.uniform1uiv(this.addr,t)}function Wy(n,t){n.uniform2uiv(this.addr,t)}function Xy(n,t){n.uniform3uiv(this.addr,t)}function qy(n,t){n.uniform4uiv(this.addr,t)}function Yy(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||kd,r[a])}function Ky(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gd,r[a])}function Zy(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wd,r[a])}function Jy(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vd,r[a])}function $y(n){switch(n){case 5126:return Ly;case 35664:return Dy;case 35665:return Uy;case 35666:return Ny;case 35674:return zy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return Hy;case 35668:case 35672:return ky;case 35669:case 35673:return Vy;case 5125:return Gy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}var Tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},Al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$y(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function ed(n,t){n.seq.push(t),n.map[t.id]=t}function jy(n,t,e){let i=n.name,s=i.length;for(Tc.lastIndex=0;;){let r=Tc.exec(i),a=Tc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ed(e,l===void 0?new Tl(o,n,t):new Al(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Rl(o),ed(e,d)),e=d}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);jy(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function nd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qy=37297,tx=0;function ex(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var id=new kt;function nx(n){ee._getMatrix(id,ee.workingColorSpace,n);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Ma:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ex(n.getShaderSource(t),a)}else return s}function ix(n,t){let e=nx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sx(n,t){let e;switch(t){case Pp:e="Linear";break;case Ip:e="Reinhard";break;case Lp:e="Cineon";break;case ch:e="ACESFilmic";break;case Up:e="AgX";break;case Np:e="Neutral";break;case Dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new P;function rx(){ee.getLuminanceCoefficients(Po);let n=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function ax(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ur(n){return n!==""}function rd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function od(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(n){return n.replace(lx,ux)}var hx=new Map;function ux(n,t){let e=Gt[t];if(e===void 0){let i=hx.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(dx,fx)}function fx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function px(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case js:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function yx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Cp:t="ENVMAP_BLENDING_ADD";break}return t}function xx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _x(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=px(e),l=mx(e),u=gx(e),d=yx(e),h=xx(e),p=ox(e),g=ax(r),y=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),f.length>0&&(f+=`
`)):(m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),f=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),a=Cl(a),a=rd(a,e),a=od(a,e),o=Cl(o),o=rd(o,e),o=od(o,e),a=ad(a),o=ad(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=b+m+a,x=b+f+o,w=nd(s,s.VERTEX_SHADER,v),E=nd(s,s.FRAGMENT_SHADER,x);s.attachShader(y,w),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(T){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(y).trim(),I=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(E).trim(),k=!0,N=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,w,E);else{let W=sd(s,w,"vertex"),z=sd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+W+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||U==="")&&(N=!1);N&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:f}})}s.deleteShader(w),s.deleteShader(E),C=new Zs(s,y),M=cx(s,y)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Qy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=E,this}var vx=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Il(t),e.set(t,i)),i}},Il=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};function Mx(n,t,e,i,s,r,a){let o=new $o,c=new Pl,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,T,L,I){let U=L.fog,k=I.geometry,N=M.isMeshStandardMaterial?L.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),z=W&&W.mapping===va?W.image.height:null,Q=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pt=et!==void 0?et.length:0,Dt=0;k.morphAttributes.position!==void 0&&(Dt=1),k.morphAttributes.normal!==void 0&&(Dt=2),k.morphAttributes.color!==void 0&&(Dt=3);let Yt,K,nt,gt;if(Q){let ue=$n[Q];Yt=ue.vertexShader,K=ue.fragmentShader}else Yt=M.vertexShader,K=M.fragmentShader,c.update(M),nt=c.getVertexShaderID(M),gt=c.getFragmentShaderID(M);let rt=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Ot=I.isBatchedMesh===!0,Se=!!M.map,Qt=!!M.matcap,ze=!!W,H=!!M.aoMap,An=!!M.lightMap,Jt=!!M.bumpMap,$t=!!M.normalMap,Pt=!!M.displacementMap,we=!!M.emissiveMap,Ct=!!M.metalnessMap,D=!!M.roughnessMap,A=M.anisotropy>0,G=M.clearcoat>0,J=M.dispersion>0,tt=M.iridescence>0,Z=M.sheen>0,St=M.transmission>0,lt=A&&!!M.anisotropyMap,mt=G&&!!M.clearcoatMap,te=G&&!!M.clearcoatNormalMap,it=G&&!!M.clearcoatRoughnessMap,yt=tt&&!!M.iridescenceMap,It=tt&&!!M.iridescenceThicknessMap,Nt=Z&&!!M.sheenColorMap,xt=Z&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Vt=!!M.specularColorMap,Me=!!M.specularIntensityMap,F=St&&!!M.transmissionMap,ct=St&&!!M.thicknessMap,Y=!!M.gradientMap,$=!!M.alphaMap,dt=M.alphaTest>0,ht=!!M.alphaHash,Bt=!!M.extensions,Ue=Hi;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let tn={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:K,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:or,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:Qt,envMap:ze,envMapMode:ze&&W.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:An,bumpMap:Jt,normalMap:$t,displacementMap:h&&Pt,emissiveMap:we,normalMapObjectSpace:$t&&M.normalMapType===Bp,normalMapTangentSpace:$t&&M.normalMapType===gh,metalnessMap:Ct,roughnessMap:D,anisotropy:A,anisotropyMap:lt,clearcoat:G,clearcoatMap:mt,clearcoatNormalMap:te,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:yt,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:Nt,sheenRoughnessMap:xt,specularMap:jt,specularColorMap:Vt,specularIntensityMap:Me,transmission:St,transmissionMap:F,thicknessMap:ct,gradientMap:Y,opaque:M.transparent===!1&&M.blending===In&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:dt,alphaHash:ht,combine:M.combine,mapUv:Se&&y(M.map.channel),aoMapUv:H&&y(M.aoMap.channel),lightMapUv:An&&y(M.lightMap.channel),bumpMapUv:Jt&&y(M.bumpMap.channel),normalMapUv:$t&&y(M.normalMap.channel),displacementMapUv:Pt&&y(M.displacementMap.channel),emissiveMapUv:we&&y(M.emissiveMap.channel),metalnessMapUv:Ct&&y(M.metalnessMap.channel),roughnessMapUv:D&&y(M.roughnessMap.channel),anisotropyMapUv:lt&&y(M.anisotropyMap.channel),clearcoatMapUv:mt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&y(M.sheenRoughnessMap.channel),specularMapUv:jt&&y(M.specularMap.channel),specularColorMapUv:Vt&&y(M.specularColorMap.channel),specularIntensityMapUv:Me&&y(M.specularIntensityMap.channel),transmissionMapUv:F&&y(M.transmissionMap.channel),thicknessMapUv:ct&&y(M.thicknessMap.channel),alphaMapUv:$&&y(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&($t||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Se||$),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Dt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:we&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(b(_,M),v(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=g[M.type],T;if(_){let L=$n[_];T=u0.clone(L.uniforms)}else T=M.uniforms;return T}function w(M,_){let T;for(let L=0,I=u.length;L<I;L++){let U=u[L];if(U.cacheKey===_){T=U,++T.usedTimes;break}}return T===void 0&&(T=new _x(n,_,M,r),u.push(T)),T}function E(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function S(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:w,releaseProgram:E,releaseShaderCache:S,programs:u,dispose:C}}function bx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ld(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,h,p,g,y,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),t++,f}function o(d,h,p,g,y,m){let f=a(d,h,p,g,y,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,h,p,g,y,m){let f=a(d,h,p,g,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,h){e.length>1&&e.sort(d||Ex),i.length>1&&i.sort(h||ld),s.length>1&&s.sort(h||ld)}function u(){for(let d=t,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Sx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hd,n.set(i,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function wx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ot};break;case"SpotLight":e={position:new P,direction:new P,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Tx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ax=0;function Rx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cx(n){let t=new wx,e=Tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new qt,a=new qt;function o(l){let u=0,d=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,b=0,v=0,x=0,w=0,E=0,S=0;l.sort(Rx);for(let M=0,_=l.length;M<_;M++){let T=l[M],L=T.color,I=T.intensity,U=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=L.r*I,d+=L.g*I,h+=L.b*I;else if(T.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(T.sh.coefficients[N],I);S++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,z=e.get(T);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=T.shadow.matrix,b++}i.directional[p]=N,p++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(L).multiplyScalar(I),N.distance=U,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,i.spot[y]=N;let W=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,W.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[y]=W.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=k,x++}y++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(L).multiplyScalar(I),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=N,m++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let W=T.shadow,z=e.get(T);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=T.shadow.matrix,v++}i.point[g]=N,g++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(I),N.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[f]=N,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=S,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=S,i.version=Ax++)}function c(l,u){let d=0,h=0,p=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let v=l[f];if(v.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:i}}function ud(n){let t=new Cx(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Px(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ud(n),t.set(s,[o])):r>=a.length?(o=new ud(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ll=class extends Gn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Gn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Dx(n,t,e){let i=new Hr,s=new _t,r=new _t,a=new me,o=new Ll({depthPacking:Op}),c=new Dl,l={},u=e.maxTextureSize,d={[Vi]:Je,[Je]:Vi,[Kt]:Kt},h=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Ix,fragmentShader:Lx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let f=this.type;this.render=function(E,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Bi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=f!==pi&&this.type===pi,U=f===pi&&this.type!==pi;for(let k=0,N=E.length;k<N;k++){let W=E[k],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||I===!0||U===!0){let pt=this.type!==pi?{minFilter:Mn,magFilter:Mn}:{};z.map!==null&&z.map.dispose(),z.map=new vi(s.x,s.y,pt),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let et=z.getViewportCount();for(let pt=0;pt<et;pt++){let Dt=z.getViewport(pt);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),L.viewport(a),z.updateMatrices(W,pt),i=z.getFrustum(),x(S,C,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===pi&&b(z,C),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,_,T)};function b(E,S){let C=t.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vi(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(S,null,C,h,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(S,null,C,p,y,null)}function v(E,S,C,M){let _=null,T=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)_=T;else if(_=C.isPointLight===!0?c:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=_.uuid,I=S.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let k=U[I];k===void 0&&(k=_.clone(),U[I]=k,S.addEventListener("dispose",w)),_=k}if(_.visible=S.visible,_.wireframe=S.wireframe,M===pi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:d[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=C}return _}function x(E,S,C,M,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let I=t.update(E),U=E.material;if(Array.isArray(U)){let k=I.groups;for(let N=0,W=k.length;N<W;N++){let z=k[N],Q=U[z.materialIndex];if(Q&&Q.visible){let et=v(E,Q,M,_);E.onBeforeShadow(n,E,S,C,I,et,z),n.renderBufferDirect(C,null,I,et,E,z),E.onAfterShadow(n,E,S,C,I,et,z)}}}else if(U.visible){let k=v(E,U,M,_);E.onBeforeShadow(n,E,S,C,I,k,null),n.renderBufferDirect(C,null,I,k,E,null),E.onAfterShadow(n,E,S,C,I,k,null)}}let L=E.children;for(let I=0,U=L.length;I<U;I++)x(L[I],S,C,M,_)}function w(E){E.target.removeEventListener("dispose",w);for(let C in l){let M=l[C],_=E.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Ux={[zc]:Fc,[Oc]:kc,[Bc]:Vc,[Js]:Hc,[Fc]:zc,[kc]:Oc,[Vc]:Bc,[Hc]:Js};function Nx(n,t){function e(){let F=!1,ct=new me,Y=null,$=new me(0,0,0,0);return{setMask:function(dt){Y!==dt&&!F&&(n.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){F=dt},setClear:function(dt,ht,Bt,Ue,tn){tn===!0&&(dt*=Ue,ht*=Ue,Bt*=Ue),ct.set(dt,ht,Bt,Ue),$.equals(ct)===!1&&(n.clearColor(dt,ht,Bt,Ue),$.copy(ct))},reset:function(){F=!1,Y=null,$.set(-1,0,0,0)}}}function i(){let F=!1,ct=!1,Y=null,$=null,dt=null;return{setReversed:function(ht){if(ct!==ht){let Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Ue=dt;dt=null,this.setClear(Ue)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?rt(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!F&&(n.depthMask(ht),Y=ht)},setFunc:function(ht){if(ct&&(ht=Ux[ht]),$!==ht){switch(ht){case zc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case Oc:n.depthFunc(n.LESS);break;case Js:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case Hc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=ht}},setLocked:function(ht){F=ht},setClear:function(ht){dt!==ht&&(ct&&(ht=1-ht),n.clearDepth(ht),dt=ht)},reset:function(){F=!1,Y=null,$=null,dt=null,ct=!1}}}function s(){let F=!1,ct=null,Y=null,$=null,dt=null,ht=null,Bt=null,Ue=null,tn=null;return{setTest:function(ue){F||(ue?rt(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ue){ct!==ue&&!F&&(n.stencilMask(ue),ct=ue)},setFunc:function(ue,Fn,ai){(Y!==ue||$!==Fn||dt!==ai)&&(n.stencilFunc(ue,Fn,ai),Y=ue,$=Fn,dt=ai)},setOp:function(ue,Fn,ai){(ht!==ue||Bt!==Fn||Ue!==ai)&&(n.stencilOp(ue,Fn,ai),ht=ue,Bt=Fn,Ue=ai)},setLocked:function(ue){F=ue},setClear:function(ue){tn!==ue&&(n.clearStencil(ue),tn=ue)},reset:function(){F=!1,ct=null,Y=null,$=null,dt=null,ht=null,Bt=null,Ue=null,tn=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,b=null,v=null,x=null,w=null,E=null,S=new ot(0,0,0),C=0,M=!1,_=null,T=null,L=null,I=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=W>=2);let Q=null,et={},pt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),Yt=new me().fromArray(pt),K=new me().fromArray(Dt);function nt(F,ct,Y,$){let dt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(F,ht),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Y;Bt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ct+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ht}let gt={};gt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Js),Jt(!1),$t(mu),rt(n.CULL_FACE),H(Bi);function rt(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Rt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ut(F,ct){return d[F]!==ct?(n.bindFramebuffer(F,ct),d[F]=ct,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ct),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ot(F,ct){let Y=p,$=!1;if(F){Y=h.get(ct),Y===void 0&&(Y=[],h.set(ct,Y));let dt=F.textures;if(Y.length!==dt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Bt=dt.length;ht<Bt;ht++)Y[ht]=n.COLOR_ATTACHMENT0+ht;Y.length=dt.length,$=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,$=!0);$&&n.drawBuffers(Y)}function Se(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let Qt={[ls]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};Qt[fp]=n.MIN,Qt[pp]=n.MAX;let ze={[mp]:n.ZERO,[gp]:n.ONE,[yp]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Ep]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[_p]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[Nc]:n.ONE_MINUS_SRC_ALPHA,[bp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Tp]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function H(F,ct,Y,$,dt,ht,Bt,Ue,tn,ue){if(F===Bi){y===!0&&(Rt(n.BLEND),y=!1);return}if(y===!1&&(rt(n.BLEND),y=!0),F!==hp){if(F!==m||ue!==M){if((f!==ls||x!==ls)&&(n.blendEquation(n.FUNC_ADD),f=ls,x=ls),ue)switch(F){case In:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oe:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case In:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oe:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,v=null,w=null,E=null,S.set(0,0,0),C=0,m=F,M=ue}return}dt=dt||ct,ht=ht||Y,Bt=Bt||$,(ct!==f||dt!==x)&&(n.blendEquationSeparate(Qt[ct],Qt[dt]),f=ct,x=dt),(Y!==b||$!==v||ht!==w||Bt!==E)&&(n.blendFuncSeparate(ze[Y],ze[$],ze[ht],ze[Bt]),b=Y,v=$,w=ht,E=Bt),(Ue.equals(S)===!1||tn!==C)&&(n.blendColor(Ue.r,Ue.g,Ue.b,tn),S.copy(Ue),C=tn),m=F,M=!1}function An(F,ct){F.side===Kt?Rt(n.CULL_FACE):rt(n.CULL_FACE);let Y=F.side===Je;ct&&(Y=!Y),Jt(Y),F.blending===In&&F.transparent===!1?H(Bi):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let $=F.stencilWrite;o.setTest($),$&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(F){_!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),_=F)}function $t(F){F!==cp?(rt(n.CULL_FACE),F!==T&&(F===mu?n.cullFace(n.BACK):F===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),T=F}function Pt(F){F!==L&&(N&&n.lineWidth(F),L=F)}function we(F,ct,Y){F?(rt(n.POLYGON_OFFSET_FILL),(I!==ct||U!==Y)&&(n.polygonOffset(ct,Y),I=ct,U=Y)):Rt(n.POLYGON_OFFSET_FILL)}function Ct(F){F?rt(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function D(F){F===void 0&&(F=n.TEXTURE0+k-1),Q!==F&&(n.activeTexture(F),Q=F)}function A(F,ct,Y){Y===void 0&&(Q===null?Y=n.TEXTURE0+k-1:Y=Q);let $=et[Y];$===void 0&&($={type:void 0,texture:void 0},et[Y]=$),($.type!==F||$.texture!==ct)&&(Q!==Y&&(n.activeTexture(Y),Q=Y),n.bindTexture(F,ct||gt[F]),$.type=F,$.texture=ct)}function G(){let F=et[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(F){Yt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Yt.copy(F))}function xt(F){K.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function jt(F,ct){let Y=l.get(ct);Y===void 0&&(Y=new WeakMap,l.set(ct,Y));let $=Y.get(F);$===void 0&&($=n.getUniformBlockIndex(ct,F.name),Y.set(F,$))}function Vt(F,ct){let $=l.get(ct).get(F);c.get(ct)!==$&&(n.uniformBlockBinding(ct,$,F.__bindingPointIndex),c.set(ct,$))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,et={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,b=null,v=null,x=null,w=null,E=null,S=new ot(0,0,0),C=0,M=!1,_=null,T=null,L=null,I=null,U=null,Yt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Rt,bindFramebuffer:Ut,drawBuffers:Ot,useProgram:Se,setBlending:H,setMaterial:An,setFlipSided:Jt,setCullFace:$t,setLineWidth:Pt,setPolygonOffset:we,setScissorTest:Ct,activeTexture:D,bindTexture:A,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:yt,texImage3D:It,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:te,texStorage3D:it,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:Nt,viewport:xt,reset:Me}}function dd(n,t,e,i){let s=zx(i);switch(e){case Pd:return n*t;case Ld:return n*t;case Dd:return n*t*2;case dh:return n*t/s.components*s.byteLength;case fh:return n*t/s.components*s.byteLength;case Ud:return n*t*2/s.components*s.byteLength;case ph:return n*t*2/s.components*s.byteLength;case Id:return n*t*3/s.components*s.byteLength;case Vn:return n*t*4/s.components*s.byteLength;case mh:return n*t*4/s.components*s.byteLength;case ko:case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:case Zc:return Math.max(n,16)*Math.max(t,8)/4;case qc:case Kc:return Math.max(n,8)*Math.max(t,8)/2;case Jc:case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xo:case fl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nd:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gl:case yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zx(n){switch(n){case _i:case Ad:return{byteLength:1,components:1};case Or:case Rd:case Xr:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case us:case lh:case ti:return{byteLength:4,components:1};case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Fx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return p?new OffscreenCanvas(D,A):Ko("canvas")}function y(D,A,G){let J=1,tt=Ct(D);if((tt.width>G||tt.height>G)&&(J=G/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Z=Math.floor(J*tt.width),St=Math.floor(J*tt.height);d===void 0&&(d=g(Z,St));let lt=A?g(Z,St):d;return lt.width=Z,lt.height=St,lt.getContext("2d").drawImage(D,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+St+")."),lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,A,G,J,tt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=A;if(A===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),A===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),A===n.RGBA){let St=tt?Ma:ee.getTransfer(J);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=St===fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(D,A){let G;return D?A===null||A===us||A===Qs?G=n.DEPTH24_STENCIL8:A===ti?G=n.DEPTH32F_STENCIL8:A===Or&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===us||A===Qs?G=n.DEPTH_COMPONENT24:A===ti?G=n.DEPTH_COMPONENT32F:A===Or&&(G=n.DEPTH_COMPONENT16),G}function w(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){let A=D.target;A.removeEventListener("dispose",E),C(A),A.isVideoTexture&&u.delete(A)}function S(D){let A=D.target;A.removeEventListener("dispose",S),_(A)}function C(D){let A=i.get(D);if(A.__webglInit===void 0)return;let G=D.source,J=h.get(G);if(J){let tt=J[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(D),Object.keys(J).length===0&&h.delete(G)}i.remove(D)}function M(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let G=D.source,J=h.get(G);delete J[A.__cacheKey],a.memory.textures--}function _(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let tt=0;tt<A.__webglFramebuffer[J].length;tt++)n.deleteFramebuffer(A.__webglFramebuffer[J][tt]);else n.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)n.deleteFramebuffer(A.__webglFramebuffer[J]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=D.textures;for(let J=0,tt=G.length;J<tt;J++){let Z=i.get(G[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[J])}i.remove(D)}let T=0;function L(){T=0}function I(){let D=T;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function U(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function k(D,A){let G=i.get(D);if(D.isVideoTexture&&Pt(D),D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,D,A);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function N(D,A){let G=i.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function W(D,A){let G=i.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,A);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function z(D,A){let G=i.get(D);if(D.version>0&&G.__version!==D.version){nt(G,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let Q={[ei]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Xc]:n.MIRRORED_REPEAT},et={[Mn]:n.NEAREST,[zp]:n.NEAREST_MIPMAP_NEAREST,[lo]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[$a]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},pt={[Hp]:n.NEVER,[qp]:n.ALWAYS,[kp]:n.LESS,[zd]:n.LEQUAL,[Vp]:n.EQUAL,[Xp]:n.GEQUAL,[Gp]:n.GREATER,[Wp]:n.NOTEQUAL};function Dt(D,A){if(A.type===ti&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Pn||A.magFilter===$a||A.magFilter===lo||A.magFilter===gi||A.minFilter===Pn||A.minFilter===$a||A.minFilter===lo||A.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Q[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Q[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Q[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,et[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,et[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==lo&&A.minFilter!==gi||A.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Yt(D,A){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));let J=A.source,tt=h.get(J);tt===void 0&&(tt={},h.set(J,tt));let Z=U(A);if(Z!==D.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[Z].usedTimes++;let St=tt[D.__cacheKey];St!==void 0&&(tt[D.__cacheKey].usedTimes--,St.usedTimes===0&&M(A)),D.__cacheKey=Z,D.__webglTexture=tt[Z].texture}return G}function K(D,A,G){let J=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=n.TEXTURE_3D);let tt=Yt(D,A),Z=A.source;e.bindTexture(J,D.__webglTexture,n.TEXTURE0+G);let St=i.get(Z);if(Z.version!==St.__version||tt===!0){e.activeTexture(n.TEXTURE0+G);let lt=ee.getPrimaries(ee.workingColorSpace),mt=A.colorSpace===Fi?null:ee.getPrimaries(A.colorSpace),te=A.colorSpace===Fi||lt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let it=y(A.image,!1,s.maxTextureSize);it=we(A,it);let yt=r.convert(A.format,A.colorSpace),It=r.convert(A.type),Nt=v(A.internalFormat,yt,It,A.colorSpace,A.isVideoTexture);Dt(J,A);let xt,jt=A.mipmaps,Vt=A.isVideoTexture!==!0,Me=St.__version===void 0||tt===!0,F=Z.dataReady,ct=w(A,it);if(A.isDepthTexture)Nt=x(A.format===tr,A.type),Me&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,Nt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Nt,it.width,it.height,0,yt,It,null));else if(A.isDataTexture)if(jt.length>0){Vt&&Me&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,$=jt.length;Y<$;Y++)xt=jt[Y],Vt?F&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,xt.width,xt.height,yt,It,xt.data):e.texImage2D(n.TEXTURE_2D,Y,Nt,xt.width,xt.height,0,yt,It,xt.data);A.generateMipmaps=!1}else Vt?(Me&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,it.width,it.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,yt,It,it.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,it.width,it.height,0,yt,It,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Vt&&Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Nt,jt[0].width,jt[0].height,it.depth);for(let Y=0,$=jt.length;Y<$;Y++)if(xt=jt[Y],A.format!==Vn)if(yt!==null)if(Vt){if(F)if(A.layerUpdates.size>0){let dt=dd(xt.width,xt.height,A.format,A.type);for(let ht of A.layerUpdates){let Bt=xt.data.subarray(ht*dt/xt.data.BYTES_PER_ELEMENT,(ht+1)*dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ht,xt.width,xt.height,1,yt,Bt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,yt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Nt,xt.width,xt.height,it.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,xt.width,xt.height,it.depth,yt,It,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Nt,xt.width,xt.height,it.depth,0,yt,It,xt.data)}else{Vt&&Me&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,$=jt.length;Y<$;Y++)xt=jt[Y],A.format!==Vn?yt!==null?Vt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Nt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,xt.width,xt.height,yt,It,xt.data):e.texImage2D(n.TEXTURE_2D,Y,Nt,xt.width,xt.height,0,yt,It,xt.data)}else if(A.isDataArrayTexture)if(Vt){if(Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Nt,it.width,it.height,it.depth),F)if(A.layerUpdates.size>0){let Y=dd(it.width,it.height,A.format,A.type);for(let $ of A.layerUpdates){let dt=it.data.subarray($*Y/it.data.BYTES_PER_ELEMENT,($+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,it.width,it.height,1,yt,It,dt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,It,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,it.width,it.height,it.depth,0,yt,It,it.data);else if(A.isData3DTexture)Vt?(Me&&e.texStorage3D(n.TEXTURE_3D,ct,Nt,it.width,it.height,it.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,It,it.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,it.width,it.height,it.depth,0,yt,It,it.data);else if(A.isFramebufferTexture){if(Me)if(Vt)e.texStorage2D(n.TEXTURE_2D,ct,Nt,it.width,it.height);else{let Y=it.width,$=it.height;for(let dt=0;dt<ct;dt++)e.texImage2D(n.TEXTURE_2D,dt,Nt,Y,$,0,yt,It,null),Y>>=1,$>>=1}}else if(jt.length>0){if(Vt&&Me){let Y=Ct(jt[0]);e.texStorage2D(n.TEXTURE_2D,ct,Nt,Y.width,Y.height)}for(let Y=0,$=jt.length;Y<$;Y++)xt=jt[Y],Vt?F&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,yt,It,xt):e.texImage2D(n.TEXTURE_2D,Y,Nt,yt,It,xt);A.generateMipmaps=!1}else if(Vt){if(Me){let Y=Ct(it);e.texStorage2D(n.TEXTURE_2D,ct,Nt,Y.width,Y.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,It,it)}else e.texImage2D(n.TEXTURE_2D,0,Nt,yt,It,it);m(A)&&f(J),St.__version=Z.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function nt(D,A,G){if(A.image.length!==6)return;let J=Yt(D,A),tt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);let Z=i.get(tt);if(tt.version!==Z.__version||J===!0){e.activeTexture(n.TEXTURE0+G);let St=ee.getPrimaries(ee.workingColorSpace),lt=A.colorSpace===Fi?null:ee.getPrimaries(A.colorSpace),mt=A.colorSpace===Fi||St===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let te=A.isCompressedTexture||A.image[0].isCompressedTexture,it=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let $=0;$<6;$++)!te&&!it?yt[$]=y(A.image[$],!0,s.maxCubemapSize):yt[$]=it?A.image[$].image:A.image[$],yt[$]=we(A,yt[$]);let It=yt[0],Nt=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),jt=v(A.internalFormat,Nt,xt,A.colorSpace),Vt=A.isVideoTexture!==!0,Me=Z.__version===void 0||J===!0,F=tt.dataReady,ct=w(A,It);Dt(n.TEXTURE_CUBE_MAP,A);let Y;if(te){Vt&&Me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,jt,It.width,It.height);for(let $=0;$<6;$++){Y=yt[$].mipmaps;for(let dt=0;dt<Y.length;dt++){let ht=Y[dt];A.format!==Vn?Nt!==null?Vt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ht.width,ht.height,Nt,ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ht.width,ht.height,Nt,xt,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,jt,ht.width,ht.height,0,Nt,xt,ht.data)}}}else{if(Y=A.mipmaps,Vt&&Me){Y.length>0&&ct++;let $=Ct(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,jt,$.width,$.height)}for(let $=0;$<6;$++)if(it){Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,yt[$].width,yt[$].height,Nt,xt,yt[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,yt[$].width,yt[$].height,0,Nt,xt,yt[$].data);for(let dt=0;dt<Y.length;dt++){let Bt=Y[dt].image[$].image;Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Bt.width,Bt.height,Nt,xt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,jt,Bt.width,Bt.height,0,Nt,xt,Bt.data)}}else{Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Nt,xt,yt[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,Nt,xt,yt[$]);for(let dt=0;dt<Y.length;dt++){let ht=Y[dt];Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Nt,xt,ht.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,jt,Nt,xt,ht.image[$])}}}m(A)&&f(n.TEXTURE_CUBE_MAP),Z.__version=tt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function gt(D,A,G,J,tt,Z){let St=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),mt=v(G.internalFormat,St,lt,G.colorSpace),te=i.get(A),it=i.get(G);if(it.__renderTarget=A,!te.__hasExternalTextures){let yt=Math.max(1,A.width>>Z),It=Math.max(1,A.height>>Z);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,mt,yt,It,A.depth,0,St,lt,null):e.texImage2D(tt,Z,mt,yt,It,0,St,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),$t(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,tt,it.__webglTexture,0,Jt(A)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,tt,it.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(D,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let J=A.depthTexture,tt=J&&J.isDepthTexture?J.type:null,Z=x(A.stencilBuffer,tt),St=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Jt(A);$t(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Z,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,D)}else{let J=A.textures;for(let tt=0;tt<J.length;tt++){let Z=J[tt],St=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),mt=v(Z.internalFormat,St,lt,Z.colorSpace),te=Jt(A);G&&$t(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,mt,A.width,A.height):$t(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,mt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,mt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let tt=J.__webglTexture,Z=Jt(A);if(A.depthTexture.format===Ys)$t(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(A.depthTexture.format===tr)$t(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ut(D){let A=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=J}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Rt(A.__webglFramebuffer,D)}else if(G){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=n.createRenderbuffer(),rt(A.__webglDepthbuffer[J],D,!1);else{let tt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),rt(A.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(D,A,G){let J=i.get(D);A!==void 0&&gt(J.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ut(D)}function Se(D){let A=D.texture,G=i.get(D),J=i.get(A);D.addEventListener("dispose",S);let tt=D.textures,Z=D.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=A.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let mt=0;mt<A.mipmaps.length;mt++)G.__webglFramebuffer[lt][mt]=n.createFramebuffer()}else G.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)G.__webglFramebuffer[lt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(St)for(let lt=0,mt=tt.length;lt<mt;lt++){let te=i.get(tt[lt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&$t(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let mt=tt[lt];G.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let te=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),yt=v(mt.internalFormat,te,it,mt.colorSpace,D.isXRRenderTarget===!0),It=Jt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,yt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)gt(G.__webglFramebuffer[lt][mt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else gt(G.__webglFramebuffer[lt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(A)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,mt=tt.length;lt<mt;lt++){let te=tt[lt],it=i.get(te);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Dt(n.TEXTURE_2D,te),gt(G.__webglFramebuffer,D,te,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),m(te)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),Dt(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)gt(G.__webglFramebuffer[mt],D,A,n.COLOR_ATTACHMENT0,lt,mt);else gt(G.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,lt,0);m(A)&&f(lt),e.unbindTexture()}D.depthBuffer&&Ut(D)}function Qt(D){let A=D.textures;for(let G=0,J=A.length;G<J;G++){let tt=A[G];if(m(tt)){let Z=b(D),St=i.get(tt).__webglTexture;e.bindTexture(Z,St),f(Z),e.unbindTexture()}}}let ze=[],H=[];function An(D){if(D.samples>0){if($t(D)===!1){let A=D.textures,G=D.width,J=D.height,tt=n.COLOR_BUFFER_BIT,Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(D),lt=A.length>1;if(lt)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let te=i.get(A[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,tt,n.NEAREST),c===!0&&(ze.length=0,H.length=0,ze.push(n.COLOR_ATTACHMENT0+mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ze.push(Z),H.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let te=i.get(A[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Jt(D){return Math.min(s.maxSamples,D.samples)}function $t(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pt(D){let A=a.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function we(D,A){let G=D.colorSpace,J=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==or&&G!==Fi&&(ee.getTransfer(G)===fe?(J!==Vn||tt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Ot,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=$t}function Ox(n,t){function e(i,s=Fi){let r,a=ee.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return n.BYTE;if(i===Rd)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Xr)return n.HALF_FLOAT;if(i===Pd)return n.ALPHA;if(i===Id)return n.RGB;if(i===Vn)return n.RGBA;if(i===Ld)return n.LUMINANCE;if(i===Dd)return n.LUMINANCE_ALPHA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Ud)return n.RG;if(i===ph)return n.RG_INTEGER;if(i===mh)return n.RGBA_INTEGER;if(i===ko||i===Vo||i===Go||i===Wo)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===Yc||i===Kc||i===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===$c||i===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===$c)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===hl||i===ul||i===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xo||i===fl||i===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xo)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nd||i===ml||i===gl||i===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ul=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $e({vertexShader:Hx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new ae(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null,y=new Nl,m=e.getContextAttributes(),f=null,b=null,v=[],x=[],w=new _t,E=null,S=new rn;S.viewport=new me;let C=new rn;C.viewport=new me;let M=[S,C],_=new Ul,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=v[K];return nt===void 0&&(nt=new Nr,v[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=v[K];return nt===void 0&&(nt=new Nr,v[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=v[K];return nt===void 0&&(nt=new Nr,v[K]=nt),nt.getHandSpace()};function I(K){let nt=x.indexOf(K.inputSource);if(nt===-1)return;let gt=v[nt];gt!==void 0&&(gt.update(K.inputSource,K.frame,l||a),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let K=0;K<v.length;K++){let nt=x[K];nt!==null&&(x[K]=null,v[K].disconnect(nt))}T=null,L=null,y.reset(),t.setRenderTarget(f),p=null,h=null,d=null,s=null,b=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new vi(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,gt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?tr:Ys,gt=m.stencil?Qs:us);let Rt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(Rt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new vi(h.textureWidth,h.textureHeight,{format:Vn,type:_i,depthTexture:new sa(h.textureWidth,h.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(K){for(let nt=0;nt<K.removed.length;nt++){let gt=K.removed[nt],rt=x.indexOf(gt);rt>=0&&(x[rt]=null,v[rt].disconnect(gt))}for(let nt=0;nt<K.added.length;nt++){let gt=K.added[nt],rt=x.indexOf(gt);if(rt===-1){for(let Ut=0;Ut<v.length;Ut++)if(Ut>=x.length){x.push(gt),rt=Ut;break}else if(x[Ut]===null){x[Ut]=gt,rt=Ut;break}if(rt===-1)break}let Rt=v[rt];Rt&&Rt.connect(gt)}}let N=new P,W=new P;function z(K,nt,gt){N.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(gt.matrixWorld);let rt=N.distanceTo(W),Rt=nt.projectionMatrix.elements,Ut=gt.projectionMatrix.elements,Ot=Rt[14]/(Rt[10]-1),Se=Rt[14]/(Rt[10]+1),Qt=(Rt[9]+1)/Rt[5],ze=(Rt[9]-1)/Rt[5],H=(Rt[8]-1)/Rt[0],An=(Ut[8]+1)/Ut[0],Jt=Ot*H,$t=Ot*An,Pt=rt/(-H+An),we=Pt*-H;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(we),K.translateZ(Pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Rt[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Ct=Ot+Pt,D=Se+Pt,A=Jt-we,G=$t+(rt-we),J=Qt*Se/D*Ct,tt=ze*Se/D*Ct;K.projectionMatrix.makePerspective(A,G,J,tt,Ct,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let nt=K.near,gt=K.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(gt=y.depthFar)),_.near=C.near=S.near=nt,_.far=C.far=S.far=gt,(T!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,L=_.far),S.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,_.layers.mask=S.layers.mask|C.layers.mask;let rt=K.parent,Rt=_.cameras;Q(_,rt);for(let Ut=0;Ut<Rt.length;Ut++)Q(Rt[Ut],rt);Rt.length===2?z(_,S,C):_.projectionMatrix.copy(S.projectionMatrix),et(K,_,rt)};function et(K,nt,gt){gt===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let pt=null;function Dt(K,nt){if(u=nt.getViewerPose(l||a),g=nt,u!==null){let gt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let rt=!1;gt.length!==_.cameras.length&&(_.cameras.length=0,rt=!0);for(let Ut=0;Ut<gt.length;Ut++){let Ot=gt[Ut],Se=null;if(p!==null)Se=p.getViewport(Ot);else{let ze=d.getViewSubImage(h,Ot);Se=ze.viewport,Ut===0&&(t.setRenderTargetTextures(b,ze.colorTexture,h.ignoreDepthValues?void 0:ze.depthStencilTexture),t.setRenderTarget(b))}let Qt=M[Ut];Qt===void 0&&(Qt=new rn,Qt.layers.enable(Ut),Qt.viewport=new me,M[Ut]=Qt),Qt.matrix.fromArray(Ot.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ot.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Se.x,Se.y,Se.width,Se.height),Ut===0&&(_.matrix.copy(Qt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),rt===!0&&_.cameras.push(Qt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ut=d.getDepthInformation(gt[0]);Ut&&Ut.isValid&&Ut.texture&&y.init(t,Ut,s.renderState)}}for(let gt=0;gt<v.length;gt++){let rt=x[gt],Rt=v[gt];rt!==null&&Rt!==void 0&&Rt.update(rt,nt,l||a)}pt&&pt(K,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Yt=new Hd;Yt.setAnimationLoop(Dt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}},as=new un,Vx=new qt;function Gx(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Bd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Je&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Je&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),v=b.envMap,x=b.envMapRotation;v&&(m.envMap.value=v,as.copy(x),as.x*=-1,as.y*=-1,as.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(as)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Je&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wx(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let x=v.program;i.uniformBlockBinding(b,x)}function l(b,v){let x=s[b.id];x===void 0&&(g(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",m));let w=v.program;i.updateUBOMapping(b,w);let E=t.render.frame;r[b.id]!==E&&(h(b),r[b.id]=E)}function u(b){let v=d();b.__bindingPointIndex=v;let x=n.createBuffer(),w=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let v=s[b.id],x=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,S=x.length;E<S;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,_=C.length;M<_;M++){let T=C[M];if(p(T,E,M,w)===!0){let L=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],U=0;for(let k=0;k<I.length;k++){let N=I[k],W=y(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+U,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,v,x,w){let E=b.value,S=v+"_"+x;if(w[S]===void 0)return typeof E=="number"||typeof E=="boolean"?w[S]=E:w[S]=E.clone(),!0;{let C=w[S];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return w[S]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(b){let v=b.uniforms,x=0,w=16;for(let S=0,C=v.length;S<C;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,T=M.length;_<T;_++){let L=M[_],I=Array.isArray(L.value)?L.value:[L.value];for(let U=0,k=I.length;U<k;U++){let N=I[U],W=y(N),z=x%w,Q=z%W.boundary,et=z+Q;x+=Q,et!==0&&w-et<W.storage&&(x+=w-et),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=W.storage}}}let E=x%w;return E>0&&(x+=w-E),b.__size=x,b.__cache={},this}function y(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ra=class{constructor(t={}){let{canvas:e=Kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Hi,this.toneMappingExposure=1;let x=this,w=!1,E=0,S=0,C=null,M=-1,_=null,T=new me,L=new me,I=null,U=new ot(0),k=0,N=e.width,W=e.height,z=1,Q=null,et=null,pt=new me(0,0,N,W),Dt=new me(0,0,N,W),Yt=!1,K=new Hr,nt=!1,gt=!1,rt=new qt,Rt=new qt,Ut=new P,Ot=new me,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ze(){return C===null?z:1}let H=i;function An(R,O){return e.getContext(R,O)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),H===null){let O="webgl2";if(H=An(O,R),H===null)throw An(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Jt,$t,Pt,we,Ct,D,A,G,J,tt,Z,St,lt,mt,te,it,yt,It,Nt,xt,jt,Vt,Me,F;function ct(){Jt=new oy(H),Jt.init(),Vt=new Ox(H,Jt),$t=new ty(H,Jt,t,Vt),Pt=new Nx(H,Jt),$t.reverseDepthBuffer&&h&&Pt.buffers.depth.setReversed(!0),we=new ly(H),Ct=new bx,D=new Fx(H,Jt,Pt,Ct,$t,Vt,we),A=new ny(x),G=new ry(x),J=new g0(H),Me=new jg(H,J),tt=new ay(H,J,we,Me),Z=new uy(H,tt,J,we),Nt=new hy(H,$t,D),it=new ey(Ct),St=new Mx(x,A,G,Jt,$t,Me,it),lt=new Gx(x,Ct),mt=new Sx,te=new Px(Jt),It=new $g(x,A,G,Pt,Z,p,c),yt=new Dx(x,Z,$t),F=new Wx(H,we,$t,Pt),xt=new Qg(H,Jt,we),jt=new cy(H,Jt,we),we.programs=St.programs,x.capabilities=$t,x.extensions=Jt,x.properties=Ct,x.renderLists=mt,x.shadowMap=yt,x.state=Pt,x.info=we}ct();let Y=new zl(x,H);this.xr=Y,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(N,W,!1))},this.getSize=function(R){return R.set(N,W)},this.setSize=function(R,O,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,W=O,e.width=Math.floor(R*z),e.height=Math.floor(O*z),X===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(N*z,W*z).floor()},this.setDrawingBufferSize=function(R,O,X){N=R,W=O,z=X,e.width=Math.floor(R*X),e.height=Math.floor(O*X),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,O,X,q){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,O,X,q),Pt.viewport(T.copy(pt).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Dt)},this.setScissor=function(R,O,X,q){R.isVector4?Dt.set(R.x,R.y,R.z,R.w):Dt.set(R,O,X,q),Pt.scissor(L.copy(Dt).multiplyScalar(z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(R){Pt.setScissorTest(Yt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(R=!0,O=!0,X=!0){let q=0;if(R){let B=!1;if(C!==null){let st=C.texture.format;B=st===mh||st===ph||st===fh}if(B){let st=C.texture.type,ut=st===_i||st===us||st===Or||st===Qs||st===hh||st===uh,vt=It.getClearColor(),Mt=It.getClearAlpha(),zt=vt.r,Ht=vt.g,bt=vt.b;ut?(g[0]=zt,g[1]=Ht,g[2]=bt,g[3]=Mt,H.clearBufferuiv(H.COLOR,0,g)):(y[0]=zt,y[1]=Ht,y[2]=bt,y[3]=Mt,H.clearBufferiv(H.COLOR,0,y))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT),X&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),mt.dispose(),te.dispose(),Ct.dispose(),A.dispose(),G.dispose(),Z.dispose(),Me.dispose(),F.dispose(),St.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",au),Y.removeEventListener("sessionend",cu),es.stop()};function $(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=we.autoReset,O=yt.enabled,X=yt.autoUpdate,q=yt.needsUpdate,B=yt.type;ct(),we.autoReset=R,yt.enabled=O,yt.autoUpdate=X,yt.needsUpdate=q,yt.type=B}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){let O=R.target;O.removeEventListener("dispose",Bt),Ue(O)}function Ue(R){tn(R),Ct.remove(R)}function tn(R){let O=Ct.get(R).programs;O!==void 0&&(O.forEach(function(X){St.releaseProgram(X)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,X,q,B,st){O===null&&(O=Se);let ut=B.isMesh&&B.matrixWorld.determinant()<0,vt=rp(R,O,X,q,B);Pt.setMaterial(q,ut);let Mt=X.index,zt=1;if(q.wireframe===!0){if(Mt=tt.getWireframeAttribute(X),Mt===void 0)return;zt=2}let Ht=X.drawRange,bt=X.attributes.position,ne=Ht.start*zt,be=(Ht.start+Ht.count)*zt;st!==null&&(ne=Math.max(ne,st.start*zt),be=Math.min(be,(st.start+st.count)*zt)),Mt!==null?(ne=Math.max(ne,0),be=Math.min(be,Mt.count)):bt!=null&&(ne=Math.max(ne,0),be=Math.min(be,bt.count));let Te=be-ne;if(Te<0||Te===1/0)return;Me.setup(B,q,vt,X,Mt);let mn,ce=xt;if(Mt!==null&&(mn=J.get(Mt),ce=jt,ce.setIndex(mn)),B.isMesh)q.wireframe===!0?(Pt.setLineWidth(q.wireframeLinewidth*ze()),ce.setMode(H.LINES)):ce.setMode(H.TRIANGLES);else if(B.isLine){let wt=q.linewidth;wt===void 0&&(wt=1),Pt.setLineWidth(wt*ze()),B.isLineSegments?ce.setMode(H.LINES):B.isLineLoop?ce.setMode(H.LINE_LOOP):ce.setMode(H.LINE_STRIP)}else B.isPoints?ce.setMode(H.POINTS):B.isSprite&&ce.setMode(H.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let wt=B._multiDrawStarts,ci=B._multiDrawCounts,le=B._multiDrawCount,On=Mt?J.get(Mt).bytesPerElement:1,Ts=Ct.get(q).currentProgram.getUniforms();for(let xn=0;xn<le;xn++)Ts.setValue(H,"_gl_DrawID",xn),ce.render(wt[xn]/On,ci[xn])}else if(B.isInstancedMesh)ce.renderInstances(ne,Te,B.count);else if(X.isInstancedBufferGeometry){let wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ci=Math.min(X.instanceCount,wt);ce.renderInstances(ne,Te,ci)}else ce.render(ne,Te)};function ue(R,O,X){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=Je,R.needsUpdate=!0,co(R,O,X),R.side=Vi,R.needsUpdate=!0,co(R,O,X),R.side=Kt):co(R,O,X)}this.compile=function(R,O,X=null){X===null&&(X=R),f=te.get(X),f.init(O),v.push(f),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),R!==X&&R.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let vt=st[ut];ue(vt,X,B),q.add(vt)}else ue(st,X,B),q.add(st)}),v.pop(),f=null,q},this.compileAsync=function(R,O,X=null){let q=this.compile(R,O,X);return new Promise(B=>{function st(){if(q.forEach(function(ut){Ct.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){B(R);return}setTimeout(st,10)}Jt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Fn=null;function ai(R){Fn&&Fn(R)}function au(){es.stop()}function cu(){es.start()}let es=new Hd;es.setAnimationLoop(ai),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(R){Fn=R,Y.setAnimationLoop(R),R===null?es.stop():es.start()},Y.addEventListener("sessionstart",au),Y.addEventListener("sessionend",cu),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,O,C),f=te.get(R,v.length),f.init(O),v.push(f),Rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Rt),gt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,gt),m=mt.get(R,b.length),m.init(),b.push(m),Y.enabled===!0&&Y.isPresenting===!0){let st=x.xr.getDepthSensingMesh();st!==null&&Ja(st,O,-1/0,x.sortObjects)}Ja(R,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,et),Qt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Qt&&It.addToRenderList(m,R),this.info.render.frame++,nt===!0&&it.beginShadows();let X=f.state.shadowsArray;yt.render(X,R,O),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){let st=O.cameras;if(B.length>0)for(let ut=0,vt=st.length;ut<vt;ut++){let Mt=st[ut];hu(q,B,R,Mt)}Qt&&It.render(R);for(let ut=0,vt=st.length;ut<vt;ut++){let Mt=st[ut];lu(m,R,Mt,Mt.viewport)}}else B.length>0&&hu(q,B,R,O),Qt&&It.render(R),lu(m,R,O);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,O),Me.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(f=v[v.length-1],nt===!0&&it.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ja(R,O,X,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){q&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);let ut=Z.update(R),vt=R.material;vt.visible&&m.push(R,ut,vt,X,Ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){let ut=Z.update(R),vt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ot.copy(ut.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(vt)){let Mt=ut.groups;for(let zt=0,Ht=Mt.length;zt<Ht;zt++){let bt=Mt[zt],ne=vt[bt.materialIndex];ne&&ne.visible&&m.push(R,ut,ne,X,Ot.z,bt)}}else vt.visible&&m.push(R,ut,vt,X,Ot.z,null)}}let st=R.children;for(let ut=0,vt=st.length;ut<vt;ut++)Ja(st[ut],O,X,q)}function lu(R,O,X,q){let B=R.opaque,st=R.transmissive,ut=R.transparent;f.setupLightsView(X),nt===!0&&it.setGlobalState(x.clippingPlanes,X),q&&Pt.viewport(T.copy(q)),B.length>0&&ao(B,O,X),st.length>0&&ao(st,O,X),ut.length>0&&ao(ut,O,X),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function hu(R,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new vi(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Xr:_i,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let st=f.state.transmissionRenderTarget[q.id],ut=q.viewport||T;st.setSize(ut.z,ut.w);let vt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(U),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Qt&&It.render(X);let Mt=x.toneMapping;x.toneMapping=Hi;let zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),nt===!0&&it.setGlobalState(x.clippingPlanes,q),ao(R,X,q),D.updateMultisampleRenderTarget(st),D.updateRenderTargetMipmap(st),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let bt=0,ne=O.length;bt<ne;bt++){let be=O[bt],Te=be.object,mn=be.geometry,ce=be.material,wt=be.group;if(ce.side===Kt&&Te.layers.test(q.layers)){let ci=ce.side;ce.side=Je,ce.needsUpdate=!0,uu(Te,X,q,mn,ce,wt),ce.side=ci,ce.needsUpdate=!0,Ht=!0}}Ht===!0&&(D.updateMultisampleRenderTarget(st),D.updateRenderTargetMipmap(st))}x.setRenderTarget(vt),x.setClearColor(U,k),zt!==void 0&&(q.viewport=zt),x.toneMapping=Mt}function ao(R,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,st=R.length;B<st;B++){let ut=R[B],vt=ut.object,Mt=ut.geometry,zt=q===null?ut.material:q,Ht=ut.group;vt.layers.test(X.layers)&&uu(vt,O,X,Mt,zt,Ht)}}function uu(R,O,X,q,B,st){R.onBeforeRender(x,O,X,q,B,st),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(x,O,X,q,R,st),B.transparent===!0&&B.side===Kt&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,R,st),B.side=Vi,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,R,st),B.side=Kt):x.renderBufferDirect(X,O,q,B,R,st),R.onAfterRender(x,O,X,q,B,st)}function co(R,O,X){O.isScene!==!0&&(O=Se);let q=Ct.get(R),B=f.state.lights,st=f.state.shadowsArray,ut=B.state.version,vt=St.getParameters(R,B.state,st,O,X),Mt=St.getProgramCacheKey(vt),zt=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?G:A).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",Bt),zt=new Map,q.programs=zt);let Ht=zt.get(Mt);if(Ht!==void 0){if(q.currentProgram===Ht&&q.lightsStateVersion===ut)return fu(R,vt),Ht}else vt.uniforms=St.getUniforms(R),R.onBeforeCompile(vt,x),Ht=St.acquireProgram(vt,Mt),zt.set(Mt,Ht),q.uniforms=vt.uniforms;let bt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(bt.clippingPlanes=it.uniform),fu(R,vt),q.needsLights=ap(R),q.lightsStateVersion=ut,q.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.directionalShadowMap.value=B.state.directionalShadowMap,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotShadowMap.value=B.state.spotShadowMap,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMap.value=B.state.pointShadowMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Ht,q.uniformsList=null,Ht}function du(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Zs.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function fu(R,O){let X=Ct.get(R);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function rp(R,O,X,q,B){O.isScene!==!0&&(O=Se),D.resetTextureUnits();let st=O.fog,ut=q.isMeshStandardMaterial?O.environment:null,vt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:or,Mt=(q.isMeshStandardMaterial?G:A).get(q.envMap||ut),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ht=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),bt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,Te=Hi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=x.toneMapping);let mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ce=mn!==void 0?mn.length:0,wt=Ct.get(q),ci=f.state.lights;if(nt===!0&&(gt===!0||R!==_)){let Rn=R===_&&q.id===M;it.setState(q,R,Rn)}let le=!1;q.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==ci.state.version||wt.outputColorSpace!==vt||B.isBatchedMesh&&wt.batching===!1||!B.isBatchedMesh&&wt.batching===!0||B.isBatchedMesh&&wt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&wt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&wt.instancing===!1||!B.isInstancedMesh&&wt.instancing===!0||B.isSkinnedMesh&&wt.skinning===!1||!B.isSkinnedMesh&&wt.skinning===!0||B.isInstancedMesh&&wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&wt.instancingMorph===!1&&B.morphTexture!==null||wt.envMap!==Mt||q.fog===!0&&wt.fog!==st||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==it.numPlanes||wt.numIntersection!==it.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Ht||wt.morphTargets!==bt||wt.morphNormals!==ne||wt.morphColors!==be||wt.toneMapping!==Te||wt.morphTargetsCount!==ce)&&(le=!0):(le=!0,wt.__version=q.version);let On=wt.currentProgram;le===!0&&(On=co(q,O,B));let Ts=!1,xn=!1,vr=!1,Ae=On.getUniforms(),Jn=wt.uniforms;if(Pt.useProgram(On.program)&&(Ts=!0,xn=!0,vr=!0),q.id!==M&&(M=q.id,xn=!0),Ts||_!==R){Pt.buffers.depth.getReversed()?(rt.copy(R.projectionMatrix),Jp(rt),$p(rt),Ae.setValue(H,"projectionMatrix",rt)):Ae.setValue(H,"projectionMatrix",R.projectionMatrix),Ae.setValue(H,"viewMatrix",R.matrixWorldInverse);let Ci=Ae.map.cameraPosition;Ci!==void 0&&Ci.setValue(H,Ut.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&Ae.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ae.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,xn=!0,vr=!0)}if(B.isSkinnedMesh){Ae.setOptional(H,B,"bindMatrix"),Ae.setOptional(H,B,"bindMatrixInverse");let Rn=B.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ae.setValue(H,"boneTexture",Rn.boneTexture,D))}B.isBatchedMesh&&(Ae.setOptional(H,B,"batchingTexture"),Ae.setValue(H,"batchingTexture",B._matricesTexture,D),Ae.setOptional(H,B,"batchingIdTexture"),Ae.setValue(H,"batchingIdTexture",B._indirectTexture,D),Ae.setOptional(H,B,"batchingColorTexture"),B._colorsTexture!==null&&Ae.setValue(H,"batchingColorTexture",B._colorsTexture,D));let Mr=X.morphAttributes;if((Mr.position!==void 0||Mr.normal!==void 0||Mr.color!==void 0)&&Nt.update(B,X,On),(xn||wt.receiveShadow!==B.receiveShadow)&&(wt.receiveShadow=B.receiveShadow,Ae.setValue(H,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Jn.envMap.value=Mt,Jn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Jn.envMapIntensity.value=O.environmentIntensity),xn&&(Ae.setValue(H,"toneMappingExposure",x.toneMappingExposure),wt.needsLights&&op(Jn,vr),st&&q.fog===!0&&lt.refreshFogUniforms(Jn,st),lt.refreshMaterialUniforms(Jn,q,z,W,f.state.transmissionRenderTarget[R.id]),Zs.upload(H,du(wt),Jn,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zs.upload(H,du(wt),Jn,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ae.setValue(H,"center",B.center),Ae.setValue(H,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(H,"normalMatrix",B.normalMatrix),Ae.setValue(H,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Rn=q.uniformsGroups;for(let Ci=0,Pi=Rn.length;Ci<Pi;Ci++){let pu=Rn[Ci];F.update(pu,On),F.bind(pu,On)}}return On}function op(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function ap(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,O,X){Ct.get(R.texture).__webglTexture=O,Ct.get(R.depthTexture).__webglTexture=X;let q=Ct.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,O){let X=Ct.get(R);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,X=0){C=R,E=O,S=X;let q=!0,B=null,st=!1,ut=!1;if(R){let Mt=Ct.get(R);if(Mt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(H.FRAMEBUFFER,null),q=!1;else if(Mt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Mt.__hasExternalTextures)D.rebindTextures(R,Ct.get(R.texture).__webglTexture,Ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let bt=R.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(R.width!==bt.image.width||R.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}let zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ut=!0);let Ht=Ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?B=Ht[O][X]:B=Ht[O],st=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?B=Ct.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[X]:B=Ht,T.copy(R.viewport),L.copy(R.scissor),I=R.scissorTest}else T.copy(pt).multiplyScalar(z).floor(),L.copy(Dt).multiplyScalar(z).floor(),I=Yt;if(Pt.bindFramebuffer(H.FRAMEBUFFER,B)&&q&&Pt.drawBuffers(R,B),Pt.viewport(T),Pt.scissor(L),Pt.setScissorTest(I),st){let Mt=Ct.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,X)}else if(ut){let Mt=Ct.get(R.texture),zt=O||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.__webglTexture,X||0,zt)}M=-1},this.readRenderTargetPixels=function(R,O,X,q,B,st,ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){Pt.bindFramebuffer(H.FRAMEBUFFER,vt);try{let Mt=R.texture,zt=Mt.format,Ht=Mt.type;if(!$t.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&X>=0&&X<=R.height-B&&H.readPixels(O,X,q,B,Vt.convert(zt),Vt.convert(Ht),st)}finally{let Mt=C!==null?Ct.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(R,O,X,q,B,st,ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){let Mt=R.texture,zt=Mt.format,Ht=Mt.type;if(!$t.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=R.width-q&&X>=0&&X<=R.height-B){Pt.bindFramebuffer(H.FRAMEBUFFER,vt);let bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.bufferData(H.PIXEL_PACK_BUFFER,st.byteLength,H.STREAM_READ),H.readPixels(O,X,q,B,Vt.convert(zt),Vt.convert(Ht),0);let ne=C!==null?Ct.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,ne);let be=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Zp(H,be,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,st),H.deleteBuffer(bt),H.deleteSync(be),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,O=null,X=0){R.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,R=arguments[1]);let q=Math.pow(2,-X),B=Math.floor(R.image.width*q),st=Math.floor(R.image.height*q),ut=O!==null?O.x:0,vt=O!==null?O.y:0;D.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,ut,vt,B,st),Pt.unbindTexture()},this.copyTextureToTexture=function(R,O,X=null,q=null,B=0){R.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let st,ut,vt,Mt,zt,Ht,bt,ne,be,Te=R.isCompressedTexture?R.mipmaps[B]:R.image;X!==null?(st=X.max.x-X.min.x,ut=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,Mt=X.min.x,zt=X.min.y,Ht=X.isBox3?X.min.z:0):(st=Te.width,ut=Te.height,vt=Te.depth||1,Mt=0,zt=0,Ht=0),q!==null?(bt=q.x,ne=q.y,be=q.z):(bt=0,ne=0,be=0);let mn=Vt.convert(O.format),ce=Vt.convert(O.type),wt;O.isData3DTexture?(D.setTexture3D(O,0),wt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),wt=H.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),wt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let ci=H.getParameter(H.UNPACK_ROW_LENGTH),le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),On=H.getParameter(H.UNPACK_SKIP_PIXELS),Ts=H.getParameter(H.UNPACK_SKIP_ROWS),xn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Mt),H.pixelStorei(H.UNPACK_SKIP_ROWS,zt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ht);let vr=R.isDataArrayTexture||R.isData3DTexture,Ae=O.isDataArrayTexture||O.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Jn=Ct.get(R),Mr=Ct.get(O),Rn=Ct.get(Jn.__renderTarget),Ci=Ct.get(Mr.__renderTarget);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Pi=0;Pi<vt;Pi++)vr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ct.get(R).__webglTexture,B,Ht+Pi),R.isDepthTexture?(Ae&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,B,be+Pi),H.blitFramebuffer(Mt,zt,st,ut,bt,ne,st,ut,H.DEPTH_BUFFER_BIT,H.NEAREST)):Ae?H.copyTexSubImage3D(wt,B,bt,ne,be+Pi,Mt,zt,st,ut):H.copyTexSubImage2D(wt,B,bt,ne,be+Pi,Mt,zt,st,ut);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ae?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(wt,B,bt,ne,be,st,ut,vt,mn,ce,Te.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(wt,B,bt,ne,be,st,ut,vt,mn,Te.data):H.texSubImage3D(wt,B,bt,ne,be,st,ut,vt,mn,ce,Te):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,B,bt,ne,st,ut,mn,ce,Te.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,B,bt,ne,Te.width,Te.height,mn,Te.data):H.texSubImage2D(H.TEXTURE_2D,B,bt,ne,st,ut,mn,ce,Te);H.pixelStorei(H.UNPACK_ROW_LENGTH,ci),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,On),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ts),H.pixelStorei(H.UNPACK_SKIP_IMAGES,xn),B===0&&O.generateMipmaps&&H.generateMipmap(wt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(R,O,X=null,q=null,B=0){return R.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,R=arguments[2],O=arguments[3],B=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,X,q,B)},this.initRenderTarget=function(R){Ct.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){E=0,S=0,C=null,Pt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}},oa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new P,aa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Wt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yn=class extends Gn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Tr=new P,Vs=new P,Gs=new P,Ws=new _t,Ar=new _t,Xd=new qt,Io=new P,Rr=new P,Lo=new P,fd=new _t,Ac=new _t,pd=new _t,bn=class extends Ke{constructor(t=new yn){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fl(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new aa(i,3,0,!1)),ks.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=ks,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Gs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Do(Io.set(-.5,-.5,0),Gs,a,Vs,s,r),Do(Rr.set(.5,-.5,0),Gs,a,Vs,s,r),Do(Lo.set(.5,.5,0),Gs,a,Vs,s,r),fd.set(0,0),Ac.set(1,0),pd.set(1,1);let o=t.ray.intersectTriangle(Io,Rr,Lo,!1,Tr);if(o===null&&(Do(Rr.set(-.5,.5,0),Gs,a,Vs,s,r),Ac.set(0,1),o=t.ray.intersectTriangle(Io,Lo,Rr,!1,Tr),o===null))return;let c=t.ray.origin.distanceTo(Tr);c<t.near||c>t.far||e.push({distance:c,point:Tr.clone(),uv:Oi.getInterpolation(Tr,Io,Rr,Lo,fd,Ac,pd,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Do(n,t,e,i,s,r){Ws.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ar.x=r*Ws.x-s*Ws.y,Ar.y=s*Ws.x+r*Ws.y):Ar.copy(Ws),n.copy(t),n.x+=Ar.x,n.y+=Ar.y,n.applyMatrix4(Xd)}var Ol=class extends gn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Mn,u=Mn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends Wt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new qt,md=new qt,Uo=[],gd=new Mi,Xx=new qt,Cr=new ft,Pr=new bi,Wi=class extends ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),gd.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Pr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),md.multiplyMatrices(i,Xs),Cr.matrixWorld=md,Cr.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let c=Uo[a];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ol(new Float32Array(s*this.count),s,this.count,dh,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kr=class extends Gn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},la=new P,ha=new P,yd=new qt,Ir=new Br,No=new bi,Rc=new P,xd=new P,ua=class extends Ke{constructor(t=new _e,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)la.fromBufferAttribute(e,s-1),ha.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=la.distanceTo(ha);t.setAttribute("lineDistance",new de(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;yd.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=l){let f=u.getX(y),b=u.getX(y+1),v=zo(this,t,Ir,c,f,b);v&&e.push(v)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(p),f=zo(this,t,Ir,c,y,m);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=l){let f=zo(this,t,Ir,c,y,y+1);f&&e.push(f)}if(this.isLineLoop){let y=zo(this,t,Ir,c,g-1,p);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zo(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(la.fromBufferAttribute(a,s),ha.fromBufferAttribute(a,r),e.distanceSqToSegment(la,ha,Rc,xd)>i)return;Rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rc);if(!(c<t.near||c>t.far))return{distance:c,point:xd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Vr=class extends Gn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new qt,Bl=new Br,Fo=new bi,Oo=new P,ds=class extends Ke{constructor(t=new _e,e=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;_d.copy(s).invert(),Bl.copy(t.ray).applyMatrix4(_d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=h,y=p;g<y;g++){let m=l.getX(g);Oo.fromBufferAttribute(d,m),vd(Oo,m,c,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,y=p;g<y;g++)Oo.fromBufferAttribute(d,g),vd(Oo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vd(n,t,e,i,s,r,a){let o=Bl.distanceSqToPoint(n);if(o<e){let c=new P;Bl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ln=class extends gn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new _t:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],a=[],o=new P,c=new qt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(sn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(sn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},da=class extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*d+this.aX,l=h*d+p*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hl=class extends da{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Bo=new P,Cc=new xh,Pc=new xh,Ic=new xh,Gr=class extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Cc.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,y,m),Pc.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,y,m),Ic.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Pc.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Ic.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(Cc.calc(c),Pc.calc(c),Ic.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function qx(n,t){let e=1-n;return e*e*t}function Yx(n,t){return 2*(1-n)*n*t}function Kx(n,t){return n*n*t}function zr(n,t,e,i){return qx(n,t)+Yx(n,e)+Kx(n,i)}function Zx(n,t){let e=1-n;return e*e*e*t}function Jx(n,t){let e=1-n;return 3*e*e*n*t}function $x(n,t){return 3*(1-n)*n*n*t}function jx(n,t){return n*n*n*t}function Fr(n,t,e,i,s){return Zx(n,t)+Jx(n,e)+$x(n,i)+jx(n,s)}var kl=class extends Wn{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Wn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Wn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Wn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Wn{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends Wn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y),zr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Md(o,c.x,l.x,u.x,d.x),Md(o,c.y,l.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Qx=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Gr,CubicBezierCurve:kl,CubicBezierCurve3:Vl,EllipseCurve:da,LineCurve:Gl,LineCurve3:Wl,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:ir,SplineCurve:ql});var ve=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],g=0,y=[],m=i/2,f=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(p,2));function b(){let x=new P,w=new P,E=0,S=(e-t)/i;for(let C=0;C<=r;C++){let M=[],_=C/r,T=_*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,U=I*c+o,k=Math.sin(U),N=Math.cos(U);w.x=T*k,w.y=-_*i+m,w.z=T*N,d.push(w.x,w.y,w.z),x.set(k,S,N).normalize(),h.push(x.x,x.y,x.z),p.push(I,1-_),M.push(g++)}y.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let _=y[M][C],T=y[M+1][C],L=y[M+1][C+1],I=y[M][C+1];(t>0||M!==0)&&(u.push(_,T,I),E+=3),(e>0||M!==r-1)&&(u.push(T,L,I),E+=3)}l.addGroup(f,E,0),f+=E}function v(x){let w=g,E=new _t,S=new P,C=0,M=x===!0?t:e,_=x===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*_,0),h.push(0,_,0),p.push(.5,.5),g++;let T=g;for(let L=0;L<=s;L++){let U=L/s*c+o,k=Math.cos(U),N=Math.sin(U);S.x=M*N,S.y=m*_,S.z=M*k,d.push(S.x,S.y,S.z),h.push(0,_,0),E.x=k*.5+.5,E.y=N*.5*_+.5,p.push(E.x,E.y),g++}for(let L=0;L<s;L++){let I=w+L,U=T+L;x===!0?u.push(U,U+1,I):u.push(U+1,U,I),C+=3}l.addGroup(f,C,x===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class n extends ve{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yl=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new P,x=new P,w=new P;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],x),p(e[E+2],w),c(v,x,w,b)}function c(b,v,x,w){let E=w+1,S=[];for(let C=0;C<=E;C++){S[C]=[];let M=b.clone().lerp(x,C/E),_=v.clone().lerp(x,C/E),T=E-C;for(let L=0;L<=T;L++)L===0&&C===E?S[C][L]=M:S[C][L]=M.clone().lerp(_,L/T)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){let _=Math.floor(M/2);M%2===0?(h(S[C][_+1]),h(S[C+1][_]),h(S[C][_])):(h(S[C][_+1]),h(S[C+1][_+1]),h(S[C+1][_]))}}function l(b){let v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(b),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let b=new P;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let x=m(b)/2/Math.PI+.5,w=f(b)/Math.PI+.5;a.push(x,1-w)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let v=a[b+0],x=a[b+2],w=a[b+4],E=Math.max(v,x,w),S=Math.min(v,x,w);E>.9&&S<.1&&(v<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,v){let x=b*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let b=new P,v=new P,x=new P,w=new P,E=new _t,S=new _t,C=new _t;for(let M=0,_=0;M<r.length;M+=9,_+=6){b.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),E.set(a[_+0],a[_+1]),S.set(a[_+2],a[_+3]),C.set(a[_+4],a[_+5]),w.copy(b).add(v).add(x).divideScalar(3);let T=m(w);y(E,_+0,b,T),y(S,_+2,v,T),y(C,_+4,x,T)}}function y(b,v,x,w){w<0&&b.x===1&&(a[v]=b.x-1),x.x===0&&x.z===0&&(a[v]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Xi=class n extends Yl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Le=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new P,h=new P,p=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){let b=[],v=f/i,x=0;f===0&&a===0?x=.5/e:f===i&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let E=w/e;d.x=-t*Math.cos(s+E*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+E*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(E+x,1-v),b.push(l++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<e;b++){let v=u[f][b+1],x=u[f][b],w=u[f+1][b],E=u[f+1][b+1];(f!==0||a>0)&&p.push(v,x,E),(f!==i-1||c<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sr=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new P,d=new P,h=new P;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,b=(s+1)*p+g;a.push(y,m,b),a.push(m,f,b)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fa=class n extends _e{constructor(t=new ir(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new _t,u=new P,d=[],h=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(p,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),f()}function m(v){u=t.getPointAt(v/e,u);let x=a.normals[v],w=a.binormals[v];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,C=Math.sin(S),M=-Math.cos(S);c.x=M*x.x+C*w.x,c.y=M*x.y+C*w.y,c.z=M*x.z+C*w.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let w=(s+1)*(v-1)+(x-1),E=(s+1)*v+(x-1),S=(s+1)*v+x,C=(s+1)*(v-1)+x;g.push(w,E,C),g.push(E,S,C)}}function b(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Qx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ne=class extends Gn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pa=class extends Gn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ho(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function t_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _u:r=t,o=2*e-i;break;case vu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _u:a=t,c=2*i-e;break;case vu:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,f=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,v=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let w=0;w!==o;++w)r[w]=f*a[u+w]+b*a[l+w]+v*a[c+w]+x*a[d+w];return r}},Zl=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Jl=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&t_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let y=e[d+g];if(y!==e[h+g]||y!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let p=0;p!==i;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=xl;var fs=class extends Xn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=qo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Xn{};$l.prototype.ValueTypeName="color";var jl=class extends Xn{};jl.prototype.ValueTypeName="number";var Ql=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ma=class extends Xn{InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Xn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=qo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends Xn{};th.prototype.ValueTypeName="vector";var eh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},e_=new eh,nh=class{constructor(t){this.manager=t!==void 0?t:e_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ga=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lc=new qt,bd=new P,Ed=new P,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(bd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sd=new qt,Lr=new P,Dc=new P,ih=class extends ya{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Lr),Dc.copy(i.position),Dc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Dc),i.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}},xa=class extends Wr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sh=class extends ya{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _h="\\[\\]\\.:\\/",n_=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",i_="[^"+_h.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",vh),r_=/(WCOD+)?/.source.replace("WCOD",i_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),c_=new RegExp("^"+s_+r_+o_+a_+"$"),l_=["material","materials","bones","map"],rh=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(t){let e=c_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=rh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var je=Math.PI*2,h_=new Set;function Ee(n=1){let t=n>>>0||1;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var se=(n,t,e)=>n<t?t:n>e?e:n,Zt=(n,t,e)=>n+(t-n)*e,Xe=(n,t,e)=>{let i=se((e-n)/(t-n),0,1);return i*i*(3-2*i)};function Ea(n,t,e=0){let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)}function u_(n,t,e=0){let i=Math.floor(n),s=Math.floor(t),r=n-i,a=t-s,o=r*r*(3-2*r),c=a*a*(3-2*a),l=Ea(i,s,e),u=Ea(i+1,s,e),d=Ea(i,s+1,e),h=Ea(i+1,s+1,e);return l+(u-l)*o+(d-l)*c+(l-u-d+h)*o*c}function We(n,t,e=4,i=0){let s=.5,r=0,a=0;for(let o=0;o<e;o++)r+=s*u_(n,t,i+o*13.7),a+=s,n*=2.03,t*=2.01,s*=.5;return r/a}function cr(n,t,e=0){let i=0,s=[[1,2,.55],[2,3,.3],[4,5,.18],[7,6,.1],[11,9,.05]];for(let[r,a,o]of s)i+=o*Math.sin(je*(r*n+a*t)+e*1.7+1.9*Math.sin(je*(a*n-r*t)+e));return i/1.18}function Dn(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function qn(n,t,e){let i=Dn(n,t),s=i.getContext("2d"),r=s.createImageData(n,t),a=r.data,o=0;for(let c=0;c<t;c++)for(let l=0;l<n;l++){let u=e(l/(n-1||1),c/(t-1||1),l,c);a[o++]=se(u[0],0,255),a[o++]=se(u[1],0,255),a[o++]=se(u[2],0,255),a[o++]=u.length>3?se(u[3]*255,0,255):255}return s.putImageData(r,0,0),i}function Re(n,{wrap:t="repeat",shared:e=!0,aniso:i=4}={}){let s=new Ln(n);return s.colorSpace=Pe,t==="clamp"?s.wrapS=s.wrapT=Qn:t==="x"?(s.wrapS=ei,s.wrapT=Qn):s.wrapS=s.wrapT=ei,s.anisotropy=i,s.needsUpdate=!0,e&&h_.add(s),s}var bh='"Lingxu Serif", "Noto Serif SC", "Songti SC", "STSong", "SimSun", "NSimSun", serif';function Eh(n,t,e,i,s,r,a="rgba(26,32,31,0.42)",o=1.2){let c=e,l=i,u=r;n.strokeStyle=a,n.lineWidth=o,n.beginPath(),n.moveTo(c,l);let d=4+Math.floor(t()*5);for(let h=0;h<d;h++)u+=(t()-.5)*1.1,c+=Math.cos(u)*(s/d),l+=Math.sin(u)*(s/d),n.lineTo(c,l);n.stroke()}function d_(n=256,t=256,e=3){return qn(n,t,(i,s,r,a)=>{let o=We(r/46,a/46,4,e),c=We(r/6,a/6,2,e+11),l=We(r/90+5,a/90+2,3,e+23),u=.76+(o-.5)*.34+(c-.5)*.13+(l-.5)*.18;return[174*u,178*u,168*u]})}function f_(n){let t=n.getContext("2d"),e=Ee(77);for(let i=0;i<7;i++)Eh(t,e,e()*n.width,e()*n.height,30+e()*60,e()*je,"rgba(24,30,29,0.36)",1+e());for(let i=0;i<9;i++){let s=t.createRadialGradient(0,0,0,0,0,20+e()*34);s.addColorStop(0,"rgba(86,104,62,0.24)"),s.addColorStop(1,"rgba(86,104,62,0)"),t.save(),t.translate(e()*n.width,e()*n.height),t.fillStyle=s,t.fillRect(-60,-60,120,120),t.restore()}return n}function p_(n=512,t=512,e=7){let i=Dn(n,t),s=i.getContext("2d"),r=4,a=n/r,o=Ee(e*31+5);for(let c=0;c<r;c++)for(let l=0;l<r;l++){let u=.8+(o()-.5)*.18,d=[146*u,150*u,140*u];s.fillStyle=`rgb(${d[0]|0},${d[1]|0},${d[2]|0})`,s.fillRect(l*a,c*a,a,a);for(let h=0;h<900;h++){let p=l*a+o()*a,g=c*a+o()*a,y=.05+o()*.12;s.fillStyle=o()>.48?`rgba(235,232,215,${y})`:`rgba(24,30,28,${y})`;let m=.6+o()*1.6;s.fillRect(p,g,m,m)}for(let h=0;h<3;h++){let p=l*a+o()*a,g=c*a+o()*a,y=14+o()*34,m=s.createRadialGradient(p,g,0,p,g,y),f=o()>.4;m.addColorStop(0,f?"rgba(38,46,42,0.20)":"rgba(210,206,188,0.16)"),m.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=m,s.fillRect(p-y,g-y,y*2,y*2)}o()>.35&&Eh(s,o,l*a+o()*a,c*a+o()*a,20+o()*40,o()*je,"rgba(22,28,27,0.38)",1+o()*.8)}s.strokeStyle="rgba(18,23,22,0.82)";for(let c=0;c<=r;c++)s.lineWidth=5,s.beginPath(),s.moveTo(0,c*a),s.lineTo(n,c*a),s.stroke(),s.beginPath(),s.moveTo(c*a,0),s.lineTo(c*a,t),s.stroke();s.strokeStyle="rgba(228,224,206,0.16)",s.lineWidth=1.2;for(let c=0;c<=r;c++)for(let l of[-3,0])s.beginPath(),s.moveTo(0,c*a+3+l),s.lineTo(n,c*a+3+l),s.stroke(),s.beginPath(),s.moveTo(c*a+3+l,0),s.lineTo(c*a+3+l,t),s.stroke();for(let c=0;c<42;c++){let l=o()>.5,u=Math.round(o()*r)*a+(o()-.5)*5,d=o()*(l?t:n),h=s.createRadialGradient(0,0,0,0,0,10+o()*22);h.addColorStop(0,`rgba(74,96,56,${.22+o()*.25})`),h.addColorStop(1,"rgba(74,96,56,0)"),s.save(),s.translate(l?u:d,l?d:u),s.fillStyle=h,s.fillRect(-40,-40,80,80),s.restore()}return i}function m_(n=512,t=512,e=11){let i=qn(n,t,(a,o,c,l)=>{let u=We(c/30,l/90,4,e)*.6+We(c/90,l/26,3,e+7)*.4,d=We(c/13,l/13,3,e+31),h=.52+(u-.5)*.62+(d-.5)*.22,p=.04*We(c/70,l/70,2,e+44)-.02;return[112*h*(1+p),118*h,114*h*(1-p)]}),s=i.getContext("2d"),r=Ee(e*17+3);for(let a=0;a<16;a++){let o=r()*n,c=r()*t*.5,l=s.createLinearGradient(o,c,o+(r()-.5)*20,c+80+r()*120);l.addColorStop(0,"rgba(14,20,20,0.42)"),l.addColorStop(1,"rgba(14,20,20,0)"),s.strokeStyle=l,s.lineWidth=1+r()*2.4,s.beginPath(),s.moveTo(o,c),s.bezierCurveTo(o+(r()-.5)*16,c+30,o+(r()-.5)*22,c+70,o+(r()-.5)*28,c+110+r()*80),s.stroke()}for(let a=0;a<12;a++){let o=s.createRadialGradient(0,0,0,0,0,24+r()*46);o.addColorStop(0,`rgba(66,88,54,${.16+r()*.18})`),o.addColorStop(1,"rgba(66,88,54,0)"),s.save(),s.translate(r()*n,r()*t),s.fillStyle=o,s.fillRect(-80,-80,160,160),s.restore()}for(let a=0;a<10;a++)Eh(s,r,r()*n,r()*t,30+r()*70,r()*je,"rgba(8,12,12,0.55)",1+r()*1.6);return i}function g_(n=256,t=512,e=5){return qn(n,t,(i,s,r,a)=>{let o=.16*cr(i*2,s*1,e)+.06*cr(i*4,s*2,e+9),c=.5+.5*Math.sin(je*(i*9+o*4)),l=.5+.5*Math.sin(je*(i*31+o*9+.3)),u=We(r/26,a/40,2,e+3),d=.68+c*.26+(l-.5)*.1+(u-.5)*.16;return u>.72&&(d*=.82),[176*d,132*d,92*d]})}function y_(n=256,t=256,e=9){let i=qn(n,t,(c,l,u,d)=>{let p=.72+(We(u/30,d/30,3,e)-.5)*.3;return[62*p,74*p,78*p]}),s=i.getContext("2d"),r=Ee(e*7+1),a=8,o=n/a;for(let c=0;c<a;c++){let l=c*o,u=s.createLinearGradient(l,0,l+o,0);u.addColorStop(0,"rgba(10,14,15,0.62)"),u.addColorStop(.38,"rgba(182,196,196,0.22)"),u.addColorStop(.55,"rgba(182,196,196,0.10)"),u.addColorStop(.82,"rgba(8,12,13,0.55)"),u.addColorStop(1,"rgba(8,12,13,0.7)"),s.fillStyle=u,s.fillRect(l,0,o,t)}for(let c=0;c<t;c+=32){let l=s.createLinearGradient(0,c,0,c+32);l.addColorStop(0,"rgba(8,11,12,0.62)"),l.addColorStop(.16,"rgba(8,11,12,0.3)"),l.addColorStop(.34,"rgba(200,210,206,0.10)"),l.addColorStop(1,"rgba(8,11,12,0.12)"),s.fillStyle=l,s.fillRect(0,c,n,32)}for(let c=0;c<26;c++){let l=s.createRadialGradient(0,0,0,0,0,6+r()*16);l.addColorStop(0,`rgba(84,104,60,${.18+r()*.24})`),l.addColorStop(1,"rgba(84,104,60,0)"),s.save(),s.translate(r()*n,r()*t),s.fillStyle=l,s.fillRect(-30,-30,60,60),s.restore()}return i}function x_(n=128,t=256,e=13){return qn(n,t,(i,s,r,a)=>{let o=cr(i*5,s*1.2,e)*.5+.5,c=cr(i*13+.2,s*2.5,e+5)*.5+.5,l=.42+o*.42+(c-.5)*.26,u=.06*o;return[118*l*(1+u),104*l,84*l]})}function __(n=256,t=21){let e=Dn(n,n),i=e.getContext("2d"),s=Ee(t),r=["#1d3a32","#27493d","#335a48","#466b53","#5b7d5f"],a=[[.5,.5,1],[.28,.36,.62],[.72,.38,.6],[.38,.72,.56],[.68,.7,.58],[.18,.62,.45],[.84,.62,.42]];for(let[o,c,l]of a){let u=55+Math.floor(s()*25);for(let d=0;d<u;d++){let h=s()*je,p=(.12+s()*.24)*n*l,g=o*n+(s()-.5)*14*l,y=c*n+(s()-.5)*14*l,m=(s()-.5)*.7,f=g+Math.cos(h)*p,b=y+Math.sin(h)*p,v=(g+f)/2+Math.cos(h+1.3+m)*p*.16,x=(y+b)/2+Math.sin(h+1.3+m)*p*.16;i.strokeStyle=r[Math.floor(s()*r.length)],i.lineWidth=1.1+s()*1.6,i.lineCap="round",i.beginPath(),i.moveTo(g,y),i.quadraticCurveTo(v,x,f,b),i.stroke()}}return e}function v_(n=256,t=31){let e=Dn(n,n),i=e.getContext("2d"),s=Ee(t),r=["#1f3c2c","#2a4c36","#355c40","#456d4a","#567c54","#3c5a3a"],a=[[.5,.5,1],[.27,.35,.66],[.72,.4,.64],[.36,.74,.6],[.7,.72,.58],[.16,.66,.46],[.84,.62,.44],[.5,.2,.5]];for(let[o,c,l]of a)for(let u=0;u<34;u++){let d=s()*je,h=Math.sqrt(s())*.22*n*l,p=o*n+Math.cos(d)*h,g=c*n+Math.sin(d)*h*.8,y=s()*je,m=(.035+s()*.05)*n*l;i.fillStyle=r[Math.floor(s()*r.length)],i.beginPath(),i.ellipse(p,g,m,m*(.34+s()*.16),y,0,je),i.fill()}return e}function M_(n=128,t=41){let e=Dn(n,n),i=e.getContext("2d"),s=Ee(t),r=["#294638","#355746","#456a50","#54775a","#3a5a44"];for(let a=0;a<46;a++){let o=.2*n+s()*.6*n,c=(.3+s()*.58)*n,l=(s()-.5)*.5*n;i.strokeStyle=r[Math.floor(s()*r.length)],i.lineWidth=1.4+s()*1.6,i.lineCap="round",i.beginPath(),i.moveTo(o,n),i.quadraticCurveTo(o+l*.3,n-c*.55,o+l,n-c),i.stroke()}return e}function b_(n=256,t=51){return qn(n,n,(e,i)=>{let s=(e-.5)*2,r=(i-.5)*2,a=Math.sqrt(s*s+r*r*1.5),o=We(e*4.2+3,i*4.2+7,4,t),c=We(e*9+1,i*9+2,3,t+5),l=Xe(.92,.18,a+(o-.5)*.5);return l*=.38+.62*Xe(.28,.78,o*.7+c*.3),l=se(l*1.12,0,1),[255,255,255,l]})}function E_(n=128){return qn(n,n,(t,e)=>{let i=(t-.5)*2,s=(e-.5)*2,r=Math.min(1,Math.sqrt(i*i+s*s)),a=Math.pow(Math.max(0,1-r),2.6)+Math.pow(Math.max(0,1-r*2.4),1.6)*.5;return[255,255,255,se(a,0,1)]})}function S_(n=128){return qn(n,n,(t,e)=>{let i=(t-.5)*2,s=(e-.5)*2,r=Math.sqrt(i*i+s*s),a=Math.pow(Math.max(0,1-r*2.2),2.2),o=Math.exp(-Math.abs(i)*16)*Math.pow(Math.max(0,1-Math.abs(s)),3)+Math.exp(-Math.abs(s)*16)*Math.pow(Math.max(0,1-Math.abs(i)),3),c=Math.exp(-Math.abs(i-s)*22)*Math.pow(Math.max(0,1-Math.abs(i+s)*.9),4)+Math.exp(-Math.abs(i+s)*22)*Math.pow(Math.max(0,1-Math.abs(i-s)*.9),4);return[255,255,255,se(a+o*.65+c*.22,0,1)]})}function w_(n=64,t=256){return qn(n,t,(e,i)=>{let s=(e-.5)*2,r=Math.exp(-s*s*5.2),a=Math.pow(i,1.9)*Xe(1,.86,i)+0;return[255,255,255,se(r*(.2+.8*a),0,1)]})}function Mh(n=128,t=192,{warm:e=!0,seed:i=5,dense:s=!1}={}){let r=Dn(n,t),a=r.getContext("2d");if(e){let p=a.createRadialGradient(n*.5,t*.44,4,n*.5,t*.5,n*.78);p.addColorStop(0,"#fff0c8"),p.addColorStop(.45,"#ffd995"),p.addColorStop(.82,"#e8a960"),p.addColorStop(1,"#b57a3e"),a.fillStyle=p}else{let p=a.createLinearGradient(0,0,0,t);p.addColorStop(0,"#d8cba8"),p.addColorStop(1,"#8a7a5e"),a.fillStyle=p}a.fillRect(0,0,n,t);let o=Ee(i);for(let p=0;p<160;p++)a.fillStyle=`rgba(${o()>.5?"255,240,210":"70,40,20"},${.04+o()*.06})`,a.fillRect(o()*n,o()*t,1+o()*3,1+o()*2);a.strokeStyle="#231812",a.lineCap="square";let c=Math.max(4,n*.045),l=()=>{a.lineWidth=c*1.8,a.strokeRect(c*.7,c*.7,n-c*1.4,t-c*1.4)};a.lineWidth=c;let u=s?4:3,d=s?6:5;for(let p=1;p<u;p++){let g=n*p/u;a.beginPath(),a.moveTo(g,0),a.lineTo(g,t),a.stroke()}for(let p=1;p<d;p++){let g=t*p/d;a.beginPath(),a.moveTo(0,g),a.lineTo(n,g),a.stroke()}l(),a.lineWidth=c*.6;let h=Math.min(n,t)*.16;for(let[p,g,y,m]of[[0,0,1,1],[n,0,-1,1],[0,t,1,-1],[n,t,-1,-1]])a.strokeRect(p+y*h*.55,g+m*h*.55,y*h*.7,m*h*.9);return r}function qd(n,{w:t=512,h:e=176,size:i,sub:s="",seed:r=3}={}){let a=Dn(t,e),o=a.getContext("2d"),c=o.createLinearGradient(0,0,0,e);c.addColorStop(0,"#2a2018"),c.addColorStop(.5,"#1b1510"),c.addColorStop(1,"#120e0b"),o.fillStyle=c,o.fillRect(0,0,t,e);let l=Ee(r);for(let b=0;b<60;b++){o.strokeStyle=`rgba(${l()>.5?"120,90,55":"0,0,0"},${.04+l()*.08})`,o.lineWidth=1+l()*2,o.beginPath();let v=l()*e;o.moveTo(0,v),o.bezierCurveTo(t*.33,v+(l()-.5)*14,t*.66,v+(l()-.5)*14,t,v+(l()-.5)*8),o.stroke()}let u=o.createLinearGradient(0,0,0,e);u.addColorStop(0,"#f4dfa8"),u.addColorStop(.45,"#c9a86a"),u.addColorStop(1,"#8f7442"),o.strokeStyle=u,o.lineWidth=Math.max(3,e*.03),o.strokeRect(e*.06,e*.07,t-e*.12,e-e*.14),o.lineWidth=Math.max(1.5,e*.012),o.strokeStyle="rgba(201,168,106,0.65)",o.strokeRect(e*.115,e*.13,t-e*.23,e-e*.26),o.fillStyle="rgba(201,168,106,0.55)";for(let[b,v,x,w]of[[0,0,1,1],[t,0,-1,1],[0,e,1,-1],[t,e,-1,-1]])o.beginPath(),o.arc(b+x*e*.32,v+w*e*.32,e*.035,0,je),o.fill();let d=[...n],h=t*.78,p=i||Math.min(e*.56,h/Math.max(d.length,1)*.92);o.font=`700 ${p}px ${bh}`,o.textAlign="center",o.textBaseline="middle";let g=p*.16,y=d.length*p+(d.length-1)*g,m=(t-y)/2+p/2,f=e*(s?.46:.5);for(let b of d){o.save(),o.shadowColor="rgba(0,0,0,0.75)",o.shadowBlur=p*.14,o.shadowOffsetY=p*.05;let v=o.createLinearGradient(0,f-p*.52,0,f+p*.52);v.addColorStop(0,"#fff2c8"),v.addColorStop(.42,"#f0d79a"),v.addColorStop(.72,"#c9a86a"),v.addColorStop(1,"#9b7d48"),o.fillStyle=v,o.fillText(b,m,f),o.restore(),o.strokeStyle="rgba(60,40,18,0.55)",o.lineWidth=1.2,o.strokeText(b,m,f),m+=p+g}return s&&(o.font=`500 ${p*.26}px ${bh}`,o.fillStyle="rgba(201,168,106,0.85)",o.textAlign="center",o.fillText(s,t/2,e*.82)),a}function Yd(n,{w:t=128,h:e=384,bg:i="#7b332b",bg2:s="#5a231e",fg:r="#f0d79a",seed:a=4}={}){let o=Dn(t,e),c=o.getContext("2d"),l=c.createLinearGradient(0,0,t,0);l.addColorStop(0,s),l.addColorStop(.22,i),l.addColorStop(.5,i),l.addColorStop(.78,i),l.addColorStop(1,s),c.fillStyle=l,c.fillRect(0,0,t,e);let u=c.getImageData(0,0,t,e),d=u.data;for(let m=0;m<e;m++)for(let f=0;f<t;f++){let b=(m*t+f)*4,v=.86+.24*cr(f/t*2,m/e*6,a)+.08*cr(f/t*8,m/e*3,a+5);d[b]=se(d[b]*v,0,255),d[b+1]=se(d[b+1]*v,0,255),d[b+2]=se(d[b+2]*v,0,255);let x=.7+.3*Math.sin(Math.PI*m/e);d[b]*=x,d[b+1]*=x,d[b+2]*=x}c.putImageData(u,0,0),c.fillStyle="rgba(201,168,106,0.9)",c.fillRect(t*.08,e*.025,t*.84,5),c.fillRect(t*.08,e*.955,t*.84,5),c.strokeStyle="rgba(201,168,106,0.45)",c.lineWidth=2,c.strokeRect(t*.12,e*.055,t*.76,e*.89);let h=[...n],p=Math.min(t*.6,e*.66/h.length);c.font=`700 ${p}px ${bh}`,c.textAlign="center",c.textBaseline="middle",c.shadowColor="rgba(0,0,0,0.5)",c.shadowBlur=4,c.fillStyle=r;let g=h.length*p*1.12,y=e*.12+(e*.76-g)/2+p*.56;for(let m of h)c.fillText(m,t/2,y),y+=p*1.12;c.shadowBlur=0,c.fillStyle="rgba(201,168,106,0.65)";for(let m=t*.14;m<t*.9;m+=t*.1)c.fillRect(m,e*.96,2.5,e*.035);return o}function Kd({w:n=2048,h:t=512,seed:e=1,peaks:i=5,height:s=.72,base:r=.9,colorTop:a="#8ea6b0",colorBot:o="#6b8592",trees:c=!0,treeColor:l="#3d5760",fade:u=.55}={}){let d=Dn(n,t),h=d.getContext("2d"),p=Ee(e*101+7),g=(v,x,w,E=1.45)=>Math.pow(1-Math.abs(Math.sin(Math.PI*(v*x+w))),E),y=v=>{let x=g(v,i,.13+e*.07,1.6)*.62,w=g(v,i*2+1,.41+e*.11,1.5)*.26,E=g(v,i*3+2,.73+e*.17,1.4)*.12,S=x+w+E;return se(.18+S*.82,0,1)},m=v=>t*(r-y(v)*s),f=(v,x,w,E=1,S=l)=>{h.beginPath(),h.moveTo(0,t);for(let M=0;M<=n;M+=2)h.lineTo(M,v(M/n));h.lineTo(n,t),h.closePath();let C=h.createLinearGradient(0,0,0,t);if(C.addColorStop(0,x),C.addColorStop(1,w),h.globalAlpha=E,h.fillStyle=C,h.fill(),c){h.fillStyle=S;for(let M=0;M<n;M+=7+Math.floor(p()*12)){let _=M/n,T=v(_);if(T>t*.78)continue;let L=6+p()*14,I=2+p()*3.4;h.globalAlpha=E*(.55+p()*.35),h.beginPath(),h.moveTo(M,T+2),h.lineTo(M-I,T-L*.45),h.lineTo(M-I*.3,T-L*.5),h.lineTo(M-I*.8,T-L),h.lineTo(M+I*.2,T-L*.55),h.lineTo(M+I*.7,T-L*.6),h.lineTo(M+I,T-L*.35),h.closePath(),h.fill()}h.globalAlpha=E}h.save(),h.globalCompositeOperation="source-atop";for(let M=0;M<90;M++){let _=p()*n,T=v(_/n)+6+p()*80;h.strokeStyle=p()>.5?"rgba(255,255,255,0.055)":"rgba(6,14,18,0.12)",h.lineWidth=1+p()*2.4,h.beginPath(),h.moveTo(_,T),h.bezierCurveTo(_+(p()-.5)*18,T+18,_+(p()-.5)*24,T+40,_+(p()-.5)*40,T+60+p()*60),h.stroke()}h.lineWidth=2.4,h.strokeStyle="rgba(255,240,214,0.22)",h.beginPath();for(let M=0;M<=n;M+=3){let _=M/n,T=v(_);_===0?h.moveTo(M,T):h.lineTo(M,T)}h.stroke(),h.restore()};f(v=>{let x=g(v,i+2,.57+e*.13,1.3)*.6+g(v,i*2+3,.21,1.5)*.4;return t*(r-(.24+x*.72)*s*.86)},a,o,.72,l),h.globalAlpha=1,f(m,a,o,1,l),h.globalCompositeOperation="destination-out";let b=h.createLinearGradient(0,t*(r-s*.04),0,t);return b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(u,"rgba(0,0,0,0.5)"),b.addColorStop(1,"rgba(0,0,0,1)"),h.fillStyle=b,h.fillRect(0,0,n,t),h.globalCompositeOperation="source-over",d}function Zd(n=1024,{ring:t=!0,glow:e=.9,tone:i="#ffe2ad",tone2:s="#ffb878",accent:r="#e8c078"}={}){let a=Dn(n,n),o=a.getContext("2d"),c=n/2,l=n/2,u=n*.46;o.translate(c,l);let d=i;o.strokeStyle=d,o.fillStyle=d,o.shadowColor=e?s:"transparent",o.shadowBlur=n*.012*e,o.lineCap="round",o.lineJoin="round";let h=(f,b,v=1)=>{o.globalAlpha=v,o.lineWidth=b,o.beginPath(),o.arc(0,0,f,0,je),o.stroke(),o.globalAlpha=1};h(u,n*.011),h(u*.93,n*.004,.8);for(let f=0;f<64;f++){let b=f/64*je,v=f%8===0,x=u*(v?.86:.895),w=u*.925;o.globalAlpha=v?.95:.55,o.lineWidth=v?n*.008:n*.004,o.beginPath(),o.moveTo(Math.cos(b)*x,Math.sin(b)*x),o.lineTo(Math.cos(b)*w,Math.sin(b)*w),o.stroke()}o.globalAlpha=1;let p=[[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]],g=je/8,y=u*.76;for(let f=0;f<8;f++){let b=-Math.PI/2+f*g;o.save(),o.translate(Math.cos(b)*y,Math.sin(b)*y),o.rotate(b+Math.PI/2);let v=n*.115,x=n*.022,w=n*.034;for(let E=0;E<3;E++){let S=(E-1)*w;o.globalAlpha=.95,o.lineWidth=x,p[f][E]?(o.beginPath(),o.moveTo(-v/2,S),o.lineTo(v/2,S),o.stroke()):(o.beginPath(),o.moveTo(-v/2,S),o.lineTo(-v*.13,S),o.stroke(),o.beginPath(),o.moveTo(v*.13,S),o.lineTo(v/2,S),o.stroke())}o.restore()}o.globalAlpha=1,h(u*.62,n*.008,.9),h(u*.56,n*.003,.7);let m=Ee(97);for(let f=0;f<8;f++){let b=-Math.PI/2+(f+.5)*g;o.save(),o.translate(Math.cos(b)*u*.67,Math.sin(b)*u*.67),o.rotate(b+Math.PI/2),o.strokeStyle=i,o.lineWidth=n*.007,o.globalAlpha=.9,o.beginPath();let v=n*.028;o.moveTo(-v*.6,-v),o.lineTo(v*.5,-v),o.lineTo(v*.5,-v*.2),o.lineTo(-v*.3,-v*.2),o.lineTo(-v*.3,v*.5),o.lineTo(v*.6,v*.5),o.moveTo(-v*.7,v),o.lineTo(v*.2,v),m()>.4&&(o.moveTo(0,-v*.1),o.lineTo(0,v*.8)),o.stroke(),o.restore()}o.globalAlpha=1,o.lineWidth=n*.008,o.globalAlpha=.9,o.beginPath();for(let f=0;f<=100;f++){let b=f/100,v=b*je*2.2,x=u*(.1+.3*b),w=Math.cos(v)*x,E=Math.sin(v)*x;f===0?o.moveTo(w,E):o.lineTo(w,E)}o.stroke(),o.globalAlpha=1,h(u*.2,n*.006,.9),h(u*.11,n*.005,.85),o.globalAlpha=.32,o.lineWidth=n*.004,o.beginPath();for(let f=0;f<8;f++){let b=-Math.PI/2+f*3*g%je,v=Math.cos(b)*u*.6,x=Math.sin(b)*u*.6;f===0?o.moveTo(v,x):o.lineTo(v,x)}return o.closePath(),o.stroke(),o.globalAlpha=1,o.shadowBlur=0,a}function T_(n=64){return qn(n,n,(t,e)=>{let i=(t-.5)*2,s=(e-.5)*2,r=Math.sqrt(i*i+s*s),a=Math.pow(Math.max(0,1-r),1.8)+Math.pow(Math.max(0,1-r*2.5),2)*.7;return[255,255,255,se(a,0,1)]})}var Sa=null;function ye(){if(Sa)return Sa;let n=f_(d_(256,256,3)),t=p_(512,512,7),e=m_(512,512,11),i=g_(256,512,5),s=y_(256,256,9),r=x_(128,256,13),a=__(256,21),o=v_(256,31),c=M_(128,41),l=b_(256,51),u=E_(128),d=S_(128),h=w_(64,256),p=T_(64);return Sa={stone:Re(n,{aniso:4}),slab:Re(t,{aniso:8}),cliff:Re(e,{aniso:4}),wood:Re(i,{aniso:4}),roof:Re(s,{aniso:8}),bark:Re(r,{aniso:2}),needle:Re(a,{wrap:"clamp",aniso:2}),leaf:Re(o,{wrap:"clamp",aniso:2}),grass:Re(c,{wrap:"clamp",aniso:2}),cloud:Re(l,{wrap:"clamp",aniso:1}),glow:Re(u,{wrap:"clamp",aniso:1}),star:Re(d,{wrap:"clamp",aniso:1}),beam:Re(h,{wrap:"x",aniso:1}),spore:Re(p,{wrap:"clamp",aniso:1}),latticeWarm:Re(Mh(128,192,{warm:!0,seed:5}),{wrap:"clamp",aniso:2}),latticeWarmTall:Re(Mh(128,256,{warm:!0,seed:8,dense:!0}),{wrap:"clamp",aniso:2}),latticeDim:Re(Mh(128,192,{warm:!1,seed:6}),{wrap:"clamp",aniso:2})},Sa}var A_=new P(0,1,0),$d=new P,jd=new P,wa=new hn,Ta=new qt,Jd=new un;function qr(n,t,e){let i=n.mats[t];return i||(i=e(),i.userData.sjKey=t,n.mats[t]=i),i}function De(n,t,e){return qr(n,t,()=>new Ne(e))}function gs(n,t,e){return qr(n,t,()=>new ge(e))}function lr(n,t=10003357,e){let i=ye();return De(n,e||"stone_"+t,{map:i.stone,color:t,roughness:.94,metalness:.02})}function ys(n,t=9081740,e){let i=ye();return De(n,e||"cliff_"+t,{map:i.cliff,color:t,roughness:.97,metalness:0})}function Aa(n,t=7031350,e){let i=ye();return De(n,e||"wood_"+t,{map:i.wood,color:t,roughness:.86,metalness:.02})}function R_(n,t=16777215,e){let i=ye();return De(n,e||"roof_"+t,{map:i.roof,color:t,roughness:.7,metalness:.14,side:Kt,shadowSide:Kt})}function Fe(n,t="gold"){return De(n,t,{color:14202488,roughness:.36,metalness:.82,emissive:4862998,emissiveIntensity:.35})}function Yr(n,t="iron"){return De(n,t,{color:4870484,roughness:.52,metalness:.78,emissive:658960,emissiveIntensity:.3})}function Sh(n,t="steel"){return De(n,t,{color:11056310,roughness:.3,metalness:.92,emissive:1713192,emissiveIntensity:.35})}function Yn(n,t=1841688,e){return De(n,e||"dark_"+t,{color:t,roughness:.9,metalness:.05})}function Kr(n,{p:t=[0,0,0],r:e=[0,0,0],s:i=[1,1,1]}={}){Jd.set(e[0],e[1],e[2],"YXZ"),wa.setFromEuler(Jd);let s=typeof i=="number"?[i,i,i]:i;return Ta.compose($d.set(t[0],t[1],t[2]),wa,jd.set(s[0],s[1],s[2])),n.applyMatrix4(Ta),n}function ni(n){let t=[],e=0;for(let c of n){if(!c)continue;let l=c.index?c.toNonIndexed():c;t.push(l),e+=l.attributes.position.count}let i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),a=0;for(let c of t)i.set(c.attributes.position.array,a*3),c.attributes.normal&&s.set(c.attributes.normal.array,a*3),c.attributes.uv&&r.set(c.attributes.uv.array,a*2),a+=c.attributes.position.count;let o=new _e;return o.setAttribute("position",new Wt(i,3)),o.setAttribute("normal",new Wt(s,3)),o.setAttribute("uv",new Wt(r,2)),o.computeBoundingSphere(),o}function Et(n,t,e,i=[1,1]){let s=new Ie(n,t,e);return(i[0]!==1||i[1]!==1)&&C_(s,i[0],i[1]),s}function C_(n,t,e){let i=n.attributes.uv;if(!i)return n;for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*t,i.getY(s)*e);return i.needsUpdate=!0,n}function ms(n,t,e,i=8,s=!1){return new ve(n,t,e,i,1,s)}function j(n,t,e,i={}){let s=new ft(t,e);return(i.x!==void 0||i.y!==void 0||i.z!==void 0)&&s.position.set(i.x||0,i.y||0,i.z||0),(i.rx||i.ry||i.rz)&&s.rotation.set(i.rx||0,i.ry||0,i.rz||0),i.s!==void 0&&(typeof i.s=="number"?s.scale.setScalar(i.s):s.scale.set(i.s[0],i.s[1],i.s[2])),s.castShadow=!!i.cast,s.receiveShadow=!!i.recv,i.order!==void 0&&(s.renderOrder=i.order),n.add(s),s}function Oe(n,t=0,e=0,i=0,s=0){let r=new ie;return r.position.set(t,e,i),r.rotation.y=s,n.add(r),r}function P_({w:n,d:t,h:e,rw:i=n*.42,lift:s=.5,seg:r=8,uSeg:a=8,tile:o=1.8,slopeTile:c=1.25}){let l=n/2*1.07,u=t/2*1.07,d=Math.max(.002,i/2),h=[],p=[],g=[],y=(E,S)=>e*(.3*E+.7*E*E)+s*Math.pow(1-E,3)*Math.pow(Math.abs(S),3),m=E=>Zt(l,d,E),f=E=>Zt(u,0,E),b=(E,S)=>{let C=h.length/3;for(let M=0;M<=r;M++){let _=M/r;for(let T=0;T<=a;T++){let L=T/a*2-1,I=E(_,L);h.push(I[0],I[1],I[2]);let U=S(_,L);p.push(U[0],U[1])}}for(let M=0;M<r;M++)for(let _=0;_<a;_++){let T=C+M*(a+1)+_,L=T+1,I=T+a+1,U=I+1;g.push(T,I,L,L,I,U)}},v=Math.hypot(u,e)/c,x=Math.hypot(l-d,e)/c;b((E,S)=>[S*m(E),y(E,S),f(E)],(E,S)=>[(S+1)/2*(l*2/o),E*v]),b((E,S)=>[-S*m(E),y(E,S),-f(E)],(E,S)=>[(S+1)/2*(l*2/o),E*v]),b((E,S)=>[-m(E),y(E,S),S*f(E)],(E,S)=>[(S+1)/2*(u*2/o),E*x]),b((E,S)=>[m(E),y(E,S),-S*f(E)],(E,S)=>[(S+1)/2*(u*2/o),E*x]);let w=new _e;return w.setAttribute("position",new de(h,3)),w.setAttribute("uv",new de(p,2)),w.setIndex(g),w.computeVertexNormals(),w}function hr(n,t,e){let{x:i=0,y:s=0,z:r=0,ry:a=0,w:o,d:c,h:l,rw:u=o*.42,lift:d=.5,tileColor:h=16777215,ridgeColor:p=4016716,gold:g=!0,finial:y=!1,shadow:m=!0,tileScale:f=1,ridgeTint:b=16777215}=e,v=Oe(t,i,s,r,a),x=ye(),w=R_(n,h,"roof_"+h+"_"+f),E=P_({w:o,d:c,h:l,rw:u,lift:d,tile:Math.max(.8,1.8*f),slopeTile:Math.max(.7,1.25*f)});j(v,E,w,{cast:m&&n.shadow});let S=De(n,"ridge_"+p,{color:p,roughness:.62,metalness:.2,map:x.roof,emissive:1053718,emissiveIntensity:.3}),C=o/2*1.07,M=c/2*1.07,_=se(.06+o*.011,.07,.17);if(u>.6){let T=u+.42;if(j(v,Et(T,.2+o*.008,.26),S,{y:l+.1,cast:!1}),g)for(let L of[-1,1]){j(v,Et(.16,.34+o*.008,.2),Fe(n),{x:L*(T/2-.04),y:l+.28,cast:!1});let I=new Ze(.1,.36,4);j(v,I,Fe(n),{x:L*(T/2+.02),y:l+.52,rz:L*-.35,cast:!1})}}else{let T=Oe(v,0,l+.06,0);j(T,new Le(.2,12,10),g?Fe(n):S,{y:.14,s:[1,.85,1]}),j(T,new ve(.03,.1,.34,8),g?Fe(n):S,{y:.42}),j(T,new Le(.075,10,8),g?Fe(n):S,{y:.62})}if(y&&u>.6&&(j(v,new Le(.17,12,10),Fe(n),{y:l+.36,s:[1,.9,1],cast:!1}),j(v,new Ze(.09,.34,8),Fe(n),{y:l+.62,cast:!1})),d>.08){let T=De(n,"hip_"+p,{color:p,roughness:.6,metalness:.22,map:x.roof,side:Kt});for(let L of[-1,1])for(let I of[-1,1]){let U=[];for(let W=0;W<=6;W++){let z=1-W/6,Q=1,et=l*(.3*z+.7*z*z)+d*Math.pow(1-z,3)*1;U.push(new P(L*Zt(C,u/2,z),et+.06,I*Zt(M,0,z)))}let k=new Gr(U),N=new fa(k,12,_,5,!1);j(v,N,T,{cast:!1}),g&&(j(v,new Le(_*1.55,8,6),Fe(n),{x:L*C,y:d+.06+_,z:I*M,cast:!1}),j(v,new Ze(_*1.1,_*4.6,5),Fe(n),{x:L*(C+.04),y:d+.2+_*1.8,z:I*(M+.04),rx:I*-.55,rz:L*-.55,cast:!1}))}}return v}function wh(n,t,{x:e=0,y:i=0,z:s=0,ry:r=0,s:a=1,color:o=16763274,glow:c=1,stone:l=10134426}={}){let u=Oe(t,e,i,s,r);u.scale.setScalar(a);let d=lr(n,l,"lampstone"),h=Yn(n,2762274,"lampdark");j(u,Et(.62,.16,.62),d,{y:.08,cast:n.shadow,recv:!0}),j(u,Et(.46,.12,.46),d,{y:.22}),j(u,Et(.22,1,.22),d,{y:.76,cast:n.shadow}),j(u,Et(.5,.12,.5),d,{y:1.32});let p=gs(n,"lamp_glow_"+o,{color:o,toneMapped:!1});j(u,Et(.36,.4,.36),p,{y:1.58});for(let[y,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])j(u,Et(.07,.46,.07),h,{x:y*.2,y:1.58,z:m*.2});j(u,Et(.52,.08,.52),d,{y:1.84});let g=new Ze(.46,.34,4);if(j(u,g,d,{y:2.06,ry:Math.PI/4,cast:n.shadow}),j(u,new Le(.06,8,6),Fe(n),{y:2.28}),c>0){let y=ye(),m=new yn({map:y.glow,color:o,transparent:!0,opacity:.62*c,blending:oe,depthWrite:!1,toneMapped:!1}),f=new bn(m);f.scale.set(2.4,2.4,1),f.position.set(0,1.6,0),f.renderOrder=6,u.add(f),n.anims.push(b=>{m.opacity=(.5+.12*Math.sin(b*2.1+e*.7+s))*c})}return u}function Ra(n,t,{x:e=0,y:i=0,z:s=0,s:r=1,color:a=16759144,glow:o=1,hang:c=0,tassel:l=!0}={}){let u=Oe(t,e,i,s);u.scale.setScalar(r);let d=ye(),h=gs(n,"lantern_"+a,{color:a,toneMapped:!1});j(u,new Le(.26,14,10),h,{s:[1,1.16,1]});let p=Yn(n,2825234,"lanternrib");for(let y=0;y<6;y++){let m=y/6*Math.PI*2;j(u,new sr(.262,.011,4,12,Math.PI),p,{rz:Math.PI/2,ry:m,s:[1,1.16,1],cast:!1})}let g=Fe(n);if(j(u,ms(.13,.17,.09,10),g,{y:.32}),j(u,ms(.17,.13,.09,10),g,{y:-.32}),l&&(j(u,ms(.014,.014,.26,5),Yn(n,6957602,"tassel"),{y:-.48}),j(u,new Le(.05,8,6),Yn(n,9058860,"tassel2"),{y:-.64,s:[.8,1.5,.8]})),c>0&&j(u,ms(.012,.012,c,5),Yn(n,2366486,"cord"),{y:.36+c/2}),o>0){let y=new yn({map:d.glow,color:a,transparent:!0,opacity:.6*o,blending:oe,depthWrite:!1,toneMapped:!1}),m=new bn(y);m.scale.set(2.6*r,2.6*r,1),m.renderOrder=6,u.add(m),n.anims.push(f=>{y.opacity=(.48+.14*Math.sin(f*2.4+e*1.3))*o})}return u}function Ca(n,t,{text:e,x:i=0,y:s=0,z:r=0,w:a=2.4,h:o=.82,ry:c=0,sub:l="",frame:u=!0,rx:d=0}={}){let h=Re(qd(e,{w:512,h:l?200:176,sub:l}),{wrap:"clamp",shared:!1,aniso:8}),p=new ge({map:h,toneMapped:!1}),g=new ie;if(g.position.set(i,s,r),g.rotation.set(d,c,0),t.add(g),j(g,new ae(a,o),p),u){let y=Aa(n,2891028,"plaque_frame");j(g,Et(a+.14,.09,.12),y,{y:o/2+.035,z:-.03}),j(g,Et(a+.14,.09,.12),y,{y:-o/2-.035,z:-.03}),j(g,Et(.09,o+.16,.12),y,{x:a/2+.035,z:-.03}),j(g,Et(.09,o+.16,.12),y,{x:-a/2-.035,z:-.03})}return g}function xs(n,t,{text:e,x:i=0,y:s=0,z:r=0,ry:a=0,h:o=6.6,w:c=.95,clothH:l=3,bg:u="#7b332b",bg2:d="#57231d",fg:h="#f0d79a",pole:p=!0,seed:g=1}={}){let y=Oe(t,i,s,r,a),m=Aa(n,4863271,"banner_pole"),f=lr(n,9607826,"banner_base");if(p){j(y,Et(.62,.22,.62),f,{y:.11,recv:!0,cast:n.shadow}),j(y,Et(.4,.16,.4),f,{y:.3});let _=ms(.055,.075,o,7);j(y,_,m,{y:o/2+.2,cast:n.shadow}),j(y,ms(.04,.04,c+.5,6),m,{y:o-.15,rz:Math.PI/2}),j(y,new Ze(.09,.34,6),Fe(n),{y:o+.42}),j(y,new Le(.075,8,6),Fe(n),{y:o+.2}),y.userData.clothTop=[0,o-.18,.06]}else y.userData.clothTop=[0,0,0];let b=Yd(e,{w:128,h:384,bg:u,bg2:d,fg:h,seed:g}),v=Re(b,{wrap:"clamp",shared:!1,aniso:4}),x=new Ne({map:v,side:Kt,roughness:.94,metalness:0,emissive:16777215,emissiveMap:v,emissiveIntensity:.12}),w=new ae(c,l,4,10);w.translate(0,-l/2,0);let E=new ft(w,x),S=y.userData.clothTop;E.position.set(S[0]+0,S[1]+.02,S[2]),E.castShadow=n.shadow,y.add(E);let C=w.attributes.position.array.slice(),M=g*1.7+i*.4;return n.anims.push(_=>{let T=w.attributes.position.array;for(let L=0;L<T.length;L+=3){let I=C[L],U=C[L+1],k=C[L+2],N=-U/l,W=Math.sin(_*2+N*3.2+M)*.26*N*N+Math.sin(_*1.27+I*2.1+M*.6)*.1*N;T[L]=I+Math.sin(_*1.6+N*2.4+M)*.1*N*N,T[L+1]=U,T[L+2]=k+W}w.attributes.position.needsUpdate=!0,w.computeVertexNormals()}),y.userData.cloth=E,y}function Yi(n,t,e,i,s,r=6){let a=$d.copy(e).sub(t),o=a.length();if(o<1e-4)return;let c=new ve(s,i,o,r,1,!1);wa.setFromUnitVectors(A_,a.clone().normalize()),Ta.compose(jd.copy(t).add(e).multiplyScalar(.5),wa,new P(1,1,1)),c.applyMatrix4(Ta),n.push(c)}function Zr(n,t,{x:e=0,y:i=0,z:s=0,h:r=8,lean:a=[.2,0],seed:o=1,scale:c=1,shadow:l=!0,sparse:u=!1,color:d=16777215}={}){let h=Ee(o*77+13),p=Oe(t,e,i,s),g=[],y=[],m=.17+r*.017,f=.045,b=5,v=[];for(let L=0;L<=b;L++){let I=L/b;v.push(new P(a[0]*Math.pow(I,1.55)*r*.36+(h()-.5)*.28*(1-I*.5),I*r*.97,a[1]*Math.pow(I,1.55)*r*.36+(h()-.5)*.28*(1-I*.5)))}for(let L=0;L<b;L++){let I=v[L],U=v[L+1];Yi(g,I,U,Zt(m,f,L/b),Zt(m,f,(L+1)/b),7)}for(let L=0;L<3;L++){let I=L/3*Math.PI*2+h();Yi(g,new P(Math.cos(I)*m*.4,.05,Math.sin(I)*m*.4),new P(Math.cos(I)*m*2.1,-.12,Math.sin(I)*m*2.1),m*.55,m*.22,5)}let x=(L,I,U=4)=>{for(let k=0;k<U;k++){let N=h()*Math.PI*2,W=-Math.PI/2+(h()-.5)*.55+(k===0?0:(h()-.5)*.9),z=I*(.8+h()*.5),Q=z*(.68+h()*.2),et=new ae(z,Q,1,1);Kr(et,{p:[L.x+(h()-.5)*I*.55,L.y+(h()-.5)*I*.26,L.z+(h()-.5)*I*.55],r:[W,N,(h()-.5)*.5]}),y.push(et)}},w=u?4:6;for(let L=0;L<w;L++){let I=.34+.58*(L/Math.max(1,w-1))+(h()-.5)*.08,U=L*2.35+h()*.9+o*.7,k=v[Math.min(b,Math.round(I*b))].clone();k.y=I*r*.97;let N=(1.2+h()*1.5)*(.75+r*.045),W=.25+h()*.5,z=new P(k.x+Math.cos(U)*N,k.y+N*W*.55,k.z+Math.sin(U)*N),Q=new P((k.x+z.x)/2,(k.y+z.y)/2-N*.1,(k.z+z.z)/2);Yi(g,k,Q,.085*(.6+r*.045),.05*(.6+r*.045),5),Yi(g,Q,z,.05*(.6+r*.045),.022,5);let et=(1.5+h()*1)*(.72+r*.045);x(z,et,4),h()>.45&&x(new P(Zt(k.x,z.x,.55),Zt(k.y,z.y,.55)+.15,Zt(k.z,z.z,.55)),et*.75,3)}let E=v[b].clone();x(new P(E.x,E.y+.2,E.z),(1.6+h()*.8)*(.72+r*.045),5),x(new P(E.x+(h()-.5)*1.4,E.y-.5,E.z+(h()-.5)*1.4),1.5*(.72+r*.045),3);let S=ye(),C=De(n,"bark",{map:S.bark,color:9075304,roughness:.96,metalness:0}),M=qr(n,"pineleaf",()=>new Ne({map:S.needle,color:d,alphaTest:.34,side:Kt,roughness:1,metalness:0,transparent:!1})),_=j(p,ni(g),C,{cast:l&&n.shadow,recv:!1}),T=j(p,ni(y),M,{cast:l&&n.shadow});return p.scale.setScalar(c),p.userData={tMesh:_,lMesh:T},p}function Th(n,t,{x:e=0,y:i=0,z:s=0,h:r=9,r:a=.45,seed:o=2,canopyY:c=.68,canopyR:l=1.1,leafSize:u=3.4,shadow:d=!0,roots:h=!0,lean:p=[.1,0],color:g=16777215,fog:y=!0}={}){let m=Ee(o*53+9),f=Oe(t,e,i,s),b=[],v=[],x=5,w=[];for(let U=0;U<=x;U++){let k=U/x;w.push(new P(p[0]*Math.pow(k,1.4)*r*.3+(m()-.5)*.3*(1-k*.6),k*r,p[1]*Math.pow(k,1.4)*r*.3+(m()-.5)*.3*(1-k*.6)))}for(let U=0;U<x;U++){let k=w[U],N=w[U+1];Yi(b,k,N,Zt(a,a*.6,U/x),Zt(a,a*.6,(U+1)/x),8)}if(h)for(let U=0;U<5;U++){let k=U/5*Math.PI*2+m()*.6,N=a*(2.2+m()*1.4);Yi(b,new P(Math.cos(k)*a*.35,a*.55,Math.sin(k)*a*.35),new P(Math.cos(k)*N,-.18,Math.sin(k)*N),a*.55,a*.2,6)}let E=w[Math.round(x*c*.9)].clone(),S=w[x],C=5,M=[];for(let U=0;U<C;U++){let k=U/C*Math.PI*2+m()*.8,N=r*(.16+m()*.14)*l,W=new P(E.x+Math.cos(k)*N,E.y+N*(.55+m()*.35),E.z+Math.sin(k)*N),z=new P((E.x+W.x)/2,(E.y+W.y)/2+.2,(E.z+W.z)/2);Yi(b,E,z,a*.5,a*.32,6),Yi(b,z,W,a*.32,a*.12,5),M.push(W)}M.push(new P(S.x,S.y+.3,S.z));let _=(U,k)=>{for(let N=0;N<5;N++){let W=k*(.75+m()*.55),z=new ae(W,W*(.72+m()*.3));Kr(z,{p:[U.x+(m()-.5)*k*.8,U.y+(m()-.5)*k*.6,U.z+(m()-.5)*k*.8],r:[-Math.PI/2+(m()-.5)*1.3,m()*Math.PI*2,(m()-.5)*.8]}),v.push(z)}};for(let U of M)_(U,u*(.8+m()*.4));_(new P(S.x,S.y-.6,S.z),u*1.1);let T=ye(),L=De(n,"bark2",{map:T.bark,color:9075304,roughness:.96,metalness:0}),I=qr(n,"broadleaf",()=>new Ne({map:T.leaf,color:g,alphaTest:.34,side:Kt,roughness:1,metalness:0}));return j(f,ni(b),L,{cast:d&&n.shadow}),j(f,ni(v),I,{cast:d&&n.shadow}),f}function ii(n,t,{x:e=0,y:i=0,z:s=0,sx:r=1,sy:a=1,sz:o=1,seed:c=1,ry:l=0,color:u=9081740,shadow:d=!1,detail:h=2,mat:p,flat:g=!1}={}){let y=Ee(c*31+3),m=new Xi(1,h),f=m.attributes.position,b=y()*10,v=y()*10,x=y()*5,w=y()*5;for(let S=0;S<f.count;S++){let C=f.getX(S),M=f.getY(S),_=f.getZ(S),L=.72+I_(C*1.7+x,M*1.7+b,_*1.7+v,3)*.56;C*=L,M*=L,_*=L,M<-.3&&(M=-.3+(M+.3)*.5),f.setXYZ(S,C,M,_)}m.computeVertexNormals(),m.scale(r,a,o);let E=p||ys(n,u);return j(t,m,E,{x:e,y:i,z:s,ry:l,cast:d,recv:!0})}function I_(n,t,e,i=3){let s=0,r=.5,a=0;for(let o=0;o<i;o++)s+=r*(.5+.5*Math.sin(n*1.7+o*2.1)*Math.cos(t*1.9+o*1.3)*Math.sin(e*1.5+o*.7)),a+=r,r*=.5,n*=1.9,t*=1.9,e*=1.9;return s/a}function Ah(n,t,{x:e=0,y:i=0,z:s=0,w:r=5,n:a=12,rise:o=.18,run:c=.42,mat:l,shadow:u=!0}={}){let d=l||lr(n,10134172,"stepstone"),h=[];for(let y=0;y<a;y++){let m=Et(r,o+.02,c+.02,[r/2.2,.85]);Kr(m,{p:[0,(y+.5)*o,-(y+.5)*c]}),h.push(m)}let p=ni(h);return{mesh:j(t,p,d,{x:e,y:i,z:s,cast:u&&n.shadow,recv:!0}),top:i+a*o,endZ:s-a*c}}function Jr(n,t,{x0:e,z0:i,x1:s,z1:r,y:a=0,h:o=1,mat:c,posts:l=!0,postEvery:u=1.6,thick:d=.09}={}){let h=s-e,p=r-i,g=Math.hypot(h,p),y=Math.atan2(h,p),m=Math.atan2(-p,h),f=Oe(t,e,a,i,m),b=c||Aa(n,5060135,"railwood");j(f,Et(g,d,d*1.1),b,{x:g/2,y:o,cast:n.shadow}),j(f,Et(g,d*.8,d),b,{x:g/2,y:o*.55}),j(f,Et(g,d*.9,d),b,{x:g/2,y:o*.18});let v=Math.max(2,Math.round(g/u));for(let x=0;x<=v;x++){let w=x/v*g;j(f,Et(d*1.5,o+.16,d*1.5),b,{x:w,y:(o+.16)/2,cast:n.shadow}),j(f,new Ze(d*1.3,.18,4),Fe(n),{x:w,y:o+.26,ry:Math.PI/4})}return f}function Pa(n,t,{x:e=0,y:i=0,z:s=0,len:r=1.9,tilt:a=.14,tiltZ:o=0,yaw:c=0,scale:l=1,glow:u=0,giant:d=!1,stoneBase:h=!1,mat:p,runeGlow:g=0}={}){let y=Oe(t,e,i,s,c),m=p||Sh(n),f=Fe(n),b=Yn(n,2760474,"swordwrap"),v=Oe(y),x=r*.76,w=d?r*.085:.085,E=d?r*.022:.022,S=Et(w,x,E,[1,1]);j(v,S,m,{y:r*.18+x/2});let C=new Ze(w*.71,r*.1,4);if(j(v,C,m,{y:r*.18+x+r*.05,ry:Math.PI/4,s:[1,1,E/w*1.1]}),j(v,Et(d?r*.24:.28,d?.22:.045,d?.2:.075),f,{y:r*.18-.02}),j(v,ms(d?.085:.034,d?.1:.04,r*.18,7),b,{y:r*.18-r*.09}),j(v,new Le(d?.13:.055,8,6),f,{y:r*.18-r*.185}),g>0||d){let M=gs(n,"sword_rune",{color:16769704,toneMapped:!1,transparent:!0,opacity:.75,blending:oe,depthWrite:!1});for(let _=0;_<(d?6:3);_++){let T=r*.3+x*(_+.5)/(d?6:3)*.8;j(v,Et(w*.34,d?.42:.12,E*1.4),M,{y:T,order:4})}}if(v.rotation.x=a,v.rotation.z=o,v.position.y=-r*.16,y.scale.setScalar(l),h){let M=ys(n,8358018,"swordstone");j(y,new Xi(.42,1),M,{y:.06,s:[1.1,.5,1],recv:!0})}if(u>0){let M=ye(),_=new yn({map:M.star,color:14216432,transparent:!0,opacity:.5*u,blending:oe,depthWrite:!1,toneMapped:!1}),T=new bn(_);T.scale.setScalar((d?3.4:.85)*u*(.8+.4*L_(e+s))),T.position.set(0,r*.62,.08),T.renderOrder=5,y.add(T);let L=e*1.3+s*.7;n.anims.push(I=>{let U=.5+.5*Math.sin(I*1.7+L);_.opacity=(.12+.5*U*U)*u,T.scale.setScalar((d?3.4:.85)*u*(.7+.5*U))})}return y}function L_(n){let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Rh(n,t,{from:e,to:i,sag:s=.8,links:r=0,mat:a,radius:o=.065,thickness:c=.02,spacing:l=.16}={}){let u=new P(...e),d=new P(...i),h=u.distanceTo(d),p=r||Math.max(5,Math.round(h/l)),g=a||Yr(n,"chainiron"),y=u.clone().add(d).multiplyScalar(.5);y.y-=s*2;let m=new ir(u,y,d),f=new sr(o,c,5,10),b=new Wi(f,g,p),v=new qt,x=new hn,w=new P,E=new P,S=new P,C=new P,M=new P,_=new P(0,1,0);for(let T=0;T<p;T++){let L=(T+.5)/p;m.getPoint(L,w),m.getTangent(L,E).normalize(),S.copy(E);let I=T%2===0?1:-1;M.crossVectors(S,_),M.lengthSq()<1e-4&&M.set(1,0,0),M.normalize(),I<0&&M.multiplyScalar(-1),C.crossVectors(M,S).normalize(),v.makeBasis(S.clone().multiplyScalar(1.45),C,M),v.setPosition(w),b.setMatrixAt(T,v)}return b.instanceMatrix.needsUpdate=!0,b.castShadow=!1,t.add(b),b}function En(n,t,{x:e=0,y:i=0,z:s=0,color:r=16761466,size:a=2,opacity:o=.5,map:c="glow",order:l=6,pulse:u=0,phase:d=0}={}){let h=ye(),p=new yn({map:h[c],color:r,transparent:!0,opacity:o,blending:oe,depthWrite:!1,toneMapped:!1}),g=new bn(p);return g.position.set(e,i,s),g.scale.set(a,a,1),g.renderOrder=l,t.add(g),u&&n.anims.push(y=>{p.opacity=o*(1-u+u*(.5+.5*Math.sin(y*2.3+d)))}),g}var Ch=(n,t)=>{let e=n&&n.quality?n.quality.mob:n&&n.mobile?.5:1;return e>=1?t:Math.max(e<.5?2:3,Math.round(t*e))},U_=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,N_=`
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
  // 地平线微光带
  col += uSunColor * uHorizonBand * exp(-abs(h + 0.015) * 24.0) * 0.35;
  vec3 sd3 = normalize(uSunDir);
  float sd = max(dot(d, sd3), 0.0);
  float core = pow(sd, uSunPow);
  float halo = pow(sd, 22.0);
  float broad = pow(sd, 4.0);
  col += uSunColor * (core * 3.6 + halo * 0.55 + broad * 0.28) * uSunGlow;
  // H-05 大气散射：近日晕层 + 地平线薄霭，减少远景平涂感
  col += uSunColor * pow(sd, 64.0) * 0.16 * uSunGlow * (0.55 + 0.45 * smoothstep(-0.06, 0.28, h));
  col = mix(col, uHorizon, 0.1 * exp(-abs(h + 0.02) * 20.0));
  // 云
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
  // 星（在网格内取小圆点，避免整格方块）
  vec2 sp = d.xz / max(0.06, d.y + 0.14) * 44.0;
  vec2 sf = fract(sp) - 0.5;
  float st = hash21(floor(sp));
  float tw = 0.62 + 0.38 * sin(uTime * 1.6 + st * 43.0);
  float sdot = smoothstep(0.2, 0.03, length(sf));
  col += vec3(0.82, 0.9, 1.0) * sdot * smoothstep(0.975, 0.998, st) * uStars * tw * smoothstep(0.18, 0.55, h);
  // 雷光
  if (uFlash > 0.001) {
    float fn = fbm((cuv * 1.25 + 2.0) * 1.35 + 4.0);
    col += vec3(0.6, 0.72, 1.0) * uFlash * (0.12 + 0.95 * smoothstep(0.22, 0.95, fn)) * smoothstep(-0.03, 0.4, h);
  }
  // 抖动：压住天空渐变色带
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 200.0;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Qd(n,t={}){let{top:e="#243a4e",mid:i="#5b7688",horizon:s="#d8c4a6",bottom:r="#8a9490",sunDir:a=[.4,.18,-.85],sunColor:o="#ffd9a8",sunGlow:c=1,sunPow:l=1400,cloudColor:u="#f2e6d0",cloudDark:d="#66727e",cloudWarm:h="#ffd0a0",cloudAmt:p=.5,cloudScale:g=1.15,stars:y=0,horizonBand:m=.6}=t,f={uTop:{value:new ot(e)},uMid:{value:new ot(i)},uHorizon:{value:new ot(s)},uBottom:{value:new ot(r)},uSunColor:{value:new ot(o)},uSunDir:{value:new P(a[0],a[1],a[2]).normalize()},uCloudColor:{value:new ot(u)},uCloudDark:{value:new ot(d)},uCloudWarm:{value:new ot(h)},uTime:{value:0},uSunPow:{value:l},uSunGlow:{value:c},uCloudAmt:{value:p},uCloudScale:{value:g},uStars:{value:y},uFlash:{value:0},uHorizonBand:{value:m}},b=new $e({uniforms:f,vertexShader:U_,fragmentShader:N_,side:Je,depthWrite:!1,depthTest:!1,fog:!1}),v=new ft(new Le(320,40,24),b);return v.frustumCulled=!1,v.renderOrder=-100,v.position.copy(n.camera.position),n.scene.add(v),n.sky={mesh:v,u:f},n.anims.push(x=>{f.uTime.value=x,v.position.copy(n.camera.position)}),n.sky}function tf(n,t={}){let{radius:e=220,height:i=92,y:s=-38,seed:r=1,peaks:a=5,colorTop:o="#93aab2",colorBot:c="#6f8794",trees:l=!0,treeColor:u="#3f5964",opacity:d=1,renderOrder:h=-20,heroIndex:p=null}=t,g=Kd({w:2048,h:512,seed:r,peaks:a,colorTop:o,colorBot:c,trees:l,treeColor:u,height:.8,base:.95,fade:.55}),y=Re(g,{wrap:"x",shared:!1,aniso:2}),m=new ve(e,e,i,64,1,!0),f=new ge({map:y,transparent:!0,depthWrite:!1,side:Je,fog:!1,opacity:d,toneMapped:!0}),b=new ft(m,f);return b.position.y=s+i/2,b.renderOrder=h,b.frustumCulled=!1,n.scene.add(b),b}function ef(n,t,e={}){let{count:i=8,x:s=[-20,20],y:r=[.5,3],z:a=[-20,0],size:o=[10,22],color:c="#e2e8e2",opacity:l=.2,seed:u=1,order:d=20,drift:h=[1.2,.35],speed:p=1}=e,g=ye(),y=Ee(u*71+3),m=new yn({map:g.cloud,color:c,transparent:!0,opacity:l,depthWrite:!1,fog:!1,toneMapped:!0}),f=Oe(t),b=[],v=Ch(n,i);for(let x=0;x<v;x++){let w=new bn(m),E=Zt(o[0],o[1],y());w.scale.set(E,E*(.42+y()*.2),1);let S=Zt(s[0],s[1],y()),C=Zt(r[0],r[1],y()),M=Zt(a[0],a[1],y());w.position.set(S,C,M),w.renderOrder=d+Math.floor(y()*3),f.add(w),b.push({sp:w,bx:S,by:C,bz:M,ph:y()*Math.PI*2,k:.5+y()*.7})}return n.anims.push(x=>{for(let w of b)w.sp.position.x=w.bx+Math.sin(x*.07*p+w.ph)*h[0]*w.k*3,w.sp.position.y=w.by+Math.sin(x*.11*p+w.ph*1.7)*.5,w.sp.position.z=w.bz+Math.cos(x*.05*p+w.ph)*h[1]*w.k*3}),f}function nf(n,t,e={}){let{y:i=-7,spread:s=7,rMin:r=16,rMax:a=58,count:o=24,size:c=[16,34],color:l="#f2ead8",opacity:u=.42,seed:d=1,angle:h=[-Math.PI,Math.PI],plane:p=null,order:g=-5,drift:y=3}=e,m=ye(),f=Ee(d*37+11),b=Oe(t);if(p){let{y:E=i+1.5,size:S=240,opacity:C=.5,color:M=l}=p,_=m.cloud.clone();_.wrapS=_.wrapT=ei,_.repeat.set(5,5),_.needsUpdate=!0;let T=new ae(S,S,1,1),L=new ge({map:_,color:M,transparent:!0,opacity:C,depthWrite:!1,fog:!1,toneMapped:!0}),I=new ft(T,L);I.rotation.x=-Math.PI/2,I.position.y=E,I.renderOrder=g-2,b.add(I),n.anims.push(U=>{_.offset.x=U*.004%1,_.offset.y=U*.002%1})}let v=new yn({map:m.cloud,color:l,transparent:!0,opacity:u,depthWrite:!1,fog:!1,toneMapped:!0}),x=[],w=Ch(n,o);for(let E=0;E<w;E++){let S=new bn(v),C=Zt(h[0],h[1],f()),M=Zt(r,a,Math.pow(f(),.8)),_=Zt(c[0],c[1],f());S.scale.set(_,_*(.34+f()*.18),1);let T=Math.cos(C)*M,L=Math.sin(C)*M,I=i+(f()-.5)*s;S.position.set(T,I,L),S.renderOrder=g+Math.floor(f()*3),b.add(S),x.push({sp:S,bx:T,by:I,bz:L,ph:f()*Math.PI*2,k:.5+f()*.8})}return n.anims.push(E=>{for(let S of x)S.sp.position.x=S.bx+Math.sin(E*.045+S.ph)*y*S.k,S.sp.position.z=S.bz+Math.cos(E*.04+S.ph*1.4)*y*.6*S.k,S.sp.position.y=S.by+Math.sin(E*.09+S.ph)*.4}),b}function Ph(n,t,e={}){let{count:i=40,area:s={x:[-6,6],y:[.4,3.2],z:[-6,6]},center:r=[0,0,0],color:a=16769162,size:o=.17,opacity:c=.9,speed:l=.35,rise:u=.12,seed:d=1,twinkle:h=.6,order:p=0,additive:g=!0}=e,y=ye(),m=Ee(d*43+5),f=Ch(n,i),b=new Float32Array(f*3),v=new Float32Array(f*3),x=[],w=new ot(a);for(let M=0;M<f;M++){let _=r[0]+Zt(s.x[0],s.x[1],m()),T=r[1]+Zt(s.y[0],s.y[1],m()),L=r[2]+Zt(s.z[0],s.z[1],m());x.push({bx:_,by:T,bz:L,ph:m()*Math.PI*2,k:.4+m()*.8,y0:T}),b[M*3]=_,b[M*3+1]=T,b[M*3+2]=L}let E=new _e;E.setAttribute("position",new Wt(b,3)),E.setAttribute("color",new Wt(v,3));let S=new Vr({map:y.spore,color:16777215,size:o,sizeAttenuation:!0,transparent:!0,opacity:c,blending:g?oe:In,depthWrite:!1,toneMapped:!1,vertexColors:!0}),C=new ds(E,S);return C.frustumCulled=!1,C.renderOrder=p,t.add(C),n.anims.push(M=>{let _=E.attributes.position.array,T=E.attributes.color.array;for(let L=0;L<x.length;L++){let I=x[L];_[L*3]=I.bx+Math.sin(M*.33*I.k+I.ph)*.7+Math.sin(M*.71+I.ph*2.1)*.25,_[L*3+1]=I.by+Math.sin(M*.41*I.k+I.ph*1.7)*.4+u*Math.sin(M*.13+I.ph),_[L*3+2]=I.bz+Math.cos(M*.27*I.k+I.ph*1.3)*.7;let U=.45+.55*Math.pow(.5+.5*Math.sin(M*(.9+I.k*.8)+I.ph*3),2),k=1-h+h*U;T[L*3]=w.r*k,T[L*3+1]=w.g*k,T[L*3+2]=w.b*k}E.attributes.position.needsUpdate=!0,E.attributes.color.needsUpdate=!0}),C}var sf=`
varying vec2 vUv; varying float vDist; varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,z_=`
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
  // H-05 水面：掠射角菲涅尔映天色 + 两层细碎高光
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
}`;function rf(n,t,e={}){let{x:i=0,y:s=.02,z:r=0,w:a=10,d:o=8,ry:c=0,deep:l="#12343a",shallow:u="#3f6f72",sky:d="#b6cfc8",opacity:h=.86,speed:p=.6,ripple:g=1}=e,y=n.scene.fog,m=new $e({uniforms:{uTime:{value:0},uOpacity:{value:h},uSpeed:{value:p},uRipple:{value:g},uDeep:{value:new ot(l)},uShallow:{value:new ot(u)},uSky:{value:new ot(d)},uFog:{value:y?y.color:new ot("#9aadae")},uFogDensity:{value:y&&y.isFogExp2?y.density:.01}},vertexShader:sf,fragmentShader:z_,transparent:!0,depthWrite:!1,fog:!1}),f=new ft(new ae(a,o,1,1),m);return f.rotation.x=-Math.PI/2,f.rotation.z=c,f.position.set(i,s,r),f.renderOrder=1,t.add(f),n.anims.push(b=>{m.uniforms.uTime.value=b}),f}var F_=`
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
}`;function of(n,t,e={}){let{x:i=0,y:s=0,z:r=0,w:a=3.4,h:o=11,ry:c=0,dark:l="#4c737c",light:u="#e6f2f0",opacity:d=.95}=e,h=n.scene.fog,p=new $e({uniforms:{uTime:{value:0},uOpacity:{value:d},uDark:{value:new ot(l)},uLight:{value:new ot(u)},uFog:{value:h?h.color:new ot("#9aadae")},uFogDensity:{value:h&&h.isFogExp2?h.density:.01}},vertexShader:sf,fragmentShader:F_,transparent:!0,depthWrite:!1,side:Kt,fog:!1}),g=new ae(a,o,1,1);g.translate(0,o/2,0);let y=new ft(g,p);return y.position.set(i,s,r),y.rotation.y=c,y.renderOrder=3,t.add(y),n.anims.push(m=>{p.uniforms.uTime.value=m}),y}function af(n,t,{id:e,label:i,x:s,y:r,z:a,color:o="#ffe4b2",phase:c=0,beam:l=!0}={}){let u=ye(),d=Oe(t,s,r,a),h=new ot(o),p=(S,C,M,_,T,L)=>{let I=new yn({map:u[S],color:C,transparent:!0,opacity:M,blending:oe,depthWrite:!1,toneMapped:!1}),U=new bn(I);return U.scale.set(_,T,1),U.renderOrder=L,d.add(U),{sp:U,m:I}},g=p("glow",h,.62,1.5,1.5,7),y=p("star",new ot("#fff3d6"),.8,1.35,1.35,8),m=p("glow",new ot("#fff9ec"),.95,.5,.5,9),f=null;l&&(f=p("beam",h,.42,.75,3.4,6),f.sp.center.set(.5,.08),f.sp.position.y=0);let b=new ae(1.6,1.6),v=new ge({map:u.glow,color:h,transparent:!0,opacity:.32,blending:oe,depthWrite:!1,toneMapped:!1}),x=new ft(b,v);x.rotation.x=-Math.PI/2,x.position.y=-1.2,x.renderOrder=5,d.add(x);let w=r;n.anims.push(S=>{let C=Math.sin(S*1.05+c)*.11;d.position.y=w+C;let M=.5+.5*Math.sin(S*1.55+c*1.7);g.m.opacity=.5+.24*M,g.sp.scale.setScalar(1.4+.28*M),y.m.opacity=.55+.4*M,y.sp.scale.setScalar(1.15+.45*M),y.sp.material.rotation=S*.22+c,m.m.opacity=.8+.2*M,f&&(f.m.opacity=.3+.16*M),v.opacity=.2+.14*M,x.scale.setScalar(.9+.14*M)});let E={id:e,label:i,root:d,pos:new P(s,r,a),phase:c,el:null,seen:!1,near:!1};return n.points.push(E),E}function Ih(n,t,e={}){let{x:i=0,y:s=.04,z:r=0,size:a=13,opacity:o=.85,spin:c=.025,pulse:l=.22,order:u=2,tone:d="#ffe2ad",tone2:h="#ffb878",color:p=16777215}=e,g=Zd(1024,{tone:d,tone2:h,glow:.9}),y=Re(g,{wrap:"clamp",shared:!1,aniso:8}),m=new ge({map:y,color:p,transparent:!0,opacity:o,blending:oe,depthWrite:!1,toneMapped:!1,side:Kt}),f=new ae(a,a,1,1),b=new ft(f,m);return b.rotation.x=-Math.PI/2,b.position.set(i,s,r),b.renderOrder=u,t.add(b),n.anims.push(v=>{c&&(b.rotation.z=v*c),m.opacity=o*(1-l*.5+l*.5*Math.sin(v*1.35))}),b}function _s(n,t,{x:e=0,y:i=2,z:s=0,color:r=16757865,intensity:a=10,distance:o=12,decay:c=2,flicker:l=0,phase:u=0}={}){let d=new xa(new ot(r),a,o,c);if(d.position.set(e,i,s),t.add(d),l){let h=a;n.anims.push(p=>{d.intensity=h*(1-l+l*(.55+.45*Math.sin(p*7.3+u)*Math.sin(p*3.1+u*1.7)))})}return d}function cf(){let n=[];return{arr:n,add:(e,i,s,r)=>n.push(Kr(e,{p:i||[0,0,0],r:s||[0,0,0],s:r===void 0?1:r}))}}function lf(n,t,{x:e=0,y:i=0,z:s=0,ry:r=0,s:a=.86,color:o=10003098}={}){let c=Oe(t,e,i,s,r);c.scale.setScalar(a);let l=lr(n,o,"lionstone"),u=Yn(n,2301724,"lioneye"),d=cf(),h=(f,b=12)=>new Le(f,b,Math.max(7,b-2)),p=(f,b,v)=>new Ie(f,b,v);d.add(p(1.42,.2,1.96),[0,.1,0]),d.add(p(1.16,.52,1.66),[0,.46,0]),d.add(p(1.5,.16,2.04),[0,.8,0]);for(let f of[-1,1])for(let b of[-1,1])d.add(h(.12,8),[f*.62,.5,b*.74],null,[1,.9,1]);let g=.88;d.add(h(.52,14),[0,g+.5,-.36],null,[.96,1.14,1.16]),d.add(h(.46,14),[0,g+.76,.06],null,[.96,1.06,1.28]),d.add(h(.44,14),[0,g+.92,.34],null,[.9,1,.96]);for(let f of[-1,1])d.add(new ve(.13,.17,.8,8),[f*.27,g+.42,.52],[.14,0,f*-.05]),d.add(h(.16,10),[f*.27,g+.09,.65],null,[1.18,.66,1.36]),d.add(h(.16,10),[f*.33,g+.09,-.2],null,[1.12,.66,1.4]),d.add(new ve(.17,.22,.44,8),[f*.33,g+.26,-.24],[.35,0,0]);let y=g+1.38;d.add(h(.37,16),[0,y,.35],null,[.98,.98,1.02]),d.add(h(.28,12),[0,y-.09,.67],null,[.88,.74,.84]),d.add(h(.13,10),[0,y-.01,.86],null,[1.05,.82,.7]),d.add(p(.36,.11,.22),[0,y+.13,.63],[.22,0,0]),d.add(h(.16,10),[0,y-.27,.62],null,[1.02,.74,.82]);for(let f of[-1,1])d.add(new Ze(.1,.24,6),[f*.28,y+.3,.28],[.15,0,f*-.45]);for(let f=0;f<12;f++){let b=f/12*Math.PI*2;d.add(h(.16,8),[Math.cos(b)*.43,y+.12+Math.sin(b*2+.4)*.17,.1+Math.sin(b)*.34],null,[1,.92,1])}for(let f=0;f<7;f++){let b=(f/6-.5)*2.3;d.add(h(.17,8),[Math.sin(b)*.46,y-.22-Math.abs(b)*.12,.06+Math.cos(b)*.12],null,[.95,1.04,.95])}for(let f=0;f<4;f++)d.add(h(.15-f*.012,8),[.05*f,g+.86+f*.03,-.72-f*.09],null,[1,.9,1]);d.add(h(.17,12),[.27,g+.14,.76],null,[1,1,1]),j(c,ni(d.arr),l,{cast:n.shadow,recv:!0});let m=cf();for(let f of[-1,1])m.add(h(.052,8),[f*.17,y+.07,.69]);return j(c,ni(m.arr),u,{}),c}function B_(n){let i=Dn(256,640),s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,640);r.addColorStop(0,"#414b48"),r.addColorStop(.5,"#38423f"),r.addColorStop(1,"#2c3432"),s.fillStyle=r,s.fillRect(0,0,256,640);let a=Ee(77);for(let u=0;u<240;u++){let d=a()*256,h=a()*640,p=1+a()*8;s.fillStyle=a()>.5?`rgba(200,205,190,${.02+a()*.05})`:`rgba(10,14,12,${.05+a()*.1})`,s.beginPath(),s.arc(d,h,p,0,7),s.fill()}for(let u=0;u<26;u++){let d=a()*256,h=a()*640*.5;s.strokeStyle=`rgba(20,26,20,${.12+a()*.16})`,s.lineWidth=1+a()*2,s.beginPath(),s.moveTo(d,h),s.lineTo(d+(a()-.5)*10,h+40+a()*160),s.stroke()}for(let u=0;u<40;u++){let d=a()*256,h=640-a()*90;s.fillStyle=`rgba(70,96,58,${.15+a()*.3})`,s.beginPath(),s.arc(d,h,4+a()*14,0,7),s.fill()}let o=4,c=3;s.textAlign="center",s.textBaseline="middle",s.font='600 42px "Lingxu Serif","Noto Serif SC","Songti SC","STSong","SimSun",serif';for(let u=0;u<o;u++){let d=206-u*52;for(let h=0;h<c;h++){let p=n[(u*c+h)%n.length],g=92+h*150;s.fillStyle="rgba(8,10,9,0.85)",s.fillText(p,d+2,g+2),s.fillStyle="rgba(214,201,168,0.68)",s.fillText(p,d,g)}}s.strokeStyle="rgba(8,10,9,0.7)",s.lineWidth=2,s.beginPath(),s.moveTo(0,60),s.lineTo(60,90),s.lineTo(96,80),s.lineTo(130,120),s.stroke(),s.beginPath(),s.moveTo(210,0),s.lineTo(190,60),s.lineTo(220,100),s.stroke();let l=s.createLinearGradient(0,640*.72,0,640);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(6,10,9,0.75)"),s.fillStyle=l,s.fillRect(0,0,256,640),i}function Ia(n,t,{x:e=0,y:i=0,z:s=0,ry:r=0,tilt:a=.1,h:o=2.5,w:c=1.05,names:l=["陆青崖","沈无咎","柳三更","白露","顾长风","谢无衣","陈拾","阿蘅","周衍","苏晚","闻人渡","小满"],seed:u=1,text:d=!0}={}){let h=Oe(t,e,i,s,r),p=lr(n,6910831,"stele_stone"),g=ys(n,6187365,"stele_cliff");j(h,Et(c+.62,.32,.78,[2,1]),p,{y:.16,cast:n.shadow,recv:!0}),j(h,Et(c+.34,.2,.6,[2,1]),p,{y:.42,cast:n.shadow,recv:!0});let y=Oe(h,0,.52,0);y.rotation.x=a,y.rotation.z=a*.7;let m=o*.78;if(j(y,Et(c,m,.26,[1.2,2.4]),p,{y:m/2,cast:n.shadow,recv:!0}),d){let f=Re(B_(l),{wrap:"clamp",shared:!1,aniso:8}),b=new Ne({map:f,roughness:.92,metalness:.02,emissive:16777215,emissiveMap:f,emissiveIntensity:.1});j(y,new ae(c*.94,m*.96),b,{y:m/2,z:.136})}return j(y,Et(c*.86,.36,.24),g,{x:-.1,y:m+.12,z:.02,rx:.22,rz:-.16,cast:n.shadow}),j(y,Et(c*.5,.3,.22),g,{x:.24,y:m+.06,z:-.06,rx:.1,rz:.3,cast:n.shadow}),j(h,new Xi(.34,1),g,{x:.72,y:.14,z:.5,s:[1.1,.55,.9],recv:!0}),j(h,new Xi(.24,1),g,{x:-.78,y:.1,z:.42,s:[1.2,.5,.9],recv:!0}),h}var Dh=[{id:"gate",ch:"壹",name:"山门 · 云阶",sub:"石阶自云里下来，人自石阶上进去。"},{id:"sword",ch:"贰",name:"剑冢 · 万剑",sub:"千百柄剑插在土里，都在等一个能拔它们的人。"},{id:"backhill",ch:"叁",name:"后山 · 三界门",sub:"三界门径并立在山坳里，风从三道门里各走各的。"}],Sn={x:0,z:-27,r:10},ke={x:0,z:-58,y:-.8,rx:24,rz:12.5},Ss=[{id:"gate_arch",label:"山门牌坊",zone:"gate",text:"三十丈牌坊，匾书「灵墟」。石阶自云里下来，人自石阶上进去。"},{id:"gate_steps",label:"石阶云海",zone:"gate",text:"云海在阶下翻涌。山门之外，已是人间。"},{id:"giant_sword",label:"剑冢巨剑",zone:"sword",text:"四十二丈折剑镇于冢心，四条粗铁索锁着山骨。"},{id:"sword_array",label:"剑阵石台",zone:"sword",text:"残阵尚转，九柄插剑在土里等一个能拔它们的人。"},{id:"three_gates",label:"三界门",zone:"backhill",text:"心渊、剑狱、烬灯，三道门径并立；风从三道门里各走各的。"},{id:"heart_tower",label:"心渊塔",zone:"backhill",text:"塔立深潭之心，三层灯火照不见底。"}],Uh=320,Nh=200,Ki=128,Zi=96,vs=Uh/2,Ms=Nh/2,bs=Uh/Ki,Es=Nh/Zi,Un=Ki+1,hf=Zi+1,Ei={grassA:new ot("#3f5442"),grassB:new ot("#788b5c"),rock:new ot("#747e75"),rockD:new ot("#46555a"),slab:new ot("#8f9188"),scorch:new ot("#181410"),scorchGold:new ot("#3c2a1a"),scorchCyan:new ot("#1e2d32"),bed:new ot("#243638")};function Lh(n,t,e,i,s,r,a){return(1-Xe(s,s+a,Math.abs(n-e)))*(1-Xe(r,r+a,Math.abs(t-i)))}function Si(n,t,e,i,s,r){let a=s-e,o=r-i,c=se(((n-e)*a+(t-i)*o)/(a*a+o*o||1),0,1);return Math.hypot(n-(e+a*c),t-(i+o*c))}function k_(n,t,e,i,s,r,a,o){let c=(p,g,y,m)=>p*m-g*y,l=c(e-n,i-t,s-n,r-t),u=c(e-n,i-t,a-n,o-t),d=c(a-s,o-r,n-s,t-r),h=c(a-s,o-r,e-s,i-r);return(l>0&&u<0||l<0&&u>0)&&(d>0&&h<0||d<0&&h>0)?0:Math.min(Si(n,t,s,r,a,o),Si(e,i,s,r,a,o),Si(s,r,n,t,e,i),Si(a,o,n,t,e,i))}function V_(n,t){let e=We(n*.018,t*.018,4,11)*2.6+.3;e+=Xe(48,134,Math.abs(n))*27*(.55+.45*We(n*.026,t*.026,3,3)),e+=Xe(66,100,t)*21*(.6+.4*We(n*.02,t*.02,3,7)),e+=Xe(68,100,-t)*34*(.55+.45*We(n*.024,t*.02,3,9)),e=Zt(e,.45,Lh(n,t,0,50,10,8,4)*.93),e=Zt(e,1.6,Lh(n,t,0,38.5,9,4.6,3.2)*.97);{let i=Si(n,t,0,33,14,4),r=1.6+se((33-t)/29,0,1)*4.4;e=Zt(e,r,(1-Xe(3.2,11.5,i))*.9)}{let i=Math.hypot(n-14,t+12);e=Zt(e,6,(1-Xe(14,30,i))*.95);let s=Math.hypot(n-14,t+14);e+=(1-Xe(3.5,12,s))*2}e=Zt(e,3,Lh(n,t,0,-34,14,8.5,3.2)*.97);{let i=Math.hypot((n-ke.x)/ke.rx,(t-ke.z)/ke.rz);e=Zt(e,-3.6,(1-Xe(.72,1.18,i))*.96)}return e+=Xe(65,76,-t)*19*(.72+.28*We(n*.03,t*.02,3,5)),e+=Xe(74,100,-t)*12,e}function G_(){let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d"),e=t.createImageData(128,128),i=Ee(91);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=(r*128+a)*4,c=205+Math.floor((We(a*.09,r*.09,3,3)*.5+.5)*42+(i()-.5)*10);e.data[o]=e.data[o+1]=e.data[o+2]=se(c,150,255),e.data[o+3]=255}t.putImageData(e,0,0);let s=new Ln(n);return s.wrapS=s.wrapT=ei,s.colorSpace=Pe,s.anisotropy=4,s}function W_(){let n=document.createElement("canvas");n.width=64,n.height=96;let t=n.getContext("2d"),e=Ee(77);for(let s=0;s<9;s++){let r=8+e()*48,a=r+(e()-.5)*28,o=44+e()*46,c=2+e()*2.4,l=t.createLinearGradient(0,96,0,96-o);l.addColorStop(0,"rgba(112,112,112,0.95)"),l.addColorStop(.55,"rgba(190,190,190,0.95)"),l.addColorStop(1,"rgba(255,255,255,0.92)"),t.fillStyle=l,t.beginPath(),t.moveTo(r-c,96),t.quadraticCurveTo(r-c*.4,96-o*.55,a,96-o),t.quadraticCurveTo(r+c*.5,96-o*.5,r+c,96),t.closePath(),t.fill()}let i=new Ln(n);return i.colorSpace=Pe,i.minFilter=gi,i.magFilter=Pn,i}function X_(n,t){let e=new ae(Uh,Nh,Ki,Zi);e.rotateX(-Math.PI/2);let i=e.attributes.position,s=new Float32Array(Un*hf),r=new Int32Array(Un*hf);for(let f=0;f<i.count;f++){let b=i.getX(f),v=i.getZ(f),x=se(Math.round((b+vs)/bs),0,Ki),E=se(Math.round((v+Ms)/Es),0,Zi)*Un+x,S=V_(b,v);i.setY(f,S),s[E]=S,r[E]=f}e.computeVertexNormals();let a=new Float32Array(i.count*3),o=new ot,c=Ee(424242);for(let f=0;f<i.count;f++){let b=i.getX(f),v=i.getZ(f),x=i.getY(f),w=se(Math.round((b+vs)/bs),0,Ki),E=se(Math.round((v+Ms)/Es),0,Zi),S=s[E*Un+Math.max(0,w-1)],C=s[E*Un+Math.min(Ki,w+1)],M=s[Math.max(0,E-1)*Un+w],_=s[Math.min(Zi,E+1)*Un+w],T=Math.hypot((C-S)/(2*bs),(_-M)/(2*Es)),L=We(b*.05,v*.05,3,5);o.copy(Ei.grassA).lerp(Ei.grassB,se(.5+.5*L,0,1)),o.lerp(Ei.rock,Xe(.55,1.35,T+x/90)*.88),T>1.4&&o.lerp(Ei.rockD,.5),x<-.6&&o.lerp(Ei.bed,Xe(-.6,-3.2,x)*.8);let I=0;Math.abs(b)<8.6&&v>33&&v<45.5&&(I=.95),Math.abs(b)<7.2&&v>=45.5&&v<58&&(I=.6),Si(b,v,0,33,14,4)<3&&(I=Math.max(I,.68)),Math.hypot(b-14,v+12)<19&&(I=Math.max(I,.55*(1-Xe(12,19,Math.hypot(b-14,v+12))))),Math.abs(b)<15&&v>-44&&v<-23&&(I=Math.max(I,.42)),Math.abs(b)<3.4&&v>-44&&v<-23&&(I=.72),Math.hypot(b-Sn.x,v-Sn.z)<7.2&&(I=.88),I>0&&o.lerp(Ei.slab,I);let U=.9+c()*.18;a[f*3]=o.r*U,a[f*3+1]=o.g*U,a[f*3+2]=o.b*U}e.setAttribute("color",new Wt(a,3));let l=e.attributes.color,u=a.slice(),d=s.slice(),h=new Ne({vertexColors:!0,roughness:.97,metalness:0,map:G_()});h.map.repeat.set(26,18);let p=new ft(e,h);p.receiveShadow=t,p.castShadow=!1,n.add(p);function g(f,b){let v=(f+vs)/bs,x=(b+Ms)/Es,w=se(Math.floor(v),0,Ki-1),E=se(Math.floor(x),0,Zi-1),S=se(v-w,0,1),C=se(x-E,0,1),M=s[E*Un+w],_=s[E*Un+w+1],T=s[(E+1)*Un+w],L=s[(E+1)*Un+w+1];return Zt(Zt(M,_,S),Zt(T,L,S),C)}function y(f,b,v,x,w={}){let E=w.tint==="gold"?Ei.scorchGold:w.tint==="cyan"?Ei.scorchCyan:Ei.scorch,S=v+3,C=Math.max(0,Math.floor((f-S+vs)/bs)),M=Math.min(Ki,Math.ceil((f+S+vs)/bs)),_=Math.max(0,Math.floor((b-S+Ms)/Es)),T=Math.min(Zi,Math.ceil((b+S+Ms)/Es));for(let L=_;L<=T;L++)for(let I=C;I<=M;I++){let U=L*Un+I,k=-vs+I*bs,N=-Ms+L*Es,W=Math.hypot(k-f,N-b);if(W>S)continue;let z=1-Xe(0,S,W),Q=Math.pow(z,1.35);s[U]-=x*Q;let et=r[U];if(et===void 0)continue;i.setY(et,s[U]);let pt=se(Q*1.3,0,1);l.setXYZ(et,Zt(l.getX(et),E.r,pt),Zt(l.getY(et),E.g,pt),Zt(l.getZ(et),E.b,pt))}i.needsUpdate=!0,l.needsUpdate=!0,e.computeVertexNormals()}function m(){s.set(d);for(let f=0;f<s.length;f++){let b=r[f];b!==void 0&&i.setY(b,s[f])}l.array.set(u),i.needsUpdate=!0,l.needsUpdate=!0,e.computeVertexNormals()}return{mesh:p,geo:e,heightAt:g,crater:y,reset:m,H:s,interior:(f,b)=>Math.abs(f)<vs||Math.abs(b)<Ms}}function q_(n,t,e){let i=Ee(20261216),s=[],r=0;for(;s.length<6200&&r<42e3;){r++;let S=(i()*2-1)*64,C=-84+i()*154,M=t.heightAt(S,C);M<-.55||Math.abs(S)<9.2&&C>32&&C<59||Si(S,C,0,33,14,4)<4.6||Math.hypot(S-14,C+12)<16||Math.abs(S)<16&&C>-46&&C<-22||((S-ke.x)/(ke.rx+2))**2+((C-ke.z)/(ke.rz+2))**2<1||Math.hypot(t.heightAt(S+1.5,C)-t.heightAt(S-1.5,C),t.heightAt(S,C+1.5)-t.heightAt(S,C-1.5))/3>.85||s.push([S,M,C])}let a=new ae(.95,1);a.translate(0,.5,0);let o=a.attributes.position.count;a.setAttribute("color",new Wt(new Float32Array(o*3).fill(1),3));let c=new pa({map:W_(),alphaTest:.32,side:Kt,transparent:!1,vertexColors:!0}),l={value:0},u={value:new P(0,0,0)};c.onBeforeCompile=S=>{S.uniforms.uTime=l,S.uniforms.uPlayer=u,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},c.customProgramCacheKey=()=>"yj-grass";let d=new Wi(a,c,s.length);d.frustumCulled=!1,d.receiveShadow=e;let h=new qt,p=new hn,g=new P,y=new P,m=new ot,f=new ot("#597047"),b=new ot("#96a468"),v=[],x=new ot("#2b231d");for(let S=0;S<s.length;S++){let[C,M,_]=s[S],T=.75+i()*.95,L=.55+i()*.9,I=i()<.5?-1:1,U=f.clone().lerp(b,i()).multiplyScalar(.8+i()*.35);v.push({x:C,h:M,z:_,sc:T,sy:L,flip:I,baseCol:U}),y.set(C,M-.04,_),g.set(T*I,L,1),h.compose(y,p.identity(),g),d.setMatrixAt(S,h),d.setColorAt(S,U)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),n.add(d);function w(S,C,M){if(!(M>0))return;let _=M*M,T=!1;for(let L=0;L<v.length;L++){let I=v[L],U=I.x-S,k=I.z-C,N=U*U+k*k;if(N>_)continue;let z=Math.sqrt(N)<M*.8,Q=t.heightAt(I.x,I.z)-.04,et=z?.15:1;y.set(I.x,Q,I.z),g.set(I.sc*I.flip*et,I.sy*(z?.32:.9),1),h.compose(y,p.identity(),g),d.setMatrixAt(L,h),z&&d.setColorAt(L,x),T=!0}T&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0))}function E(){for(let S=0;S<v.length;S++){let C=v[S];y.set(C.x,C.h-.04,C.z),g.set(C.sc*C.flip,C.sy,1),h.compose(y,p.identity(),g),d.setMatrixAt(S,h),d.setColorAt(S,C.baseCol)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}return{mesh:d,uTime:l,uPlayer:u,relevel:w,resetGrass:E}}function on(n){return{id:n.id,label:n.label,kind:n.kind,hp:n.hp,maxHp:n.hp,radius:n.radius,center:n.center,group:n.group,alive:!0,giant:!!n.giant,cracked:!1,shake:0,phase:Math.random()*6.28,basePos:n.group.position.clone(),debris:n.debris||{count:12,size:.5,color:null}}}function zh(n,t,e,i,s,r={}){let a=new ie;return a.position.set(e,i,s),t.add(a),wh(n,a,{x:0,y:0,z:0,s:r.s||1.08,color:r.color||16763274,glow:1}),En(n,a,{x:0,y:2.05,z:0,color:r.color||16765850,size:3,opacity:.34,map:"glow"}),a}function Y_(n,t,e,i){let s=(y,m)=>e.heightAt(y,m),r=De(n,"yj_slab",{map:ye().slab,color:10989738,roughness:.95}),a=De(n,"yj_stone",{map:ye().stone,color:10134172,roughness:.9}),o=ys(n,7701375,"yj_cliff"),c=De(n,"yj_wood",{map:ye().wood,color:9072470,roughness:.86}),l=Fe(n),u=1.6;j(t,Et(18.4,.5,9.6,[8,4]),r,{y:u-.25,z:38.4,recv:!0,cast:n.shadow}),Ah(n,t,{x:0,y:.4,z:44.6,w:8.6,n:6,rise:.2,run:.5,mat:r,shadow:n.shadow}),Jr(n,t,{x0:-5.6,z0:44.6,x1:-5.6,z1:41.5,y:.42,h:.92,mat:a,postEvery:1.1}),Jr(n,t,{x0:5.6,z0:44.6,x1:5.6,z1:41.5,y:.42,h:.92,mat:a,postEvery:1.1});let d=Oe(t,0,u,41.5,0),h=10.4;for(let y of[-6.8,-2.6,2.6,6.8])j(d,Et(.86,h,.86),a,{x:y,y:h/2,z:0,cast:n.shadow,recv:!0}),j(d,Et(1.3,.72,1.3),a,{x:y,y:.36,z:0,recv:!0,cast:n.shadow}),j(d,Et(1.1,.32,1.1),a,{x:y,y:h+.16,z:0}),j(d,Et(1.14,.14,1.14),l,{x:y,y:h+.4,z:0});j(d,Et(15.6,.52,.78),c,{y:h-1.05,z:0,cast:n.shadow}),j(d,Et(15.8,.1,.86),l,{y:h-.72,z:0}),j(d,Et(14.4,.4,.6),c,{y:h-3.2,z:0}),j(d,Et(14.6,.08,.66),l,{y:h-2.94,z:0}),j(d,Et(10.2,.32,.46),c,{y:h-4.2,z:0}),Ca(n,d,{text:"灵墟",x:0,y:h-2.1,z:.62,w:3.1,h:1.12,sub:""}),En(n,d,{x:0,y:h-2.1,z:1.05,color:16767398,size:4.6,opacity:.3,map:"glow"}),_s(n,d,{x:0,y:h-1.8,z:2.4,color:16765600,intensity:10,distance:22,flicker:.16,phase:1.3}),hr(n,d,{x:0,y:h+.72,z:0,w:10.6,d:3.2,h:1.36,rw:4.1,lift:.8,tileColor:"#3b464a",ridgeColor:"#1f2528",gold:!0,finial:!0,tileScale:.86,shadow:n.shadow});for(let y of[-5.25,5.25])hr(n,d,{x:y,y:h+.16,z:0,w:4.9,d:2.5,h:.9,rw:1.9,lift:.5,tileColor:"#3b464a",ridgeColor:"#1f2528",gold:!0,finial:!0,tileScale:.8,shadow:n.shadow});for(let y of[-3.1,3.1])Ra(n,d,{x:y,y:h-2.9,z:.68,s:.82,hang:.55}),En(n,d,{x:y,y:h-3.55,z:.72,color:16759144,size:2.2,opacity:.32,map:"glow"});for(let y of[-4.7,4.7]){let m=new ie;m.position.set(y,u,40.2),t.add(m),lf(n,m,{x:0,y:0,z:0,ry:y<0?.22:-.22,s:1.25}),i.push(on({id:"lion_"+(y<0?"l":"r"),label:"石狮",kind:"lion",hp:2,radius:1.7,center:new P(y,u+1.2,40.2),group:m,debris:{count:12,size:.5}}))}for(let y of[-1,1]){let m=new ie;t.add(m),Jr(n,m,{x0:y*9.1,z0:35.6,x1:y*9.1,z1:42.2,y:u,h:.98,mat:a,postEvery:1.7}),i.push(on({id:"gate_rail_"+y,label:"石栏杆",kind:"rail",hp:2,radius:2.8,center:new P(y*9.1,u+.8,38.9),group:m,debris:{count:12,size:.42}}))}[[5.6,46.6],[-5.6,46.6],[5.9,52.4],[-5.9,52.4],[6.2,57.5],[-6.2,57.5]].forEach(([y,m],f)=>{let b=s(y,m)-.04,v=zh(n,t,y,b,m,{s:1.06});f<4&&i.push(on({id:"gate_lamp_"+f,label:"石灯",kind:"lamp",hp:2,radius:1.5,center:new P(y,b+1.5,m),group:v,debris:{count:14,size:.55}}))});for(let y of[-7.4,7.4]){let f=new ie;f.position.set(y,s(y,49.5)-.05,49.5),t.add(f),Ia(n,f,{x:0,y:0,z:0,ry:y<0?.22:-.22,tilt:.1,h:2.8,w:1.18,seed:y<0?4:9}),i.push(on({id:"gate_stele_"+(y<0?"l":"r"),label:"山门碑",kind:"stele",hp:2,radius:1.7,center:new P(y,s(y,49.5)+1.4,49.5),group:f,debris:{count:14,size:.55}}))}let g=[[-14.5,44,10.5,.24,3],[-16.5,38,12,-.22,7],[-17,50,8.2,.28,11],[17.2,49,8.8,-.3,13],[-21,60,7.2,.15,17],[21.5,59,7.6,-.15,19],[-12.5,28,10.5,.18,23],[31,23,11.5,-.18,29],[-27,37,9.2,.3,31],[30,36,9.6,-.3,37],[24,68,7.2,.2,41],[-24,69,7.6,-.2,43]];for(let[y,m,f,b,v]of g)Zr(n,t,{x:y,y:s(y,m)-.12,z:m,h:f,lean:[b,b*.5],seed:v,shadow:n.shadow});Th(n,t,{x:-19,y:s(-19,33)-.1,z:33,h:9.6,r:.5,seed:5,canopyR:1.2,leafSize:3.8,shadow:n.shadow}),Th(n,t,{x:29,y:s(29,30)-.1,z:30,h:10.2,r:.55,seed:8,canopyR:1.25,leafSize:3.8,shadow:n.shadow});for(let[y,m,f,b]of[[-15,38,2.6,1.7],[15.5,42,3,1.9],[-13.5,57,2,1.3],[14,58,2.4,1.6],[-19,31,3.5,2.4],[19.5,29,3.8,2.6],[-29,48,3.4,2.1],[30,50,3.8,2.3]])ii(n,t,{x:y,y:s(y,m)-.2,z:m,sx:f,sy:b,sz:f*.9,seed:y*7+m*3|0||3,color:9081740,shadow:n.shadow,detail:2});return xs(n,t,{text:"问道",x:-8.6,y:s(-8.6,47.8),z:47.8,ry:.1,h:7,w:.95,clothH:3,seed:3}),xs(n,t,{text:"登仙",x:8.6,y:s(8.6,47.8),z:47.8,ry:-.1,h:7,w:.95,clothH:3,seed:5}),{TOP:u}}function K_(n,t,e,i,s){let r=(x,w)=>e.heightAt(x,w),a=De(n,"yj_slab",{map:ye().slab,color:10989738,roughness:.95}),o=De(n,"yj_stone",{map:ye().stone,color:10134172,roughness:.9}),c=Yr(n),l=Sh(n),u=14,d=-14,h=r(u,d)+.6;ii(n,t,{x:u,y:h-.4,z:d,sx:7.5,sy:2.8,sz:6.5,seed:21,color:8224888,shadow:n.shadow,detail:3});let p=new ie;p.position.set(0,0,0),t.add(p);let g=new Ne({color:12833494,roughness:.34,metalness:.55,emissive:3494492,emissiveIntensity:.55});Pa(n,p,{x:u,y:h+.8,z:d,len:42,tilt:.06,tiltZ:.02,yaw:.42,scale:1,glow:1,giant:!0,mat:g,runeGlow:1}),Ih(n,t,{x:u,y:r(u,-13)+.14,z:-13,size:27,opacity:.32,spin:.02,pulse:.22,tone:"#ffd7a2",tone2:"#c98a52"}),En(n,t,{x:u,y:h+17,z:d+1.5,color:16767400,size:13,opacity:.26,map:"star"}),_s(n,t,{x:u,y:h+9,z:d+5,color:16765850,intensity:16,distance:42,flicker:.16,phase:2.1});let y=on({id:"giant_sword",label:"镇冢巨剑",kind:"giant",hp:12,radius:7,center:new P(u,h+6,d),group:p,giant:!0,debris:{count:20,size:.9}});i.push(y),s&&s.push(y),[[-7,-2,2.6],[35,-5,2.8],[-18,-26,3],[43,-30,2.8]].forEach(([x,w,E],S)=>{let C=r(x,w);ii(n,t,{x,y:C+.2,z:w,sx:4.6,sy:3*E,sz:4.2,seed:x*3+w|0||5,color:7632751,shadow:n.shadow,detail:3});let M=new ie;t.add(M),Rh(n,M,{from:[u+(x<u?-.9:.9),h+15+(w<d?3:7),d+(w<d?-.8:.8)],to:[x,C+4.2*E,w],sag:2.7,mat:c,radius:.09,thickness:.03,spacing:.22});let _=on({id:"chain_"+S,label:"锁山铁链",kind:"chain",hp:1,radius:2,center:new P((u+x)/2,(h+15+C+4.2*E)/2,(d+w)/2),group:M,debris:{count:18,size:.5}});_.line={x1:u,z1:d,x2:x,z2:w},i.push(_)}),[[5,2],[23,0],[6.5,-7],[22,-8],[1,-12],[27,-15],[8.5,-21],[20.5,-22],[-1,-22]].forEach(([x,w],E)=>{let S=r(x,w)+.25,C=new ie;C.position.set(x,S,w),t.add(C);let M=4.6+E%3*.5;Pa(n,C,{x:0,y:0,z:0,len:M,tilt:.16+E%4*.045,tiltZ:(E%3-1)*.07,yaw:E*.9,scale:1,glow:0,mat:l,runeGlow:0}),ii(n,C,{x:0,y:-.1,z:0,sx:.9,sy:.45,sz:.8,seed:E+5,color:8619132,shadow:n.shadow}),i.push(on({id:"sword_"+E,label:"插剑",kind:"sword",hp:2,radius:2,center:new P(x,S+1.9,w),group:C,debris:{count:12,size:.42}}))});for(let[x,w,E]of[[-5,-8,.9],[33,-10,1],[-9,-23,1.05],[37,-28,.95],[14,-31,1.1],[4,-36,.9],[24,-38,1],[-2,8,.85],[30,10,.9],[9,-1,.62],[19,-2.5,.66]])Pa(n,t,{x,y:r(x,w)-.1,z:w,len:5.8*E,tilt:.2+(x+w)%5*.02,tiltZ:(x-w)%3*.03,yaw:x*.6+w*.3,glow:0,mat:l,runeGlow:0});[[3.5,7,.3],[24.5,6,-.3],[-2,-16,.4],[29,-18,-.42],[7,-27,.18],[21,-28,-.2],[-4,0,.12],[32,-2,-.16]].forEach(([x,w,E],S)=>{let C=r(x,w)-.06,M=new ie;M.position.set(x,C,w),t.add(M),Ia(n,M,{x:0,y:0,z:0,ry:E,tilt:.1+S%3*.04,h:2.5+S%2*.55,w:1.06,seed:3+S*2}),i.push(on({id:"sword_stele_"+S,label:"剑碑",kind:"stele",hp:2,radius:1.7,center:new P(x,C+1.35,w),group:M,debris:{count:14,size:.52}}))}),[[-2.5,4,6.2,3],[31,2,6.6,5]].forEach(([x,w,E,S],C)=>{let M=r(x,w)-.1,_=new ie;_.position.set(x,M,w),t.add(_),Zr(n,_,{x:0,y:0,z:0,h:E,lean:[.25,.1],seed:S,sparse:!0,color:13222578,shadow:n.shadow}),i.push(on({id:"deadpine_"+C,label:"枯松",kind:"tree",hp:2,radius:1.7,center:new P(x,M+2,w),group:_,debris:{count:12,size:.44}}))});for(let[x,w]of[[7.5,12.5],[21,12.5]]){let E=r(x,w)-.03,S=zh(n,t,x,E,w,{s:1});i.push(on({id:"sword_lamp_"+(x<14?"l":"r"),label:"石灯",kind:"lamp",hp:2,radius:1.5,center:new P(x,E+1.5,w),group:S,debris:{count:12,size:.5}}))}for(let x of[-1,1]){let w=new ie;t.add(w),Jr(n,w,{x0:14+x*6,z0:7.5,x1:14+x*16,z1:8.6,y:r(14+x*12,8)+.05,h:1,mat:o,postEvery:2}),i.push(on({id:"sword_rail_"+x,label:"石栏杆",kind:"rail",hp:2,radius:3.2,center:new P(14+x*11,r(14+x*11,8)+.9,8.1),group:w,debris:{count:12,size:.42}}))}for(let[x,w,E,S]of[[-12,16,6.5,3],[42,16,7,5],[-16,-36,6,9],[44,-38,6.4,13],[-10,-28,5.6,17],[38,-2,5.8,19],[-18,4,6.8,23],[46,2,7,29],[-6,-4,4.8,31],[34,12,5,37]])Zr(n,t,{x,y:r(x,w)-.1,z:w,h:E,lean:[.25,.1],seed:S,sparse:!0,color:13222578,shadow:n.shadow});for(let[x,w,E,S]of[[-8,28,2.8,1.6],[36,29,2.4,1.4],[-20,-8,3.8,2.4],[48,-16,4,2.5],[-14,-34,3.8,2.4],[42,-36,3.6,2.2]])ii(n,t,{x,y:r(x,w)-.2,z:w,sx:E,sy:S,sz:E*.9,seed:x*5+w*7|0||7,color:8158582,shadow:n.shadow,detail:2});xs(n,t,{text:"剑冢",x:4.4,y:r(4.4,16.5),z:16.5,ry:.12,h:6,w:.9,clothH:2.6,bg:"#4a3b32",bg2:"#332822",fg:"#e8d5a6",seed:3}),xs(n,t,{text:"万剑",x:23.6,y:r(23.6,16.5),z:16.5,ry:-.12,h:6,w:.9,clothH:2.6,bg:"#4a3b32",bg2:"#332822",fg:"#e8d5a6",seed:5})}function Z_(n,t,e,i,s,{text:r,accent:a,accentCss:o},c){let l=new ie;l.position.set(e,i,s),t.add(l);let u=De(n,"yj_stone",{map:ye().stone,color:10134172,roughness:.9}),d=Yn(n,1843750,"yj_dark"),h=De(n,"yj_wood",{map:ye().wood,color:9072470,roughness:.86}),p=Fe(n);j(l,Et(4.6,.46,2.6),u,{y:.23,z:.5,recv:!0,cast:n.shadow}),j(l,Et(3.9,.26,1),u,{y:.13,z:1.85,recv:!0});for(let m of[-1.78,1.78])j(l,Et(.56,4.8,.56),u,{x:m,y:2.78,z:0,cast:n.shadow,recv:!0}),j(l,Et(.8,.38,.8),u,{x:m,y:5.3,z:0}),j(l,Et(.72,.11,.72),p,{x:m,y:5.54,z:0});j(l,Et(3.3,4.3,.38),d,{y:2.6,z:-.24}),j(l,Et(4.5,.44,.62),h,{y:4.92,z:0,cast:n.shadow}),j(l,Et(4.6,.09,.68),p,{y:5.16,z:0});let g=new ge({color:a,transparent:!0,opacity:.42,blending:oe,depthWrite:!1,side:Kt,toneMapped:!1});for(let m of[-.86,.86]){let f=new ft(new ae(1.56,4.1),g);f.position.set(m,2.55,0),l.add(f)}let y=new ft(new ae(.14,4),new ge({color:o,transparent:!0,opacity:.85,blending:oe,depthWrite:!1,toneMapped:!1}));y.position.set(0,2.55,.06),l.add(y),Ca(n,l,{text:r,x:0,y:4.46,z:.38,w:1.66,h:.58}),hr(n,l,{x:0,y:5.6,z:0,w:5.2,d:2.3,h:.88,rw:2.05,lift:.46,tileColor:"#333c40",ridgeColor:"#1b2124",gold:!0,finial:!0,tileScale:.72,shadow:n.shadow});for(let m of[-2.5,2.5])Ra(n,l,{x:m,y:3.65,z:.55,s:.66,color:a,hang:.5}),En(n,l,{x:m,y:3.25,z:.6,color:a,size:2,opacity:.34,map:"glow"});return En(n,l,{x:0,y:2.5,z:.34,color:a,size:4.8,opacity:.24,map:"glow"}),c.push(on({id:"gate_"+r,label:r+"门",kind:"giant",hp:6,radius:3,center:new P(e,i+2.9,s),group:l,giant:!0,debris:{count:18,size:.62}})),l}function J_(n,t,e,i,s){let r=(M,_)=>e.heightAt(M,_),a=De(n,"yj_stone",{map:ye().stone,color:10134172,roughness:.9}),o=De(n,"yj_slab",{map:ye().slab,color:10989738,roughness:.95}),c=ys(n,6187879,"yj_cliff"),l=Fe(n),u=Yr(n),d=3,h=[{x:-7.4,text:"心渊",accent:8380624,accentCss:"#9ff2e4"},{x:0,text:"剑狱",accent:10471423,accentCss:"#c2dcff"},{x:7.4,text:"烬灯",accent:16758122,accentCss:"#ffc98a"}];for(let M of h){let _=Z_(n,t,M.x,d,-41.5,M,i);s.push(i[i.length-1]),Ah(n,t,{x:M.x,y:d-.1,z:-37.5,w:3.8,n:3,rise:.14,run:.46,mat:o,shadow:n.shadow})}Ca(n,t,{text:"三界门径",x:0,y:d+7.4,z:-42.7,w:2.8,h:.78}),_s(n,t,{x:0,y:d+3.4,z:-38.6,color:12183260,intensity:9,distance:22,flicker:.2,phase:1.1});let p=0,g=-58,y=-1.4;j(t,Et(10.4,3.8,10.4,[4,4]),c,{x:p,y:y-1.6,z:g,recv:!0,cast:n.shadow}),j(t,Et(9.2,.6,9.2,[4,4]),o,{x:p,y:y+.3,z:g,recv:!0,cast:n.shadow});let m=Oe(t,p,y+.6,g,0),f=gs(n,"yj_win",{color:16768166,toneMapped:!1,transparent:!0,opacity:.9}),b=0,v=[{w:6.8,h:5.8},{w:5.4,h:5},{w:4.2,h:4.4}];for(let M=0;M<v.length;M++){let{w:_,h:T}=v[M];j(m,Et(_,T,_),a,{y:b+T/2,recv:!0,cast:n.shadow}),j(m,Et(_*.6,T*.66,_+.08),Yn(n,1383199,"yj_tower_dark"),{y:b+T*.52,z:0}),j(m,Et(M%2?.5:.62,1.1,.1),f,{y:b+T*.58,z:_/2+.04,order:4}),j(m,Et(.1,1,M%2?.5:.6),f,{x:_/2+.04,y:b+T*.58,z:0,order:4}),hr(n,m,{x:0,y:b+T+.08,z:0,w:_+2.4,d:_+2.4,h:1.06,rw:(_+2.4)*.4,lift:.6,tileColor:"#333c40",ridgeColor:"#1b2124",gold:!0,finial:M===v.length-1,tileScale:.82,shadow:n.shadow}),b+=T+.42}j(m,new ve(.3,.42,2.6,8),l,{y:b+1.3}),j(m,new Le(.44,12,10),l,{y:b+2.9}),En(n,m,{x:0,y:b+2.4,z:0,color:16769200,size:8.5,opacity:.4,map:"glow"}),En(n,m,{x:0,y:b+2.4,z:0,color:16771524,size:3.4,opacity:.55,map:"star"}),_s(n,m,{x:0,y:b+1.5,z:2.6,color:16768174,intensity:16,distance:36,flicker:.2,phase:4.2});let x=on({id:"heart_tower",label:"心渊塔",kind:"giant",hp:10,radius:5.5,center:new P(p,y+12,g),group:m,giant:!0,debris:{count:30,size:1}});i.push(x),s.push(x);let w=rf(n,t,{x:ke.x,y:ke.y,z:ke.z,w:56,d:32,deep:863024,shallow:2054744,sky:5931144,opacity:.86,speed:.6,ripple:.55});for(let[M,_,T,L]of[[-17,-45,2.8,1.6],[17,-46,3,1.7],[-22,-57,3.8,2.3],[22,-59,3.6,2.1],[-12,-67,4.4,2.9],[13,-68,4.2,2.7],[-26,-40,3,1.9],[27,-42,3.2,2.1]])ii(n,t,{x:M,y:Math.max(r(M,_),-2.4)-.3,z:_,sx:T,sy:L,sz:T*.9,seed:M*3+_*5|0||11,color:6713966,shadow:n.shadow,detail:3});[[-11,-53],[11,-54]].forEach(([M,_],T)=>{let L=Math.max(r(M,_),-2.2);ii(n,t,{x:M,y:L-.2,z:_,sx:3.4,sy:2.6,sz:3,seed:M*7+_|0||13,color:6582123,shadow:n.shadow,detail:2});let I=new ie;t.add(I),Rh(n,I,{from:[p+(M<0?-2.6:2.6),y+8.2,g+1.5],to:[M,L+3.4,_],sag:1.6,mat:u,radius:.07,thickness:.026,spacing:.2});let U=on({id:"tower_chain_"+T,label:"塔索",kind:"chain",hp:1,radius:2,center:new P((p+M)/2,y+6,(g+_)/2),group:I,debris:{count:14,size:.46}});U.line={x1:p,z1:g,x2:M,z2:_},i.push(U)}),of(n,t,{x:18,y:-.8,z:-66.2,w:5.6,h:20.5,dark:"#3e666f",light:"#e2f0ee",opacity:.92}),En(n,t,{x:18,y:.1,z:-65.2,color:12575974,size:9,opacity:.28,map:"glow"});for(let[M,_,T,L]of[[12,-65.6,3.4,2.6],[24,-65.8,3.8,2.9]])ii(n,t,{x:M,y:Math.max(r(M,_),-2.2)-.4,z:_,sx:T,sy:L,sz:T*.9,seed:M*3+_|0||23,color:6253931,shadow:n.shadow,detail:3});let E=Sn.x,S=Sn.z,C=3;j(t,Et(10.6,.7,10.6,[4,4]),o,{x:E,y:C-.36,z:S,recv:!0,cast:n.shadow}),Ih(n,t,{x:E,y:C+.04,z:S,size:8,opacity:.3,spin:.03,pulse:.2,tone:"#cfe4da",tone2:"#7fae9f"});for(let M of[-5.2,5.2])wh(n,t,{x:M,y:C,z:S+3.8,s:1}),En(n,t,{x:M,y:C+2,z:S+3.8,color:16766626,size:2.6,opacity:.32,map:"glow"});for(let[M,_]of[[-6.6,-24.5],[6.6,-24.5]])j(t,Et(.66,4.8,.66),a,{x:M,y:C+2.4,z:_,cast:n.shadow}),j(t,Et(.88,.28,.88),l,{x:M,y:C+4.9,z:_}),Ra(n,t,{x:M,y:C+4.1,z:_+.6,s:.62,color:16763274,hang:.42});_s(n,t,{x:0,y:C+3.2,z:S,color:16766116,intensity:5,distance:16,flicker:.2,phase:.7});for(let M=0;M<6;M++){let _=-31.5-M*1.7;j(t,Et(3.4-M*.16,.16,1.35),o,{x:0,y:C+.03,z:_,recv:!0})}for(let[M,_]of[[-5.2,-38.6],[5.2,-38.6]]){let T=zh(n,t,M,d-.02,_,{s:1,color:16763274});i.push(on({id:"blamp_"+(M<0?"l":"r"),label:"旧灯",kind:"lamp",hp:2,radius:1.4,center:new P(M,d+1.5,_),group:T,debris:{count:12,size:.5}}))}for(let[M,_,T,L]of[[-11.5,-34,.24,14],[11.8,-35,-.22,18]]){let I=r(M,_)-.05,U=new ie;U.position.set(M,I,_),t.add(U),Ia(n,U,{x:0,y:0,z:0,ry:T,tilt:.12,h:2.5,w:1.05,seed:L}),i.push(on({id:"bh_stele_"+(M<0?"l":"r"),label:"旧碑",kind:"stele",hp:2,radius:1.7,center:new P(M,I+1.3,_),group:U,debris:{count:12,size:.5}}))}for(let[M,_,T,L,I]of[[-16,-29,8.4,.22,3],[16.5,-30,8.6,-.22,7],[-20,-37,7.2,.25,11],[21,-38,7.4,-.25,13],[-17,-47,7.8,.15,17],[18,-47,8,-.15,19],[-30,-31,9.2,.3,23],[31,-32,9.4,-.3,29],[-24,-55,6.2,.1,31],[25,-56,6.4,-.1,37],[-34,-45,7.4,.2,41],[35,-46,7.6,-.2,43]])Zr(n,t,{x:M,y:Math.max(r(M,_),-1.2)-.12,z:_,h:T,lean:[L,L*.5],seed:I,shadow:n.shadow});for(let[M,_,T,L]of[[-12,-29,2.4,1.5],[12.5,-29,2.6,1.6],[-14,-41,2.8,1.8],[14,-42,3,1.9],[-21,-47,2.6,1.7],[22,-48,2.8,1.8]])ii(n,t,{x:M,y:Math.max(r(M,_),-1.5)-.2,z:_,sx:T,sy:L,sz:T*.9,seed:M*5+_*3|0||17,color:6976881,shadow:n.shadow,detail:2});return xs(n,t,{text:"后山",x:-9.4,y:r(-9.4,-28.5),z:-28.5,ry:.1,h:6.2,w:.9,clothH:2.7,bg:"#2f4b52",bg2:"#203439",fg:"#e8d9b0",seed:3}),xs(n,t,{text:"秘境",x:9.4,y:r(9.4,-28.5),z:-28.5,ry:-.1,h:6.2,w:.9,clothH:2.7,bg:"#2f4b52",bg2:"#203439",fg:"#e8d9b0",seed:6}),{landing:{x:E,y:C,z:S,r:Sn.r},water:w,tower:m}}function $_(n,t){let e={sky:{top:"#162a3a",mid:"#35566a",horizon:"#dcc8a2",bottom:"#5d6e6c",sunDir:[.52,.16,-.66],sunColor:"#ffd8a4",sunGlow:.95,sunPow:10,cloudColor:"#8ea8af",cloudDark:"#3a5560",cloudWarm:"#f2d3aa",cloudAmt:.55,cloudScale:1.35,stars:.2,horizonBand:.38},fog:["#aebfbb",.0055],expo:1.03,hemi:[12572898,3817524,.92],sun:[16769208,2.3],sunOff:[48,42,34],rings:[{radius:280,height:110,y:-58,seed:11,colorTop:"#5f7f86",colorBot:"#2c4652",opacity:.78,renderOrder:-60,peaks:9},{radius:200,height:74,y:-40,seed:23,colorTop:"#45666e",colorBot:"#243c46",opacity:.85,renderOrder:-58,peaks:8},{radius:132,height:48,y:-24,seed:37,colorTop:"#2f4d54",colorBot:"#1b2c32",opacity:.92,renderOrder:-56,peaks:7}],cloud:{y:-8,spread:150,rMin:34,rMax:150,count:22,size:[70,130],color:14214624,opacity:.44,seed:9,plane:{y:-12,size:560,opacity:.5,color:13819866}},mist:[{count:12,x:[-40,40],y:[2.5,7],z:[30,62],size:[24,38],color:"#d9e5e0",opacity:.13,seed:3},{count:10,x:[-46,46],y:[2.5,9],z:[-70,-40],size:[26,42],color:"#cfe2e2",opacity:.16,seed:7},{count:8,x:[-40,40],y:[5,12],z:[-24,16],size:[30,46],color:"#cdd8d2",opacity:.09,seed:11}],motes:{count:100,area:{x:[-48,48],y:[-17,17],z:[-48,48]},center:[0,14,0],color:16770752,size:2.2,opacity:.5,speed:1.2,rise:.6,seed:5}};t.fog=new oa(new ot(e.fog[0]),e.fog[1]),t.background=new ot(e.sky.bottom||"#000"),Qd(n,e.sky);for(let r of e.rings)tf(n,r);nf(n,t,e.cloud);for(let r of e.mist)ef(n,t,r);Ph(n,t,e.motes);let i=new ga(e.hemi[0],e.hemi[1],e.hemi[2]);t.add(i);let s=new _a(e.sun[0],e.sun[1]);if(s.position.set(e.sunOff[0],e.sunOff[1],e.sunOff[2]),s.castShadow=!!n.shadow,s.castShadow){s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=-52,r.right=52,r.top=52,r.bottom=-52,r.near=1,r.far=190,s.shadow.bias=-8e-4,s.shadow.normalBias=.06}return t.add(s),t.add(s.target),{fog:t.fog,expo:e.expo,hemi:i,sun:s,sunOff:new P(...e.sunOff)}}function uf(n,t,e){if(!n||n.length<2)return null;let i=[],s=!1,r=!1;for(let c of n){let l=c.mesh;if(!(!l.geometry||!l.geometry.attributes.position||!l.geometry.attributes.position.count))try{let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();l.updateMatrixWorld(!0);let d=e?new qt().multiplyMatrices(e,l.matrixWorld):l.matrixWorld;u.applyMatrix4(d),i.push(u),s=s||l.castShadow,r=r||l.receiveShadow}catch{}}if(i.length<2)return null;let a=ni(i),o=new ft(a,n[0].mat);return o.castShadow=s&&!!t.shadow,o.receiveShadow=r,{mesh:o,entries:n}}function j_(n,t,e,i,s){let r=l=>{if(!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||Array.isArray(l.material))return!1;let u=l.material;return!(!u||u.transparent||u.isShaderMaterial||u.blending!==In||u.opacity<.98||l.userData&&l.userData.noBatch||!l.geometry||!l.geometry.attributes.position||!l.geometry.attributes.position.count)},a=new Set(s.map(l=>l.group));for(let l of s){let u=l.group;if(!u)continue;u.updateMatrixWorld(!0);let d=new qt().copy(u.matrixWorld).invert(),h=new Map;u.traverse(p=>{if(!r(p))return;let g=p.material.uuid,y=h.get(g);y||(y=[],h.set(g,y)),y.push({mesh:p,mat:p.material})});for(let p of h.values()){let g=uf(p,t,d);if(g){for(let y of g.entries)y.mesh.parent&&y.mesh.parent.remove(y.mesh);u.add(g.mesh)}}}n.updateMatrixWorld(!0);let o=new Map;for(let l of s){if(!l.group)continue;let u=d=>{d.userData&&(d.userData._yjBreakable=!0)};u(l.group),l.group.traverse(u)}let c=l=>{let u=l;for(;u&&u!==n;){if(u.userData&&u.userData._yjBreakable||a.has(u))return!0;u=u.parent}return!1};n.traverse(l=>{if(!r(l)||l===e||l===i||l.material.vertexColors||c(l))return;let u=l.material.uuid,d=o.get(u);d||(d=[],o.set(u,d)),d.push({mesh:l,mat:l.material})});for(let l of o.values()){let u=uf(l,t,null);if(u){for(let d of u.entries)d.mesh.parent&&d.mesh.parent.remove(d.mesh);n.add(u.mesh)}}}function df({renderer:n,scene:t,camera:e,mobile:i=!1,shadow:s=!0}){let r=t||new nr,a=performance.now(),o={},c=_=>{let T=performance.now();o[_]=Math.round(T-a)},l={scene:r,camera:e,renderer:n,shadow:s,mobile:i,mats:{},anims:[],points:[],sky:null,flash:null},u=X_(r,s);c("terrain");let d=$_(l,r);c("env");let h=[],p=[];Y_(l,r,u,h),c("gate"),K_(l,r,u,h,p),c("sword");let g=J_(l,r,u,h,p);c("backhill");let y=q_(r,u,s);c("grass"),j_(r,l,u.mesh,g.water,h),c("batch");let m=(_,T)=>u.heightAt(_,T),f={gate_arch:{x:0,y:m(0,44)+4.6,z:44.8,color:"#ffe1b0"},gate_steps:{x:-8.2,y:m(-8.2,47)+3.1,z:47,color:"#ffe8c0"},giant_sword:{x:14,y:m(14,-4)+6.4,z:-4.4,color:"#ffd49a"},sword_array:{x:5,y:m(5,-9)+2.5,z:-9,color:"#bcdfe8"},three_gates:{x:0,y:3+4.8,z:-36.6,color:"#c7efe6"},heart_tower:{x:0,y:5,z:-45.6,color:"#ffe0b4"}},b=Ss.map((_,T)=>{let L=f[_.id],I=af(l,r,{id:_.id,label:_.label,x:L.x,y:L.y,z:L.z,color:L.color,phase:T*.9});return I.text=_.text,I.zone=_.zone,I});function v(_,T,L,I){for(let U of l.anims)U(T);if(y.uTime.value=T,I&&y.uPlayer.value.copy(I),d.sun){let U=I?I.x:0,k=I?I.y:0,N=I?I.z:0;d.sun.position.set(d.sunOff.x+U,d.sunOff.y+k*.35,d.sunOff.z+N),d.sun.target.position.set(U,k,N),d.sun.target.updateMatrixWorld()}for(let U of h)if(U.giant){if(U.shake>.001){U.shake=Math.max(0,U.shake-_*3);let k=U.group;k.position.set(U.basePos.x+Math.sin(T*47+U.phase)*.24*U.shake,U.basePos.y+Math.sin(T*39+U.phase)*.1*U.shake,U.basePos.z+Math.cos(T*53+U.phase)*.2*U.shake),k.rotation.z=Math.sin(T*41+U.phase)*.014*U.shake}else U.shake===0&&(U.group.position.x!==U.basePos.x||U.group.rotation.z!==0)&&U._shaken&&(U.group.position.copy(U.basePos),U.group.rotation.z=0,U.shake=0,U._shaken=!1);U.shake>0&&(U._shaken=!0)}}function x(_,T,L,I){if(_.alive){if(_.giant){_.hp-=T,_.shake=Math.min(1.8,_.shake+.45+T*.12),L.push({type:"shake",b:_,power:T}),_.hp<=0&&!_.cracked&&(_.cracked=!0,L.push({type:"crack",b:_,power:T}));return}_.hp-=T,_.hp<=0?(_.alive=!1,_.group.visible=!1,L.push({type:"break",b:_,power:T})):(_.shake=.6,L.push({type:"hit",b:_,power:T}))}}function w(_,T,L,I,U,k={}){let N=[];for(let W of h){if(!W.alive||W.kind==="chain"&&k.skipChains)continue;let z=I+W.radius;if(W.line){if(Si(_,L,W.line.x1,W.line.z1,W.line.x2,W.line.z2)>z)continue}else{let Q=W.center.x-_,et=W.center.z-L;if(Q*Q+et*et>z*z)continue;if(!W.giant){let pt=W.center.y-T;if(Math.abs(pt)>Math.max(9,I+5))continue}}x(W,U,N,k)}return N}function E(_,T,L,I,U,k,N={}){let W=[];for(let z of h){if(!z.alive)continue;let Q=Si(z.center.x,z.center.z,_,T,L,I);z.line&&(Q=Math.min(Q,k_(_,T,L,I,z.line.x1,z.line.z1,z.line.x2,z.line.z2))),!(Q>U+Math.min(z.radius,4.5))&&x(z,k,W,N)}return W}function S(){u.reset(),y.resetGrass();for(let _ of h)_.alive=!0,_.hp=_.maxHp,_.cracked=!1,_.shake=0,_._shaken=!1,_.group.visible=!0,_.group.position.copy(_.basePos),_.group.rotation.z=0}let C={x:0,y:u.heightAt(0,48)+1.5,z:48,yaw:0,pitch:-.06},M={gate:{x:0,y:u.heightAt(0,69)+8.5,z:69,yaw:0,pitch:-.05},sword:{x:14,y:u.heightAt(14,38)+11,z:38,yaw:0,pitch:.06},backhill:{x:0,y:u.heightAt(0,-22)+9.5,z:-22,yaw:0,pitch:.02}};return{scene:r,ctx:l,terrain:u,grass:y,env:d,spawn:C,teleports:M,points:b,breakables:h,giantRef:p,landing:g.landing,water:ke,waterMesh:g.water,tower:g.tower,timings:o,update:v,damageAt:w,damageLine:E,resetWorld:S}}var ff=new P(0,1,0),an=new P,tv=new P,Q_=new P,Fh=class{constructor(t,{nodes:e=14,width:i=.2,length:s=3,color:r=11680302,opacity:a=.95,taper:o=.35,phase:c=0}){this.nodes=e,this.width=i,this.seg=s/(e-1),this.taper=o,this.phase=c,this.pts=[],this.prev=[];for(let h=0;h<e;h++)this.pts.push(new P),this.prev.push(new P);this.init=!1;let l=e*2;this.pos=new Float32Array(l*3),this.col=new Float32Array(l*3),this.geo=new _e,this.geo.setAttribute("position",new Wt(this.pos,3).setUsage(dn)),this.geo.setAttribute("color",new Wt(this.col,3).setUsage(dn));let u=[];for(let h=0;h<e-1;h++){let p=h*2,g=p+1,y=p+2,m=p+3;u.push(p,g,y,g,m,y)}this.geo.setIndex(u),this.base=new ot(r);let d=new ge({vertexColors:!0,side:Kt,transparent:!0,opacity:a,depthWrite:!1});this.mesh=new ft(this.geo,d),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,t.add(this.mesh)}reset(t,e){for(let i=0;i<this.nodes;i++)this.pts[i].copy(t).addScaledVector(e,-this.seg*i),this.pts[i].y+=Math.sin(i*.5)*.05,this.prev[i].copy(this.pts[i]);this.init=!0}step(t,e,i,s,r,a){this.init||this.reset(e,i);let o=this.pts,c=this.prev,l=this.nodes,u=Math.pow(.955,t*60),d=t*t,h=-i.x*s*.42,p=-i.z*s*.42;for(let m=1;m<l;m++){let f=o[m],b=c[m],v=f.x,x=f.y,w=f.z,E=(v-b.x)*u,S=(x-b.y)*u,C=(w-b.z)*u,M=r*2.5+m*.55+this.phase,_=a+Math.sin(M)*1.8+h,T=-3.2+Math.sin(M*1.4+1.1)*1.4,L=Math.cos(M*.86)*1.4+p;b.set(v,x,w),f.set(v+E+_*d,x+S+T*d,w+C+L*d)}o[0].copy(e),c[0].copy(e);for(let m=1;m<l;m++){let f=o[m],b=o[m-1];an.subVectors(f,b);let v=an.length()||1e-4,x=this.seg/v;f.copy(b).addScaledVector(an,x)}let g=this.pos,y=this.col;for(let m=0;m<l;m++){let f=o[m],b=o[Math.max(0,m-1)],v=o[Math.min(l-1,m+1)];an.subVectors(v,b),an.lengthSq()<1e-8&&an.set(0,0,-1),an.cross(ff),an.lengthSq()<1e-8&&an.set(1,0,0),an.normalize();let x=m/(l-1),w=this.width*.5*(1-(1-this.taper)*x),E=m*6;g[E]=f.x+an.x*w,g[E+1]=f.y+an.y*w,g[E+2]=f.z+an.z*w,g[E+3]=f.x-an.x*w,g[E+4]=f.y-an.y*w,g[E+5]=f.z-an.z*w;let S=1-.62*x;for(let C=0;C<2;C++){let M=E+C*3;y[M]=this.base.r*S,y[M+1]=this.base.g*S,y[M+2]=this.base.b*S}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},La=class{constructor(t,{max:e=18,color:i=12579583}={}){this.max=e,this.base=new ot(i),this.samples=[],this.pos=new Float32Array(e*2*3),this.col=new Float32Array(e*2*3),this.geo=new _e,this.geo.setAttribute("position",new Wt(this.pos,3).setUsage(dn)),this.geo.setAttribute("color",new Wt(this.col,3).setUsage(dn));let s=[];for(let a=0;a<e-1;a++){let o=a*2,c=o+1,l=o+2,u=o+3;s.push(o,c,l,c,u,l)}this.geo.setIndex(s),this.geo.setDrawRange(0,0);let r=new ge({vertexColors:!0,transparent:!0,opacity:.9,blending:oe,side:Kt,depthWrite:!1,toneMapped:!1});this.mesh=new ft(this.geo,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=14,t.add(this.mesh)}push(t,e,i,s=null){for(this.samples.push({b:t.clone(),t:e.clone(),time:i,c:s?new ot(s):null});this.samples.length>this.max;)this.samples.shift()}update(t,e=1){let i=this.samples;for(;i.length&&t-i[0].time>.3;)i.shift();let s=i.length;if(s<2){this.geo.setDrawRange(0,0);return}for(let r=0;r<s;r++){let a=i[r],o=r/(s-1)*(1-(t-a.time)/.3),c=r*6;this.pos[c]=a.b.x,this.pos[c+1]=a.b.y,this.pos[c+2]=a.b.z,this.pos[c+3]=a.t.x,this.pos[c+4]=a.t.y,this.pos[c+5]=a.t.z;let l=a.c||this.base,u=Math.max(.05,o)*e;for(let d=0;d<2;d++){let h=c+d*3;this.col[h]=l.r*u,this.col[h+1]=l.g*u,this.col[h+2]=l.b*u}}this.geo.setDrawRange(0,(s-1)*6),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Da=class{constructor(t){this.scene=t,this.root=new ie,this.root.rotation.order="YXZ",t.add(this.root),this.body=new ie,this.root.add(this.body);let e=(N,W={})=>new Ne({color:N,roughness:.82,metalness:.05,...W}),i=e(2503741,{roughness:.9}),s=e(3821401,{roughness:.88}),r=e(13621458,{roughness:.86}),a=e(14202488,{roughness:.38,metalness:.8,emissive:3811858,emissiveIntensity:.4}),o=e(1448736,{roughness:.8}),c=e(14927008,{roughness:.75}),l=e(1185049,{roughness:.55,metalness:.1}),u=e(11023659,{roughness:.8}),d=(N,W,z,Q,et,pt)=>{let Dt=new P(...W),Yt=new P(...z),K=new P().subVectors(Yt,Dt),nt=K.length(),gt=new ve(et,Q,nt,7,1),rt=new ft(gt,pt);return rt.position.copy(Dt).addScaledVector(K,.5),rt.quaternion.setFromUnitVectors(ff,K.normalize()),N.add(rt),rt},h=(N,W,z,Q,et,pt,Dt=1)=>{let Yt=new ft(new Le(et,10,8),pt);return Yt.position.set(W,z,Q),Yt.scale.y=Dt,N.add(Yt),Yt};d(this.body,[0,.04,.02],[0,.74,-.06],.3,.24,i);let p=new ft(new ve(.27,.31,.4,10,1,!0),s);p.position.set(0,.5,-.05),this.body.add(p),d(this.body,[.1,.76,-.16],[-.08,.36,-.2],.055,.07,r),d(this.body,[-.09,.76,-.15],[.09,.38,-.2],.045,.055,r);let g=new ft(new ve(.3,.32,.14,12),u);g.position.set(0,.14,0),this.body.add(g);let y=new ft(new ve(.315,.325,.045,12),a);y.position.set(0,.19,0),this.body.add(y);let m=new ve(.31,.62,.82,10,1,!0),f=new ft(m,i);f.material=i.clone(),f.material.side=Kt,f.position.set(0,-.28,.06),f.rotation.x=-.16,this.body.add(f);let b=new ft(new ve(.29,.5,.62,10,1,!0),r.clone());b.material.side=Kt,b.material.transparent=!0,b.material.opacity=.55,b.position.set(0,-.22,.04),b.rotation.x=-.12,this.body.add(b);for(let N=0;N<8;N++){let W=N/8*Math.PI*2,z=Math.cos(W)*.5,Q=Math.sin(W)*.34+.02;if(Q>.12&&Math.abs(z)<.22)continue;let et=new ft(new Ie(.07,.1,.04),a);et.position.set(z,-.64,Q+.12),et.rotation.y=-W,this.body.add(et)}h(this.body,.36,.72,-.02,.17,s,.9),h(this.body,-.36,.72,-.02,.17,s,.9),d(this.body,[.38,.68,-.04],[.52,.44,-.3],.11,.09,i),d(this.body,[.52,.44,-.3],[.44,.56,-.6],.085,.07,s);let v=new ft(new ve(.12,.16,.22,8,1,!0),r.clone());v.material.side=Kt,v.position.set(.46,.52,-.52),v.rotation.x=.9,v.rotation.z=.3,this.body.add(v),h(this.body,.42,.57,-.64,.07,c,.9),d(this.body,[-.38,.68,-.04],[-.52,.5,.06],.11,.09,i),d(this.body,[-.52,.5,.06],[-.3,.82,-.26],.085,.065,s);let x=new ft(new ve(.1,.15,.24,8,1,!0),r.clone());x.material.side=Kt,x.position.set(-.36,.72,-.18),x.rotation.set(-.9,0,-.5),this.body.add(x),h(this.body,-.27,.86,-.29,.065,c,.9),d(this.body,[-.26,.88,-.3],[-.2,1,-.42],.022,.018,c),d(this.body,[-.28,.87,-.3],[-.24,.98,-.44],.022,.018,c),d(this.body,[.17,-.02,.02],[.24,-.36,-.34],.13,.1,o),d(this.body,[.24,-.36,-.34],[.16,-.74,.02],.1,.075,o),d(this.body,[-.17,-.02,.02],[-.2,-.42,-.22],.13,.1,o),d(this.body,[-.2,-.42,-.22],[-.28,-.84,.1],.1,.075,o);let w=new ft(new Ie(.15,.13,.34),o);w.position.set(.16,-.78,.06),w.rotation.x=-.25,this.body.add(w);let E=new ft(new Ie(.15,.13,.34),o);E.position.set(-.28,-.88,.14),E.rotation.x=-.35,this.body.add(E),d(this.body,[.2,-.26,-.18],[.24,-.38,-.33],.105,.095,a),d(this.body,[0,.76,-.05],[0,.92,-.06],.09,.08,c),h(this.body,0,1.04,-.07,.195,c,1.02),h(this.body,0,1.08,.02,.205,l,.98);let S=new ft(new Le(.2,10,8,0,Math.PI*2,0,Math.PI*.55),l);S.position.set(0,1.1,-.03),S.rotation.x=-.12,this.body.add(S),d(this.body,[.16,1.06,-.1],[.2,.82,-.14],.035,.022,l),d(this.body,[-.16,1.06,-.1],[-.2,.84,-.14],.035,.022,l),h(this.body,0,1.26,.06,.095,l,.9),d(this.body,[0,1.26,.12],[.02,1.02,.46],.06,.035,l),d(this.body,[.02,1.02,.46],[.03,.6,.72],.035,.016,l);let C=new ft(new ve(.014,.014,.34,6),a);C.position.set(0,1.28,.05),C.rotation.z=Math.PI/2,C.rotation.y=.3,this.body.add(C),this.sword=new ie,this.sword.position.set(.42,.6,-.66),this.sword.rotation.set(.1,.06,.08),this.body.add(this.sword);let M=new Ne({color:14675698,roughness:.22,metalness:.85,emissive:8378598,emissiveIntensity:.9}),_=new ft(new Ie(.085,.03,1.52),M);_.position.z=-.92,this.sword.add(_);let T=new ft(new Ze(.062,.24,4),M);T.rotation.x=-Math.PI/2,T.rotation.y=Math.PI/4,T.position.z=-1.8,this.sword.add(T);let L=new ft(new Ie(.3,.07,.09),a);L.position.z=-.16,this.sword.add(L);let I=new ft(new ve(.038,.044,.32,8),o);I.rotation.x=Math.PI/2,I.position.z=.02,this.sword.add(I);let U=new ft(new Le(.06,8,6),a);U.position.z=.2,this.sword.add(U),this.bladeMat=M,this.ribbons=[{def:{nodes:16,width:.24,length:3.4,color:11023659,phase:.3},anchor:[-.24,.12,.26],rb:null},{def:{nodes:15,width:.2,length:3.2,color:9124400,phase:1.7},anchor:[.06,.08,.28],rb:null},{def:{nodes:14,width:.12,length:2.9,color:15328210,phase:2.8},anchor:[0,1.24,.18],rb:null},{def:{nodes:14,width:.3,length:3.1,color:7314076,phase:4.1},anchor:[-.34,.7,.16],rb:null},{def:{nodes:14,width:.28,length:2.9,color:8826539,phase:5.2},anchor:[.34,.7,.16],rb:null}];for(let N of this.ribbons)N.rb=new Fh(t,N.def);this.wing={open:0,mats:[],root:new ie,arcs:[]},this.wing.root.position.set(0,.82,.24),this.body.add(this.wing.root);let k=()=>new ge({color:9431295,transparent:!0,opacity:0,blending:oe,depthWrite:!1,side:Kt,toneMapped:!1});for(let N of[-1,1]){let W=new ie;W.position.set(N*.12,0,0),W.userData.side=N,this.wing.root.add(W);let z=k();this.wing.mats.push(z);let Q=6;for(let gt=0;gt<Q;gt++){let rt=gt/(Q-1),Rt=1+1.3*Math.sin(rt*Math.PI*.62+.2),Ut=new ae(.15+.11*(1-rt),Rt,1,4);Ut.translate(0,Rt/2,0);let Ot=new ft(Ut,z),Se=.42+.92*rt;Ot.rotation.set(.62+.22*rt,.13*N*(1-rt),N*Se),Ot.position.set(N*.04,-.1*rt,.02-.05*rt),W.add(Ot)}let et=new ae(.95,1.4,1,2);et.translate(0,.7,0);let pt=new ft(et,z);pt.rotation.set(.64,.12*N,N*.72),pt.scale.set(.62,1,1),W.add(pt);let Dt=new ft(new Le(.12,8,6),z);Dt.position.set(N*.08,.05,.02),W.add(Dt);let Yt=new kr({color:11465471,transparent:!0,opacity:0,blending:oe,depthWrite:!1,toneMapped:!1}),K=new _e;K.setAttribute("position",new Wt(new Float32Array(15),3));let nt=new ua(K,Yt);nt.frustumCulled=!1,W.add(nt),this.wing.arcs.push({arc:nt,arcMat:Yt,side:N}),this.wing[N<0?"left":"right"]=W,W.visible=!1}this.trail=new La(t,{max:18,color:12579583}),this.trailGold=new La(t,{max:18,color:16767136}),this._anchor=new P,this._fwd=new P(0,0,-1),this._turn=0,this._arcT=0}swordPoints(){this.root.updateMatrixWorld(!0);let t=new P(0,0,-.25).applyMatrix4(this.sword.matrixWorld),e=new P(0,0,-1.85).applyMatrix4(this.sword.matrixWorld);return{base:t,tip:e}}update(t,e,i){let{pos:s,yaw:r,pitch:a=0,roll:o=0,speed:c=0,sprint:l=!1,trailOn:u=!0,trailColor:d=null,turn:h=0}=i;this.root.position.copy(s),this.root.rotation.set(a*.62,-r,o),this.body.position.y=Math.sin(e*2.2)*.07,this.body.rotation.x=-.04+Math.sin(e*1.7)*.03-Math.min(.28,c*.006),this.body.rotation.z=Math.sin(e*1.9)*.035+h*.22,this.body.rotation.y=Math.sin(e*1.3)*.025,this._turn=h,this.root.updateMatrixWorld(!0);let p=Q_.set(Math.sin(r),0,-Math.cos(r)),g=Math.sin(e*.7)*2.4+1.2;for(let x of this.ribbons)this._anchor.set(x.anchor[0],x.anchor[1],x.anchor[2]),this.body.localToWorld(this._anchor),x.rb.step(t,this._anchor,p,c,e,g);let y=l?1:0,m=y>this.wing.open?5.2:3.4;this.wing.open+=(y-this.wing.open)*Math.min(1,t*m*1.6);let f=this.wing.open,b=f>.02;for(let x of[this.wing.left,this.wing.right]){if(!x)continue;x.visible=b;let w=x.userData.side,E=.32+.72*f;x.scale.set(E,E,E),x.rotation.z=w*(-.55*(1-f)),x.rotation.x=.35*(1-f)}for(let x of this.wing.mats)x.opacity=.55*f;this._arcT+=t;let v=this._arcT>.055;v&&(this._arcT=0);for(let x of this.wing.arcs)if(x.arc.visible=f>.15,x.arcMat.opacity=.85*f,v&&f>.15){let w=x.arc.geometry.attributes.position.array;for(let E=0;E<5;E++){let S=E/4;w[E*3]=x.side*(.2+S*2.2)+(Math.random()-.5)*.35*(E?1:0),w[E*3+1]=.1+S*1.6+(Math.random()-.5)*.32*(E?1:0),w[E*3+2]=-.1-S*.8+(Math.random()-.5)*.3*(E?1:0)}x.arc.geometry.attributes.position.needsUpdate=!0}if(this.bladeMat.emissiveIntensity=.8+.5*(l?1:0)+.25*Math.sin(e*3.1),u){let{base:x,tip:w}=this.swordPoints(),E=d==="gold"?this.trailGold:this.trail,S=d==="gold"?this.trail:this.trailGold;E.push(x,w,e),S.update(e,.35)}else this.trail.update(e,.5),this.trailGold.update(e,.5)}};var Oh="lingxu.settings.v1";var pf="lingxu:audio-settings",Ji=Object.freeze({sound:!0,bgm:!0,volume:70,musicVolume:100,sfxVolume:100}),mf="lingxu.audio.v1",Bh=Object.freeze({volume:60,muted:!1});function t1(){let n={};try{let t=JSON.parse(localStorage.getItem(mf)||"{}");t&&typeof t=="object"&&!Array.isArray(t)&&(n=t)}catch{}return{volume:ws(n.volume??Bh.volume,Bh.volume),muted:n.muted===!0}}function ws(n,t){let e=Number(n);return Number.isFinite(e)?Math.max(0,Math.min(100,e)):t}function e1(){let n={};try{let t=JSON.parse(localStorage.getItem(Oh)||"{}");t&&typeof t=="object"&&(n=t)}catch{}return{...n,sound:n.sound!==!1,bgm:n.bgm!==!1,volume:ws(n.volume??Ji.volume,Ji.volume),musicVolume:ws(n.musicVolume??Ji.musicVolume,Ji.musicVolume),sfxVolume:ws(n.sfxVolume??Ji.sfxVolume,Ji.sfxVolume)}}function Hh(n=e1(),t=t1()){let e=t.muted?0:n.sound?ws(n.volume,Ji.volume)/100:0;return{master:e,music:n.bgm?e*ws(n.musicVolume,Ji.musicVolume)/100:0,sfx:e*ws(t.volume,Bh.volume)/100}}function gf(n){if(typeof window>"u")return()=>{};let t=e=>{(!e||e.key===Oh||e.key===mf||e.key==null)&&n()};return window.addEventListener(pf,n),window.addEventListener("storage",t),()=>{window.removeEventListener(pf,n),window.removeEventListener("storage",t)}}function Gh(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ln(i);return s.colorSpace=Pe,s}var Nn={};function yf(){return Nn.glow||(Nn.glow=Gh(64,64,(n,t,e)=>{let i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})),Nn.glow}function n1(){return Nn.ring||(Nn.ring=Gh(256,256,(n,t,e)=>{n.clearRect(0,0,t,e);let i=n.createRadialGradient(t/2,e/2,t*.28,t/2,e/2,t*.5);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.72,"rgba(255,255,255,0.12)"),i.addColorStop(.86,"rgba(255,255,255,0.95)"),i.addColorStop(.93,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})),Nn.ring}function i1(){return Nn.streak||(Nn.streak=Gh(32,128,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.25,"rgba(255,255,255,0.9)"),i.addColorStop(.7,"rgba(255,255,255,0.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e);let s=n.createLinearGradient(0,0,t,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=s,n.fillRect(0,0,t,e)})),Nn.streak}var xf=new qt,_f=new hn,vf=new un,Mf=new P,bf=new P,kh=new P,Vh=new P,Ua=new P,s1=new P(0,0,1),Na=class{constructor(t){this.scene=t,this.time=0,this.maxP=900,this.parts=[];let e=new _e;this.pPos=new Float32Array(this.maxP*3),this.pCol=new Float32Array(this.maxP*3),this.pSize=new Float32Array(this.maxP),this.pAlpha=new Float32Array(this.maxP),e.setAttribute("position",new Wt(this.pPos,3).setUsage(dn)),e.setAttribute("aColor",new Wt(this.pCol,3).setUsage(dn)),e.setAttribute("aSize",new Wt(this.pSize,1).setUsage(dn)),e.setAttribute("aAlpha",new Wt(this.pAlpha,1).setUsage(dn)),e.setDrawRange(0,0);let i=new $e({uniforms:{},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:oe});this.points=new ds(e,i),this.points.frustumCulled=!1,this.points.renderOrder=30,t.add(this.points),this.maxDust=420,this.dusts=[];let s=new _e;this.dPos=new Float32Array(this.maxDust*3),this.dCol=new Float32Array(this.maxDust*3),this.dSize=new Float32Array(this.maxDust),this.dAlpha=new Float32Array(this.maxDust),s.setAttribute("position",new Wt(this.dPos,3).setUsage(dn)),s.setAttribute("aColor",new Wt(this.dCol,3).setUsage(dn)),s.setAttribute("aSize",new Wt(this.dSize,1).setUsage(dn)),s.setAttribute("aAlpha",new Wt(this.dAlpha,1).setUsage(dn)),s.setDrawRange(0,0);let r=new $e({uniforms:{uTex:{value:yf()}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:In});this.dustPoints=new ds(s,r),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=29,t.add(this.dustPoints),this.maxD=96,this.debris=[];let a=new Ie(1,1,1),o=new Ne({color:8226431,roughness:.96,metalness:.02,flatShading:!0});this.dMesh=new Wi(a,o,this.maxD),this.dMesh.instanceMatrix.setUsage(dn),this.dMesh.frustumCulled=!1,this.dMesh.castShadow=!1,this.dMesh.count=0,t.add(this.dMesh),this.rings=[];let c=new ae(1,1);for(let h=0;h<10;h++){let p=new ge({map:n1(),color:16770744,transparent:!0,opacity:0,blending:oe,depthWrite:!1,side:Kt,toneMapped:!1}),g=new ft(c,p);g.rotation.x=-Math.PI/2,g.visible=!1,g.renderOrder=26,t.add(g),this.rings.push({mesh:g,mat:p,t:0,dur:.5,r0:1,r1:8,alpha:.8})}this.flashes=[];for(let h=0;h<12;h++){let p=new yn({map:yf(),color:16773324,transparent:!0,opacity:0,blending:oe,depthWrite:!1,toneMapped:!1}),g=new bn(p);g.visible=!1,g.renderOrder=28,t.add(g),this.flashes.push({sp:g,t:0,dur:.3,size:6,alpha:.9})}this.beams=[];let l=new ae(1,1);for(let h=0;h<26;h++){let p=new ge({map:i1(),color:14677759,transparent:!0,opacity:0,blending:oe,depthWrite:!1,side:Kt,toneMapped:!1}),g=new ft(l,p);g.visible=!1,g.renderOrder=27,t.add(g),this.beams.push({mesh:g,mat:p,t:0,dur:.4,alpha:.9,w:.6,h:18})}this.lines=[];let u=new Ie(1,1,1);for(let h=0;h<8;h++){let p=new ge({color:14677759,transparent:!0,opacity:0,blending:oe,depthWrite:!1,toneMapped:!1}),g=new ft(u,p);g.visible=!1,g.renderOrder=27,t.add(g),this.lines.push({mesh:g,mat:p,t:0,dur:.32,alpha:.95,w:.3,h:.3})}this.rainSwords=[];let d=new Ze(.16,2.6,4);d.rotateX(Math.PI);for(let h=0;h<16;h++){let p=new ge({color:14677247,transparent:!0,opacity:0,blending:oe,depthWrite:!1,toneMapped:!1}),g=new ft(d,p);g.visible=!1,g.renderOrder=27,t.add(g),this.rainSwords.push({mesh:g,mat:p,t:0,dur:.4,alpha:.9})}}emit(t,e,i,s,r,a,o={}){if(this.parts.length>=this.maxP)return;let{life:c=.8,size:l=6,color:u=[1,1,1],alpha:d=1,grav:h=-7,drag:p=1.2}=o;this.parts.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,t:0,life:c,size:l,color:u,alpha:d,grav:h,drag:p})}burst(t,e,i,s={}){let{count:r=22,speed:a=9,up:o=3,spread:c=1,size:l=5,color:u=[1,.82,.55],life:d=.75,grav:h=-8,drag:p=1.6,alpha:g=1,dir:y=null}=s;for(let m=0;m<r;m++){let f=Math.random()*Math.PI*2,b=Math.sqrt(Math.random()),v=a*(.35+Math.random()*.9),x=Math.cos(f)*b*v*c,w=Math.sin(f)*b*v*c,E=o*(.3+Math.random())+(Math.random()-.3)*3;y&&(x+=y.x*v,E+=y.y*v*.6,w+=y.z*v),this.emit(t+(Math.random()-.5)*.6,e+Math.random()*.7,i+(Math.random()-.5)*.6,x,E,w,{life:d*(.6+Math.random()*.8),size:l*(.6+Math.random()*.9),color:u,alpha:g*(.55+Math.random()*.45),grav:h,drag:p})}}dustAt(t,e,i,s={}){let{count:r=12,spread:a=2.2,size:o=14,color:c=[.65,.61,.54],life:l=1.6,rise:u=1.4,alpha:d=.75}=s;for(let h=0;h<r;h++){this.dusts.length>=this.maxDust&&this.dusts.shift();let p=Math.random()*Math.PI*2,g=Math.random()*a;this.dusts.push({x:t+Math.cos(p)*g,y:e+.3+Math.random()*.8,z:i+Math.sin(p)*g,vx:Math.cos(p)*(.5+Math.random())*1.6,vy:(.4+Math.random())*u*.7,vz:Math.sin(p)*(.5+Math.random())*1.6,t:0,life:l*(.6+Math.random()*.7),size:o*(.55+Math.random()*.8),color:c,alpha:d*(.55+Math.random()*.45)})}}debrisAt(t,e,i,s={}){let{count:r=10,speed:a=8,size:o=.5,up:c=7,dir:l=null}=s;for(let u=0;u<r;u++){this.debris.length>=this.maxD&&this.debris.shift();let d=Math.random()*Math.PI*2,h=Math.sqrt(Math.random()),p=Math.cos(d)*h*a,g=Math.sin(d)*h*a,y=c*(.5+Math.random()*.9);l&&(p+=l.x*a*1.2,y+=l.y*a*.5,g+=l.z*a*1.2),this.debris.push({x:t+(Math.random()-.5)*2.2,y:e+.4+Math.random()*.8,z:i+(Math.random()-.5)*2.2,vx:p,vy:y,vz:g,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,ax:(Math.random()-.5)*9,ay:(Math.random()-.5)*9,az:(Math.random()-.5)*9,sx:o*(.5+Math.random()),sy:o*(.35+Math.random()*.7),sz:o*(.5+Math.random()),t:0,life:1.2+Math.random()*1})}}ring(t,e,i,s={}){let{r0:r=1,r1:a=9,dur:o=.55,alpha:c=.85,color:l=16769712}=s;for(let u of this.rings)if(!u.mesh.visible)return u.mesh.position.set(t,e,i),u.mesh.scale.setScalar(r*2),u.mat.color.set(l),u.t=0,u.dur=o,u.r0=r,u.r1=a,u.alpha=c,u.mesh.visible=!0,!0;return!1}flash(t,e,i,s={}){let{size:r=7,dur:a=.28,alpha:o=.9,color:c=16773324}=s;for(let l of this.flashes)if(!l.sp.visible)return l.sp.position.set(t,e,i),l.sp.material.color.set(c),l.sp.scale.setScalar(r),l.t=0,l.dur=a,l.size=r,l.alpha=o,l.sp.visible=!0,!0;return!1}beam(t,e,i,s,r={}){let{w:a=.55,dur:o=.35,alpha:c=.85,color:l=14677759}=r;for(let u of this.beams)if(!u.mesh.visible)return u.mesh.position.set(t,(e+i)/2,s),u.mat.color.set(l),u.w=a,u.h=Math.abs(i-e),u.t=0,u.dur=o,u.alpha=c,u.mesh.visible=!0,!0;return!1}line(t,e,i={}){let{w:s=.35,h:r=.35,dur:a=.32,alpha:o=.95,color:c=14677759}=i;for(let l of this.lines){if(l.mesh.visible)continue;kh.copy(t),Vh.copy(e),l.mesh.position.addVectors(kh,Vh).multiplyScalar(.5),Ua.subVectors(Vh,kh);let u=Math.max(.01,Ua.length());return Ua.normalize(),l.mesh.quaternion.setFromUnitVectors(s1,Ua),l.mesh.scale.set(s,r,u),l.mat.color.set(c),l.t=0,l.dur=a,l.alpha=o,l.w=s,l.h=r,l.mesh.visible=!0,!0}return!1}rainSword(t,e,i,s={}){let{dur:r=.4,alpha:a=.9,color:o=14677247,tilt:c=0}=s;for(let l of this.rainSwords)if(!l.mesh.visible)return l.mesh.position.set(t,e,i),l.mesh.rotation.set(Math.PI,0,c),l.mesh.scale.setScalar(1),l.mat.color.set(o),l.t=0,l.dur=r,l.alpha=a,l.mesh.visible=!0,!0;return!1}update(t,e){this.time+=t;let i=this.parts,s=0;for(let d=0;d<i.length;d++){let h=i[d];if(h.t+=t,h.t>=h.life)continue;h.vy+=h.grav*t;let p=Math.exp(-h.drag*t);h.vx*=p,h.vz*=p,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;let g=h.t/h.life,y=h.alpha*(1-g*g)*(g<.12?g/.12:1);this.pPos[s*3]=h.x,this.pPos[s*3+1]=h.y,this.pPos[s*3+2]=h.z,this.pCol[s*3]=h.color[0],this.pCol[s*3+1]=h.color[1],this.pCol[s*3+2]=h.color[2],this.pSize[s]=h.size*(.6+.6*(1-g)),this.pAlpha[s]=y,i[s]=h,s++}i.length=s;let r=this.points.geometry;r.setDrawRange(0,s),r.attributes.position.needsUpdate=!0,r.attributes.aColor.needsUpdate=!0,r.attributes.aSize.needsUpdate=!0,r.attributes.aAlpha.needsUpdate=!0;let a=this.dusts,o=0;for(let d=0;d<a.length;d++){let h=a[d];if(h.t+=t,h.t>=h.life)continue;let p=Math.exp(-1.4*t);h.vx*=p,h.vz*=p,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;let g=h.t/h.life,y=h.alpha*Math.sin(Math.min(1,g)*Math.PI)*(g<.15?g/.15:1);this.dPos[o*3]=h.x,this.dPos[o*3+1]=h.y,this.dPos[o*3+2]=h.z,this.dCol[o*3]=h.color[0],this.dCol[o*3+1]=h.color[1],this.dCol[o*3+2]=h.color[2],this.dSize[o]=h.size*(.7+1.1*g),this.dAlpha[o]=y,a[o]=h,o++}a.length=o;let c=this.dustPoints.geometry;c.setDrawRange(0,o),c.attributes.position.needsUpdate=!0,c.attributes.aColor.needsUpdate=!0,c.attributes.aSize.needsUpdate=!0,c.attributes.aAlpha.needsUpdate=!0;let l=this.debris;for(let d=l.length-1;d>=0;d--){let h=l[d];h.t+=t,h.vy-=22*t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.rx+=h.ax*t,h.ry+=h.ay*t,h.rz+=h.az*t,h.t>h.life&&l.splice(d,1)}let u=0;for(let d=0;d<l.length;d++){let h=l[d],p=Math.min(1,(h.life-h.t)/.35);vf.set(h.rx,h.ry,h.rz),_f.setFromEuler(vf),Mf.set(h.sx*p,h.sy*p,h.sz*p),bf.set(h.x,Math.max(-20,h.y),h.z),xf.compose(bf,_f,Mf),this.dMesh.setMatrixAt(u,xf),u++}this.dMesh.count=u,this.dMesh.instanceMatrix.needsUpdate=!0;for(let d of this.rings){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur),p=1-(1-h)*(1-h),g=d.r0+(d.r1-d.r0)*p;d.mesh.scale.setScalar(g*2),d.mat.opacity=d.alpha*(1-h)*(1-h),h>=1&&(d.mesh.visible=!1)}for(let d of this.flashes){if(!d.sp.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur);d.sp.material.opacity=d.alpha*(1-h)*(1-h),d.sp.scale.setScalar(d.size*(.7+.7*h)),h>=1&&(d.sp.visible=!1)}for(let d of this.beams){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur),p=.75+.5*h;d.mesh.scale.set(d.w*p,d.h,1),d.mat.opacity=d.alpha*(1-h)*(1-h),e&&d.mesh.quaternion.copy(e.quaternion),h>=1&&(d.mesh.visible=!1)}for(let d of this.lines){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur),p=1-h;d.mat.opacity=d.alpha*p*p,d.mesh.scale.x=d.w*(.5+.8*p),d.mesh.scale.y=d.h*(.5+.8*p),h>=1&&(d.mesh.visible=!1)}for(let d of this.rainSwords){if(!d.mesh.visible)continue;d.t+=t;let h=Math.min(1,d.t/d.dur);d.mat.opacity=d.alpha*(1-h)*(1-h),d.mesh.position.y-=t*34,h>=1&&(d.mesh.visible=!1)}}},za=class{constructor(){this.ac=null,this.on=!0,this.master=null,this.noiseBuf=null,this._unsub=null}_applyGain(){this.master&&(this.master.gain.value=this.on?.5*Hh().sfx:0)}enable(){if(this.on)try{if(this.ac){this.ac.state==="suspended"&&this.ac.resume&&this.ac.resume(),this._applyGain();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ac=new t,this.master=this.ac.createGain(),this.master.gain.value=.5*Hh().sfx,this.master.connect(this.ac.destination),this._unsub=gf(()=>this._applyGain());let e=Math.floor(this.ac.sampleRate*1.2),i=this.ac.createBuffer(1,e,this.ac.sampleRate),s=i.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;this.noiseBuf=i}catch{}}toggle(){return this.on=!this.on,this._applyGain(),this.on&&this.enable(),this.on}_noise({dur:t=.3,type:e="bandpass",f0:i=800,f1:s=300,q:r=.9,gain:a=.3,delay:o=0}){try{let c=this.ac;if(!c||!this.on||!this.noiseBuf)return;let l=c.currentTime+o,u=c.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;let d=c.createBiquadFilter();d.type=e,d.Q.value=r,d.frequency.setValueAtTime(i,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,s),l+t);let h=c.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(a,l+Math.min(.04,t*.2)),h.gain.exponentialRampToValueAtTime(1e-4,l+t),u.connect(d).connect(h).connect(this.master),u.start(l),u.stop(l+t+.05)}catch{}}_tone({freq:t=440,freq2:e=null,dur:i=.25,type:s="sine",gain:r=.2,delay:a=0}){try{let o=this.ac;if(!o||!this.on)return;let c=o.currentTime+a,l=o.createOscillator();l.type=s,l.frequency.setValueAtTime(t,c),e&&l.frequency.exponentialRampToValueAtTime(Math.max(30,e),c+i);let u=o.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+.012),u.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(u).connect(this.master),l.start(c),l.stop(c+i+.05)}catch{}}slash(){this._noise({dur:.22,type:"bandpass",f0:2600,f1:500,q:1.6,gain:.26}),this._tone({freq:1800,freq2:900,dur:.12,type:"triangle",gain:.08})}whoosh(){this._noise({dur:.34,type:"bandpass",f0:500,f1:1800,q:.8,gain:.22})}clink(){this._tone({freq:2400,freq2:1500,dur:.18,type:"triangle",gain:.16}),this._noise({dur:.1,type:"highpass",f0:3200,f1:4200,q:.5,gain:.12})}boom(t=1){this._noise({dur:.55+.3*t,type:"lowpass",f0:320+200*t,f1:60,q:.6,gain:.42+.15*t}),this._tone({freq:120,freq2:34,dur:.55+.2*t,type:"sine",gain:.32+.1*t}),this._noise({dur:.2,type:"bandpass",f0:1800,f1:700,q:.7,gain:.2})}thunder(){this._noise({dur:1.1,type:"lowpass",f0:900,f1:80,q:.8,gain:.36,delay:.04}),this._tone({freq:70,freq2:30,dur:.9,type:"sine",gain:.3,delay:.02}),this._noise({dur:.18,type:"highpass",f0:2400,f1:1800,q:.5,gain:.2})}splash(){this._noise({dur:.5,type:"bandpass",f0:900,f1:240,q:.7,gain:.3}),this._noise({dur:.22,type:"highpass",f0:2200,f1:1500,q:.5,gain:.16})}dash(){this._noise({dur:.4,type:"bandpass",f0:380,f1:2400,q:.9,gain:.26})}seal(){this._tone({freq:320,freq2:180,dur:.6,type:"sine",gain:.22}),this._noise({dur:.5,type:"lowpass",f0:700,f1:120,q:.7,gain:.3})}chime(){this._tone({freq:880,dur:.9,type:"sine",gain:.12}),this._tone({freq:1320,dur:.8,type:"sine",gain:.07,delay:.06})}collect(){this.chime(),this._tone({freq:660,dur:.7,type:"triangle",gain:.09,delay:.04}),this._tone({freq:1760,dur:.5,type:"sine",gain:.05,delay:.12})}rain(){for(let t=0;t<4;t++)this._noise({dur:.12,type:"highpass",f0:2600+t*300,f1:1400,q:.6,gain:.14,delay:.04+t*.13}),this._tone({freq:1900+t*220,freq2:1100,dur:.09,type:"triangle",gain:.06,delay:.05+t*.13})}land(){this._tone({freq:196,freq2:98,dur:1.2,type:"sine",gain:.16}),this._tone({freq:293.66,dur:1.4,type:"sine",gain:.08,delay:.08}),this._noise({dur:.8,type:"lowpass",f0:500,f1:90,q:.5,gain:.16})}};var Wh="lingxu.yujian.v1",Sf=[{id:"gate_arch",label:"山门牌坊",zone:"gate"},{id:"gate_steps",label:"石阶云海",zone:"gate"},{id:"giant_sword",label:"剑冢巨剑",zone:"sword"},{id:"sword_array",label:"剑阵石台",zone:"sword"},{id:"three_gates",label:"三界门",zone:"backhill"},{id:"heart_tower",label:"心渊塔",zone:"backhill"}],av=Object.fromEntries(Sf.map(n=>[n.id,n.label]));var Ef=new Set(["__proto__","constructor","prototype"]),$r=n=>!!n&&typeof n=="object"&&!Array.isArray(n);function wf(){try{return globalThis.localStorage||null}catch{return null}}function ur(n){let t={v:1,seen:{},cgShown:!1,routes:[],best:{},landing:null,claimed:"",claimedSeen:{},trips:0};if(!$r(n))return t;if($r(n.seen))for(let[e,i]of Object.entries(n.seen))!Ef.has(e)&&i&&(t.seen[e]=!0);if(t.cgShown=!!n.cgShown,Array.isArray(n.routes)&&(t.routes=[...new Set(n.routes.filter(e=>typeof e=="string"&&e))].slice(0,8)),$r(n.best)&&(t.best={...n.best}),$r(n.landing)&&(t.landing={id:String(n.landing.id||""),at:Math.max(0,Number(n.landing.at)||0),seen:Array.isArray(n.landing.seen)?n.landing.seen.filter(e=>typeof e=="string"):[],routes:Array.isArray(n.landing.routes)?n.landing.routes.filter(e=>typeof e=="string"):[],broken:Math.max(0,Math.round(Number(n.landing.broken)||0))}),t.claimed=typeof n.claimed=="string"?n.claimed:"",$r(n.claimedSeen))for(let[e,i]of Object.entries(n.claimedSeen))!Ef.has(e)&&i&&(t.claimedSeen[e]=!0);return t.trips=Math.max(0,Math.round(Number(n.trips)||0)),t}function Tf(n=wf()){if(!n||typeof n.getItem!="function")return ur(null);try{return ur(JSON.parse(n.getItem(Wh)||"null"))}catch{return ur(null)}}function Af(n,t=wf()){if(!t||typeof t.setItem!="function")return!1;try{return t.setItem(Wh,JSON.stringify(ur(n))),!0}catch{return!1}}function r1(n){let t=ur(n);return Sf.filter(e=>t.seen[e.id]).map(e=>e.id)}function Rf(n,t={}){let e=ur(n),i=Math.max(0,Number(t.now)||Date.now()),s=String(t.id||`yj-${i.toString(36)}-${Math.floor(Math.random()*1e6).toString(36)}`);return e.landing={id:s,at:i,seen:r1(e),routes:(Array.isArray(t.routes)?t.routes:e.routes).filter(r=>typeof r=="string").slice(0,8),broken:Math.max(0,Math.round(Number(t.broken)||0))},e.trips=(e.trips||0)+1,e.cgShown=!0,e}function Xh(n){let t=String(n||"").trim();if(!/(^|\/)scenes\.html(?:[?#]|$)/.test(t))return"./scenes.html?scene=map&yujian=return";let e=t.indexOf("#"),i=e>=0?t.slice(e):"",s=e>=0?t.slice(0,e):t,r=s.indexOf("?"),a=r>=0?s.slice(0,r):s,o=r>=0?s.slice(r+1):"",c=new URLSearchParams(o);return c.set("yujian","return"),!c.get("scene")&&!c.get("panel")&&c.set("scene","map"),`${a}?${c.toString()}${i}`}var Cf=performance.now();var re=n=>document.getElementById(n),pn=(n,t,e)=>n<t?t:n>e?e:n,ka=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Wf={nine:{key:"1",name:"九剑",cd:0,cost:0,gain:8},slash:{key:"2",name:"斩空诀",cd:1.5,cost:0},rain:{key:"3",name:"七十二剑",cd:6,cost:0},seal:{key:"4",name:"翻天印",cd:7,cost:0},allsword:{key:"5",name:"万剑归一",cd:10,cost:100}},oo=["nine","slash","rain","seal","allsword"],he=Tf();function zn(){try{he.best={...he.best,seen:Object.keys(he.seen).filter(n=>he.seen[n]).length,broken:Zn.broken,lastZone:Xt.zone},Af(he)}catch{}}var Xf=new URLSearchParams(location.search),Va=re("stage"),qf=(()=>{try{return window.matchMedia("(pointer: coarse)").matches}catch{return!1}})(),Oa=window.innerWidth<=760||qf,o1=!Xf.has("noshadow"),qe,Ti,xe,Ft,At,_r,Lt,no=!1,a1=!1,Ba=0;try{qe=new ra({canvas:Va,antialias:!Oa,alpha:!1,powerPreference:"high-performance"}),qe.outputColorSpace=Pe,qe.toneMapping=ch,qe.toneMappingExposure=1.03,no=o1&&!Oa,qe.shadowMap.enabled=no,qe.shadowMap.type=oh,qe.shadowMap.autoUpdate=!1,qe.shadowMap.needsUpdate=!0,qe.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),qe.setSize(window.innerWidth,window.innerHeight,!1),Ti=new nr,xe=new rn(60,window.innerWidth/Math.max(1,window.innerHeight),.1,520),xe.rotation.order="YXZ",Ti.add(xe),Ft=df({renderer:qe,scene:Ti,camera:xe,mobile:Oa,shadow:no}),qe.toneMappingExposure=Ft.env.expo*1.1,At=new Na(Ti),_r=new Da(Ti),Lt=new za}catch(n){console.error("[yujian] 初始化失败",n);let t=re("loading");t&&(t.classList.add("error"),t.innerHTML=`<div class="ld-error-msg">云游无法呈现：${ka(n&&n.message||n)}</div><div class="ld-links"><a href="./scenes.html?scene=map">回舆图</a><a href="./index.html">回标题</a></div>`)}var V={pos:new P(0,4,48),yaw:0,pitch:-.06,roll:0,speed:0,vy:0,sprint:!1,energy:100,turn:0,firstPerson:!1},si={nine:0,slash:0,rain:0,seal:0,allsword:0},Zn={broken:0,craters:0},Kh=null,ji=0,to=0,Pf=60,Zh=60;var Jh=0,jr=0,qh=0,Ga=60,If=new P(9999,0,0),wn="gate",Wa=!1,Kn=!1,Xa=null,Ha=!1,c1=null,Lf=0,Df=0,Tn=0,ts=!1;var Tt={active:!1,phase:"",t:0,from:new P,to:new P,navigated:!1},dr=new P,io=new P,Qe=new Set,fn={fwd:!1,left:!1,right:!1,up:!1,down:!1,sprint:!1},fr=[],mr=[],Xt={ready:!1,zone:"gate",pos:[0,0,0],yaw:0,pitch:0,speed:0,energy:100,sprinting:!1,firstPerson:!1,cooldowns:{...si},destroyed:0,broken:0,breakablesTotal:0,breakablesAlive:0,seen:{},seenCount:0,cgShown:!!he.cgShown,cgPhase:"",fps:60,loadMs:0,buildMs:0,landingDist:0,journalOpen:!1,paused:!1,shadow:no,lastImpact:null},l1=re("loading"),Uf=re("zone-pill"),Nf=re("hud-seen"),zf=re("hud-broken"),Ff=re("hud-fps"),Of=re("energy-fill"),h1=re("energy-num"),eo=re("prompt"),Fa=re("toast"),Yh=re("card"),u1=re("card-title"),d1=re("card-text"),$h=re("journal"),Bf=re("j-list"),f1=re("j-prog"),Ya=re("cg"),eu=re("cg-fade"),p1=re("cg-img"),fv=re("skillbar"),Hf=re("audio-txt"),jh={};function m1(){let n=re("skills");if(n){n.innerHTML=oo.map(t=>{let e=Wf[t];return`<button class="sk" type="button" data-skill="${t}" aria-label="${e.name}"><span class="sk-key">${e.key}</span><span class="sk-name">${e.name}</span><span class="sk-cd" aria-hidden="true"></span></button>`}).join(""),jh={};for(let t of n.querySelectorAll(".sk"))jh[t.dataset.skill]=t,t.addEventListener("click",e=>{e.preventDefault(),Lt&&Lt.enable(),Ai(t.dataset.skill)})}}function g1(n){return Dh.find(t=>t.id===n)||Dh[0]}function Ri(n=!1){let t=Ss.reduce((s,r)=>s+(he.seen[r.id]?1:0),0);(n||Nf.textContent!==`${t}/6`)&&(Nf.textContent=`${t}/6`),(n||zf.textContent!==String(Zn.broken))&&(zf.textContent=String(Zn.broken));let e=g1(wn);Uf.textContent=`${e.ch} · ${e.name}`,Uf.dataset.zone=wn;let i=`${pn(V.energy,0,100).toFixed(0)}%`;Of.style.width=i,h1.textContent=String(Math.round(V.energy)),Of.classList.toggle("full",V.energy>=99.5);for(let s of oo){let r=jh[s];if(!r)continue;let a=si[s]||0,o=a>.05?(a>=1,a.toFixed(1)):"",c=r.querySelector(".sk-cd");c&&c.textContent!==o&&(c.textContent=o),r.classList.toggle("cooling",a>.05),r.classList.toggle("need",s==="allsword"&&V.energy<99.5)}Ff&&(Ff.textContent=Jh?`${Math.round(Jh)} fps`:"-- fps"),$h.classList.toggle("show",Kn),Xt.journalOpen=Kn,Xt.paused=Wa}function nu(){if(!Bf)return;let n=Ss.reduce((t,e)=>t+(he.seen[e.id]?1:0),0);f1.textContent=`已得 ${n} / ${Ss.length}`,Bf.innerHTML=Ss.map(t=>{let e=!!he.seen[t.id];return`<div class="j-item ${e?"got":""}">
      <div class="j-mark">${e?"见":"隐"}</div>
      <div class="j-body"><div class="j-label">${ka(t.label)}</div><div class="j-text">${e?ka(t.text):"尚在云山之中，未曾见到。"}</div></div>
    </div>`}).join("")}function gr(n=null){return Kn=n===null?!Kn:!!n,Kn&&nu(),Ri(!0),Kn}function Ka(n,t=1600){Fa&&(Fa.textContent=n,Fa.classList.add("show"),clearTimeout(Df),Df=setTimeout(()=>Fa.classList.remove("show"),t))}function y1(n,t){Yh&&(u1.textContent=n,d1.textContent=t,Yh.classList.add("show"),clearTimeout(Lf),Lf=setTimeout(()=>Yh.classList.remove("show"),2800))}function pr(n,t){if(c1=t||null,!n){eo.classList.remove("show"),eo.textContent="";return}eo.innerHTML=`<span class="p-key">E</span><span>${ka(n)}</span>`,eo.classList.add("show")}function qa(n){V.pos.set(n.x,n.y,n.z),V.yaw=n.yaw||0,V.pitch=n.pitch==null?-.06:n.pitch,V.speed=0,V.vy=0,V.roll=0,V.turn=0}function Qh(n,t){let e=V.pos,i=Math.cos(V.pitch),s=Math.sin(V.pitch),r=Math.sin(V.yaw),a=-Math.cos(V.yaw),o=new P(r*i,s,a*i),c=new P(e.x,e.y+1.35,e.z);if(V.firstPerson)n.set(e.x+r*.35,e.y+1.42,e.z+a*.35),t.copy(n).add(o);else{let u=Math.cos(V.yaw),d=Math.sin(V.yaw);n.set(c.x-o.x*8+u*1.7,c.y-o.y*8+1.15,c.z-o.z*8+d*1.7);let h=Ft.terrain.heightAt(n.x,n.z)+1.4;n.y<h&&(n.y=h),t.set(c.x+o.x*5+u*.35,c.y+o.y*5,c.z+o.z*5+d*.35)}}function yr(){Qh(dr,io),xe.position.copy(dr),xe.lookAt(io),xe.updateMatrixWorld()}function Za(){return Ft?Ft.points:[]}function iu(n){return!n||he.seen[n.id]?!1:(he.seen[n.id]=!0,n.root.visible=!1,zn(),Lt&&Lt.collect(),y1(n.label,n.text||""),Ri(!0),pr(null),!0)}function su(n=!1){if(Tt.active||!ts||!n&&Tt.phase)return;Tt.active=!0,Tt.phase="dive",Tt.t=0,Tt.navigated=!1;let t=Sn.x,e=Sn.z-4.5;Tt.from.copy(V.pos),Tt.to.set(t,3.6,e),Tt.from.distanceTo(Tt.to)>70&&Tt.from.set(t,24,e+26),V.yaw=0,V.pitch=-.5,V.speed=0,V.vy=0,Kn=!1,pr(null),Lt&&Lt.enable(),Lt&&Lt.land(),he.routes.includes("backhill")||he.routes.push("backhill"),he=Rf(he,{routes:he.routes,broken:Zn.broken}),zn(),Xt.cgShown=!0}function tu(){let n="";try{n=sessionStorage.getItem("lingxu.yujian.return")||""}catch{}if(n&&/(^|\/)scenes\.html(?:[?#]|$)/.test(n))return Xh(n);let t=Xf.get("from")||"";return t==="scenes"||t==="realm"||t==="more"?Xh("./scenes.html?scene=map"):"./scenes.html?scene=map&yujian=return"}function kf(){Tt.navigated||(Tt.navigated=!0,zn(),window.location.href="./shijing.html?from=yujian")}function Qi(){Tt.navigated||(Tt.navigated=!0,zn(),window.location.href=tu())}function Yf(n){if(Tt.active){if(Tt.t+=n,Tt.phase==="dive"){let t=Math.min(1,Tt.t/.8),e=t*t*(3-2*t);V.pos.lerpVectors(Tt.from,Tt.to,e),V.pitch=-.5-.35*e,V.yaw=0,t>=1&&(Tt.phase="fade",Tt.t=0,eu.classList.add("show"),Xt.cgPhase="fade");return}if(Tt.phase==="fade"){Tt.t>=.4&&(Tt.phase="show",Tt.t=0,he.cgShown=!0,zn(),Ya.classList.add("show"),x1(),Xt.cgPhase="show",Xt.cgShown=!0,Lt&&Lt.land());return}Tt.phase==="show"&&Tt.t>=6&&Qi()}}function x1(){let n=document.querySelector(".cg-kicker");n&&(n.textContent="灵墟 · 后山")}var wi=new P;function _1(){xe.getWorldDirection(wi);let n=xe.position.x,t=xe.position.y,e=xe.position.z,i=null,s=2.5;for(let r=0;r<110;r++){let a=s+1.2,o=n+wi.x*a,c=t+wi.y*a,l=e+wi.z*a;if(c<=Ft.terrain.heightAt(o,l)){let u=s,d=a;for(let y=0;y<6;y++){let m=(u+d)/2,f=n+wi.x*m,b=t+wi.y*m,v=e+wi.z*m;b<=Ft.terrain.heightAt(f,v)?d=m:u=m}let h=(u+d)/2,p=pn(n+wi.x*h,-ri+4,ri-4),g=pn(e+wi.z*h,-oi+4,oi-4);i=new P(p,Ft.terrain.heightAt(p,g),g);break}if(a>110||c<-25)break;s=a}if(!i){let r=Kf(V.pos.x+Math.sin(V.yaw)*22,V.pos.z-Math.cos(V.yaw)*22);i=new P(r.x,Ft.terrain.heightAt(r.x,r.z),r.z)}return i}var ri=160,oi=100;function Kf(n,t){return{x:pn(n,-ri+5,ri-5),z:pn(t,-oi+5,oi-5)}}function Zf(n,t){return((n-ke.x)/ke.rx)**2+((t-ke.z)/ke.rz)**2>=1||Ft.terrain.heightAt(n,t)>ke.y+.15?null:ke.y}function so(n,t,e,i){if(!(!n||!n.length)){for(let s of n){let r=s.b,a=r.center,o=Ft.terrain.heightAt(a.x,a.z);s.type==="break"?(At.debrisAt(a.x,Math.max(a.y-.4,o+.3),a.z,{count:r.debris&&r.debris.count||12,speed:9,size:r.debris&&r.debris.size||.5,up:8}),At.dustAt(a.x,o,a.z,{count:10,size:14,spread:2.4}),At.ring(a.x,o+.15,a.z,{r0:.6,r1:5.2,dur:.45,alpha:.6,color:16770752}),r.kind==="chain"?(Lt.clink(),Lt.whoosh()):(Lt.boom(.35),Lt.clink()),Zn.broken++):s.type==="hit"?(At.debrisAt(a.x,a.y,a.z,{count:4,speed:5,size:.3,up:5}),Lt.clink()):s.type==="shake"?(At.debrisAt(t,e+.6,i,{count:6,speed:6,size:.5,up:7}),At.dustAt(t,e,i,{count:6,size:15,spread:2.6})):s.type==="crack"&&(At.debrisAt(a.x,Math.min(a.y,o+4),a.z,{count:24,speed:11,size:.85,up:10}),At.dustAt(a.x,Math.max(o,e),a.z,{count:16,size:22,spread:4}),At.flash(a.x,a.y,a.z,{size:14,dur:.4,alpha:.8}),At.ring(a.x,Math.max(o,e)+.2,a.z,{r0:1,r1:12,dur:.7,alpha:.7,color:16767136}),Lt.boom(1.1),Lt.thunder(),Zn.broken++)}Ri(!0)}}function v1(n,t,e){let i=Zf(n,t);return i===null?!1:(At.ring(n,i+.06,t,{r0:1,r1:4+e*1.5,dur:.9,alpha:.85,color:14218495}),At.beam(n,i,i+6+e*.6,t,{w:.9+e*.14,dur:.55,alpha:.85,color:13628159}),At.burst(n,i+.4,t,{count:22,speed:8,up:9,size:5,color:[.75,.92,1],life:.9}),At.dustAt(n,i+.4,t,{count:8,size:14,color:[.82,.9,.92],spread:2.2}),Lt.splash(),!0)}function xr(n,t,e,i,s={}){let r=pn(n,-ri+4,ri-4),a=pn(t,-oi+4,oi-4),o=Zf(r,a)!==null,c=Ft.terrain.heightAt(r,a);return Ft.terrain.crater(r,a,e,i,s),Ft.grass.relevel(r,a,e*1.15),Zn.craters++,Kh={x:+r.toFixed(2),z:+a.toFixed(2),y:+c.toFixed(2),r:e,depth:i},!o&&s.debris!==!1&&At.debrisAt(r,c+.4,a,{count:s.debrisCount||Math.min(40,Math.round(6+e*1.6)),speed:6+e*.55,size:s.debrisSize||Math.min(1,.36+e*.035),up:5+e*.35}),s.dust!==!1&&At.dustAt(r,c,a,{count:s.dustCount||Math.min(22,Math.round(5+e*.8)),size:5+e*.55,spread:1.6+e*.28,color:[.44,.41,.36]}),o&&v1(r,a,e),{x:r,z:a,y:c}}function Vf(n,t,e,i){return mr.push({obj:n,t:0,dur:t,update:e,onDone:i}),n}function Jf(n){for(let t=mr.length-1;t>=0;t--){let e=mr[t];e.t+=n;let i=Math.min(1,e.t/e.dur);try{e.update&&e.update(i,e)}catch{}if(e.t>=e.dur){try{e.onDone&&e.onDone(e)}catch{}e.obj&&e.obj.parent&&e.obj.parent.remove(e.obj),e.obj&&e.dispose&&e.obj.traverse&&e.obj.traverse(s=>{s.geometry&&s.geometry.dispose()}),mr.splice(t,1)}}}function M1(){let n=document.createElement("canvas");n.width=256,n.height=256;let t=n.getContext("2d");t.fillStyle="#c9a25a",t.fillRect(0,0,256,256),t.strokeStyle="#4a2f14",t.lineWidth=12,t.strokeRect(16,16,224,224),t.fillStyle="#3a220e",t.font='bold 168px "Noto Serif SC", "Songti SC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("印",128,138);let e=new Ln(n);return e.colorSpace=Pe,e}function b1(){let n=new ie,t=M1(),e=new Ne({map:t,color:16777215,roughness:.42,metalness:.55,emissive:6965786,emissiveIntensity:.65}),i=new ft(new Ie(7.2,2.8,7.2),e);n.add(i);let s=new ft(new Ie(3.6,1.8,3.6),e);s.position.y=2.2,n.add(s);let r=new ft(new ae(16,16),new ge({map:$f(),color:16767120,transparent:!0,opacity:.5,blending:oe,depthWrite:!1,side:Kt,toneMapped:!1}));return r.rotation.x=-Math.PI/2,r.position.y=-1.55,n.add(r),n}var Qr=null;function $f(){if(Qr)return Qr;let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,10,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.7,"rgba(255,255,255,0.2)"),e.addColorStop(.86,"rgba(255,255,255,0.95)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Qr=new Ln(n),Qr.colorSpace=Pe,Qr}function E1(){let n=new ie,t=new Ne({color:14676212,roughness:.22,metalness:.88,emissive:7320772,emissiveIntensity:.8}),e=new Ne({color:14202488,roughness:.36,metalness:.8,emissive:4862998,emissiveIntensity:.4}),i=new ft(new Ie(2.4,26,.8),t);i.position.y=13,n.add(i);let s=new ft(new Ze(1.7,6,4),t);s.position.y=29,s.rotation.y=Math.PI/4,n.add(s);let r=new ft(new Ie(7.4,1.2,1.6),e);r.position.y=-.6,n.add(r);let a=new ft(new ve(.5,.6,5,8),new Ne({color:2760474,roughness:.8}));a.position.y=-3.8,n.add(a);let o=new ft(new ae(20,20),new ge({map:$f(),color:16769446,transparent:!0,opacity:.45,blending:oe,depthWrite:!1,side:Kt,toneMapped:!1}));return o.rotation.x=-Math.PI/2,o.position.y=6,n.add(o),n}function Ai(n){if(!ts||Tt.active)return!1;let t=Wf[n];if(!t||si[n]>0)return!1;if(t.cost&&V.energy<99.5)return Ka("剑意未满"),!1;Lt&&Lt.enable(),si[n]=t.cd,t.cost&&(V.energy=Math.max(0,V.energy-t.cost)),t.gain&&(V.energy=Math.min(100,V.energy+t.gain));let e=_1(),i=Math.sin(V.yaw),s=-Math.cos(V.yaw);if(n==="nine"){si.nine=0;let r=e,a=xr(r.x,r.z,2.6,1.2,{tint:"gold",debrisCount:5,debrisSize:.34,dustCount:4}),o=Ft.damageAt(r.x,r.y+1,r.z,3.4,2);so(o,r.x,r.y,r.z);let c=new P(V.pos.x+i*1.4,V.pos.y+.7,V.pos.z+s*1.4);return At.line(c,new P(r.x,r.y+1.1,r.z),{w:.2,h:.2,dur:.16,color:14349567}),At.flash(r.x,r.y+1,r.z,{size:4.5,dur:.2,color:15398655}),At.ring(r.x,r.y+.15,r.z,{r0:.4,r1:4.2,dur:.34,alpha:.7,color:13626111}),At.burst(r.x,r.y+.6,r.z,{count:10,speed:7,size:4,color:[.72,.9,1]}),Lt.slash(),!0}if(n==="slash"){let r=e.x-V.pos.x,a=e.z-V.pos.z,o=Math.hypot(r,a);o<6&&(r=i,a=s,o=26),r/=o,a/=o,o=pn(o+6,18,40);let c=V.pos.x+r*2.5,l=V.pos.z+a*2.5,u=c+r*o,d=l+a*o,h=(b,v)=>Ft.terrain.heightAt(pn(b,-ri+4,ri-4),pn(v,-oi+4,oi-4)),p=[],g=7;for(let b=0;b<g;b++){let v=(b+.6)/g,x=c+r*o*v,w=l+a*o*v,E=xr(x,w,1.65,1.55,{tint:"gold",debris:b%2===0,debrisCount:3,debrisSize:.3,dustCount:4}),S=Ft.damageAt(x,E.y+1,w,2.4,3);p.push(...S)}let y=Ft.damageLine(c,l,u,d,2.8,3);so([...p,...y],u,h(u,d),d);let m=h(c,l)+1,f=h(u,d)+1.2;At.line(new P(c,m,l),new P(u,f,d),{w:.95,h:.95,dur:.36,color:14284543}),At.line(new P(c,m+.35,l),new P(u,f+.35,d),{w:.4,h:.4,dur:.28,color:16777215}),At.flash((c+u)/2,(m+f)/2+.6,(l+d)/2,{size:8,dur:.26,alpha:.7,color:14218495});for(let b=1;b<5;b++){let v=b/5,x=c+r*o*v,w=l+a*o*v;At.burst(x,h(x,w)+.6,w,{count:4,speed:5,up:4,size:3.4,color:[.75,.92,1],life:.5})}return Lt.slash(),Lt.whoosh(),Tn=Math.max(Tn,.35),!0}if(n==="rain"){let r=e.x,a=e.z;At.ring(r,e.y+.2,a,{r0:1,r1:15,dur:.8,alpha:.35,color:12575999}),Lt.rain(),Lt.whoosh();for(let o=0;o<12;o++){let c=o/12*Math.PI*2+Math.random()*.5,l=Math.sqrt((o+.5)/12)*13.5,u=Kf(r+Math.cos(c)*l,a+Math.sin(c)*l),d=.12+Math.random()*.72;T1(d,()=>{let h=Ft.terrain.heightAt(u.x,u.z);xr(u.x,u.z,4,2,{tint:"cyan",debrisCount:8,debrisSize:.5,dustCount:6});let p=Ft.damageAt(u.x,h+1,u.z,5,2);so(p,u.x,h,u.z),At.beam(u.x,h+1,h+32,u.z,{w:.75,dur:.32,alpha:.85,color:14086399}),At.rainSword(u.x,h+18,u.z,{dur:.42,alpha:.95,color:14874367}),At.flash(u.x,h+1.4,u.z,{size:6,dur:.22,alpha:.8,color:14677247}),At.ring(u.x,h+.18,u.z,{r0:.6,r1:6,dur:.45,alpha:.65,color:13626111}),At.burst(u.x,h+.8,u.z,{count:8,speed:7,up:5,size:4,color:[.74,.9,1],life:.5}),Lt.clink(),Tn=Math.max(Tn,.2)})}return!0}if(n==="seal"){let r=e.x,a=e.z,o=Ft.terrain.heightAt(r,a),c=b1(),l=o+62;return c.position.set(r,l,a),Ti.add(c),At.ring(r,o+.3,a,{r0:4,r1:14,dur:.55,alpha:.5,color:16765322}),At.flash(r,o+3,a,{size:12,dur:.2,alpha:.5,color:16769712}),Lt.seal(),Lt.whoosh(),Vf(c,.55,u=>{c.position.set(r,l+(o+1.5-l)*(u*u),a),c.rotation.y=u*1.6;let d=.8+u*.5;c.scale.setScalar(d)},()=>{S1(r,a)}),!0}if(n==="allsword"){let r=e.x,a=e.z,o=Ft.terrain.heightAt(r,a),c=E1(),l=o+70;return c.position.set(r,l,a),c.rotation.set(-.28,.4,.18),Ti.add(c),At.ring(r,o+.3,a,{r0:6,r1:22,dur:.6,alpha:.55,color:16767392}),At.flash(r,o+8,a,{size:20,dur:.3,alpha:.6,color:16771264}),Lt.thunder(),Lt.whoosh(),Vf(c,.6,u=>{let d=u*u;c.position.set(r,l+(o+10-l)*d,a),c.rotation.y=.4+u*.8},()=>{w1(r,a)}),!0}return!1}function S1(n,t){let e=Ft.terrain.heightAt(n,t);xr(n,t,11,3.5,{tint:"gold",debrisCount:30,debrisSize:.85,dustCount:22});let i=Ft.damageAt(n,e+1,t,12,5);so(i,n,e+1,t),At.flash(n,e+4,t,{size:26,dur:.42,alpha:.95,color:16770744}),At.ring(n,e+.3,t,{r0:2,r1:20,dur:.75,alpha:.9,color:16766874}),At.ring(n,e+.45,t,{r0:1,r1:12,dur:.55,alpha:.7,color:16777215}),At.beam(n,e+1,e+18,t,{w:2.2,dur:.42,alpha:.6,color:16769192}),At.burst(n,e+1.5,t,{count:28,speed:16,up:10,size:4.2,color:[1,.82,.5],life:.9}),At.burst(n,e+1.2,t,{count:12,speed:9,up:5,size:3,color:[1,.95,.8],life:.6}),Lt.boom(1.5),Tn=Math.max(Tn,1.8),zn()}function w1(n,t){let e=Ft.terrain.heightAt(n,t);xr(n,t,16,5,{tint:"gold",debrisCount:40,debrisSize:1,dustCount:28});let i=Math.sin(V.yaw),s=-Math.cos(V.yaw);for(let a=1;a<=3;a++){let o=n+i*a*5.2,c=t+s*a*5.2;xr(o,c,6.2-a*.8,3.2-a*.45,{tint:"gold",debris:a<3,debrisCount:12,dustCount:10})}let r=Ft.damageAt(n,e+1,t,18,10);so(r,n,e+1,t),At.flash(n,e+6,t,{size:38,dur:.5,alpha:1,color:16773328}),At.ring(n,e+.35,t,{r0:3,r1:30,dur:.95,alpha:1,color:16767392}),At.ring(n,e+.5,t,{r0:2,r1:18,dur:.7,alpha:.8,color:16777215}),At.beam(n,e+2,e+44,t,{w:4.2,dur:.55,alpha:.85,color:16772552}),At.beam(n,e+2,e+30,t,{w:1.6,dur:.4,alpha:.9,color:16777215}),At.burst(n,e+2,t,{count:42,speed:22,up:14,size:4.6,color:[1,.84,.55],life:1.1}),At.burst(n,e+1,t,{count:18,speed:12,up:19,size:3.4,color:[1,.97,.86],life:.9}),Lt.thunder(),Lt.boom(1.8),Tn=Math.max(Tn,2.6),zn()}function T1(n,t){fr.push({t:ji+n,fn:t})}function jf(){for(let n=fr.length-1;n>=0;n--)if(ji>=fr[n].t){let t=fr[n].fn;fr.splice(n,1);try{t()}catch(e){console.warn("[yujian] scheduled failed",e)}}}function ru(){return Tt.active||!ts?!1:(Lt&&Lt.enable(),Xa?iu(Xa):Ha?(su(),!0):!1)}function Qf(){return V.firstPerson=!V.firstPerson,_r.root.visible=!V.firstPerson,Ka(V.firstPerson?"第一人称观景 · V 切回":"第三人称御剑 · V 切第一人称"),yr(),V.firstPerson}function A1(n){if(Lt&&Lt.enable(),Tt.active){Tt.phase==="show"&&Qi();return}let t=n.target;if(!(t&&t.closest&&(t.closest("button")||t.closest("a")||t.closest("#journal")))){if(n.pointerType==="mouse"&&n.button===2){Ai("slash");return}Be.active=!0,Be.id=n.pointerId,Be.x=n.clientX,Be.y=n.clientY,Be.moved=0,Be.startedAt=performance.now(),Be.button=n.button;try{Va.setPointerCapture(n.pointerId)}catch{}}}var Be={active:!1,id:-1,x:0,y:0,moved:0,startedAt:0,button:0};function R1(n){if(!Be.active||n.pointerId!==Be.id)return;let t=n.clientX-Be.x,e=n.clientY-Be.y;Be.x=n.clientX,Be.y=n.clientY,Be.moved+=Math.abs(t)+Math.abs(e);let i=n.pointerType==="touch"?.0042:.0026;V.yaw+=t*i,V.pitch=pn(V.pitch-e*i*.82,-.95,.72)}function Gf(n){if(!Be.active||n.pointerId!==Be.id)return;let t=Be.moved>6,e=performance.now()-Be.startedAt;if(Be.active=!1,Be.id=-1,Tt.active){Tt.phase==="show"&&Qi();return}!t&&e<450&&n.pointerType==="mouse"&&Be.button===0&&Ai("nine")}function C1(n){if(Tt.active){Tt.phase==="show"&&(n.preventDefault(),Qi());return}let t=n.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&n.preventDefault(),!n.repeat&&(Lt&&Lt.enable(),Qe.add(t),t==="Digit1"?Ai("nine"):t==="Digit2"?Ai("slash"):t==="Digit3"?Ai("rain"):t==="Digit4"?Ai("seal"):t==="Digit5"?Ai("allsword"):t==="KeyE"?ru():t==="KeyJ"?gr():t==="KeyV"?Qf():t==="Escape"?Kn&&gr(!1):t==="KeyR"&&n.shiftKey&&ou())}function P1(n){Qe.delete(n.code)}function tp(n){if(!ts||Tt.active)return;if(Kn){V.speed*=Math.exp(-6*n),V.turn=0;return}let t=Qe.has("KeyW")||Qe.has("ArrowUp")||fn.fwd,e=Qe.has("KeyS")||Qe.has("ArrowDown"),i=Qe.has("KeyA")||Qe.has("ArrowLeft")||fn.left,s=Qe.has("KeyD")||Qe.has("ArrowRight")||fn.right,r=Qe.has("Space")||fn.up,a=Qe.has("KeyC")||fn.down,o=Qe.has("ShiftLeft")||Qe.has("ShiftRight")||fn.sprint,c=(s?1:0)-(i?1:0);V.turn+=(c-V.turn)*Math.min(1,n*8),V.yaw+=c*1.65*n,V.roll+=(-c*.34-V.roll)*Math.min(1,n*6);let l=o&&V.energy>.5&&!e;V.sprint=l,V.sprint?V.energy=Math.max(0,V.energy-22*n):V.energy=Math.min(100,V.energy+7*n);let u=0;V.sprint?u=38:t?u=21:e&&(u=-7);let d=u-V.speed;V.speed+=d*Math.min(1,n*3.2),Math.abs(V.speed)<.02&&(V.speed=0);let h=(r?11:0)-(a?11:0);V.vy+=(h-V.vy)*Math.min(1,n*5),Math.abs(V.vy)<.02&&(V.vy=0);let p=Math.sin(V.yaw),g=-Math.cos(V.yaw),y=c*.25*Math.max(0,Math.abs(V.speed));V.pos.x+=(p*V.speed+Math.cos(V.yaw)*y)*n,V.pos.z+=(g*V.speed+Math.sin(V.yaw)*y)*n,V.pos.y+=V.vy*n,V.pos.x=pn(V.pos.x,-ri+5,ri-5),V.pos.z=pn(V.pos.z,-oi+5,oi-5);let m=Ft.terrain.heightAt(V.pos.x,V.pos.z),f=Math.max(m,ke.y)+1.35;V.pos.y<f&&(V.pos.y<f-.6&&At.dustAt(V.pos.x,f,V.pos.z,{count:4,size:10}),V.pos.y=f,V.vy<0&&(V.vy=0)),V.pos.y>92&&(V.pos.y=92,V.vy=Math.min(0,V.vy));let b=V.pos.z,v=b>40?"gate":b>-22?"sword":"backhill";v!==wn&&(wn=v,he.routes.includes(wn)||(he.routes.push(wn),zn()),Xt.zone=wn,Ri(!0))}function ep(n){for(let t of oo)si[t]>0&&(si[t]=Math.max(0,si[t]-n))}function np(){if(!ts||Tt.active){pr(null),Xa=null,Ha=!1;return}let n=null,t=999;for(let r of Za()){if(he.seen[r.id])continue;let a=r.pos.x-V.pos.x,o=r.pos.y-V.pos.y,c=r.pos.z-V.pos.z,l=Math.hypot(a,c);l<6.6&&Math.abs(o)<12&&l<t&&(n=r,t=l)}Xa=n;let e=Sn.x-V.pos.x,i=Sn.z-V.pos.z,s=Math.hypot(e,i);Xt.landingDist=s,Ha=s<Sn.r,n?pr(`收集见闻 · ${n.label}`,()=>iu(n)):Ha?pr("落地 · 进后山秘境",()=>su()):pr(null)}function ip(n){let t=new P,e=new P;if(Tt.active&&Tt.phase==="dive")Qh(t,e),dr.lerp(t,1-Math.exp(-n*7)),xe.position.copy(dr),xe.lookAt(io.lerp(e,1-Math.exp(-n*7)));else{if(Tt.active)return;{Qh(t,e);let i=1-Math.exp(-n*7.5);dr.lerp(t,i),io.lerp(e,i),xe.position.copy(dr),xe.lookAt(io)}}if(Tn>.002){let i=Tn*.18;xe.position.x+=(Math.random()-.5)*i,xe.position.y+=(Math.random()-.5)*i*.7,xe.position.z+=(Math.random()-.5)*i,xe.rotation.z+=(Math.random()-.5)*Tn*.012,Tn=Math.max(0,Tn-n*4.2)}xe.updateMatrixWorld()}function ro(){if(Ft){Xt.ready=ts,Xt.zone=wn,Xt.pos[0]=+V.pos.x.toFixed(2),Xt.pos[1]=+V.pos.y.toFixed(2),Xt.pos[2]=+V.pos.z.toFixed(2),Xt.yaw=+V.yaw.toFixed(3),Xt.pitch=+V.pitch.toFixed(3),Xt.speed=+V.speed.toFixed(2),Xt.energy=+V.energy.toFixed(1),Xt.sprinting=V.sprint,Xt.firstPerson=V.firstPerson;for(let n of oo)Xt.cooldowns[n]=+si[n].toFixed(2);Xt.destroyed=Zn.craters,Xt.broken=Zn.broken,Xt.breakablesTotal=Ft.breakables.length,Xt.breakablesAlive=Ft.breakables.reduce((n,t)=>n+(t.alive?1:0),0),Xt.seen={...he.seen},Xt.seenCount=Ss.reduce((n,t)=>n+(he.seen[t.id]?1:0),0),Xt.cgShown=!!he.cgShown,Xt.cgPhase=Tt.phase,Xt.lastImpact=Kh?{...Kh}:null,Xt.fps=+Ga.toFixed(1),Xt.loadMs=Ba,window.__yujian&&(window.__yujian.fps=+Ga.toFixed(1))}}function sp(n){requestAnimationFrame(sp),to||(to=n);let t=(n-to)/1e3;to=n,t>0||(t=.016),Pf=1/Math.min(1,t),Zh=Zh*.9+Pf*.1,jr||(jr=n),qh++,n-jr>=420&&(Ga=qh*1e3/(n-jr),qh=0,jr=n);let e=Math.min(.05,t);ji+=e,ts&&(Wa||(Tt.active?Yf(e):(tp(e),ep(e)),_r.update(e,ji,{pos:V.pos,yaw:V.yaw,pitch:V.pitch,roll:V.roll,speed:V.speed,sprint:V.sprint,trailOn:V.sprint||Math.abs(V.speed)>3,trailColor:V.sprint?"gold":null,turn:V.turn}),V.firstPerson&&(_r.root.visible=!1),Ft.update(e,ji,xe,V.pos),At.update(e,xe),Jf(e),jf(),ip(e),np()),no&&V.pos.distanceToSquared(If)>6.25&&(If.copy(V.pos),qe.shadowMap.needsUpdate=!0),qe.render(Ti,xe),Ri(),Jh=Ga,ro())}function ou(){if(!Ft)return!1;Ft.resetWorld(),Zn.broken=0,Zn.craters=0;for(let n of oo)si[n]=0;fr.length=0;for(let n of mr)n.obj&&n.obj.parent&&n.obj.parent.remove(n.obj);mr.length=0,V.energy=100,V.firstPerson=!1,_r.root.visible=!0,Tt.active=!1,Tt.phase="",Tt.t=0,Tt.navigated=!1,Ya.classList.remove("show"),eu.classList.remove("show");for(let n of Za())n.root.visible=!he.seen[n.id];return Kn=!1,wn="gate",qa(Ft.spawn),yr(),Ri(!0),nu(),ro(),Ka("一程重开"),!0}var $i={ready:!1,state:Xt,fps:60,_scene:null,_world:null,_renderer:null,teleport(n){if(!Ft)return null;let t=n==="sword"||n==="backhill"||n==="gate"?n:"gate",e=Ft.teleports[t];return e?(qa(e),wn=t,he.routes.includes(t)||(he.routes.push(t),zn()),Tt.active=!1,Tt.phase="",Ya.classList.remove("show"),eu.classList.remove("show"),yr(),Ri(!0),ro(),{zone:wn,pos:Xt.pos}):null},cast(n){return n==="allsword"&&V.energy<99.5&&(V.energy=100),Ai(n)},spot(n){let t=Za().find(e=>e.id===n);return t?(he.seen[n]||iu(t),ro(),!0):!1},landNow(){return Ft?(Math.hypot(V.pos.x-Sn.x,V.pos.z-Sn.z)>40&&(qa({x:0,y:13,z:-18,yaw:0,pitch:-.2}),yr()),su(!0),!0):!1},reset(){return ou()},firstPerson(n){return!!n!==V.firstPerson&&Qf(),V.firstPerson},pause(n){return Wa=!!n,Wa},journal(n){return gr(n==null?!Kn:!!n)},interact(){return ru()},touch(n,t){return n in fn?(fn[n]=t==null?!fn[n]:!!t,fn[n]):!1},returnHref(){return tu()},goReturn(){return Qi(),tu()},setEnergy(n){return V.energy=pn(Number(n)||0,0,100),V.energy},look(n,t){return n!=null&&Number.isFinite(Number(n))&&(V.yaw=Number(n)),t!=null&&Number.isFinite(Number(t))&&(V.pitch=pn(Number(t),-.95,.72)),yr(),{yaw:+V.yaw.toFixed(3),pitch:+V.pitch.toFixed(3)}},sim(n,t={}){let e=Math.max(1,Math.round((Number(n)||1)*30));for(let i=0;i<e;i++){if(ji+=1/30,Tt.active)Yf(1/30);else{if(t.keys)for(let s of t.keys)Qe.add(s);tp(1/30),ep(1/30)}_r.update(1/30,ji,{pos:V.pos,yaw:V.yaw,pitch:V.pitch,roll:V.roll,speed:V.speed,sprint:V.sprint}),Ft.update(1/30,ji,xe,V.pos),At.update(1/30,xe),Jf(1/30),jf(),ip(1/30),np()}if(t.keys)for(let i of t.keys)Qe.delete(i);return Ri(!0),ro(),{zone:wn,pos:V.pos.toArray().map(i=>+i.toFixed(2)),energy:+V.energy.toFixed(1)}}};function I1(){m1(),re("btn-journal")?.addEventListener("click",()=>{gr()}),re("btn-journal-close")?.addEventListener("click",()=>gr(!1)),re("btn-audio")?.addEventListener("click",()=>{Lt&&Lt.enable();let t=Lt?Lt.toggle():!1;Hf&&(Hf.textContent=t?"开":"关"),re("btn-audio")?.classList.toggle("on",t)}),re("btn-restart")?.addEventListener("click",()=>ou()),eo?.addEventListener("click",t=>{t.preventDefault(),ru()}),Ya?.addEventListener("click",t=>{if(Tt.phase==="show"){if(t.target&&t.target.closest&&t.target.closest("#cg-shijing")){t.stopPropagation(),kf();return}if(t.target&&t.target.closest&&t.target.closest("#cg-return")){t.stopPropagation(),Qi();return}Qi()}}),re("cg-shijing")?.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),kf()}),re("cg-return")?.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Qi()}),$h?.addEventListener("click",t=>{t.target===$h&&gr(!1)}),document.querySelectorAll("#touch-pad [data-touch]").forEach(t=>{let e=t.dataset.touch;if(!(e in fn))return;let i=r=>{r.preventDefault(),r.stopPropagation(),Lt&&Lt.enable(),fn[e]=!0,t.classList.add("on");try{t.setPointerCapture&&t.setPointerCapture(r.pointerId)}catch{}},s=r=>{r&&(r.preventDefault(),r.stopPropagation()),fn[e]=!1,t.classList.remove("on")};t.addEventListener("pointerdown",i),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s),t.addEventListener("contextmenu",r=>r.preventDefault())});let n=p1;n&&(n.addEventListener("error",()=>{n.style.display="none"}),n.complete&&n.naturalWidth===0&&(n.style.display="none")),Va.addEventListener("pointerdown",A1),window.addEventListener("pointermove",R1),window.addEventListener("pointerup",Gf),window.addEventListener("pointercancel",Gf),Va.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("keydown",C1),window.addEventListener("keyup",P1),window.addEventListener("blur",()=>{Qe.clear();for(let t of Object.keys(fn))fn[t]=!1;document.querySelectorAll("#touch-pad .on").forEach(t=>t.classList.remove("on"))}),window.addEventListener("resize",D1),window.addEventListener("pagehide",zn),document.addEventListener("visibilitychange",()=>{document.hidden&&zn()}),L1()}function L1(){let n="";try{n=sessionStorage.getItem("lingxu.yujian.return")||""}catch{}let t=re("btn-map");t&&n&&/(^|\/)scenes\.html(?:[?#]|$)/.test(n)&&t.setAttribute("href",n);let e=re("btn-title");e&&e.setAttribute("href","./index.html")}function D1(){if(!qe||!xe)return;let n=window.innerWidth,t=window.innerHeight;Oa=n<=760||qf,qe.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),qe.setSize(n,t,!1),xe.aspect=n/Math.max(1,t),xe.updateProjectionMatrix()}function U1(){if(!(!Ft||!qe)){I1(),window.__yujian=$i,$i._scene=Ti,$i._world=Ft,$i._renderer=qe,qa(Ft.spawn),yr();for(let n of Za())n.root.visible=!he.seen[n.id];he.routes.includes("gate")||(he.routes.push("gate"),zn()),wn="gate",nu(),Ri(!0),ts=!0,$i.ready=!0,Xt.ready=!0,$i.buildMs=Math.round(performance.now()-Cf),Xt.buildMs=$i.buildMs,requestAnimationFrame(n=>{to=n,sp(n),Ba=Math.round(performance.now()-Cf),Xt.loadMs=Ba,$i.loadMs=Ba,l1?.classList.add("done"),Xt.fps=+Zh.toFixed(1),Xt.breakablesTotal=Ft.breakables.length})}}Ft&&(a1=!0,U1());window.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ka("WebGL 上下文丢失，请刷新页面",4e3)},!1);})();
