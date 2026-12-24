(()=>{var wu=Object.defineProperty;var Eu=(i,t)=>{for(var e in t)wu(i,e,{get:t[e],enumerable:!0})};var Ie={};Eu(Ie,{AdditiveBlending:()=>as,BackSide:()=>Ae,BoxGeometry:()=>Sn,BufferGeometry:()=>Me,CanvasTexture:()=>$n,CapsuleGeometry:()=>Ds,CatmullRomCurve3:()=>ji,CircleGeometry:()=>Ns,Color:()=>$t,CylinderGeometry:()=>Us,DirectionalLight:()=>Mi,DoubleSide:()=>Ve,ExtrudeGeometry:()=>xi,Float32BufferAttribute:()=>Qt,Group:()=>cn,LatheGeometry:()=>Hs,Mesh:()=>ke,MeshBasicMaterial:()=>tn,MeshPhysicalMaterial:()=>vi,MeshStandardMaterial:()=>es,PMREMGenerator:()=>ri,PerspectiveCamera:()=>Pe,Plane:()=>qe,PlaneGeometry:()=>Qn,PointLight:()=>Qs,Points:()=>Ki,PointsMaterial:()=>mi,SRGBColorSpace:()=>Ce,Scene:()=>Yn,Shape:()=>Kn,SphereGeometry:()=>yi,SplineCurve:()=>gi,TextureLoader:()=>Zs,TorusGeometry:()=>Ws,TubeGeometry:()=>Xs,Vector2:()=>pt,Vector3:()=>X,WebGLRenderer:()=>hs});var qc=0,ol=1,Yc=2;var tr=1,Zc=2,ss=3,ni=0,Ae=1,Ve=2,Si=0,rs=1,as=2,ll=3,cl=4,Jc=5;var bi=100,$c=101,Kc=102,Qc=103,jc=104,th=200,eh=201,nh=202,ih=203,hl=204,ul=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,Yr=0,Zr=1,Jr=2,Hi=3,$r=4,Kr=5,Qr=6,jr=7,dl=0,fh=1,ph=2,An=0,fl=1,pl=2,ml=3,gl=4,_l=5,xl=6,yl=7;var vl=300,kn=301,ii=302,er=303,nr=304,Wi=1e3,Ke=1001,Xi=1002,ye=1003,wa=1004;var Ml=1005;var Le=1006,mh=1007;var Ti=1008;var He=1009,Sl=1010,bl=1011,os=1012,Ea=1013,un=1014,en=1015,dn=1016,Ra=1017,Ca=1018,Ai=1020,Tl=35902,Al=35899,wl=1021,El=1022,fn=1023,yn=1026,wn=1027,Rl=1028,Pa=1029,si=1030,Ia=1031;var La=1033,ir=33776,sr=33777,rr=33778,ar=33779,Da=35840,Na=35841,Ua=35842,Fa=35843,Oa=36196,Ba=37492,za=37496,ka=37488,Va=37489,or=37490,Ga=37491,Ha=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ja=37814,$a=37815,Ka=37816,Qa=37817,ja=37818,to=37819,eo=37820,no=37821,io=36492,so=36494,ro=36495,ao=36283,oo=36284,lr=36285,lo=36286;var Ms=2300,ta=2301,Xr=2302,Zo=2303,Jo=2400,$o=2401,Ko=2402;var gh=3200;var co=0,_h=1,Vn="",Ce="srgb",Ss="srgb-linear",bs="linear",ue="srgb";var qr=7680;var xh=519,yh=512,vh=513,Mh=514,Cl=515,Sh=516,bh=517,Pl=518,Il=519,Th=35044;var Ll="300 es",Qe=2e3,qi=2001;function Ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cu.Float16Array=Float16Array);function Pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){let i=Yi("canvas");return i.style.display="block",i}var hc={},Zi=null;function Dl(...i){let t="THREE."+i.shift();Zi?Zi("log",t,...i):console.log(t,...i)}function wh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=wh(i);let t="THREE."+i.shift();if(Zi)Zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=wh(i);let t="THREE."+i.shift();if(Zi)Zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function je(...i){let t=i.join(" ");t in hc||(hc[t]=!0,Xt(...i))}function Eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rh={[Yr]:Yr,[Jr]:Qr,[$r]:$r,[Hi]:Kr,[Zr]:Zr,[Qr]:Jr,[jr]:jr,[Kr]:Hi},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,ea=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Iu(i,t){return(i%t+t)%t}function So(i,t,e){return(1-e)*i+e*t}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+d*v;m<0&&(u=-u,f=-f,_=-_,v=-v,m=-m);let p=1-o;if(m<.9995){let T=Math.acos(m),A=Math.sin(T);p=Math.sin(p*T)/A,o=Math.sin(o*T)/A,l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+v*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+v*o;let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new X,uc=new Mn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],v=s[0],m=s[3],p=s[6],T=s[1],A=s[4],x=s[7],E=s[2],b=s[5],g=s[8];return r[0]=a*v+o*T+l*E,r[3]=a*m+o*A+l*b,r[6]=a*p+o*x+l*g,r[1]=c*v+h*T+d*E,r[4]=c*m+h*A+d*b,r[7]=c*p+h*x+d*g,r[2]=u*v+f*T+_*E,r[5]=u*m+f*A+_*b,r[8]=u*p+f*x+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return je("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(t,e)),this}rotate(t){return je("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-t)),this}translate(t,e){return je("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new Vt,dc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nu(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:bs,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var oe=Nu();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ei,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=Yi("canvas")),Ei.width=t.width,Ei.height=t.height;let s=Ei.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uu=0,Ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Fu=0,wo=new X,Oe=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ke,s=Ke,r=Le,a=Ti,o=fn,l=He,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ls(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Ke:t.x=t.x<0?0:1;break;case Xi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Ke:t.y=t.y<0?0:1;break;case Xi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=vl;Oe.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,x=(f+1)/2,E=(p+1)/2,b=(h+u)/4,g=(d+v)/4,M=(_+m)/4;return A>x&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=g/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=M/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(d-v)/T,this.z=(u-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ji(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ts=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,v=c*d;e[0]=u+v*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,v=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,Bu)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Hn.crossVectors(n,We),Hn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Hn.crossVectors(n,We)),Hn.normalize(),gr.crossVectors(We,Hn),s[0]=Hn.x,s[4]=gr.x,s[8]=We.x,s[1]=Hn.y,s[5]=gr.y,s[9]=We.y,s[2]=Hn.z,s[6]=gr.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],v=n[6],m=n[10],p=n[14],T=n[3],A=n[7],x=n[11],E=n[15],b=s[0],g=s[4],M=s[8],I=s[12],C=s[1],W=s[5],J=s[9],D=s[13],Z=s[2],K=s[6],it=s[10],j=s[14],et=s[3],V=s[7],ot=s[11],gt=s[15];return r[0]=a*b+o*C+l*Z+c*et,r[4]=a*g+o*W+l*K+c*V,r[8]=a*M+o*J+l*it+c*ot,r[12]=a*I+o*D+l*j+c*gt,r[1]=h*b+d*C+u*Z+f*et,r[5]=h*g+d*W+u*K+f*V,r[9]=h*M+d*J+u*it+f*ot,r[13]=h*I+d*D+u*j+f*gt,r[2]=_*b+v*C+m*Z+p*et,r[6]=_*g+v*W+m*K+p*V,r[10]=_*M+v*J+m*it+p*ot,r[14]=_*I+v*D+m*j+p*gt,r[3]=T*b+A*C+x*Z+E*et,r[7]=T*g+A*W+x*K+E*V,r[11]=T*M+A*J+x*it+E*ot,r[15]=T*I+A*D+x*j+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],v=t[7],m=t[11],p=t[15],T=l*f-c*u,A=o*f-c*d,x=o*u-l*d,E=a*f-c*h,b=a*u-l*h,g=a*d-o*h;return e*(v*T-m*A+p*x)-n*(_*T-m*E+p*b)+s*(_*A-v*E+p*g)-r*(_*x-v*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],v=t[13],m=t[14],p=t[15],T=e*o-n*a,A=e*l-s*a,x=e*c-r*a,E=n*l-s*o,b=n*c-r*o,g=s*c-r*l,M=h*v-d*_,I=h*m-u*_,C=h*p-f*_,W=d*m-u*v,J=d*p-f*v,D=u*p-f*m,Z=T*D-A*J+x*W+E*C-b*I+g*M;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/Z;return t[0]=(o*D-l*J+c*W)*K,t[1]=(s*J-n*D-r*W)*K,t[2]=(v*g-m*b+p*E)*K,t[3]=(u*b-d*g-f*E)*K,t[4]=(l*C-a*D-c*I)*K,t[5]=(e*D-s*C+r*I)*K,t[6]=(m*x-_*g-p*A)*K,t[7]=(h*g-u*x+f*A)*K,t[8]=(a*J-o*C+c*M)*K,t[9]=(n*C-e*J-r*M)*K,t[10]=(_*b-v*x+p*T)*K,t[11]=(d*x-h*b-f*T)*K,t[12]=(o*I-a*W-l*M)*K,t[13]=(e*W-n*I+s*M)*K,t[14]=(v*A-_*E-m*T)*K,t[15]=(h*E-d*A+u*T)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,v=a*h,m=a*d,p=o*d,T=l*c,A=l*h,x=l*d,E=n.x,b=n.y,g=n.z;return s[0]=(1-(v+p))*E,s[1]=(f+x)*E,s[2]=(_-A)*E,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(u+p))*b,s[6]=(m+T)*b,s[7]=0,s[8]=(_+A)*g,s[9]=(m-T)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ri.set(s[0],s[1],s[2]).length(),o=Ri.set(s[4],s[5],s[6]).length(),l=Ri.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/o,d=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,e.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Qe,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Qe)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===qi)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qe,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Qe)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===qi)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new X,rn=new pe,Ou=new X(0,0,0),Bu=new X(1,1,1),Hn=new X,gr=new X,We=new X,pc=new pe,mc=new Mn,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zu=0,gc=new X,Ci=new Mn,Cn=new pe,_r=new X,ps=new X,ku=new X,Vu=new Mn,_c=new X(1,0,0),xc=new X(0,1,0),yc=new X(0,0,1),vc={type:"added"},Gu={type:"removed"},Pi={type:"childadded",child:null},Eo={type:"childremoved",child:null},Ro=!0,Co=!0,Ge=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Fn,n=new Mn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ro,this.matrixWorldAutoUpdate=Co,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ps,_r,this.up):Cn.lookAt(_r,ps,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return je('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ro}static set DEFAULT_MATRIX_AUTO_UPDATE(t){je('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ro=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return je('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Co}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){je('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Co=t}};Ge.DEFAULT_UP=new X(0,1,0);var cn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},ci={h:0,s:0,l:0};function Po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Iu(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Po(a,r,t+1/3),this.g=Po(a,r,t),this.b=Po(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return oe.workingToColorSpace(Fe.copy(this),t),Math.round(ne(Fe.r*255,0,255))*65536+Math.round(ne(Fe.g*255,0,255))*256+Math.round(ne(Fe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ce){oe.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(ci),an.s===0&&(an.h=ci.h),ci.s===0&&(ci.h=an.h);let n=So(an.h,ci.h,e),s=So(an.s,ci.s,e),r=So(an.l,ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new $t;$t.NAMES=Ch;var Yn=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},on=new X,Pn=new X,Io=new X,In=new X,Ii=new X,Li=new X,Mc=new X,Lo=new X,Do=new X,No=new X,Uo=new me,Fo=new me,Oo=new me,ws=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Pn.subVectors(n,e),Io.subVectors(t,e);let a=on.dot(on),o=on.dot(Pn),l=on.dot(Io),c=Pn.dot(Pn),h=Pn.dot(Io),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uo.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),Uo.fromBufferAttribute(t,e),Fo.fromBufferAttribute(t,n),Oo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uo,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Pn.subVectors(t,e),on.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),on.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Li.subVectors(r,n),Lo.subVectors(t,n);let l=Ii.dot(Lo),c=Li.dot(Lo);if(l<=0&&c<=0)return e.copy(n);Do.subVectors(t,s);let h=Ii.dot(Do),d=Li.dot(Do);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ii,a);No.subVectors(t,r);let f=Ii.dot(No),_=Li.dot(No);if(_>=0&&f<=_)return e.copy(r);let v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Li,o);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return Mc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Mc,o);let p=1/(m+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Ii,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ms),yr.subVectors(this.max,ms),Di.subVectors(t.a,ms),Ni.subVectors(t.b,ms),Ui.subVectors(t.c,ms),!Bo(Wu,Di,Ni,Ui,yr)))return!1;Wn.subVectors(Ni,Di),Xn.subVectors(Ui,Ni),hi.subVectors(Di,Ui);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-hi.z,hi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,hi.z,0,-hi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-hi.y,hi.x,0];return Bo(e,Di,Ni,Ui,yr)?(vr.crossVectors(Wn,Xn),e=[vr.x,vr.y,vr.z],Bo(e,Di,Ni,Ui,yr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new X,new X,new X,new X,new X,new X,new X,new X],ln=new X,xr=new Zn,Di=new X,Ni=new X,Ui=new X,Wn=new X,Xn=new X,hi=new X,ms=new X,yr=new X,vr=new X,ui=new X,Wu=[1,0,0,0,1,0,0,0,1];function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var be=new X,Mr=new pt,Xu=0,xn=class extends vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.array)}};var Es=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qu=new Zn,gs=new X,zo=new X,pi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);let e=gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(zo)),this.expandByPoint(gs.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yu=0,$e=new pe,ko=new Ge,Fi=new X,Xe=new Zn,_s=new Zn,mn=new X,Sr=new X,br=new X,Me=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?Rs:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,Xe.min),br.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Sr),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(Sr.addVectors(Xe.min,_s.min),br.addVectors(Xe.max,_s.max),Xe.expandByPoint(Sr),Xe.expandByPoint(br)):(Xe.expandByPoint(_s.min),Xe.expandByPoint(_s.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(t,c),mn.add(Fi)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new X,l[I]=new X;let h=new X,d=new X,u=new X,f=new pt,_=new pt,v=new pt,m=new X,p=new X;function T(I,C,W){c[I]=c[C]=c[W]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,W),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,W),d.sub(h),u.sub(h),_.sub(f),v.sub(f);let J=1/(_.x*v.y-v.x*_.y);isFinite(J)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-_.y).multiplyScalar(J),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(J),o[I].add(m),o[C].add(m),o[W].add(m),l[I].add(p),l[C].add(p),l[W].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,C=A.length;I<C;++I){let W=A[I],J=W.start,D=W.count;for(let Z=J,K=Math.min(t.count,J+D);Z<K;Z+=3)T(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let x=new X,E=new X,b=new X,g=new X;function M(I){b.fromBufferAttribute(s,I),g.copy(b);let C=o[I];x.copy(C),x.sub(b.multiplyScalar(b.dot(C))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),E.crossVectors(g,C);let J=E.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,J)}for(let I=0,C=n.count;I<C;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new xn(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vo=new X,Zu=new X,Ju=new Vt,qe=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vo.subVectors(n,e).cross(Zu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ju.getNormalMatrix(t),s=this.coplanarPoint(Vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$u=0,On=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=rs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Dn=new X,Go=new X,Tr=new X,Ar=new X,Cs=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Go.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(Go);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=Ar.dot(this.direction),l=-Ar.dot(Tr),c=Ar.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Go).addScaledVector(Tr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,v=e.y-a.y,m=e.z-a.z,p=n.x-a.x,T=n.y-a.y,A=n.z-a.z,x=Math.abs(l),E=Math.abs(c),b=Math.abs(h),g,M,I,C,W,J,D,Z,K,it,j,et;if(x>=E&&x>=b?(I=l,J=d,K=_,et=p,l>=0?(g=c,M=h,C=u,W=f,D=v,Z=m,it=T,j=A):(g=h,M=c,C=f,W=u,D=m,Z=v,it=A,j=T)):E>=b?(I=c,J=u,K=v,et=T,c>=0?(g=h,M=l,C=f,W=d,D=m,Z=_,it=A,j=p):(g=l,M=h,C=d,W=f,D=_,Z=m,it=p,j=A)):(I=h,J=f,K=m,et=A,h>=0?(g=l,M=c,C=d,W=u,D=_,Z=v,it=p,j=T):(g=c,M=l,C=u,W=d,D=v,Z=_,it=T,j=p)),I===0)return null;let V=g/I,ot=M/I,gt=1/I,Rt=C-V*J,Ht=W-ot*J,st=D-V*K,Mt=Z-ot*K,Dt=it-V*et,kt=j-ot*et,w=Dt*Mt-kt*st,U=Rt*kt-Ht*Dt,P=st*Ht-Mt*Rt;if(s){if(w<0||U<0||P<0)return null}else if((w<0||U<0||P<0)&&(w>0||U>0||P>0))return null;let k=w+U+P;if(k===0)return null;let ut=gt*(w*J+U*K+P*et);return(k>0?ut<0:ut>0)?null:this.at(ut/k,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sc=new pe,di=new Cs,wr=new pi,bc=new X,Er=new X,Rr=new X,Cr=new X,Tc=new X,Ac=new X,wc=new X,Pr=new pt,Ir=new pt,Lr=new pt,Ho=new me,Dr=new me,Ec=new X,Nr=new X,ke=class extends Ge{constructor(t=new Me,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Dr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ho.fromBufferAttribute(a[c],e),o?Dr.addScaledVector(Ho,d):Dr.addScaledVector(Ho.sub(n),d))}n.add(Dr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(wr.containsPoint(di.origin)===!1&&(di.intersectSphere(wr,bc)===null||di.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),di.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let m=u[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=T,E=A;x<E;x+=3){let b=o.getX(x),g=o.getX(x+1),M=o.getX(x+2);s=Ur(this,p,t,n,c,h,d,b,g,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let T=o.getX(m),A=o.getX(m+1),x=o.getX(m+2);s=Ur(this,a,t,n,c,h,d,T,A,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let m=u[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=T,E=A;x<E;x+=3){let b=x,g=x+1,M=x+2;s=Ur(this,p,t,n,c,h,d,b,g,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let T=m,A=m+1,x=m+2;s=Ur(this,a,t,n,c,h,d,T,A,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ku(i,t,e,n,s,r,a,o){let l;if(t.side===Ae?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nr);return c<e.near||c>e.far?null:{distance:c,point:Nr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Er),i.getVertexAttribute("position",l,Rr),i.getVertexAttribute("position",c,Cr);let h=Ku(i,t,e,n,Er,Rr,Cr,Ec);if(h){let d=new X;ws.getBarycoord(Ec,Er,Rr,Cr,d),s&&(i.getVertexAttribute("uv",o,Pr),i.getVertexAttribute("uv",l,Ir),i.getVertexAttribute("uv",c,Lr),h.uv=new pt().addScaledVector(Pr,d.x).addScaledVector(Ir,d.y).addScaledVector(Lr,d.z)),r&&(i.getVertexAttribute("uv1",o,Pr),i.getVertexAttribute("uv1",l,Ir),i.getVertexAttribute("uv1",c,Lr),h.uv1=new pt().addScaledVector(Pr,d.x).addScaledVector(Ir,d.y).addScaledVector(Lr,d.z)),a&&(i.getVertexAttribute("normal",o,Tc),i.getVertexAttribute("normal",l,Ac),i.getVertexAttribute("normal",c,wc),h.normal=new X().addScaledVector(Tc,d.x).addScaledVector(Ac,d.y).addScaledVector(wc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};ws.getNormal(Er,Rr,Cr,u.normal),h.face=u,h.barycoord=d}return h}var ra=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,h=ye,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=new pi,Qu=new pt(.5,.5),Fr=new X,Jn=class{constructor(t=new qe,e=new qe,n=new qe,s=new qe,r=new qe,a=new qe){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],v=r[9],m=r[10],p=r[11],T=r[12],A=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,p-_,E-T).normalize(),s[1].setComponents(c+a,f+h,p+_,E+T).normalize(),s[2].setComponents(c+o,f+d,p+v,E+A).normalize(),s[3].setComponents(c-o,f-d,p-v,E-A).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,f-u,p-m,E-x).normalize();else if(s[4].setComponents(c-l,f-u,p-m,E-x).normalize(),e===Qe)s[5].setComponents(c+l,f+u,p+m,E+x).normalize();else if(e===qi)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);let e=Qu.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rc=new pe,aa=class i{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jn),n[s].setFromProjectionMatrix(Rc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mi=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cc=new pe,Qo=new Cs,Or=new pi,Br=new X,Ki=class extends Ge{constructor(t=new Me,e=new mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;Cc.copy(s).invert(),Qo.copy(t.ray).applyMatrix4(Cc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=u,v=f;_<v;_++){let m=c.getX(_);Br.fromBufferAttribute(d,m),Pc(Br,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=u,v=f;_<v;_++)Br.fromBufferAttribute(d,_),Pc(Br,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pc(i,t,e,n,s,r,a){let o=Qo.distanceSqToPoint(i);if(o<e){let l=new X;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ps=class extends Oe{constructor(t=[],e=kn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$n=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Oe{constructor(t,e,n=un,s,r,a,o=ye,l=ye,c,h=yn,d=1){if(h!==yn&&h!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Is=class extends Bn{constructor(t,e=un,n=kn,s,r,a=ye,o=ye,l,c=yn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ls=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function _(v,m,p,T,A,x,E,b,g,M,I){let C=x/g,W=E/M,J=x/2,D=E/2,Z=b/2,K=g+1,it=M+1,j=0,et=0,V=new X;for(let ot=0;ot<it;ot++){let gt=ot*W-D;for(let Rt=0;Rt<K;Rt++){let Ht=Rt*C-J;V[v]=Ht*T,V[m]=gt*A,V[p]=Z,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=b>0?1:-1,h.push(V.x,V.y,V.z),d.push(Rt/g),d.push(1-ot/M),j+=1}}for(let ot=0;ot<M;ot++)for(let gt=0;gt<g;gt++){let Rt=u+gt+K*ot,Ht=u+gt+K*(ot+1),st=u+(gt+1)+K*(ot+1),Mt=u+(gt+1)+K*ot;l.push(Rt,Ht,Mt),l.push(Ht,st,Mt),et+=6}o.addGroup(f,et,I),f+=et,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ds=class i extends Me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=n*2+r,v=s+1,m=new X,p=new X;for(let T=0;T<=_;T++){let A=0,x=0,E=0,b=0;if(T<=n){let I=T/n,C=I*Math.PI/2;x=-h-t*Math.cos(C),E=t*Math.sin(C),b=-t*Math.cos(C),A=I*d}else if(T<=n+r){let I=(T-n)/r;x=-h+I*e,E=t,b=0,A=d+I*u}else{let I=(T-n-r)/n,C=I*Math.PI/2;x=h+t*Math.sin(C),E=t*Math.cos(C),b=t*Math.sin(C),A=d+u+I*d}let g=Math.max(0,Math.min(1,A/f)),M=0;T===0?M=-.5/s:T===_&&(M=.5/s);for(let I=0;I<=s;I++){let C=I/s,W=C*Math.PI*2,J=Math.sin(W),D=Math.cos(W);p.x=-E*D,p.y=x,p.z=E*J,o.push(p.x,p.y,p.z),m.set(-E*D,b,E*J),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+M,g)}if(T>0){let I=(T-1)*v;for(let C=0;C<s;C++){let W=I+C,J=I+C+1,D=T*v+C,Z=T*v+C+1;a.push(W,J,D),a.push(J,Z,D)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ns=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Us=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,v=[],m=n/2,p=0;T(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function T(){let x=new X,E=new X,b=0,g=(e-t)/n;for(let M=0;M<=r;M++){let I=[],C=M/r,W=C*(e-t)+t;for(let J=0;J<=s;J++){let D=J/s,Z=D*l+o,K=Math.sin(Z),it=Math.cos(Z);E.x=W*K,E.y=-C*n+m,E.z=W*it,d.push(E.x,E.y,E.z),x.set(K,g,it).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-C),I.push(_++)}v.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let C=v[I][M],W=v[I+1][M],J=v[I+1][M+1],D=v[I][M+1];(t>0||I!==0)&&(h.push(C,W,D),b+=3),(e>0||I!==r-1)&&(h.push(W,J,D),b+=3)}c.addGroup(p,b,0),p+=b}function A(x){let E=_,b=new pt,g=new X,M=0,I=x===!0?t:e,C=x===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),_++;let W=_;for(let J=0;J<=s;J++){let Z=J/s*l+o,K=Math.cos(Z),it=Math.sin(Z);g.x=I*it,g.y=m*C,g.z=I*K,d.push(g.x,g.y,g.z),u.push(0,C,0),b.x=K*.5+.5,b.y=it*.5*C+.5,f.push(b.x,b.y),_++}for(let J=0;J<s;J++){let D=E+J,Z=W+J;x===!0?h.push(Z,Z+1,D):h.push(Z+1,Z,D),M+=3}c.addGroup(p,M,x===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new pe;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qi=class extends Ze{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends Qi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ic=new X,Lc=new X,Wo=new Ul,Xo=new Ul,qo=new Ul,ji=class extends Ze{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lc.subVectors(s[0],s[1]).add(s[0]),c=Lc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Wo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,v,m),Xo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,v,m),qo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),qo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Wo.calc(l),Xo.calc(l),qo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ju(i,t){let e=1-i;return e*e*t}function td(i,t){return 2*(1-i)*i*t}function ed(i,t){return i*i*t}function ys(i,t,e,n){return ju(i,t)+td(i,e)+ed(i,n)}function nd(i,t){let e=1-i;return e*e*e*t}function id(i,t){let e=1-i;return 3*e*e*i*t}function sd(i,t){return 3*(1-i)*i*i*t}function rd(i,t){return i*i*i*t}function vs(i,t,e,n,s){return nd(i,t)+id(i,e)+sd(i,n)+rd(i,s)}var Fs=class extends Ze{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vs(t,s.x,r.x,a.x,o.x),vs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Ze{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vs(t,s.x,r.x,a.x,o.x),vs(t,s.y,r.y,a.y,o.y),vs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Os=class extends Ze{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Ze{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bs=class extends Ze{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ys(t,s.x,r.x,a.x),ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends Ze{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ys(t,s.x,r.x,a.x),ys(t,s.y,r.y,a.y),ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gi=class extends Ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Dc(o,l.x,c.x,h.x,d.x),Dc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:ji,CubicBezierCurve:Fs,CubicBezierCurve3:la,EllipseCurve:Qi,LineCurve:Os,LineCurve3:ca,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:zs,SplineCurve:gi}),ua=class extends Ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bn=class extends ua{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Os(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Bs(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Fs(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new gi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qi(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kn=class extends bn{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bn().fromJSON(s))}return this}};function ad(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ph(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ud(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ks(r,a,e,o,l,c,0),a}function Ph(i,t,e,n,s){let r;if(s===Sd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Nc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Nc(a/n|0,i[a],i[a+1],r);return r&&ts(r,r.next)&&(Gs(r),r=r.next),r}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ts(e,e.next)||xe(e.prev,e,e.next)===0)){if(Gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&gd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ld(i,n,s,r):od(i)){t.push(l.i,i.i,c.i),Gs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cd(_i(i),t),ks(i,t,e,n,s,r,2)):a===2&&hd(i,t,e,n,s,r):ks(_i(i),t,e,n,s,r,1);break}}}function od(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&xs(s,o,r,l,a,c,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ld(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),p=jo(f,_,t,e,n),T=jo(v,m,t,e,n),A=i.prevZ,x=i.nextZ;for(;A&&A.z>=p&&x&&x.z<=T;){if(A.x>=f&&A.x<=v&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&xs(o,h,l,d,c,u,A.x,A.y)&&xe(A.prev,A,A.next)>=0||(A=A.prevZ,x.x>=f&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&xs(o,h,l,d,c,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=v&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&xs(o,h,l,d,c,u,A.x,A.y)&&xe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;x&&x.z<=T;){if(x.x>=f&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&xs(o,h,l,d,c,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function cd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ts(n,s)&&Lh(n,e,e.next,s)&&Vs(n,s)&&Vs(s,n)&&(t.push(n.i,e.i,s.i),Gs(e),Gs(e.next),e=i=s),e=e.next}while(e!==i);return _i(e)}function hd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yd(a,o)){let l=Dh(a,o);a=_i(a,a.next),l=_i(l,l.next),ks(a,t,e,n,s,r,0),ks(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ud(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ph(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xd(c))}s.sort(dd);for(let r=0;r<s.length;r++)e=fd(s[r],e);return e}function dd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fd(i,t){let e=pd(i,t);if(!e)return t;let n=Dh(e,i);return _i(n,n.next),_i(e,e.next)}function pd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ts(i,e))return e;do{if(ts(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ih(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Vs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&md(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function md(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function gd(i,t,e,n){let s=i;do s.z===0&&(s.z=jo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_d(s)}function _d(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function jo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ih(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ih(i,t,e,n,s,r,a,o)}function yd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vd(i,t)&&(Vs(i,t)&&Vs(t,i)&&Md(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||ts(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ts(i,t){return i.x===t.x&&i.y===t.y}function Lh(i,t,e,n){let s=kr(xe(i,t,e)),r=kr(xe(i,t,n)),a=kr(xe(e,n,i)),o=kr(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&zr(i,e,t)||r===0&&zr(i,n,t)||a===0&&zr(e,i,n)||o===0&&zr(e,t,n))}function zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function kr(i){return i>0?1:i<0?-1:0}function vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Md(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dh(i,t){let e=tl(i.i,i.x,i.y),n=tl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nc(i,t,e,n){let s=tl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var el=class{static triangulate(t,e,n=2){return ad(t,e,n)}},_n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uc(t),Fc(n,t);let a=t.length;e.forEach(Uc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fc(n,e[l]);let o=el.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xi=class i extends Me{constructor(t=new Kn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:bd,A,x=!1,E,b,g,M;if(p){A=p.getSpacedPoints(h),x=!0,u=!1;let L=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,L),b=new X,g=new X,M=new X}u||(m=0,f=0,_=0,v=0);let I=o.extractPoints(c),C=I.shape,W=I.holes;!_n.isClockWise(C)&&(C=C.reverse());for(let L=0,B=W.length;L<B;L++){let O=W[L];_n.isClockWise(O)&&(W[L]=O.reverse())}function D(L){let O=10000000000000001e-36,q=L[0];for(let Y=1;Y<=L.length;Y++){let rt=Y%L.length,dt=L[rt],G=dt.x-q.x,z=dt.y-q.y,mt=G*G+z*z,F=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(q.x),Math.abs(q.y)),jt=O*F*F;if(mt<=jt){L.splice(rt,1),Y--;continue}q=dt}}D(C),W.forEach(D);let Z=W.length,K=C;for(let L=0;L<Z;L++){let B=W[L];C=C.concat(B)}function it(L,B,O){return B||Yt("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(B,O)}let j=C.length;function et(L,B,O){let q,Y,rt,dt=L.x-B.x,G=L.y-B.y,z=O.x-L.x,mt=O.y-L.y,F=dt*dt+G*G,jt=dt*mt-G*z;if(Math.abs(jt)>Number.EPSILON){let Kt=Math.sqrt(F),se=Math.sqrt(z*z+mt*mt),xt=B.x-G/Kt,ce=B.y+dt/Kt,Gt=O.x-mt/se,qt=O.y+z/se,R=((Gt-xt)*mt-(qt-ce)*z)/(dt*mt-G*z);q=xt+dt*R-L.x,Y=ce+G*R-L.y;let y=q*q+Y*Y;if(y<=2)return new pt(q,Y);rt=Math.sqrt(y/2)}else{let Kt=!1;dt>Number.EPSILON?z>Number.EPSILON&&(Kt=!0):dt<-Number.EPSILON?z<-Number.EPSILON&&(Kt=!0):Math.sign(G)===Math.sign(mt)&&(Kt=!0),Kt?(q=-G,Y=dt,rt=Math.sqrt(F)):(q=dt,Y=G,rt=Math.sqrt(F/2))}return new pt(q/rt,Y/rt)}let V=[];for(let L=0,B=K.length,O=B-1,q=L+1;L<B;L++,O++,q++)O===B&&(O=0),q===B&&(q=0),V[L]=et(K[L],K[O],K[q]);let ot=[],gt,Rt=V.concat();for(let L=0,B=Z;L<B;L++){let O=W[L];gt=[];for(let q=0,Y=O.length,rt=Y-1,dt=q+1;q<Y;q++,rt++,dt++)rt===Y&&(rt=0),dt===Y&&(dt=0),gt[q]=et(O[q],O[rt],O[dt]);ot.push(gt),Rt=Rt.concat(gt)}let Ht;if(m===0)Ht=_n.triangulateShape(K,W);else{let L=[],B=[];for(let O=0;O<m;O++){let q=O/m,Y=f*Math.cos(q*Math.PI/2),rt=_*Math.sin(q*Math.PI/2)+v;for(let dt=0,G=K.length;dt<G;dt++){let z=it(K[dt],V[dt],rt);U(z.x,z.y,-Y),q===0&&L.push(z)}for(let dt=0,G=Z;dt<G;dt++){let z=W[dt];gt=ot[dt];let mt=[];for(let F=0,jt=z.length;F<jt;F++){let Kt=it(z[F],gt[F],rt);U(Kt.x,Kt.y,-Y),q===0&&mt.push(Kt)}q===0&&B.push(mt)}}Ht=_n.triangulateShape(L,B)}let st=Ht.length,Mt=_+v;for(let L=0;L<j;L++){let B=u?it(C[L],Rt[L],Mt):C[L];x?(g.copy(E.normals[0]).multiplyScalar(B.x),b.copy(E.binormals[0]).multiplyScalar(B.y),M.copy(A[0]).add(g).add(b),U(M.x,M.y,M.z)):U(B.x,B.y,0)}for(let L=1;L<=h;L++)for(let B=0;B<j;B++){let O=u?it(C[B],Rt[B],Mt):C[B];x?(g.copy(E.normals[L]).multiplyScalar(O.x),b.copy(E.binormals[L]).multiplyScalar(O.y),M.copy(A[L]).add(g).add(b),U(M.x,M.y,M.z)):U(O.x,O.y,d/h*L)}for(let L=m-1;L>=0;L--){let B=L/m,O=f*Math.cos(B*Math.PI/2),q=_*Math.sin(B*Math.PI/2)+v;for(let Y=0,rt=K.length;Y<rt;Y++){let dt=it(K[Y],V[Y],q);U(dt.x,dt.y,d+O)}for(let Y=0,rt=W.length;Y<rt;Y++){let dt=W[Y];gt=ot[Y];for(let G=0,z=dt.length;G<z;G++){let mt=it(dt[G],gt[G],q);x?U(mt.x,mt.y+A[h-1].y,A[h-1].x+O):U(mt.x,mt.y,d+O)}}}Dt(),kt();function Dt(){let L=s.length/3;if(u){let B=0,O=j*B;for(let q=0;q<st;q++){let Y=Ht[q];P(Y[2]+O,Y[1]+O,Y[0]+O)}B=h+m*2,O=j*B;for(let q=0;q<st;q++){let Y=Ht[q];P(Y[0]+O,Y[1]+O,Y[2]+O)}}else{for(let B=0;B<st;B++){let O=Ht[B];P(O[2],O[1],O[0])}for(let B=0;B<st;B++){let O=Ht[B];P(O[0]+j*h,O[1]+j*h,O[2]+j*h)}}n.addGroup(L,s.length/3-L,0)}function kt(){let L=s.length/3,B=0;w(K,B),B+=K.length;for(let O=0,q=W.length;O<q;O++){let Y=W[O];w(Y,B),B+=Y.length}n.addGroup(L,s.length/3-L,1)}function w(L,B){let O=L.length;for(;--O>=0;){let q=O,Y=O-1;Y<0&&(Y=L.length-1);for(let rt=0,dt=h+m*2;rt<dt;rt++){let G=j*rt,z=j*(rt+1),mt=B+q+G,F=B+Y+G,jt=B+Y+z,Kt=B+q+z;k(mt,F,jt,Kt)}}}function U(L,B,O){l.push(L),l.push(B),l.push(O)}function P(L,B,O){ut(L),ut(B),ut(O);let q=s.length/3,Y=T.generateTopUV(n,s,q-3,q-2,q-1);ht(Y[0]),ht(Y[1]),ht(Y[2])}function k(L,B,O,q){ut(L),ut(B),ut(q),ut(B),ut(O),ut(q);let Y=s.length/3,rt=T.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);ht(rt[0]),ht(rt[1]),ht(rt[3]),ht(rt[1]),ht(rt[2]),ht(rt[3])}function ut(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function ht(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Td(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ha[s.type]().fromJSON(s)),new i(n,t.options)}},bd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-d),new pt(u,1-_),new pt(v,1-p)]:[new pt(o,1-l),new pt(h,1-d),new pt(f,1-_),new pt(m,1-p)]}};function Td(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class i extends Me{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new X,u=new pt,f=new X,_=new X,v=new X,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let T=0;T<=e;T++){let A=n+T*h*s,x=Math.sin(A),E=Math.cos(A);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*x,d.y=t[b].y,d.z=t[b].x*E,a.push(d.x,d.y,d.z),u.x=T/e,u.y=b/(t.length-1),o.push(u.x,u.y);let g=l[3*b+0]*x,M=l[3*b+1],I=l[3*b+0]*E;c.push(g,M,I)}}for(let T=0;T<e;T++)for(let A=0;A<t.length-1;A++){let x=A+T*t.length,E=x,b=x+t.length,g=x+t.length+1,M=x+1;r.push(E,b,M),r.push(g,M,b)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Qn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],v=[],m=[];for(let p=0;p<h;p++){let T=p*u-a;for(let A=0;A<c;A++){let x=A*d-r;_.push(x,-T,0),v.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let A=T+c*p,x=T+c*(p+1),E=T+1+c*(p+1),b=T+1+c*p;f.push(A,x,b),f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yi=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new X,u=new X,f=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){let T=[],A=p/n,x=a+A*o,E=t*Math.cos(x),b=Math.sqrt(t*t-E*E),g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let I=M/e,C=s+I*r;d.x=-b*Math.cos(C),d.y=E,d.z=b*Math.sin(C),_.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(I+g,1-A),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){let A=h[p][T+1],x=h[p][T],E=h[p+1][T],b=h[p+1][T+1];(p!==0||a>0)&&f.push(A,x,b),(p!==n-1||l<Math.PI)&&f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new X,f=new X,_=new X;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let T=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(T),f.y=(t+e*Math.cos(m))*Math.sin(T),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(T),u.y=t*Math.sin(T),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(p/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,T=(s+1)*(v-1)+m-1,A=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(p,T,x),l.push(T,A,x)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xs=class i extends Me{constructor(t=new zs(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,l=new X,c=new pt,h=new X,d=[],u=[],f=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function v(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),T(),p()}function m(A){h=t.getPointAt(A/e,h);let x=a.normals[A],E=a.binormals[A];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,M=Math.sin(g),I=-Math.cos(g);l.x=I*x.x+M*E.x,l.y=I*x.y+M*E.y,l.z=I*x.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=e;A++)for(let x=1;x<=s;x++){let E=(s+1)*(A-1)+(x-1),b=(s+1)*A+(x-1),g=(s+1)*A+x,M=(s+1)*(A-1)+x;_.push(E,b,M),_.push(b,g,M)}}function T(){for(let A=0;A<=e;A++)for(let x=0;x<=s;x++)c.x=A/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oc(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Nh={clone:wi,merge:Be},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},da=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vi=class extends es{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return je('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){je('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fa=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $o:r=t,o=2*e-n;break;case Ko:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $o:a=t,l=2*n-e;break;case Ko:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),v=_*_,m=v*_,p=-u*m+2*u*v-u*_,T=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*_+1,A=(-1-f)*m+(1.5+f)*v+.5*_,x=f*m-f*v;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+T*a[c+E]+A*a[l+E]+x*a[d+E];return r}},ga=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_a=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),v=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let v=a[c+_],m=a[l+_],p=f*u+_*2,T=d[p],A=d[p+1],x=t*u+_*2,E=h[x],b=h[x+1],g=Cd(n,e,T,E,s);r[_]=Uh(g,v,A,b,m)}return r}};function Uh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Uh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Rd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oi(e,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oi(t.times,Array),values:Oi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vr(t.settings)&&(n.settings={inTangents:Oi(t.settings.inTangents,Array),outTangents:Oi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case ta:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break;case Zo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Xr;case this.InterpolantFactoryMethodBezier:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vr(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vr(this.settings)&&(zc(this.settings.inTangents,t),zc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let v=e[d+_];if(v!==e[u+_]||v!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=ta;var ti=class extends Je{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Ms;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="color";var va=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var Ma=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qs=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Je{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ms;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="vector";var Gi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(kc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fh=new ba,zn=class{constructor(t){this.manager=t!==void 0?t:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nn={},nl=class extends Error{constructor(t,e){super(t),this.response=e}},Ys=class extends zn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Gi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Nn[t]!==void 0){Nn[t].push({onLoad:e,onProgress:n,onError:s});return}Nn[t]=[],Nn[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Nn[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,_=f!==0,v=0,m=new ReadableStream({start(p){T();function T(){d.read().then(({done:A,value:x})=>{if(A)p.close();else{v+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:f});for(let b=0,g=h.length;b<g;b++){let M=h[b];M.onProgress&&M.onProgress(E)}p.enqueue(x),T()}},A=>{p.error(A)})}}});return new Response(m)}else throw new nl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{Gi.add(`file:${t}`,c);let h=Nn[t];delete Nn[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Nn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Nn[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bi=new WeakMap,Ta=class extends zn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Gi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Bi.get(a);d===void 0&&(d=[],Bi.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Yi("img");function l(){h(),e&&e(this);let d=Bi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Bi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Gi.remove(`image:${t}`);let u=Bi.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Bi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Zs=class extends zn{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,a=new Ta(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Js=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Yo=new pe,Vc=new X,Gc=new X,$s=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gr=new X,Hr=new Mn,gn=new X,Ks=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,Hr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gr,Hr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new X,Hc=new pt,Wc=new pt,Pe=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Wc),e.subVectors(Wc,Hc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var il=class extends $s{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0}},Qs=class extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new il}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},js=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sl=class extends $s{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new sl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zi=-90,ki=1,ns=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(zi,ki,t,e);s.layers=this.layers,this.add(s);let r=new Pe(zi,ki,t,e);r.layers=this.layers,this.add(r);let a=new Pe(zi,ki,t,e);a.layers=this.layers,this.add(a);let o=new Pe(zi,ki,t,e);o.layers=this.layers,this.add(o);let l=new Pe(zi,ki,t,e);l.layers=this.layers,this.add(l);let c=new Pe(zi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Aa=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ol="\\[\\]\\.:\\/",Pd=new RegExp("["+Ol+"]","g"),Bl="[^"+Ol+"]",Id="[^"+Ol.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Dd=/(WCOD+)?/.source.replace("WCOD",Id),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Fd=new RegExp("^"+Ld+Dd+Nd+Ud+"$"),Od=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],rl=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(t){let e=Fd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(e.objectIndex)||Wr.includes(s)||Wr.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=rl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D0=new Float32Array(1);var al=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Xc=new pt,is=class{constructor(t=new pt(1/0,1/0),e=new pt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var hn=class{constructor(){this.type="ShapePath",this.color=new $t,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new bn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let _=c[u],v=c[f];_.y>l.y!=v.y>l.y&&l.x<(v.x-_.x)*(l.y-_.y)/(v.y-_.y)+_.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new pt);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let _=0;_<f;_++){let v=l[_],m=l[(_+1)%f];if(v.y>d!=m.y>d){let p=v.x+(d-v.y)*(m.x-v.x)/(m.y-v.y);u.push(p)}}return u.length>1&&(u.sort((_,v)=>_-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Xt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=_n.area(c);if(h===0)continue;let d=new is;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Kn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new bn;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function zl(i,t,e,n){let s=Bd(n);switch(e){case wl:return i*t;case Rl:return i*t/s.components*s.byteLength;case Pa:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case Ia:return i*t*2/s.components*s.byteLength;case El:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case La:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Da:case Ua:return Math.max(i,8)*Math.max(t,8)/2;case Oa:case Ba:case ka:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case or:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case io:case so:case ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ao:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lr:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bd(i){switch(i){case He:case Sl:return{byteLength:1,components:1};case os:case bl:case dn:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case un:case Ea:case en:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function su(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kd(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let v=u[f],m=u[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,v=u.length;_<v;_++){let m=u[_];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,ef=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Df=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,zf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,kf=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,wp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cm=`#define PHONG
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
}`,hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,xm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ym=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Vd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:Qd,bsdfs:jd,iridescence_fragment:tf,bumpmap_pars_fragment:ef,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:hf,common:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:_f,colorspace_pars_fragment:xf,envmap_fragment:yf,envmap_common_pars_fragment:vf,envmap_pars_fragment:Mf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Df,envmap_vertex:bf,fog_vertex:Tf,fog_pars_vertex:Af,fog_fragment:wf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Cf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:If,lights_pars_begin:Lf,lights_toon_fragment:Nf,lights_toon_pars_fragment:Uf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:zf,lights_fragment_begin:kf,lights_fragment_maps:Vf,lights_fragment_end:Gf,lightprobes_pars_fragment:Hf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Zf,map_pars_fragment:Jf,map_particle_fragment:$f,map_particle_pars_fragment:Kf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:jf,morphinstance_vertex:tp,morphcolor_vertex:ep,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:_p,project_vertex:xp,dithering_fragment:yp,dithering_pars_fragment:vp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:wp,skinbase_vertex:Ep,skinning_pars_vertex:Rp,skinning_vertex:Cp,skinnormal_vertex:Pp,specularmap_fragment:Ip,specularmap_pars_fragment:Lp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Np,transmission_fragment:Up,transmission_pars_fragment:Fp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:zp,worldpos_vertex:kp,background_vert:Vp,background_frag:Gp,backgroundCube_vert:Hp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:qp,depth_vert:Yp,depth_frag:Zp,distance_vert:Jp,distance_frag:$p,equirect_vert:Kp,equirect_frag:Qp,linedashed_vert:jp,linedashed_frag:tm,meshbasic_vert:em,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:_m,shadow_frag:xm,sprite_vert:ym,sprite_frag:vm},ur=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Si});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Le),new ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},po=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ns(1,10,null),this._boxMesh=new ke(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kn||t.mapping===ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mo(i,t,e){return new ur(i,{minFilter:Ti,generateMipmaps:t,type:dn,colorSpace:Ss,depthBuffer:e})}function us(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Ae,blending:Si,depthTest:!1,depthWrite:!1})}function Oh(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bh(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mm=256,zh=256,Sm=512,Gl=class{constructor(t){this._cubeMapGenerator=new po(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ho(6/r),16),Mm),o=Math.min(2*a,zh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mo(a,!1,!1),n.texture.minFilter=Le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ho(s),zh),Sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bm(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Lt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Rn={basic:{uniforms:Be([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Be([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Be([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Be([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Be([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Be([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Be([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Be([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Be([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Be([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Be([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Be([Lt.common,Lt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Be([Lt.lights,Lt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Rn.physical={uniforms:Be([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var uo={r:0,b:0,g:0},Tm=new pe,ru=new Vt;ru.set(-1,0,0,0,1,0,0,0,1);function Am(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===kn||g===ii||g===er||g===nr)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let M=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==M){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Gl(i)),g.renderTarget=_.fromTexture(b,M,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(E){let b=!1,g=v(E);g===null?A(a,o):g&&g.isColor&&(A(g,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(E,b){let g=v(b);g&&g.isCubeTexture?(c===void 0&&(c=new ke(new Sn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:wi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ru),c.material.toneMapped=oe.getTransfer(g.colorSpace)!==ue,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ke(new Qn(2,2),new Tn({name:"BackgroundMaterial",uniforms:wi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(g.colorSpace)!==ue,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,b){E.getRGB(uo,Fl(i)),e.buffers.color.setClear(uo.r,uo.g,uo.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:p,addToRenderList:T,dispose:x}}function wm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(W,J,D,Z,K){let it=!1,j=d(W,Z,D,J);r!==j&&(r=j,c(r.object)),it=f(W,Z,D,K),it&&_(W,Z,D,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,x(W,J,D,Z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,J,D,Z){let K=Z.wireframe===!0,it=n[J.id];it===void 0&&(it={},n[J.id]=it);let j=W.isInstancedMesh===!0?W.id:0,et=it[j];et===void 0&&(et={},it[j]=et);let V=et[D.id];V===void 0&&(V={},et[D.id]=V);let ot=V[K];return ot===void 0&&(ot=u(l()),V[K]=ot),ot}function u(W){let J=[],D=[],Z=[];for(let K=0;K<e;K++)J[K]=0,D[K]=0,Z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:D,attributeDivisors:Z,object:W,attributes:{},index:null}}function f(W,J,D,Z){let K=r.attributes,it=J.attributes,j=0,et=D.getAttributes();for(let V in et)if(et[V].location>=0){let gt=K[V],Rt=it[V];if(Rt===void 0&&(V==="instanceMatrix"&&W.instanceMatrix&&(Rt=W.instanceMatrix),V==="instanceColor"&&W.instanceColor&&(Rt=W.instanceColor)),gt===void 0||gt.attribute!==Rt||Rt&&gt.data!==Rt.data)return!0;j++}return r.attributesNum!==j||r.index!==Z}function _(W,J,D,Z){let K={},it=J.attributes,j=0,et=D.getAttributes();for(let V in et)if(et[V].location>=0){let gt=it[V];gt===void 0&&(V==="instanceMatrix"&&W.instanceMatrix&&(gt=W.instanceMatrix),V==="instanceColor"&&W.instanceColor&&(gt=W.instanceColor));let Rt={};Rt.attribute=gt,gt&&gt.data&&(Rt.data=gt.data),K[V]=Rt,j++}r.attributes=K,r.attributesNum=j,r.index=Z}function v(){let W=r.newAttributes;for(let J=0,D=W.length;J<D;J++)W[J]=0}function m(W){p(W,0)}function p(W,J){let D=r.newAttributes,Z=r.enabledAttributes,K=r.attributeDivisors;D[W]=1,Z[W]===0&&(i.enableVertexAttribArray(W),Z[W]=1),K[W]!==J&&(i.vertexAttribDivisor(W,J),K[W]=J)}function T(){let W=r.newAttributes,J=r.enabledAttributes;for(let D=0,Z=J.length;D<Z;D++)J[D]!==W[D]&&(i.disableVertexAttribArray(D),J[D]=0)}function A(W,J,D,Z,K,it,j){j===!0?i.vertexAttribIPointer(W,J,D,K,it):i.vertexAttribPointer(W,J,D,Z,K,it)}function x(W,J,D,Z){v();let K=Z.attributes,it=D.getAttributes(),j=J.defaultAttributeValues;for(let et in it){let V=it[et];if(V.location>=0){let ot=K[et];if(ot===void 0&&(et==="instanceMatrix"&&W.instanceMatrix&&(ot=W.instanceMatrix),et==="instanceColor"&&W.instanceColor&&(ot=W.instanceColor)),ot!==void 0){let gt=ot.normalized,Rt=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;let st=Ht.buffer,Mt=Ht.type,Dt=Ht.bytesPerElement,kt=Mt===i.INT||Mt===i.UNSIGNED_INT||ot.gpuType===Ea;if(ot.isInterleavedBufferAttribute){let w=ot.data,U=w.isInterleavedBuffer===!0?w.stride:w.itemSize,P=ot.offset;if(w.isInstancedInterleavedBuffer||w.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)p(V.location+k,w.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let k=0;k<V.locationSize;k++)m(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,st);for(let k=0;k<V.locationSize;k++)A(V.location+k,Rt/V.locationSize,Mt,gt,U*Dt,(P+Rt/V.locationSize*k)*Dt,kt)}else{if(ot.isInstancedBufferAttribute){for(let w=0;w<V.locationSize;w++)p(V.location+w,ot.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let w=0;w<V.locationSize;w++)m(V.location+w);i.bindBuffer(i.ARRAY_BUFFER,st);for(let w=0;w<V.locationSize;w++)A(V.location+w,Rt/V.locationSize,Mt,gt,Rt*Dt,Rt/V.locationSize*w*Dt,kt)}}else if(j!==void 0){let gt=j[et];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(V.location,gt);break;case 3:i.vertexAttrib3fv(V.location,gt);break;case 4:i.vertexAttrib4fv(V.location,gt);break;default:i.vertexAttrib1fv(V.location,gt)}}}}T()}function E(){I();for(let W in n){let J=n[W];for(let D in J){let Z=J[D];for(let K in Z){let it=Z[K];for(let j in it)h(it[j].object),delete it[j];delete Z[K]}}delete n[W]}}function b(W){if(n[W.id]===void 0)return;let J=n[W.id];for(let D in J){let Z=J[D];for(let K in Z){let it=Z[K];for(let j in it)h(it[j].object),delete it[j];delete Z[K]}}delete n[W.id]}function g(W){for(let J in n){let D=n[J];for(let Z in D){let K=D[Z];if(K[W.id]===void 0)continue;let it=K[W.id];for(let j in it)h(it[j].object),delete it[j];delete K[W.id]}}}function M(W){for(let J in n){let D=n[J],Z=W.isInstancedMesh===!0?W.id:0,K=D[Z];if(K!==void 0){for(let it in K){let j=K[it];for(let et in j)h(j[et].object),delete j[et];delete K[it]}delete D[Z],Object.keys(D).length===0&&delete n[J]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Em(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==fn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==He&&g!==en&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:x,maxSamples:E,samples:b}}function Cm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qe,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,A=T*4,x=p.clippingState||null;l.value=x,x=h(_,u,A,f);for(let E=0;E!==A;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let p=f+v*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,x=f;A!==v;++A,x+=4)a.copy(d[A]).applyMatrix4(T,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var kh=256,Pm=3,Im=20,au=256,ou=16,Lm=3,Dm=new X,Nm=new $t,ri=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new po(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Nm));let m=new ns(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kh,ho(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===ii?this._setSize(t.image.length===0?kh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mo(t,!1,!1),n=Math.log2(t)-Pm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Um(),this._integrationMaterial=Fm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ou);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(au*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Om());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Um(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${au}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fm(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ou}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Om(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Im}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===er||f===nr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new ur(_.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===er||f===nr,v=f===kn||f===ii;if(_||v){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ri(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let T=u.image;return _&&T&&T.height>0||v&&T&&l(T)?(n===null&&(n=new ri(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===er?u.mapping=kn:f===nr&&(u.mapping=ii),u}function l(u){let f=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function zm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&je("WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(_){let v=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let T=v!==null?v.count:m.count-1,A=m.count>=65535?Rs:Es,x=new A(Math.ceil(T/3)*6,1),E=x.array;if(v!==null){let g=v.array;p=v.version;for(let M=0,I=0;M<T;M+=3){let C=g[M+0],W=g[M+1],J=g[M+2];E[I++]=C,E[I++]=W,E[I++]=W,E[I++]=J,E[I++]=J,E[I++]=C}}else{p=m.version;for(let g=0,M=0;g<T;g+=3){let I=g+0,C=g+1,W=g+2;E[M++]=I,E[M++]=C,E[M++]=C,E[M++]=W,E[M++]=W,E[M++]=I}}x.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,x)}function u(_){let v=r.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Vm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let x=o.attributes.position.count*A,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*E*4*d),g=new Ts(b,x,E,d);g.type=en,g.needsUpdate=!0;let M=A*4;for(let C=0;C<d;C++){let W=m[C],J=p[C],D=T[C],Z=x*E*4*C;for(let K=0;K<W.count;K++){let it=K*M;f===!0&&(s.fromBufferAttribute(W,K),b[Z+it+0]=s.x,b[Z+it+1]=s.y,b[Z+it+2]=s.z,b[Z+it+3]=0),_===!0&&(s.fromBufferAttribute(J,K),b[Z+it+4]=s.x,b[Z+it+5]=s.y,b[Z+it+6]=s.z,b[Z+it+7]=0),v===!0&&(s.fromBufferAttribute(D,K),b[Z+it+8]=s.x,b[Z+it+9]=s.y,b[Z+it+10]=s.z,b[Z+it+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new pt(x,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xm={[fl]:"LINEAR_TONE_MAPPING",[pl]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"};function qm(i,t,e,n,s,r){let a=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Me;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),f=new js(-1,1,1,-1,0,1),_=null,v=null,m=!1,p,T=null,A=[],x=!1,E=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let M=0;M<A.length;M++){let I=A[M];I.setSize&&I.setSize(b,g)}},this.setEffects=function(b){A=b,x=A.length>0&&A[0].isRenderPass===!0;let g=a.width,M=a.height;A.length>0&&o===null&&(o=new Ye(g,M,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(g,M,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Bn(g,M),r===!0&&(c.format=wn,c.type=Ai)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<A.length;C++){let W=A[C];W.setSize&&W.setSize(g,M),I&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===An&&A.length===0)return!1;if(T=g,g!==null){let M=g.width,I=g.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return x===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=An,!0},this.hasRenderPass=function(){return x},this.end=function(b){b.toneMapping=p,m=!0;let g=performance.now(),M=(g-E)/1e3;E=g;let I=a,C=o;for(let W=0;W<A.length;W++){let J=A[W];J.enabled!==!1&&(J.render(b,C,I,M),J.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(_!==b.outputColorSpace||v!==b.toneMapping){_=b.outputColorSpace,v=b.toneMapping,d.defines={},oe.getTransfer(_)===ue&&(d.defines.SRGB_TRANSFER="");let W=Xm[v];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(T),b.render(u,f),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var lu=new Oe,cu=new Bn(1,1),hu=new Is(1),uu=new Ts,du=new sa,fu=new Ps,Vh=[],Gh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vh[s];if(r===void 0&&(r=new Float32Array(s),Vh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function go(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Xh.set(n),i.uniformMatrix2fv(this.addr,!1,Xh),Ee(e,n)}}function Qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Wh.set(n),i.uniformMatrix3fv(this.addr,!1,Wh),Ee(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Ee(e,n)}}function tg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function _o(i){return i.version===0&&(i.compareFunction=Il,i.needsUpdate=!0),i}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(cu):r=lu,e.setTexture2D(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||du,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(hu):r=fu,e.setTextureCube(t||r,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uu,s)}function dg(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return Jm;case 35666:return $m;case 35674:return Km;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function fg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function _g(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xg(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function Tg(i,t){i.uniform1uiv(this.addr,t)}function Ag(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Eg(i,t){i.uniform4uiv(this.addr,t)}function Rg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_o(cu):a=lu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||du,r[a])}function Pg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_o(hu):a=fu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ig(i,t,e){let n=this.cache,s=t.length,r=go(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uu,r[a])}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Tg;case 36294:return Ag;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}var Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}},Xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function qh(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qh(e,c===void 0?new Hl(o,i,t):new Wl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Xl(o),qh(e,d)),e=d}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ng=37297,Ug=0;function Fg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zh=new Vt;function Og(i){oe._getMatrix(Zh,oe.workingColorSpace,i);let t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case bs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fg(i.getShaderSource(t),o)}else return r}function Bg(i,t){let e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zg={[fl]:"Linear",[pl]:"Reinhard",[ml]:"Cineon",[gl]:"ACESFilmic",[xl]:"AgX",[yl]:"Neutral",[_l]:"Custom"};function kg(i,t){let e=zg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fo=new X;function Vg(){oe.getLuminanceCoefficients(fo);let i=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Hg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hr(i){return i!==""}function $h(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Xg,qg)}function qg(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ql(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(i){return i.replace(Yg,Zg)}function Zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Jg={[tr]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function $g(i){return Jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kg={[ii]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jg={[dl]:"ENVMAP_BLENDING_MULTIPLY",[fh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function t0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jg[i.combine]||"ENVMAP_BLENDING_NONE"}function e0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qg(e),d=t0(e),u=Gg(e),f=Hg(r),_=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(v=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?ie.tonemapping_pars_fragment:"",e.toneMapping!==An?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=ql(a),a=$h(a,e),a=Kh(a,e),o=ql(o),o=$h(o,e),o=Kh(o,e),a=Qh(a),o=Qh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=p+v+a,A=p+m+o,x=Yh(s,s.VERTEX_SHADER,T),E=Yh(s,s.FRAGMENT_SHADER,A);s.attachShader(_,x),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",J=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(E)||"",Z=W.trim(),K=J.trim(),it=D.trim(),j=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,E);else{let V=Jh(s,x,"vertex"),ot=Jh(s,E,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+V+`
`+ot)}else Z!==""?Xt("WebGLProgram: Program Info Log:",Z):(K===""||it==="")&&(et=!1);et&&(C.diagnostics={runnable:j,programLog:Z,vertexShader:{log:K,prefix:v},fragmentShader:{log:it,prefix:m}})}s.deleteShader(x),s.deleteShader(E),g=new cs(s,_),M=Wg(s,_)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,Ng)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=E,this}var n0=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=n0++,this.code=t,this.usedTimes=0}};function i0(i){return i===si||i===or||i===lr}function s0(i,t,e,n,s,r){let a=new As,o=new Yl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,I,C,W,J){let D=C.fog,Z=W.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,it=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||K,it),et=u[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&Xt("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=ot!==void 0?ot.length:0,Rt=0;Z.morphAttributes.position!==void 0&&(Rt=1),Z.morphAttributes.normal!==void 0&&(Rt=2),Z.morphAttributes.color!==void 0&&(Rt=3);let Ht,st,Mt,Dt;if(et){let It=Rn[et];Ht=It.vertexShader,st=It.fragmentShader}else{Ht=g.vertexShader,st=g.fragmentShader;let It=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,It,ee),Mt=It.id,Dt=ee.id}let kt=i.getRenderTarget(),w=i.state.buffers.depth.getReversed(),U=W.isInstancedMesh===!0,P=W.isBatchedMesh===!0,k=!!g.map,ut=!!g.matcap,ht=!!j,L=ht&&j.isPMREMTexture===!0,B=!!g.aoMap,O=!!g.lightMap,q=!!g.bumpMap&&g.wireframe===!1,Y=!!g.normalMap,rt=!!g.displacementMap,dt=!!g.emissiveMap,G=!!g.metalnessMap,z=!!g.roughnessMap,mt=g.anisotropy>0,F=g.clearcoat>0,jt=g.diffuseRoughness>0,Kt=g.dispersion>0,se=g.retroreflectivity>0,xt=g.iridescence>0,ce=g.sheen>0,Gt=g.transmission>0,qt=mt&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,$=F&&!!g.clearcoatRoughnessMap,_t=jt&&!!g.diffuseRoughnessMap,ft=xt&&!!g.iridescenceMap,bt=xt&&!!g.iridescenceThicknessMap,Tt=ce&&!!g.sheenColorMap,lt=ce&&!!g.sheenRoughnessMap,ct=!!g.specularMap,At=!!g.specularColorMap,Ut=!!g.specularIntensityMap,N=Gt&&!!g.transmissionMap,at=Gt&&!!g.thicknessMap,yt=!!g.gradientMap,St=!!g.alphaMap,Ct=g.alphaTest>0,Pt=!!g.alphaHash,Zt=!!g.extensions,vt=An;g.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let te=L?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,zt={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:st,defines:g.defines,customVertexShaderID:Mt,customFragmentShaderID:Dt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:P,batchingColor:P&&W._colorsTexture!==null,instancing:U,instancingColor:U&&W.instanceColor!==null,instancingMorph:U&&W.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:k,matcap:ut,envMap:ht,envMapMode:ht&&j.mapping,envMapPMREM:L,envMapMaxLod:L?te.length-1:null,envMapSize:L?te[0].width:null,aoMap:B,lightMap:O,bumpMap:q,normalMap:Y,displacementMap:rt,emissiveMap:dt,normalMapObjectSpace:Y&&g.normalMapType===_h,normalMapTangentSpace:Y&&g.normalMapType===co,packedNormalMap:Y&&g.normalMapType===co&&i0(g.normalMap.format),metalnessMap:G,roughnessMap:z,anisotropy:mt,anisotropyMap:qt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:jt,diffuseRoughnessMap:_t,dispersion:Kt,retroreflection:se,iridescence:xt,iridescenceMap:ft,iridescenceThicknessMap:bt,sheen:ce,sheenColorMap:Tt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:At,specularIntensityMap:Ut,transmission:Gt,transmissionMap:N,thicknessMap:at,gradientMap:yt,opaque:g.transparent===!1&&g.blending===rs&&g.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Pt,combine:g.combine,mapUv:k&&f(g.map.channel),aoMapUv:B&&f(g.aoMap.channel),lightMapUv:O&&f(g.lightMap.channel),bumpMapUv:q&&f(g.bumpMap.channel),normalMapUv:Y&&f(g.normalMap.channel),displacementMapUv:rt&&f(g.displacementMap.channel),emissiveMapUv:dt&&f(g.emissiveMap.channel),metalnessMapUv:G&&f(g.metalnessMap.channel),roughnessMapUv:z&&f(g.roughnessMap.channel),anisotropyMapUv:qt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(g.sheenRoughnessMap.channel),specularMapUv:ct&&f(g.specularMap.channel),specularColorMapUv:At&&f(g.specularColorMap.channel),specularIntensityMapUv:Ut&&f(g.specularIntensityMap.channel),transmissionMapUv:N&&f(g.transmissionMap.channel),thicknessMapUv:at&&f(g.thicknessMap.channel),alphaMapUv:St&&f(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Y||mt),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(k||St),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&Y===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:w,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Rt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:k&&g.map.isVideoTexture===!0&&oe.getTransfer(g.map.colorSpace)===ue,decodeVideoTextureEmissive:dt&&g.emissiveMap.isVideoTexture===!0&&oe.getTransfer(g.emissiveMap.colorSpace)===ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ve,flipSided:g.side===Ae,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||P)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)M.push(I),M.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(M,g),p(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function T(g){let M=u[g.type],I;if(M){let C=Rn[M];I=Nh.clone(C.uniforms)}else I=g.uniforms;return I}function A(g,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new e0(i,M,g,s),c.push(I),h.set(M,I)),I}function x(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:T,acquireProgram:A,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:b}}function r0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,v,m,p){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[t]=T):(T.id=u.id,T.object=u,T.geometry=f,T.material=_,T.materialVariant=a(u),T.groupOrder=v,T.renderOrder=u.renderOrder,T.z=m,T.group=p),t++,T}function l(u,f,_,v,m,p,T){T.reversedDepth===!0&&(m=-m);let A=o(u,f,_,v,m,p);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(u,f,_,v,m,p){let T=o(u,f,_,v,m,p);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,f){e.length>1&&e.sort(u||a0),n.length>1&&n.sort(f||tu),s.length>1&&s.sort(f||tu)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function o0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new eu,i.set(n,[a])):s>=r.length?(a=new eu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new $t};break;case"SpotLight":e={position:new X,direction:new X,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function c0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h0=0;function u0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d0(i){let t=new l0,e=c0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new pe,a=new pe;function o(c){let h=0,d=0,u=0,f=0,_=0,v=0,m=0,p=0,T=0,A=0,x=0,E=0,b=0,g=0,M=0,I=0;c.sort(u0);for(let W=0,J=c.length;W<J;W++){let D=c[W],Z=D.color,K=D.intensity,it=D.distance,j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===si?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=Z.r*K,d+=Z.g*K,u+=Z.b*K;else if(D.isSunLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,ot=e.get(D);ot.shadowIntensity=V.intensity,ot.shadowBias=V.bias,ot.shadowNormalBias=V.normalBias,ot.shadowRadius=V.radius,ot.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=j;let gt=V.getViewportCount();for(let Rt=0;Rt<gt;Rt++)n.sunShadowMatrix[v+Rt]=V.getMatrix(Rt),n.sunShadowCascade[v+Rt]=V._cascadeData[Rt];v+=gt,_++}n.sun[f]=et,f++}else if(D.isDirectionalLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,ot=e.get(D);ot.shadowIntensity=V.intensity,ot.shadowBias=V.bias,ot.shadowNormalBias=V.normalBias,ot.shadowRadius=V.radius,ot.shadowMapSize=V.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=et,m++}else if(D.isSpotLight){let et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(Z).multiplyScalar(K),et.distance=it,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[T]=et;let V=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,V.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[T]=V.matrix,D.castShadow){let ot=e.get(D);ot.shadowIntensity=V.intensity,ot.shadowBias=V.bias,ot.shadowNormalBias=V.normalBias,ot.shadowRadius=V.radius,ot.shadowMapSize=V.mapSize,n.spotShadow[T]=ot,n.spotShadowMap[T]=j,g++}T++}else if(D.isRectAreaLight){let et=t.get(D);et.color.copy(Z).multiplyScalar(K),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=et,A++}else if(D.isPointLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){let V=D.shadow,ot=e.get(D);ot.shadowIntensity=V.intensity,ot.shadowBias=V.bias,ot.shadowNormalBias=V.normalBias,ot.shadowRadius=V.radius,ot.shadowMapSize=V.mapSize,ot.shadowCameraNear=V.camera.near,ot.shadowCameraFar=V.camera.far,n.pointShadow[p]=ot,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=D.shadow.matrix,b++}n.point[p]=et,p++}else if(D.isHemisphereLight){let et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(K),et.groundColor.copy(D.groundColor).multiplyScalar(K),n.hemi[x]=et,x++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==T||C.rectAreaLength!==A||C.hemiLength!==x||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=T,n.rectArea.length=A,n.point.length=p,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=T,C.rectAreaLength=A,C.hemiLength=x,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=M,n.version=h0++)}function l(c,h){let d=0,u=0,f=0,_=0,v=0,m=0,p=h.matrixWorldInverse;for(let T=0,A=c.length;T<A;T++){let x=c[T];if(x.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(x.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(x.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function nu(i){let t=new d0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function f0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nu(i),t.set(s,[o])):r>=a.length?(o=new nu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,g0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],_0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],iu=new pe,cr=new X,Vl=new X;function x0(i,t,e){let n=new Jn,s=new pt,r=new pt,a=new me,o=new fa,l=new pa,c={},h=e.maxTextureSize,d={[ni]:Ae,[Ae]:ni,[Ve]:Ve},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Me;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let p=this.type;this.render=function(b,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Zc&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Si),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(K=>K.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,K=b.length;Z<K;Z++){let it=b[Z],j=it.shadow;if(j===void 0){Xt("WebGLShadowMap:",it,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let et=j.getFrameExtents();s.multiply(et),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,j.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=V,j.map===null||D===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===ss){if(it.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Ye(s.x,s.y,{format:si,type:dn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),j.map.texture.name=it.name+".shadowMap",j.map.depthTexture=new Bn(s.x,s.y,en),j.map.depthTexture.name=it.name+".shadowMapDepth",j.map.depthTexture.format=yn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=ye,j.map.depthTexture.magFilter=ye}else it.isPointLight?(j.map=new ur(s.x),j.map.depthTexture=new Is(s.x,un)):(j.map=new Ye(s.x,s.y),j.map.depthTexture=new Bn(s.x,s.y,un)),j.map.depthTexture.name=it.name+".shadowMap",j.map.depthTexture.format=yn,this.type===tr?(j.map.depthTexture.compareFunction=V?Pl:Cl,j.map.depthTexture.minFilter=Le,j.map.depthTexture.magFilter=Le):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=ye,j.map.depthTexture.magFilter=ye);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ot=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();it.isPointLight!==!0&&j.updateMatrices(it,M);let gt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:M.layers;for(let Rt=0;Rt<ot;Rt++){let Ht=j.getCamera(Rt);if(it.isPointLight){let st=j.camera,Mt=j.matrix,Dt=it.distance||st.far;Dt!==st.far&&(st.far=Dt,st.updateProjectionMatrix()),cr.setFromMatrixPosition(it.matrixWorld),st.position.copy(cr),Vl.copy(st.position),Vl.add(g0[Rt]),st.up.copy(_0[Rt]),st.lookAt(Vl),st.updateMatrixWorld(),Mt.makeTranslation(-cr.x,-cr.y,-cr.z),iu.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),j._frustum.setFromProjectionMatrix(iu,st.coordinateSystem,st.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(j.map),i.clear());let st=j.getViewport(Rt);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),J.viewport(a)}n=j.getFrustum(Rt),x(g,M,Ht,it,gt,this.type)}j.isPointLightShadow!==!0&&this.type===ss&&T(j,M),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,W)};function T(b,g){let M=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ye(s.x,s.y,{format:si,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,M,f,v,null)}function A(b,g,M,I){let C=null,W=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(W!==void 0)C=W;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let J=C.uuid,D=g.uuid,Z=c[J];Z===void 0&&(Z={},c[J]=Z);let K=Z[D];K===void 0&&(K=C.clone(),Z[D]=K,g.addEventListener("dispose",E)),C=K}if(C.visible=g.visible,C.wireframe=g.wireframe,I===ss?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let J=i.properties.get(C);J.light=M}return C}function x(b,g,M,I,C,W){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&W===ss)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let Z=t.update(b),K=b.material;if(Array.isArray(K)){let it=Z.groups;for(let j=0,et=it.length;j<et;j++){let V=it[j],ot=K[V.materialIndex];if(ot&&ot.visible){let gt=A(b,ot,I,W);b.onBeforeShadow(i,b,g,M,Z,gt,V),i.renderBufferDirect(M,null,Z,gt,b,V),b.onAfterShadow(i,b,g,M,Z,gt,V)}}}else if(K.visible){let it=A(b,K,I,W);b.onBeforeShadow(i,b,g,M,Z,it,null),i.renderBufferDirect(M,null,Z,it,b,null),b.onAfterShadow(i,b,g,M,Z,it,null)}}let D=b.children;for(let Z=0,K=D.length;Z<K;Z++)x(D[Z],g,M,I,C,W)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let I=c[M],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function y0(i,t){function e(){let N=!1,at=new me,yt=null,St=new me(0,0,0,0);return{setMask:function(Ct){yt!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),yt=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Pt,Zt,vt,te){te===!0&&(Ct*=vt,Pt*=vt,Zt*=vt),at.set(Ct,Pt,Zt,vt),St.equals(at)===!1&&(i.clearColor(Ct,Pt,Zt,vt),St.copy(at))},reset:function(){N=!1,yt=null,St.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,yt=null,St=null,Ct=null;return{setReversed:function(Pt){if(at!==Pt){let Zt=t.get("EXT_clip_control");Pt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),at=Pt;let vt=Ct;Ct=null,this.setClear(vt)}},getReversed:function(){return at},setTest:function(Pt){Pt?w(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Pt){yt!==Pt&&!N&&(i.depthMask(Pt),yt=Pt)},setFunc:function(Pt){if(at&&(Pt=Rh[Pt]),St!==Pt){switch(Pt){case Yr:i.depthFunc(i.NEVER);break;case Zr:i.depthFunc(i.ALWAYS);break;case Jr:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case Qr:i.depthFunc(i.GREATER);break;case jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Pt}},setLocked:function(Pt){N=Pt},setClear:function(Pt){Ct!==Pt&&(Ct=Pt,at&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){N=!1,yt=null,St=null,Ct=null,at=!1}}}function s(){let N=!1,at=null,yt=null,St=null,Ct=null,Pt=null,Zt=null,vt=null,te=null;return{setTest:function(zt){N||(zt?w(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(zt){at!==zt&&!N&&(i.stencilMask(zt),at=zt)},setFunc:function(zt,It,ee){(yt!==zt||St!==It||Ct!==ee)&&(i.stencilFunc(zt,It,ee),yt=zt,St=It,Ct=ee)},setOp:function(zt,It,ee){(Pt!==zt||Zt!==It||vt!==ee)&&(i.stencilOp(zt,It,ee),Pt=zt,Zt=It,vt=ee)},setLocked:function(zt){N=zt},setClear:function(zt){te!==zt&&(i.clearStencil(zt),te=zt)},reset:function(){N=!1,at=null,yt=null,St=null,Ct=null,Pt=null,Zt=null,vt=null,te=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],v=null,m=!1,p=null,T=null,A=null,x=null,E=null,b=null,g=null,M=new $t(0,0,0),I=0,C=!1,W=null,J=null,D=null,Z=null,K=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,et=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(V)[1]),j=et>=1):V.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),j=et>=2);let ot=null,gt={},Rt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),st=new me().fromArray(Rt),Mt=new me().fromArray(Ht);function Dt(N,at,yt,St){let Ct=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(N,Pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<yt;Zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(at+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Pt}let kt={};kt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),w(i.DEPTH_TEST),a.setFunc(Hi),Y(!1),rt(ol),w(i.CULL_FACE),O(Si);function w(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function U(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function P(N,at){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===at&&u[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),u[i.DRAW_FRAMEBUFFER]=at,u[i.READ_FRAMEBUFFER]=at,!0):u[N]===at?!1:(i.bindFramebuffer(N,at),u[N]=at,!0)}function k(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function ut(N,at){let yt=_,St=!1;if(N){yt=f.get(at),yt===void 0&&(yt=[],f.set(at,yt));let Ct=N.textures;if(yt.length!==Ct.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Zt=Ct.length;Pt<Zt;Pt++)yt[Pt]=i.COLOR_ATTACHMENT0+Pt;yt.length=Ct.length,St=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,St=!0);St&&i.drawBuffers(yt)}function ht(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let L={[bi]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};L[Qc]=i.MIN,L[jc]=i.MAX;let B={[th]:i.ZERO,[eh]:i.ONE,[nh]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[dh]:i.ONE_MINUS_CONSTANT_ALPHA};function O(N,at,yt,St,Ct,Pt,Zt,vt,te,zt){if(N===Si){m===!0&&(U(i.BLEND),m=!1);return}if(m===!1&&(w(i.BLEND),m=!0),N!==Jc){if(N!==p||zt!==C){if((T!==bi||E!==bi)&&(i.blendEquation(i.FUNC_ADD),T=bi,E=bi),zt)switch(N){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",N);break}else switch(N){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ll:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",N);break}A=null,x=null,b=null,g=null,M.set(0,0,0),I=0,p=N,C=zt}return}Ct=Ct||at,Pt=Pt||yt,Zt=Zt||St,(at!==T||Ct!==E)&&(i.blendEquationSeparate(L[at],L[Ct]),T=at,E=Ct),(yt!==A||St!==x||Pt!==b||Zt!==g)&&(i.blendFuncSeparate(B[yt],B[St],B[Pt],B[Zt]),A=yt,x=St,b=Pt,g=Zt),(vt.equals(M)===!1||te!==I)&&(i.blendColor(vt.r,vt.g,vt.b,te),M.copy(vt),I=te),p=N,C=!1}function q(N,at){N.side===Ve?U(i.CULL_FACE):w(i.CULL_FACE);let yt=N.side===Ae;at&&(yt=!yt),Y(yt),N.blending===rs&&N.transparent===!1?O(Si):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let St=N.stencilWrite;o.setTest(St),St&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),G(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?w(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(N){W!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),W=N)}function rt(N){N!==qc?(w(i.CULL_FACE),N!==J&&(N===ol?i.cullFace(i.BACK):N===Yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),J=N}function dt(N){N!==D&&(j&&i.lineWidth(N),D=N)}function G(N,at,yt){N?(w(i.POLYGON_OFFSET_FILL),(Z!==at||K!==yt)&&(Z=at,K=yt,a.getReversed()&&(at=-at,yt=-yt),i.polygonOffset(at,yt))):U(i.POLYGON_OFFSET_FILL)}function z(N){N?w(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function mt(N){N===void 0&&(N=i.TEXTURE0+it-1),ot!==N&&(i.activeTexture(N),ot=N)}function F(N,at,yt){yt===void 0&&(ot===null?yt=i.TEXTURE0+it-1:yt=ot);let St=gt[yt];St===void 0&&(St={type:void 0,texture:void 0},gt[yt]=St),(St.type!==N||St.texture!==at)&&(ot!==yt&&(i.activeTexture(yt),ot=yt),i.bindTexture(N,at||kt[N]),St.type=N,St.texture=at)}function jt(){let N=gt[ot];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function xt(){try{i.texSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function ce(){try{i.texSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function y(){try{i.texStorage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function $(){try{i.texImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function _t(){try{i.texImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function ft(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function bt(N,at){d[N]!==at&&(i.pixelStorei(N,at),d[N]=at)}function Tt(N){st.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),st.copy(N))}function lt(N){Mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Mt.copy(N))}function ct(N,at){let yt=c.get(at);yt===void 0&&(yt=new WeakMap,c.set(at,yt));let St=yt.get(N);St===void 0&&(St=i.getUniformBlockIndex(at,N.name),i.uniformBlockBinding(at,St,St),yt.set(N,St))}function At(N,at,yt){let Ct=c.get(at).get(N);l[Ct]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,yt),l[Ct]=yt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ot=null,gt={},u={},l={},f=new WeakMap,_=[],v=null,m=!1,p=null,T=null,A=null,x=null,E=null,b=null,g=null,M=new $t(0,0,0),I=0,C=!1,W=null,J=null,D=null,Z=null,K=null,st.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:w,disable:U,bindFramebuffer:P,getBoundFramebuffer:k,drawBuffers:ut,useProgram:ht,setBlending:O,setMaterial:q,setFlipSided:Y,setCullFace:rt,setLineWidth:dt,setPolygonOffset:G,setScissorTest:z,activeTexture:mt,bindTexture:F,unbindTexture:jt,compressedTexImage2D:Kt,compressedTexImage3D:se,texImage2D:$,texImage3D:_t,pixelStorei:bt,getParameter:ft,updateUBOMapping:ct,uniformBlockBinding:At,texStorage2D:R,texStorage3D:y,texSubImage2D:xt,texSubImage3D:ce,compressedTexSubImage2D:Gt,compressedTexSubImage3D:qt,scissor:Tt,viewport:lt,reset:Ut}}function v0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,v=new FinalizationRegistry(R=>_.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return m?new OffscreenCanvas(R,y):Yi("canvas")}function T(R,y,$){let _t=1,ft=qt(R);if((ft.width>$||ft.height>$)&&(_t=$/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let bt=Math.floor(_t*ft.width),Tt=Math.floor(_t*ft.height);u===void 0&&(u=p(bt,Tt));let lt=y?p(bt,Tt):u;return lt.width=bt,lt.height=Tt,lt.getContext("2d").drawImage(R,0,0,bt,Tt),Xt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+bt+"x"+Tt+")."),lt}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function A(R){return R.type===en&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,y,$,_t,ft,bt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Tt;_t&&(Tt=t.get("EXT_texture_norm16"),Tt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=y;if(y===i.RED&&($===i.FLOAT&&(lt=i.R32F),$===i.HALF_FLOAT&&(lt=i.R16F),$===i.UNSIGNED_BYTE&&(lt=i.R8),$===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.R16_EXT),$===i.SHORT&&Tt&&(lt=Tt.R16_SNORM_EXT)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.R8UI),$===i.UNSIGNED_SHORT&&(lt=i.R16UI),$===i.UNSIGNED_INT&&(lt=i.R32UI),$===i.BYTE&&(lt=i.R8I),$===i.SHORT&&(lt=i.R16I),$===i.INT&&(lt=i.R32I)),y===i.RG&&($===i.FLOAT&&(lt=i.RG32F),$===i.HALF_FLOAT&&(lt=i.RG16F),$===i.UNSIGNED_BYTE&&(lt=i.RG8),$===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RG16_EXT),$===i.SHORT&&Tt&&(lt=Tt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RG8UI),$===i.UNSIGNED_SHORT&&(lt=i.RG16UI),$===i.UNSIGNED_INT&&(lt=i.RG32UI),$===i.BYTE&&(lt=i.RG8I),$===i.SHORT&&(lt=i.RG16I),$===i.INT&&(lt=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),$===i.UNSIGNED_INT&&(lt=i.RGB32UI),$===i.BYTE&&(lt=i.RGB8I),$===i.SHORT&&(lt=i.RGB16I),$===i.INT&&(lt=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),$===i.UNSIGNED_INT&&(lt=i.RGBA32UI),$===i.BYTE&&(lt=i.RGBA8I),$===i.SHORT&&(lt=i.RGBA16I),$===i.INT&&(lt=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RGB16_EXT),$===i.SHORT&&Tt&&(lt=Tt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),y===i.RGBA){let ct=bt?bs:oe.getTransfer(ft);$===i.FLOAT&&(lt=i.RGBA32F),$===i.HALF_FLOAT&&(lt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(lt=ct===ue?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RGBA16_EXT),$===i.SHORT&&Tt&&(lt=Tt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function g(R,y){let $;return R?y===null||y===un||y===Ai?$=i.DEPTH24_STENCIL8:y===en?$=i.DEPTH32F_STENCIL8:y===os&&($=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===un||y===Ai?$=i.DEPTH_COMPONENT24:y===en?$=i.DEPTH_COMPONENT32F:y===os&&($=i.DEPTH_COMPONENT16),$}function M(R,y){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==ye&&R.minFilter!==Le?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function I(R){let y=new WeakRef(R);n.get(R).__ref=y,_.add(y),v.register(R,y,y)}function C(R){let y=n.get(R).__ref;y!==void 0&&(_.delete(y),v.unregister(y))}function W(R){D(R.target)}function J(R){Z(R.target)}function D(R){R.removeEventListener("dispose",W),C(R),it(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function Z(R){R.removeEventListener("dispose",J),C(R),et(R)}function K(){for(let R of _){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?Z(y):D(y))}_.clear(),d.clear()}function it(R){let y=n.get(R);if(y.__webglInit===void 0)return;let $=R.source,_t=f.get($);if(_t){let ft=_t[y.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&j(R),Object.keys(_t).length===0&&f.delete($)}n.remove(R)}function j(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let $=R.source,_t=f.get($);delete _t[y.__cacheKey],a.memory.textures--}function et(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&D($),R.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(y.__webglFramebuffer[ft]))for(let bt=0;bt<y.__webglFramebuffer[ft].length;bt++)i.deleteFramebuffer(y.__webglFramebuffer[ft][bt]);else i.deleteFramebuffer(y.__webglFramebuffer[ft]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ft])}else{if(Array.isArray(y.__webglFramebuffer))for(let ft=0;ft<y.__webglFramebuffer.length;ft++)i.deleteFramebuffer(y.__webglFramebuffer[ft]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ft=0;ft<y.__webglColorRenderbuffer.length;ft++)y.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ft]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let _t=R.textures;for(let ft=0,bt=_t.length;ft<bt;ft++){let Tt=n.get(_t[ft]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(_t[ft])}n.remove(R)}let V=0;function ot(){V=0}function gt(){return V}function Rt(R){V=R}function Ht(){let R=V;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function st(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function Mt(R,y){let $=n.get(R);if(R.isVideoTexture&&ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let _t=R.image;if(_t===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{O($,R,y);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function Dt(R,y){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){O($,R,y);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function kt(R,y){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){O($,R,y);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function w(R,y){let $=n.get(R);if(R.version>0&&$.__version!==R.version){q($,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let U={[Wi]:i.REPEAT,[Ke]:i.CLAMP_TO_EDGE,[Xi]:i.MIRRORED_REPEAT},P={[ye]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[Ml]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},k={[yh]:i.NEVER,[Il]:i.ALWAYS,[vh]:i.LESS,[Cl]:i.LEQUAL,[Mh]:i.EQUAL,[Pl]:i.GEQUAL,[Sh]:i.GREATER,[bh]:i.NOTEQUAL};function ut(R,y){let $=y.magFilter,_t=y.minFilter;if(y.type===en&&y.format!==yn&&y.format!==wn&&t.has("OES_texture_float_linear")===!1&&(($!==ye||_t!==ye&&_t!==wa)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=ye,_t=_t!==ye&&_t!==Le&&y.mipmaps.length>0?wa:ye),i.texParameteri(R,i.TEXTURE_WRAP_S,U[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,U[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,U[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,P[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,P[_t]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,k[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ye||y.minFilter!==Ml&&y.minFilter!==Ti||y.type===en&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ht(R,y){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",W),I(y));let _t=y.source,ft=f.get(_t);ft===void 0&&(ft={},f.set(_t,ft));let bt=st(y);if(bt!==R.__cacheKey){ft[bt]===void 0&&(ft[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ft[bt].usedTimes++;let Tt=ft[R.__cacheKey];Tt!==void 0&&(ft[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&j(y)),R.__cacheKey=bt,R.__webglTexture=ft[bt].texture}return $}function L(R,y,$){return Math.floor(Math.floor(R/$)/y)}function B(R,y,$,_t){let bt=R.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,_t,y.data);else{bt.sort((Ut,N)=>Ut.start-N.start);let Tt=0;for(let Ut=1;Ut<bt.length;Ut++){let N=bt[Tt],at=bt[Ut],yt=N.start+N.count,St=L(at.start,y.width,4),Ct=L(N.start,y.width,4);at.start<=yt+1&&St===Ct&&L(at.start+at.count-1,y.width,4)===St?N.count=Math.max(N.count,at.start+at.count-N.start):(++Tt,bt[Tt]=at)}bt.length=Tt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ut=0,N=bt.length;Ut<N;Ut++){let at=bt[Ut],yt=Math.floor(at.start/4),St=Math.ceil(at.count/4),Ct=yt%y.width,Pt=Math.floor(yt/y.width),Zt=St,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Pt,Zt,vt,$,_t,y.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function O(R,y,$){let _t=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(_t=i.TEXTURE_3D);let ft=ht(R,y),bt=y.source;e.bindTexture(_t,R.__webglTexture,i.TEXTURE0+$);let Tt=n.get(bt);if(bt.version!==Tt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let vt=oe.getPrimaries(oe.workingColorSpace),te=y.colorSpace===Vn?null:oe.getPrimaries(y.colorSpace),zt=y.colorSpace===Vn||vt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ct=T(y.image,!1,s.maxTextureSize);ct=Gt(y,ct);let At=r.convert(y.format,y.colorSpace),Ut=r.convert(y.type),N=b(y.internalFormat,At,Ut,y.normalized,y.colorSpace,y.isVideoTexture);ut(_t,y);let at,yt=y.mipmaps,St=y.isVideoTexture!==!0,Ct=Tt.__version===void 0||ft===!0,Pt=bt.dataReady,Zt=M(y,ct);if(y.isDepthTexture)N=g(y.format===wn,y.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,At,Ut,null));else if(y.isDataTexture)if(yt.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Zt,N,yt[0].width,yt[0].height);for(let vt=0,te=yt.length;vt<te;vt++)at=yt[vt],St?Pt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,at.width,at.height,At,Ut,at.data):e.texImage2D(i.TEXTURE_2D,vt,N,at.width,at.height,0,At,Ut,at.data);y.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,Zt,N,ct.width,ct.height),Pt&&B(y,ct,At,Ut)):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,At,Ut,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,yt[0].width,yt[0].height,ct.depth);for(let vt=0,te=yt.length;vt<te;vt++)if(at=yt[vt],y.format!==fn)if(At!==null)if(St){if(Pt)if(y.layerUpdates.size>0){let zt=zl(at.width,at.height,y.format,y.type);for(let It of y.layerUpdates){let ee=at.data.subarray(It*zt/at.data.BYTES_PER_ELEMENT,(It+1)*zt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,It,at.width,at.height,1,At,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,at.width,at.height,ct.depth,At,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,N,at.width,at.height,ct.depth,0,at.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,at.width,at.height,ct.depth,At,Ut,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,N,at.width,at.height,ct.depth,0,At,Ut,at.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Zt,N,yt[0].width,yt[0].height);for(let vt=0,te=yt.length;vt<te;vt++)at=yt[vt],y.format!==fn?At!==null?St?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,N,at.width,at.height,0,at.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Pt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,at.width,at.height,At,Ut,at.data):e.texImage2D(i.TEXTURE_2D,vt,N,at.width,at.height,0,At,Ut,at.data)}else if(y.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,ct.width,ct.height,ct.depth),Pt)if(y.layerUpdates.size>0){let vt=zl(ct.width,ct.height,y.format,y.type);for(let te of y.layerUpdates){let zt=ct.data.subarray(te*vt/ct.data.BYTES_PER_ELEMENT,(te+1)*vt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ct.width,ct.height,1,At,Ut,zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Ut,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ct.width,ct.height,ct.depth,0,At,Ut,ct.data);else if(y.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,Zt,N,ct.width,ct.height,ct.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Ut,ct.data)):e.texImage3D(i.TEXTURE_3D,0,N,ct.width,ct.height,ct.depth,0,At,Ut,ct.data);else if(y.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,Zt,N,ct.width,ct.height);else{let vt=ct.width,te=ct.height;for(let zt=0;zt<Zt;zt++)e.texImage2D(i.TEXTURE_2D,zt,N,vt,te,0,At,Ut,null),vt>>=1,te>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==vt){vt.appendChild(ct),d.add(y),vt.onpaint=ee=>{let Se=ee.changedElements;for(let nn of d)Se.includes(nn.image)&&(nn.needsUpdate=!0)},vt.requestPaint();return}let te;try{te=vt.getElementImageDefaultSize(ct)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;vt.requestPaint();return}let zt=Math.ceil(te.width),It=Math.ceil(te.height);if(zt===0||It===0)return;(Ct||R.__width!==zt||R.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=zt,R.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:zt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(St&&Ct){let vt=qt(yt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,N,vt.width,vt.height)}for(let vt=0,te=yt.length;vt<te;vt++)at=yt[vt],St?Pt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,At,Ut,at):e.texImage2D(i.TEXTURE_2D,vt,N,At,Ut,at);y.generateMipmaps=!1}else if(St){if(Ct){let vt=qt(ct);e.texStorage2D(i.TEXTURE_2D,Zt,N,vt.width,vt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ut,ct)}else e.texImage2D(i.TEXTURE_2D,0,N,At,Ut,ct);A(y)&&y.mipmapsAutoUpdate===!0&&x(_t),Tt.__version=bt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function q(R,y,$){if(y.image.length!==6)return;let _t=ht(R,y),ft=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let bt=n.get(ft);if(ft.version!==bt.__version||_t===!0){e.activeTexture(i.TEXTURE0+$);let Tt=oe.getPrimaries(oe.workingColorSpace),lt=y.colorSpace===Vn?null:oe.getPrimaries(y.colorSpace),ct=y.colorSpace===Vn||Tt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let At=y.isCompressedTexture||y.image[0].isCompressedTexture,Ut=y.image[0]&&y.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!At&&!Ut?N[It]=T(y.image[It],!0,s.maxCubemapSize):N[It]=Ut?y.image[It].image:y.image[It],N[It]=Gt(y,N[It]);let at=N[0],yt=r.convert(y.format,y.colorSpace),St=r.convert(y.type),Ct=b(y.internalFormat,yt,St,y.normalized,y.colorSpace),Pt=y.isVideoTexture!==!0,Zt=bt.__version===void 0||_t===!0,vt=ft.dataReady,te=M(y,at);ut(i.TEXTURE_CUBE_MAP,y);let zt;if(y.isDepthTexture){if(Ct=g(y.format===wn,y.type),Zt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,at.width,at.height,0,yt,St,null)}else if(At){Pt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ct,at.width,at.height);for(let It=0;It<6;It++){zt=N[It].mipmaps;for(let ee=0;ee<zt.length;ee++){let Se=zt[ee];y.format!==fn?yt!==null?Pt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee,0,0,Se.width,Se.height,yt,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee,Ct,Se.width,Se.height,0,Se.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee,0,0,Se.width,Se.height,yt,St,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee,Ct,Se.width,Se.height,0,yt,St,Se.data)}}}else{if(zt=y.mipmaps,Pt&&Zt){zt.length>0&&te++;let It=qt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ct,It.width,It.height)}for(let It=0;It<6;It++)if(Ut){Pt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,yt,St,N[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,N[It].width,N[It].height,0,yt,St,N[It].data);for(let ee=0;ee<zt.length;ee++){let nn=zt[ee].image[It].image;Pt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee+1,0,0,nn.width,nn.height,yt,St,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee+1,Ct,nn.width,nn.height,0,yt,St,nn.data)}}else{Pt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,yt,St,N[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,yt,St,N[It]);for(let ee=0;ee<zt.length;ee++){let Se=zt[ee];Pt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee+1,0,0,yt,St,Se.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee+1,Ct,yt,St,Se.image[It])}}}A(y)&&y.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),bt.__version=ft.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Y(R,y,$,_t,ft,bt){let Tt=r.convert($.format,$.colorSpace),lt=r.convert($.type),ct=b($.internalFormat,Tt,lt,$.normalized,$.colorSpace),At=n.get(y),Ut=n.get($);if(Ut.__renderTarget=y,!At.__hasExternalTextures){let N=Math.max(1,y.width>>bt),at=Math.max(1,y.height>>bt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,bt,ct,N,at,y.depth,0,Tt,lt,null):e.texImage2D(ft,bt,ct,N,at,0,Tt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ft,Ut.__webglTexture,0,se(y)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ft,Ut.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let _t=y.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,bt=g(y.stencilBuffer,ft),Tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(y),bt,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(y),bt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,bt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,R)}else{let _t=y.textures;for(let ft=0;ft<_t.length;ft++){let bt=_t[ft],Tt=r.convert(bt.format,bt.colorSpace),lt=r.convert(bt.type),ct=b(bt.internalFormat,Tt,lt,bt.normalized,bt.colorSpace);xt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(y),ct,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(y),ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(R,y,$){let _t=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(y.depthTexture);ft.__renderTarget=y;let bt=_t?y.depthTexture.image[0]:y.depthTexture.image;(!ft.__webglTexture||bt.width!==y.width||bt.height!==y.height)&&(bt.width=y.width,bt.height=y.height,y.depthTexture.needsUpdate=!0),_t?w(y.depthTexture,0):Mt(y.depthTexture,0);let Tt=ft.__webglTexture,lt=se(y),ct=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,At=y.depthTexture.format===wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===yn)xt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ct,Tt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,At,ct,Tt,0);else if(y.depthTexture.format===wn)xt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ct,Tt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,At,ct,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(R){let y=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let _t=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),_t){let ft=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),y.__depthDisposeCallback=ft}y.__boundDepthTexture=_t}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let _t=0;_t<6;_t++)dt(y.__webglFramebuffer[_t],R,_t);else R.texture.mipmaps.length>0?dt(y.__webglFramebuffer[0],R,0):dt(y.__webglFramebuffer,R,0);else if($){y.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[_t]),y.__webglDepthbuffer[_t]===void 0)y.__webglDepthbuffer[_t]=i.createRenderbuffer(),rt(y.__webglDepthbuffer[_t],R,!1);else{let ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=y.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,bt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),rt(y.__webglDepthbuffer,R,!1);else{let ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(R,y,$){let _t=n.get(R);y!==void 0&&Y(_t.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&G(R)}function mt(R){let y=R.texture,$=n.get(R),_t=n.get(y);R.addEventListener("dispose",J),I(R);let ft=R.textures,bt=R.isWebGLCubeRenderTarget===!0,Tt=ft.length>1;if(Tt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=y.version,a.memory.textures++),bt){$.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(y.mipmaps.length>0){$.__webglFramebuffer[lt]=[];for(let ct=0;ct<y.mipmaps.length;ct++)$.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else $.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)$.__webglFramebuffer[lt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let lt=0,ct=ft.length;lt<ct;lt++){let At=n.get(ft[lt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let lt=0;lt<ft.length;lt++){let ct=ft[lt];$.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[lt]);let At=r.convert(ct.format,ct.colorSpace),Ut=r.convert(ct.type),N=b(ct.internalFormat,At,Ut,ct.normalized,ct.colorSpace,R.isXRRenderTarget===!0),at=se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,$.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),rt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),ut(i.TEXTURE_CUBE_MAP,y);for(let lt=0;lt<6;lt++)if(y.mipmaps.length>0)for(let ct=0;ct<y.mipmaps.length;ct++)Y($.__webglFramebuffer[lt][ct],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Y($.__webglFramebuffer[lt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);A(y)?x(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let lt=0,ct=ft.length;lt<ct;lt++){let At=ft[lt],Ut=n.get(At),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ut.__webglTexture),ut(N,At),Y($.__webglFramebuffer,R,At,i.COLOR_ATTACHMENT0+lt,N,0),A(At)&&x(N)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,_t.__webglTexture),ut(lt,y),y.mipmaps.length>0)for(let ct=0;ct<y.mipmaps.length;ct++)Y($.__webglFramebuffer[ct],R,y,i.COLOR_ATTACHMENT0,lt,ct);else Y($.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,lt,0);A(y)?x(lt):y.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&G(R)}function F(R){let y=R.textures;for(let $=0,_t=y.length;$<_t;$++){let ft=y[$];if(A(ft)&&ft.mipmapsAutoUpdate===!0){let bt=E(R),Tt=n.get(ft).__webglTexture;e.bindTexture(bt,Tt),x(bt),e.unbindTexture()}}}let jt=[];function Kt(R){if(R.samples>0){if(xt(R)===!1){let y=R.textures,$=R.width,_t=R.height,ft=i.COLOR_BUFFER_BIT,bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(R),lt=y.length>1;if(lt)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let At=0;At<y.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[At]);let Ut=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,$,_t,0,0,$,_t,ft,i.NEAREST),l===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&jt.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[At]);let Ut=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function se(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ce(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Gt(R,y){let $=R.colorSpace,_t=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Ss&&$!==Vn&&(oe.getTransfer($)===ue?(_t!==fn||ft!==He)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",$)),y}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=ot,this.getTextureUnits=gt,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=Dt,this.setTexture3D=kt,this.setTextureCube=w,this.rebindTextures=z,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=xt,this.dispose=K}function M0(i,t){function e(n,s=Vn){let r,a=oe.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===bl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===Ea)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===El)return i.RGB;if(n===fn)return i.RGBA;if(n===yn)return i.DEPTH_COMPONENT;if(n===wn)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===si)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Na||n===Ua||n===Fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Va||n===or||n===Ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Ba)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ka)return r.COMPRESSED_R11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===to||n===eo||n===no)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===no)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===io||n===so||n===ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===io)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ao||n===oo||n===lr||n===lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b0=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:S0,fragmentShader:b0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,v=typeof XRWebGLBinding<"u",m=new Jl,p={},T=e.getContextAttributes(),A=null,x=null,E=[],b=[],g=new pt,M=null,I=null,C=new Pe;C.viewport=new me;let W=new Pe;W.viewport=new me;let J=[C,W],D=new Aa,Z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Mt=E[st];return Mt===void 0&&(Mt=new $i,E[st]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(st){let Mt=E[st];return Mt===void 0&&(Mt=new $i,E[st]=Mt),Mt.getGripSpace()},this.getHand=function(st){let Mt=E[st];return Mt===void 0&&(Mt=new $i,E[st]=Mt),Mt.getHandSpace()};function it(st){let Mt=b.indexOf(st.inputSource);if(Mt===-1)return;let Dt=E[Mt];Dt!==void 0&&(Dt.update(st.inputSource,st.frame,c||a),Dt.dispatchEvent({type:st.type,data:st.inputSource}))}function j(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",et);for(let st=0;st<E.length;st++){let Mt=b[st];Mt!==null&&(b[st]=null,E[st].disconnect(Mt))}Z=null,K=null,m.reset();for(let st in p)delete p[st];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,x=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),I!==null){let st=I.camera;st.fov=I.fov,st.zoom=I.zoom,st.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",j),s.addEventListener("inputsourceschange",et),T.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,kt=null,w=null;T.depth&&(w=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=T.stencil?wn:yn,kt=T.stencil?Ai:un);let U={colorFormat:e.RGBA8,depthFormat:w,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ye(u.textureWidth,u.textureHeight,{format:fn,type:He,depthTexture:new Bn(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ye(f.framebufferWidth,f.framebufferHeight,{format:fn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(st){for(let Mt=0;Mt<st.removed.length;Mt++){let Dt=st.removed[Mt],kt=b.indexOf(Dt);kt>=0&&(b[kt]=null,E[kt].disconnect(Dt))}for(let Mt=0;Mt<st.added.length;Mt++){let Dt=st.added[Mt],kt=b.indexOf(Dt);if(kt===-1){for(let U=0;U<E.length;U++)if(U>=b.length){b.push(Dt),kt=U;break}else if(b[U]===null){b[U]=Dt,kt=U;break}if(kt===-1)break}let w=E[kt];w&&w.connect(Dt)}}function V(st,Mt){Mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Mt=st.near,Dt=st.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Dt=m.depthFar)),D.near=W.near=C.near=Mt,D.far=W.far=C.far=Dt,(Z!==D.near||K!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),Z=D.near,K=D.far),D.layers.mask=st.layers.mask|6,C.layers.mask=D.layers.mask&-5,W.layers.mask=D.layers.mask&-3;let kt=st.parent,w=D.cameras;V(D,kt);for(let U=0;U<w.length;U++)V(w[U],kt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&st.isPerspectiveCamera&&(I={camera:st,fov:st.fov,zoom:st.zoom}),ot(st,D,kt)};function ot(st,Mt,Dt){Dt===null?st.matrix.copy(Mt.matrixWorld):(st.matrix.copy(Dt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Mt.projectionMatrix),st.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=ea*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(st){l=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(st){return p[st]};let gt=null;function Rt(st,Mt){if(h=Mt.getViewerPose(c||a),_=Mt,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let kt=!1;Dt.length!==D.cameras.length&&(D.cameras.length=0,kt=!0);for(let k=0;k<Dt.length;k++){let ut=Dt[k],ht=null;if(f!==null)ht=f.getViewport(ut);else{let B=d.getViewSubImage(u,ut);ht=B.viewport,k===0&&(t.setRenderTargetTextures(x,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(x))}let L=J[k];L===void 0&&(L=new Pe,L.layers.enable(k),L.viewport=new me,J[k]=L),L.matrix.fromArray(ut.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(ut.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(ht.x,ht.y,ht.width,ht.height),k===0&&(D.matrix.copy(L.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),kt===!0&&D.cameras.push(L)}let w=s.enabledFeatures;if(w&&w.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let k=d.getDepthInformation(Dt[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(w&&w.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let k=0;k<Dt.length;k++){let ut=Dt[k].camera;if(ut){let ht=p[ut];ht||(ht=new Ls,p[ut]=ht);let L=d.getCameraImage(ut);ht.sourceTexture=L}}}}for(let Dt=0;Dt<E.length;Dt++){let kt=b[Dt],w=E[Dt];kt!==null&&w!==void 0&&w.update(kt,Mt,c||a)}gt&&gt(st,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),_=null}let Ht=new su;Ht.setAnimationLoop(Rt),this.setAnimationLoop=function(st){gt=st},this.dispose=function(){}}},T0=new pe,pu=new Vt;pu.set(-1,0,0,0,1,0,0,0,1);function A0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,A,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ae&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ae&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),A=T.envMap,x=T.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ae&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w0(i,t,e,n){let s={},r={};function a(T,A){let x=A.program;n.uniformBlockBinding(T,x,s[T.id])}function o(T,A){let x=s[T.id];x===void 0&&(_(T),x=l(T),s[T.id]=x,T.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(T,E);let b=t.render.frame;r[T.id]!==b&&(c(T),r[T.id]=b)}function l(T){let A=i.createBuffer(),x=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(T){let A=s[T.id],x=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,g=x.length;b<g;b++){let M=x[b];if(Array.isArray(M))for(let I=0,C=M.length;I<C;I++)h(M[I],b,I,E);else h(M,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,A,x,E){if(u(T,A,x,E)===!0){let b=T.__offset,g=T.value;if(Array.isArray(g)){let M=0;for(let I=0;I<g.length;I++){let C=g[I],W=v(C,!0);d(C,T.__data,M),M+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,T.__data)}}function d(T,A,x){typeof T=="number"||typeof T=="boolean"?A[x]=T:T.isMatrix3?(A[x]=T.elements[0],A[x+1]=T.elements[1],A[x+2]=T.elements[2],A[x+3]=0,A[x+4]=T.elements[3],A[x+5]=T.elements[4],A[x+6]=T.elements[5],A[x+7]=0,A[x+8]=T.elements[6],A[x+9]=T.elements[7],A[x+10]=T.elements[8],A[x+11]=0):ArrayBuffer.isView(T)?A.set(T.subarray(0,A.length-x),x):T.toArray(A,x)}function u(T,A,x,E){let b=T.value,g=A+"_"+x;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let M=E[g],I=!1;for(let C=0;C<b.length;C++)f(b[C],M,C)===!0&&(I=!0);return I}return f(b,E,g)}function f(T,A,x){if(A[x]===void 0)return typeof T=="number"||typeof T=="boolean"?A[x]=T:ArrayBuffer.isView(T)?A[x]=T.slice():A[x]=T.clone(),!0;{let E=A[x];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return A[x]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(E.equals(T)===!1)return E.copy(T),!0}}return!1}function _(T){let A=T.uniforms,x=0,E=16;for(let g=0,M=A.length;g<M;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,W=I.length;C<W;C++){let J=I[C],D=Array.isArray(J.value)?J.value:[J.value],Z=Array.isArray(A[g])||Array.isArray(J.value),K=x;for(let j=0,et=D.length;j<et;j++){let V=D[j],ot=v(V,Z),gt=x%E,Rt=gt%ot.boundary,Ht=gt+Rt;x+=Rt,Ht!==0&&E-Ht<ot.storage&&(x+=E-Ht),j===0&&(K=x),x+=ot.storage}let it=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new it((x-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let b=x%E;return b>0&&(x+=E-b),T.__size=x,T.__cache={},this}function v(T,A){let x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=16,x.storage=48):T.isMatrix4?(x.boundary=16,x.storage=64):T.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(x.boundary=16,x.storage=T.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",T),A===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(T){let A=T.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:p}}var E0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function R0(){return En===null&&(En=new ra(E0,16,16,si,dn),En.name="DFG_LUT",En.minFilter=Le,En.magFilter=Le,En.wrapS=Ke,En.wrapT=Ke,En.generateMipmaps=!1,En.needsUpdate=!0),En}var hs=class{constructor(t={}){let{canvas:e=Ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=He}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=f,m=new Set([La,Ia,Pa]),p=new Set([He,un,os,Ai,Ra,Ca]),T=new Uint32Array(4),A=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,W=!1,J=null,D=null,Z=null,K=null;this._outputColorSpace=Ce;let it=0,j=0,et=null,V=-1,ot=null,gt=new me,Rt=new me,Ht=null,st=new $t(0),Mt=0,Dt=e.width,kt=e.height,w=1,U=null,P=null,k=new me(0,0,Dt,kt),ut=new me(0,0,Dt,kt),ht=!1,L=new Jn,B=new aa,O=!1,q=!1,Y=new pe,rt=new X,dt=new me,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function mt(){return et===null?w:1}let F=n;function jt(S,H){return e.getContext(S,H)}let Kt,se,xt,ce,Gt,qt,R,y,$,_t,ft,bt,Tt,lt,ct,At,Ut,N,at,yt,St,Ct,Pt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",It,!1),F===null){let H="webgl2";if(F=jt(H,S),F===null)throw jt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(S){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Yt("WebGLRenderer: "+S.message),S}function Zt(){Kt=new zm(F),Kt.init(),St=new M0(F,Kt),se=new Rm(F,Kt,t,St),xt=new y0(F,Kt),se.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),D=F.createFramebuffer(),Z=F.createFramebuffer(),K=F.createFramebuffer(),ce=new Gm(F),Gt=new r0,qt=new v0(F,Kt,xt,Gt,se,St,ce),R=new Bm(C),y=new kd(F),Ct=new wm(F,y),$=new km(F,y,ce,Ct),_t=new Wm(F,$,y,Ct,ce),N=new Hm(F,se,qt),ct=new Cm(Gt),ft=new s0(C,R,Kt,se,Ct,ct),bt=new A0(C,Gt),Tt=new o0,lt=new f0(Kt),Ut=new Am(C,R,xt,_t,_,l),At=new x0(C,_t,se),Pt=new w0(F,ce,se,xt),at=new Em(F,Kt,ce),yt=new Vm(F,Kt,ce),ce.programs=ft.programs,C.capabilities=se,C.extensions=Kt,C.properties=Gt,C.renderLists=Tt,C.shadowMap=At,C.state=xt,C.info=ce}v!==He&&(I=new qm(v,e.width,e.height,o,s,r));let vt=new $l(C,F);this.xr=vt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(S){S===void 0||S===w||(w=S,this.setSize(Dt,kt,!1))},this.getSize=function(S){return S.set(Dt,kt)},this.setSize=function(S,H,nt=!0){if(vt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=S,kt=H,e.width=Math.floor(S*w),e.height=Math.floor(H*w),nt===!0&&(e.style.width=S+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(Dt*w,kt*w).floor()},this.setDrawingBufferSize=function(S,H,nt){Dt=S,kt=H,w=nt,e.width=Math.floor(S*nt),e.height=Math.floor(H*nt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,H)},this.setEffects=function(S){if(v===He){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let H=0;H<S.length;H++)if(S[H].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(gt)},this.getViewport=function(S){return S.copy(k)},this.setViewport=function(S,H,nt,Q){S.isVector4?k.set(S.x,S.y,S.z,S.w):k.set(S,H,nt,Q),xt.viewport(gt.copy(k).multiplyScalar(mt()).round())},this.getScissor=function(S){return S.copy(ut)},this.setScissor=function(S,H,nt,Q){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,H,nt,Q),xt.scissor(Rt.copy(ut).multiplyScalar(mt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(S){xt.setScissorTest(ht=S)},this.setOpaqueSort=function(S){U=S},this.setTransparentSort=function(S){P=S},this.getClearColor=function(S){return S.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(S=!0,H=!0,nt=!0){let Q=0;if(S){let tt=!1;if(et!==null){let wt=et.texture.format;tt=m.has(wt)}if(tt){let wt=et.texture.type,Ft=p.has(wt),Et=Ut.getClearColor(),Nt=Ut.getClearAlpha(),Wt=Et.r,Jt=Et.g,ae=Et.b;Ft?(T[0]=Wt,T[1]=Jt,T[2]=ae,T[3]=Nt,F.clearBufferuiv(F.COLOR,0,T)):(A[0]=Wt,A[1]=Jt,A[2]=ae,A[3]=Nt,F.clearBufferiv(F.COLOR,0,A))}else Q|=F.COLOR_BUFFER_BIT}H&&(Q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),J=S},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),Ut.dispose(),Tt.dispose(),lt.dispose(),qt.dispose(),Gt.dispose(),R.dispose(),_t.dispose(),$.dispose(),Ct.dispose(),Pt.dispose(),ft.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",tc),vt.removeEventListener("sessionend",ec),ai.stop()};function te(S){S.preventDefault(),Dl("WebGLRenderer: Context Lost."),W=!0}function zt(){Dl("WebGLRenderer: Context Restored."),W=!1;let S=ce.autoReset,H=At.enabled,nt=At.autoUpdate,Q=At.needsUpdate,tt=At.type;Zt(),ce.autoReset=S,At.enabled=H,At.autoUpdate=nt,At.needsUpdate=Q,At.type=tt}function It(S){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let H=S.target;H.removeEventListener("dispose",ee),Se(H)}function Se(S){nn(S),Gt.remove(S)}function nn(S){let H=Gt.get(S).programs;H!==void 0&&(H.forEach(function(nt){ft.releaseProgram(nt)}),(S.isShaderMaterial||S.isNodeMaterial)&&ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,nt,Q,tt,wt){H===null&&(H=G);let Ft=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Et=bu(S,H,nt,Q,tt);xt.setMaterial(Q,Ft);let Nt=nt.index,Wt=1;if(Q.wireframe===!0){if(Nt=$.getWireframeAttribute(nt),Nt===void 0)return;Wt=2}let Jt=nt.drawRange,ae=nt.attributes.position,Bt=Jt.start*Wt,re=(Jt.start+Jt.count)*Wt;wt!==null&&(Bt=Math.max(Bt,wt.start*Wt),re=Math.min(re,(wt.start+wt.count)*Wt)),Nt!==null?(Bt=Math.max(Bt,0),re=Math.min(re,Nt.count)):ae!=null&&(Bt=Math.max(Bt,0),re=Math.min(re,ae.count));let ve=re-Bt;if(ve<0||ve===1/0)return;Ct.setup(tt,Q,Et,nt,Nt);let fe,de=at;if(Nt!==null&&(fe=y.get(Nt),de=yt,de.setIndex(fe)),tt.isMesh)Q.wireframe===!0?(xt.setLineWidth(Q.wireframeLinewidth*mt()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(tt.isLine){let De=Q.linewidth;De===void 0&&(De=1),xt.setLineWidth(De*mt()),tt.isLineSegments?de.setMode(F.LINES):tt.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else tt.isPoints?de.setMode(F.POINTS):tt.isSprite&&de.setMode(F.TRIANGLES);if(tt.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))de.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let De=tt._multiDrawStarts,Ot=tt._multiDrawCounts,ze=tt._multiDrawCount,he=Nt?y.get(Nt).bytesPerElement:1,oi=Gt.get(Q).currentProgram.getUniforms();for(let Ne=0;Ne<ze;Ne++)oi.setValue(F,"_gl_DrawID",Ne),de.render(De[Ne]/he,Ot[Ne])}else if(tt.isInstancedMesh)de.renderInstances(Bt,ve,tt.count);else if(nt.isInstancedBufferGeometry){let De=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ot=Math.min(nt.instanceCount,De);de.renderInstances(Bt,ve,Ot)}else de.render(Bt,ve)};function jl(S,H,nt,Q){J!==null&&S.isNodeMaterial&&J.setObject(Q,S),O===!0&&ct.setState(S,nt,!1),S.transparent===!0&&S.side===Ve&&S.forceSinglePass===!1?(S.side=Ae,S.needsUpdate=!0,fs(S,H,Q),S.side=ni,S.needsUpdate=!0,fs(S,H,Q),S.side=Ve):fs(S,H,Q)}this.compile=function(S,H,nt=null){nt===null&&(nt=S),J!==null&&J.renderStart(S,H,nt),b=lt.get(nt),b.init(H),M.push(b),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(H.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),S!==nt&&S.traverseVisible(function(tt){tt.isLight&&tt.layers.test(H.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),b.setupLights(),J!==null&&J.updateLights(b.state.lightsArray),q=this.localClippingEnabled,O=ct.init(this.clippingPlanes,q),O===!0&&ct.setGlobalState(this.clippingPlanes,H),J!==null&&At.render(b.state.shadowsArray,nt,H);let Q=new Set;return S.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let wt=tt.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Et=wt[Ft];jl(Et,nt,H,tt),Q.add(Et)}else jl(wt,nt,H,tt),Q.add(wt)}),b=M.pop(),J!==null&&J.renderEnd(),Q},this.compileAsync=function(S,H,nt=null){let Q=this.compile(S,H,nt);return new Promise(tt=>{function wt(){if(Q.forEach(function(Ft){let Nt=Gt.get(Ft).currentProgram;(Nt===void 0||Nt.isReady())&&Q.delete(Ft)}),Q.size===0){tt(S);return}setTimeout(wt,10)}Kt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let yo=null;function Mu(S){yo&&yo(S)}function tc(){ai.stop()}function ec(){ai.start()}let ai=new su;ai.setAnimationLoop(Mu),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(S){yo=S,vt.setAnimationLoop(S),S===null?ai.stop():ai.start()},vt.addEventListener("sessionstart",tc),vt.addEventListener("sessionend",ec),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;J!==null&&J.renderStart(S,H);let nt=vt.enabled===!0&&vt.isPresenting===!0,Q=I!==null&&(et===null||nt)&&I.begin(C,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(H),H=vt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,H,et),b=lt.get(S,M.length),b.init(H),b.state.textureUnits=qt.getTextureUnits(),M.push(b),Y.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?B.setFromArrayCamera(H):L.setFromProjectionMatrix(Y,Qe,H.reversedDepth),q=this.localClippingEnabled,O=ct.init(this.clippingPlanes,q),E=Tt.get(S,g.length),E.init(),g.push(E),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();Ft!==null&&vo(Ft,H,-1/0,C.sortObjects)}vo(S,H,0,C.sortObjects),E.finish(),J!==null&&J.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(U,P),z=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,z&&Ut.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),O===!0&&ct.beginShadows();let tt=b.state.shadowsArray;if(At.render(tt,S,H),O===!0&&ct.endShadows(),(Q&&I.hasRenderPass())===!1){let Ft=E.opaque,Et=E.transmissive;if(b.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(Et.length>0)for(let Wt=0,Jt=Nt.length;Wt<Jt;Wt++){let ae=Nt[Wt];ic(Ft,Et,S,ae)}z&&Ut.render(S);for(let Wt=0,Jt=Nt.length;Wt<Jt;Wt++){let ae=Nt[Wt];nc(E,S,ae,ae.viewport)}}else Et.length>0&&ic(Ft,Et,S,H),z&&Ut.render(S),nc(E,S,H)}et!==null&&j===0&&(qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et)),Q&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,H),Ct.resetDefaultState(),V=-1,ot=null,M.pop(),M.length>0?(b=M[M.length-1],qt.setTextureUnits(b.state.textureUnits),O===!0&&ct.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,J!==null&&J.renderEnd()};function vo(S,H,nt,Q){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)nt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Ft=H.isArrayCamera?B:L;if(!S.frustumCulled||S.intersectsFrustum(Ft)){Q&&dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Y);let Et=_t.update(S),Nt=S.material;Nt.visible&&E.push(S,Et,Nt,nt,dt.z,null,H)}}else if(S.isMesh||S.isLine||S.isPoints){let Ft=H.isArrayCamera?B:L;if(!S.frustumCulled||S.intersectsFrustum(Ft)){let Et=_t.update(S),Nt=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),dt.copy(S.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),dt.copy(Et.boundingSphere.center)),dt.applyMatrix4(S.matrixWorld).applyMatrix4(Y)),Array.isArray(Nt)){let Wt=Et.groups;for(let Jt=0,ae=Wt.length;Jt<ae;Jt++){let Bt=Wt[Jt],re=Nt[Bt.materialIndex];re&&re.visible&&E.push(S,Et,re,nt,dt.z,Bt,H)}}else Nt.visible&&E.push(S,Et,Nt,nt,dt.z,null,H)}}}let wt=S.children;for(let Ft=0,Et=wt.length;Ft<Et;Ft++)vo(wt[Ft],H,nt,Q)}function nc(S,H,nt,Q){let{opaque:tt,transmissive:wt,transparent:Ft}=S;b.setupLightsView(nt),O===!0&&ct.setGlobalState(C.clippingPlanes,nt),Q&&xt.viewport(gt.copy(Q)),tt.length>0&&pr(tt,H,nt),wt.length>0&&pr(wt,H,nt),Ft.length>0&&pr(Ft,H,nt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ic(S,H,nt,Q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Bt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Ye(1,1,{generateMipmaps:!0,type:Bt?dn:He,minFilter:Ti,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let wt=b.state.transmissionRenderTarget[Q.id],Ft=Q.viewport||gt;wt.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(st),Mt=C.getClearAlpha(),Mt<1&&C.setClearColor(16777215,.5),C.clear(),z&&Ut.render(nt);let Jt=C.toneMapping;C.toneMapping=An;let ae=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),O===!0&&ct.setGlobalState(C.clippingPlanes,Q),pr(S,nt,Q),qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let re=0,ve=H.length;re<ve;re++){let fe=H[re],{object:de,geometry:De,material:Ot,group:ze}=fe;if(Ot.side===Ve&&de.layers.test(Q.layers)){let he=Ot.side;Ot.side=Ae,Ot.needsUpdate=!0,sc(de,nt,Q,De,Ot,ze),Ot.side=he,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt))}C.setRenderTarget(Et,Nt,Wt),C.setClearColor(st,Mt),ae!==void 0&&(Q.viewport=ae),C.toneMapping=Jt}function pr(S,H,nt){let Q=H.isScene===!0?H.overrideMaterial:null;for(let tt=0,wt=S.length;tt<wt;tt++){let Ft=S[tt],{object:Et,geometry:Nt,group:Wt}=Ft,Jt=Ft.material;Jt.allowOverride===!0&&Q!==null&&(Jt=Q),Et.layers.test(nt.layers)&&sc(Et,H,nt,Nt,Jt,Wt)}}function sc(S,H,nt,Q,tt,wt){J!==null&&tt.isNodeMaterial&&J.setObject(S,tt),S.onBeforeRender(C,H,nt,Q,tt,wt),S.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),tt.onBeforeRender(C,H,nt,Q,S,wt),tt.transparent===!0&&tt.side===Ve&&tt.forceSinglePass===!1?(tt.side=Ae,tt.needsUpdate=!0,C.renderBufferDirect(nt,H,Q,tt,S,wt),tt.side=ni,tt.needsUpdate=!0,C.renderBufferDirect(nt,H,Q,tt,S,wt),tt.side=Ve):C.renderBufferDirect(nt,H,Q,tt,S,wt),S.onAfterRender(C,H,nt,Q,tt,wt)}function rc(S){let H=0;for(let nt of S)nt.texture!==null&&H++;return H}function fs(S,H,nt){H.isScene!==!0&&(H=G);let Q=Gt.get(S),tt=b.state.lights,wt=b.state.shadowsArray,Ft=tt.state.version,Et=ft.getParameters(S,tt.state,wt,H,nt,b.state.lightProbeGridArray),Nt=ft.getProgramCacheKey(Et),Wt=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let Jt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=R.get(S.envMap||Q.environment,Jt),Q.envMapRotation=Q.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",ee),Wt=new Map,Q.programs=Wt,Q.programVariants=new Map);let ae=Wt.get(Nt);if(ae!==void 0){if(Q.currentProgram===ae&&Q.lightsStateVersion===Ft)return oc(S,Et),ae}else Et.uniforms=ft.getUniforms(S),J!==null&&S.isNodeMaterial&&J.build(S,nt,Et),S.onBeforeCompile(Et,C),ae=ft.acquireProgram(Et,Nt),Wt.set(Nt,ae),Q.uniforms=Et.uniforms;let Bt=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=ct.uniform),oc(S,Et),Q.needsLights=Au(S),Q.lightsStateVersion=Ft,Q.needsLights&&(Bt.ambientLightColor.value=tt.state.ambient,Bt.sunLights.value=tt.state.sun,Bt.sunLightShadows.value=tt.state.sunShadow,Bt.directionalLights.value=tt.state.directional,Bt.directionalLightShadows.value=tt.state.directionalShadow,Bt.spotLights.value=tt.state.spot,Bt.spotLightShadows.value=tt.state.spotShadow,Bt.rectAreaLights.value=tt.state.rectArea,Bt.ltc_1.value=tt.state.rectAreaLTC1,Bt.ltc_2.value=tt.state.rectAreaLTC2,Bt.pointLights.value=tt.state.point,Bt.pointLightShadows.value=tt.state.pointShadow,Bt.hemisphereLights.value=tt.state.hemi,Bt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Bt.sunShadowCascade.value=tt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=tt.state.spotLightMatrix,Bt.spotLightMap.value=tt.state.spotLightMap,Bt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=rc(b.state.lightProbeGridArray),Q.currentProgram=ae,Q.uniformsList=null,ae}function Su(S,H,nt,Q,tt){let wt=Gt.get(S),Ft=wt.currentProgram.id+","+Q+","+tt,Et=wt.programVariants.get(Ft);return Et===void 0?(Et=fs(S,H,nt),wt.programVariants.set(Ft,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=Q,wt.toneMapping=tt),Et}function ac(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=cs.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function oc(S,H){let nt=Gt.get(S);nt.outputColorSpace=H.outputColorSpace,nt.batching=H.batching,nt.batchingColor=H.batchingColor,nt.instancing=H.instancing,nt.instancingColor=H.instancingColor,nt.instancingMorph=H.instancingMorph,nt.skinning=H.skinning,nt.morphTargets=H.morphTargets,nt.morphNormals=H.morphNormals,nt.morphColors=H.morphColors,nt.morphTargetsCount=H.morphTargetsCount,nt.numClippingPlanes=H.numClippingPlanes,nt.numIntersection=H.numClipIntersection,nt.vertexAlphas=H.vertexAlphas,nt.vertexTangents=H.vertexTangents,nt.toneMapping=H.toneMapping}function bu(S,H,nt,Q,tt){H.isScene!==!0&&(H=G),qt.resetTextureUnits();let wt=H.fog,Ft=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,Et=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:oe.workingColorSpace,Nt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Wt=R.get(Q.envMap||Ft,Nt),Jt=Q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ae=!!nt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!nt.morphAttributes.position,re=!!nt.morphAttributes.normal,ve=!!nt.morphAttributes.color,fe=An;Q.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(fe=C.toneMapping);let de=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,De=de!==void 0?de.length:0,Ot=Gt.get(Q),ze=b.state.lights;if(O===!0&&(q===!0||S!==ot)){let ge=S===ot&&Q.id===V;ct.setState(Q,S,ge)}let he=!1,oi=!1;Q.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==ze.state.version||tt.isBatchedMesh&&Ot.batching===!1||!tt.isBatchedMesh&&Ot.batching===!0||tt.isBatchedMesh&&Ot.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Ot.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Ot.instancing===!1||!tt.isInstancedMesh&&Ot.instancing===!0||tt.isSkinnedMesh&&Ot.skinning===!1||!tt.isSkinnedMesh&&Ot.skinning===!0||tt.isInstancedMesh&&Ot.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ot.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ot.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ot.instancingMorph===!1&&tt.morphTexture!==null||Ot.envMap!==Wt||Q.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==ae||Ot.morphTargets!==Bt||Ot.morphNormals!==re||Ot.morphColors!==ve||Ot.morphTargetsCount!==De||Ot.numLightProbeGrids!==rc(b.state.lightProbeGridArray)?he=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==fe)&&(oi=!0):(he=!0,Ot.__version=Q.version);let Ne=Ot.currentProgram;(he===!0||oi===!0)&&(Ne=oi===!0?Su(Q,H,tt,Et,fe):fs(Q,H,tt),J&&Q.isNodeMaterial&&J.onUpdateProgram(Q,Ne,Ot));let mr=!1,Gn=!1,li=!1,le=Ne.getUniforms(),Re=Ot.uniforms;if(xt.useProgram(Ne.program)&&(mr=!0,Gn=!0,li=!0),Q.id!==V&&(V=Q.id,Gn=!0),mr||ot!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),le.setValue(F,"projectionMatrix",S.projectionMatrix),le.setValue(F,"viewMatrix",S.matrixWorldInverse);let Te=le.map.cameraPosition;Te!==void 0&&Te.setValue(F,rt.setFromMatrixPosition(S.matrixWorld)),se.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&le.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ot!==S&&(ot=S,Gn=!0,li=!0)}if(Ot.needsLights&&(ze.state.sunShadowMap.length>0&&le.setValue(F,"sunShadowMap",ze.state.sunShadowMap,qt),ze.state.directionalShadowMap.length>0&&le.setValue(F,"directionalShadowMap",ze.state.directionalShadowMap,qt),ze.state.spotShadowMap.length>0&&le.setValue(F,"spotShadowMap",ze.state.spotShadowMap,qt),ze.state.pointShadowMap.length>0&&le.setValue(F,"pointShadowMap",ze.state.pointShadowMap,qt)),tt.isSkinnedMesh){le.setOptional(F,tt,"bindMatrix"),le.setOptional(F,tt,"bindMatrixInverse");let ge=tt.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),le.setValue(F,"boneTexture",ge.boneTexture,qt))}tt.isBatchedMesh&&(le.setOptional(F,tt,"batchingTexture"),le.setValue(F,"batchingTexture",tt._matricesTexture,qt),le.setOptional(F,tt,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",tt._indirectTexture,qt),le.setOptional(F,tt,"batchingColorTexture"),tt._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",tt._colorsTexture,qt));let sn=nt.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&N.update(tt,nt,Ne),(Gn||Ot.receiveShadow!==tt.receiveShadow)&&(Ot.receiveShadow=tt.receiveShadow,le.setValue(F,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(Re.envMapIntensity.value=H.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=R0()),Gn){if(le.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ot.needsLights&&Tu(Re,li),wt&&Q.fog===!0&&bt.refreshFogUniforms(Re,wt),bt.refreshMaterialUniforms(Re,Q,w,kt,b.state.transmissionRenderTarget[S.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let ge=x,Te=0;for(let pn of b.state.lightProbeGridArray)pn.texture!==null&&(ge.textures[Te]=pn.texture,ge.min[Te]=pn.boundingBox.min,ge.max[Te]=pn.boundingBox.max,ge.resolution[Te]=pn.resolution,ge.intensity[Te]=pn.intensity,Te++);for(let pn in ge)ge[pn].length=Te;Re.probesSH.value=ge.textures,Re.probesMin.value=ge.min,Re.probesMax.value=ge.max,Re.probesResolution.value=ge.resolution,Re.probesIntensity.value=ge.intensity}cs.upload(F,ac(Ot),Re,qt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(cs.upload(F,ac(Ot),Re,qt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&le.setValue(F,"center",tt.center),le.setValue(F,"modelViewMatrix",tt.modelViewMatrix),le.setValue(F,"normalMatrix",tt.normalMatrix),le.setValue(F,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let ge=Q.uniformsGroups;for(let Te=0,pn=ge.length;Te<pn;Te++){let cc=ge[Te];Pt.update(cc,Ne),Pt.bind(cc,Ne)}}return Ne}function Tu(S,H){S.ambientLightColor.needsUpdate=H,S.sunLights.needsUpdate=H,S.sunLightShadows.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function Au(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,H,nt){let Q=Gt.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Gt.get(S.texture).__webglTexture=H,Gt.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:nt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,H){let nt=Gt.get(S);nt.__webglFramebuffer=H,nt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,nt=0){et=S,it=H,j=nt;let Q=null,tt=!1,wt=!1;if(S){let Et=Gt.get(S);if(Et.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,Et.__webglFramebuffer),gt.copy(S.viewport),Rt.copy(S.scissor),Ht=S.scissorTest,xt.viewport(gt),xt.scissor(Rt),xt.setScissorTest(Ht),V=-1;return}else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(Et.__hasExternalTextures)qt.rebindTextures(S,Gt.get(S.texture).__webglTexture,Gt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(Et.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(wt=!0);let Wt=Gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?Q=Wt[H][nt]:Q=Wt[H],tt=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?Q=Gt.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?Q=Wt[nt]:Q=Wt,gt.copy(S.viewport),Rt.copy(S.scissor),Ht=S.scissorTest}else gt.copy(k).multiplyScalar(w).round(),Rt.copy(ut).multiplyScalar(w).round(),Ht=ht;if(nt!==0&&(Q=D),xt.bindFramebuffer(F.FRAMEBUFFER,Q)&&xt.drawBuffers(S,Q),xt.viewport(gt),xt.scissor(Rt),xt.setScissorTest(Ht),tt){let Et=Gt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,nt)}else if(wt){let Et=H;for(let Nt=0;Nt<S.textures.length;Nt++){let Wt=Gt.get(S.textures[Nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Nt,Wt.__webglTexture,nt,Et)}}else if(S!==null&&nt!==0){let Et=Gt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,nt)}V=-1};function lc(S){let H=Gt.get(S);return(H.__readFormat!==S.format||H.__readType!==S.type)&&(H.__readFormat=S.format,H.__readType=S.type,H.__formatReadable=se.textureFormatReadable(S.format),H.__typeReadable=se.textureTypeReadable(S.type)),H}this.readRenderTargetPixels=function(S,H,nt,Q,tt,wt,Ft,Et=0){if(!(S&&S.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Wt=xt.getBoundFramebuffer(F.READ_FRAMEBUFFER);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Nt);try{let Jt=S.textures[Et],ae=Jt.format,Bt=Jt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let re=lc(Jt);if(re.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-Q&&nt>=0&&nt<=S.height-tt&&F.readPixels(H,nt,Q,tt,St.convert(ae),St.convert(Bt),wt)}finally{xt.bindFramebuffer(F.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(S,H,nt,Q,tt,wt,Ft,Et=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(H>=0&&H<=S.width-Q&&nt>=0&&nt<=S.height-tt){let Wt=xt.getBoundFramebuffer(F.READ_FRAMEBUFFER);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Nt);let Jt=S.textures[Et],ae=Jt.format,Bt=Jt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let re=lc(Jt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),F.readPixels(H,nt,Q,tt,St.convert(ae),St.convert(Bt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(F.READ_FRAMEBUFFER,Wt);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Eh(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ve),F.deleteSync(fe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,H=null,nt=0){let Q=Math.pow(2,-nt),tt=Math.floor(S.image.width*Q),wt=Math.floor(S.image.height*Q),Ft=H!==null?H.x:0,Et=H!==null?H.y:0;qt.setTexture2D(S,0),xt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,nt,0,0,Ft,Et,tt,wt),xt.unbindTexture()},this.copyTextureToTexture=function(S,H,nt=null,Q=null,tt=0,wt=0){let Ft,Et,Nt,Wt,Jt,ae,Bt,re,ve,fe=S.isCompressedTexture?S.mipmaps[wt]:S.image;if(nt!==null)Ft=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Nt=nt.isBox3?nt.max.z-nt.min.z:1,Wt=nt.min.x,Jt=nt.min.y,ae=nt.isBox3?nt.min.z:0;else{let le=Math.pow(2,-tt);Ft=Math.floor(S.width*le),Et=Math.floor(S.height*le),S.isDataArrayTexture?Nt=fe.depth:S.isData3DTexture?Nt=Math.floor(fe.depth*le):Nt=1,Wt=0,Jt=0,ae=0}Q!==null?(Bt=Q.x,re=Q.y,ve=Q.z):(Bt=0,re=0,ve=0);let de=St.convert(H.format),De=St.convert(H.type),Ot;H.isData3DTexture?(qt.setTexture3D(H,0),Ot=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(qt.setTexture2DArray(H,0),Ot=F.TEXTURE_2D_ARRAY):(qt.setTexture2D(H,0),Ot=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let ze=xt.getParameter(F.UNPACK_ROW_LENGTH),he=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),oi=xt.getParameter(F.UNPACK_SKIP_PIXELS),Ne=xt.getParameter(F.UNPACK_SKIP_ROWS),mr=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);let Gn=S.isDataArrayTexture||S.isData3DTexture,li=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){let le=Gt.get(S),Re=Gt.get(H),sn=Gt.get(le.__renderTarget),ge=Gt.get(Re.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,sn.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Te=0;Te<Nt;Te++)Gn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(S).__webglTexture,tt,ae+Te),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(H).__webglTexture,wt,ve+Te)),F.blitFramebuffer(Wt,Jt,Wt+Ft,Jt+Et,Bt,re,Bt+Ft,re+Et,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(tt!==0||S.isRenderTargetTexture||Gt.has(S)){let le=Gt.get(S),Re=Gt.get(H);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Z),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,K);for(let sn=0;sn<Nt;sn++)Gn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,le.__webglTexture,tt,ae+sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,le.__webglTexture,tt),li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.__webglTexture,wt,ve+sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,wt),tt!==0?F.blitFramebuffer(Wt,Jt,Wt+Ft,Jt+Et,Bt,re,Bt+Ft,re+Et,F.COLOR_BUFFER_BIT,F.NEAREST):li?F.copyTexSubImage3D(Ot,wt,Bt,re,ve+sn,Wt,Jt,Ft,Et):F.copyTexSubImage2D(Ot,wt,Bt,re,Wt,Jt,Ft,Et);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else li?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Ot,wt,Bt,re,ve,Ft,Et,Nt,de,De,fe.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ot,wt,Bt,re,ve,fe.width,fe.height,Nt,de,fe.data):F.texSubImage3D(Ot,wt,Bt,re,ve,Ft,Et,Nt,de,De,fe):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,Bt,re,Ft,Et,de,De,fe.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,Bt,re,fe.width,fe.height,de,fe.data):F.texSubImage2D(F.TEXTURE_2D,wt,Bt,re,Ft,Et,de,De,fe);xt.pixelStorei(F.UNPACK_ROW_LENGTH,ze),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,oi),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,mr),wt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&F.generateMipmap(Ot),xt.unbindTexture()},this.initRenderTarget=function(S){Gt.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){it=0,j=0,et=null,xt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var dr=Ce,xo=class i extends zn{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new Ys(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(w,U){if(w.nodeType!==1||(U=v(w,U),U.display==="none"))return;w.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let P=E(w),k=!1,ut=null;switch(w.nodeName){case"path":w.hasAttribute("d")&&(ut=s(w));break;case"rect":ut=l(w);break;case"polygon":ut=c(w);break;case"polyline":ut=h(w);break;case"circle":ut=d(w);break;case"ellipse":ut=u(w);break;case"line":ut=f(w);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":k=!0;break;case"use":let B=(w.getAttributeNS("http://www.w3.org/1999/xlink","href")||w.getAttribute("href")||"").substring(1),O=w.viewportElement.getElementById(B);O?n(O,U):console.warn("SVGLoader: 'use node' references non-existent node id: "+B);break;default:}if(ut){mu.test(U.fill)&&(U.fill=U.color),mu.test(U.stroke)&&(U.stroke=U.color),U.fill!==void 0&&U.fill!=="none"&&!U.fill.startsWith("url")&&ut.color.setStyle(U.fill,dr),M(ut,Mt),K.push(ut);let L=Object.assign({},U);L.strokeWidth=U.strokeWidth*D(Mt),ut.userData={node:w,style:L,transform:Mt.clone(),gradients:j}}let ht=w.childNodes;for(let L=0;L<ht.length;L++){let B=ht[L];k||B.nodeName!=="symbol"&&n(B,U)}P&&(et.pop(),et.length>0?Mt.copy(et[et.length-1]):Mt.identity())}function s(w){let U=new hn,P=new pt,k=new pt,ut=new pt,ht=!1,L=w.getAttribute("d");if(L===""||L==="none")return null;let B=L.match(/[a-df-z][^a-df-z]*/ig);for(let O=0,q=B.length;O<q;O++){let Y=B[O],rt=Y.charAt(0),dt=Y.slice(1).trim();ht===!0&&(rt!=="M"&&rt!=="m"&&rt!=="Z"&&rt!=="z"&&U.moveTo(ut.x,ut.y),ht=!1);let G;switch(rt){case"M":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=2)P.x=G[z+0],P.y=G[z+1],k.x=P.x,k.y=P.y,z===0?U.moveTo(P.x,P.y):U.lineTo(P.x,P.y),z===0&&ut.copy(P);break;case"H":G=p(dt);for(let z=0,mt=G.length;z<mt;z++)P.x=G[z],k.x=P.x,k.y=P.y,U.lineTo(P.x,P.y);break;case"V":G=p(dt);for(let z=0,mt=G.length;z<mt;z++)P.y=G[z],k.x=P.x,k.y=P.y,U.lineTo(P.x,P.y);break;case"L":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=2)P.x=G[z+0],P.y=G[z+1],k.x=P.x,k.y=P.y,U.lineTo(P.x,P.y);break;case"C":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=6)U.bezierCurveTo(G[z+0],G[z+1],G[z+2],G[z+3],G[z+4],G[z+5]),k.x=G[z+2],k.y=G[z+3],P.x=G[z+4],P.y=G[z+5];break;case"S":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=4)U.bezierCurveTo(m(P.x,k.x),m(P.y,k.y),G[z+0],G[z+1],G[z+2],G[z+3]),k.x=G[z+0],k.y=G[z+1],P.x=G[z+2],P.y=G[z+3];break;case"Q":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=4)U.quadraticCurveTo(G[z+0],G[z+1],G[z+2],G[z+3]),k.x=G[z+0],k.y=G[z+1],P.x=G[z+2],P.y=G[z+3];break;case"T":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=2){let F=m(P.x,k.x),jt=m(P.y,k.y);U.quadraticCurveTo(F,jt,G[z+0],G[z+1]),k.x=F,k.y=jt,P.x=G[z+0],P.y=G[z+1]}break;case"A":G=p(dt,[3,4],7);for(let z=0,mt=G.length;z<mt;z+=7){if(G[z+5]==P.x&&G[z+6]==P.y)continue;let F=P.clone();P.x=G[z+5],P.y=G[z+6],k.x=P.x,k.y=P.y,a(U,G[z],G[z+1],G[z+2],G[z+3],G[z+4],F,P)}break;case"m":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=2)P.x+=G[z+0],P.y+=G[z+1],k.x=P.x,k.y=P.y,z===0?U.moveTo(P.x,P.y):U.lineTo(P.x,P.y),z===0&&ut.copy(P);break;case"h":G=p(dt);for(let z=0,mt=G.length;z<mt;z++)P.x+=G[z],k.x=P.x,k.y=P.y,U.lineTo(P.x,P.y);break;case"v":G=p(dt);for(let z=0,mt=G.length;z<mt;z++)P.y+=G[z],k.x=P.x,k.y=P.y,U.lineTo(P.x,P.y);break;case"l":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=2)P.x+=G[z+0],P.y+=G[z+1],k.x=P.x,k.y=P.y,U.lineTo(P.x,P.y);break;case"c":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=6)U.bezierCurveTo(P.x+G[z+0],P.y+G[z+1],P.x+G[z+2],P.y+G[z+3],P.x+G[z+4],P.y+G[z+5]),k.x=P.x+G[z+2],k.y=P.y+G[z+3],P.x+=G[z+4],P.y+=G[z+5];break;case"s":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=4)U.bezierCurveTo(m(P.x,k.x),m(P.y,k.y),P.x+G[z+0],P.y+G[z+1],P.x+G[z+2],P.y+G[z+3]),k.x=P.x+G[z+0],k.y=P.y+G[z+1],P.x+=G[z+2],P.y+=G[z+3];break;case"q":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=4)U.quadraticCurveTo(P.x+G[z+0],P.y+G[z+1],P.x+G[z+2],P.y+G[z+3]),k.x=P.x+G[z+0],k.y=P.y+G[z+1],P.x+=G[z+2],P.y+=G[z+3];break;case"t":G=p(dt);for(let z=0,mt=G.length;z<mt;z+=2){let F=m(P.x,k.x),jt=m(P.y,k.y);U.quadraticCurveTo(F,jt,P.x+G[z+0],P.y+G[z+1]),k.x=F,k.y=jt,P.x=P.x+G[z+0],P.y=P.y+G[z+1]}break;case"a":G=p(dt,[3,4],7);for(let z=0,mt=G.length;z<mt;z+=7){if(G[z+5]==0&&G[z+6]==0)continue;let F=P.clone();P.x+=G[z+5],P.y+=G[z+6],k.x=P.x,k.y=P.y,a(U,G[z],G[z+1],G[z+2],G[z+3],G[z+4],F,P)}break;case"Z":case"z":U.currentPath.autoClose=!0,U.currentPath.curves.length>0&&(P.copy(ut),U.currentPath.currentPoint.copy(P),ht=!0);break;default:console.warn(Y)}}return U}function r(w){if(!(!w.sheet||!w.sheet.cssRules||!w.sheet.cssRules.length))for(let U=0;U<w.sheet.cssRules.length;U++){let P=w.sheet.cssRules[U];if(P.type!==1)continue;let k=P.selectorText.split(/,/gm).filter(Boolean).map(ht=>ht.trim()),ut={};for(let ht=0;ht<P.style.length;ht++){let L=P.style[ht];ut[L]=P.style.getPropertyValue(L)}for(let ht=0;ht<k.length;ht++)it.set(k[ht],Object.assign(it.get(k[ht])||{},ut))}}function a(w,U,P,k,ut,ht,L,B){if(U==0||P==0){w.lineTo(B.x,B.y);return}k=k*Math.PI/180,U=Math.abs(U),P=Math.abs(P);let O=(L.x-B.x)/2,q=(L.y-B.y)/2,Y=Math.cos(k)*O+Math.sin(k)*q,rt=-Math.sin(k)*O+Math.cos(k)*q,dt=U*U,G=P*P,z=Y*Y,mt=rt*rt,F=z/dt+mt/G;if(F>1){let $=Math.sqrt(F);U=$*U,P=$*P,dt=U*U,G=P*P}let jt=dt*mt+G*z,Kt=(dt*G-jt)/jt,se=Math.sqrt(Math.max(0,Kt));ut===ht&&(se=-se);let xt=se*U*rt/P,ce=-se*P*Y/U,Gt=Math.cos(k)*xt-Math.sin(k)*ce+(L.x+B.x)/2,qt=Math.sin(k)*xt+Math.cos(k)*ce+(L.y+B.y)/2,R=o(1,0,(Y-xt)/U,(rt-ce)/P),y=o((Y-xt)/U,(rt-ce)/P,(-Y-xt)/U,(-rt-ce)/P)%(Math.PI*2);w.currentPath.absellipse(Gt,qt,U,P,R,R+y,ht===0,k)}function o(w,U,P,k){let ut=w*P+U*k,ht=Math.sqrt(w*w+U*U)*Math.sqrt(P*P+k*k),L=Math.acos(Math.max(-1,Math.min(1,ut/ht)));return w*k-U*P<0&&(L=-L),L}function l(w){let U=x(w.getAttribute("x")||0),P=x(w.getAttribute("y")||0),k=x(w.getAttribute("width")),ut=x(w.getAttribute("height")),ht=Math.min(x(w.getAttribute("rx")||w.getAttribute("ry")||0),k/2),L=Math.min(x(w.getAttribute("ry")||w.getAttribute("rx")||0),ut/2);if(k<=0||ut<=0)return null;let B=1-.551915024494,O=new hn;return O.moveTo(U+ht,P),O.lineTo(U+k-ht,P),(ht!==0||L!==0)&&O.bezierCurveTo(U+k-ht*B,P,U+k,P+L*B,U+k,P+L),O.lineTo(U+k,P+ut-L),(ht!==0||L!==0)&&O.bezierCurveTo(U+k,P+ut-L*B,U+k-ht*B,P+ut,U+k-ht,P+ut),O.lineTo(U+ht,P+ut),(ht!==0||L!==0)&&O.bezierCurveTo(U+ht*B,P+ut,U,P+ut-L*B,U,P+ut-L),O.lineTo(U,P+L),(ht!==0||L!==0)&&O.bezierCurveTo(U,P+L*B,U+ht*B,P,U+ht,P),O}function c(w){function U(ht,L,B){let O=x(L),q=x(B);ut===0?k.moveTo(O,q):k.lineTo(O,q),ut++}let P=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,k=new hn,ut=0;return w.getAttribute("points").replace(P,U),k.currentPath.autoClose=!0,k}function h(w){function U(ht,L,B){let O=x(L),q=x(B);ut===0?k.moveTo(O,q):k.lineTo(O,q),ut++}let P=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,k=new hn,ut=0;return w.getAttribute("points").replace(P,U),k.currentPath.autoClose=!1,k}function d(w){let U=x(w.getAttribute("cx")||0),P=x(w.getAttribute("cy")||0),k=x(w.getAttribute("r")||0);if(k===0)return null;let ut=new bn;ut.absarc(U,P,k,0,Math.PI*2);let ht=new hn;return ht.subPaths.push(ut),ht}function u(w){let U=x(w.getAttribute("cx")||0),P=x(w.getAttribute("cy")||0),k=x(w.getAttribute("rx")||0),ut=x(w.getAttribute("ry")||0);if(k===0||ut===0)return null;let ht=new bn;ht.absellipse(U,P,k,ut,0,Math.PI*2);let L=new hn;return L.subPaths.push(ht),L}function f(w){let U=x(w.getAttribute("x1")||0),P=x(w.getAttribute("y1")||0),k=x(w.getAttribute("x2")||0),ut=x(w.getAttribute("y2")||0),ht=new hn;return ht.moveTo(U,P),ht.lineTo(k,ut),ht.currentPath.autoClose=!1,ht}function _(w){let U="http://www.w3.org/1999/xlink",P=w.querySelectorAll("linearGradient, radialGradient"),k=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ut=new Map;for(let L of P){let B=L.getAttribute("id");if(!B)continue;let O={type:L.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},q=L.getAttributeNS(U,"href")||L.getAttribute("href")||"";q.startsWith("#")&&(O.href=q.substring(1));for(let rt of k)L.hasAttribute(rt)&&(O.attrs[rt]=L.getAttribute(rt));let Y=L.querySelectorAll("stop");if(Y.length>0){O.stops=[];for(let rt of Y){let dt=rt.getAttribute("stop-color");!dt&&rt.style&&(dt=rt.style["stop-color"]),dt||(dt="#000");let G=rt.getAttribute("stop-opacity");(G===null||G==="")&&rt.style&&(G=rt.style["stop-opacity"]),G=G===null||G===""||G===void 0?1:Math.max(0,Math.min(1,parseFloat(G)));let z=rt.getAttribute("offset")||"0",mt=Math.max(0,Math.min(1,parseFloat(z)/(z.trim().endsWith("%")?100:1)));O.stops.push({offset:mt,color:dt,opacity:G})}}ut.set(B,O)}function ht(L,B){let O=ut.get(L);if(!O||B.has(L))return O;if(B.add(L),O.href&&ut.has(O.href)){let q=ht(O.href,B);if(q){O.stops||(O.stops=q.stops);for(let Y in q.attrs)Y in O.attrs||(O.attrs[Y]=q.attrs[Y])}}return O}for(let L of ut.keys())ht(L,new Set);for(let[L,B]of ut){let rt=function(dt){return typeof dt!="string"?0:dt.endsWith("%")?parseFloat(dt)/100:x(dt)},O=B.attrs,q=O.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Y={type:B.type,gradientUnits:q,spreadMethod:O.spreadMethod==="reflect"||O.spreadMethod==="repeat"?O.spreadMethod:"pad",gradientTransform:null,stops:(B.stops||[]).slice().sort((dt,G)=>dt.offset-G.offset)};if(O.gradientTransform&&(Y.gradientTransform=new Vt,g(O.gradientTransform,Y.gradientTransform)),B.type==="linearGradient")Y.x1=O.x1!==void 0?rt(O.x1):0,Y.y1=O.y1!==void 0?rt(O.y1):0,Y.x2=O.x2!==void 0?rt(O.x2):q==="objectBoundingBox"?1:0,Y.y2=O.y2!==void 0?rt(O.y2):0;else{let dt=q==="objectBoundingBox"?.5:0,G=q==="objectBoundingBox"?.5:0;Y.cx=O.cx!==void 0?rt(O.cx):dt,Y.cy=O.cy!==void 0?rt(O.cy):dt,Y.r=O.r!==void 0?rt(O.r):G,Y.fx=O.fx!==void 0?rt(O.fx):Y.cx,Y.fy=O.fy!==void 0?rt(O.fy):Y.cy}j[L]=Y}}function v(w,U){U=Object.assign({},U);let P={};if(w.hasAttribute("class")){let L=w.getAttribute("class").split(/\s/).filter(Boolean).map(B=>B.trim());for(let B=0;B<L.length;B++)P=Object.assign(P,it.get("."+L[B]))}w.hasAttribute("id")&&(P=Object.assign(P,it.get("#"+w.getAttribute("id"))));function k(L,B,O){O===void 0&&(O=function(Y){return Y}),w.hasAttribute(L)&&(U[B]=O(w.getAttribute(L))),P[L]&&(U[B]=O(P[L])),w.style&&w.style[L]!==""&&(U[B]=O(w.style[L]))}function ut(L){return Math.max(0,Math.min(1,x(L)))}function ht(L){return Math.max(0,x(L))}return k("color","color"),k("fill","fill"),k("fill-opacity","fillOpacity",ut),k("fill-rule","fillRule"),k("opacity","opacity",ut),k("stroke","stroke"),k("stroke-opacity","strokeOpacity",ut),k("stroke-width","strokeWidth",ht),k("stroke-linejoin","strokeLineJoin"),k("stroke-linecap","strokeLineCap"),k("stroke-miterlimit","strokeMiterLimit",ht),k("visibility","visibility"),k("display","display"),U}function m(w,U){return w-(U-w)}function p(w,U,P){if(typeof w!="string")throw new TypeError("Invalid input: "+typeof w);let k={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ut=0,ht=1,L=2,B=3,O=ut,q=!0,Y="",rt="",dt=[];function G(jt,Kt,se){let xt=new SyntaxError('Unexpected character "'+jt+'" at index '+Kt+".");throw xt.partial=se,xt}function z(){Y!==""&&(rt===""?dt.push(Number(Y)):dt.push(Number(Y)*Math.pow(10,Number(rt)))),Y="",rt=""}let mt,F=w.length;for(let jt=0;jt<F;jt++){if(mt=w[jt],Array.isArray(U)&&U.includes(dt.length%P)&&k.FLAGS.test(mt)){O=ht,Y=mt,z();continue}if(O===ut){if(k.WHITESPACE.test(mt))continue;if(k.DIGIT.test(mt)||k.SIGN.test(mt)){O=ht,Y=mt;continue}if(k.POINT.test(mt)){O=L,Y=mt;continue}k.COMMA.test(mt)&&(q&&G(mt,jt,dt),q=!0)}if(O===ht){if(k.DIGIT.test(mt)){Y+=mt;continue}if(k.POINT.test(mt)){Y+=mt,O=L;continue}if(k.EXP.test(mt)){O=B;continue}k.SIGN.test(mt)&&Y.length===1&&k.SIGN.test(Y[0])&&G(mt,jt,dt)}if(O===L){if(k.DIGIT.test(mt)){Y+=mt;continue}if(k.EXP.test(mt)){O=B;continue}k.POINT.test(mt)&&Y[Y.length-1]==="."&&G(mt,jt,dt)}if(O===B){if(k.DIGIT.test(mt)){rt+=mt;continue}if(k.SIGN.test(mt)){if(rt===""){rt+=mt;continue}rt.length===1&&k.SIGN.test(rt)&&G(mt,jt,dt)}}k.WHITESPACE.test(mt)?(z(),O=ut,q=!1):k.COMMA.test(mt)?(z(),O=ut,q=!0):k.SIGN.test(mt)?(z(),O=ht,Y=mt):k.POINT.test(mt)?(z(),O=L,Y=mt):G(mt,jt,dt)}return z(),dt}let T=["mm","cm","in","pt","pc","px"],A={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function x(w){let U="px";if(typeof w=="string"||w instanceof String)for(let k=0,ut=T.length;k<ut;k++){let ht=T[k];if(w.endsWith(ht)){U=ht,w=w.substring(0,w.length-ht.length);break}}let P;return U==="px"&&e.defaultUnit!=="px"?P=A.in[e.defaultUnit]/e.defaultDPI:(P=A[U][e.defaultUnit],P<0&&(P=A[U].in*e.defaultDPI)),P*parseFloat(w)}function E(w){if(!(w.hasAttribute("transform")||w.nodeName==="use"&&(w.hasAttribute("x")||w.hasAttribute("y"))))return null;let U=b(w);return et.length>0&&U.premultiply(et[et.length-1]),Mt.copy(U),et.push(U),U}function b(w){let U=new Vt;if(w.nodeName==="use"&&(w.hasAttribute("x")||w.hasAttribute("y"))){let P=x(w.getAttribute("x")||0),k=x(w.getAttribute("y")||0);U.makeTranslation(P,k)}return w.hasAttribute("transform")&&g(w.getAttribute("transform"),U),U}function g(w,U){let P=V,k=w.split(")");for(let ut=k.length-1;ut>=0;ut--){let ht=k[ut].trim();if(ht==="")continue;let L=ht.indexOf("("),B=ht.length;if(L>0&&L<B){let O=ht.slice(ut>0&&ht[0]===","?1:0,L).trim(),q=p(ht.slice(L+1));switch(P.identity(),O){case"translate":if(q.length>=1){let Y=q[0],rt=0;q.length>=2&&(rt=q[1]),P.makeTranslation(Y,rt)}break;case"rotate":if(q.length>=1){let Y=0,rt=0,dt=0;Y=q[0]*Math.PI/180,q.length>=3&&(rt=q[1],dt=q[2]),ot.makeTranslation(-rt,-dt),gt.makeRotation(Y),Rt.multiplyMatrices(gt,ot),ot.makeTranslation(rt,dt),P.multiplyMatrices(ot,Rt)}break;case"scale":if(q.length>=1){let Y=q[0],rt=Y;q.length>=2&&(rt=q[1]),P.makeScale(Y,rt)}break;case"skewX":q.length===1&&P.set(1,Math.tan(q[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":q.length===1&&P.set(1,0,0,Math.tan(q[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":q.length===6&&P.set(q[0],q[2],q[4],q[1],q[3],q[5],0,0,1);break}U.premultiply(P)}}return U}function M(w,U){function P(L){st.set(L.x,L.y,1).applyMatrix3(U),L.set(st.x,st.y)}function k(L){let B=L.xRadius,O=L.yRadius,q=Math.cos(L.aRotation),Y=Math.sin(L.aRotation),rt=new X(B*q,B*Y,0),dt=new X(-O*Y,O*q,0),G=rt.applyMatrix3(U),z=dt.applyMatrix3(U),mt=V.set(G.x,z.x,0,G.y,z.y,0,0,0,1),F=ot.copy(mt).invert(),se=gt.copy(F).transpose().multiply(F).elements,xt=Z(se[0],se[1],se[4]),ce=Math.sqrt(xt.rt1),Gt=Math.sqrt(xt.rt2);if(L.xRadius=1/ce,L.yRadius=1/Gt,L.aRotation=Math.atan2(xt.sn,xt.cs),!((L.aEndAngle-L.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let R=ot.set(ce,0,0,0,Gt,0,0,0,1),y=gt.set(xt.cs,xt.sn,0,-xt.sn,xt.cs,0,0,0,1),$=R.multiply(y).multiply(mt),_t=ft=>{let{x:bt,y:Tt}=new X(Math.cos(ft),Math.sin(ft),0).applyMatrix3($);return Math.atan2(Tt,bt)};L.aStartAngle=_t(L.aStartAngle),L.aEndAngle=_t(L.aEndAngle),I(U)&&(L.aClockwise=!L.aClockwise)}}function ut(L){let B=W(U),O=J(U);L.xRadius*=B,L.yRadius*=O;let q=B>Number.EPSILON?Math.atan2(U.elements[1],U.elements[0]):Math.atan2(-U.elements[3],U.elements[4]);L.aRotation+=q,I(U)&&(L.aStartAngle*=-1,L.aEndAngle*=-1,L.aClockwise=!L.aClockwise)}let ht=w.subPaths;for(let L=0,B=ht.length;L<B;L++){let q=ht[L].curves;for(let Y=0;Y<q.length;Y++){let rt=q[Y];rt.isLineCurve?(P(rt.v1),P(rt.v2)):rt.isCubicBezierCurve?(P(rt.v0),P(rt.v1),P(rt.v2),P(rt.v3)):rt.isQuadraticBezierCurve?(P(rt.v0),P(rt.v1),P(rt.v2)):rt.isEllipseCurve&&(Ht.set(rt.aX,rt.aY),P(Ht),rt.aX=Ht.x,rt.aY=Ht.y,C(U)?k(rt):ut(rt))}}}function I(w){let U=w.elements;return U[0]*U[4]-U[1]*U[3]<0}function C(w){let U=w.elements,P=U[0]*U[3]+U[1]*U[4];if(P===0)return!1;let k=W(w),ut=J(w);return Math.abs(P/(k*ut))>Number.EPSILON}function W(w){let U=w.elements;return Math.sqrt(U[0]*U[0]+U[1]*U[1])}function J(w){let U=w.elements;return Math.sqrt(U[3]*U[3]+U[4]*U[4])}function D(w){let U=w.elements,P=U[0]*U[4]-U[1]*U[3];return Math.sqrt(Math.abs(P))}function Z(w,U,P){let k,ut,ht,L,B,O=w+P,q=w-P,Y=Math.sqrt(q*q+4*U*U);return O>0?(k=.5*(O+Y),B=1/k,ut=w*B*P-U*B*U):O<0?ut=.5*(O-Y):(k=.5*Y,ut=-.5*Y),q>0?ht=q+Y:ht=q-Y,Math.abs(ht)>2*Math.abs(U)?(B=-2*U/ht,L=1/Math.sqrt(1+B*B),ht=B*L):Math.abs(U)===0?(ht=1,L=0):(B=-.5*ht/U,ht=1/Math.sqrt(1+B*B),L=B*ht),q>0&&(B=ht,ht=-L,L=B),{rt1:k,rt2:ut,cs:ht,sn:L}}let K=[],it=new Map,j=Object.create(null),et=[],V=new Vt,ot=new Vt,gt=new Vt,Rt=new Vt,Ht=new pt,st=new X,Mt=new Vt,Dt=new DOMParser().parseFromString(t,"image/svg+xml");return _(Dt),Dt.querySelectorAll("style").forEach(r),n(Dt.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:K,gradients:j,xml:Dt.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=gu.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=C0(o,t)}let a=new tn({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:Ve,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(gu.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new tn({color:new $t().setStyle(e.stroke,dr),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:Ve,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let l=new Me;return l.setAttribute("position",new Qt(r,3)),l.setAttribute("normal",new Qt(a,3)),l.setAttribute("uv",new Qt(o,2)),l}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,l){let c=new pt,h=new pt,d=new pt,u=new pt,f=new pt,_=new pt,v=new pt,m=new pt,p=new pt,T=new pt,A=new pt,x=new pt,E=new pt,b=new pt,g=new pt,M=new pt,I=new pt;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=L(t),(t.length===1||t.length===2&&t[0].distanceTo(t[1])<s)&&(e.strokeLineCap==="round"||e.strokeLineCap==="square")&&(t=[t[0],new pt(t[0].x+s,t[0].y)]);let W=t.length;if(W<2)return 0;let J=t[0].equals(t[W-1]),D,Z=t[0],K,it=e.strokeWidth/2,j=1/(W-1),et=0,V,ot,gt,Rt,Ht=!1,st=0,Mt=l*3,Dt=l*2;kt(t[0],t[1],c).multiplyScalar(it),m.copy(t[0]).sub(c),p.copy(t[0]).add(c),T.copy(m),A.copy(p);for(let B=1;B<W;B++){D=t[B],B===W-1?J?K=t[1]:K=void 0:K=t[B+1];let O=c;if(kt(Z,D,O),d.copy(O).multiplyScalar(it),x.copy(D).sub(d),E.copy(D).add(d),V=et+j,ot=!1,K!==void 0){kt(D,K,h),d.copy(h).multiplyScalar(it),b.copy(D).sub(d),g.copy(D).add(d),gt=!0,d.subVectors(K,Z),O.dot(d)<0&&(gt=!1),B===1&&(Ht=gt),d.subVectors(K,D),d.normalize();let q=Math.abs(O.dot(d));if(q>Number.EPSILON){let Y=it/q;d.multiplyScalar(-Y),u.subVectors(D,Z),f.copy(u).setLength(Y).add(d),M.copy(f).negate();let rt=f.length(),dt=u.length();u.divideScalar(dt),_.subVectors(K,D);let G=_.length();if(_.divideScalar(G),-u.dot(M)<dt&&_.dot(M)<G&&(ot=!0),I.copy(f).add(D),M.add(D),ot){let z=gt?p:m,mt=(I.x-z.x)*(M.y-z.y)-(I.y-z.y)*(M.x-z.x);(gt&&mt<0||!gt&&mt>0)&&M.copy(z)}switch(Rt=!1,ot?gt?(g.copy(M),E.copy(M)):(b.copy(M),x.copy(M)):P(),e.strokeLineJoin){case"bevel":k(gt,ot,V);break;case"round":ut(gt,ot),gt?U(D,x,b,V,0):U(D,g,E,V,1);break;default:let z=it*e.strokeMiterLimit/rt;if(z<1)if(e.strokeLineJoin!=="miter-clip"){k(gt,ot,V);break}else ut(gt,ot),gt?(_.subVectors(I,x).multiplyScalar(z).add(x),v.subVectors(I,b).multiplyScalar(z).add(b),w(x,V,0),w(_,V,0),w(D,V,.5),w(D,V,.5),w(_,V,0),w(v,V,0),w(D,V,.5),w(v,V,0),w(b,V,0)):(_.subVectors(I,E).multiplyScalar(z).add(E),v.subVectors(I,g).multiplyScalar(z).add(g),w(E,V,1),w(D,V,.5),w(_,V,1),w(D,V,.5),w(v,V,1),w(_,V,1),w(D,V,.5),w(g,V,1),w(v,V,1));else ot?(gt?(w(p,et,1),w(m,et,0),w(I,V,0),w(p,et,1),w(I,V,0),w(M,V,1)):(w(p,et,1),w(m,et,0),w(I,V,1),w(m,et,0),w(M,V,0),w(I,V,1)),gt?b.copy(I):g.copy(I)):gt?(w(x,V,0),w(I,V,0),w(D,V,.5),w(D,V,.5),w(I,V,0),w(b,V,0)):(w(E,V,1),w(D,V,.5),w(I,V,1),w(D,V,.5),w(g,V,1),w(I,V,1)),Rt=!0;break}}else P()}else P();!J&&B===W-1&&ht(t[0],T,A,gt,!0,et),et=V,Z=D,m.copy(b),p.copy(g)}if(!J)ht(D,x,E,gt,!1,V);else if(ot&&r){let B=I,O=M;Ht!==gt&&(B=M,O=I),gt?(Rt||Ht)&&(O.toArray(r,0),O.toArray(r,9),Rt&&B.toArray(r,3)):(Rt||!Ht)&&(O.toArray(r,3),O.toArray(r,9),Rt&&B.toArray(r,0))}if(r){let B=[new pt,new pt,new pt],O=l*3;for(let q=O;q<Mt;q+=9)B[0].set(r[q],r[q+1]),B[1].set(r[q+3],r[q+4]),B[2].set(r[q+6],r[q+7]),_n.area(B)<0&&(r[q+3]=B[0].x,r[q+4]=B[0].y)}return st;function kt(B,O,q){return q.subVectors(O,B),q.set(-q.y,q.x).normalize()}function w(B,O,q){r&&(r[Mt]=B.x,r[Mt+1]=B.y,r[Mt+2]=0,a&&(a[Mt]=0,a[Mt+1]=0,a[Mt+2]=1),Mt+=3,o&&(o[Dt]=O,o[Dt+1]=q,Dt+=2)),st+=3}function U(B,O,q,Y,rt){c.copy(O).sub(B).normalize(),h.copy(q).sub(B).normalize();let dt=Math.PI,G=c.dot(h);Math.abs(G)<1&&(dt=Math.abs(Math.acos(G))),dt/=n,d.copy(O);for(let z=0,mt=n-1;z<mt;z++)u.copy(d).rotateAround(B,dt),w(d,Y,rt),w(u,Y,rt),w(B,Y,.5),d.copy(u);w(d,Y,rt),w(q,Y,rt),w(B,Y,.5)}function P(){w(p,et,1),w(m,et,0),w(x,V,0),w(p,et,1),w(x,V,0),w(E,V,1)}function k(B,O,q){O?B?(w(p,et,1),w(m,et,0),w(x,V,0),w(p,et,1),w(x,V,0),w(M,V,1),w(x,q,0),w(b,q,0),w(M,q,.5)):(w(p,et,1),w(m,et,0),w(E,V,1),w(m,et,0),w(M,V,0),w(E,V,1),w(E,q,1),w(M,q,0),w(g,q,1)):B?(w(x,q,0),w(b,q,0),w(D,q,.5)):(w(E,q,1),w(D,q,.5),w(g,q,1))}function ut(B,O){O&&(B?(w(p,et,1),w(m,et,0),w(x,V,0),w(p,et,1),w(x,V,0),w(M,V,1),w(x,et,0),w(D,V,.5),w(M,V,1),w(D,V,.5),w(b,et,0),w(M,V,1)):(w(p,et,1),w(m,et,0),w(E,V,1),w(m,et,0),w(M,V,0),w(E,V,1),w(E,et,1),w(M,V,0),w(D,V,.5),w(D,V,.5),w(M,V,0),w(g,et,1)))}function ht(B,O,q,Y,rt,dt){switch(e.strokeLineCap){case"round":rt?U(B,q,O,dt,.5):U(B,O,q,dt,.5);break;case"square":if(rt)c.subVectors(O,B),h.set(c.y,-c.x),d.addVectors(c,h).add(B),u.subVectors(h,c).add(B),Y?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(q,B),h.set(c.y,-c.x),d.addVectors(c,h).add(B),u.subVectors(h,c).add(B);let G=r.length;Y?(d.toArray(r,G-3),u.toArray(r,G-6),u.toArray(r,G-12)):(u.toArray(r,G-6),d.toArray(r,G-3),u.toArray(r,G-12))}break;default:break}}function L(B){let O=!1;for(let Y=1,rt=B.length-1;Y<rt;Y++)if(B[Y].distanceTo(B[Y+1])<s){O=!0;break}if(!O)return B;let q=[];q.push(B[0]);for(let Y=1,rt=B.length-1;Y<rt;Y++)B[Y].distanceTo(B[Y+1])>=s&&q.push(B[Y]);return q.push(B[B.length-1]),q}}},mu=/^\s*currentcolor\s*$/i,gu=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function C0(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=P0(t,n),r===null))return null;function a(d,u,f){f.set(d,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=e,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,e,0);_u(u,i.stops),d.fillStyle=u,d.fillRect(0,0,e,1);let f=new X,_=new X;a(i.x1,i.y1,f),a(i.x2,i.y2,_);let v=_.x-f.x,m=_.y-f.y,p=v*v+m*m||1e-20,T=v/p,A=m/p,x=-(T*f.x+A*f.y);l=new Vt().set(T,A,x,0,0,.5,0,0,1)}else{let{cx:d,cy:u,fx:f,fy:_,r:v}=i;if(v<=0)return null;o.width=e,o.height=e;let m=o.getContext("2d"),p=d-v,T=u-v,A=2*v,x=e/A;m.setTransform(x,0,0,x,-p*x,-T*x);let E=m.createRadialGradient(f,_,0,d,u,v);_u(E,i.stops),m.fillStyle=E,m.fillRect(p,T,A,A);let b=n?n.clone():new Vt;if(s&&b.multiply(new Vt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&b.multiply(i.gradientTransform),b.determinant()===0)return null;l=new Vt().set(1/A,0,-p/A,0,1/A,-T/A,0,0,1).multiply(b.invert())}let c=new $n(o);c.colorSpace=dr,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?Xi:i.spreadMethod==="repeat"?Wi:Ke;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=Le),c}function P0(i,t){let e=t?t.clone().invert():null,n=new pt,s=new is;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function _u(i,t){let e=new $t;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,dr);let r=/rgb\(([^)]+)\)/.exec(e.getStyle(dr));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Wy=new xo;var xu=(i,t,e,n={})=>{let s=new xi(i,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:4,curveSegments:10,...n});return s.translate(0,0,-t/2),s},fr=i=>new vi({metalness:0,roughness:.28,clearcoat:1,clearcoatRoughness:.08,specularIntensity:.4,...i}),Kl=i=>{i=Math.min(Math.max(i,0),1);let t=1.5;return 1+(t+1)*(i-1)**3+t*(i-1)**2},Ql=i=>1-(1-Math.min(Math.max(i,0),1))**3;function yu({meiaL:i,meiaA:t,estudio:e,ambiente:n=.75,sol:s=2,monta:r}){let a=document.getElementById("e3dc");if(!a)return;let o=window.__e3dparado,l=new hs({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!o}),c=new Yn,h=new Pe(30,1,50,8e3),d=new Yn;d.add(new ke(new yi(50,24,16),new tn({color:e.fundo,side:Ae})));let u=(g,M,I,C,W,J,D)=>{let Z=new ke(new Sn(C,W,.5),new tn({color:new $t(J).multiplyScalar(D)}));Z.position.set(g,M,I),Z.lookAt(0,0,0),d.add(Z)},[f,_,v]=e.cores;u(0,34,14,46,8,16777215,7),u(-34,6,18,4,46,f,6),u(36,2,12,3.5,44,_,6),u(-12,-34,16,40,8,v,3),u(18,16,-34,22,22,_,3),u(-22,10,-32,20,20,f,3),u(9,12,40,2.5,16,16777215,3),c.environment=new ri(l).fromScene(d,.025).texture,c.environmentIntensity=n;let m=new Mi(16777215,s);m.position.set(-300,500,700),c.add(m);let p=new cn;c.add(p);let T=r(p,c,m),A=()=>{let g=innerWidth,M=innerHeight;l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.setSize(g,M,!1),h.aspect=g/M;let I=Math.tan(Math.PI/12),C=Math.max(.6,(M-110)/M),W=Math.max(t/(I*C*.94),i/(I*h.aspect*.93));h.position.set(0,0,W+60),h.updateProjectionMatrix(),p.position.y=(1-C)*I*W*.4};addEventListener("resize",A),A();let x=g=>{T(g),c.environmentRotation.y=g*.5,l.render(c,h)};if(o){window.__passo=g=>{x(g)},x(0),window.__e3dok&&window.__e3dok();return}let E=0,b=0;l.setAnimationLoop(g=>{if(E++<2){x(0);return}b||(b=g,window.__e3dok&&window.__e3dok()),x((g-b)/1e3*1.12)}),window.__e3dfim=()=>{l.setAnimationLoop(null),removeEventListener("resize",A),l.dispose(),l.forceContextLoss()}}var vu="data:image/webp;base64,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";yu({meiaL:350,meiaA:350,estudio:{fundo:10467016,cores:[16777215,16777215,14217424]},ambiente:.6,sol:1.5,monta(i){let t=new Ie.TextureLoader().load(vu);t.colorSpace=Ie.SRGBColorSpace,t.anisotropy=16;let e=t,n=new Ie.Group;i.add(n);let s=new Ie.MeshPhysicalMaterial({color:16777215,map:t,bumpMap:e,bumpScale:5,roughness:.35,clearcoat:.8,clearcoatRoughness:.12,specularIntensity:.4,emissive:16777215,emissiveMap:t,emissiveIntensity:.32}),r=fr({color:2331450,roughness:.22,emissive:809500,emissiveIntensity:.25}),a=fr({color:1796832,roughness:.22,emissive:999311,emissiveIntensity:.25}),o=fr({color:16777215,emissive:16777215,emissiveIntensity:.1}),l=292;[0,1].forEach(A=>{let x=new Ie.Mesh(new Ie.CircleGeometry(l,96),s);x.position.z=A?-20:20,x.rotation.y=A?Math.PI:0,n.add(x)});let c=new Ie.Mesh(new Ie.CylinderGeometry(l+6,l+6,38,96,1,!0),o);c.rotation.x=Math.PI/2,n.add(c);let h=new Ie.Mesh(new Ie.TorusGeometry(l+8,19,24,128),r);h.scale.z=1.6,n.add(h);let d=new Ie.Mesh(new Ie.TorusGeometry(l+32,7,16,128),a);n.add(d);let u=new Ie.Shape;for(let A=0;A<10;A++){let x=A/10*Math.PI*2+Math.PI/2,E=A%2?12:26;u[A?"lineTo":"moveTo"](Math.cos(x)*E,Math.sin(x)*E)}u.closePath();let f=xu(u,8,4),_=new Ie.SphereGeometry(15,24,18),v=[16763176,1796832,16744368,3124805,16749360].map(A=>fr({color:A,emissive:A,emissiveIntensity:.22})),m=[],p=5,T=()=>(p=p*16807%2147483647)/2147483647;for(let A=0;A<26;A++){let x=new Ie.Mesh(A%2?_:f,v[A%5]),E=A/26*Math.PI*2+T()*.2;x.userData={u:E,d:400+T()*190,z:-160+T()*220,s:T()*6,k:.75+T()*.7},i.add(x),m.push(x)}return A=>{let x=Kl((A-.1)/1.1);n.scale.setScalar(Math.max(.001,x)),n.position.y=(1-Ql((A-.1)/1))*420+Math.sin(A*1.3)*6,n.rotation.y=(1-Ql((A-.1)/2.1))*-Math.PI*4+Math.sin(Math.max(0,A-2)*1.4)*.28,n.rotation.x=Math.sin(A)*.05,m.forEach((E,b)=>{let g=E.userData,M=Kl((A-.7-b*.03)/.8),I=g.d*(.35+.65*M),C=g.u+A*.12;E.position.set(Math.cos(C)*I,Math.sin(C)*I*1.25+Math.sin(A*2+g.s)*10,g.z),E.scale.setScalar(Math.max(.001,M*g.k)),E.rotation.set(Math.sin(A+g.s)*.4,A*1.2+g.s,0)})}}});})();
