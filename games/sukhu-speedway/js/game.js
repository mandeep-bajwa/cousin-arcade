/* Sukhu Speedway. Includes three.js (MIT), see three.LICENSE.txt */
(()=>{var Uf=0,yu=1,Ff=2;var Xs=1,zf=2,$r=3,Li=0,sn=1,ce=2,Yi=0,gs=1,Dn=2,_u=3,bu=4,Of=5;var qs=100,Bf=101,kf=102,Hf=103,Gf=104,Vf=200,Wf=201,Xf=202,qf=203,Mu=204,Su=205,Yf=206,Zf=207,$f=208,Jf=209,Kf=210,jf=211,Qf=212,tp=213,ep=214,Nl=0,Ul=1,Fl=2,Pr=3,zl=4,Ol=5,Bl=6,kl=7,uc=0,np=1,ip=2,Di=0,fo=1,po=2,mo=3,Zi=4,go=5,xo=6,vo=7;var wu=300,$i=301,xs=302,yo=303,_o=304,Ir=1e3,Ai=1001,Hl=1002,Oe=1003,dc=1004;var Eu=1005;var pn=1006,sp=1007;var Ys=1008;var Nn=1009,Tu=1010,Au=1011,Jr=1012,fc=1013,mi=1014,Rn=1015,rn=1016,pc=1017,mc=1018,Zs=1020,Ru=35902,Cu=35899,Pu=1021,Iu=1022,gi=1023,Ri=1026,Ni=1027,gc=1028,xc=1029,vs=1030,vc=1031;var yc=1033,bo=33776,Mo=33777,So=33778,wo=33779,_c=35840,bc=35841,Mc=35842,Sc=35843,wc=36196,Ec=37492,Tc=37496,Ac=37488,Rc=37489,Eo=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,Fc=37814,zc=37815,Oc=37816,Bc=37817,kc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,To=36285,$c=36286;var Ra=2300,Gl=2301,Ll=2302,ru=2303,au=2400,ou=2401,lu=2402;var rp=3200;var Ao=0,ap=1,Ji="",nn="srgb",Ca="srgb-linear",Pa="linear",ue="srgb";var Dl=7680;var op=519,lp=512,cp=513,hp=514,Lu=515,up=516,dp=517,Du=518,Nu=519,Uu=35044,Fu=35048;var zu="300 es",Kn=2e3,Lr=2001;function Jm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Km.Float16Array=Float16Array);function jm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fp(){let s=Ia("canvas");return s.style.display="block",s}var $d={},Dr=null;function La(...s){let t="THREE."+s.shift();Dr?Dr("log",t,...s):console.log(t,...s)}function pp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=pp(s);let t="THREE."+s.shift();if(Dr)Dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ot(...s){s=pp(s);let t="THREE."+s.shift();if(Dr)Dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function jn(...s){let t=s.join(" ");t in $d||($d[t]=!0,Gt(...s))}function mp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gp={[Nl]:Nl,[Fl]:Bl,[zl]:zl,[Pr]:Ol,[Ul]:Ul,[Bl]:Fl,[kl]:kl,[Ol]:Pr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ih=Math.PI/180,Da=180/Math.PI;function ys(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Qm(s,t){return(s%t+t)%t}function Lh(s,t,e){return(1-e)*s+e*t}function Jc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Kc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function vp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var st=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],p=r[a+3];if(u!==p||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*p;m<0&&(d=-d,f=-f,x=-x,p=-p,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+p*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+p*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new U,Jd=new cn,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],p=i[0],m=i[3],g=i[6],v=i[1],S=i[4],M=i[7],E=i[2],b=i[5],_=i[8];return r[0]=a*p+o*v+l*E,r[3]=a*m+o*S+l*b,r[6]=a*g+o*M+l*_,r[1]=c*p+h*v+u*E,r[4]=c*m+h*S+u*b,r[7]=c*g+h*M+u*_,r[2]=d*p+f*v+x*E,r[5]=d*m+f*S+x*b,r[8]=d*g+f*M+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=u*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new qt,Kd=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let s={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ji?Pa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ca]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:Kd,fromXYZ:jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Kd,fromXYZ:jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}var ie=t0();function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hr,Vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=Ia("canvas")),hr.width=t.width,hr.height=t.height;let i=hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Uh(i[a].image)):r.push(Uh(i[a]))}else r=Uh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var n0=0,Fh=new U,An=class s extends Ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=pn,a=Ys,o=gi,l=Nn,c=s.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ys(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=wu;An.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,E=(g+1)/2,b=(h+d)/4,_=(u+p)/4,w=(x+m)/4;return S>M&&S>E?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=_/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-p)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,x,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,p,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,p=c*u;e[0]=d+p*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),os.crossVectors(n,Bn),os.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),os.crossVectors(n,Bn)),os.normalize(),Qo.crossVectors(Bn,os),i[0]=os.x,i[4]=Qo.x,i[8]=Bn.x,i[1]=os.y,i[5]=Qo.y,i[9]=Bn.y,i[2]=os.z,i[6]=Qo.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],p=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],E=n[15],b=i[0],_=i[4],w=i[8],T=i[12],A=i[1],P=i[5],D=i[9],I=i[13],F=i[2],B=i[6],q=i[10],V=i[14],Q=i[3],Y=i[7],tt=i[11],bt=i[15];return r[0]=a*b+o*A+l*F+c*Q,r[4]=a*_+o*P+l*B+c*Y,r[8]=a*w+o*D+l*q+c*tt,r[12]=a*T+o*I+l*V+c*bt,r[1]=h*b+u*A+d*F+f*Q,r[5]=h*_+u*P+d*B+f*Y,r[9]=h*w+u*D+d*q+f*tt,r[13]=h*T+u*I+d*V+f*bt,r[2]=x*b+p*A+m*F+g*Q,r[6]=x*_+p*P+m*B+g*Y,r[10]=x*w+p*D+m*q+g*tt,r[14]=x*T+p*I+m*V+g*bt,r[3]=v*b+S*A+M*F+E*Q,r[7]=v*_+S*P+M*B+E*Y,r[11]=v*w+S*D+M*q+E*tt,r[15]=v*T+S*I+M*V+E*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],p=t[7],m=t[11],g=t[15],v=l*f-c*d,S=o*f-c*u,M=o*d-l*u,E=a*f-c*h,b=a*d-l*h,_=a*u-o*h;return e*(p*v-m*S+g*M)-n*(x*v-m*E+g*b)+i*(x*S-p*E+g*_)-r*(x*M-p*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],p=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*l-i*a,M=e*c-r*a,E=n*l-i*o,b=n*c-r*o,_=i*c-r*l,w=h*p-u*x,T=h*m-d*x,A=h*g-f*x,P=u*m-d*p,D=u*g-f*p,I=d*g-f*m,F=v*I-S*D+M*P+E*A-b*T+_*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*I-l*D+c*P)*B,t[1]=(i*D-n*I-r*P)*B,t[2]=(p*_-m*b+g*E)*B,t[3]=(d*b-u*_-f*E)*B,t[4]=(l*A-a*I-c*T)*B,t[5]=(e*I-i*A+r*T)*B,t[6]=(m*M-x*_-g*S)*B,t[7]=(h*_-d*M+f*S)*B,t[8]=(a*D-o*A+c*w)*B,t[9]=(n*A-e*D-r*w)*B,t[10]=(x*b-p*M+g*v)*B,t[11]=(u*M-h*b-f*v)*B,t[12]=(o*T-a*P-l*w)*B,t[13]=(e*P-n*T+i*w)*B,t[14]=(p*S-x*E-m*v)*B,t[15]=(h*E-u*S+d*v)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,p=a*h,m=a*u,g=o*u,v=l*c,S=l*h,M=l*u,E=n.x,b=n.y,_=n.z;return i[0]=(1-(p+g))*E,i[1]=(f+M)*E,i[2]=(x-S)*E,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(d+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(x+S)*_,i[9]=(m-v)*_,i[10]=(1-(d+p))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ur.set(i[0],i[1],i[2]).length(),o=ur.set(i[4],i[5],i[6]).length(),l=ur.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),x,p;if(l)x=r/(a-r),p=a*r/(a-r);else if(o===Kn)x=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Lr)x=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),x,p;if(l)x=1/(a-r),p=a/(a-r);else if(o===Kn)x=-2/(a-r),p=-(a+r)/(a-r);else if(o===Lr)x=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new U,ai=new re,i0=new U(0,0,0),s0=new U(1,1,1),os=new U,Qo=new U,Bn=new U,Qd=new re,tf=new cn,_n=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,ef=new U,dr=new cn,zi=new re,tl=new U,ga=new U,a0=new U,o0=new cn,nf=new U(1,0,0),sf=new U(0,1,0),rf=new U(0,0,1),af={type:"added"},l0={type:"removed"},fr={type:"childadded",child:null},zh={type:"childremoved",child:null},Oh=!0,Bh=!0,Je=class s extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new _n,n=new cn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Oh,this.matrixWorldAutoUpdate=Bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(sf,t)}rotateZ(t){return this.rotateOnAxis(rf,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(sf,t)}translateZ(t){return this.translateOnAxis(rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(ga,tl,this.up):zi.lookAt(tl,ga,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),dr.setFromRotationMatrix(zi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),fr.child=t,this.dispatchEvent(fr),fr.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bh=t}};Je.DEFAULT_UP=new U(0,1,0);var Xt=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),g=this._getHandJoint(c,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function kh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Qm(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kh(a,r,t+1/3),this.g=kh(a,r,t),this.b=kh(a,r,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ie.workingToColorSpace(yn.copy(this),t),Math.round(Qt(yn.r*255,0,255))*65536+Math.round(Qt(yn.g*255,0,255))*256+Math.round(Qt(yn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,r=yn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=nn){ie.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Ds),oi.s===0&&(oi.h=Ds.h),Ds.s===0&&(Ds.h=oi.h);let n=Lh(oi.h,Ds.h,e),i=Lh(oi.s,Ds.s,e),r=Lh(oi.l,Ds.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Mt;Mt.NAMES=yp;var Fa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},za=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ui=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new U,Oi=new U,Hh=new U,Bi=new U,pr=new U,mr=new U,of=new U,Gh=new U,Vh=new U,Wh=new U,Xh=new ye,qh=new ye,Yh=new ye,Fr=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),li.subVectors(t,e),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){li.subVectors(i,e),Oi.subVectors(n,e),Hh.subVectors(t,e);let a=li.dot(li),o=li.dot(Oi),l=li.dot(Hh),c=Oi.dot(Oi),h=Oi.dot(Hh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,n),Yh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(t,e,n,i){return li.subVectors(n,e),Oi.subVectors(t,e),li.cross(Oi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),li.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;pr.subVectors(i,n),mr.subVectors(r,n),Gh.subVectors(t,n);let l=pr.dot(Gh),c=mr.dot(Gh);if(l<=0&&c<=0)return e.copy(n);Vh.subVectors(t,i);let h=pr.dot(Vh),u=mr.dot(Vh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(pr,a);Wh.subVectors(t,r);let f=pr.dot(Wh),x=mr.dot(Wh);if(x>=0&&f<=x)return e.copy(r);let p=f*c-l*x;if(p<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(mr,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return of.subVectors(r,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(of,o);let g=1/(m+p+d);return a=p*g,o=d*g,e.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),nl.subVectors(this.max,xa),gr.subVectors(t.a,xa),xr.subVectors(t.b,xa),vr.subVectors(t.c,xa),!Zh(h0,gr,xr,vr,nl)))return!1;ls.subVectors(xr,gr),cs.subVectors(vr,xr),Ns.subVectors(gr,vr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ns.z,Ns.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ns.z,0,-Ns.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ns.y,Ns.x,0];return Zh(e,gr,xr,vr,nl)?(il.crossVectors(ls,cs),e=[il.x,il.y,il.z],Zh(e,gr,xr,vr,nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new U,new U,new U,new U,new U,new U,new U,new U],ci=new U,el=new Pi,gr=new U,xr=new U,vr=new U,ls=new U,cs=new U,Ns=new U,xa=new U,nl=new U,il=new U,Us=new U,h0=[1,0,0,0,1,0,0,0,1];function Zh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Us.fromArray(s,r);let o=i.x*Math.abs(Us.x)+i.y*Math.abs(Us.y)+i.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new U,sl=new st,u0=0,Ne=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.array)}};var zr=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=new Pi,va=new U,$h=new U,Vi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add($h)),this.expandByPoint(va.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},f0=0,Jn=new re,Jh=new Je,yr=new U,kn=new Pi,ya=new Pi,Ei=new U,rl=new U,al=new U,ae=class s extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jm(t)?Or:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,kn.min),al.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(al)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(rl.addVectors(kn.min,ya.min),al.addVectors(kn.max,ya.max),kn.expandByPoint(rl),kn.expandByPoint(al)):(kn.expandByPoint(ya.min),kn.expandByPoint(ya.max))}kn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ei.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ei.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(t,c),Ei.add(yr)),i=Math.max(i,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new U,l[T]=new U;let h=new U,u=new U,d=new U,f=new st,x=new st,p=new st,m=new U,g=new U;function v(T,A,P){c[T]=c[A]=c[P]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,P),u.sub(h),d.sub(h),x.sub(f),p.sub(f);let D=1/(x.x*p.y-p.x*x.y);isFinite(D)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(D),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(D),o[T].add(m),o[A].add(m),o[P].add(m),l[T].add(g),l[A].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,A=S.length;T<A;++T){let P=S[T],D=P.start,I=P.count;for(let F=D,B=Math.min(t.count,D+I);F<B;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new U,E=new U,b=new U,_=new U;function w(T){b.fromBufferAttribute(i,T),_.copy(b);let A=o[T];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,A);let D=E.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,D)}for(let T=0,A=n.count;T<A;++T)c[T]&&w(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),p=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ei.fromBufferAttribute(t,e),Ei.normalize(),t.setXYZ(e,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new Ne(d,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ys()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Tn=new U,Br=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Kc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.data.array)}},Kh=new U,p0=new U,m0=new qt,hi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Kh.subVectors(n,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Kh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),i=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g0=0,di=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=gs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Su,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,_a=new U,br=new U,Mr=new U,Sr=new st,ba=new st,_p=new re,ol=new U,Ma=new U,ll=new U,cf=new st,jh=new st,hf=new st,kr=class extends Je{constructor(t=new Os){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oa(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Br(n,3,0,!1)),_r.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),_p.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Mr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;cl(ol.set(-.5,-.5,0),Mr,a,br,i,r),cl(Ma.set(.5,-.5,0),Mr,a,br,i,r),cl(ll.set(.5,.5,0),Mr,a,br,i,r),cf.set(0,0),jh.set(1,0),hf.set(1,1);let o=t.ray.intersectTriangle(ol,Ma,ll,!1,_a);if(o===null&&(cl(Ma.set(-.5,.5,0),Mr,a,br,i,r),jh.set(0,1),o=t.ray.intersectTriangle(ol,ll,Ma,!1,_a),o===null))return;let l=t.ray.origin.distanceTo(_a);l<t.near||l>t.far||e.push({distance:l,point:_a.clone(),uv:Fr.getInterpolation(_a,ol,Ma,ll,cf,jh,hf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function cl(s,t,e,n,i,r){Sr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ba.x=r*Sr.x-i*Sr.y,ba.y=i*Sr.x+r*Sr.y):ba.copy(Sr),s.copy(t),s.x+=ba.x,s.y+=ba.y,s.applyMatrix4(_p)}var Hi=new U,Qh=new U,hl=new U,ul=new U,Ba=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qh.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ul.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hl),o=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let p=1/h;u*=p,d*=p,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qh).addScaledVector(hl,d),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,p=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),E=Math.abs(c),b=Math.abs(h),_,w,T,A,P,D,I,F,B,q,V,Q;if(M>=E&&M>=b?(T=l,D=u,B=x,Q=g,l>=0?(_=c,w=h,A=d,P=f,I=p,F=m,q=v,V=S):(_=h,w=c,A=f,P=d,I=m,F=p,q=S,V=v)):E>=b?(T=c,D=d,B=p,Q=v,c>=0?(_=h,w=l,A=f,P=u,I=m,F=x,q=S,V=g):(_=l,w=h,A=u,P=f,I=x,F=m,q=g,V=S)):(T=h,D=f,B=m,Q=S,h>=0?(_=l,w=c,A=u,P=d,I=x,F=p,q=g,V=v):(_=c,w=l,A=d,P=u,I=p,F=x,q=v,V=g)),T===0)return null;let Y=_/T,tt=w/T,bt=1/T,Tt=A-Y*D,se=P-tt*D,K=I-Y*B,vt=F-tt*B,Ct=q-Y*Q,Ft=V-tt*Q,yt=Ct*vt-Ft*K,$t=Tt*Ft-se*Ct,qe=K*se-vt*Tt;if(i){if(yt<0||$t<0||qe<0)return null}else if((yt<0||$t<0||qe<0)&&(yt>0||$t>0||qe>0))return null;let Bt=yt+$t+qe;if(Bt===0)return null;let ge=bt*(yt*D+$t*B+qe*Q);return(Bt>0?ge<0:ge>0)?null:this.at(ge/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uf=new re,Fs=new Ba,dl=new Vi,df=new U,fl=new U,pl=new U,ml=new U,ff=new U,pf=new U,mf=new U,gl=new st,xl=new st,vl=new st,tu=new ye,yl=new ye,gf=new U,_l=new U,Lt=class extends Je{constructor(t=new ae,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){yl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(tu.fromBufferAttribute(a[c],e),o?yl.addScaledVector(tu,u):yl.addScaledVector(tu.sub(n),u))}n.add(yl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(dl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(dl,df)===null||Fs.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(uf.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(uf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,p=d.length;x<p;x++){let m=d[x],g=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=S;M<E;M+=3){let b=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);i=bl(this,g,t,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let m=x,g=p;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=bl(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,p=d.length;x<p;x++){let m=d[x],g=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=S;M<E;M+=3){let b=M,_=M+1,w=M+2;i=bl(this,g,t,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=x,g=p;m<g;m+=3){let v=m,S=m+1,M=m+2;i=bl(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function x0(s,t,e,n,i,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Li,o),l===null)return null;_l.copy(o),_l.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(_l);return c<e.near||c>e.far?null:{distance:c,point:_l.clone(),object:s}}function bl(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,fl),s.getVertexAttribute("position",l,pl),s.getVertexAttribute("position",c,ml);let h=x0(s,t,e,n,fl,pl,ml,gf);if(h){let u=new U;Fr.getBarycoord(gf,fl,pl,ml,u),i&&(s.getVertexAttribute("uv",o,gl),s.getVertexAttribute("uv",l,xl),s.getVertexAttribute("uv",c,vl),h.uv=new st().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z)),r&&(s.getVertexAttribute("uv1",o,gl),s.getVertexAttribute("uv1",l,xl),s.getVertexAttribute("uv1",c,vl),h.uv1=new st().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z)),a&&(s.getVertexAttribute("normal",o,ff),s.getVertexAttribute("normal",l,pf),s.getVertexAttribute("normal",c,mf),h.normal=new U().addScaledVector(ff,u.x).addScaledVector(pf,u.y).addScaledVector(mf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Fr.getNormal(fl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var Bs=class extends An{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Oe,h=Oe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=class extends Ne{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new re,xf=new re,Ml=[],vf=new Pi,v0=new re,Sa=new Lt,wa=new Vi,Pn=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),vf.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),wa.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),t.ray.intersectsSphere(wa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wr),xf.multiplyMatrices(n,wr),Sa.matrixWorld=xf,Sa.raycast(t,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(i*this.count),i,this.count,gc,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new Vi,y0=new st(.5,.5),Sl=new U,ds=class{constructor(t=new hi,e=new hi,n=new hi,i=new hi,r=new hi,a=new hi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],p=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-a,f-h,g-x,E-v).normalize(),i[1].setComponents(c+a,f+h,g+x,E+v).normalize(),i[2].setComponents(c+o,f+u,g+p,E+S).normalize(),i[3].setComponents(c-o,f-u,g-p,E-S).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,g-m,E-M).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-M).normalize(),e===Kn)i[5].setComponents(c+l,f+d,g+m,E+M).normalize();else if(e===Lr)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=y0.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sl.x=i.normal.x>0?t.max.x:t.min.x,Sl.y=i.normal.y>0?t.max.y:t.min.y,Sl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new re,ql=class s{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ds),n[i].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ds),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Hr=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_f=new re,cu=new Ba,wl=new Vi,El=new U,ka=class extends Je{constructor(t=new ae,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(i),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;_f.copy(i).invert(),cu.copy(t.ray).applyMatrix4(_f);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,p=f;x<p;x++){let m=c.getX(x);El.fromBufferAttribute(u,m),bf(El,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,p=f;x<p;x++)El.fromBufferAttribute(u,x),bf(El,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bf(s,t,e,n,i,r,a){let o=cu.distanceSqToPoint(s);if(o<e){let l=new U;cu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ha=class extends An{constructor(t=[],e=$i,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends An{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends An{constructor(t,e,n=mi,i,r,a,o=Oe,l=Oe,c,h=Ri,u=1){if(h!==Ri&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Xi{constructor(t,e=mi,n=$i,i,r,a=Oe,o=Oe,l,c=Ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class s extends ae{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function x(p,m,g,v,S,M,E,b,_,w,T){let A=M/_,P=E/w,D=M/2,I=E/2,F=b/2,B=_+1,q=w+1,V=0,Q=0,Y=new U;for(let tt=0;tt<q;tt++){let bt=tt*P-I;for(let Tt=0;Tt<B;Tt++){let se=Tt*A-D;Y[p]=se*v,Y[m]=bt*S,Y[g]=F,c.push(Y.x,Y.y,Y.z),Y[p]=0,Y[m]=0,Y[g]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Tt/_),u.push(1-tt/w),V+=1}}for(let tt=0;tt<w;tt++)for(let bt=0;bt<_;bt++){let Tt=d+bt+B*tt,se=d+bt+B*(tt+1),K=d+(bt+1)+B*(tt+1),vt=d+(bt+1)+B*tt;l.push(Tt,se,vt),l.push(se,K,vt),Q+=6}o.addGroup(f,Q,T),f+=Q,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wa=class s extends ae{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,p=i+1,m=new U,g=new U;for(let v=0;v<=x;v++){let S=0,M=0,E=0,b=0;if(v<=n){let T=v/n,A=T*Math.PI/2;M=-h-t*Math.cos(A),E=t*Math.sin(A),b=-t*Math.cos(A),S=T*u}else if(v<=n+r){let T=(v-n)/r;M=-h+T*e,E=t,b=0,S=u+T*d}else{let T=(v-n-r)/n,A=T*Math.PI/2;M=h+t*Math.sin(A),E=t*Math.cos(A),b=t*Math.sin(A),S=u+d+T*u}let _=Math.max(0,Math.min(1,S/f)),w=0;v===0?w=-.5/i:v===x&&(w=.5/i);for(let T=0;T<=i;T++){let A=T/i,P=A*Math.PI*2,D=Math.sin(P),I=Math.cos(P);g.x=-E*I,g.y=M,g.z=E*D,o.push(g.x,g.y,g.z),m.set(-E*I,b,E*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,_)}if(v>0){let T=(v-1)*p;for(let A=0;A<i;A++){let P=T+A,D=T+A+1,I=v*p+A,F=v*p+A+1;a.push(P,D,I),a.push(D,F,I)}}}this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ks=class s extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ln=class s extends ae{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,p=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function v(){let M=new U,E=new U,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let T=[],A=w/r,P=A*(e-t)+t;for(let D=0;D<=i;D++){let I=D/i,F=I*l+o,B=Math.sin(F),q=Math.cos(F);E.x=P*B,E.y=-A*n+m,E.z=P*q,u.push(E.x,E.y,E.z),M.set(B,_,q).normalize(),d.push(M.x,M.y,M.z),f.push(I,1-A),T.push(x++)}p.push(T)}for(let w=0;w<i;w++)for(let T=0;T<r;T++){let A=p[T][w],P=p[T+1][w],D=p[T+1][w+1],I=p[T][w+1];(t>0||T!==0)&&(h.push(A,P,I),b+=3),(e>0||T!==r-1)&&(h.push(P,D,I),b+=3)}c.addGroup(g,b,0),g+=b}function S(M){let E=x,b=new st,_=new U,w=0,T=M===!0?t:e,A=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),x++;let P=x;for(let D=0;D<=i;D++){let F=D/i*l+o,B=Math.cos(F),q=Math.sin(F);_.x=T*q,_.y=m*A,_.z=T*B,u.push(_.x,_.y,_.z),d.push(0,A,0),b.x=B*.5+.5,b.y=q*.5*A+.5,f.push(b.x,b.y),x++}for(let D=0;D<i;D++){let I=E+D,F=P+D;M===!0?h.push(F,F+1,I):h.push(F+1,F,I),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class s extends Ln{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yl=class s extends ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new U,M=new U,E=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],M),f(e[b+2],E),l(S,M,E,v)}function l(v,S,M,E){let b=E+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let T=v.clone().lerp(M,w/b),A=S.clone().lerp(M,w/b),P=b-w;for(let D=0;D<=P;D++)D===0&&w===b?_[w][D]=T:_[w][D]=T.clone().lerp(A,D/P)}for(let w=0;w<b;w++)for(let T=0;T<2*(b-w)-1;T++){let A=Math.floor(T/2);T%2===0?(d(_[w][A+1]),d(_[w+1][A]),d(_[w][A])):(d(_[w][A+1]),d(_[w+1][A+1]),d(_[w+1][A]))}}function c(v){let S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(M,1-E)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],E=a[v+4],b=Math.max(S,M,E),_=Math.min(S,M,E);b>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){let v=new U,S=new U,M=new U,E=new U,b=new st,_=new st,w=new st;for(let T=0,A=0;T<r.length;T+=9,A+=6){v.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),b.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),E.copy(v).add(S).add(M).divideScalar(3);let P=m(E);p(b,A+0,v,P),p(_,A+2,S,P),p(w,A+4,M,P)}}function p(v,S,M,E){E<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new st:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new re;for(let f=0;f<=t;f++){let x=f/t;i[f]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Hn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zl=class extends Gr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Mf=new U,Sf=new U,eu=new Ou,nu=new Ou,iu=new Ou,Vr=class extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Sf.subVectors(i[0],i[1]).add(i[0]),c=Sf);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Mf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Mf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);p<1e-4&&(p=1),x<1e-4&&(x=p),m<1e-4&&(m=p),eu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,p,m),nu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,p,m),iu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,p,m)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),iu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(eu.calc(l),nu.calc(l),iu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function _0(s,t){let e=1-s;return e*e*t}function b0(s,t){return 2*(1-s)*s*t}function M0(s,t){return s*s*t}function Ta(s,t,e,n){return _0(s,t)+b0(s,e)+M0(s,n)}function S0(s,t){let e=1-s;return e*e*e*t}function w0(s,t){let e=1-s;return 3*e*e*s*t}function E0(s,t){return 3*(1-s)*s*s*t}function T0(s,t){return s*s*s*t}function Aa(s,t,e,n,i){return S0(s,t)+w0(s,e)+E0(s,n)+T0(s,i)}var qa=class extends Hn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Aa(t,i.x,r.x,a.x,o.x),Aa(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends Hn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Aa(t,i.x,r.x,a.x,o.x),Aa(t,i.y,r.y,a.y,o.y),Aa(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Hn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends Hn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Hn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ta(t,i.x,r.x,a.x),Ta(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Hn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ta(t,i.x,r.x,a.x),Ta(t,i.y,r.y,a.y),Ta(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(wf(o,l.x,c.x,h.x,u.x),wf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},hu=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:Vr,CubicBezierCurve:qa,CubicBezierCurve3:$l,EllipseCurve:Gr,LineCurve:Ya,LineCurve3:Jl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:$a,SplineCurve:Ja}),Kl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new hu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ka=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Za(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new qa(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Gr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wr=class extends Ka{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ka().fromJSON(i))}return this}};function A0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=bp(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=L0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],x=s[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ja(r,a,e,o,l,c,0),a}function bp(s,t,e,n,i){let r;if(i===V0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ef(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ef(a/n|0,s[a],s[a+1],r);return r&&Xr(r,r.next)&&(to(r),r=r.next),r}function Hs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||ze(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ja(s,t,e,n,i,r,a){if(!s)return;!a&&r&&z0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?C0(s,n,i,r):R0(s)){t.push(l.i,s.i,c.i),to(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=P0(Hs(s),t),ja(s,t,e,n,i,r,2)):a===2&&I0(s,t,e,n,i,r):ja(Hs(s),t,e,n,i,r,1);break}}}function R0(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Ea(i,o,r,l,a,c,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function C0(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ze(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),p=Math.max(o,l,c),m=Math.max(h,u,d),g=uu(f,x,t,e,n),v=uu(p,m,t,e,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=f&&S.x<=p&&S.y>=x&&S.y<=m&&S!==i&&S!==a&&Ea(o,h,l,u,c,d,S.x,S.y)&&ze(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=p&&M.y>=x&&M.y<=m&&M!==i&&M!==a&&Ea(o,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=p&&S.y>=x&&S.y<=m&&S!==i&&S!==a&&Ea(o,h,l,u,c,d,S.x,S.y)&&ze(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=p&&M.y>=x&&M.y<=m&&M!==i&&M!==a&&Ea(o,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function P0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Xr(n,i)&&Sp(n,e,e.next,i)&&Qa(n,i)&&Qa(i,n)&&(t.push(n.i,e.i,i.i),to(e),to(e.next),e=s=i),e=e.next}while(e!==s);return Hs(e)}function I0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&k0(a,o)){let l=wp(a,o);a=Hs(a,a.next),l=Hs(l,l.next),ja(a,t,e,n,i,r,0),ja(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function L0(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=bp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(B0(c))}i.sort(D0);for(let r=0;r<i.length;r++)e=N0(i[r],e);return e}function D0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function N0(s,t){let e=U0(s,t);if(!e)return t;let n=wp(e,s);return Hs(n,n.next),Hs(e,e.next)}function U0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Xr(s,e))return e;do{if(Xr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Qa(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&F0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function F0(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function z0(s,t,e,n){let i=s;do i.z===0&&(i.z=uu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,O0(i)}function O0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function uu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function B0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mp(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Ea(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Mp(s,t,e,n,i,r,a,o)}function k0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!H0(s,t)&&(Qa(s,t)&&Qa(t,s)&&G0(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Xr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xr(s,t){return s.x===t.x&&s.y===t.y}function Sp(s,t,e,n){let i=Al(ze(s,t,e)),r=Al(ze(s,t,n)),a=Al(ze(e,n,s)),o=Al(ze(e,n,t));return!!(i!==r&&a!==o||i===0&&Tl(s,e,t)||r===0&&Tl(s,n,t)||a===0&&Tl(e,s,n)||o===0&&Tl(e,t,n))}function Tl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Al(s){return s>0?1:s<0?-1:0}function H0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Sp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Qa(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function G0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function wp(s,t){let e=du(s.i,s.x,s.y),n=du(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ef(s,t,e,n){let i=du(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function to(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function du(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var fu=class{static triangulate(t,e,n=2){return A0(t,e,n)}},Cr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Tf(t),Af(n,t);let a=t.length;e.forEach(Tf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Af(n,e[l]);let o=fu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Af(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var eo=class s extends Yl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},no=class s extends ae{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,d=new st,f=new U,x=new U,p=new U,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(x)}for(let v=0;v<=e;v++){let S=n+v*h*i,M=Math.sin(S),E=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*E,a.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),o.push(d.x,d.y);let _=l[3*b+0]*M,w=l[3*b+1],T=l[3*b+0]*E;c.push(_,w,T)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,E=M,b=M+t.length,_=M+t.length+1,w=M+1;r.push(E,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ke=class s extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],p=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let S=0;S<c;S++){let M=S*u-r;x.push(M,-v,0),p.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),b=v+1+c*g;f.push(S,M,b),f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ii=class s extends ae{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new U,x=new st;for(let p=0;p<=i;p++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let p=0;p<i;p++){let m=p*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,M=v+n+1,E=v+n+2,b=v+1;o.push(S,M,b),o.push(M,E,b)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},io=class s extends ae{constructor(t=new Wr([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(i,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;Cr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=x.length;m<g;m++){let v=x[m];Cr.isClockWise(v)===!0&&(x[m]=v.reverse())}let p=Cr.triangulateShape(f,x);for(let m=0,g=x.length;m<g;m++){let v=x[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=p.length;m<g;m++){let v=p[m],S=v[0]+u,M=v[1]+u,E=v[2]+u;n.push(S,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return W0(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function W0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Gn=class s extends ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],x=[],p=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let T=w/e,A=i+T*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),x.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),m.push(T+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],E=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(S,M,b),(g!==n-1||l<Math.PI)&&f.push(M,E,b)}this.setIndex(f),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class s extends ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new U,f=new U,x=new U;for(let p=0;p<=n;p++){let m=a+p/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/i),u.push(p/n)}}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let g=(i+1)*p+m-1,v=(i+1)*(p-1)+m-1,S=(i+1)*(p-1)+m,M=(i+1)*p+m;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var so=class s extends ae{constructor(t=new $a(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new st,h=new U,u=[],d=[],f=[],x=[];p(),this.setIndex(x),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function p(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let M=a.normals[S],E=a.binormals[S];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,w=Math.sin(_),T=-Math.cos(_);l.x=T*M.x+w*E.x,l.y=T*M.y+w*E.y,l.z=T*M.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){let E=(i+1)*(S-1)+(M-1),b=(i+1)*S+(M-1),_=(i+1)*S+M,w=(i+1)*(S-1)+M;x.push(E,b,w),x.push(b,_,w)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)c.x=S/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new hu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function $s(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Rf(i))i.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Rf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function bn(s){let t={};for(let e=0;e<s.length;e++){let n=$s(s[e]);for(let i in n)t[i]=n[i]}return t}function Rf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function X0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Ki={clone:$s,merge:bn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qr=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},de=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pi=class extends de{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ro=class extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jl=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Rl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var fs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends fs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ou:r=t,o=2*e-n;break;case lu:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:a=t,l=2*n-e;break;case lu:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),p=x*x,m=p*x,g=-d*m+2*d*p-d*x,v=(1+d)*m+(-1.5-2*d)*p+(-.5+d)*x+1,S=(-1-f)*m+(1.5+f)*p+.5*x,M=f*m-f*p;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+S*a[l+E]+M*a[u+E];return r}},ec=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},nc=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends fs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(i-e),p=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let p=a[c+x],m=a[l+x],g=f*d+x*2,v=u[g],S=u[g+1],M=t*d+x*2,E=h[M],b=h[M+1],_=$0(n,e,v,E,i);r[x]=Ep(_,p,S,b,m)}return r}};function Ep(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Z0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function $0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Ep(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Z0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Rl(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break;case ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Rl(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Rl(this.settings)&&(Pf(this.settings.inTangents,t),Pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&jm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let p=e[u+x];if(p!==e[d+x]||p!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Rl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Cf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Pf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Gl;var ps=class extends Vn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ra;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};sc.prototype.ValueTypeName="color";var rc=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};rc.prototype.ValueTypeName="number";var ac=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Vn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ra;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};oc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oo=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},su=new re,If=new U,Lf=new U,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;If.setFromMatrixPosition(t.matrixWorld),e.position.copy(If),Lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(su,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cl=new U,Pl=new cn,Ti=new U,lo=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cl,Pl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Cl,Pl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},hs=new U,Df=new st,Nf=new st,$e=class extends lo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Df,Nf),e.subVectors(Nf,Df)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ih*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pu=class extends Yr{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Da*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},co=class extends Gs{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},mu=class extends Yr{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},qi=class extends Gs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Vs=class extends lo{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gu=class extends Yr{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ho=class extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tr=-90,Ar=1,Zr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $e(Tr,Ar,t,e);i.layers=this.layers,this.add(i);let r=new $e(Tr,Ar,t,e);r.layers=this.layers,this.add(r);let a=new $e(Tr,Ar,t,e);a.layers=this.layers,this.add(a);let o=new $e(Tr,Ar,t,e);o.layers=this.layers,this.add(o);let l=new $e(Tr,Ar,t,e);l.layers=this.layers,this.add(l);let c=new $e(Tr,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},hc=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=J0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function J0(){this._document.hidden===!1&&this.reset()}var ku="\\[\\]\\.:\\/",K0=new RegExp("["+ku+"]","g"),Hu="[^"+ku+"]",j0="[^"+ku.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Hu),tg=/(WCOD+)?/.source.replace("WCOD",j0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),ig=new RegExp("^"+Q0+tg+eg+ng+"$"),sg=["material","materials","bones","map"],Il=["__proto__","constructor","prototype"],xu=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Il.includes(n)||Il.includes(e.objectIndex)||Il.includes(i)||Il.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=xu;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nb=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Gu(s,t,e,n){let i=rg(n);switch(e){case Pu:return s*t;case gc:return s*t/i.components*i.byteLength;case xc:return s*t/i.components*i.byteLength;case vs:return s*t*2/i.components*i.byteLength;case vc:return s*t*2/i.components*i.byteLength;case Iu:return s*t*3/i.components*i.byteLength;case gi:return s*t*4/i.components*i.byteLength;case yc:return s*t*4/i.components*i.byteLength;case bo:case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case So:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:case Sc:return Math.max(s,16)*Math.max(t,8)/4;case _c:case Mc:return Math.max(s,8)*Math.max(t,8)/2;case wc:case Ec:case Ac:case Rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Eo:case Cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case To:case $c:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(s){switch(s){case Nn:case Tu:return{byteLength:1,components:1};case Jr:case Au:case rn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case mi:case fc:case Rn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ug(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let x=1;x<d.length;x++){let p=d[f],m=d[x];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,p=d.length;x<p;x++){let m=d[x];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i1=`#ifdef USE_ANISOTROPY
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`uniform sampler2D dfgLUT;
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
}`,h1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform float backgroundBlurriness;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,_x=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Vx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:dg,alphahash_pars_fragment:fg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:xg,aomap_fragment:vg,aomap_pars_fragment:yg,batching_pars_vertex:_g,batching_vertex:bg,begin_vertex:Mg,beginnormal_vertex:Sg,bsdfs:wg,iridescence_fragment:Eg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Ig,color_pars_fragment:Lg,color_pars_vertex:Dg,color_vertex:Ng,common:Ug,defaultnormal_vertex:Fg,displacementmap_pars_vertex:zg,displacementmap_vertex:Og,emissivemap_fragment:Bg,emissivemap_pars_fragment:kg,colorspace_fragment:Hg,colorspace_pars_fragment:Gg,envmap_fragment:Vg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:i1,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:$g,fog_fragment:Jg,fog_pars_fragment:Kg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Qg,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:a1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:h1,lights_fragment_maps:u1,lights_fragment_end:d1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:x1,map_fragment:v1,map_pars_fragment:y1,map_particle_fragment:_1,map_particle_pars_fragment:b1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:S1,morphinstance_vertex:w1,morphcolor_vertex:E1,morphnormal_vertex:T1,morphtarget_pars_vertex:A1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:P1,normal_pars_fragment:I1,normal_pars_vertex:L1,normal_vertex:D1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:k1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:V1,dithering_pars_fragment:W1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:Z1,shadowmap_vertex:$1,shadowmask_pars_fragment:J1,skinbase_vertex:K1,skinning_pars_vertex:j1,skinning_vertex:Q1,skinnormal_vertex:tx,specularmap_fragment:ex,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ax,uv_pars_fragment:ox,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:dx,backgroundCube_vert:fx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:vx,distance_vert:yx,distance_frag:_x,equirect_vert:bx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:wx,meshbasic_vert:Ex,meshbasic_frag:Tx,meshlambert_vert:Ax,meshlambert_frag:Rx,meshmatcap_vert:Cx,meshmatcap_frag:Px,meshnormal_vert:Ix,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Nx,meshphysical_vert:Ux,meshphysical_frag:Fx,meshtoon_vert:zx,meshtoon_frag:Ox,points_vert:Bx,points_frag:kx,shadow_vert:Hx,shadow_frag:Gx,sprite_vert:Vx,sprite_frag:Wx},Po=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ha(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new In(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Yi});r.uniforms.tEquirect.value=e;let a=new Lt(i,r),o=e.minFilter;return e.minFilter===Ys&&(e.minFilter=pn),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},th=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Lt(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eh(s,t,e){return new Po(s,{minFilter:Ys,generateMipmaps:t,type:rn,colorSpace:Ca,depthBuffer:e})}function Qr(s,t,e){return new _e({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:sn,blending:Yi,depthTest:!1,depthWrite:!1})}function Ap(s){return Qr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rp(s){return Qr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xx=256,Cp=256,qx=512,Xu=class{constructor(t){this._cubeMapGenerator=new th(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Jc(6/r),16),Xx),o=Math.min(2*a,Cp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eh(a,!1,!1),n.texture.minFilter=pn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===$i||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jc(i),Cp),qx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yx(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Fi={basic:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:bn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:bn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:bn([xt.points,xt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:bn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:bn([xt.common,xt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:bn([xt.sprite,xt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:bn([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:bn([xt.lights,xt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Fi.physical={uniforms:bn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var jc={r:0,b:0,g:0},Zx=new re,$p=new qt;$p.set(-1,0,0,0,1,0,0,0,1);function $x(s,t,e,n,i,r){let a=new Mt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function p(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===$i||_===xs||_===yo||_===_o)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let w=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;x===null&&(x=new Xu(s)),_.renderTarget=x.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(E){let b=!1,_=p(E);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,b){let _=p(b);_&&_.isCubeTexture?(c===void 0&&(c=new Lt(new In(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:$s(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=ie.getTransfer(_.colorSpace)!==ue,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Lt(new Ke(2,2),new _e({name:"BackgroundMaterial",uniforms:$s(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,b){E.getRGB(jc,Bu(s)),e.buffers.color.setClear(jc.r,jc.g,jc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:g,addToRenderList:v,dispose:M}}function Jx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(P,D,I,F,B){let q=!1,V=u(P,F,I,D);r!==V&&(r=V,c(r.object)),q=f(P,F,I,B),q&&x(P,F,I,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(P,D,I,F),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,D,I,F){let B=F.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let V=P.isInstancedMesh===!0?P.id:0,Q=q[V];Q===void 0&&(Q={},q[V]=Q);let Y=Q[I.id];Y===void 0&&(Y={},Q[I.id]=Y);let tt=Y[B];return tt===void 0&&(tt=d(l()),Y[B]=tt),tt}function d(P){let D=[],I=[],F=[];for(let B=0;B<e;B++)D[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,D,I,F){let B=r.attributes,q=D.attributes,V=0,Q=I.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let bt=B[Y],Tt=q[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(Tt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(Tt=P.instanceColor)),bt===void 0||bt.attribute!==Tt||Tt&&bt.data!==Tt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function x(P,D,I,F){let B={},q=D.attributes,V=0,Q=I.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let bt=q[Y];bt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor));let Tt={};Tt.attribute=bt,bt&&bt.data&&(Tt.data=bt.data),B[Y]=Tt,V++}r.attributes=B,r.attributesNum=V,r.index=F}function p(){let P=r.newAttributes;for(let D=0,I=P.length;D<I;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[P]=1,F[P]===0&&(s.enableVertexAttribArray(P),F[P]=1),B[P]!==D&&(s.vertexAttribDivisor(P,D),B[P]=D)}function v(){let P=r.newAttributes,D=r.enabledAttributes;for(let I=0,F=D.length;I<F;I++)D[I]!==P[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function S(P,D,I,F,B,q,V){V===!0?s.vertexAttribIPointer(P,D,I,B,q):s.vertexAttribPointer(P,D,I,F,B,q)}function M(P,D,I,F){p();let B=F.attributes,q=I.getAttributes(),V=D.defaultAttributeValues;for(let Q in q){let Y=q[Q];if(Y.location>=0){let tt=B[Q];if(tt===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let bt=tt.normalized,Tt=tt.itemSize,se=t.get(tt);if(se===void 0)continue;let K=se.buffer,vt=se.type,Ct=se.bytesPerElement,Ft=vt===s.INT||vt===s.UNSIGNED_INT||tt.gpuType===fc;if(tt.isInterleavedBufferAttribute){let yt=tt.data,$t=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,qe=tt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Bt=0;Bt<Y.locationSize;Bt++)g(Y.location+Bt,yt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Bt=0;Bt<Y.locationSize;Bt++)S(Y.location+Bt,Tt/Y.locationSize,vt,bt,$t*Ct,(qe+Tt/Y.locationSize*Bt)*Ct,Ft)}else{if(tt.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<Y.locationSize;yt++)m(Y.location+yt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let yt=0;yt<Y.locationSize;yt++)S(Y.location+yt,Tt/Y.locationSize,vt,bt,Tt*Ct,Tt/Y.locationSize*yt*Ct,Ft)}}else if(V!==void 0){let bt=V[Q];if(bt!==void 0)switch(bt.length){case 2:s.vertexAttrib2fv(Y.location,bt);break;case 3:s.vertexAttrib3fv(Y.location,bt);break;case 4:s.vertexAttrib4fv(Y.location,bt);break;default:s.vertexAttrib1fv(Y.location,bt)}}}}v()}function E(){T();for(let P in n){let D=n[P];for(let I in D){let F=D[I];for(let B in F){let q=F[B];for(let V in q)h(q[V].object),delete q[V];delete F[B]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let I in D){let F=D[I];for(let B in F){let q=F[B];for(let V in q)h(q[V].object),delete q[V];delete F[B]}}delete n[P.id]}function _(P){for(let D in n){let I=n[D];for(let F in I){let B=I[F];if(B[P.id]===void 0)continue;let q=B[P.id];for(let V in q)h(q[V].object),delete q[V];delete B[P.id]}}}function w(P){for(let D in n){let I=n[D],F=P.isInstancedMesh===!0?P.id:0,B=I[F];if(B!==void 0){for(let q in B){let V=B[q];for(let Q in V)h(V[Q].object),delete V[Q];delete B[q]}delete I[F],Object.keys(I).length===0&&delete n[D]}}}function T(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:p,enableAttribute:m,disableUnusedAttributes:v}}function Kx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==gi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==Rn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:b}}function Qx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new hi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(x,d,S,f);for(let E=0;E!==S;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let p=u!==null?u.length:0,m=null;if(p!==0){if(m=l.value,x!==!0||m===null){let g=f+p*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=f;S!==p;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var Pp=256,tv=3,ev=20,Jp=256,Kp=16,nv=3,iv=new U,sv=new Mt,ji=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new th(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=iv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(sv));let m=new Zr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pp,Jc(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===xs?this._setSize(t.image.length===0?Pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eh(t,!1,!1),n=Math.log2(t)-tv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rv(),this._integrationMaterial=av());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-nv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ov());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function rv(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jp}u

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
	`)}function av(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function ov(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ev}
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
	`)}function lv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yo||f===_o)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let p=new Po(x.height);return p.fromEquirectangularTexture(s,d),t.set(d,p),d.addEventListener("dispose",c),o(p.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===yo||f===_o,p=f===$i||f===xs;if(x||p){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ji(s)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return x&&v&&v.height>0||p&&v&&l(v)?(n===null&&(n=new ji(s)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===yo?d.mapping=$i:f===_o&&(d.mapping=xs),d}function l(d){let f=0,x=6;for(let p=0;p<x;p++)d[p]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function cv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&jn("WebGLRenderer: "+n+" extension not supported."),i}}}function hv(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let p=r.get(x);p&&(t.remove(p),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,p){return i[p.id]!==void 0||(p.addEventListener("dispose",o),i[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function h(x){let p=x.attributes;for(let m in p)t.update(p[m],s.ARRAY_BUFFER)}function u(x){let p=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let v=p!==null?p.count:m.count-1,S=m.count>=65535?Or:zr,M=new S(Math.ceil(v/3)*6,1),E=M.array;if(p!==null){let _=p.array;g=p.version;for(let w=0,T=0;w<v;w+=3){let A=_[w+0],P=_[w+1],D=_[w+2];E[T++]=A,E[T++]=P,E[T++]=P,E[T++]=D,E[T++]=D,E[T++]=A}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let T=_+0,A=_+1,P=_+2;E[w++]=T,E[w++]=A,E[w++]=A,E[w++]=P,E[w++]=P,E[w++]=T}}M.version=g;let b=r.get(x);b&&t.remove(b),r.set(x,M)}function d(x){let p=r.get(x);if(p){let m=x.index;m!==null&&p.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in i){let p=i[x].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function uv(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let p=0;for(let m=0;m<f;m++)p+=d[m];e.update(p,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fv(s,t,e){let n=new WeakMap,i=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),x===!0&&(S=2),p===!0&&(S=3);let M=o.attributes.position.count*S,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*u),_=new Na(b,M,E,u);_.type=Rn,_.needsUpdate=!0;let w=S*4;for(let A=0;A<u;A++){let P=m[A],D=g[A],I=v[A],F=M*E*4*A;for(let B=0;B<P.count;B++){let q=B*w;f===!0&&(i.fromBufferAttribute(P,B),b[F+q+0]=i.x,b[F+q+1]=i.y,b[F+q+2]=i.z,b[F+q+3]=0),x===!0&&(i.fromBufferAttribute(D,B),b[F+q+4]=i.x,b[F+q+5]=i.y,b[F+q+6]=i.z,b[F+q+7]=0),p===!0&&(i.fromBufferAttribute(I,B),b[F+q+8]=i.x,b[F+q+9]=i.y,b[F+q+10]=i.z,b[F+q+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new st(M,E)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function pv(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var mv={[fo]:"LINEAR_TONE_MAPPING",[po]:"REINHARD_TONE_MAPPING",[mo]:"CINEON_TONE_MAPPING",[Zi]:"ACES_FILMIC_TONE_MAPPING",[xo]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function gv(s,t,e,n,i,r){let a=new We(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ae;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(h,u),f=new Vs(-1,1,1,-1,0,1),x=null,p=null,m=!1,g,v=null,S=[],M=!1,E=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<S.length;w++){let T=S[w];T.setSize&&T.setSize(b,_)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,w=a.height;S.length>0&&o===null&&(o=new We(_,w,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new We(_,w,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&S.some(A=>A.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Xi(_,w),r===!0&&(c.format=Ni,c.type=Zs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let A=0;A<S.length;A++){let P=S[A];P.setSize&&P.setSize(_,w),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Di&&S.length===0)return!1;if(v=_,_!==null){let w=_.width,T=_.height;(a.width!==w||a.height!==T)&&this.setSize(w,T)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Di,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),w=(_-E)/1e3;E=_;let T=a,A=o;for(let P=0;P<S.length;P++){let D=S[P];D.enabled!==!1&&(D.render(b,A,T,w),D.needsSwap!==!1&&(T=A,A=A===o?l:o))}if(x!==b.outputColorSpace||p!==b.toneMapping){x=b.outputColorSpace,p=b.toneMapping,u.defines={},ie.getTransfer(x)===ue&&(u.defines.SRGB_TRANSFER="");let P=mv[p];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jp=new An,Qp=new Xi(1,1),tm=new Ga(1),em=new Na,nm=new Xl,im=new Ha,Ip=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function ta(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ip[i];if(r===void 0&&(r=new Float32Array(i),Ip[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function an(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function on(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nh(s,t){let e=Lp[t];e===void 0&&(e=new Int32Array(t),Lp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function xv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2fv(this.addr,t),on(e,t)}}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;s.uniform3fv(this.addr,t),on(e,t)}}function _v(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4fv(this.addr,t),on(e,t)}}function bv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Up.set(n),s.uniformMatrix2fv(this.addr,!1,Up),on(e,n)}}function Mv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Np.set(n),s.uniformMatrix3fv(this.addr,!1,Np),on(e,n)}}function Sv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Dp.set(n),s.uniformMatrix4fv(this.addr,!1,Dp),on(e,n)}}function wv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2iv(this.addr,t),on(e,t)}}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;s.uniform3iv(this.addr,t),on(e,t)}}function Av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4iv(this.addr,t),on(e,t)}}function Rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2uiv(this.addr,t),on(e,t)}}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;s.uniform3uiv(this.addr,t),on(e,t)}}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4uiv(this.addr,t),on(e,t)}}function ih(s){return s.version===0&&(s.compareFunction=Nu,s.needsUpdate=!0),s}function Lv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ih(Qp):r=jp,e.setTexture2D(t||r,i)}function Dv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nm,i)}function Nv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ih(tm):r=im,e.setTextureCube(t||r,i)}function Uv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||em,i)}function Fv(s){switch(s){case 5126:return xv;case 35664:return vv;case 35665:return yv;case 35666:return _v;case 35674:return bv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}function zv(s,t){s.uniform1fv(this.addr,t)}function Ov(s,t){let e=ta(t,this.size,2);s.uniform2fv(this.addr,e)}function Bv(s,t){let e=ta(t,this.size,3);s.uniform3fv(this.addr,e)}function kv(s,t){let e=ta(t,this.size,4);s.uniform4fv(this.addr,e)}function Hv(s,t){let e=ta(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Gv(s,t){let e=ta(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Vv(s,t){let e=ta(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Wv(s,t){s.uniform1iv(this.addr,t)}function Xv(s,t){s.uniform2iv(this.addr,t)}function qv(s,t){s.uniform3iv(this.addr,t)}function Yv(s,t){s.uniform4iv(this.addr,t)}function Zv(s,t){s.uniform1uiv(this.addr,t)}function $v(s,t){s.uniform2uiv(this.addr,t)}function Jv(s,t){s.uniform3uiv(this.addr,t)}function Kv(s,t){s.uniform4uiv(this.addr,t)}function jv(s,t,e){let n=this.cache,i=t.length,r=nh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ih(Qp):a=jp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Qv(s,t,e){let n=this.cache,i=t.length,r=nh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||nm,r[a])}function ty(s,t,e){let n=this.cache,i=t.length,r=nh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ih(tm):a=im;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function ey(s,t,e){let n=this.cache,i=t.length,r=nh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||em,r[a])}function ny(s){switch(s){case 5126:return zv;case 35664:return Ov;case 35665:return Bv;case 35666:return kv;case 35674:return Hv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return $v;case 36295:return Jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fv(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Fp(s,t){s.seq.push(t),s.map[t.id]=t}function iy(s,t,e){let n=s.name,i=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Fp(e,c===void 0?new qu(o,s,t):new Yu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Zu(o),Fp(e,u)),e=u}}}var Kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);iy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function zp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var sy=37297,ry=0;function ay(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Op=new qt;function oy(s){ie._getMatrix(Op,ie.workingColorSpace,s);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Pa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ay(s.getShaderSource(t),o)}else return r}function ly(s,t){let e=oy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cy={[fo]:"Linear",[po]:"Reinhard",[mo]:"Cineon",[Zi]:"ACESFilmic",[xo]:"AgX",[vo]:"Neutral",[go]:"Custom"};function hy(s,t){let e=cy[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new U;function uy(){ie.getLuminanceCoefficients(Qc);let s=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function fy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function py(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Co(s){return s!==""}function kp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(s){return s.replace(my,gy)}function gy(s,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(s){return s.replace(xy,vy)}function vy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vp(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yy={[Xs]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function _y(s){return yy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var by={[xs]:"ENVMAP_MODE_REFRACTION"};function My(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":by[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sy={[uc]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function wy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Sy[s.combine]||"ENVMAP_BLENDING_NONE"}function Ey(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_y(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=My(e),u=wy(e),d=dy(e),f=fy(r),x=i.createProgram(),p,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(p=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?te.tonemapping_pars_fragment:"",e.toneMapping!==Di?hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),a=$u(a),a=kp(a,e),a=Hp(a,e),o=$u(o),o=kp(o,e),o=Hp(o,e),a=Gp(a),o=Gp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+p+a,S=g+m+o,M=zp(i,i.VERTEX_SHADER,v),E=zp(i,i.FRAGMENT_SHADER,S);i.attachShader(x,M),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(A){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",D=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(E)||"",F=P.trim(),B=D.trim(),q=I.trim(),V=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,E);else{let Y=Bp(i,M,"vertex"),tt=Bp(i,E,"fragment");Ot("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+Y+`
`+tt)}else F!==""?Gt("WebGLProgram: Program Info Log:",F):(B===""||q==="")&&(Q=!1);Q&&(A.diagnostics={runnable:V,programLog:F,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:m}})}i.deleteShader(M),i.deleteShader(E),_=new Kr(i,x),w=py(i,x)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(x,sy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var Ty=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ku(t),e.set(t,n)),n}},Ku=class{constructor(t){this.id=Ty++,this.code=t,this.usedTimes=0}};function Ay(s){return s===vs||s===Eo||s===To}function Ry(s,t,e,n,i,r){let a=new Ua,o=new Ju,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,w,T,A,P,D){let I=A.fog,F=P.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||B,q),Q=d[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,bt=tt!==void 0?tt.length:0,Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let se,K,vt,Ct;if(Q){let gt=Fi[Q];se=gt.vertexShader,K=gt.fragmentShader}else{se=_.vertexShader,K=_.fragmentShader;let gt=o.getVertexShaderStage(_),jt=o.getFragmentShaderStage(_);o.update(_,gt,jt),vt=gt.id,Ct=jt.id}let Ft=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),$t=P.isInstancedMesh===!0,qe=P.isBatchedMesh===!0,Bt=!!_.map,ge=!!_.matcap,Pe=!!V,oe=Pe&&V.isPMREMTexture===!0,dn=!!_.aoMap,He=!!_.lightMap,qn=!!_.bumpMap&&_.wireframe===!1,Ie=!!_.normalMap,ii=!!_.displacementMap,fn=!!_.emissiveMap,On=!!_.metalnessMap,Yn=!!_.roughnessMap,Zn=_.anisotropy>0,O=_.clearcoat>0,$n=_.diffuseRoughness>0,Le=_.dispersion>0,De=_.retroreflectivity>0,ht=_.iridescence>0,tn=_.sheen>0,kt=_.transmission>0,Yt=Zn&&!!_.anisotropyMap,L=O&&!!_.clearcoatMap,R=O&&!!_.clearcoatNormalMap,H=O&&!!_.clearcoatRoughnessMap,et=$n&&!!_.diffuseRoughnessMap,j=ht&&!!_.iridescenceMap,ot=ht&&!!_.iridescenceThicknessMap,ut=tn&&!!_.sheenColorMap,$=tn&&!!_.sheenRoughnessMap,J=!!_.specularMap,lt=!!_.specularColorMap,At=!!_.specularIntensityMap,N=kt&&!!_.transmissionMap,Z=kt&&!!_.thicknessMap,nt=!!_.gradientMap,at=!!_.alphaMap,pt=_.alphaTest>0,mt=!!_.alphaHash,Ht=!!_.extensions,it=Di;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=s.toneMapping);let Kt=oe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Nt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:K,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:qe,batchingColor:qe&&P._colorsTexture!==null,instancing:$t,instancingColor:$t&&P.instanceColor!==null,instancingMorph:$t&&P.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:ge,envMap:Pe,envMapMode:Pe&&V.mapping,envMapPMREM:oe,envMapMaxLod:oe?Kt.length-1:null,envMapSize:oe?Kt[0].width:null,aoMap:dn,lightMap:He,bumpMap:qn,normalMap:Ie,displacementMap:ii,emissiveMap:fn,normalMapObjectSpace:Ie&&_.normalMapType===ap,normalMapTangentSpace:Ie&&_.normalMapType===Ao,packedNormalMap:Ie&&_.normalMapType===Ao&&Ay(_.normalMap.format),metalnessMap:On,roughnessMap:Yn,anisotropy:Zn,anisotropyMap:Yt,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:H,diffuseRoughness:$n,diffuseRoughnessMap:et,dispersion:Le,retroreflection:De,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:tn,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:J,specularColorMap:lt,specularIntensityMap:At,transmission:kt,transmissionMap:N,thicknessMap:Z,gradientMap:nt,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:pt,alphaHash:mt,combine:_.combine,mapUv:Bt&&f(_.map.channel),aoMapUv:dn&&f(_.aoMap.channel),lightMapUv:He&&f(_.lightMap.channel),bumpMapUv:qn&&f(_.bumpMap.channel),normalMapUv:Ie&&f(_.normalMap.channel),displacementMapUv:ii&&f(_.displacementMap.channel),emissiveMapUv:fn&&f(_.emissiveMap.channel),metalnessMapUv:On&&f(_.metalnessMap.channel),roughnessMapUv:Yn&&f(_.roughnessMap.channel),anisotropyMapUv:Yt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:lt&&f(_.specularColorMap.channel),specularIntensityMapUv:At&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:at&&f(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ie||Zn),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Bt||at),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&Ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:fn&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ce,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function p(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)w.push(T),w.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],T;if(w){let A=Fi[w];T=Ki.clone(A.uniforms)}else T=_.uniforms;return T}function S(_,w){let T=h.get(w);return T!==void 0?++T.usedTimes:(T=new Ey(s,w,_,i),c.push(T),h.set(w,T)),T}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:b}}function Cy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Py(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Wp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,p,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:p,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=a(d),v.groupOrder=p,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,x,p,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(d,f,x,p,m,g);x.transmission>0?n.push(S):x.transparent===!0?i.push(S):e.push(S)}function c(d,f,x,p,m,g){let v=o(d,f,x,p,m,g);x.transmission>0?n.unshift(v):x.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Py),n.length>1&&n.sort(f||Wp),i.length>1&&i.sort(f||Wp)}function u(){for(let d=t,f=s.length;d<f;d++){let x=s[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Iy(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Xp,s.set(n,[a])):i>=r.length?(a=new Xp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ly(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Mt};break;case"SpotLight":e={position:new U,direction:new U,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Dy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ny=0;function Uy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fy(s){let t=new Ly,e=Dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new re,a=new re;function o(c){let h=0,u=0,d=0,f=0,x=0,p=0,m=0,g=0,v=0,S=0,M=0,E=0,b=0,_=0,w=0,T=0;c.sort(Uy);for(let P=0,D=c.length;P<D;P++){let I=c[P],F=I.color,B=I.intensity,q=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vs?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[x]=tt,n.sunShadowMap[x]=V;let bt=Y.getViewportCount();for(let Tt=0;Tt<bt;Tt++)n.sunShadowMatrix[p+Tt]=Y.getMatrix(Tt),n.sunShadowCascade[p+Tt]=Y._cascadeData[Tt];p+=bt,x++}n.sun[f]=Q,f++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=Q,m++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(B),Q.distance=q,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[v]=Q;let Y=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,Y.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=Y.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=V,_++}v++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(F).multiplyScalar(B),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Q,S++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let Y=I.shadow,tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=Q,g++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(B),Q.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[M]=Q,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==x||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=x,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=w,n.version=Ny++)}function l(c,h){let u=0,d=0,f=0,x=0,p=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),x++}else if(M.isRectAreaLight){let E=n.rectArea[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function qp(s){let t=new Fy(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zy(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new qp(s),t.set(i,[o])):r>=a.length?(o=new qp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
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
}`,ky=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Hy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Yp=new re,Ro=new U,Wu=new U;function Gy(s,t,e){let n=new ds,i=new st,r=new st,a=new ye,o=new jl,l=new Ql,c={},h=e.maxTextureSize,u={[Li]:sn,[sn]:Li,[ce]:ce},d=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Oy,fragmentShader:By}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ae;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Lt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===zf&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let T=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Yi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=b.length;F<B;F++){let q=b[F],V=q.shadow;if(V===void 0){Gt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let Q=V.getFrameExtents();i.multiply(Q),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,V.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===$r){if(q.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new We(i.x,i.y,{format:vs,type:rn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Xi(i.x,i.y,Rn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Ri,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Oe,V.map.depthTexture.magFilter=Oe}else q.isPointLight?(V.map=new Po(i.x),V.map.depthTexture=new Ga(i.x,mi)):(V.map=new We(i.x,i.y),V.map.depthTexture=new Xi(i.x,i.y,mi)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Ri,this.type===Xs?(V.map.depthTexture.compareFunction=Y?Du:Lu,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Oe,V.map.depthTexture.magFilter=Oe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,w);let bt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Tt=0;Tt<tt;Tt++){let se=V.getCamera(Tt);if(q.isPointLight){let K=V.camera,vt=V.matrix,Ct=q.distance||K.far;Ct!==K.far&&(K.far=Ct,K.updateProjectionMatrix()),Ro.setFromMatrixPosition(q.matrixWorld),K.position.copy(Ro),Wu.copy(K.position),Wu.add(ky[Tt]),K.up.copy(Hy[Tt]),K.lookAt(Wu),K.updateMatrixWorld(),vt.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Yp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Yp,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,Tt),s.clear();else{Tt===0&&(s.setRenderTarget(V.map),s.clear());let K=V.getViewport(Tt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}n=V.getFrustum(Tt),M(_,w,se,q,bt,this.type)}V.isPointLightShadow!==!0&&this.type===$r&&v(V,w),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(T,A,P)};function v(b,_){let w=t.update(p);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new We(i.x,i.y,{format:vs,type:rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,w,d,p,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,w,f,p,null)}function S(b,_,w,T){let A=null,P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=A.uuid,I=_.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let B=F[I];B===void 0&&(B=A.clone(),F[I]=B,_.addEventListener("dispose",E)),A=B}if(A.visible=_.visible,A.wireframe=_.wireframe,T===$r?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=w}return A}function M(b,_,w,T,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===$r)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let F=t.update(b),B=b.material;if(Array.isArray(B)){let q=F.groups;for(let V=0,Q=q.length;V<Q;V++){let Y=q[V],tt=B[Y.materialIndex];if(tt&&tt.visible){let bt=S(b,tt,T,P);b.onBeforeShadow(s,b,_,w,F,bt,Y),s.renderBufferDirect(w,null,F,bt,b,Y),b.onAfterShadow(s,b,_,w,F,bt,Y)}}}else if(B.visible){let q=S(b,B,T,P);b.onBeforeShadow(s,b,_,w,F,q,null),s.renderBufferDirect(w,null,F,q,b,null),b.onAfterShadow(s,b,_,w,F,q,null)}}let I=b.children;for(let F=0,B=I.length;F<B;F++)M(I[F],_,w,T,A,P)}function E(b){b.target.removeEventListener("dispose",E);for(let w in c){let T=c[w],A=b.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Vy(s,t){function e(){let N=!1,Z=new ye,nt=null,at=new ye(0,0,0,0);return{setMask:function(pt){nt!==pt&&!N&&(s.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){N=pt},setClear:function(pt,mt,Ht,it,Kt){Kt===!0&&(pt*=it,mt*=it,Ht*=it),Z.set(pt,mt,Ht,it),at.equals(Z)===!1&&(s.clearColor(pt,mt,Ht,it),at.copy(Z))},reset:function(){N=!1,nt=null,at.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,nt=null,at=null,pt=null;return{setReversed:function(mt){if(Z!==mt){let Ht=t.get("EXT_clip_control");mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Z=mt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(mt){mt?yt(s.DEPTH_TEST):$t(s.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!N&&(s.depthMask(mt),nt=mt)},setFunc:function(mt){if(Z&&(mt=gp[mt]),at!==mt){switch(mt){case Nl:s.depthFunc(s.NEVER);break;case Ul:s.depthFunc(s.ALWAYS);break;case Fl:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case zl:s.depthFunc(s.EQUAL);break;case Ol:s.depthFunc(s.GEQUAL);break;case Bl:s.depthFunc(s.GREATER);break;case kl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=mt}},setLocked:function(mt){N=mt},setClear:function(mt){pt!==mt&&(pt=mt,Z&&(mt=1-mt),s.clearDepth(mt))},reset:function(){N=!1,nt=null,at=null,pt=null,Z=!1}}}function i(){let N=!1,Z=null,nt=null,at=null,pt=null,mt=null,Ht=null,it=null,Kt=null;return{setTest:function(Nt){N||(Nt?yt(s.STENCIL_TEST):$t(s.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!N&&(s.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,gt,jt){(nt!==Nt||at!==gt||pt!==jt)&&(s.stencilFunc(Nt,gt,jt),nt=Nt,at=gt,pt=jt)},setOp:function(Nt,gt,jt){(mt!==Nt||Ht!==gt||it!==jt)&&(s.stencilOp(Nt,gt,jt),mt=Nt,Ht=gt,it=jt)},setLocked:function(Nt){N=Nt},setClear:function(Nt){Kt!==Nt&&(s.clearStencil(Nt),Kt=Nt)},reset:function(){N=!1,Z=null,nt=null,at=null,pt=null,mt=null,Ht=null,it=null,Kt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],p=null,m=!1,g=null,v=null,S=null,M=null,E=null,b=null,_=null,w=new Mt(0,0,0),T=0,A=!1,P=null,D=null,I=null,F=null,B=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=Q>=2);let tt=null,bt={},Tt=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),K=new ye().fromArray(Tt),vt=new ye().fromArray(se);function Ct(N,Z,nt,at){let pt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(N,mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<nt;Ht++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(Z+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return mt}let Ft={};Ft[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(s.DEPTH_TEST),a.setFunc(Pr),Ie(!1),ii(yu),yt(s.CULL_FACE),He(Yi);function yt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function $t(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function qe(N,Z){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Z&&d[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),d[s.DRAW_FRAMEBUFFER]=Z,d[s.READ_FRAMEBUFFER]=Z,!0):d[N]===Z?!1:(s.bindFramebuffer(N,Z),d[N]=Z,!0)}function Bt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function ge(N,Z){let nt=x,at=!1;if(N){nt=f.get(Z),nt===void 0&&(nt=[],f.set(Z,nt));let pt=N.textures;if(nt.length!==pt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Ht=pt.length;mt<Ht;mt++)nt[mt]=s.COLOR_ATTACHMENT0+mt;nt.length=pt.length,at=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,at=!0);at&&s.drawBuffers(nt)}function Pe(N){return p!==N?(s.useProgram(N),p=N,!0):!1}let oe={[qs]:s.FUNC_ADD,[Bf]:s.FUNC_SUBTRACT,[kf]:s.FUNC_REVERSE_SUBTRACT};oe[Hf]=s.MIN,oe[Gf]=s.MAX;let dn={[Vf]:s.ZERO,[Wf]:s.ONE,[Xf]:s.SRC_COLOR,[Mu]:s.SRC_ALPHA,[Kf]:s.SRC_ALPHA_SATURATE,[$f]:s.DST_COLOR,[Yf]:s.DST_ALPHA,[qf]:s.ONE_MINUS_SRC_COLOR,[Su]:s.ONE_MINUS_SRC_ALPHA,[Jf]:s.ONE_MINUS_DST_COLOR,[Zf]:s.ONE_MINUS_DST_ALPHA,[jf]:s.CONSTANT_COLOR,[Qf]:s.ONE_MINUS_CONSTANT_COLOR,[tp]:s.CONSTANT_ALPHA,[ep]:s.ONE_MINUS_CONSTANT_ALPHA};function He(N,Z,nt,at,pt,mt,Ht,it,Kt,Nt){if(N===Yi){m===!0&&($t(s.BLEND),m=!1);return}if(m===!1&&(yt(s.BLEND),m=!0),N!==Of){if(N!==g||Nt!==A){if((v!==qs||E!==qs)&&(s.blendEquation(s.FUNC_ADD),v=qs,E=qs),Nt)switch(N){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dn:s.blendFunc(s.ONE,s.ONE);break;case _u:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _u:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}S=null,M=null,b=null,_=null,w.set(0,0,0),T=0,g=N,A=Nt}return}pt=pt||Z,mt=mt||nt,Ht=Ht||at,(Z!==v||pt!==E)&&(s.blendEquationSeparate(oe[Z],oe[pt]),v=Z,E=pt),(nt!==S||at!==M||mt!==b||Ht!==_)&&(s.blendFuncSeparate(dn[nt],dn[at],dn[mt],dn[Ht]),S=nt,M=at,b=mt,_=Ht),(it.equals(w)===!1||Kt!==T)&&(s.blendColor(it.r,it.g,it.b,Kt),w.copy(it),T=Kt),g=N,A=!1}function qn(N,Z){N.side===ce?$t(s.CULL_FACE):yt(s.CULL_FACE);let nt=N.side===sn;Z&&(nt=!nt),Ie(nt),N.blending===gs&&N.transparent===!1?He(Yi):He(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let at=N.stencilWrite;o.setTest(at),at&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),On(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):$t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(N){P!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),P=N)}function ii(N){N!==Uf?(yt(s.CULL_FACE),N!==D&&(N===yu?s.cullFace(s.BACK):N===Ff?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$t(s.CULL_FACE),D=N}function fn(N){N!==I&&(V&&s.lineWidth(N),I=N)}function On(N,Z,nt){N?(yt(s.POLYGON_OFFSET_FILL),(F!==Z||B!==nt)&&(F=Z,B=nt,a.getReversed()&&(Z=-Z,nt=-nt),s.polygonOffset(Z,nt))):$t(s.POLYGON_OFFSET_FILL)}function Yn(N){N?yt(s.SCISSOR_TEST):$t(s.SCISSOR_TEST)}function Zn(N){N===void 0&&(N=s.TEXTURE0+q-1),tt!==N&&(s.activeTexture(N),tt=N)}function O(N,Z,nt){nt===void 0&&(tt===null?nt=s.TEXTURE0+q-1:nt=tt);let at=bt[nt];at===void 0&&(at={type:void 0,texture:void 0},bt[nt]=at),(at.type!==N||at.texture!==Z)&&(tt!==nt&&(s.activeTexture(nt),tt=nt),s.bindTexture(N,Z||Ft[N]),at.type=N,at.texture=Z)}function $n(){let N=bt[tt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Le(){try{s.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function De(){try{s.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ht(){try{s.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function tn(){try{s.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function kt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function L(){try{s.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function R(){try{s.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function H(){try{s.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function et(){try{s.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function j(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function ot(N,Z){u[N]!==Z&&(s.pixelStorei(N,Z),u[N]=Z)}function ut(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function $(N){vt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function J(N,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let at=nt.get(N);at===void 0&&(at=s.getUniformBlockIndex(Z,N.name),s.uniformBlockBinding(Z,at,at),nt.set(N,at))}function lt(N,Z,nt){let pt=c.get(Z).get(N);l[pt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,bt={},d={},l={},f=new WeakMap,x=[],p=null,m=!1,g=null,v=null,S=null,M=null,E=null,b=null,_=null,w=new Mt(0,0,0),T=0,A=!1,P=null,D=null,I=null,F=null,B=null,K.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:$t,bindFramebuffer:qe,getBoundFramebuffer:Bt,drawBuffers:ge,useProgram:Pe,setBlending:He,setMaterial:qn,setFlipSided:Ie,setCullFace:ii,setLineWidth:fn,setPolygonOffset:On,setScissorTest:Yn,activeTexture:Zn,bindTexture:O,unbindTexture:$n,compressedTexImage2D:Le,compressedTexImage3D:De,texImage2D:H,texImage3D:et,pixelStorei:ot,getParameter:j,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:L,texStorage3D:R,texSubImage2D:ht,texSubImage3D:tn,compressedTexSubImage2D:kt,compressedTexSubImage3D:Yt,scissor:ut,viewport:$,reset:At}}function Wy(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,p=new FinalizationRegistry(L=>x.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return m?new OffscreenCanvas(L,R):Ia("canvas")}function v(L,R,H){let et=1,j=Yt(L);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ot=Math.floor(et*j.width),ut=Math.floor(et*j.height);d===void 0&&(d=g(ot,ut));let $=R?g(ot,ut):d;return $.width=ot,$.height=ut,$.getContext("2d").drawImage(L,0,0,ot,ut),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ut+")."),$}else return"data"in L&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function S(L){return L.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){s.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(L,R,H,et,j,ot=!1){if(L!==null){if(s[L]!==void 0)return s[L];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=R;if(R===s.RED&&(H===s.FLOAT&&($=s.R32F),H===s.HALF_FLOAT&&($=s.R16F),H===s.UNSIGNED_BYTE&&($=s.R8),H===s.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),H===s.SHORT&&ut&&($=ut.R16_SNORM_EXT)),R===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.R8UI),H===s.UNSIGNED_SHORT&&($=s.R16UI),H===s.UNSIGNED_INT&&($=s.R32UI),H===s.BYTE&&($=s.R8I),H===s.SHORT&&($=s.R16I),H===s.INT&&($=s.R32I)),R===s.RG&&(H===s.FLOAT&&($=s.RG32F),H===s.HALF_FLOAT&&($=s.RG16F),H===s.UNSIGNED_BYTE&&($=s.RG8),H===s.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),H===s.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RG8UI),H===s.UNSIGNED_SHORT&&($=s.RG16UI),H===s.UNSIGNED_INT&&($=s.RG32UI),H===s.BYTE&&($=s.RG8I),H===s.SHORT&&($=s.RG16I),H===s.INT&&($=s.RG32I)),R===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGB8UI),H===s.UNSIGNED_SHORT&&($=s.RGB16UI),H===s.UNSIGNED_INT&&($=s.RGB32UI),H===s.BYTE&&($=s.RGB8I),H===s.SHORT&&($=s.RGB16I),H===s.INT&&($=s.RGB32I)),R===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGBA8UI),H===s.UNSIGNED_SHORT&&($=s.RGBA16UI),H===s.UNSIGNED_INT&&($=s.RGBA32UI),H===s.BYTE&&($=s.RGBA8I),H===s.SHORT&&($=s.RGBA16I),H===s.INT&&($=s.RGBA32I)),R===s.RGB&&(H===s.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),H===s.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),R===s.RGBA){let J=ot?Pa:ie.getTransfer(j);H===s.FLOAT&&($=s.RGBA32F),H===s.HALF_FLOAT&&($=s.RGBA16F),H===s.UNSIGNED_BYTE&&($=J===ue?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),H===s.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(L,R){let H;return L?R===null||R===mi||R===Zs?H=s.DEPTH24_STENCIL8:R===Rn?H=s.DEPTH32F_STENCIL8:R===Jr&&(H=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===mi||R===Zs?H=s.DEPTH_COMPONENT24:R===Rn?H=s.DEPTH_COMPONENT32F:R===Jr&&(H=s.DEPTH_COMPONENT16),H}function w(L,R){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Oe&&L.minFilter!==pn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function T(L){let R=new WeakRef(L);n.get(L).__ref=R,x.add(R),p.register(L,R,R)}function A(L){let R=n.get(L).__ref;R!==void 0&&(x.delete(R),p.unregister(R))}function P(L){I(L.target)}function D(L){F(L.target)}function I(L){L.removeEventListener("dispose",P),A(L),q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function F(L){L.removeEventListener("dispose",D),A(L),Q(L)}function B(){for(let L of x){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?F(R):I(R))}x.clear(),u.clear()}function q(L){let R=n.get(L);if(R.__webglInit===void 0)return;let H=L.source,et=f.get(H);if(et){let j=et[R.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(L),Object.keys(et).length===0&&f.delete(H)}n.remove(L)}function V(L){let R=n.get(L);s.deleteTexture(R.__webglTexture);let H=L.source,et=f.get(H);delete et[R.__cacheKey],a.memory.textures--}function Q(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&I(H),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let ot=0;ot<R.__webglFramebuffer[j].length;ot++)s.deleteFramebuffer(R.__webglFramebuffer[j][ot]);else s.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)s.deleteFramebuffer(R.__webglFramebuffer[j]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let et=L.textures;for(let j=0,ot=et.length;j<ot;j++){let ut=n.get(et[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(L)}let Y=0;function tt(){Y=0}function bt(){return Y}function Tt(L){Y=L}function se(){let L=Y;return L>=i.maxTextures&&Gt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,L}function K(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function vt(L,R){let H=n.get(L);if(L.isVideoTexture&&tn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let et=L.image;if(et===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(H,L,R);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+R)}function Ct(L,R){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){He(H,L,R);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+R)}function Ft(L,R){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){He(H,L,R);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+R)}function yt(L,R){let H=n.get(L);if(L.version>0&&H.__version!==L.version){qn(H,L,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+R)}let $t={[Ir]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Hl]:s.MIRRORED_REPEAT},qe={[Oe]:s.NEAREST,[dc]:s.NEAREST_MIPMAP_NEAREST,[Eu]:s.NEAREST_MIPMAP_LINEAR,[pn]:s.LINEAR,[sp]:s.LINEAR_MIPMAP_NEAREST,[Ys]:s.LINEAR_MIPMAP_LINEAR},Bt={[lp]:s.NEVER,[Nu]:s.ALWAYS,[cp]:s.LESS,[Lu]:s.LEQUAL,[hp]:s.EQUAL,[Du]:s.GEQUAL,[up]:s.GREATER,[dp]:s.NOTEQUAL};function ge(L,R){let H=R.magFilter,et=R.minFilter;if(R.type===Rn&&R.format!==Ri&&R.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((H!==Oe||et!==Oe&&et!==dc)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Oe,et=et!==Oe&&et!==pn&&R.mipmaps.length>0?dc:Oe),s.texParameteri(L,s.TEXTURE_WRAP_S,$t[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,$t[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,$t[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,qe[H]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,qe[et]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Bt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Oe||R.minFilter!==Eu&&R.minFilter!==Ys||R.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Pe(L,R){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",P),T(R));let et=R.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let ot=K(R);if(ot!==L.__cacheKey){j[ot]===void 0&&(j[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[ot].usedTimes++;let ut=j[L.__cacheKey];ut!==void 0&&(j[L.__cacheKey].usedTimes--,ut.usedTimes===0&&V(R)),L.__cacheKey=ot,L.__webglTexture=j[ot].texture}return H}function oe(L,R,H){return Math.floor(Math.floor(L/H)/R)}function dn(L,R,H,et){let ot=L.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,H,et,R.data);else{ot.sort((At,N)=>At.start-N.start);let ut=0;for(let At=1;At<ot.length;At++){let N=ot[ut],Z=ot[At],nt=N.start+N.count,at=oe(Z.start,R.width,4),pt=oe(N.start,R.width,4);Z.start<=nt+1&&at===pt&&oe(Z.start+Z.count-1,R.width,4)===at?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++ut,ot[ut]=Z)}ot.length=ut+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let At=0,N=ot.length;At<N;At++){let Z=ot[At],nt=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),pt=nt%R.width,mt=Math.floor(nt/R.width),Ht=at,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(s.TEXTURE_2D,0,pt,mt,Ht,it,H,et,R.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function He(L,R,H){let et=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(et=s.TEXTURE_3D);let j=Pe(L,R),ot=R.source;e.bindTexture(et,L.__webglTexture,s.TEXTURE0+H);let ut=n.get(ot);if(ot.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let it=ie.getPrimaries(ie.workingColorSpace),Kt=R.colorSpace===Ji?null:ie.getPrimaries(R.colorSpace),Nt=R.colorSpace===Ji||it===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let J=v(R.image,!1,i.maxTextureSize);J=kt(R,J);let lt=r.convert(R.format,R.colorSpace),At=r.convert(R.type),N=b(R.internalFormat,lt,At,R.normalized,R.colorSpace,R.isVideoTexture);ge(et,R);let Z,nt=R.mipmaps,at=R.isVideoTexture!==!0,pt=ut.__version===void 0||j===!0,mt=ot.dataReady,Ht=w(R,J);if(R.isDepthTexture)N=_(R.format===Ni,R.type),pt&&(at?e.texStorage2D(s.TEXTURE_2D,1,N,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,lt,At,null));else if(R.isDataTexture)if(nt.length>0){at&&pt&&e.texStorage2D(s.TEXTURE_2D,Ht,N,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],at?mt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,At,Z.data):e.texImage2D(s.TEXTURE_2D,it,N,Z.width,Z.height,0,lt,At,Z.data);R.generateMipmaps=!1}else at?(pt&&e.texStorage2D(s.TEXTURE_2D,Ht,N,J.width,J.height),mt&&dn(R,J,lt,At)):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,lt,At,J.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){at&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,N,nt[0].width,nt[0].height,J.depth);for(let it=0,Kt=nt.length;it<Kt;it++)if(Z=nt[it],R.format!==gi)if(lt!==null)if(at){if(mt)if(R.layerUpdates.size>0){let Nt=Gu(Z.width,Z.height,R.format,R.type);for(let gt of R.layerUpdates){let jt=Z.data.subarray(gt*Nt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,gt,Z.width,Z.height,1,lt,jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,lt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,N,Z.width,Z.height,J.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,lt,At,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,N,Z.width,Z.height,J.depth,0,lt,At,Z.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{at&&pt&&e.texStorage2D(s.TEXTURE_2D,Ht,N,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],R.format!==gi?lt!==null?at?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,it,N,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?mt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,At,Z.data):e.texImage2D(s.TEXTURE_2D,it,N,Z.width,Z.height,0,lt,At,Z.data)}else if(R.isDataArrayTexture)if(at){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,N,J.width,J.height,J.depth),mt)if(R.layerUpdates.size>0){let it=Gu(J.width,J.height,R.format,R.type);for(let Kt of R.layerUpdates){let Nt=J.data.subarray(Kt*it/J.data.BYTES_PER_ELEMENT,(Kt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,lt,At,Nt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,At,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,lt,At,J.data);else if(R.isData3DTexture)at?(pt&&e.texStorage3D(s.TEXTURE_3D,Ht,N,J.width,J.height,J.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,At,J.data)):e.texImage3D(s.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,lt,At,J.data);else if(R.isFramebufferTexture){if(pt)if(at)e.texStorage2D(s.TEXTURE_2D,Ht,N,J.width,J.height);else{let it=J.width,Kt=J.height;for(let Nt=0;Nt<Ht;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,N,it,Kt,0,lt,At,null),it>>=1,Kt>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),u.add(R),it.onpaint=jt=>{let Ye=jt.changedElements;for(let si of u)Ye.includes(si.image)&&(si.needsUpdate=!0)},it.requestPaint();return}let Kt;try{Kt=it.getElementImageDefaultSize(J)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;it.requestPaint();return}let Nt=Math.ceil(Kt.width),gt=Math.ceil(Kt.height);if(Nt===0||gt===0)return;(pt||L.__width!==Nt||L.__height!==gt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,gt,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Nt,L.__height=gt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Nt,height:gt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(at&&pt){let it=Yt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Ht,N,it.width,it.height)}for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],at?mt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,lt,At,Z):e.texImage2D(s.TEXTURE_2D,it,N,lt,At,Z);R.generateMipmaps=!1}else if(at){if(pt){let it=Yt(J);e.texStorage2D(s.TEXTURE_2D,Ht,N,it.width,it.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,At,J)}else e.texImage2D(s.TEXTURE_2D,0,N,lt,At,J);S(R)&&R.mipmapsAutoUpdate===!0&&M(et),ut.__version=ot.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function qn(L,R,H){if(R.image.length!==6)return;let et=Pe(L,R),j=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+H);let ot=n.get(j);if(j.version!==ot.__version||et===!0){e.activeTexture(s.TEXTURE0+H);let ut=ie.getPrimaries(ie.workingColorSpace),$=R.colorSpace===Ji?null:ie.getPrimaries(R.colorSpace),J=R.colorSpace===Ji||ut===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!lt&&!At?N[gt]=v(R.image[gt],!0,i.maxCubemapSize):N[gt]=At?R.image[gt].image:R.image[gt],N[gt]=kt(R,N[gt]);let Z=N[0],nt=r.convert(R.format,R.colorSpace),at=r.convert(R.type),pt=b(R.internalFormat,nt,at,R.normalized,R.colorSpace),mt=R.isVideoTexture!==!0,Ht=ot.__version===void 0||et===!0,it=j.dataReady,Kt=w(R,Z);ge(s.TEXTURE_CUBE_MAP,R);let Nt;if(R.isDepthTexture){if(pt=_(R.format===Ni,R.type),Ht)if(mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Z.width,Z.height,0,nt,at,null)}else if(lt){mt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,pt,Z.width,Z.height);for(let gt=0;gt<6;gt++){Nt=N[gt].mipmaps;for(let jt=0;jt<Nt.length;jt++){let Ye=Nt[jt];R.format!==gi?nt!==null?mt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,0,0,Ye.width,Ye.height,nt,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,pt,Ye.width,Ye.height,0,Ye.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,0,0,Ye.width,Ye.height,nt,at,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,pt,Ye.width,Ye.height,0,nt,at,Ye.data)}}}else{if(Nt=R.mipmaps,mt&&Ht){Nt.length>0&&Kt++;let gt=Yt(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(At){mt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,nt,at,N[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,N[gt].width,N[gt].height,0,nt,at,N[gt].data);for(let jt=0;jt<Nt.length;jt++){let si=Nt[jt].image[gt].image;mt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,0,0,si.width,si.height,nt,at,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,pt,si.width,si.height,0,nt,at,si.data)}}else{mt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,at,N[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,nt,at,N[gt]);for(let jt=0;jt<Nt.length;jt++){let Ye=Nt[jt];mt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,0,0,nt,at,Ye.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,pt,nt,at,Ye.image[gt])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ot.__version=j.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Ie(L,R,H,et,j,ot){let ut=r.convert(H.format,H.colorSpace),$=r.convert(H.type),J=b(H.internalFormat,ut,$,H.normalized,H.colorSpace),lt=n.get(R),At=n.get(H);if(At.__renderTarget=R,!lt.__hasExternalTextures){let N=Math.max(1,R.width>>ot),Z=Math.max(1,R.height>>ot);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,J,N,Z,R.depth,0,ut,$,null):e.texImage2D(j,ot,J,N,Z,0,ut,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ht(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,At.__webglTexture,0,De(R)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,At.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ii(L,R,H){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){let et=R.depthTexture,j=et&&et.isDepthTexture?et.type:null,ot=_(R.stencilBuffer,j),ut=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De(R),ot,R.width,R.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,De(R),ot,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ot,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,L)}else{let et=R.textures;for(let j=0;j<et.length;j++){let ot=et[j],ut=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),J=b(ot.internalFormat,ut,$,ot.normalized,ot.colorSpace);ht(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De(R),J,R.width,R.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,De(R),J,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,J,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function fn(L,R,H){let et=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(R.depthTexture);j.__renderTarget=R;let ot=et?R.depthTexture.image[0]:R.depthTexture.image;(!j.__webglTexture||ot.width!==R.width||ot.height!==R.height)&&(ot.width=R.width,ot.height=R.height,R.depthTexture.needsUpdate=!0),et?yt(R.depthTexture,0):vt(R.depthTexture,0);let ut=j.__webglTexture,$=De(R),J=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,lt=R.depthTexture.format===Ni?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ri)ht(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,J,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,lt,J,ut,0);else if(R.depthTexture.format===Ni)ht(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,J,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,lt,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(L){let R=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),et){let j=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),R.__depthDisposeCallback=j}R.__boundDepthTexture=et}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)fn(R.__webglFramebuffer[et],L,et);else L.texture.mipmaps.length>0?fn(R.__webglFramebuffer[0],L,0):fn(R.__webglFramebuffer,L,0);else if(H){R.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[et]),R.__webglDepthbuffer[et]===void 0)R.__webglDepthbuffer[et]=s.createRenderbuffer(),ii(R.__webglDepthbuffer[et],L,!1);else{let j=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=R.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ot)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ii(R.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yn(L,R,H){let et=n.get(L);R!==void 0&&Ie(et.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&On(L)}function Zn(L){let R=L.texture,H=n.get(L),et=n.get(R);L.addEventListener("dispose",D),T(L);let j=L.textures,ot=L.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=R.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(R.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let J=0;J<R.mipmaps.length;J++)H.__webglFramebuffer[$][J]=s.createFramebuffer()}else H.__webglFramebuffer[$]=s.createFramebuffer()}else{if(R.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<R.mipmaps.length;$++)H.__webglFramebuffer[$]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ut)for(let $=0,J=j.length;$<J;$++){let lt=n.get(j[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&ht(L)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];H.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let lt=r.convert(J.format,J.colorSpace),At=r.convert(J.type),N=b(J.internalFormat,lt,At,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),Z=De(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,N,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,H.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ii(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ge(s.TEXTURE_CUBE_MAP,R);for(let $=0;$<6;$++)if(R.mipmaps.length>0)for(let J=0;J<R.mipmaps.length;J++)Ie(H.__webglFramebuffer[$][J],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else Ie(H.__webglFramebuffer[$],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(R)?M(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,J=j.length;$<J;$++){let lt=j[$],At=n.get(lt),N=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,At.__webglTexture),ge(N,lt),Ie(H.__webglFramebuffer,L,lt,s.COLOR_ATTACHMENT0+$,N,0),S(lt)&&M(N)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),ge($,R),R.mipmaps.length>0)for(let J=0;J<R.mipmaps.length;J++)Ie(H.__webglFramebuffer[J],L,R,s.COLOR_ATTACHMENT0,$,J);else Ie(H.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,$,0);S(R)?M($):R.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&On(L)}function O(L){let R=L.textures;for(let H=0,et=R.length;H<et;H++){let j=R[H];if(S(j)&&j.mipmapsAutoUpdate===!0){let ot=E(L),ut=n.get(j).__webglTexture;e.bindTexture(ot,ut),M(ot),e.unbindTexture()}}}let $n=[];function Le(L){if(L.samples>0){if(ht(L)===!1){let R=L.textures,H=L.width,et=L.height,j=s.COLOR_BUFFER_BIT,ot=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=n.get(L),$=R.length>1;if($)for(let lt=0;lt<R.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<R.length;lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let At=n.get(R[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,H,et,0,0,H,et,j,s.NEAREST),l===!0&&($n.length=0,$n.push(s.COLOR_ATTACHMENT0+lt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&$n.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$n))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<R.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let At=n.get(R[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function De(L){return Math.min(i.maxSamples,L.samples)}function ht(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function tn(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function kt(L,R){let H=L.colorSpace,et=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Ca&&H!==Ji&&(ie.getTransfer(H)===ue?(et!==gi||j!==Nn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",H)),R}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=tt,this.getTextureUnits=bt,this.setTextureUnits=Tt,this.setTexture2D=vt,this.setTexture2DArray=Ct,this.setTexture3D=Ft,this.setTextureCube=yt,this.rebindTextures=Yn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ht,this.dispose=B}function Xy(s,t){function e(n,i=Ji){let r,a=ie.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return s.BYTE;if(n===Au)return s.SHORT;if(n===Jr)return s.UNSIGNED_SHORT;if(n===fc)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===rn)return s.HALF_FLOAT;if(n===Pu)return s.ALPHA;if(n===Iu)return s.RGB;if(n===gi)return s.RGBA;if(n===Ri)return s.DEPTH_COMPONENT;if(n===Ni)return s.DEPTH_STENCIL;if(n===gc)return s.RED;if(n===xc)return s.RED_INTEGER;if(n===vs)return s.RG;if(n===vc)return s.RG_INTEGER;if(n===yc)return s.RGBA_INTEGER;if(n===bo||n===Mo||n===So||n===wo)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===bc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Eo||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ec)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===zc||n===Oc||n===Bc||n===kc||n===Hc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===To||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:qy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Ci{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,p=typeof XRWebGLBinding<"u",m=new ju,g={},v=e.getContextAttributes(),S=null,M=null,E=[],b=[],_=new st,w=null,T=null,A=new $e;A.viewport=new ye;let P=new $e;P.viewport=new ye;let D=[A,P],I=new hc,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let vt=E[K];return vt===void 0&&(vt=new Ur,E[K]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(K){let vt=E[K];return vt===void 0&&(vt=new Ur,E[K]=vt),vt.getGripSpace()},this.getHand=function(K){let vt=E[K];return vt===void 0&&(vt=new Ur,E[K]=vt),vt.getHandSpace()};function q(K){let vt=b.indexOf(K.inputSource);if(vt===-1)return;let Ct=E[vt];Ct!==void 0&&(Ct.update(K.inputSource,K.frame,c||a),Ct.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<E.length;K++){let vt=b[K];vt!==null&&(b[K]=null,E[K].disconnect(vt))}F=null,B=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(S),f=null,d=null,u=null,i=null,M=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),T!==null){let K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ft=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?Ni:Ri,Ft=v.stencil?Zs:mi);let $t={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new We(d.textureWidth,d.textureHeight,{format:gi,type:Nn,depthTexture:new Xi(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new We(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let vt=0;vt<K.removed.length;vt++){let Ct=K.removed[vt],Ft=b.indexOf(Ct);Ft>=0&&(b[Ft]=null,E[Ft].disconnect(Ct))}for(let vt=0;vt<K.added.length;vt++){let Ct=K.added[vt],Ft=b.indexOf(Ct);if(Ft===-1){for(let $t=0;$t<E.length;$t++)if($t>=b.length){b.push(Ct),Ft=$t;break}else if(b[$t]===null){b[$t]=Ct,Ft=$t;break}if(Ft===-1)break}let yt=E[Ft];yt&&yt.connect(Ct)}}function Y(K,vt){vt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(vt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let vt=K.near,Ct=K.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),I.near=P.near=A.near=vt,I.far=P.far=A.far=Ct,(F!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=K.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Ft=K.parent,yt=I.cameras;Y(I,Ft);for(let $t=0;$t<yt.length;$t++)Y(yt[$t],Ft);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,I,Ft)};function tt(K,vt,Ct){Ct===null?K.matrix.copy(vt.matrixWorld):(K.matrix.copy(Ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(vt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(vt.projectionMatrix),K.projectionMatrixInverse.copy(vt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Da*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let bt=null;function Tt(K,vt){if(h=vt.getViewerPose(c||a),x=vt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;Ct.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let Bt=0;Bt<Ct.length;Bt++){let ge=Ct[Bt],Pe=null;if(f!==null)Pe=f.getViewport(ge);else{let dn=u.getViewSubImage(d,ge);Pe=dn.viewport,Bt===0&&(t.setRenderTargetTextures(M,dn.colorTexture,dn.depthStencilTexture),t.setRenderTarget(M))}let oe=D[Bt];oe===void 0&&(oe=new $e,oe.layers.enable(Bt),oe.viewport=new ye,D[Bt]=oe),oe.matrix.fromArray(ge.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ge.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Bt===0&&(I.matrix.copy(oe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(oe)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let Bt=u.getDepthInformation(Ct[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,i.renderState)}if(yt&&yt.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<Ct.length;Bt++){let ge=Ct[Bt].camera;if(ge){let Pe=g[ge];Pe||(Pe=new Va,g[ge]=Pe);let oe=u.getCameraImage(ge);Pe.sourceTexture=oe}}}}for(let Ct=0;Ct<E.length;Ct++){let Ft=b[Ct],yt=E[Ct];Ft!==null&&yt!==void 0&&yt.update(Ft,vt,c||a)}bt&&bt(K,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}let se=new Zp;se.setAnimationLoop(Tt),this.setAnimationLoop=function(K){bt=K},this.dispose=function(){}}},Zy=new re,sm=new qt;sm.set(-1,0,0,0,1,0,0,0,1);function $y(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),p(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jy(s,t,e,n){let i={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,S){let M=i[v.id];M===void 0&&(x(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=s.createBuffer(),M=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],M=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,_=M.length;b<_;b++){let w=M[b];if(Array.isArray(w))for(let T=0,A=w.length;T<A;T++)h(w[T],b,T,E);else h(w,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,M,E){if(d(v,S,M,E)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let T=0;T<_.length;T++){let A=_[T],P=p(A,!0);u(A,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,E){let b=v.value,_=S+"_"+M;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let w=E[_],T=!1;for(let A=0;A<b.length;A++)f(b[A],w,A)===!0&&(T=!0);return T}return f(b,E,_)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let E=S[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function x(v){let S=v.uniforms,M=0,E=16;for(let _=0,w=S.length;_<w;_++){let T=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,P=T.length;A<P;A++){let D=T[A],I=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(S[_])||Array.isArray(D.value),B=M;for(let V=0,Q=I.length;V<Q;V++){let Y=I[V],tt=p(Y,F),bt=M%E,Tt=bt%tt.boundary,se=bt+Tt;M+=Tt,se!==0&&E-se<tt.storage&&(M+=E-se),V===0&&(B=M),M+=tt.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((M-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let b=M%E;return b>0&&(M+=E-b),v.__size=M,v.__cache={},this}function p(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var Ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function jy(){return Ui===null&&(Ui=new Bs(Ky,16,16,vs,rn),Ui.name="DFG_LUT",Ui.minFilter=pn,Ui.magFilter=pn,Ui.wrapS=Ai,Ui.wrapT=Ai,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var jr=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Nn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let p=f,m=new Set([yc,vc,xc]),g=new Set([Nn,mi,Jr,Zs,pc,mc]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],w=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,I=null,F=null,B=null;this._outputColorSpace=nn;let q=0,V=0,Q=null,Y=-1,tt=null,bt=new ye,Tt=new ye,se=null,K=new Mt(0),vt=0,Ct=e.width,Ft=e.height,yt=1,$t=null,qe=null,Bt=new ye(0,0,Ct,Ft),ge=new ye(0,0,Ct,Ft),Pe=!1,oe=new ds,dn=new ql,He=!1,qn=!1,Ie=new re,ii=new U,fn=new ye,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function Zn(){return Q===null?yt:1}let O=n;function $n(C,z){return e.getContext(C,z)}let Le,De,ht,tn,kt,Yt,L,R,H,et,j,ot,ut,$,J,lt,At,N,Z,nt,at,pt,mt;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let z="webgl2";if(O=$n(z,C),O===null)throw $n(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(C){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ot("WebGLRenderer: "+C.message),C}function Ht(){Le=new cv(O),Le.init(),at=new Xy(O,Le),De=new jx(O,Le,t,at),ht=new Vy(O,Le),De.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),I=O.createFramebuffer(),F=O.createFramebuffer(),B=O.createFramebuffer(),tn=new dv(O),kt=new Cy,Yt=new Wy(O,Le,ht,kt,De,at,tn),L=new lv(A),R=new ug(O),pt=new Jx(O,R),H=new hv(O,R,tn,pt),et=new pv(O,H,R,pt,tn),N=new fv(O,De,Yt),J=new Qx(kt),j=new Ry(A,L,Le,De,pt,J),ot=new $y(A,kt),ut=new Iy,$=new zy(Le),At=new $x(A,L,ht,et,x,l),lt=new Gy(A,et,De),mt=new Jy(O,tn,De,ht),Z=new Kx(O,Le,tn),nt=new uv(O,Le,tn),tn.programs=j.programs,A.capabilities=De,A.extensions=Le,A.properties=kt,A.renderLists=ut,A.shadowMap=lt,A.state=ht,A.info=tn}p!==Nn&&(T=new gv(p,e.width,e.height,o,i,r));let it=new Qu(A,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(C){C===void 0||C===yt||(yt=C,this.setSize(Ct,Ft,!1))},this.getSize=function(C){return C.set(Ct,Ft)},this.setSize=function(C,z,X=!0){if(it.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=C,Ft=z,e.width=Math.floor(C*yt),e.height=Math.floor(z*yt),X===!0&&(e.style.width=C+"px",e.style.height=z+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Ct*yt,Ft*yt).floor()},this.setDrawingBufferSize=function(C,z,X){Ct=C,Ft=z,yt=X,e.width=Math.floor(C*X),e.height=Math.floor(z*X),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(p===Nn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(bt)},this.getViewport=function(C){return C.copy(Bt)},this.setViewport=function(C,z,X,G){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,z,X,G),ht.viewport(bt.copy(Bt).multiplyScalar(Zn()).round())},this.getScissor=function(C){return C.copy(ge)},this.setScissor=function(C,z,X,G){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,z,X,G),ht.scissor(Tt.copy(ge).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(C){ht.setScissorTest(Pe=C)},this.setOpaqueSort=function(C){$t=C},this.setTransparentSort=function(C){qe=C},this.getClearColor=function(C){return C.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let G=0;if(C){let W=!1;if(Q!==null){let dt=Q.texture.format;W=m.has(dt)}if(W){let dt=Q.texture.type,Pt=g.has(dt),ft=At.getClearColor(),_t=At.getClearAlpha(),Ut=ft.r,Vt=ft.g,le=ft.b;Pt?(v[0]=Ut,v[1]=Vt,v[2]=le,v[3]=_t,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=Ut,S[1]=Vt,S[2]=le,S[3]=_t,O.clearBufferiv(O.COLOR,0,S))}else G|=O.COLOR_BUFFER_BIT}z&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),T!==null&&T.dispose(),At.dispose(),ut.dispose(),$.dispose(),Yt.dispose(),kt.dispose(),L.dispose(),et.dispose(),H.dispose(),pt.dispose(),mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Bd),it.removeEventListener("sessionend",kd),Ps.stop()};function Kt(C){C.preventDefault(),La("WebGLRenderer: Context Lost."),P=!0}function Nt(){La("WebGLRenderer: Context Restored."),P=!1;let C=tn.autoReset,z=lt.enabled,X=lt.autoUpdate,G=lt.needsUpdate,W=lt.type;Ht(),tn.autoReset=C,lt.enabled=z,lt.autoUpdate=X,lt.needsUpdate=G,lt.type=W}function gt(C){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function jt(C){let z=C.target;z.removeEventListener("dispose",jt),Ye(z)}function Ye(C){si(C),kt.remove(C)}function si(C){let z=kt.get(C).programs;z!==void 0&&(z.forEach(function(X){j.releaseProgram(X)}),(C.isShaderMaterial||C.isNodeMaterial)&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,G,W,dt){z===null&&(z=On);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=Ym(C,z,X,G,W);ht.setMaterial(G,Pt);let _t=X.index,Ut=1;if(G.wireframe===!0){if(_t=H.getWireframeAttribute(X),_t===void 0)return;Ut=2}let Vt=X.drawRange,le=X.attributes.position,Dt=Vt.start*Ut,ne=(Vt.start+Vt.count)*Ut;dt!==null&&(Dt=Math.max(Dt,dt.start*Ut),ne=Math.min(ne,(dt.start+dt.count)*Ut)),_t!==null?(Dt=Math.max(Dt,0),ne=Math.min(ne,_t.count)):le!=null&&(Dt=Math.max(Dt,0),ne=Math.min(ne,le.count));let Ge=ne-Dt;if(Ge<0||Ge===1/0)return;pt.setup(W,G,ft,X,_t);let Se,ve=Z;if(_t!==null&&(Se=R.get(_t),ve=nt,ve.setIndex(Se)),W.isMesh)G.wireframe===!0?(ht.setLineWidth(G.wireframeLinewidth*Zn()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(W.isLine){let gn=G.linewidth;gn===void 0&&(gn=1),ht.setLineWidth(gn*Zn()),W.isLineSegments?ve.setMode(O.LINES):W.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else W.isPoints?ve.setMode(O.POINTS):W.isSprite&&ve.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let gn=W._multiDrawStarts,It=W._multiDrawCounts,En=W._multiDrawCount,fe=_t?R.get(_t).bytesPerElement:1,Is=kt.get(G).currentProgram.getUniforms();for(let xn=0;xn<En;xn++)Is.setValue(O,"_gl_DrawID",xn),ve.render(gn[xn]/fe,It[xn])}else if(W.isInstancedMesh)ve.renderInstances(Dt,Ge,W.count);else if(X.isInstancedBufferGeometry){let gn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,gn);ve.renderInstances(Dt,Ge,It)}else ve.render(Dt,Ge)};function Od(C,z,X,G){D!==null&&C.isNodeMaterial&&D.setObject(G,C),He===!0&&J.setState(C,X,!1),C.transparent===!0&&C.side===ce&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,ma(C,z,G),C.side=Li,C.needsUpdate=!0,ma(C,z,G),C.side=ce):ma(C,z,G)}this.compile=function(C,z,X=null){X===null&&(X=C),D!==null&&D.renderStart(C,z,X),b=$.get(X),b.init(z),w.push(b),X.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),C!==X&&C.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),qn=this.localClippingEnabled,He=J.init(this.clippingPlanes,qn),He===!0&&J.setGlobalState(this.clippingPlanes,z),D!==null&&lt.render(b.state.shadowsArray,X,z);let G=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Pt=0;Pt<dt.length;Pt++){let ft=dt[Pt];Od(ft,X,z,W),G.add(ft)}else Od(dt,X,z,W),G.add(dt)}),b=w.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(C,z,X=null){let G=this.compile(C,z,X);return new Promise(W=>{function dt(){if(G.forEach(function(Pt){let _t=kt.get(Pt).currentProgram;(_t===void 0||_t.isReady())&&G.delete(Pt)}),G.size===0){W(C);return}setTimeout(dt,10)}Le.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ch=null;function Xm(C){Ch&&Ch(C)}function Bd(){Ps.stop()}function kd(){Ps.start()}let Ps=new Zp;Ps.setAnimationLoop(Xm),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(C){Ch=C,it.setAnimationLoop(C),C===null?Ps.stop():Ps.start()},it.addEventListener("sessionstart",Bd),it.addEventListener("sessionend",kd),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(C,z);let X=it.enabled===!0&&it.isPresenting===!0,G=T!==null&&(Q===null||X)&&T.begin(A,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,z,Q),b=$.get(C,w.length),b.init(z),b.state.textureUnits=Yt.getTextureUnits(),w.push(b),Ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?dn.setFromArrayCamera(z):oe.setFromProjectionMatrix(Ie,Kn,z.reversedDepth),qn=this.localClippingEnabled,He=J.init(this.clippingPlanes,qn),E=ut.get(C,_.length),E.init(),_.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&Ph(Pt,z,-1/0,A.sortObjects)}Ph(C,z,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort($t,qe),Yn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Yn&&At.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),He===!0&&J.beginShadows();let W=b.state.shadowsArray;if(lt.render(W,C,z),He===!0&&J.endShadows(),(G&&T.hasRenderPass())===!1){let Pt=E.opaque,ft=E.transmissive;if(b.setupLights(),z.isArrayCamera){let _t=z.cameras;if(ft.length>0)for(let Ut=0,Vt=_t.length;Ut<Vt;Ut++){let le=_t[Ut];Gd(Pt,ft,C,le)}Yn&&At.render(C);for(let Ut=0,Vt=_t.length;Ut<Vt;Ut++){let le=_t[Ut];Hd(E,C,le,le.viewport)}}else ft.length>0&&Gd(Pt,ft,C,z),Yn&&At.render(C),Hd(E,C,z)}Q!==null&&V===0&&(Yt.updateMultisampleRenderTarget(Q),Yt.updateRenderTargetMipmap(Q)),G&&T.end(A),C.isScene===!0&&C.onAfterRender(A,C,z),pt.resetDefaultState(),Y=-1,tt=null,w.pop(),w.length>0?(b=w[w.length-1],Yt.setTextureUnits(b.state.textureUnits),He===!0&&J.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function Ph(C,z,X,G){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Pt=z.isArrayCamera?dn:oe;if(!C.frustumCulled||C.intersectsFrustum(Pt)){G&&fn.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ie);let ft=et.update(C),_t=C.material;_t.visible&&E.push(C,ft,_t,X,fn.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Pt=z.isArrayCamera?dn:oe;if(!C.frustumCulled||C.intersectsFrustum(Pt)){let ft=et.update(C),_t=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),fn.copy(C.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),fn.copy(ft.boundingSphere.center)),fn.applyMatrix4(C.matrixWorld).applyMatrix4(Ie)),Array.isArray(_t)){let Ut=ft.groups;for(let Vt=0,le=Ut.length;Vt<le;Vt++){let Dt=Ut[Vt],ne=_t[Dt.materialIndex];ne&&ne.visible&&E.push(C,ft,ne,X,fn.z,Dt,z)}}else _t.visible&&E.push(C,ft,_t,X,fn.z,null,z)}}}let dt=C.children;for(let Pt=0,ft=dt.length;Pt<ft;Pt++)Ph(dt[Pt],z,X,G)}function Hd(C,z,X,G){let{opaque:W,transmissive:dt,transparent:Pt}=C;b.setupLightsView(X),He===!0&&J.setGlobalState(A.clippingPlanes,X),G&&ht.viewport(bt.copy(G)),W.length>0&&Ko(W,z,X),dt.length>0&&Ko(dt,z,X),Pt.length>0&&Ko(Pt,z,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Gd(C,z,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Dt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new We(1,1,{generateMipmaps:!0,type:Dt?rn:Nn,minFilter:Ys,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let dt=b.state.transmissionRenderTarget[G.id],Pt=G.viewport||bt;dt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),_t=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(K),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),Yn&&At.render(X);let Vt=A.toneMapping;A.toneMapping=Di;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),He===!0&&J.setGlobalState(A.clippingPlanes,G),Ko(C,X,G),Yt.updateMultisampleRenderTarget(dt),Yt.updateRenderTargetMipmap(dt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ne=0,Ge=z.length;ne<Ge;ne++){let Se=z[ne],{object:ve,geometry:gn,material:It,group:En}=Se;if(It.side===ce&&ve.layers.test(G.layers)){let fe=It.side;It.side=sn,It.needsUpdate=!0,Vd(ve,X,G,gn,It,En),It.side=fe,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(dt),Yt.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,_t,Ut),A.setClearColor(K,vt),le!==void 0&&(G.viewport=le),A.toneMapping=Vt}function Ko(C,z,X){let G=z.isScene===!0?z.overrideMaterial:null;for(let W=0,dt=C.length;W<dt;W++){let Pt=C[W],{object:ft,geometry:_t,group:Ut}=Pt,Vt=Pt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),ft.layers.test(X.layers)&&Vd(ft,z,X,_t,Vt,Ut)}}function Vd(C,z,X,G,W,dt){D!==null&&W.isNodeMaterial&&D.setObject(C,W),C.onBeforeRender(A,z,X,G,W,dt),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(A,z,X,G,C,dt),W.transparent===!0&&W.side===ce&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,A.renderBufferDirect(X,z,G,W,C,dt),W.side=Li,W.needsUpdate=!0,A.renderBufferDirect(X,z,G,W,C,dt),W.side=ce):A.renderBufferDirect(X,z,G,W,C,dt),C.onAfterRender(A,z,X,G,W,dt)}function Wd(C){let z=0;for(let X of C)X.texture!==null&&z++;return z}function ma(C,z,X){z.isScene!==!0&&(z=On);let G=kt.get(C),W=b.state.lights,dt=b.state.shadowsArray,Pt=W.state.version,ft=j.getParameters(C,W.state,dt,z,X,b.state.lightProbeGridArray),_t=j.getProgramCacheKey(ft),Ut=G.programs;G.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,G.fog=z.fog;let Vt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;G.envMap=L.get(C.envMap||G.environment,Vt),G.envMapRotation=G.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",jt),Ut=new Map,G.programs=Ut,G.programVariants=new Map);let le=Ut.get(_t);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Pt)return qd(C,ft),le}else ft.uniforms=j.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,X,ft),C.onBeforeCompile(ft,A),le=j.acquireProgram(ft,_t),Ut.set(_t,le),G.uniforms=ft.uniforms;let Dt=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=J.uniform),qd(C,ft),G.needsLights=$m(C),G.lightsStateVersion=Pt,G.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Wd(b.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function qm(C,z,X,G,W){let dt=kt.get(C),Pt=dt.currentProgram.id+","+G+","+W,ft=dt.programVariants.get(Pt);return ft===void 0?(ft=ma(C,z,X),dt.programVariants.set(Pt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=G,dt.toneMapping=W),ft}function Xd(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Kr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function qd(C,z){let X=kt.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Ym(C,z,X,G,W){z.isScene!==!0&&(z=On),Yt.resetTextureUnits();let dt=z.fog,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,ft=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ie.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ut=L.get(G.envMap||Pt,_t),Vt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,le=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,Ge=!!X.morphAttributes.color,Se=Di;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Se=A.toneMapping);let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gn=ve!==void 0?ve.length:0,It=kt.get(G),En=b.state.lights;if(He===!0&&(qn===!0||C!==tt)){let Te=C===tt&&G.id===Y;J.setState(G,C,Te)}let fe=!1,Is=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==En.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ut||G.fog===!0&&It.fog!==dt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==le||It.morphTargets!==Dt||It.morphNormals!==ne||It.morphColors!==Ge||It.morphTargetsCount!==gn||It.numLightProbeGrids!==Wd(b.state.lightProbeGridArray)?fe=!0:(It.outputColorSpace!==ft||It.toneMapping!==Se)&&(Is=!0):(fe=!0,It.__version=G.version);let xn=It.currentProgram;(fe===!0||Is===!0)&&(xn=Is===!0?qm(G,z,W,ft,Se):ma(G,z,W),D&&G.isNodeMaterial&&D.onUpdateProgram(G,xn,It));let jo=!1,as=!1,Ls=!1,he=xn.getUniforms(),ln=It.uniforms;if(ht.useProgram(xn.program)&&(jo=!0,as=!0,Ls=!0),G.id!==Y&&(Y=G.id,as=!0),jo||tt!==C){ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),he.setValue(O,"projectionMatrix",C.projectionMatrix),he.setValue(O,"viewMatrix",C.matrixWorldInverse);let en=he.map.cameraPosition;en!==void 0&&en.setValue(O,ii.setFromMatrixPosition(C.matrixWorld)),De.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&he.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),tt!==C&&(tt=C,as=!0,Ls=!0)}if(It.needsLights&&(En.state.sunShadowMap.length>0&&he.setValue(O,"sunShadowMap",En.state.sunShadowMap,Yt),En.state.directionalShadowMap.length>0&&he.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,Yt),En.state.spotShadowMap.length>0&&he.setValue(O,"spotShadowMap",En.state.spotShadowMap,Yt),En.state.pointShadowMap.length>0&&he.setValue(O,"pointShadowMap",En.state.pointShadowMap,Yt)),W.isSkinnedMesh){he.setOptional(O,W,"bindMatrix"),he.setOptional(O,W,"bindMatrixInverse");let Te=W.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),he.setValue(O,"boneTexture",Te.boneTexture,Yt))}W.isBatchedMesh&&(he.setOptional(O,W,"batchingTexture"),he.setValue(O,"batchingTexture",W._matricesTexture,Yt),he.setOptional(O,W,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",W._indirectTexture,Yt),he.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",W._colorsTexture,Yt));let ri=X.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&N.update(W,X,xn),(as||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,he.setValue(O,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&z.environment!==null&&(ln.envMapIntensity.value=z.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=jy()),as){if(he.setValue(O,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&Zm(ln,Ls),dt&&G.fog===!0&&ot.refreshFogUniforms(ln,dt),ot.refreshMaterialUniforms(ln,G,yt,Ft,b.state.transmissionRenderTarget[C.id]),It.needsLights&&It.numLightProbeGrids>0){let Te=M,en=0;for(let wi of b.state.lightProbeGridArray)wi.texture!==null&&(Te.textures[en]=wi.texture,Te.min[en]=wi.boundingBox.min,Te.max[en]=wi.boundingBox.max,Te.resolution[en]=wi.resolution,Te.intensity[en]=wi.intensity,en++);for(let wi in Te)Te[wi].length=en;ln.probesSH.value=Te.textures,ln.probesMin.value=Te.min,ln.probesMax.value=Te.max,ln.probesResolution.value=Te.resolution,ln.probesIntensity.value=Te.intensity}Kr.upload(O,Xd(It),ln,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Kr.upload(O,Xd(It),ln,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&he.setValue(O,"center",W.center),he.setValue(O,"modelViewMatrix",W.modelViewMatrix),he.setValue(O,"normalMatrix",W.normalMatrix),he.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Te=G.uniformsGroups;for(let en=0,wi=Te.length;en<wi;en++){let Zd=Te[en];mt.update(Zd,xn),mt.bind(Zd,xn)}}return xn}function Zm(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function $m(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,z,X){let G=kt.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(C.texture).__webglTexture=z,kt.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let X=kt.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,X=0){Q=C,q=z,V=X;let G=null,W=!1,dt=!1;if(C){let ft=kt.get(C);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),bt.copy(C.viewport),Tt.copy(C.scissor),se=C.scissorTest,ht.viewport(bt),ht.scissor(Tt),ht.setScissorTest(se),Y=-1;return}else if(ft.__webglFramebuffer===void 0)Yt.setupRenderTarget(C);else if(ft.__hasExternalTextures)Yt.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Vt=C.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&kt.has(Vt)&&(C.width!==Vt.image.width||C.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(C)}}let _t=C.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(dt=!0);let Ut=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?G=Ut[z][X]:G=Ut[z],W=!0):C.samples>0&&Yt.useMultisampledRTT(C)===!1?G=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ut)?G=Ut[X]:G=Ut,bt.copy(C.viewport),Tt.copy(C.scissor),se=C.scissorTest}else bt.copy(Bt).multiplyScalar(yt).round(),Tt.copy(ge).multiplyScalar(yt).round(),se=Pe;if(X!==0&&(G=I),ht.bindFramebuffer(O.FRAMEBUFFER,G)&&ht.drawBuffers(C,G),ht.viewport(bt),ht.scissor(Tt),ht.setScissorTest(se),W){let ft=kt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,ft.__webglTexture,X)}else if(dt){let ft=z;for(let _t=0;_t<C.textures.length;_t++){let Ut=kt.get(C.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,Ut.__webglTexture,X,ft)}}else if(C!==null&&X!==0){let ft=kt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,X)}Y=-1};function Yd(C){let z=kt.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=De.textureFormatReadable(C.format),z.__typeReadable=De.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,X,G,W,dt,Pt,ft=0){if(!(C&&C.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(_t=_t[Pt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Ut=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,_t);try{let Vt=C.textures[ft],le=Vt.format,Dt=Vt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let ne=Yd(Vt);if(ne.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-G&&X>=0&&X<=C.height-W&&O.readPixels(z,X,G,W,at.convert(le),at.convert(Dt),dt)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,G,W,dt,Pt,ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(_t=_t[Pt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(z>=0&&z<=C.width-G&&X>=0&&X<=C.height-W){let Ut=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,_t);let Vt=C.textures[ft],le=Vt.format,Dt=Vt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let ne=Yd(Vt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(z,X,G,W,at.convert(le),at.convert(Dt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mp(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ge),O.deleteSync(Se),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){let G=Math.pow(2,-X),W=Math.floor(C.image.width*G),dt=Math.floor(C.image.height*G),Pt=z!==null?z.x:0,ft=z!==null?z.y:0;Yt.setTexture2D(C,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Pt,ft,W,dt),ht.unbindTexture()},this.copyTextureToTexture=function(C,z,X=null,G=null,W=0,dt=0){let Pt,ft,_t,Ut,Vt,le,Dt,ne,Ge,Se=C.isCompressedTexture?C.mipmaps[dt]:C.image;if(X!==null)Pt=X.max.x-X.min.x,ft=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Vt=X.min.y,le=X.isBox3?X.min.z:0;else{let he=Math.pow(2,-W);Pt=Math.floor(C.width*he),ft=Math.floor(C.height*he),C.isDataArrayTexture?_t=Se.depth:C.isData3DTexture?_t=Math.floor(Se.depth*he):_t=1,Ut=0,Vt=0,le=0}G!==null?(Dt=G.x,ne=G.y,Ge=G.z):(Dt=0,ne=0,Ge=0);let ve=at.convert(z.format),gn=at.convert(z.type),It;z.isData3DTexture?(Yt.setTexture3D(z,0),It=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Yt.setTexture2DArray(z,0),It=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(z,0),It=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let En=ht.getParameter(O.UNPACK_ROW_LENGTH),fe=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=ht.getParameter(O.UNPACK_SKIP_PIXELS),xn=ht.getParameter(O.UNPACK_SKIP_ROWS),jo=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,le);let as=C.isDataArrayTexture||C.isData3DTexture,Ls=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let he=kt.get(C),ln=kt.get(z),ri=kt.get(he.__renderTarget),Te=kt.get(ln.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,ri.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let en=0;en<_t;en++)as&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,W,le+en),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(z).__webglTexture,dt,Ge+en)),O.blitFramebuffer(Ut,Vt,Ut+Pt,Vt+ft,Dt,ne,Dt+Pt,ne+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||kt.has(C)){let he=kt.get(C),ln=kt.get(z);ht.bindFramebuffer(O.READ_FRAMEBUFFER,F),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let ri=0;ri<_t;ri++)as?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.__webglTexture,W,le+ri):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,W),Ls?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,dt,Ge+ri):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,dt),W!==0?O.blitFramebuffer(Ut,Vt,Ut+Pt,Vt+ft,Dt,ne,Dt+Pt,ne+ft,O.COLOR_BUFFER_BIT,O.NEAREST):Ls?O.copyTexSubImage3D(It,dt,Dt,ne,Ge+ri,Ut,Vt,Pt,ft):O.copyTexSubImage2D(It,dt,Dt,ne,Ut,Vt,Pt,ft);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ls?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(It,dt,Dt,ne,Ge,Pt,ft,_t,ve,gn,Se.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(It,dt,Dt,ne,Ge,Se.width,Se.height,_t,ve,Se.data):O.texSubImage3D(It,dt,Dt,ne,Ge,Pt,ft,_t,ve,gn,Se):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Dt,ne,Pt,ft,ve,gn,Se.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Dt,ne,Se.width,Se.height,ve,Se.data):O.texSubImage2D(O.TEXTURE_2D,dt,Dt,ne,Pt,ft,ve,gn,Se);ht.pixelStorei(O.UNPACK_ROW_LENGTH,En),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),ht.pixelStorei(O.UNPACK_SKIP_ROWS,xn),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,jo),dt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(It),ht.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&Yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Yt.setTextureCube(C,0):C.isData3DTexture?Yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Yt.setTexture2DArray(C,0):Yt.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){q=0,V=0,Q=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Io=class extends ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new In;t.deleteAttribute("uv");let e=new de({side:sn}),n=new de,i=new qi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Pn(t,n,6),o=new Je;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Lt(t,ea(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Lt(t,ea(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Lt(t,ea(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Lt(t,ea(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Lt(t,ea(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Lt(t,ea(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ea(s){return new ro({color:0,emissive:16777215,emissiveIntensity:s})}var wt=Math.PI*2,Wt=(s,t,e)=>s<t?t:s>e?e:s,zt=(s,t,e)=>s+(t-s)*e,be=s=>Wt(s,0,1),Cn=(s,t,e)=>{let n=be((e-s)/(t-s));return n*n*(3-2*n)},hn=s=>(s=(s+Math.PI)%wt,(s<0?s+wt:s)-Math.PI),Qn=(s,t,e,n)=>zt(t,s,Math.exp(-e*n)),Et=Math.hypot;function Xe(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.r=(n,i)=>n+(i-n)*e(),e.i=n=>e()*n|0,e.pick=n=>n[e.i(n.length)],e}var Qi=(s,t=0,e=0)=>{let n=Math.imul(s|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function ts(s,t,e=0){let n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a);return zt(zt(Qi(n,i,e),Qi(n+1,i,e),o),zt(Qi(n,i+1,e),Qi(n+1,i+1,e),o),l)*2-1}function Mn(s,t,e=4,n=0){let i=.5,r=0;for(let a=0;a<e;a++)r+=i*ts(s,t,n+a),s*=2.03,t*=2.03,i*=.5;return r}var es=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);var sh=0,_s=1,Ue=2,Ee=3,mn=4,ns=5,is=6,na=[{id:"beach",name:"Sunburn Bay",about:"Sand, tide pools and short tempered crabs. The tide washes over the shore road.",g:22,hw:8.5,edge:7,pts:[[-160,62,3],[-80,96,2.2],[10,106,2],[95,88,2.4],[170,92,4],[208,38,8],[165,-12,10],[95,-18,8],[58,-72,12],[108,-130,18],[58,-188,20],[-30,-168,16],[-75,-100,12],[-150,-108,10],[-216,-58,8],[-216,14,5]],nat:(s,t)=>6+Mn(s*.011,t*.011,4,3)*16-Cn(88,150,t+ts(s*.02,0,9)*14)*16,sea:0,ramps:[[.36,10,2.2,0,11],[.66,10,2.4,0,11]],boosts:[[.055,0],[.5,-3],[.86,3]],patches:[[.115,-4,5,mn],[.2,4,5,mn],[.42,5,4.5,Ee],[.74,-4,5,Ee],[.93,3,4.5,mn]],rocks:[[.03,12,2],[.09,-12,1.8],[.27,6.5,1.5],[.33,-7,1.6],[.45,-6.5,1.5],[.57,7,1.7],[.7,12,2],[.79,6.5,1.5],[.9,-7,1.6]],waves:[[.085,.245]],move:[["cross","crab",.06,11,7,1],["cross","crab",.16,11,8,1],["cross","crab",.29,10,7,1],["cross","crab",.61,10,6.5,1],["cross","crab",.83,10,7.5,1],["cross","ball",.54,12,6,1.6]],beasts:[["pelican",.13,-13,"fish"],["pelican",.48,13,"fish"],["pelican",.88,13,"fish"]]},{id:"jungle",name:"Howler Hollow",about:"A muddy forest trail. The monkeys have more bananas than manners.",g:22,hw:8,edge:6,pts:[[0,150,6],[90,166,8],[176,122,10],[192,40,14],[130,-4,12],[148,-76,16],[206,-132,20],[140,-196,22],[45,-172,16],[16,-96,12],[-42,-58,10],[-95,-115,14],[-175,-152,16],[-222,-76,12],[-172,-4,8],[-98,18,6],[-112,90,4],[-70,146,4]],nat:(s,t)=>10+Mn(s*.012,t*.012,4,5)*26,sea:null,ramps:[[.215,10,2.2,0,10],[.585,10,2.5,0,10]],boosts:[[.05,0],[.45,0],[.8,0]],patches:[[.1,3,5,Ee],[.16,-3.5,4.5,Ee],[.38,4,5,Ee],[.52,-4,5,Ee],[.7,3,5.5,Ee],[.9,-3,5,mn]],rocks:[[.07,-6.5,1.5],[.27,6.5,1.6],[.34,-7,1.7],[.49,6.8,1.5],[.64,-6.5,1.6],[.77,6.6,1.5]],logs:[[.135,0,6],[.42,-3,5],[.67,3,5],[.95,0,6]],move:[["roll","log",.3,.24,7],["cross","boar",.55,11,5.5,1.3],["cross","boar",.86,11,6,1.3]],beasts:[["monkey",.11,9.5,"banana"],["monkey",.2,-9.5,"banana"],["monkey",.36,-9.5,"banana"],["monkey",.5,9.5,"banana"],["monkey",.73,-9.5,"banana"],["monkey",.92,9.5,"banana"]]},{id:"snow",name:"Yeti Pass",about:"Up a frozen mountain and down again. Mind the ice, the drifts and the locals.",g:22,hw:8.5,edge:5.5,pts:[[-30,182,4],[-120,168,6],[-196,112,12],[-182,30,20],[-108,-4,26],[-130,-80,34],[-192,-150,40],[-110,-206,42],[-20,-172,38],[20,-95,30],[90,-70,24],[150,-130,20],[216,-92,16],[206,0,12],[130,40,9],[78,95,6],[55,165,4]],nat:(s,t)=>14+Mn(s*.01,t*.01,5,8)*44+Cn(60,-200,t)*18,sea:null,ramps:[[.42,10,2,0,11],[.79,10,2.5,0,11]],boosts:[[.14,0],[.34,0],[.9,0]],patches:[[.08,0,7,Ue],[.24,-3,7,Ue],[.48,2,7.5,Ue],[.6,0,7,Ue],[.72,-2,7,Ue],[.95,3,6,Ue]],rocks:[[.18,7,1.6],[.39,-7,1.6],[.66,7,1.7],[.85,-7,1.6]],drifts:[[.11,5,3],[.2,-5,3],[.29,4,3.2],[.45,-5,3],[.55,5,3],[.69,4,3.2],[.87,4.5,3]],move:[["roll","snowball",.4,.3,8],["roll","snowball",.66,.57,8.5]],beasts:[["yeti",.16,11.5,"snow"],["yeti",.37,-11.5,"snow"],["yeti",.53,11.5,"snow"],["yeti",.82,-11.5,"snow"]]},{id:"space",name:"Orbit Nine",about:"A ring road around a space station. Some of the railings are missing.",g:17,hw:9,edge:.7,thin:1,pts:[[0,190,10],[110,180,14],[192,110,22],[172,20,16],[92,-12,8],[110,-90,14],[192,-150,24],[100,-216,28],[-10,-182,20],[-52,-92,12],[-130,-60,18],[-212,-110,26],[-226,-10,18],[-142,50,10],[-190,130,8],[-110,190,8]],nat:()=>-999,sea:null,open:[[.12,.17],[.3,.345],[.62,.67],[.84,.88]],holes:[[.415,7],[.745,8]],ramps:[[.405,9,2.2,0,18],[.735,9,2.4,0,18]],boosts:[[.04,0],[.24,0],[.395,0],[.53,0],[.722,0],[.92,0]],patches:[[.2,4,5,Ue],[.48,-4,5,Ue],[.8,4,5,Ue]],rocks:[],move:[["cross","asteroid",.09,26,7,2],["cross","asteroid",.27,26,8,2.2],["cross","asteroid",.57,26,7.5,2],["cross","asteroid",.9,26,7,2.2],["gate","beam",.35,0,4],["gate","beam",.69,0,4.4]],beasts:[["ufo",.15,13,"slime"],["ufo",.33,-13,"slime"],["ufo",.6,13,"slime"],["ufo",.86,-13,"slime"]]},{id:"planet",name:"Vermil IV",about:"Red dust, low gravity, and something large moving about underneath.",g:13,hw:9,edge:7,pts:[[-10,172,6],[-110,182,8],[-202,122,14],[-152,48,10],[-212,-30,16],[-182,-130,22],[-82,-182,16],[-34,-110,10],[38,-62,8],[100,-130,14],[190,-166,20],[222,-70,16],[142,-20,10],[192,60,12],[152,146,9],[72,180,6]],nat:(s,t)=>{let e=ts(s*.016,t*.016,21);return 9+Mn(s*.01,t*.01,4,13)*30+Cn(.35,.7,e)*9},sea:null,ramps:[[.17,10,2,0,12],[.46,10,2.2,0,12],[.76,10,2.2,0,12]],boosts:[[.07,0],[.37,0],[.68,0]],patches:[[.12,4,5,Ee],[.31,-4,5,Ee],[.57,4,5,Ee],[.88,-4,5,Ee]],rocks:[[.05,-7,1.8],[.24,7,1.7],[.35,-7,1.7],[.52,7.4,1.8],[.64,-7,1.7],[.83,7,1.8],[.95,-12,2.4]],move:[["geyser","geyser",.1,3,5],["geyser","geyser",.28,-3,6],["geyser","geyser",.43,4,5.5],["geyser","geyser",.61,-4,5],["geyser","geyser",.8,2,6],["cross","devil",.21,13,8,2.2],["cross","devil",.72,13,9,2.2]],beasts:[["worm",.14,0,"worm"],["worm",.4,0,"worm"],["worm",.55,0,"worm"],["worm",.9,0,"worm"]]},{id:"world",name:"Postcard Grand Prix",about:"Under the Eiffel Tower, past the pyramids, along the Great Wall and over the Golden Gate, before lunch.",g:22,hw:8.5,edge:5.5,pts:[[0,202,4],[100,206,4],[196,162,5],[216,60,6],[150,0,6],[206,-72,8],[180,-166,10],[80,-196,12],[20,-130,14],[-60,-95,12],[-92,-180,10],[-186,-186,8],[-226,-90,8],[-162,-20,8],[-216,60,9],[-190,160,8],[-95,192,6]],nat:(s,t)=>5+Mn(s*.01,t*.01,3,31)*6-Cn(95,50,Et(s+245,t-92))*15,sea:-2,bridge:[.79,.885],ramps:[[.3,10,2.2,0,11],[.63,10,2.3,0,11]],boosts:[[.05,0],[.4,0],[.86,0]],patches:[[.15,-4,5,Ee],[.24,4,5,Ee],[.55,-4,5,mn],[.7,4,5,mn]],rocks:[[.2,7,1.6],[.27,-7,1.6],[.45,7,1.5],[.67,-7,1.6]],move:[["cross","camel",.19,12,9,1.6],["cross","camel",.27,12,10,1.6],["cross","taxi",.58,13,6,2],["cross","taxi",.685,13,6.5,2],["cross","pigeons",.06,11,7,1.4],["cross","pigeons",.96,11,7.5,1.4]],beasts:[["mummy",.17,11,"wrap"],["mummy",.23,-11,"wrap"],["lion",.42,11.5,"fire"],["lion",.48,-11.5,"fire"],["pelican",.82,9.5,"fish"]]},{id:"neon",name:"Neon Mile High",about:"A sky road over a city that never pays its power bill. Watch the traffic drones.",g:22,hw:9,edge:.7,thin:1,pts:[[20,176,8],[-80,186,8],[-186,166,12],[-212,76,16],[-132,40,14],[-90,-30,10],[-160,-95,14],[-142,-186,20],[-40,-196,24],[20,-125,18],[110,-150,14],[200,-182,18],[216,-80,24],[150,-25,20],[90,30,12],[160,90,8],[126,166,8]],nat:()=>-999,sea:null,open:[[.2,.235],[.5,.535],[.77,.805]],holes:[[.605,9]],ramps:[[.31,10,2.2,0,11],[.594,9,2.5,0,18]],boosts:[[.05,0],[.28,0],[.45,0],[.582,0],[.72,0],[.9,0]],patches:[[.14,4,5,Ue],[.4,-4,5,Ue],[.68,4,5,Ue]],rocks:[],move:[["cross","drone",.1,13,5,1.5],["cross","drone",.25,13,6,1.5],["cross","drone",.47,13,5.5,1.5],["cross","drone",.83,13,5,1.5],["gate","beam",.17,0,3.6],["gate","beam",.37,0,4],["gate","beam",.65,0,3.8],["gate","beam",.95,0,4.2]],beasts:[["sentry",.12,11,"zap"],["sentry",.34,-11,"zap"],["sentry",.56,11,"zap"],["sentry",.8,-11,"zap"]]}],Ks={R:78,ramps:[[0,44,Math.PI,12,11,2.6],[0,-44,0,12,11,2.6],[44,0,-Math.PI/2,12,11,2.6],[-44,0,Math.PI/2,12,11,2.6]],boosts:[[31,31,-2.356],[-31,-31,.785],[31,-31,-.785],[-31,31,2.356]]},Lo={beach:{...Ks,name:"Tide Pool Pit",mound:3.2,rocks:[[22,12,2.2],[-20,-16,2.2],[14,-26,2],[-14,27,2],[55,30,2.6],[-56,-28,2.6],[30,-56,2.4],[-32,54,2.4]],patches:[[50,-22,7,mn],[-50,24,7,mn],[0,62,6,mn],[0,-62,6,Ee]],move:[["cross","crab",40,50,60,10,7,1],["cross","crab",-60,-8,-30,-50,8,1],["cross","ball",-30,60,40,60,7,1.6]],beasts:[["pelican",76,0,"fish"],["pelican",-76,0,"fish"],["pelican",0,76,"fish"]]},jungle:{...Ks,name:"Banana Court",mound:3,rocks:[[24,10,2.2],[-24,-10,2.2],[12,-28,2],[-12,28,2],[56,26,2.6],[-54,-30,2.6]],patches:[[50,-24,8,Ee],[-48,26,8,Ee],[20,60,6,Ee],[-20,-60,6,mn]],logs:[[24,-46,.6,6],[-24,46,.6,6]],move:[["cross","boar",-66,14,-14,66,7,1.3],["cross","boar",66,-14,14,-66,8,1.3]],beasts:[["monkey",76,10,"banana"],["monkey",-76,-10,"banana"],["monkey",10,-76,"banana"],["monkey",-10,76,"banana"]]},snow:{...Ks,name:"Frozen Bowl",mound:4,rocks:[[24,14,2.2],[-24,-14,2.2],[56,-26,2.6],[-56,26,2.6]],patches:[[0,26,9,Ue],[0,-26,9,Ue],[54,24,9,Ue],[-54,-24,9,Ue]],drifts:[[26,-26,3.2],[-26,26,3.2],[62,0,3.2],[-62,0,3.2]],move:[["cross","snowball",-60,36,36,60,9,2.4],["cross","snowball",60,-36,-36,-60,9.5,2.4]],beasts:[["yeti",76,0,"snow"],["yeti",-76,0,"snow"],["yeti",0,-76,"snow"]]},space:{...Ks,R:70,name:"Docking Bay",thin:1,mound:0,open:1,pit:9,rocks:[[24,24,2.4],[-24,-24,2.4],[24,-24,2.4],[-24,24,2.4]],patches:[[50,0,7,Ue],[-50,0,7,Ue]],move:[["cross","asteroid",-80,30,80,46,9,2.4],["cross","asteroid",80,-30,-80,-46,10,2.4],["cross","asteroid",-40,-80,-30,80,11,2]],beasts:[["ufo",64,40,"slime"],["ufo",-64,-40,"slime"]]},planet:{...Ks,name:"Crater Kelva",mound:4.5,rocks:[[26,8,2.4],[-26,-8,2.4],[8,-30,2.2],[-8,30,2.2],[54,-34,2.8],[-54,34,2.8]],patches:[[50,24,7,Ee],[-50,-24,7,Ee]],move:[["geyser","geyser",24,-48,5],["geyser","geyser",-24,48,6],["geyser","geyser",60,6,5.5],["geyser","geyser",-60,-6,6.5],["cross","devil",-50,50,50,56,11,2.4]],beasts:[["worm",40,40,"worm"],["worm",-40,-40,"worm"],["worm",40,-40,"worm"],["worm",-40,40,"worm"]]},world:{...Ks,name:"Colosseum",mound:2.6,rocks:[[25,10,2.2],[-25,-10,2.2],[10,-27,2],[-10,27,2],[56,30,2.4],[-56,-30,2.4],[56,-30,2.4],[-56,30,2.4]],patches:[[0,62,6,Ee],[0,-62,6,Ee]],move:[["cross","camel",-60,20,60,24,14,1.6],["cross","taxi",60,-20,-60,-24,9,2]],beasts:[["lion",76,0,"fire"],["lion",-76,0,"fire"],["mummy",0,76,"wrap"]]},neon:{...Ks,R:72,name:"Rooftop Riot",thin:1,mound:0,open:1,rocks:[[0,0,5],[26,26,2.2],[-26,-26,2.2],[26,-26,2.2],[-26,26,2.2]],patches:[[50,0,7,Ue],[-50,0,7,Ue]],move:[["cross","drone",-60,30,60,36,8,1.6],["cross","drone",60,-30,-60,-36,8.5,1.6]],beasts:[["sentry",60,48,"zap"],["sentry",-60,-48,"zap"],["sentry",-60,48,"zap"]]}};var xe=-400,Qy={crab:.8,ball:2.4,log:1.1,boar:1.3,snowball:3.6,asteroid:3.2,devil:5,camel:2.8,taxi:2.2,pigeons:.9,drone:2.2,beam:1},t_=["laser","heat","blue","bomb","spread","mini","big","anchor"],e_=["speed","armor","inv"],rh=class{constructor(t,e=!0,n=7){let i=this.T=na.find(r=>r.id===t)||na[0];this.id=i.id,this.race=e,this.g=i.g,this.A=Lo[i.id],this.thin=!!i.thin,this.hw=i.hw,this.B=i.hw+i.edge,this.seed=n,this.solid=[],this.patch=[],this.move=[],this.beasts=[],this.items=[],this.ramps=[],this.low=[],e?this.road():this.arena(),this.index()}road(){let t=this.T,e=t.pts,n=e.length,i=[];for(let T=0;T<n;T++){let A=e[(T+n-1)%n],P=e[T],D=e[(T+1)%n],I=e[(T+2)%n];for(let F=0;F<40;F++){let B=F/40,q=V=>.5*(2*P[V]+(D[V]-A[V])*B+(2*A[V]-5*P[V]+4*D[V]-I[V])*B*B+(3*P[V]-A[V]-3*D[V]+I[V])*B*B*B);i.push([q(0),q(1),q(2)])}}let r=T=>{let A=0,P=[0];for(let F=1;F<=T.length;F++){let B=T[F-1],q=T[F%T.length];A+=Et(B[0]-q[0],B[1]-q[1]),P.push(A)}let D=Math.round(A/2),I=[];for(let F=0,B=0;F<D;F++){let q=F*A/D;for(;P[B+1]<q;)B++;let V=(q-P[B])/(P[B+1]-P[B]),Q=T[B],Y=T[(B+1)%T.length];I.push([zt(Q[0],Y[0],V),zt(Q[1],Y[1],V),zt(Q[2],Y[2],V)])}return[I,A]},[a]=r(i);for(let T=0;T<90;T++){let A=a.length;a=a.map((P,D)=>{let I=a[(D+A-1)%A],F=a[(D+1)%A];return[0,1,2].map(B=>(I[B]+P[B]*2+F[B])/4)})}let[o,l]=r(a),c=this.N=o.length,h=()=>new Float32Array(c);this.len=l,this.ds=l/c;let u=this.X=h(),d=this.Z=h(),f=this.H=h(),x=this.TX=h(),p=this.TZ=h(),m=this.K=h();o.forEach((T,A)=>{u[A]=T[0],d[A]=T[1],f[A]=T[2]});for(let T=0;T<6;T++){let A=f.slice();for(let P=0;P<c;P++)f[P]=(A[(P+c-1)%c]+A[P]*2+A[(P+1)%c])/4}for(let T=0;T<c;T++){let A=(T+c-1)%c,P=(T+1)%c,D=u[P]-u[A],I=d[P]-d[A],F=Et(D,I);x[T]=D/F,p[T]=I/F}for(let T=0;T<c;T++){let A=(T+c-2)%c,P=(T+2)%c;m[T]=hn(Math.atan2(x[P],p[P])-Math.atan2(x[A],p[A]))/(4*this.ds)}let g=this.E=300,v=this.G=g*2;this.near=new Int16Array(v*v).fill(-1);let S=new Float32Array(v*v).fill(1e9),M=46;this.nd=S;for(let T=0;T<c;T++){let A=Math.round(u[T]+g),P=Math.round(d[T]+g);for(let D=Math.max(0,P-M);D<=Math.min(v-1,P+M);D++)for(let I=Math.max(0,A-M);I<=Math.min(v-1,A+M);I++){let F=(I-g-u[T])**2+(D-g-d[T])**2,B=D*v+I;F<S[B]&&F<M*M&&(S[B]=F,this.near[B]=T)}}let E=T=>T*l;this.open=(t.open||[]).map(T=>T.map(E)),this.holes=(t.holes||[]).map(T=>[E(T[0]),E(T[0])+T[1]]),this.waves=(t.waves||[]).map(T=>T.map(E)),this.bridge=t.bridge?t.bridge.map(E):null;for(let[T,A,P,D,I]of t.ramps)this.ramps.push({s:E(T),len:A,h:P,lat:D,w:I});for(let T of this.holes){let A=this.ramps.find(P=>Math.abs(P.s+P.len-T[0])<30);A&&(A.s=T[0]-A.len)}let b=(T,A)=>this.at(T,A);for(let[T,A]of t.boosts){let P=b(E(T),A);this.patch.push({x:P.x,z:P.z,r:3.6,k:ns,yaw:P.yaw})}for(let[T,A,P,D]of t.patches){let I=b(E(T),A);this.patch.push({x:I.x,z:I.z,r:P,k:D,yaw:I.yaw})}for(let[T,A,P]of t.rocks){let D=b(E(T),A);this.solid.push({x:D.x,z:D.z,r:P,h:P*1.5,k:"rock"})}for(let[T,A,P]of t.drifts||[]){let D=b(E(T),A);this.patch.push({x:D.x,z:D.z,r:P,k:is,yaw:D.yaw})}for(let[T,A,P]of t.logs||[]){let D=b(E(T),A);this.low.push({x:D.x,z:D.z,yaw:D.yaw,w:P/2,h:.75,k:"log"})}t.move.forEach((T,A)=>{let[P,D]=T;if(P==="cross"){let[,,I,F,B,q]=T,V=b(E(I),-F),Q=b(E(I),F);this.move.push({ty:P,k:D,a:V,b:Q,per:B,r:q,ph:A*1.7})}if(P==="roll"){let[,,I,F,B]=T;this.move.push({ty:P,k:D,s0:E(I),s1:E(F),per:B,r:D==="log"?.8:1.7,ph:A*2.3,lat:A%2?-3:3})}if(P==="gate"){let[,,I,,F]=T,B=b(E(I),-this.hw),q=b(E(I),this.hw);this.move.push({ty:P,k:D,a:B,b:q,per:F,ph:A*1.1,r:.4,yaw:B.yaw})}if(P==="geyser"){let[,,I,F,B]=T,q=b(E(I),F);this.move.push({ty:P,k:D,a:q,per:B,ph:A*1.3,r:3})}});for(let[T,A,P,D]of t.beasts){let I=b(E(A),P);this.beasts.push({k:T,w:D,x:I.x,z:I.z,y:this.thin||T==="ufo"?I.y+4:this.probe(I.x,I.z,{}).h,yaw:I.yaw+(P>0?Math.PI/2:-Math.PI/2),range:34,cd:0})}let _=Xe(this.seed),w=0;for(let T=.045;T<.985;T+=.068){let A=E(T);(this.ramps.some(I=>A>I.s-6&&A<I.s+45)||this.holes.some(I=>A>I[0]-8&&A<I[1]+14))&&(A+=50);let P=w%3===2;(P?[-4.5,0,4.5]:[-5.4,-1.8,1.8,5.4]).forEach((I,F)=>{let B=b(A,I);this.items.push({x:B.x,y:B.y,z:B.z,pw:P||w%3===0&&F===_.i(4),sd:_.i(1e6),n:0,off:0})}),w++}}arena(){let t=this.A;this.R=t.R,this.B=t.R,this.N=0,this.thin=!!t.thin,this.open=this.holes=this.waves=[];for(let[a,o,l,c,h,u]of t.ramps)this.ramps.push({x:a,z:o,dir:l,len:c,w:h,h:u,c:Math.cos(l),sn:Math.sin(l)});let e=(a,o)=>this.probe(a,o,{}).h;for(let[a,o,l]of t.boosts)this.patch.push({x:a,z:o,r:3.6,k:ns,yaw:l});for(let[a,o,l,c]of t.patches)this.patch.push({x:a,z:o,r:l,k:c,yaw:0});for(let[a,o,l]of t.drifts||[])this.patch.push({x:a,z:o,r:l,k:is,yaw:0});for(let[a,o,l]of t.rocks)this.solid.push({x:a,z:o,r:l,h:Math.max(3,l*1.5),k:"rock"});for(let[a,o,l,c]of t.logs||[])this.low.push({x:a,z:o,yaw:l,w:c/2,h:.75,k:"log"});t.move.forEach((a,o)=>{let[l,c]=a;if(l==="cross"){let[,,h,u,d,f,x,p]=a;this.move.push({ty:l,k:c,a:{x:h,z:u,y:e(h,u)},b:{x:d,z:f,y:e(d,f)},per:x,r:p,ph:o*1.9})}else this.move.push({ty:l,k:c,a:{x:a[2],z:a[3],y:e(a[2],a[3])},per:a[4],ph:o*1.3,r:3})});for(let[a,o,l,c]of t.beasts)this.beasts.push({k:a,w:c,x:o,z:l,y:this.thin?5:Math.max(0,this.height(o,l)),yaw:Math.atan2(-o,-l),range:60,cd:0});let n=Xe(this.seed),i=0,r=(a,o,l)=>{this.solid.some(c=>Et(c.x-a,c.z-o)<c.r+2)||this.items.push({x:a,y:e(a,o),z:o,pw:l,sd:n.i(1e6),n:0,off:0})};for(let[a,o,l]of[[18,4,.4],[36,8,.39],[60,12,.13]])for(let c=0;c<o;c++){let h=l+c/o*wt;r(Math.sin(h)*a,Math.cos(h)*a,i++%4===3)}}index(){this.bin=new Map;let t=(e,n,i)=>{for(let r=Math.floor((e.x-n)/16);r<=Math.floor((e.x+n)/16);r++)for(let a=Math.floor((e.z-n)/16);a<=Math.floor((e.z+n)/16);a++){let o=r*4096+a,l=this.bin.get(o);l||this.bin.set(o,l={solid:[],patch:[],low:[],items:[]}),l[i].push(e)}};for(let e of this.solid)t(e,e.r+3,"solid");for(let e of this.patch)t(e,e.r,"patch");for(let e of this.low)t(e,e.w+3,"low");this.items.forEach((e,n)=>{e.i=n,t(e,3,"items")}),this.none={solid:[],patch:[],low:[],items:[]}}around(t,e){return this.bin.get(Math.floor(t/16)*4096+Math.floor(e/16))||this.none}at(t,e=0){let n=this.N,i=this.len;t=(t%i+i)%i;let r=t/this.ds,a=Math.floor(r)%n,o=(a+1)%n,l=r-Math.floor(r),c=zt(this.TX[a],this.TX[o],l),h=zt(this.TZ[a],this.TZ[o],l),u=Et(c,h);return{x:zt(this.X[a],this.X[o],l)-h/u*e,z:zt(this.Z[a],this.Z[o],l)+c/u*e,y:zt(this.H[a],this.H[o],l),yaw:Math.atan2(c,h),tx:c/u,tz:h/u}}height(t,e){if(this.race)return this.T.nat(t,e);if(this.thin)return xe;let n=Et(t,e),i=this.T,r=Cn(this.R+2,this.R+40,n);return i.id==="beach"?zt(.6,1+Mn(t*.02,e*.02,3,4)*6-Cn(60,160,e)*9+3,r):zt(.6,9+Mn(t*.013,e*.013,4,6)*26,r)}rampAt(t,e){let n=0;for(let i of this.ramps){let r=t-i.s;if(r<-this.len/2&&(r+=this.len),r>=0&&r<=i.len){let a=be((i.w/2-Math.abs(e-i.lat))/1.2);a>0&&(n=Math.max(n,i.h*(r/i.len)**1.25*a))}}return n}inHole(t){for(let e of this.holes)if(t>e[0]&&t<e[1])return!0;return!1}isOpen(t){for(let e of this.open)if(t>e[0]&&t<e[1])return!0;return this.inHole(t)}probe(t,e,n){if(n.surf=sh,!this.race){let _=Et(t,e);if(n.s=0,n.lat=_,n.i=0,this.thin&&(_>this.R+.8||this.A.pit&&_<this.A.pit))return n.h=xe,n.surf=_s,n;let w=_>this.R+2&&!this.thin?this.height(t,e):.6+(this.A.mound||0)*Cn(17,3,_);for(let T of this.ramps){let A=t-T.x,P=e-T.z,D=A*T.sn+P*T.c+T.len/2,I=Math.abs(A*-T.c+P*T.sn);D>=0&&D<=T.len&&I<T.w/2&&(w=Math.max(w,.6+T.h*(D/T.len)**1.25*be((T.w/2-I)/1.2)))}return n.h=w,n}let i=this.E,r=Math.round(t+i),a=Math.round(e+i),o=r<0||a<0||r>=this.G||a>=this.G?-1:this.near[a*this.G+r];if(o<0)return n.h=this.thin?xe:this.height(t,e),n.lat=60,n.i=n.i||0,n.s=n.i*this.ds,n.surf=_s,n;let l=this.N,c=t-this.X[o],h=e-this.Z[o],u=this.TX[o],d=this.TZ[o],f=c*u+h*d,x=o,p=f/this.ds;p<0&&(x=(o+l-1)%l,p+=1),p=Wt(p,0,1);let m=(x+1)%l,g=-c*d+h*u,v=(x+p)*this.ds,S=Math.abs(g);n.i=x,n.s=v,n.lat=g;let M=zt(this.H[x],this.H[m],p);if(this.thin)return S>this.B||this.inHole(v)?(n.h=xe,n.surf=_s):n.h=M+(S<this.hw?this.rampAt(v,g):0),n;if(S<=this.hw+1.5)return n.h=M+this.rampAt(v,g),S>this.hw&&(n.surf=_s),n;n.surf=_s;let E=this.height(t,e),b=Cn(this.hw+1.5,40,S);return n.h=this.bridge&&v>this.bridge[0]&&v<this.bridge[1]?S<this.B?M:Math.min(E,-5):zt(M-.12,E,b),n}surface(t,e,n,i,r){let a=r.surf;for(let o of this.around(t,e).patch)if(Et(o.x-t,o.z-e)<o.r){if(o.k===ns)return r.by=o.yaw,ns;a=o.k}for(let o of this.waves)r.s>o[0]&&r.s<o[1]&&r.lat>this.tide(i)&&(a=mn);return a}tide(t){return 12-17*Cn(.35,1,Math.sin(t*.62))}mover(t,e,n){let i=(e+t.ph)/t.per;if(n.on=!0,n.h=Qy[t.k]||2,n.roll=0,t.ty==="cross"){let r=t.k==="taxi"||t.k==="asteroid"||t.k==="snowball"?i%1:null,a=r===null?.5-.5*Math.cos(i*Math.PI):r;n.x=zt(t.a.x,t.b.x,a),n.z=zt(t.a.z,t.b.z,a),n.y=zt(t.a.y,t.b.y,a);let o=r===null&&Math.sign(Math.sin(i*Math.PI))||1;n.yaw=Math.atan2((t.b.x-t.a.x)*o,(t.b.z-t.a.z)*o),n.u=a,n.v=Et(t.b.x-t.a.x,t.b.z-t.a.z)/t.per,t.k==="asteroid"?(n.y+=1.2+(Math.abs(a-.5)*2)**3*14,n.on=a>.06&&a<.94):t.k==="drone"||t.k==="pigeons"?n.y+=.5:(r===null||t.k==="taxi")&&(n.on=!0)}else if(t.ty==="roll"){let r=i%1,a=t.s0+(t.s1-t.s0)*r,o=this.at(a,t.lat*Math.sin(r*5+t.ph));n.x=o.x,n.z=o.z,n.y=o.y+this.rampAt((a%this.len+this.len)%this.len,0),n.yaw=o.yaw+Math.PI,n.u=r,n.v=Math.abs(t.s1-t.s0)/t.per,n.on=r>.02&&r<.97}else if(t.ty==="gate")n.on=i%1<.5,n.warn=i%1>.87,n.x=(t.a.x+t.b.x)/2,n.z=(t.a.z+t.b.z)/2,n.y=t.a.y,n.yaw=t.yaw;else{let r=i%1;n.x=t.a.x,n.z=t.a.z,n.y=t.a.y,n.on=r>.7,n.warn=r>.5,n.yaw=0,n.u=r}return n}kind(t){let e=Xe(t.sd+t.n*7919);if(t.pw)return e_[e.i(3)];let n=[3,3,1.4,3,3,2,2,2];this.race||(n[2]=0);let i=e()*n.reduce((r,a)=>r+a);for(let r=0;r<8;r++)if((i-=n[r])<0)return t_[r];return"bomb"}gap(t,e){return Math.abs(Math.sin(Math.atan2(t,e)*2))>.8}spawn(t,e){if(this.race){let o=t>>1;return{...this.at(-9-o*7,t%2?3.4:-3.4),s:this.len-9-o*7}}let n=t/e*wt+.3,i=58,r=Math.sin(n)*i,a=Math.cos(n)*i;return{x:r,z:a,y:.6,yaw:Math.atan2(-r,-a),s:0}}};var bs=[{id:"wasp",name:"Wasp",type:"Motorcycle",S:96,W:12,H:95,A:14,r:1.05},{id:"trident",name:"Trident",type:"Tri-bike",S:88,W:28,H:86,A:30,r:1.2},{id:"dart",name:"Dart",type:"Racing kart",S:84,W:36,H:80,A:38,r:1.25},{id:"rascal",name:"Rascal",type:"Classic kart",S:76,W:48,H:72,A:50,r:1.3},{id:"hopper",name:"Hopper",type:"Dune kart",S:70,W:58,H:62,A:62,r:1.4},{id:"bruiser",name:"Bruiser",type:"Muscle kart",S:62,W:74,H:52,A:78,r:1.5},{id:"mammoth",name:"Mammoth",type:"Tank",S:46,W:98,H:36,A:98,r:1.75}],oh={laser:{name:"Laser",n:3,about:"Straight and instant"},heat:{name:"Heat seeker",n:1,about:"Locks onto the nearest rival"},blue:{name:"Blue missile",n:1,about:"Goes after the leader"},bomb:{name:"Bomb",n:2,about:"Lobbed, with a wide blast"},spread:{name:"Spread shot",n:3,about:"A fan of bullets"},mini:{name:"Miniature",n:1,about:"Shrinks a rival for 15 seconds"},big:{name:"Enlarge",n:1,about:"Swells and slows a rival for 15 seconds"},anchor:{name:"Anchor",n:1,about:"Drags a rival down for 5 seconds"}},Do={mis:{v:58,life:2.6,dmg:26,kick:15,r:1.5,area:4},heat:{v:47,life:6,dmg:24,kick:14,r:1.6,area:4,turn:3.4},blue:{v:72,life:26,dmg:34,kick:18,r:2,area:6,turn:5},bomb:{v:20,life:4,dmg:32,kick:17,r:1.4,area:8},pel:{v:72,life:.6,dmg:4,kick:2.2,r:1.15,area:0},mini:{v:54,life:1.8,r:1.8,area:0,dmg:0},big:{v:54,life:1.8,r:1.8,area:0,dmg:0},anchor:{v:50,life:1.8,r:1.8,area:0,dmg:0}},ia=["mini","big","anchor","speed","inv"],No={thr:0,brk:0,steer:0,hand:0,jump:0,mg:0,ms:0,sp:0,aim:0},js=1/60,Sn={},Me={},je={},td=class{constructor(t,e){let n=this.V=bs.find(i=>i.id===e.veh)||bs[3];Object.assign(this,{i:t,d:e,own:e.own,gun:e.gun,bot:!!e.bot,gbot:!!e.gbot,team:e.team,side:!!e.side,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,spin:0,steer:0,air:!1,armorMax:n.A,armor:n.A,hp:100,aim:0,mis:2,bag:[],fx:{mini:0,big:0,anchor:0,speed:0,inv:0},stun:0,bst:0,dr:0,slow:0,dead:0,why:"",out:!1,lives:0,prog:0,s:0,lat:0,ls:0,lap:0,fin:0,best:0,lapT:0,kills:0,wrecks:0,by:-1,byT:-9,mgOn:0,mgCd:0,cd:0,inp:{...No},surf:0,gy:0,stuck:0,rev:0,safe:0,px:0,py:0,pz:0,pyaw:0,nx:0,ny:1,nz:0,place:t+1,ai:null,net:null,misT:0,hold:0}),this.mass=.55+n.W*.024+(e.side?.25:0),this.vmax=29+n.S*.15,this.acc=13+n.S*.11,this.turn=1.45+n.H*.0115,this.grip=4+n.H*.055,this.jv=5.1+(100-n.W)*.043}get size(){return this.fx.mini>0?.25:this.fx.big>0?1.75:1}get r(){return this.V.r*(this.fx.mini>0?.45:this.fx.big>0?1.6:1)*(this.side?1.2:1)}get spd(){return Et(this.vx,this.vz)}get hurtF(){return 1-this.hp/100}},ah=class{constructor(t,e=0,n=null){this.o=t,this.me=e,this.link=n,this.host=e===0,this.race=t.mode==="race",this.w=new rh(t.track,this.race,t.seed),this.t=-4.2,this.acc=0,this.shots=[],this.drops=[],this.q=[],this.sid=0,this.gone=new Set,this.over=null,this.endAt=0,this.rnd=Xe(t.seed+e*77+5),this.fins=0,this.zone=this.w.R||0,this.cars=t.cars.map((i,r)=>{let a=new td(r,i);return a.lives=t.lives||3,this.place(a,r),a});for(let i of this.cars)this.race&&(i.ls=i.s,i.prog=i.s-this.w.len,i.safe=0)}owns(t){return t.own===this.me}arms(t){return t.gun===this.me}place(t,e){let n=this.w.spawn(e,this.cars?this.cars.length:this.o.cars.length);Object.assign(t,{x:n.x,y:n.y,z:n.z,px:n.x,py:n.y,pz:n.z,yaw:n.yaw,pyaw:n.yaw,s:n.s,ls:n.s,vx:0,vy:0,vz:0,spin:0,air:!1})}fxq(...t){this.q.push(t),this.q.length>400&&this.q.splice(0,200)}emit(t){this.apply(t),this.link&&this.link(t)}update(t){for(this.acc=Math.min(this.acc+t,.2);this.acc>=js;)this.acc-=js,this.step(js);return this.acc/js}step(t){this.t+=t;let e=this.t>=0;for(let n of this.cars)n.px=n.x,n.py=n.y,n.pz=n.z,n.pyaw=n.yaw;for(let n of this.shots)n.px=n.x,n.py=n.y,n.pz=n.z;for(let n of this.cars){if(this.owns(n)){(n.bot||n.fin)&&this.think(n,t);let i=n.inp;(e||n.air)&&this.drive(n,e?i:No,t)}else this.ghost(n,t);this.arms(n)&&e?((n.gbot||n.fin)&&this.shoot(n,t),this.fire(n,t)):this.arms(n)||(n.mgCd-=t);for(let i of ia)n.fx[i]>0&&(n.fx[i]=Math.max(0,n.fx[i]-t));n.stun=Math.max(0,n.stun-t),n.slow=Math.max(0,n.slow-t)}e&&!this.over&&(this.bumps(t),this.hazards(t),this.picks()),this.fly(t),this.race&&this.ranks(),this.host&&!this.over&&e&&this.referee(),!this.race&&this.t>150&&this.w.R&&(this.zone=Math.max(26,this.w.R-(this.t-150)*.35))}drive(t,e,n){let i=this.w;if(t.out)return;if(t.dead>0){t.dead-=n,t.vx*=.95,t.vz*=.95,t.why==="fell"&&(t.vy-=i.g*n,t.y+=t.vy*n,t.x+=t.vx*n,t.z+=t.vz*n),t.dead<=0&&this.back(t);return}i.probe(t.x,t.z,Sn);let r=Sn.h,a=Sn.s,o=t.y-r;t.surf=t.air?sh:i.surface(t.x,t.z,t.y,this.t,Sn);let l=Sn.by,c=1,h=t.grip,u=1,d=t.hurtF;c*=1-.32*d;let f=1-.35*d;if(h*=1-.3*d,!t.air&&(t.surf===_s&&(c*=.74,h*=.8),t.surf===Ue&&(h*=.2),t.surf===Ee&&(c*=.6),t.surf===mn&&(c*=.7,h*=.6),t.surf===is&&(c*=.38,t.slow||this.fxq("puff",t.i),t.slow=.2),t.surf===ns&&t.bst<.8)){t.bst=1.05;let T=t.spd;t.vx+=Math.sin(l)*6,t.vz+=Math.cos(l)*6,this.fxq("boost",t.i),this.link&&this.link({e:"snd",k:"boost",v:t.i})}t.fx.mini>0&&(c*=.75),t.fx.big>0&&(c*=.5),t.fx.anchor>0&&(c*=.25),t.fx.speed>0&&(c*=1.25),t.wrapT>0&&(t.wrapT-=n,c*=.5),t.bst>0&&(t.bst-=n,c*=1.32),t.pace&&(c*=t.pace);let x=t.vmax*c,p=t.stun>0,m=p?0:e.thr,g=p?0:e.brk,v=e.hand&&!p;t.steer=zt(t.steer,p?0:e.steer,1-Math.exp(-12*n)),t.hb=v,t.thr=m;let S=Math.sin(t.yaw),M=Math.cos(t.yaw),E=t.vx*S+t.vz*M,b=-t.vx*M+t.vz*S,_=t.turn*f*be(Math.abs(E)/7)*(1-.3*be(Math.abs(E)/48))*(E<-.5?-1:1)*(v?1.42:1)*(t.air?.45:1);if(t.yaw=hn(t.yaw-t.steer*_*n+t.spin*n),t.spin*=Math.exp(-(t.air?1.5:3.2)*n),t.air){t.skid=0;let T=9*m*n;E<x*.9&&(t.vx+=S*T,t.vz+=M*T)}else{S=Math.sin(t.yaw),M=Math.cos(t.yaw),E=t.vx*S+t.vz*M,b=-t.vx*M+t.vz*S,g&&E>.6?E-=34*n:g&&!m?E=Math.max(E-16*n,-11*c):m?E<x?E=Math.min(x,E+(t.acc*(1.25-.85*be(E/x))+(t.bst>0?26:0))*m*Math.min(1,c+.2)*n):E=Math.max(x,E-(7+(E-x)*1.6)*n):E-=Math.sign(E)*Math.min(Math.abs(E),(4+Math.abs(E)*.25)*n),v&&(E-=Math.sign(E)*Math.min(Math.abs(E),6.5*n));let T=Math.abs(b);if(b*=Math.exp(-h*(v?.24:p?.35:1)*n),v&&Math.abs(t.steer)>.4&&E>13?t.dr+=n:(t.dr>.85&&!v&&E>10&&(t.bst=Math.max(t.bst,Math.min(.9,t.dr*.42)),this.fxq("boost",t.i)),t.dr=0),t.skid=(T>4.5||v&&E>8)&&!t.air?Math.min(1,T/9+.3):0,t.vx=S*E-M*b,t.vz=M*E+S*b,t.surf===mn&&this.w.race&&i.waves.length&&Sn.lat>i.tide(this.t)){let A=i.at(Sn.s);t.vx+=A.tz*7*n,t.vz-=A.tx*7*n}e.jump&&!t.jl&&!p&&(t.vy=Math.max(t.vy,0)*.4+t.jv,t.air=!0,t.y+=.02,this.fxq("jump",t.i))}t.jl=e.jump,t.x+=t.vx*n,t.z+=t.vz*n,this.walls(t),i.probe(t.x,t.z,Sn);let w=Sn.h;if(t.air){if(t.vy-=i.g*n,t.y+=t.vy*n,t.y<=w&&w>xe+1&&!(t.y<w-2.2&&t.vy<-2&&i.thin)){let T=-t.vy;t.y=w,t.air=!1,t.vy=0,T>7&&this.fxq("land",t.i,T)}}else{let T=t.y+(t.vy-i.g*n)*n;if(w>=T-.11&&w>xe+1){let A=(w-t.y)/n;t.vy=Wt(zt(t.vy,A,.5),-14,12),w-t.y>1.3?(t.x=t.px,t.z=t.pz,t.vx*=-.3,t.vz*=-.3):t.y=w}else t.air=!0,t.vy=Math.max(t.vy,0),t.y=T}if(t.gy=w,w>xe+1&&(t.lastG=w),w>xe+1){let A=Math.sin(t.yaw),P=Math.cos(t.yaw),D=i.probe(t.x+A*1.1,t.z+P*1.1,Me).h,I=i.probe(t.x-A*1.1,t.z-P*1.1,Me).h,F=i.probe(t.x-P*1.1,t.z+A*1.1,Me).h,B=i.probe(t.x+P*1.1,t.z-A*1.1,Me).h;t.pit=Math.min(D,I)<xe+1?0:Math.atan2(D-I,2*1.1),t.rol=Math.min(F,B)<xe+1?0:Math.atan2(F-B,2*1.1)}if(t.y<(t.lastG||0)-14)return this.fell(t);if(this.w.race){Sn.h>xe+1&&!t.air&&(t.safe=Sn.s);let T=Sn.s-t.ls;T>i.len/2&&(T-=i.len),T<-i.len/2&&(T+=i.len),Math.abs(T)<60&&(t.prog+=T,t.ls=Sn.s),t.s=Sn.s,t.lat=Sn.lat;let A=i.at(Sn.s).yaw;t.wrong=Math.cos(t.yaw-A)<-.3&&t.spd>5;let P=Math.floor(t.prog/i.len);if(P>t.lap&&!t.fin){t.lap=P;let D=this.t-t.lapT;t.lapT=this.t,(!t.best||D<t.best)&&(t.best=D),t.mis=Math.max(t.mis,2),this.emit(P>=this.o.laps?{e:"fin",v:t.i,t:this.t,lt:D}:{e:"lap",v:t.i,n:P,lt:D})}}else t.s=0,Et(t.x,t.z)>this.zone+1&&this.zone<i.R-1&&(t.zn=(t.zn||0)+n,t.zn>.5&&(t.zn=0,this.hurt(t,5,0,0,0,-1,"zone")));e.reset&&t.spd<14&&(e.reset=0,this.back(t,!0))}walls(t){let e=this.w;if(e.race){if(e.probe(t.x,t.z,Me),Me.lat===void 0)return;let n=e.B-(e.thin?t.r*.7:1);if(Math.abs(Me.lat)>n&&!(e.thin&&(e.isOpen(Me.s)||t.y<(t.lastG||0)-1))){let i=e.at(Me.s),r=Math.sign(Me.lat),a=-i.tz*r,o=i.tx*r,l=Math.abs(Me.lat)-n;if(l>14){this.back(t,!0);return}t.x-=a*l,t.z-=o*l;let c=t.vx*a+t.vz*o;c>0&&(t.vx-=a*c*1.35,t.vz-=o*c*1.35,c>5&&(this.fxq("scrape",t.i,c),t.vx*=.94,t.vz*=.94))}}else{let n=Et(t.x,t.z),i=e.R-1;if(n>i&&!(e.A.open&&e.gap(t.x,t.z))&&!(e.thin&&t.y<-1)){let r=t.x/n,a=t.z/n;t.x=r*i,t.z=a*i;let o=t.vx*r+t.vz*a;o>0&&(t.vx-=r*o*1.4,t.vz-=a*o*1.4,o>5&&this.fxq("scrape",t.i,o))}}for(let n of e.around(t.x,t.z).solid){let i=t.x-n.x,r=t.z-n.z,a=Et(i,r),o=n.r+t.r*.85;if(a<o&&t.y<(t.gy>xe+1?t.gy:0)+n.h){let l=i/(a||1),c=r/(a||1);t.x=n.x+l*o,t.z=n.z+c*o;let h=-(t.vx*l+t.vz*c);h>0&&(t.vx+=l*h*1.5,t.vz+=c*h*1.5,h>7&&(this.fxq("crash",t.i,h),this.hurt(t,(h-6)*.35,0,0,0,-1,"rock")))}}}fell(t){t.dead>0||(t.dead=1.3,t.why="fell",this.emit({e:"wreck",v:t.i,by:this.t-t.byT<6?t.by:-1,k:"fell"}))}back(t,e){let n=this.w;if(!t.out){if(n.race){let i=t.safe||t.s;for(let a of n.holes)i>a[0]-40&&i<a[1]+4&&(i=a[0]-42);let r=n.at(i,0);Object.assign(t,{x:r.x,y:r.y+.6,z:r.z,yaw:r.yaw})}else{let i=null,r=-1;for(let o=0;o<12;o++){let l=o/12*wt+.26,c=Math.min(58,this.zone-8),h=Math.sin(l)*c,u=Math.cos(l)*c,d=Math.min(...this.cars.filter(f=>f!==t&&!f.out).map(f=>Et(f.x-h,f.z-u)),99);d>r&&!n.solid.some(f=>Et(f.x-h,f.z-u)<f.r+3)&&(r=d,i=[h,u])}let a=n.probe(i[0],i[1],Me).h;Object.assign(t,{x:i[0],y:a+.6,z:i[1],yaw:Math.atan2(-i[0],-i[1])})}if(Object.assign(t,{px:t.x,py:t.y,pz:t.z,pyaw:t.yaw,vx:0,vy:0,vz:0,spin:0,air:!0,lastG:t.y,jumped:1,stun:0,bst:0,dead:0}),e){t.dead=0,t.why="";return}(t.why!=="fell"||!n.race)&&(t.hp=n.race?75:100,t.armor=n.race?t.armorMax*.5:t.armorMax,t.mis=Math.max(t.mis,2)),t.why="",t.fx.inv=Math.max(t.fx.inv,2.5);for(let i of["mini","big","anchor"])t.fx[i]=0;this.fxq("back",t.i)}}ghost(t,e){let n=t.net;if(!n||t.out)return;if(t.x+=t.vx*e,t.z+=t.vz*e,t.y+=t.vy*e,t.yaw+=t.yr*e,!t.air){let M=this.w.probe(t.x,t.z,Me).h;M>xe+1&&(t.y=zt(t.y,M,.4))}let i=Math.min(.25,Math.max(0,this.t-n.t)),r=n.x+n.vx*i,a=n.z+n.vz*i,o=n.y+(n.air?n.vy*i-this.w.g*i*i/2:0),l=1-Math.exp(-9*e),c=r-t.x,h=a-t.z;c*c+h*h>170?(t.x=t.px=r,t.z=t.pz=a,t.y=t.py=o):(t.x+=c*l,t.z+=h*l,t.y+=(o-t.y)*l),t.yaw=hn(t.yaw+hn(n.yaw+n.yr*i-t.yaw)*l),n.air&&(t.vy-=this.w.g*e);let u=this.w.probe(t.x,t.z,Me);t.gy=u.h,this.w.race&&(t.s=u.s,t.lat=u.lat),t.y<t.gy&&t.gy>xe+1&&(t.y=t.gy);let d=1.1,f=Math.sin(t.yaw),x=Math.cos(t.yaw),p=(M,E)=>this.w.probe(M,E,Me).h,m=p(t.x+f*d,t.z+x*d),g=p(t.x-f*d,t.z-x*d),v=p(t.x-x*d,t.z+f*d),S=p(t.x+x*d,t.z-f*d);t.pit=Math.min(m,g)<xe+1?0:Math.atan2(m-g,2.2),t.rol=Math.min(v,S)<xe+1?0:Math.atan2(v-S,2.2)}bumps(){let t=this.cars.map(e=>[e.x,e.z,e.vx,e.vz]);for(let e of this.cars)if(!(!this.owns(e)||e.dead>0||e.out))for(let n of this.cars){if(n===e||n.dead>0||n.out)continue;let i=t[e.i],r=t[n.i],a=i[0]-r[0],o=i[1]-r[1],l=Et(a,o)||.01,c=e.r+n.r;if(l>c||Math.abs(e.y-n.y)>1.5)continue;let h=a/l,u=o/l,d=n.mass*(n.fx.mini>0?.3:n.fx.big>0?1.6:1),f=e.mass*(e.fx.mini>0?.3:e.fx.big>0?1.6:1),x=d/(d+f),p=(c-l)*x;e.x+=h*p,e.z+=u*p;let m=(r[2]-i[2])*h+(r[3]-i[3])*u;if(m>0){let g=m*1.45*x;e.vx+=h*g,e.vz+=u*g,r[2]*h+r[3]*u>8&&m>8&&this.t-(e.ramT||-9)>.5?(e.ramT=this.t,e.spin+=(this.rnd()<.5?-1:1)*Math.min(3,m*.1*x),this.hurt(e,(m-6)*.9*x*(n.fx.inv>0?1.6:1),0,0,0,n.i,"ram"),this.emit({e:"ram",v:e.i,by:n.i,p:m})):m>4&&this.t-(e.ramT||-9)>.3&&(e.ramT=this.t,this.fxq("scrape",e.i,m))}}}hurt(t,e,n,i,r,a,o){if(t.dead>0||t.out||this.over)return;a>=0&&(t.by=a,t.byT=this.t);let l=t.fx.inv>0;if(n||i||r){let h=1/t.mass*(t.fx.mini>0?1.7:t.fx.big>0?.7:1)*(l?.15:1);t.vx+=n*h,t.vz+=i*h,t.spin+=Wt(r*h,-9,9),Math.abs(r*h)>2&&(t.stun=Math.max(t.stun,Math.min(1,.35+.22*h)))}if(l||t.fin)return;let c=Math.min(t.armor,e);t.armor-=c,t.hp=Math.max(0,t.hp-(e-c)),t.hitT=this.t,t.hp<=0&&(t.dead=3,t.why="wreck",this.emit({e:"wreck",v:t.i,by:this.t-t.byT<8?t.by:-1,k:o}))}leader(t){let e=null;for(let n of this.cars)n!==t&&!n.fin&&(!e||n.prog>e.prog)&&(e=n);return e}nearest(t,e=1e9){let n=null,i=e;for(let r of this.cars){if(r===t||r.dead>0||r.out||r.fin||t.team!==void 0&&r.team===t.team)continue;let a=Et(r.x-t.x,r.z-t.z);a<i&&(i=a,n=r)}return n}fire(t,e){let n=t.ginp||t.inp;if(t.dead>0||t.out){t.mgOn=0;return}if(t.aim=Wt(t.aim+(n.aim||0)*(t.side?3:2.4)*e,t.side?-99:-2.7,t.side?99:2.7),t.side&&(t.aim=hn(t.aim)),t.cd-=e,t.mgCd-=e,!this.race&&t.mis<2&&(t.misT+=e)>14&&(t.misT=0,t.mis++),t.mgOn=n.mg?1:0,n.mg&&t.mgCd<=0&&(t.mgCd=.1,this.bullet(t)),n.ms&&!t.mL&&t.mis>0&&t.cd<=0&&(t.cd=.35,this.launch(t,"mis")),t.mL=n.ms,n.sp&&!t.sL&&t.bag.length&&t.cd<=0){t.cd=.4;let i=t.bag[0].k;i==="laser"?this.beam(t):this.launch(t,i)}t.sL=n.sp}muzzle(t){let e=t.yaw+t.aim,n=Math.max(.6,t.size);return{dx:Math.sin(e),dz:Math.cos(e),x:t.x+Math.sin(e)*1.7*n,z:t.z+Math.cos(e)*1.7*n,y:t.y+.95*n}}along(t,e,n,i){let r=null,a=n,o=this.w;for(let l of o.solid){let c=l.x-e.x,h=l.z-e.z,u=c*e.dx+h*e.dz;u>0&&u<a&&Math.abs(c*e.dz-h*e.dx)<l.r*.9&&(a=u)}for(let l of this.cars){if(l===t||l.dead>0||l.out)continue;let c=l.x-e.x,h=l.z-e.z,u=c*e.dx+h*e.dz;u<0||u>a||Math.abs(c*e.dz-h*e.dx)<l.r+i&&Math.abs(l.y-t.y)<1.4+u*.12&&(a=u,r=l)}return[r,a]}bullet(t){let e=this.muzzle(t),n=(this.rnd()-.5)*.035,i=t.yaw+t.aim+n;e.dx=Math.sin(i),e.dz=Math.cos(i);let[r,a]=this.along(t,e,46,.25);this.fxq("mg",t.i,e.x,e.y,e.z,e.dx,e.dz,a,!!r),r&&this.emit({e:"hit",v:r.i,by:t.i,k:"mg",kx:e.dx*1.1,kz:e.dz*1.1,d:1.1,s:(this.rnd()-.5)*1.2})}beam(t){let e=this.muzzle(t),[n,i]=this.along(t,e,95,.5);this.emit({e:"beam",v:t.i,x:e.x,y:e.y,z:e.z,dx:e.dx,dz:e.dz,d:i}),n&&this.emit({e:"hit",v:n.i,by:t.i,k:"laser",kx:e.dx*7,kz:e.dz*7,d:19,s:(this.rnd()<.5?-1:1)*4})}launch(t,e){let n=this.muzzle(t),i=-1;if(e==="heat"){let r=this.nearest(t);i=r?r.i:-1}if(e==="blue"){let r=this.leader(t);i=r?r.i:-1}this.emit({e:"fire",v:t.i,k:e,id:this.me+"."+ ++this.sid,x:n.x,y:n.y,z:n.z,dx:n.dx,dz:n.dz,vx:t.vx,vz:t.vz,tg:i,t:this.t})}add(t,e,n,i){let r=Do[t.k==="spread"?"pel":t.k],a=this.cars[t.v],o=Math.max(0,t.vx*n+t.vz*i),l={id:t.id+(e===void 0?"":":"+e),k:t.k==="spread"?"pel":t.k,S:r,by:t.v,x:t.x,y:t.y,z:t.z,px:t.x,py:t.y,pz:t.z,dx:n,dz:i,v:r.v+o*(t.k==="bomb"?1:.6),vy:t.k==="bomb"?8.5:0,life:r.life,tg:t.tg,off:t.y-this.w.probe(t.x,t.z,Me).h,trail:0};t.k==="bomb"&&(l.vx=n*r.v+t.vx*.9,l.vz=i*r.v+t.vz*.9),(l.off>3||l.off<0)&&(l.off=Wt(l.off,.7,3)),this.shots.push(l);let c=Wt(this.t-t.t,0,.25);for(let h=0;h<c;h+=js)this.flyOne(l,js);return l}fly(t){for(let e of this.shots)e.done||this.flyOne(e,t);this.shots=this.shots.filter(e=>!e.done),this.drops=this.drops.filter(e=>this.t<e.until),this.gone.size>200&&this.gone.clear()}flyOne(t,e){let n=this.w;if(t.life-=e,t.k==="bomb")t.vy-=20*e,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=t.vy*e;else{if(t.S.turn&&t.tg>=0){let a=this.cars[t.tg];if(!a||a.out||a.dead>0)t.k==="heat"&&(t.tg=-1);else{let o=a.x-t.x,l=a.z-t.z,c=Et(o,l);if(t.near=c,n.race&&c>24){n.probe(t.x,t.z,Me);let f=a.s-Me.s;f>n.len/2&&(f-=n.len),f<-n.len/2&&(f+=n.len);let x=n.at(Me.s+(f<0&&t.k==="heat"?-1:1)*(t.k==="blue"?20:14));o=x.x-t.x,l=x.z-t.z}let h=Math.atan2(t.dx,t.dz),u=hn(Math.atan2(o,l)-h),d=h+Wt(u,-t.S.turn*e,t.S.turn*e);t.dx=Math.sin(d),t.dz=Math.cos(d),t.k==="heat"&&n.race&&c>24&&(t.off=zt(t.off,.95,.05)),t.k==="blue"&&(t.off=zt(t.off,c>26?3.4:.9,.08))}}t.x+=t.dx*t.v*e,t.z+=t.dz*t.v*e}n.probe(t.x,t.z,Me);let i=Me.h,r=n.race?Math.abs(Me.lat)>n.B+(n.thin?3:1.5):Me.lat>n.R+2;if(t.k!=="bomb"){if(i>xe+1&&(t.y=zt(t.y,i+t.off,1-Math.exp(-14*e))),r&&t.k!=="blue"&&!n.thin)return this.end(t);if(t.k!=="blue"){for(let a of n.around(t.x,t.z).solid)if(Et(a.x-t.x,a.z-t.z)<a.r)return this.end(t)}}else{if(i>xe+1&&t.y<=i+.3&&t.vy<0)return t.y=i+.3,this.end(t);if(t.y<-60)return this.end(t,1)}if(t.life<=0)return this.end(t,t.k!=="bomb"&&t.k!=="mis"&&t.k!=="heat"&&t.k!=="blue");if(t.S.life-t.life>.05)for(let a of this.cars){if(!this.owns(a)||a.i===t.by||a.dead>0||a.out||t.k==="blue"&&a.i!==t.tg)continue;let o=t.S.r+a.r;if(Et(a.x-t.x,a.z-t.z)<o&&t.y-a.y<1.9*Math.max(.7,a.size)&&t.y-a.y>-.35-(a.air?0:1)){this.emit({e:"boom",id:t.id,k:t.k,v:a.i,by:t.by,x:t.x,y:t.y,z:t.z,dx:t.dx||0,dz:t.dz||0});return}}}end(t,e){if(t.done=1,e||!t.S.area){this.fxq("fizz",t.k,t.x,t.y,t.z);return}this.blast({k:t.k,by:t.by,x:t.x,y:t.y,z:t.z,v:-1})}blast(t){let e=Do[t.k];this.fxq("boom",t.k,t.x,t.y,t.z);for(let n of this.cars){if(!this.owns(n)||n.dead>0||n.out)continue;let i=n.x-t.x,r=n.z-t.z,a=Et(i,r),o=n.i===t.v;if(!o&&(a>e.area+n.r||Math.abs(n.y-t.y)>3+(t.k==="bomb"?1.5:0)-(n.air?1.6:0)||n.i===t.by&&t.k!=="bomb"))continue;let l=o?1:.75*(1-a/(e.area+n.r))+.15,c=o&&t.dx?t.dx:i/(a||1),h=o&&t.dx?t.dz:r/(a||1);n.air||(n.vy=3.2*l/n.mass,n.vy>1&&(n.air=!0,n.y+=.03)),this.hurt(n,e.dmg*l,c*e.kick*l,h*e.kick*l,(this.rnd()<.5?-1:1)*7*l,t.by,t.k)}}hazards(t){let e=this.w,n=this.t;for(let i of this.cars){if(!this.owns(i)||i.dead>0||i.out)continue;let r=i.y-(i.gy>xe+1?i.gy:i.y);for(let a of e.around(i.x,i.z).low){let o=i.x-a.x,l=i.z-a.z,c=o*Math.sin(a.yaw)+l*Math.cos(a.yaw);Math.abs(-o*Math.cos(a.yaw)+l*Math.sin(a.yaw))<a.w+.3&&Math.abs(c)<.8+i.r*.5&&r<a.h&&n-(i.lowT||-9)>1.2&&(i.lowT=n,i.vx*=.35,i.vz*=.35,i.vy=4.5,i.air=!0,i.y+=.05,this.hurt(i,5,0,0,(this.rnd()-.5)*5,-1,"log"),this.fxq("crash",i.i,12))}if(i.fx.inv<=0)for(let a of e.move){if(e.mover(a,n,je),!je.on)continue;let o=i.x-je.x,l=i.z-je.z;if(o*o+l*l>400)continue;let c=i.y-je.y;if(a.ty==="gate"){let u=o*Math.sin(a.yaw)+l*Math.cos(a.yaw);Math.abs(u)<1&&r<je.h&&n-(i.gateT||-9)>1.5&&(i.gateT=n,i.vx*=.45,i.vz*=.45,this.hurt(i,8,0,0,5,-1,"beam"),this.fxq("zap",i.i));continue}if(a.ty==="geyser"){Et(o,l)<a.r+.5&&r<1.5&&(i.air=!0,i.y+=.05,i.vy=9,n-(i.gyT||-9)>1.5&&(i.gyT=n,this.hurt(i,4,0,0,(this.rnd()-.5)*6,-1,"geyser"),this.fxq("steam",i.i)));continue}let h=Et(o,l);if(h<a.r+i.r*.8&&c<je.h&&c>-je.h&&n-(i.mvT||-9)>1){i.mvT=n;let u=o/(h||1),d=l/(h||1),f={crab:4,pigeons:2,ball:6,boar:9,log:12,snowball:13,asteroid:13,devil:8,camel:8,taxi:13,drone:9}[a.k]||8;if(a.k==="pigeons"){i.vx*=.75,i.vz*=.75,this.fxq("feathers",i.i);continue}i.vx=i.vx*.5,i.vz=i.vz*.5,a.k==="devil"&&(i.vy=6,i.air=!0,i.y+=.05),this.hurt(i,a.k==="crab"?2:a.k==="ball"?0:7,u*f,d*f,(this.rnd()<.5?-1:1)*(a.k==="devil"?9:5),-1,a.k),this.fxq("bonk",i.i,a.k)}}for(let a of this.drops){if(n<a.at||a.hit?.has(i.i))continue;let o=Et(i.x-a.x,i.z-a.z),l=a.w==="banana"||a.w==="fish"||a.w==="slime";if(!(o>(l?1.3:3.4)+i.r*.7||r>(l?.8:1.6))&&((a.hit||=new Set).add(i.i),!(i.fx.inv>0))){if(this.emit({e:"splat",v:i.i,w:a.w,id:a.id}),l&&a.w!=="slime"&&(a.until=0),(a.w==="banana"||a.w==="fish")&&(i.vx*=.6,i.vz*=.6,this.hurt(i,1,0,0,8,-1,a.w)),(a.w==="slime"||a.w==="wrap")&&(i.wrapT=2),a.w==="snow"){let c=o||1;i.vx*=.6,i.vz*=.6,this.hurt(i,4,(i.x-a.x)/c*7,(i.z-a.z)/c*7,5,-1,"snow")}a.w==="fire"&&this.hurt(i,7,(i.x-a.x)/(o||1)*6,(i.z-a.z)/(o||1)*6,4,-1,"fire"),a.w==="zap"&&(i.vx*=.5,i.vz*=.5,this.hurt(i,5,0,0,7,-1,"zap")),a.w==="worm"&&(i.vy=7.5,i.air=!0,i.y+=.05,this.hurt(i,8,(i.x-a.x)/(o||1)*5,(i.z-a.z)/(o||1)*5,6,-1,"worm"))}}}this.host&&this.w.beasts.forEach((i,r)=>{if(i.cd-=t,i.cd>0)return;let a=this.cars.filter(d=>d.dead<=0&&!d.out&&!d.fin&&d.spd>6&&Et(d.x-i.x,d.z-i.z)<i.range);if(!a.length)return;let o=a[this.rnd.i(a.length)],l=i.w==="worm"?1.15:.95;i.cd=5.5+this.rnd()*4;let c=o.x+o.vx*l+(this.rnd()-.5)*8,h=o.z+o.vz*l+(this.rnd()-.5)*8,u=e.probe(c,h,Me).h;u<xe+1||e.race&&Math.abs(Me.lat)>e.hw+1||this.emit({e:"beast",i:r,id:++this.sid,x:c,y:u,z:h,t:this.t,fl:l})})}picks(){let t=this.w;for(let e of this.cars)if(!(!this.owns(e)||e.dead>0||e.out||e.fin))for(let n of t.around(e.x,e.z).items)n.off>this.t||Et(n.x-e.x,n.z-e.z)>1.5+e.r||Math.abs(e.y-n.y)>3||!n.pw&&e.bag.length>=2||(this.host?this.emit({e:"took",i:n.i,v:e.i}):n.ask>this.t||(n.ask=this.t+.6,this.link({e:"take",i:n.i,v:e.i})))}ranks(){let t=[...this.cars].sort((e,n)=>e.fin&&n.fin?e.fin-n.fin:e.fin?-1:n.fin?1:n.prog-e.prog);t.forEach((e,n)=>e.place=n+1),this.order=t}referee(){if(this.race){let t=this.cars.filter(n=>!n.fin),e=t.filter(n=>!n.bot);!this.endAt&&this.cars.some(n=>n.fin)&&(this.endAt=this.t+45),(!t.length||this.endAt&&this.t>this.endAt||!e.length&&this.cars.some(n=>!n.bot&&n.fin)&&this.t>Math.max(...this.cars.map(n=>n.bot?0:n.fin))+3.5)&&this.emit({e:"over",l:this.table()})}else this.cars.filter(e=>!e.out).length<=1&&this.cars.length>1&&(this.dn=(this.dn||0)+js,this.dn>1.5&&this.emit({e:"over",l:this.table()}))}table(){return this.race?(this.ranks(),this.order.map(t=>({v:t.i,t:t.fin||0,best:t.best,kills:t.kills,wrecks:t.wrecks}))):[...this.cars].sort((t,e)=>(t.out?t.outT:1e9)<(e.out?e.outT:1e9)?1:(t.out?t.outT:1e9)>(e.out?e.outT:1e9)?-1:e.kills-t.kills).map(t=>({v:t.i,kills:t.kills,lives:t.lives,wrecks:t.wrecks}))}apply(t){let e=this.cars[t.v];switch(t.e){case"fire":{if(this.over||!e)return;if(t.k==="mis"?e.mis=Math.max(0,e.mis-1):this.spend(e),t.k==="spread")for(let n=-3;n<=3;n++){let i=Math.atan2(t.dx,t.dz)+n*.1;this.add(t,n,Math.sin(i),Math.cos(i))}else this.add(t,void 0,t.dx,t.dz);this.fxq("fire",t.v,t.k,t.x,t.y,t.z,t.tg);break}case"beam":this.spend(e),this.fxq("beam",t.v,t.x,t.y,t.z,t.dx,t.dz,t.d);break;case"hit":this.owns(e)&&this.hurt(e,t.d,t.kx,t.kz,t.s,t.by,t.k),this.fxq("hit",t.v,t.k,t.by);break;case"boom":{let n=this.shots.find(i=>i.id===t.id);if(n&&(n.done=1),this.gone.has(t.id))return;this.gone.add(t.id),t.k==="pel"?(this.owns(e)&&this.hurt(e,Do.pel.dmg,t.dx*Do.pel.kick,t.dz*Do.pel.kick,(this.rnd()-.5)*2,t.by,"spread"),this.fxq("hit",t.v,"spread",t.by)):t.k==="mini"||t.k==="big"||t.k==="anchor"?(this.owns(e)&&e.fx.inv<=0&&e.dead<=0&&(e.by=t.by,e.byT=this.t,e.fx[t.k]=t.k==="anchor"?5:15,t.k==="mini"&&(e.fx.big=0),t.k==="big"&&(e.fx.mini=0)),this.fxq("curse",t.v,t.k,t.by)):(this.blast(t),this.fxq("hit",t.v,t.k,t.by));break}case"take":this.host&&this.w.items[t.i]&&this.w.items[t.i].off<=this.t&&e&&e.dead<=0&&this.emit({e:"took",i:t.i,v:t.v});break;case"took":{let n=this.w.items[t.i],i=this.w.kind(n);n.n++,n.off=this.t+(this.race?5:9),n.pw?(i==="speed"&&(e.fx.speed=15),i==="inv"&&(e.fx.inv=15),i==="armor"&&(e.armorMax+=e.V.A*.05,e.armor=Math.min(e.armorMax,e.armor+e.V.A*.05))):e.bag.length<2&&e.bag.push({k:i,n:oh[i].n}),this.fxq("took",t.v,i,n.pw,n.x,n.y,n.z);break}case"wreck":{e.wrecks++,e.bag=[],this.owns(e)||(e.dead=t.k==="fell"?1.3:3);let n=this.cars[t.by];n&&n!==e&&n.kills++,this.race||(e.lives--,e.lives<=0&&(e.out=!0,e.outT=this.t)),this.fxq("wreck",t.v,t.by,t.k);break}case"lap":this.fxq("lap",t.v,t.n,t.lt),this.owns(e)||(e.lap=t.n,(!e.best||t.lt<e.best)&&(e.best=t.lt),e.mis=Math.max(2,e.mis));break;case"fin":e.fin=t.t,e.lap=this.o.laps,(!e.best||t.lt<e.best)&&(e.best=t.lt),this.fins++,e.finP=this.fins,this.fxq("fin",t.v,this.fins);break;case"beast":{let n=this.w.beasts[t.i],i=n.w==="banana"||n.w==="fish"||n.w==="slime";n.at=t.t,n.tx=t.x,n.tz=t.z,this.drops.push({id:t.id,w:n.w,b:n,x:t.x,y:t.y,z:t.z,t0:t.t,at:t.t+t.fl,until:t.t+t.fl+(i?8:.5)}),this.fxq("beast",t.i,n.k);break}case"splat":{let n=this.drops.find(i=>i.id===t.id);n&&(n.w==="banana"||n.w==="fish")&&(n.until=0),this.fxq("splat",t.v,t.w);break}case"ram":this.fxq("ram",t.v,t.by,t.p);break;case"snd":t.k==="boost"&&this.fxq("boost",t.v);break;case"own":e.own=t.o,e.gun=t.g,e.bot=t.b,e.gbot=t.gb,e.net=null,t.n&&this.fxq("note",t.n);break;case"over":this.over||(this.over=t.l,this.fxq("over"));break}}spend(t){let e=t.bag[0];e&&--e.n<=0&&t.bag.shift()}pack(){let t=i=>Math.round(i*100)/100,e=[],n=[];for(let i of this.cars)this.owns(i)&&e.push([i.i,t(i.x),t(i.y),t(i.z),t(i.vx),t(i.vy),t(i.vz),t(i.yaw*10)/10,t(-i.steer*i.turn+i.spin),(i.air?1:0)|(i.hb?2:0)|(i.thr?4:0),t(i.steer),t(i.armor),t(i.armorMax),t(i.hp),ia.map(r=>t(i.fx[r])),t(i.prog),t(Math.max(0,i.dead)),t(i.skid||0)]),this.arms(i)&&n.push([i.i,t(i.aim),i.mgOn]);return{t:t(this.t),L:e,A:n}}unpack(t,e){if(!(Math.abs(t.t)>1e6||!Array.isArray(t.L))){for(let n of t.L){let i=this.cars[n[0]];if(!i||this.owns(i)||e!==void 0&&i.own!==e)continue;let r={t:t.t,x:n[1],y:n[2],z:n[3],vx:n[4],vy:n[5],vz:n[6],yaw:n[7],yr:n[8],air:n[9]&1};i.net&&t.t<i.net.t||(i.net=r,i.vx=r.vx,i.vy=r.vy,i.vz=r.vz,i.yr=r.yr,i.air=!!r.air,i.hb=n[9]&2,i.thr=n[9]&4?1:0,i.steer=n[10],i.armor=n[11],i.armorMax=n[12],i.hp=n[13],ia.forEach((a,o)=>i.fx[a]=n[14][o]),i.fin||(i.prog=n[15]),i.dead=n[16],i.skid=n[17])}for(let n of t.A||[]){let i=this.cars[n[0]];i&&!this.arms(i)&&(e===void 0||i.gun===e)&&(i.aimN=n[1],i.aim=hn(i.aim+hn(n[1]-i.aim)*.6),i.mgOn=n[2])}}}drop(t,e){if(this.host)for(let n of this.cars)(n.own===t||n.gun===t)&&this.emit({e:"own",v:n.i,o:n.own===t?0:n.own,g:n.gun===t?0:n.gun,b:n.own===t?!0:n.bot,gb:n.gun===t?!0:n.gbot,n:e})}think(t,e){let n=t.ai||={lat:(this.rnd()-.5)*7,next:0,want:0,jt:0},i=this.w,r=t.inp,a=t.fin?1:this.o.skill??1;Object.assign(r,{thr:1,brk:0,hand:0,jump:0,steer:0}),t.pace=[.84,.92,.985][a];let o,l,c=this.t;if(i.race){let u=this.cars.filter(v=>!v.bot&&!v.fin);if(u.length){let v=t.prog-Math.max(...u.map(S=>S.prog));t.pace*=Wt(1-v*.0011,.9,1.07)}c>n.next&&(n.next=c+1.5+this.rnd()*2,n.want=(this.rnd()-.5)*9);let d=i.N,f=8+t.spd*.42,x=n.want,p=i.K[Math.floor((t.s+f)/i.ds)%d];x=Wt(x-p*90,-i.hw+2,i.hw-2);for(let v of i.items){if(v.off>c)continue;let S=v.x-t.x,M=v.z-t.z,E=Et(S,M);if(E<34&&E>4&&S*Math.sin(t.yaw)+M*Math.cos(t.yaw)>E*.85&&(v.pw||t.bag.length<2)){let b=i.probe(v.x,v.z,Me);if(Math.abs(b.lat-t.lat)<5){x=b.lat;break}}}let m=(v,S,M,E)=>{let b=i.probe(v,S,Me),_=b.s-t.s;if(_<-i.len/2&&(_+=i.len),_>1&&_<26){let w=b.lat-x,T=M+t.r+.8;Math.abs(w)<T&&(x=Wt(b.lat-(w>=0?1:-1)*T,-i.hw+1.2,i.hw-1.2)),E&&_<t.spd*.3&&Math.abs(b.lat-t.lat)<M+t.r&&this.rnd()<.1+a*.12&&(r.jump=1)}};for(let v of i.solid)Math.abs(v.x-t.x)<28&&Math.abs(v.z-t.z)<28&&m(v.x,v.z,v.r);for(let v of i.low)Math.abs(v.x-t.x)<28&&Math.abs(v.z-t.z)<28&&m(v.x,v.z,v.w,1);for(let v of this.drops)Math.abs(v.x-t.x)<28&&Math.abs(v.z-t.z)<28&&m(v.x,v.z,1.6,v.w==="banana");for(let v of i.patch)(v.k===Ee||v.k===is)&&Math.abs(v.x-t.x)<28&&Math.abs(v.z-t.z)<28&&m(v.x,v.z,v.r*.7);for(let v of i.move)i.mover(v,c+.4,je),je.on&&Math.abs(je.x-t.x)<28&&Math.abs(je.z-t.z)<28&&(v.ty==="gate"?m(je.x,je.z,0,1):m(je.x,je.z,v.r||2,je.h<1.4)),v.ty==="gate"&&je.on&&Et(je.x-t.x,je.z-t.z)<t.spd*.3&&this.rnd()<.1+a*.12&&(r.jump=1);(i.isOpen(t.s+f)||i.isOpen(t.s))&&(x=Wt(x,-4,4));let g=i.at(t.s+f,x);o=g.x,l=g.z}else{let u=this.nearest(t),d=null,f=1e9;if(t.bag.length<1||t.hp+t.armor<60)for(let A of i.items){if(A.off>c)continue;let P=Et(A.x-t.x,A.z-t.z);P<f&&Et(A.x,A.z)<this.zone-3&&(f=P,d=A)}let x=d&&(!u||f<45)?d:u||{x:0,z:0};if(o=x.x,l=x.z,x===u){let A=Et(u.x-t.x,u.z-t.z);if(A<14&&t.mass<u.mass*1.1){let P=t.i%2?1:-1;o+=(u.z-t.z)/A*14*P,l-=(u.x-t.x)/A*14*P}}let p=this.zone-5,m=Et(o,l);m>p&&(o*=p/m,l*=p/m),Et(t.x,t.z)>this.zone-6&&(o=0,l=0);let g=o-t.x,v=l-t.z,S=Et(g,v)||1,M=g/S,E=v/S,b=i.A.pit?[...i.solid,{x:0,z:0,r:i.A.pit+2}]:i.solid,_=0,w=1e9;for(let A of b){let P=A.x-t.x,D=A.z-t.z,I=P*M+D*E;if(I<0||I>Math.min(24,S)||I>w)continue;let F=P*E-D*M;Math.abs(F)<A.r+t.r+1&&(w=I,_=F>=0?-1:1)}_&&(o=t.x+M*10+E*_*12,l=t.z+E*10-M*_*12);let T=t.spd;i.A.open&&Et(t.x+t.vx*.9,t.z+t.vz*.9)>i.R-4&&T>10&&(r.brk=1,r.thr=0)}let h=hn(Math.atan2(o-t.x,l-t.z)-t.yaw);r.steer=Wt(-h*2.4,-1,1),Math.abs(h)>.75&&t.spd>16&&(r.hand=Math.abs(h)>1.1?1:0,Math.abs(h)>1&&(r.thr=.3));for(let u of this.shots)if(u.by!==t.i&&!u.seen?.has(t.i)&&u.k!=="pel"){let d=t.x-u.x,f=t.z-u.z,x=Et(d,f);x<11&&(u.dx||0)*d+(u.dz||0)*f>x*.9&&((u.seen||=new Set).add(t.i),this.rnd()<[.1,.28,.5][a]&&(r.jump=1))}t.spd<1.5&&c>1?t.stuck+=e:t.stuck=Math.max(0,t.stuck-e*2),t.stuck>1.1&&(t.rev=.9,t.stuck=0,t.tries=(t.tries||0)+1,t.tries>3&&(t.tries=0,r.reset=1)),t.spd>12&&(t.tries=0),t.rev>0&&(t.rev-=e,r.thr=0,r.brk=1,r.steer=-r.steer)}shoot(t,e){let n=t.gbot&&t.side?t.ginp||={...No}:t.inp,i=this.o.skill??1,r=t.gai||={next:1+this.rnd()*3,err:0};if(n.mg=n.ms=n.sp=0,n.aim=0,t.fin||this.over)return;let a=this.nearest(t,60);if(!a){n.aim=Wt(-t.aim*3,-1,1),t.bag[0]&&t.bag[0].k==="blue"&&this.t>r.next&&(n.sp=1,r.next=this.t+2);return}let o=Et(a.x-t.x,a.z-t.z),l=o/62,c=a.x+(a.vx-t.vx*.3)*l,h=a.z+(a.vz-t.vz*.3)*l;(this.t>r.eT||!r.eT)&&(r.eT=this.t+.7,r.err=(this.rnd()-.5)*[.3,.16,.07][i]);let u=Wt(hn(Math.atan2(c-t.x,h-t.z)-t.yaw+r.err),t.side?-4:-2.6,t.side?4:2.6),d=hn(u-t.aim);n.aim=Wt(d*6,-1,1);let f=Math.abs(d)<.07+1.2/o;if(f&&o<38&&(n.mg=this.t%2.4<[.5,1,1.6][i]?1:0),f&&this.t>r.next){let x=t.bag[0]?.k;x&&o<(x==="bomb"?34:50)&&(x!=="bomb"||o>12)&&!(x==="blue"&&t.place===1)?n.sp=1:t.mis>0&&o<45&&(n.ms=1),r.next=this.t+[4.5,3,1.9][i]*(.6+this.rnd())}}};var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},n_=new Vs(-1,1,1,-1,0,1),ed=class extends ae{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},i_=new ed,Ms=class{constructor(t){this._mesh=new Lt(i_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,n_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ra=class extends Wn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ki.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ms(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Uo=class extends Wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},lh=class extends Wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ch=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ra(sa),this.copyPass.material.blending=Yi,this.timer=new uo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Uo!==void 0&&(a instanceof Uo?n=!0:a instanceof lh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hh=class extends Wn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var rm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var aa=class s extends Wn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,a,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new We(r,a,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new We(r,a,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=rm;this.highPassUniforms=Ki.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ki.clone(sa.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,premultipliedAlpha:!0,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new we,this._fsQuad=new Ms(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new _e({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};aa.BlurDirectionX=new st(1,0);aa.BlurDirectionY=new st(0,1);var Fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var uh=class extends Wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ki.clone(Fo.uniforms),this.material=new qr({name:Fo.name,uniforms:this.uniforms,vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader}),this._fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function om(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ae;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==s[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(u.morphAttributes[x]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=am(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let p=0;p<a[h].length;++p)f.push(a[h][p][d]);let x=am(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function am(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ne(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let p=h.getComponent(d,x);o.setComponent(d+u,x,p)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var s_=new Float64Array(1),FS=new Int32Array(s_.buffer);var zo=new U;function ti(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;zo.copy(t),zo[n]=0,zo.normalize();let c=.5*a/(a+o),h=1-zo.angleTo(s)/l;return Math.sign(zo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var dh=class s extends In{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,p=new U,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/x)){case 0:p.set(1,0,0),f[v+0]=ti(p,c,"z","y",r,n),f[v+1]=1-ti(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[v+0]=1-ti(p,c,"z","y",r,n),f[v+1]=1-ti(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[v+0]=1-ti(p,c,"x","z",r,t),f[v+1]=ti(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[v+0]=1-ti(p,c,"x","z",r,t),f[v+1]=1-ti(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[v+0]=1-ti(p,c,"x","y",r,t),f[v+1]=1-ti(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[v+0]=ti(p,c,"x","y",r,t),f[v+1]=1-ti(p,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Oo=new Mt,Bo=new re,fh=new _n,lm=new cn,cm=new U,oa=new U,xi={};function hm(){return Object.assign(xi,{paint:new pi({vertexColors:!0,roughness:.32,metalness:.15,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.1}),matte:new de({vertexColors:!0,roughness:.78,metalness:0}),soft:new pi({vertexColors:!0,roughness:.85,sheen:.6,sheenRoughness:.5,sheenColor:new Mt(.5,.5,.5)}),metal:new de({vertexColors:!0,roughness:.26,metalness:.95,envMapIntensity:1.2}),dark:new de({vertexColors:!0,roughness:.62,metalness:.25}),glow:new we({vertexColors:!0,toneMapped:!1}),glass:new pi({vertexColors:!0,roughness:.05,metalness:.1,transparent:!0,opacity:.42,clearcoat:1,envMapIntensity:1.6}),flat:new de({vertexColors:!0,roughness:.9,flatShading:!0}),leaf:new de({vertexColors:!0,roughness:.8,side:ce})}),xi}var y={box:(s,t,e,n=.06,i=3)=>new dh(s,t,e,i,Math.min(n,s/2.01,t/2.01,e/2.01)),sph:(s=1,t=20,e=14)=>new Gn(s,t,e),ico:(s=1,t=1)=>new eo(s,t),cyl:(s,t,e,n=18,i=!1)=>new Ln(s,t,e,n,1,i),cone:(s,t,e=14)=>new Xa(s,t,e),cap:(s,t,e=12)=>new Wa(s,t,6,e),tor:(s,t,e=Math.PI*2,n=24)=>new fi(s,t,10,n,e),disc:(s,t=24)=>new ks(s,t),plane:(s,t)=>new Ke(s,t),lathe:(s,t=24)=>new no((s[0][1]>s[s.length-1][1]?[...s].reverse():s).map(e=>new st(...e)),t),tube:(s,t,e=24,n=8)=>new so(new Vr(s.map(i=>new U(...i))),e,t,n),dome:(s,t=20,e=10,n=Math.PI/2)=>new Gn(s,t,e,0,Math.PI*2,0,n)},ct=class{constructor(){this.p={}}add(t,e,n=[0,0,0],i,r=1,a="matte",o){if(t.index===null){let u=t.attributes.position.count,d=new Uint32Array(u);for(let f=0;f<u;f++)d[f]=f;t.setIndex(new Ne(d,1))}fh.set(...i||[0,0,0]),Array.isArray(r)?oa.set(...r):oa.setScalar(r),Bo.compose(cm.set(...n),lm.setFromEuler(fh),oa);let l=t.attributes.position,c=l.count,h=new Float32Array(c*3);Oo.set(e);for(let u=0;u<c;u++){let d=o?o(l.getX(u),l.getY(u),l.getZ(u)):1;d&&d.isColor?(h[u*3]=d.r,h[u*3+1]=d.g,h[u*3+2]=d.b):(h[u*3]=Oo.r*d,h[u*3+1]=Oo.g*d,h[u*3+2]=Oo.b*d)}if(t.applyMatrix4(Bo),Bo.determinant()<0){let u=t.index.array;for(let d=0;d<u.length;d+=3){let f=u[d];u[d]=u[d+1],u[d+1]=f}}t.setAttribute("color",new Ne(h,3));for(let u of Object.keys(t.attributes))["position","normal","color"].includes(u)||t.deleteAttribute(u);return t.morphAttributes={},t.clearGroups&&t.clearGroups(),(this.p[a]||=[]).push(t),this}geos(){let t={};for(let e in this.p)t[e]=this.p[e].length>1?om(this.p[e]):this.p[e][0];return t}build(t=!0){let e=new Xt,n=this.geos();for(let i in n){let r=new Lt(n[i],xi[i]);r.castShadow=t&&i!=="glow"&&i!=="glass",r.receiveShadow=i!=="glow",e.add(r)}return e}};function la(s,t,e=!0,n=!1){let i=new Xt,r=s.geos();if(!t.length)return i;for(let a in r){let o=new Pn(r[a],xi[a],t.length);t.forEach((l,c)=>{fh.set(l.rx||0,l.ry||0,l.rz||0),Array.isArray(l.s)?oa.set(...l.s):oa.setScalar(l.s??1),Bo.compose(cm.set(l.x,l.y,l.z),lm.setFromEuler(fh),oa),o.setMatrixAt(c,Bo),l.c&&o.setColorAt(c,Oo.set(l.c))}),o.castShadow=e&&a!=="glow"&&a!=="glass",o.receiveShadow=a!=="glow",o.computeBoundingSphere(),o.frustumCulled=!0,i.add(o)}return i}function ss(s,t,e=130,n=!0){let i=new Xt,r=new Map;for(let o of t){let l=Math.floor(o.x/e)+","+Math.floor(o.z/e);(r.get(l)||r.set(l,[]).get(l)).push(o)}let a=null;for(let o of r.values()){let l=s();a?l.geos=()=>a:(a=l.geos(),l.geos=()=>a),i.add(la(l,o,n))}return i}var Be=(s,t)=>{let e=new Mt(s);return t<1?e.multiplyScalar(t):e.lerp(new Mt("#fff"),t-1)};var vi=(s,t)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]},Re={},um=8,dm=s=>um=s,yi=(s,t=!0,e=!0)=>{let n=new Wi(s);return t&&(n.colorSpace=nn),e&&(n.wrapS=n.wrapT=Ir),n.anisotropy=um,n};function id(){if(Re.det)return Re.det;let s=256,[t,e]=vi(s,s),n=e.createImageData(s,s),i=new Float32Array(s*s),r=8,a=(o,l,c,h)=>{let u=Math.floor(o),d=Math.floor(l),f=o-u,x=l-d,p=f*f*(3-2*f),m=x*x*(3-2*x),g=(v,S)=>{let M=Math.sin((v%c+c)%c*127.1+(S%c+c)%c*311.7+h*74.7)*43758.5453;return M-Math.floor(M)};return(g(u,d)*(1-p)+g(u+1,d)*p)*(1-m)+(g(u,d+1)*(1-p)+g(u+1,d+1)*p)*m};for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=0,h=.5,u=r;for(let d=0;d<5;d++)c+=h*a(l/s*u,o/s*u,u,d),h*=.55,u*=2;i[o*s+l]=c}for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=o*s+l,h=i[o*s+(l+1)%s]-i[o*s+(l+s-1)%s],u=i[(o+1)%s*s+l]-i[(o+s-1)%s*s+l];n.data[c*4]=Math.min(255,Math.max(0,(i[c]-.1)*300)),n.data[c*4+1]=128+h*900,n.data[c*4+2]=128+u*900,n.data[c*4+3]=255}return e.putImageData(n,0,0),Re.det=yi(t,!1)}var Xn=(s,t,e,n,i,r,a,o=.35,l=1)=>{let c=Xe(l);s.globalAlpha=o;for(let h=0;h<n;h++){s.fillStyle=i[h%i.length];let u=c.r(r,a),d=c()*t,f=c()*e;for(let[x,p]of[[0,0],[t,0],[-t,0],[0,e],[0,-e]])d+x<-u||d+x>t+u||f+p<-u||f+p>e+u||(s.beginPath(),s.ellipse(d+x,f+p,u,u*c.r(.6,1),h,0,wt),s.fill())}s.globalAlpha=1};function sd(s,t){if(Re["r"+s+t])return Re["r"+s+t];let e=1024,n=1024,[i,r]=vi(e,n),[a,o]=vi(e,n),l=!1,c=.85,h=0,u=Xe(4);o.fillStyle="#000",o.fillRect(0,0,e,n);let d=(p,m,g,v)=>{if(!t)if(r.fillStyle=g,!v)r.fillRect(p-m/2,0,m,n);else for(let S=0;S<v;S++)r.fillRect(p-m/2,S*n/v,m,n/v*.55)};if(s==="asphalt"){r.fillStyle="#4b4d55",r.fillRect(0,0,e,n),Xn(r,e,n,60,["#3f4149","#575a62"],60,160,.25),Xn(r,e,n,9e3,["#34363d","#6a6d76","#7d808a","#2b2c32"],.8,2.6,.5,2),r.strokeStyle="rgba(30,31,36,.55)",r.lineWidth=3;for(let p=0;p<6;p++){r.beginPath();let m=u()*e,g=u()*n;r.moveTo(m,g);for(let v=0;v<14;v++)r.lineTo(m+=u.r(-30,30),g+=u.r(6,30));r.stroke()}d(34,16,"#f3efe2"),d(e-34,16,"#f3efe2"),d(e/2,14,"#f0c94a",2),c=.82}if(s==="planks"){r.fillStyle="#b98f5e",r.fillRect(0,0,e,n);let p=26;for(let m=0;m<p;m++){let g=m*n/p,v=u.r(.82,1.12);r.fillStyle=`rgb(${190*v|0},${148*v|0},${100*v|0})`,r.fillRect(0,g,e,n/p-3),r.fillStyle="rgba(70,44,22,.85)",r.fillRect(0,g+n/p-3,e,3),r.strokeStyle="rgba(110,74,40,.35)",r.lineWidth=1.5;for(let S=0;S<7;S++){let M=g+u()*n/p;r.beginPath(),r.moveTo(0,M);for(let E=0;E<=e;E+=64)r.lineTo(E,M+Math.sin(E*.02+m)*2.5);r.stroke()}r.fillStyle="rgba(60,40,24,.8)";for(let S of[20,e*.33,e*.66,e-20])r.beginPath(),r.arc(S,g+n/p/2,3.4,0,wt),r.fill()}Xn(r,e,n,1400,["#ead7a8"],3,26,.1,5),d(30,14,"#f7f1df"),d(e-30,14,"#f7f1df"),c=.8}if(s==="dirt"){r.fillStyle="#8a6844",r.fillRect(0,0,e,n),Xn(r,e,n,120,["#6f5132","#a07c52","#7c5d3b"],40,150,.3),Xn(r,e,n,5e3,["#5b4128","#b08d63","#c4a57b","#4a351f"],1.2,5,.5,3);for(let p of t?[]:[.27,.73]){let m=r.createLinearGradient(e*(p-.09),0,e*(p+.09),0);m.addColorStop(0,"rgba(70,48,28,0)"),m.addColorStop(.5,"rgba(70,48,28,.55)"),m.addColorStop(1,"rgba(70,48,28,0)"),r.fillStyle=m,r.fillRect(e*(p-.09),0,e*.18,n)}Xn(r,e,n,260,["#5f9a3c","#7fb84e"],4,12,.5,8),c=.95}if(s==="snow"){r.fillStyle="#bfd0e2",r.fillRect(0,0,e,n),Xn(r,e,n,90,["#aec3d8","#d9e5f0","#a3bad2"],40,170,.3),Xn(r,e,n,2600,["#ffffff","#b8cbdd"],1.5,6,.5,3);for(let p of t?[]:[.2,.33,.5,.66,.8]){r.fillStyle="rgba(140,166,194,.28)",r.fillRect(e*p-16,0,32,n);for(let m=0;m<n;m+=32)r.fillStyle="rgba(110,140,172,.25)",r.fillRect(e*p-16,m,32,14)}d(30,14,"#e2475a",4),d(e-30,14,"#e2475a",4),c=.7}if(s==="rust"){r.fillStyle="#a8705a",r.fillRect(0,0,e,n),Xn(r,e,n,120,["#8f5a49","#c08a70","#7d4c40"],40,160,.32),Xn(r,e,n,5200,["#6d2d1c","#d98a63","#54201a"],1.2,5,.5,3);for(let p of t?[]:[.28,.72])r.fillStyle="rgba(90,36,24,.35)",r.fillRect(e*p-60,0,120,n);for(let p=0;p<n;p+=128)for(let m of t?[]:[36,e-36])r.fillStyle="#57e8d2",r.beginPath(),r.arc(m,p+60,9,0,wt),r.fill(),o.fillStyle="#57e8d2",o.beginPath(),o.arc(m,p+60,11,0,wt),o.fill();l=!0,c=.95}if(s==="panel"||s==="neon"){let p=s==="neon",m=p?"#1c1a35":"#39445a",g=p?"#28244c":"#465369";r.fillStyle=m,r.fillRect(0,0,e,n);for(let M=0;M<8;M++)for(let E=0;E<6;E++){let b=E*e/6,_=M*n/8;r.fillStyle=(E+M)%2?m:g,r.fillRect(b+2,_+2,e/6-4,n/8-4),r.strokeStyle="rgba(255,255,255,.07)",r.lineWidth=2,r.strokeRect(b+5,_+5,e/6-10,n/8-10),r.fillStyle="rgba(0,0,0,.35)";for(let[w,T]of[[14,14],[e/6-14,14],[14,n/8-14],[e/6-14,n/8-14]])r.beginPath(),r.arc(b+w,_+T,3,0,wt),r.fill()}Xn(r,e,n,60,["#000","#fff"],30,120,.04);let v=p?["#ff3fa4","#35e6ff"]:["#4fc3ff","#4fc3ff"],S=(M,E,b,_,w)=>{t||(r.fillStyle=o.fillStyle=w,r.fillRect(M,E,b,_),o.fillRect(M,E,b,_))};S(20,0,16,n,v[0]),S(e-36,0,16,n,v[1]);for(let M=0;M<4;M++)S(e/2-6,M*n/4+20,12,n/8,p?"#ffe45c":"#dff4ff");l=!0,c=p?.5:.68,h=p?.25:.2}s==="arena"&&(r.fillStyle="#c9b48c",r.fillRect(0,0,e,n),Xn(r,e,n,150,["#b59e75","#dbc9a4"],30,120,.3),Xn(r,e,n,5e3,["#8e7850","#efe2c4"],1,4,.45,3));let f=yi(i),x={map:f,rough:c,metal:h,em:l?yi(a):null};return Re["r"+s+t]=x}function rd(s,t,e=2){let n="s"+s+t+e;if(Re[n])return Re[n];let[i,r]=vi(64,128);return r.fillStyle=s,r.fillRect(0,0,64,128),r.fillStyle=t,r.fillRect(0,0,64,64),Re[n]=yi(i)}function ko(s,t){let e="c"+s+t;if(Re[e])return Re[e];let[n,i]=vi(256,256);i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle=t,i.lineWidth=40,i.lineJoin="miter";for(let r=-1;r<3;r++)i.beginPath(),i.moveTo(-20,r*128+100),i.lineTo(128,r*128),i.lineTo(276,r*128+100),i.stroke();return Re[e]=yi(n)}function fm(){if(Re.win)return Re.win;let[s,t]=vi(256,512),[e,n]=vi(256,512),i=Xe(5);t.fillStyle="#17152b",t.fillRect(0,0,256,512),n.fillStyle="#000",n.fillRect(0,0,256,512);for(let r=0;r<32;r++)for(let a=0;a<12;a++){let o=i()<.42,l=o?i.pick(["#ffd98a","#8fe9ff","#ff9ad5","#fff2cf"]):"#232044";t.fillStyle=n.fillStyle=l;let c=a*21.3+4,h=r*16+4;t.fillRect(c,h,14,9),o&&(n.globalAlpha=i.r(.35,1),n.fillRect(c,h,14,9),n.globalAlpha=1)}return Re.win=[yi(s),yi(e)]}function ad(s,t,e,n=512,i=256,r="Bagel"){let[a,o]=vi(n,i);o.fillStyle=t,o.fillRect(0,0,n,i),o.strokeStyle=e,o.lineWidth=10,o.strokeRect(12,12,n-24,i-24),o.fillStyle=e,o.textAlign="center",o.textBaseline="middle";let l=s.length;return s.forEach((c,h)=>{let u=i/l*.62;do o.font=`${u}px ${r},sans-serif`,u-=4;while(o.measureText(c).width>n-60&&u>10);o.fillText(c,n/2,i*(h+.5)/l+4)}),yi(a,!0,!1)}function ph(){if(Re.dot)return Re.dot;let[s,t]=vi(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Re.dot=yi(s,!1,!1)}function pm(){if(Re.puff)return Re.puff;let s=128,[t,e]=vi(s,s),n=e.createImageData(s,s);for(let i=0;i<s;i++)for(let r=0;r<s;r++){let a=Math.hypot(r-64,i-64)/60,o=Math.max(0,1-a-Mn(r*.05,i*.05,4,3)*.5-.1),l=(i*s+r)*4;n.data[l]=n.data[l+1]=n.data[l+2]=215+Mn(r*.08,i*.08,3,7)*60-i*.3,n.data[l+3]=Math.min(1,o*2.2)*255}return e.putImageData(n,0,0),Re.puff=yi(t,!1,!1)}var Qe=(s,t,e,n,i=6)=>{let r=new Path2D(t);e&&(s.fillStyle=e,s.fill(r)),n&&(s.strokeStyle=n,s.lineWidth=i,s.lineJoin=s.lineCap="round",s.stroke(r))},nd=(s,t,e)=>{s.save(),s.translate(50,50),s.rotate(.78),Qe(s,"M-14 30 L-26 42 L-26 22 L-14 8Z M14 30 L26 42 L26 22 L14 8Z",e),Qe(s,"M0 -44 C16 -28 16 -10 14 30 L-14 30 C-16 -10 -16 -28 0 -44Z",t),Qe(s,"M0 -44 C9 -35 13 -27 14.500 -16 L-14.500 -16 C-13 -27 -9 -35 0 -44Z","#fff"),s.fillStyle=e,s.beginPath(),s.arc(0,0,6,0,wt),s.fill(),Qe(s,"M-9 33 L0 50 L9 33Z","#ffb52e"),s.restore()},r_={mis:s=>nd(s,"#e33b4b","#7a1d22"),heat:s=>{nd(s,"#ff8a2b","#8a3a10"),s.strokeStyle="#fff",s.lineWidth=5,s.beginPath(),s.arc(72,28,15,0,wt),s.moveTo(72,6),s.lineTo(72,18),s.moveTo(94,28),s.lineTo(82,28),s.stroke()},blue:s=>{nd(s,"#3f8cff","#123a8a"),Qe(s,"M58 18 L62 6 L70 14 L78 4 L82 16 L92 14 L88 28 L60 28Z","#ffd23f")},laser:s=>{Qe(s,"M8 78 L78 20",null,"#ff4f8b",16),Qe(s,"M8 78 L78 20",null,"#fff",6),Qe(s,"M80 4 L82 16 L95 14 L86 23 L95 33 L82 31 L80 43 L75 31 L63 34 L71 24 L62 15 L74 16Z","#ffe45c")},bomb:s=>{s.fillStyle="#23252f",s.beginPath(),s.arc(45,58,32,0,wt),s.fill(),s.fillStyle="rgba(255,255,255,.55)",s.beginPath(),s.ellipse(33,45,9,6,-.7,0,wt),s.fill(),Qe(s,"M62 34 L70 26 L77 33 L69 41Z","#59616f"),Qe(s,"M74 28 C80 18 86 22 90 12",null,"#c9a26b",5),Qe(s,"M90 0 L93 8 L100 10 L94 15 L96 23 L89 18 L82 22 L85 14 L79 9 L87 8Z","#ffb52e")},spread:s=>{for(let t of[-.62,-.31,0,.31,.62])s.save(),s.translate(50,96),s.rotate(t),s.fillStyle="#ffd23f",s.beginPath(),s.roundRect(-6,-86,12,34,6),s.fill(),s.fillStyle="rgba(255,210,63,.4)",s.fillRect(-3,-48,6,22),s.restore()},mini:s=>{Qe(s,"M12 12 L40 40 M40 20 L40 40 L20 40 M88 88 L60 60 M60 80 L60 60 L80 60 M88 12 L60 40 M80 40 L60 40 L60 20 M12 88 L40 60 M20 60 L40 60 L40 80",null,"#7dff9c",9)},big:s=>{Qe(s,"M40 40 L12 12 M12 32 L12 12 L32 12 M60 60 L88 88 M88 68 L88 88 L68 88 M60 40 L88 12 M68 12 L88 12 L88 32 M40 60 L12 88 M12 68 L12 88 L32 88",null,"#ff8ac2",9)},anchor:s=>{Qe(s,"M50 24 L50 86 M32 40 L68 40 M16 58 C18 80 34 88 50 88 C66 88 82 80 84 58",null,"#dfe6ee",10),Qe(s,"M8 66 L16 50 L27 64Z M92 66 L84 50 L73 64Z","#dfe6ee"),s.strokeStyle="#dfe6ee",s.lineWidth=8,s.beginPath(),s.arc(50,16,9,0,wt),s.stroke()},speed:s=>Qe(s,"M58 4 L20 56 L46 56 L38 96 L80 40 L54 40Z","#ffe45c"),armor:s=>{Qe(s,"M50 6 L86 18 L84 52 C80 74 66 86 50 94 C34 86 20 74 16 52 L14 18Z","#5aa9ff"),Qe(s,"M50 30 L50 68 M31 49 L69 49",null,"#fff",11)},inv:s=>{let t=s.createLinearGradient(10,10,90,90);[["0","#ff5fb0"],[".35","#ffd23f"],[".65","#5fe08a"],["1","#4fc3ff"]].forEach(([e,n])=>t.addColorStop(+e,n)),s.strokeStyle=t,s.lineWidth=11,s.beginPath(),s.arc(50,50,36,0,wt),s.stroke(),Qe(s,"M50 24 L58 42 L76 50 L58 58 L50 76 L42 58 L24 50 L42 42Z","#fff")},mg:s=>{for(let t of[32,54])s.fillStyle="#e0a93a",s.beginPath(),s.roundRect(12,t,48,14,3),s.fill(),s.fillStyle="#c4753f",Qe(s,`M62 ${t} L82 ${t+3} Q92 ${t+7} 82 ${t+11} L62 ${t+14}Z`,"#c4753f")}};function mh(s,t=128,e=!1){let n="i"+s+t+e;if(Re[n])return Re[n];let[i,r]=vi(t,t);if(e){let o=r.createRadialGradient(t/2,t/2,t*.1,t/2,t/2,t/2);o.addColorStop(0,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,t,t)}r.save();let a=e?.72:.92;return r.translate(t*(1-a)/2,t*(1-a)/2),r.scale(t*a/100,t*a/100),e&&(r.shadowColor="rgba(0,0,0,.6)",r.shadowBlur=10),r_[s](r),r.restore(),Re[n]=i}var od=s=>Re["t"+s]||=yi(mh(s,256,!0),!0,!1);var pe=s=>new Mt(s),ei=(s,t,e)=>new U(s,t,e),a_={beach:{top:"#1c6fc4",mid:"#64b8ec",hor:"#cfeef2",sun:[.45,.62,.5],sunC:"#fff0cf",sunI:3.4,hemi:["#bfe6ff","#d9b98a",1.1],fog:"#c4e6ee",dens:.0026,cloud:.55,road:"planks",kerb:["#fbf8f0","#e2475a"],rail:"rope",exp:1,bloom:.18},jungle:{top:"#2c7fb8",mid:"#86c8cf",hor:"#e8f0c4",sun:[-.5,.55,.35],sunC:"#fff0c0",sunI:3.1,hemi:["#cfeecb","#4a5a2c",1.05],fog:"#bcd9b0",dens:.0048,cloud:.5,road:"dirt",kerb:["#6b4a2c","#4f351e"],rail:"log",exp:1,bloom:.2},snow:{top:"#2f6fc0",mid:"#8fc0ea",hor:"#f2e6e2",sun:[-.62,.34,-.3],sunC:"#ffe2bd",sunI:3.2,hemi:["#cfe2ff","#a9bfdc",1.15],fog:"#dbe6f1",dens:.0036,cloud:.45,road:"snow",kerb:["#e2475a","#ffffff"],rail:"snow",exp:.92,bloom:.16},space:{top:"#05060f",mid:"#0c1030",hor:"#1c1846",sun:[.6,.5,-.55],sunC:"#eaf2ff",sunI:3.4,hemi:["#6d7dd6","#2a2050",1.1],fog:"#0b0d24",dens:.0011,stars:1,road:"panel",kerb:["#4fc3ff","#1b2742"],rail:"light",railC:"#4fc3ff",exp:1.05,bloom:.5},planet:{sat:.92,top:"#33245e",mid:"#b0607a",hor:"#ffd0a0",sun:[.5,.26,.6],sunC:"#ffcf9a",sunI:3.2,hemi:["#d9b8d8","#8a5a5a",1.25],fog:"#e59a72",dens:.0034,cloud:.25,moons:1,stars:.5,road:"rust",kerb:["#57e8d2","#5a2418"],rail:"post",railC:"#57e8d2",exp:.98,bloom:.34},world:{top:"#2a77cf",mid:"#7cc0ee",hor:"#fbe6c6",sun:[.35,.6,.55],sunC:"#fff0d2",sunI:3.3,hemi:["#cfe6ff","#a89a6a",1.05],fog:"#dbe6e4",dens:.0024,cloud:.6,road:"asphalt",kerb:["#f6f3ea","#d8283f"],rail:"wall",exp:1,bloom:.16},neon:{top:"#0a0720",mid:"#2b1152",hor:"#ff5f9a",sun:[-.4,.3,-.6],sunC:"#b9a4ff",sunI:1.3,hemi:["#6a5cff","#ff4f9a",1.5],fog:"#3a1650",dens:.0034,stars:.6,road:"neon",kerb:["#35e6ff","#ff3fa4"],rail:"light",railC:"#ff3fa4",exp:1.08,bloom:.62}},o_=`varying vec3 vD;uniform vec3 top,mid,hor,sunC,sunD;uniform float t,cloud,stars,moons;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*n(p);p=p*2.03+7.1;a*=.5;}return r;}
void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=mix(hor,mid,smoothstep(-.02,.22,y));c=mix(c,top,smoothstep(.15,.85,y));float s=max(dot(d,sunD),0.);
if(stars>0.){vec3 q=d*180.;vec3 i=floor(q);float k=h(i);vec3 g=fract(q)-.5;float st=smoothstep(.985,1.,k)*smoothstep(.42,.0,length(g));c+=st*stars*(.7+.8*h(i+3.))*mix(vec3(1.),vec3(.7,.85,1.4),h(i+7.))*2.*smoothstep(-.4,.35,y+stars*.4-.2);if(stars>.9){float b=f(d.xz*2.3+d.y*1.7),e=f(d.zy*2.9+4.);c+=vec3(.42,.12,.62)*pow(b,2.6)*1.5+vec3(.05,.32,.55)*pow(e,3.)*1.6;}}
if(cloud>0.&&y>.015){vec2 p=d.xz/(y+.13)*1.1+t*.006;float k=f(p),e=f(p+sunD.xz*.12);float m=smoothstep(1.-cloud,1.05-cloud*.45,k);vec3 w=mix(mix(hor,vec3(1.),.75),mid*.8+.1,clamp((e-k)*2.5+.35,0.,1.));c=mix(c,w,m*smoothstep(.015,.16,y)*.92);}
if(moons>0.){vec3 a=normalize(vec3(-.55,.42,-.7)),b=normalize(vec3(.2,.55,-.8));for(int i=0;i<2;i++){vec3 m=i==0?a:b;float r=i==0?.14:.05;vec3 u=normalize(cross(m,vec3(0,1,0))),v=cross(u,m);vec2 p=vec2(dot(d,u),dot(d,v))/r;float l=length(p);if(l<1.&&dot(d,m)>0.){vec3 N=u*p.x+v*p.y-m*sqrt(1.-l*l);float L=max(dot(N,normalize(sunD+vec3(0,.3,.2))),0.);c=mix(c,mix(c,(i==0?vec3(.98,.76,.62):vec3(.7,.75,.9))*(.75+.35*f(p*3.+9.)),.25+.75*L),smoothstep(1.,.97,l));}}}
c+=sunC*(pow(s,900.)*9.+pow(s,60.)*.32+pow(s,7.)*.14);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;function pd(s){let t=new _e({side:sn,depthWrite:!1,fog:!1,uniforms:{top:{value:pe(s.top)},mid:{value:pe(s.mid)},hor:{value:pe(s.hor)},sunC:{value:pe(s.sunC)},sunD:{value:ei(...s.sun).normalize()},t:{value:0},cloud:{value:s.cloud||0},stars:{value:s.stars||0},moons:{value:s.moons||0}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:o_}),e=new Lt(new Gn(900,32,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function l_(s,t){let e=s.id,n=s.race,i=new Mt,r=new Mt,a={},o=[["#6da34b",.1],["#e3c184",.24],["#e3c184",.3],["#7f9a52",.44],["#8bb35a",.58],["#6da34b",.7],["#86a860",.84],["#6da34b",1]].map(([g,v])=>[pe(g),n&&e==="world"?s.at(v*s.len):null]),l=(g,v,S,M,E)=>{let b=Mn(g*.03,v*.03,3,2),_=ts(g*.13,v*.13,5);switch(e){case"beach":{i.set("#edd29a").lerp(r.set("#d9b377"),be(.5+b));let w=Cn(6.5,10,S+b*4);i.lerp(r.set("#7fa84c").lerp(pe("#5f8f3f"),be(.5+_)),w),S<.9&&i.lerp(r.set("#b8935e"),be((.9-S)*1.1)),M>.5&&i.lerp(r.set("#b48b60"),be((M-.5)*3));break}case"jungle":i.set("#4f8a35").lerp(r.set("#2f6a2b"),be(.5+b*1.3)).lerp(r.set("#8aa94a"),be(_*.6)),M>.55&&i.lerp(r.set("#7a5a3a"),be((M-.55)*3)),E<s.hw+3&&i.lerp(r.set("#7a5c3c"),.6);break;case"snow":i.set("#eef4fb").lerp(r.set("#cddcec"),be(.4+b)),M>.62&&i.lerp(r.set("#76808f"),be((M-.62)*4));break;case"planet":i.set("#c98560").lerp(r.set("#a35c4a"),be(.5+b*1.4)).lerp(r.set("#e6b98a"),be(_*.6)),M>.5&&i.lerp(r.set("#6d2f2c"),be((M-.5)*2.4));break;default:{if(n){let w=0,T=0,A=0,P=0;for(let[D,I]of o){let F=1/(1+((g-I.x)**2+(v-I.z)**2)/900)**2;w+=F,T+=D.r*F,A+=D.g*F,P+=D.b*F}i.setRGB(T/w,A/w,P/w)}else i.set("#c9a878");i.multiplyScalar(1+b*.22+_*.08),S<-.6&&i.lerp(r.set("#cdb27c"),be((-.6-S)*.8))}}return i},c=300,h=new Ke(1,1,c,c),u=h.attributes.position,d=new Float32Array(u.count*3),f=new Float32Array(u.count);for(let g=0;g<=c;g++)for(let v=0;v<=c;v++){let S=g*(c+1)+v,M=v/c*2-1,E=g/c*2-1,b=A=>A*300+Math.sign(A)*Math.abs(A)**9*520,_=b(M),w=b(E);s.probe(_,w,a);let T=a.h;if(n){let A=Math.abs(a.lat);for(let P of s.ramps)A<s.hw&&Math.abs(a.s-P.s-5)<14&&(T-=s.rampAt(a.s,a.lat));A<s.hw-.5?T-=.4:A<s.hw+2.6&&(T-=.28),Math.max(Math.abs(M),Math.abs(E))>.8&&s.T.sea!==null&&e==="beach"&&w<60&&(T+=(Math.max(Math.abs(M),Math.abs(E))-.8)*160*(.6+ts(_*.008,w*.008,4))),e!=="beach"&&Math.max(Math.abs(M),Math.abs(E))>.82&&(T+=(Math.max(Math.abs(M),Math.abs(E))-.82)*(e==="world"?130:420)*(.6+ts(_*.009,w*.009,4)))}else Et(_,w)<s.R-1&&(T-=.5);u.setXYZ(S,_,T,w),f[S]=T}let x=h.index.array;for(let g=0;g<x.length;g+=3){let v=x[g];x[g]=x[g+1],x[g+1]=v}if(h.computeVertexNormals(),h.attributes.normal.getY(((c+1)*c/2|0)+c/2|0)<0){for(let g=0;g<x.length;g+=3){let v=x[g];x[g]=x[g+1],x[g+1]=v}h.computeVertexNormals()}let p=h.attributes.normal;for(let g=0;g<u.count;g++){let v=u.getX(g),S=u.getZ(g);s.probe(v,S,a);let M=l(v,S,f[g],1-p.getY(g)>.001?Math.sqrt(1-p.getY(g)**2):0,n?Math.abs(a.lat):60);d[g*3]=M.r,d[g*3+1]=M.g,d[g*3+2]=M.b}h.setAttribute("color",new Ne(d,3)),h.deleteAttribute("uv");let m=new Lt(h,md(new de({vertexColors:!0,roughness:e==="snow"?.75:.95}),e==="snow"?.35:e==="jungle"?.9:.7));return m.receiveShadow=!0,m}function md(s,t=.7){return s.onBeforeCompile=e=>{e.uniforms.uDet={value:id()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;uniform sampler2D uDet;`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 dA=texture2D(uDet,vWp.xz*.19).rgb,dB=texture2D(uDet,vWp.xz*.023).rgb;diffuseColor.rgb*=1.+${t.toFixed(2)}*((dA.r-.5)*.75+(dB.r-.5)*.7);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 dN=(dA.gb-.5)*${(t*1.5).toFixed(2)}*exp(-length(vViewPosition)*.02);normal=normalize(normal+(viewMatrix*vec4(-dN.x,0.,-dN.y,0.)).xyz);`)},s}function tr(s,t,e={}){let n=[],i=[],r=[],a=s.N,o=t.length,l=e.skip||(()=>!1),c=0,h=!1;for(let f=0;f<=a;f++){let x=f*s.ds,p=s.at(x),m=!l(x%s.len);if(m||h){for(let[g,v,S]of t)n.push(p.x-p.tz*g,p.y+v,p.z+p.tx*g),i.push(S,x/(e.tile||16));if(h){let g=n.length/3-o,v=g-o;for(let S=0;S<o-1;S++)r.push(v+S,v+S+1,g+S,g+S,v+S+1,g+S+1)}}h=m}let u=new ae;u.setAttribute("position",new Rt(n,3)),u.setAttribute("uv",new Rt(i,2)),u.setIndex(r),u.computeVertexNormals();let d=new Lt(u,e.mat);return d.receiveShadow=!0,d.castShadow=!!e.cast,d}function c_(s,t){let e=new Xt,n=sd(t.road),i=s.hw,r=h=>s.inHole(h),a=h=>s.isOpen(h),o=new de({map:n.map,roughness:n.rough,metalness:n.metal,side:ce});n.em&&(o.emissiveMap=n.em,o.emissive=pe("#fff"),o.emissiveIntensity=1.5),n.metal<.2&&md(o,.22);let l=[];for(let h=0;h<=6;h++)l.push([-i+h/6*2*i,.02,h/6]);e.add(tr(s,l,{mat:o,skip:r}));let c=new de({map:rd(...t.kerb),roughness:.6,side:ce});if(!s.thin)for(let h of[-1,1])e.add(tr(s,[[h*(i-.15),.03,0],[h*(i+.1),.1,.3],[h*(i+.75),.08,.8],[h*(i+1),-.5,1]],{mat:c,tile:4}));if(s.thin){let h=new de({color:t.road==="neon"?"#141128":"#232c40",roughness:.5,metalness:.6,side:ce}),u=s.B+.2;e.add(tr(s,[[-i,.02,0],[-u,0,0],[-u,-1.1,0],[-u*.5,-2,.5],[u*.5,-2,.5],[u,-1.1,1],[u,0,1],[i,.02,1]],{mat:h,skip:r,cast:!0}));let d=new we({map:rd("#ffcf3a","#1b1b22"),side:ce});for(let f of[-1,1])e.add(tr(s,[[f*(i-.5),.04,0],[f*(i+.7),.04,1]],{mat:d,tile:3,skip:x=>!a(x)||r(x)}))}for(let h of s.ramps)e.add(bm(s,h));return s.bridge&&e.add(T_(s)),e}function bm(s,t){let n=[],i=[],r=[],a=(u,d)=>{if(s.race){let p=s.at(t.s+u*t.len,t.lat+d*t.w/2);return[p.x,p.y,p.z]}let f=t.x+t.sn*(u-.5)*t.len-t.c*d*t.w/2,x=t.z+t.c*(u-.5)*t.len+t.sn*d*t.w/2;return[f,.6,x]};for(let u=0;u<=10;u++){let d=u/10,f=t.h*d**1.25+.05;for(let[x,p]of[[-1,0],[-.86,1],[.86,1],[1,0]]){let m=a(d,x);n.push(m[0],m[1]+f*p+.02,m[2]),i.push(x*.5+.5,d*1.4)}}for(let u=0;u<10;u++)for(let d=0;d<3;d++){let f=u*4+d;r.push(f,f+1,f+4,f+4,f+1,f+5)}let o=n.length/3;for(let[u,d]of[[-1,0],[-.86,1],[.86,1],[1,0]]){let f=a(1,u);n.push(f[0],f[1]+(t.h+.05)*d,f[2]),i.push(0,.1)}r.push(o,o+1,o+2,o,o+2,o+3);let l=new ae;l.setAttribute("position",new Rt(n,3)),l.setAttribute("uv",new Rt(i,2)),l.setIndex(r),l.computeVertexNormals();let c=s.thin,h=new Lt(l,new de({map:c?ko("#1c2a4a","#ffd23f"):ko("#e8622b","#fff3dc"),roughness:.55,side:ce,emissiveMap:c?ko("#000","#ffd23f"):null,emissive:pe(c?"#fff":"#000"),emissiveIntensity:.7}));return h.castShadow=h.receiveShadow=!0,h}function h_(s,t,e){let r=[],a=[],o=[],l=[],c={},h=t.k===is;if(t.k===ns){let g=Math.cos(t.yaw),v=Math.sin(t.yaw);for(let E=0;E<=6;E++)for(let b=0;b<=2;b++){let _=(E/6-.5)*6.4,w=(b/2-.5)*5,T=t.x+v*_-g*w,A=t.z+g*_+v*w;r.push(T,s.probe(T,A,c).h+.07,A),a.push(b/2,E/6)}for(let E=0;E<6;E++)for(let b=0;b<2;b++){let _=E*3+b;l.push(_,_+1,_+3,_+3,_+1,_+4)}let S=new ae;S.setAttribute("position",new Rt(r,3)),S.setAttribute("uv",new Rt(a,2)),S.setIndex(l);let M=ko("#0a2a2c","#4dffd2").clone();return M.needsUpdate=!0,e.push(E=>{M.offset.y=-E*1.6}),new Lt(S,new we({map:M,side:ce,toneMapped:!1}))}let d=t.x*3.1+t.z;r.push(t.x,s.probe(t.x,t.z,c).h+(h?.75:.05),t.z),a.push(.5,.5),o.push(1);for(let m=1;m<=5;m++)for(let g=0;g<30;g++){let v=g/30*wt,S=m/5,M=t.r*S*(1+(h?.1:.16)*ts(Math.cos(v)*1.6+d,Math.sin(v)*1.6,3)*S),E=t.x+Math.cos(v)*M,b=t.z+Math.sin(v)*M,_=s.probe(E,b,c).h;s.race&&s.T.edge&&Math.abs(c.lat)>s.hw&&(_+=.02),r.push(E,_+(h?.75*(1-S*S)-.02:.05+(1-S)*.015),b),a.push(.5+Math.cos(v)*S*.5,.5+Math.sin(v)*S*.5),o.push(1-Cn(.8,1,S))}for(let m=0;m<30;m++){let g=(m+1)%30;l.push(0,1+g,1+m);for(let v=0;v<4;v++){let S=1+v*30+m,M=1+v*30+g,E=S+30,b=M+30;l.push(S,M,E,E,M,b)}}let f=new ae;f.setAttribute("position",new Rt(r,3)),f.setAttribute("uv",new Rt(a,2)),f.setIndex(l),f.computeVertexNormals();let x={[Ue]:{color:s.thin?"#1d3a6a":"#a9dcf5",roughness:.04,metalness:.12,transparent:!0,opacity:.82,clearcoat:1},[Ee]:{color:s.id==="planet"?"#5a2030":"#4a3018",roughness:.22,metalness:0,clearcoat:.7},[mn]:{color:s.id==="jungle"?"#5a7a5c":"#3f8fa8",roughness:.03,metalness:.1,transparent:!0,opacity:.72,clearcoat:1},[is]:{color:"#f7fbff",roughness:.8}}[t.k],p=new Lt(f,new pi({...x,side:ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return p.receiveShadow=!0,p}function u_(s,t,e){let n=s.B,i=(l,c)=>{let h=Math.round(s.len/l);for(let u=0;u<h;u++){let d=u/h*s.len;for(let f of[-1,1]){if(s.isOpen(d)&&s.thin)continue;let x=s.at(d,f*(n+.35));c(x,f,u,d)}}},r=l=>s.thin?l.y:s.probe(l.x,l.z,{}).h,a=l=>s.thin&&s.isOpen(l);if(t.rail==="light"){let l=t.railC,c=new de({color:"#20253a",roughness:.4,metalness:.7,side:ce}),h=new we({color:pe(l).multiplyScalar(1.6),side:ce,toneMapped:!1}),u=new we({color:pe(s.id==="neon"?"#35e6ff":"#dff4ff").multiplyScalar(1.4),side:ce,toneMapped:!1});for(let d of[-1,1]){let f=d*(s.hw+.55);e.add(tr(s,[[f,0,0],[f,.75,.4],[f+d*.35,.85,.6],[f+d*.4,-.1,1]],{mat:c,skip:a,cast:!0})),e.add(tr(s,[[f-d*.02,.32,0],[f-d*.02,.48,1]],{mat:d>0?h:u,skip:a}))}return}let o=[];if(t.rail==="rope"&&(i(4,(l,c,h)=>o.push({x:l.x,y:r(l)-.1,z:l.z,ry:l.yaw})),e.add(ss(()=>new ct().add(y.cyl(.1,.13,1.2,8),"#8a6238",[0,.5,0]).add(y.sph(.13,10,8),"#fbf8f0",[0,1.12,0]).add(y.tube([[0,.95,0],[0,.72,2],[0,.95,4]],.045,8,6),"#e6d3a5"),o))),t.rail==="log"&&(i(5,(l,c,h)=>o.push({x:l.x,y:r(l),z:l.z,ry:l.yaw+(Qi(h,3)-.5)*.08})),e.add(ss(()=>new ct().add(y.cyl(.34,.36,5,12),"#6b4a2c",[0,.34,0],[Math.PI/2,0,0]).add(y.cyl(.29,.29,5.04,12),"#c39a63",[0,.34,0],[Math.PI/2,0,0]).add(y.sph(.4,10,6),"#5f9a3c",[.05,.55,.8],null,[1,.4,2]).add(y.cyl(.1,.12,1.1,8),"#4f351e",[.4,.4,2]).add(y.cyl(.1,.12,1.1,8),"#4f351e",[-.4,.4,-2]),o))),t.rail==="snow"){i(3,(c,h,u)=>o.push({x:c.x,y:r(c)-.15,z:c.z,ry:c.yaw,s:[1,.8+Qi(u,h+5)*.6,1]})),e.add(ss(()=>new ct().add(y.sph(1,14,8),"#f4f8fd",[0,.1,0],null,[.95,.85,2]),o));let l=[];i(12,c=>l.push({x:c.x,y:r(c),z:c.z})),e.add(ss(()=>new ct().add(y.cyl(.06,.06,2.2,8),"#d8283f",[0,1.3,0]).add(y.cyl(.065,.065,.4,8),"#fff",[0,2.1,0]),l))}if(t.rail==="post"){i(6,c=>o.push({x:c.x,y:r(c),z:c.z,ry:c.yaw})),e.add(ss(()=>new ct().add(y.cyl(.12,.2,1.1,8),"#3a2a34",[0,.5,0],null,1,"metal").add(y.sph(.17,12,8),"#57e8d2",[0,1.15,0],null,1,"glow"),o));let l=[];i(3.4,(c,h,u)=>l.push({x:c.x-c.tz*h*1.1,y:r(c),z:c.z+c.tx*h*1.1,ry:Qi(u,h)*6,s:.6+Qi(u,h+9)*.8})),e.add(ss(()=>new ct().add(y.ico(.8,1),"#8c4530",[0,.2,0],null,[1,.8,1.2],"flat"),l))}t.rail==="wall"&&(i(3,(l,c,h)=>{s.bridge&&l&&o.push({x:l.x,y:r(l),z:l.z,ry:l.yaw,c:h%2?"#f6f3ea":"#d8283f"})}),e.add(ss(()=>new ct().add(y.box(.5,.85,2.9,.1,2),"#fff",[0,.42,0]),o)))}var ld=(s=1)=>{let t=new ct,e=Xe(s),n=e.r(.8,1.8);t.add(y.tube([[0,-1,0],[.1*n,2.4,0],[.5*n,5,0],[1.1*n,7.2,0]],.22,12,8),"#9a7750",void 0,null,1,"matte",(i,r)=>.8+.25*(Math.sin(r*9)>0?1:0));for(let i=0;i<9;i++){let r=i/9*wt+e()*.3,a=e.r(2.6,3.4),o=new Ke(.95,a,2,6),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c)/a+.5,u=l.getX(c)*Math.sin(Math.min(1,h*1.1+.12)*Math.PI)**.7;l.setXYZ(c,u,.55*Math.sin(h*2.2)-h*h*1.75-Math.abs(u)*.45,h*a)}o.computeVertexNormals(),t.add(o,i%2?"#4f9a3f":"#6db64a",[1.1*n,7.15,0],[0,r,0],1,"leaf")}for(let i=0;i<3;i++)t.add(y.sph(.2,8,6),"#6b4426",[1.1*n+Math.sin(i*2)*.26,6.9,Math.cos(i*2)*.26]);return t},gm=s=>{let t=new ct().add(y.cyl(.18,.3,1.6,8),"#5b4030",[0,.5,0]);for(let e=0;e<4;e++){let n=1.9-e*.42;t.add(y.cone(n,2.1,9),e%2?"#2f6a4a":"#275c42",[0,1.9+e*1.15,0],[0,e,0],1,"flat"),s&&t.add(y.cone(n*.8,1.35,9),"#f4f9ff",[0,2.32+e*1.15,0],[0,e,0],1,"flat")}return t},cd=(s,t,e,n=1)=>{let i=new ct,r=Xe(s);i.add(y.tube([[0,-1,0],[r.r(-.2,.2),2*n,0],[r.r(-.5,.5),4.4*n,r.r(-.4,.4)]],.32,8,8),"#6b4a30");for(let a=0;a<6;a++){let o=a*1.9;i.add(y.ico(r.r(1.1,1.7),2),a%2?t:e,[Math.sin(o)*r.r(.4,1.3),4.6*n+r.r(-.5,1.4),Math.cos(o)*r.r(.4,1.3)],[a,a,0],[1,.82,1],"matte",(l,c)=>.78+.3*be(c*.5+.5))}return i},xm=s=>{let t=new ct,e=Xe(s);t.add(y.lathe([[1.6,-1],[.9,.6],[.62,3],[.55,11],[.4,13]],10),"#6f5338",void 0,null,1,"matte",(n,i)=>.75+.25*Math.sin(n*9));for(let n=0;n<5;n++){let i=n*wt/5;t.add(y.box(.22,2.4,1.6,.1,2),"#6f5338",[Math.sin(i)*.9,.2,Math.cos(i)*.9],[-.35,i,0])}for(let n=0;n<9;n++){let i=n*2.4,r=e.r(.6,3.4);t.add(y.ico(e.r(1.6,2.6),2),["#2f7a34","#3f8f3a","#5aa544"][n%3],[Math.sin(i)*r,13+e.r(-1,1.8),Math.cos(i)*r],null,[1.2,.6,1.2],"matte",(a,o)=>.72+.34*be(o*.4+.5))}for(let n=0;n<3;n++){let i=n*2.1;t.add(y.tube([[Math.sin(i)*2.4,12.4,Math.cos(i)*2.4],[Math.sin(i)*2.5,9,Math.cos(i)*2.5],[Math.sin(i)*2.2,5.5,Math.cos(i)*2.4]],.06,8,5),"#4a7a2c")}return t},d_=()=>{let s=new ct;for(let t=0;t<7;t++){let e=new Ke(.42,1.7,1,4),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getY(i)/1.7+.5;n.setXYZ(i,n.getX(i)*(1.1-r),Math.sin(r*2)*.8,r*1.5)}e.computeVertexNormals(),s.add(e,t%2?"#5fae3f":"#3f8a35",[0,0,0],[0,t*.9,0],1,"leaf")}return s},Qs=(s,t=1)=>{let e=y.ico(1,2),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),a=n.getY(i),o=n.getZ(i),l=1+Mn(r*1.3+t*9,a*1.3+o*1.3,3,t)*.55;n.setXYZ(i,r*l,a*l,o*l)}return e.computeVertexNormals(),new ct().add(e,s,[0,.35,0],null,[1,.95,1],"flat",(i,r)=>.8+r*.22)},hd=s=>{let t=new ct;for(let e=0;e<6;e++){let n=e*1.3,i=1.4+e*37%10*.28;t.add(y.cyl(0,.34,i,6),s,[Math.sin(n)*.5,i*.4,Math.cos(n)*.5],[Math.cos(n)*.45,0,-Math.sin(n)*.45],1,"glass"),t.add(y.cyl(0,.12,i*.8,5),Be(s,1.4),[Math.sin(n)*.5,i*.36,Math.cos(n)*.5],[Math.cos(n)*.45,0,-Math.sin(n)*.45],1,"glow")}return t},f_=()=>{let s=new ct().add(y.cyl(.05,.05,2.6,8),"#fbf8f0",[0,1.2,0]),t=y.cone(1.7,.7,12);return s.add(t,"#fff",[0,2.5,0],null,1,"flat",(e,n,i)=>pe(Math.floor((Math.atan2(e,i)+Math.PI+.001)/wt*12)%2?"#fbf8f0":"#e2475a")),s.add(y.box(.7,.08,1.9,.03,2),"#37c8e8",[1.6,.12,0]),s},ud=(s,t)=>new ct().add(y.box(3.4,2.6,3,.08,2),s,[0,1.3,0]).add(y.cyl(.01,2.75,1.7,4),t,[0,3.4,0],[0,.785,0],[1,1,.92],"flat").add(y.box(.9,1.7,.1,.03,2),"#5b3a24",[0,.9,1.52]).add(y.box(.7,.7,.08,.03,2),"#9fd8ff",[1.15,1.6,1.52],null,1,"paint").add(y.box(.7,.7,.08,.03,2),"#9fd8ff",[-1.15,1.6,1.52],null,1,"paint"),p_=()=>new ct().add(y.dome(2.2,18,8),"#eaf3fb",[0,-.1,0],null,1,"flat").add(y.cyl(.95,.95,1.6,14),"#dce9f5",[0,.1,2.2],[Math.PI/2,0,0],1,"flat").add(y.cyl(.7,.7,.1,14),"#26334a",[0,.1,3.02],[Math.PI/2,0,0]),m_=()=>{let s=new ct,t="#8f8f7a";for(let e=0;e<4;e++)s.add(y.box(9-e*2,1.5,9-e*2,.12,2),Be(t,.85+e*.08),[0,.6+e*1.45,0],null,1,"flat");s.add(y.box(2.2,2.2,2.2,.1,2),t,[0,7,0],null,1,"flat").add(y.box(1,1.5,.3,.05,2),"#1d2418",[0,6.8,1.05]).add(y.box(2.8,.5,2.8,.1,2),"#a5a58e",[0,8.3,0],null,1,"flat");for(let e of[-1,1])s.add(y.sph(.22,10,8),"#ffd23f",[e*.3,7.75,1.12],null,1,"glow");for(let e=0;e<8;e++)s.add(y.box(1.6,.35,.5,.05,2),"#a5a58e",[0,.3+e*.72,4.7-e*.5],null,1,"flat");return s.add(y.sph(1.4,10,6),"#4f8a35",[3.4,2.2,3.2],null,[1,.4,1]).add(y.sph(1.2,10,6),"#5f9a3c",[-2.4,3.7,2.2],null,[1,.35,1]),s},g_=()=>new ct().add(y.lathe([[0,9],[.4,7.6],[.7,5],[.6,3],[1.4,.6],[1.9,-1]],9),"#9a4b35",void 0,null,1,"flat",(s,t)=>.75+.06*t).add(y.lathe([[0,5.4],[.5,4],[.9,1],[1.3,-1]],8),"#b1613f",[2,0,.8],[0,0,-.12],1,"flat"),x_=()=>new ct().add(y.tor(9,1.9,Math.PI,26),"#a5553a",[0,-.5,0],null,[1,1.05,.8],"flat",(s,t)=>.75+t*.03);function v_(){let s=new ct,t="#8a6a4a",e=a=>a<26?24-a*.46:a<52?12-(a-26)*.24:5.8*(1-(a-52)/74)+.5,n=(a,o,l)=>{let c=ei(...o).sub(ei(...a)),h=c.length(),u=new cn().setFromUnitVectors(ei(0,1,0),c.normalize()),d=new _n().setFromQuaternion(u);s.add(y.cyl(l,l,h,5),t,[(a[0]+o[0])/2,(a[1]+o[1])/2,(a[2]+o[2])/2],[d.x,d.y,d.z])},i=[0,7,14,20,26,33,40,46,52,62,72,84,96,110,126],r=a=>a<26?5.5-a*.1:a<52?3-(a-26)*.04:0;for(let a of[-1,1])for(let o of[-1,1])for(let l=0;l<i.length-1;l++){let c=i[l],h=i[l+1],u=(f,x,p)=>{let m=e(f),g=r(f);return[a*(m-x*g),f,o*(m-p*g)]},d=c<52?.42:.3;if(c<52){for(let[f,x]of[[0,0],[1,0],[0,1],[1,1]])n(u(c,f,x),u(h,f,x),d);n(u(c,0,0),u(h,1,0),.16),n(u(c,1,0),u(h,0,0),.16),n(u(c,0,0),u(h,0,1),.16),n(u(c,0,1),u(h,0,0),.16)}else{if(n(u(c,0,0),u(h,0,0),d),a>0){let f=u(c,0,0),x=u(h,0,0);n(f,[-x[0],x[1],x[2]],.14),n([-f[0],f[1],f[2]],x,.14)}if(o>0){let f=u(c,0,0),x=u(h,0,0);n(f,[x[0],x[1],-x[2]],.14),n([f[0],f[1],-f[2]],x,.14)}}}s.add(y.box(27,2.4,27,.2,1),Be(t,1.1),[0,26.5,0]).add(y.box(14.5,1.8,14.5,.2,1),Be(t,1.1),[0,52.5,0]).add(y.box(3.4,2.6,3.4,.2,1),Be(t,1.15),[0,118,0]).add(y.cyl(.1,.3,12,6),t,[0,131,0]).add(y.sph(.7,10,8),"#ffe9a0",[0,125,0],null,1,"glow");for(let a=0;a<4;a++){let o=y.tor(17,.55,Math.PI,26);s.add(o,t,[Math.sin(a*Math.PI/2)*21,4,Math.cos(a*Math.PI/2)*21],[0,a*Math.PI/2,0],[1,1.12,1])}for(let a of[-1,1])for(let o of[-1,1])s.add(y.box(8.5,1.6,8.5,.2,1),"#c9bfa8",[a*21.3,.3,o*21.3]);return s}var dd=(s,t)=>{let e=new ct,n=16;for(let i=0;i<n;i++){let r=1-i/n;e.add(new In(s*2*r,s*1.28/n+.02,s*2*r),t&&i>n-4?"#f3ead2":i%2?"#dcb678":"#d2aa6a",[0,(i+.5)*s*1.28/n-1,0],null,1,"flat")}return e},y_=()=>{let s=new ct,t="#d8b073";s.add(y.box(7,5.5,20,1.6,3),t,[0,2.6,-4]).add(y.box(2,1.8,10,.7,2),t,[-2.4,.9,9]).add(y.box(2,1.8,10,.7,2),t,[2.4,.9,9]).add(y.sph(2.6),t,[0,9,4.4],null,[1,1.12,1]).add(y.box(3.4,4,3,1,2),t,[0,5.8,4]),s.add(y.lathe([[0,12.6],[2.4,11.8],[3.5,9],[4,5.4],[2.6,5.2]],18),"#e6c47e",[0,0,3.6],null,[1,1,.55],"matte",(e,n)=>Math.sin(n*5)>0?pe("#e6c47e"):pe("#c08c44"));for(let e of[-1,1])s.add(y.sph(.36,10,8),"#3a2a1a",[e*1,9.4,6.75],null,[1.3,.7,.5]);return s.add(y.box(1.5,.28,.3,.1,2),"#a87c42",[0,7.9,6.8]),s},__=()=>{let s=new ct,t="#f7f2ea",e="#dcd2c4";s.add(y.box(34,2,34,.2,1),e,[0,.6,0]).add(y.box(17,11,17,1.4,2),t,[0,7,0]);let n=(i,r,a,o)=>{s.add(y.cyl(o*.92,o*.92,o*.7,24),t,[i,r,a]).add(y.lathe([[0,2.05],[.1,1.75],[.5,1.42],[.95,.95],[1.06,.5],[.92,0]].map(l=>[l[0]*o,l[1]*o]),26),t,[i,r+o*.35,a],null,1,"paint").add(y.cone(o*.07,o*.5,8),"#e9c15a",[i,r+o*2.55,a],null,1,"metal")};n(0,13.4,0,5);for(let i of[-1,1])for(let r of[-1,1])n(i*6,12.8,r*6,1.9),s.add(y.cyl(.95,1.35,19,14),t,[i*15.5,10.5,r*15.5]).add(y.tor(1.3,.22,wt,16),e,[i*15.5,14,r*15.5],[Math.PI/2,0,0]).add(y.dome(1.3,14,8),t,[i*15.5,20,r*15.5]);for(let i=0;i<4;i++){let r=i*Math.PI/2;s.add(y.box(7,9.6,.5,.2,1),"#fffaf2",[Math.sin(r)*8.6,6.8,Math.cos(r)*8.6],[0,r,0]).add(y.cap(2,3.4,16),"#b3a48e",[Math.sin(r)*8.75,5,Math.cos(r)*8.75],[0,r,0],[1,1,.12]);for(let a of[-1,1])for(let o of[4.4,9])s.add(y.cap(.9,1.2,12),"#c5b8a4",[Math.sin(r)*8.5+Math.cos(r)*a*5.6,o,Math.cos(r)*8.5-Math.sin(r)*a*5.6],[0,r,0],[1,1,.12])}return s},vm=()=>{let s=new ct,t="#c9a86a";s.add(y.box(7,34,7,.2,1),t,[0,16,0]);for(let e=0;e<4;e++){let n=e*Math.PI/2,i=Math.sin(n),r=Math.cos(n);for(let a of[-2.4,-.8,.8,2.4])s.add(y.box(.5,30,.4,.1,1),Be(t,.8),[i*3.5+r*a,16,r*3.5-i*a],[0,n,0]);s.add(y.cyl(2.9,2.9,.3,28),"#fbf8ea",[i*4.2,37,r*4.2],[Math.PI/2,0,n],1,"glow").add(y.tor(2.9,.3,wt,28),"#2c2a26",[i*4.3,37,r*4.3],[0,n,0]).add(y.box(.25,2.3,.1,.03,1),"#17171c",[i*4.45,38,r*4.45],[0,n,0]).add(y.box(1.7,.25,.1,.03,1),"#17171c",[i*4.45+r*.7,37,r*4.45-i*.7],[0,n,0])}return s.add(y.box(8.2,8,8.2,.2,1),Be(t,1.08),[0,37,0]).add(y.cyl(3.4,5.6,4,4),"#4f5a52",[0,43,0],[0,.785,0],1,"flat").add(y.box(4,2.6,4,.1,1),t,[0,46,0]).add(y.cyl(.01,3.2,9,4),"#4f5a52",[0,51.5,0],[0,.785,0],1,"flat"),s},b_=()=>{let s=new ct,t="#6fae98";s.add(y.cyl(9,11,3,8),"#a89878",[0,0,0],null,1,"flat").add(y.box(8,12,8,.5,2),"#c4b490",[0,7,0]).add(y.lathe([[0,34],[1.6,33],[2.4,30],[2.2,27],[3,20],[3.6,13]],16),t,void 0,null,[1,1,.85],"matte",(e,n,i)=>.85+.16*Math.sin(Math.atan2(e,i)*9)).add(y.sph(1.5),t,[0,35.6,0],null,[.9,1.15,1]).add(y.tube([[1.8,32,0],[3.4,34.5,.4],[3.7,40,.6]],.75,10,8),t).add(y.cyl(.9,.5,1.4,10),t,[3.7,40.8,.6]).add(y.cone(.8,2,10),"#ffcf5a",[3.7,42.3,.6],null,1,"glow").add(y.box(2,3.4,.6,.1,2),t,[-2.4,28,1.8],[.2,.3,.2]);for(let e=0;e<7;e++){let n=(e-3)*.42;s.add(y.cone(.18,2,5),t,[Math.sin(n)*1.9,37.2+Math.cos(n)*.9,0],[0,0,-n])}return s},M_=()=>{let s=new ct().add(y.box(4,5.4,10.2,.1,1),"#a89a80",[0,1.4,0],null,1,"flat").add(y.box(4.4,.4,10.2,.05,1),"#8d8068",[0,4.2,0]);for(let t=0;t<5;t++)for(let e of[-1,1])s.add(y.box(.5,1.1,1.15,.05,1),"#b3a58a",[e*1.9,4.9,-4+t*2]);return s},S_=()=>{let s=new ct().add(y.box(8,11,8,.15,1),"#a89a80",[0,4,0],null,1,"flat").add(y.box(9,.6,9,.05,1),"#8d8068",[0,9.6,0]);for(let t=0;t<4;t++){let e=t*Math.PI/2;for(let n of[-3,-1,1,3])s.add(y.box(1.1,1.3,.6,.05,1),"#b3a58a",[Math.sin(e)*4+Math.cos(e)*n,10.5,Math.cos(e)*4-Math.sin(e)*n],[0,e,0]);s.add(y.cap(.7,1.4,8),"#3a3226",[Math.sin(e)*4,6.4,Math.cos(e)*4],[0,e,0],[1,1,.2])}return s.add(y.cyl(3.4,5.4,1.6,4),"#7a3a2c",[0,13.4,0],[0,.785,0],1,"flat").add(y.box(5,2.4,5,.1,1),"#c9beA6",[0,11.8,0]),s},w_=()=>new ct().add(y.box(1.2,2.9,1.2,.08,2),"#c8202f",[0,1.4,0],null,1,"paint").add(y.box(1.24,1.9,.8,.03,2),"#bfe0ea",[0,1.5,0],null,1,"paint").add(y.box(.8,1.9,1.24,.03,2),"#bfe0ea",[0,1.5,0],null,1,"paint").add(y.dome(.72,12,6),"#c8202f",[0,2.8,0],null,[1,.4,1],"paint"),E_=()=>{let s=new ct().add(y.box(3,4.6,9,.5,3),"#c8202f",[0,3,0],null,1,"paint");for(let t of[2.6,4.4])s.add(y.box(3.05,.95,7.8,.1,2),"#28323f",[0,t,0],null,1,"paint");for(let t of[-1,1])for(let e of[-2.8,2.8])s.add(y.cyl(.6,.6,.4,16),"#1b1b22",[t*1.4,.6,e],[0,0,1.57]);return s};function T_(s){let t=new Xt,[e,n]=s.bridge,i="#c4452e",r=n-e,a=[e+r*.24,e+r*.76],o=s.B+1.2,l=new ct,c={};for(let u of a)for(let d of[-1,1]){let f=s.at(u,d*o);if(l.add(y.box(1.8,52,2.6,.15,1),i,[f.x,f.y+8,f.z],[0,f.yaw,0]),d>0)for(let x of[6,17,26,33]){let p=s.at(u,0);x===6?l.add(y.box(o*2,1.4,1.6,.1,1),i,[p.x,p.y-4,p.z],[0,p.yaw,0]):l.add(y.box(o*2,2.2,1.6,.1,1),i,[p.x,p.y+x-3,p.z],[0,p.yaw,0])}}let h=u=>{let d=[0,.24,.76,1];return u<.24?zt(1,31,(u/.24)**1.5):u>.76?zt(1,31,((1-u)/.24)**1.5):3+28*((u-.5)/.26)**2};for(let u of[-1,1]){let d=[];for(let f=0;f<=40;f++){let x=f/40,p=s.at(e+x*r,u*o);d.push([p.x,p.y+h(x),p.z]),f%1===0&&f>0&&f<40&&l.add(y.cyl(.07,.07,h(x),5),i,[p.x,p.y+h(x)/2,p.z])}l.add(y.tube(d,.28,90,8),i)}return t.add(l.build()),t.add(tr(s,[[-s.B-1.6,-.05,0],[-s.B-1.6,-2.4,0],[s.B+1.6,-2.4,1],[s.B+1.6,-.05,1]],{mat:new de({color:"#9c3826",side:ce}),skip:u=>u<e-6||u>n+6,cast:!0})),t}function A_(s,t,e,n){let i=Xe(77),r={},a=s.id,o=s.race,l=o?s.B+3.5:s.R+7,c=(x,p,m=0)=>(s.probe(x,p,r),o?Math.abs(r.lat)>l+m:Et(x,p)>l+m),h=(x,p)=>o?Math.abs(r.lat):Et(x,p)-s.R,u=(x,p,m,g=0)=>{let v=[];for(let S=0;S<x*3&&v.length<x;S++){let M=i.r(-p,p),E=i.r(-p,p);if(!c(M,E,g))continue;let b=r.h;if(b<xe+1)continue;let _=m(M,E,b);_&&v.push({x:M,y:b,z:E,ry:i()*6.28,s:1,..._})}return v},d=s.T.sea??-999,f=(x,p,m)=>{p.length&&e.add(ss(()=>x,p,130,m))};if(a==="beach"){for(let p=0;p<3;p++)f(ld(p+2),u(90,290,(m,g,v)=>v>1.4&&{y:v-.1,s:i.r(.8,1.35)}));f(f_(),u(70,240,(p,m,g)=>g>.9&&g<7&&h(p,m)<34&&{s:1})),f(Qs("#a08a72"),u(120,290,(p,m,g)=>g>-2&&{s:i.r(.5,2.2)})),f(ud("#f4e6c8","#c9793a"),u(14,230,(p,m,g)=>g>3&&g<13&&{},4)),f(ud("#7fd0d6","#e2475a"),u(12,230,(p,m,g)=>g>3&&g<13&&{},4));let x=new ct().add(y.cyl(2,3,16,20),"#fff",[0,8,0],null,1,"matte",(p,m)=>pe(Math.floor((m+8)/3.2)%2?"#e2475a":"#fbf8f0")).add(y.cyl(1.6,1.6,2.4,16),"#ffe9a0",[0,17.2,0],null,1,"glow").add(y.cone(2.3,1.8,16),"#d8283f",[0,19.2,0]).add(y.cyl(2.7,2.7,.3,20),"#26334a",[0,16,0]).add(y.ico(6,1),"#8f7c66",[0,-1.6,0],null,[1.2,.6,1.2],"flat").build();x.position.set(60,1,200),e.add(x);for(let p=0;p<5;p++){let m=new ct().add(y.lathe([[0,3.4],[.8,2],[1,0],[.9,-2],[0,-2.3]],14),["#e2475a","#fbf8f0","#2c5fd6","#ffd23f","#5fc24a"][p],[0,.3,0],[Math.PI/2,0,0],[1,1,.6],"paint").add(y.cyl(.06,.06,6,6),"#8a6238",[0,3.4,0]),g=new Wr;g.moveTo(0,0),g.lineTo(2.6,0),g.lineTo(0,5),m.add(new io(g),"#fff",[0,1.4,-.1],[0,1.57,0],1,"leaf");let v=m.build();v.position.set(-170+p*85,0,175+p*31%40),v.rotation.y=p,n.push(S=>{v.position.y=Math.sin(S+p)*.25,v.rotation.z=Math.sin(S*.8+p)*.06}),e.add(v)}fd(e,s,u(1600,240,(p,m,g)=>g>2.5&&h(p,m)<40&&{s:i.r(.7,1.3)}),["#9fae5a","#c9bd72"],n)}if(a==="jungle"){f(xm(3),u(210,290,()=>({s:i.r(.8,1.35)}),2.5)),f(xm(8),u(200,290,()=>({s:i.r(.7,1.2)}),2.5)),f(cd(4,"#3f8f3a","#5aa544"),u(330,280,()=>({s:i.r(.7,1.4)}),1)),f(ld(5),u(80,270,()=>({s:i.r(.7,1.1)}))),f(d_(),u(700,250,(p,m)=>h(p,m)<34&&{s:i.r(.8,1.8)},-2),!1);let x=p=>new ct().add(y.lathe([[.18,.9],[.22,.3],[.34,0]],10),"#f4ead6").add(y.dome(.75,16,8,1.7),p,[0,.72,0],null,[1,.8,1],"paint").add(y.sph(.12,8,6),"#fff",[.3,1.2,.3],null,[1,.5,1]).add(y.sph(.1,8,6),"#fff",[-.35,1.15,.1],null,[1,.5,1]);f(x("#e2475a"),u(120,240,(p,m)=>h(p,m)<26&&{s:i.r(.5,2.2)},-1.5)),f(x("#a35be0"),u(60,240,(p,m)=>h(p,m)<26&&{s:i.r(.5,1.6)},-1.5)),f(m_(),u(9,230,()=>({s:i.r(.9,1.4)}),9)),f(Qs("#7d8068"),u(90,260,()=>({s:i.r(.6,2)}))),fd(e,s,u(4200,230,(p,m)=>h(p,m)<38&&{s:i.r(.7,1.6)},-3),["#5f9a3c","#8ab84a"],n)}if(a==="snow"){f(gm(!0),u(520,295,(p,m,g)=>({y:g-.2,s:i.r(.7,1.7)}))),f(Qs("#8e99aa"),u(150,295,()=>({s:i.r(.6,2.6)}))),f(ud("#8a5a34","#eef4fb"),u(16,230,()=>({}),4)),f(p_(),u(14,230,()=>({s:i.r(.8,1.2)}),3)),f(hd("#8fdcff"),u(70,260,()=>({s:i.r(.6,1.7)}),0),!1);let x=new ct().add(y.sph(.9),"#f7fbff",[0,.7,0]).add(y.sph(.65),"#f7fbff",[0,1.9,0]).add(y.sph(.45),"#f7fbff",[0,2.75,0]).add(y.cone(.09,.5,8),"#ff8a2b",[0,2.75,.6],[1.57,0,0]).add(y.cyl(.4,.4,.5,14),"#23252f",[0,3.3,0]).add(y.cyl(.62,.62,.06,14),"#23252f",[0,3.08,0]).add(y.tor(.45,.12),"#d8283f",[0,2.35,0],[1.57,0,0]);for(let p of[-1,1])x.add(y.sph(.06,8,6),"#17171c",[p*.16,2.86,.4]).add(y.cyl(.04,.04,1.2,6),"#5b4030",[p*1,2.1,0],[0,0,p*-1.1]);f(x,u(26,230,(p,m)=>h(p,m)<26&&{},-.5))}if(a==="planet"){if(f(g_(),u(110,295,()=>({s:i.r(.6,2.1)}),1)),f(Qs("#8c4530",3),u(230,295,()=>({s:i.r(.5,3.2)}))),f(hd("#57e8d2"),u(90,260,()=>({s:i.r(.6,2)})),!1),f(hd("#c68cff"),u(70,260,()=>({s:i.r(.6,2.2)})),!1),o)for(let m of[.02,.33,.7]){let g=s.at(m*s.len),v=x_().build();v.position.set(g.x,g.y-1,g.z),v.rotation.y=g.yaw,v.scale.setScalar(2.25),e.add(v)}let x=new ct().add(y.lathe([[0,5.6],[1,4.6],[2.2,2.4],[2.6,.8],[1.8,0]],20),"#e7ecf2",[0,1.4,0],null,1,"paint").add(y.tor(2.55,.2),"#ff7a2f",[0,2.4,0],[1.57,0,0]).add(y.sph(.7),"#9fd8ff",[0,4.2,1.35],null,[1,1,.5],"glass");for(let m=0;m<4;m++)x.add(y.cyl(.12,.12,3,6),"#59636f",[Math.sin(m*1.57)*2.6,.9,Math.cos(m*1.57)*2.6],[-Math.cos(m*1.57)*.5,0,Math.sin(m*1.57)*.5],1,"metal");f(x,u(8,230,()=>({s:1.2}),4));let p=new ct().add(y.tube([[0,-.3,0],[.2,1.4,0],[0,2.6,.2]],.1,8,6),"#6a3f7a").add(y.sph(.42),"#ffb0ff",[0,2.8,.2],null,1,"glow").add(y.dome(.7,12,6),"#8a4f9a",[0,2.75,.2],null,[1,.7,1],"paint");f(p,u(150,240,(m,g)=>h(m,g)<34&&{s:i.r(.6,1.7)},-1),!1)}if(a==="world"){let x=(m,g)=>s.at(m*s.len,g),p=(m,g,v,S=0,M=1,E=0)=>{let b=x(g,v),_=s.probe(b.x,b.z,r).h;return m.position.set(b.x,_+E,b.z),m.rotation.y=b.yaw+S,m.scale.setScalar(M),e.add(m),b};if(o){let m=x(.066,0),g=v_().build();g.position.set(m.x,m.y-1,m.z),g.rotation.y=m.yaw,e.add(g),p(dd(20,1).build(),.185,-58),p(dd(15).build(),.215,-50),p(dd(11).build(),.245,-44),p(y_().build(),.2,30,-1.57,1,0),p(__().build(),.55,-48,1.57),p(vm().build(),.64,27,.3),p(vm().build(),.015,-400);let v=b_().build();v.position.set(-262,-2,84),v.rotation.y=1.57,v.scale.setScalar(1.25),e.add(v);let S=[],M=[];for(let P=.355*s.len;P<.505*s.len;P+=9.4){let D=s.at(P,21),I=s.probe(D.x,D.z,r).h;(Math.round(P/9.4)%6===0?M:S).push({x:D.x,y:I,z:D.z,ry:D.yaw})}f(M_(),S),f(S_(),M);let E=[],b=[];for(let[P,D]of[[.61,16],[.625,-16],[.655,-16],[.67,16],[.69,-16]]){let I=x(P,D);E.push({x:I.x,y:s.probe(I.x,I.z,r).h,z:I.z,ry:I.yaw})}f(w_(),E);for(let[P,D]of[[.615,-20],[.66,21]]){let I=x(P,D);b.push({x:I.x,y:s.probe(I.x,I.z,r).h,z:I.z,ry:I.yaw})}f(E_(),b);let _=P=>P.s/s.len,w=(P,D)=>new ct().add(y.box(9,12,8,.15,1),P,[0,6,0]).add(y.cyl(4.6,6.4,3.4,4),D,[0,13.6,0],[0,.785,0],[1,1,.9],"flat").add(new In(9.1,8,6.4),"#fff",[0,6.4,0],null,[.001,1,1]);f((()=>{let P=new ct;P.add(y.box(9,12,8,.15,1),"#eadfc8",[0,6,0]).add(y.cyl(4.6,6.4,3.2,4),"#5d6b7d",[0,13.6,0],[0,.785,0],[1,1,.9],"flat").add(y.box(9.3,.3,8.3,.05,1),"#cfc2a6",[0,12,0]).add(y.box(9.2,.25,8.2,.05,1),"#cfc2a6",[0,3.6,0]);for(let D=0;D<3;D++)for(let I=0;I<4;I++)for(let F of[-1,1])P.add(y.box(1.1,1.9,.12,.04,1),"#39485a",[-3.3+I*2.2,5.3+D*2.5-.3,F*4.02],null,1,"paint"),I<3&&P.add(y.box(.12,1.9,1.1,.04,1),"#39485a",[F*4.52,5.3+D*2.5-.3,-2.3+I*2.3],null,1,"paint");return P.add(y.box(8.2,1.4,.8,.05,1),"#d8283f",[0,2.9,4.3],[.5,0,0]),P})(),u(46,285,(P,D,I)=>{let F=_(r);return Math.abs(r.lat)<46&&(F<.13||F>.93||F>.6&&F<.72)&&I>0&&{ry:s.at(r.s).yaw+(r.lat>0?1.57:-1.57)}},5));let A=()=>{let P=_(r);return P>.14&&P<.33};f(ld(3),u(60,280,()=>A()&&{s:i.r(.7,1.1)})),f(cd(2,"#5f9a3c","#7fb04a"),u(210,290,(P,D,I)=>!A()&&I>0&&{s:i.r(.7,1.3)},1)),f(cd(7,"#f2a7c3","#ffd0df",.8),u(60,290,(P,D,I)=>{let F=_(r);return F>.34&&F<.54&&{s:i.r(.7,1.1)}},1)),f(gm(!1),u(80,290,(P,D,I)=>_(r)>.72&&I>0&&{s:i.r(.8,1.5)},1)),f(Qs("#b99a68"),u(90,290,(P,D,I)=>I>-1&&{s:i.r(.5,1.7)})),fd(e,s,u(2400,250,(P,D,I)=>!A()&&I>.5&&h(P,D)<34&&{s:i.r(.6,1.2)},-3),["#6da34b","#93b85a"],n)}else{let m=[],v=new ct,S="#d2b98c";for(let M=0;M<3;M++)v.add(y.box(1.8,8,5,.15,1),S,[-5.4,4+M*8,0]).add(y.box(13.4,1.4,5.6,.1,1),Be(S,1.1),[0,7.6+M*8,0]).add(y.tor(4.4,.7,Math.PI,16),S,[0,3+M*8,0],null,[1,.9,3]).add(y.box(11,8,.4,.1,1),"#8d7450",[0,4+M*8,-2.4]);for(let M=0;M<40;M++){let E=M/40*wt;m.push({x:Math.sin(E)*(s.R+7),y:M%7===3||M%11===5?-8:0,z:Math.cos(E)*(s.R+7),ry:E+Math.PI,s:[(s.R+7)*wt/40/12.2,1,1]})}f(v,m)}}if(a==="neon"){let[x,p]=fm(),m=["#9a8cff","#6fd8ff","#ff9ad5"].map(M=>new de({map:x,emissiveMap:p,emissive:pe(M).lerp(pe("#fff"),.5),emissiveIntensity:1.35,roughness:.35,metalness:.4})),g=[[],[],[]];for(let M=0;M<1200&&g[0].length+g[1].length+g[2].length<420;M++){let E=i.r(-430,430),b=i.r(-430,430);s.probe(E,b,r);let _=o?r.lat===60?60:Math.abs(r.lat):Et(E,b)-s.R,w=i.r(10,24);_<14+w*.75||g[M%3].push([E,b,w,i.r(10,22),Et(E,b)>240?i.r(60,190):i.r(40,105),i()<.3?.785:0])}g.forEach((M,E)=>{let b=new In(1,1,1),_=b.attributes.uv,w=new Pn(b,m[E],M.length),T=new re,A=new cn;m[E].onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec2 mu=abs(normal.y)>.5?vec2(0.):vec2((abs(normal.x)>.5?sc.z:sc.x)/16.,sc.y/40.);vMapUv=uv*mu;vEmissiveMapUv=uv*mu;`)},M.forEach((P,D)=>{T.compose(ei(P[0],P[4]/2-75,P[1]),A.setFromAxisAngle(ei(0,1,0),P[5]),ei(P[2],P[4],P[3])),w.setMatrixAt(D,T)}),w.computeBoundingSphere(),e.add(w)});let v=[["SUKHU SPEEDWAY"],["ROTI","ALL NIGHT"],["MASSI\u2019S CHAI"],["TURBO","LASSI"],["NO BRAKES","NO PROBLEM"],["COUSIN","BANK"],["MANGO COLA"],["SAMOSA 9"]],S=o?16:12;for(let M=0;M<S;M++){let E=M%2?1:-1,b=o?s.at((M+.5)/S*s.len,E*17):{x:Math.sin(M/S*wt)*(s.R+16),z:Math.cos(M/S*wt)*(s.R+16),y:2,yaw:M/S*wt+Math.PI/2},_=["#ff3fa4","#35e6ff","#ffe45c","#7dff9c"][M%4],w=ad(v[M%v.length],"#0d0a22",_),T=new Lt(new Ke(15,7.5),new we({map:w,side:ce,toneMapped:!1}));if(s.probe(b.x,b.z,r),o&&r.h>xe+1)continue;T.position.set(b.x,b.y+6.5,b.z),T.rotation.y=o?b.yaw+Math.PI-E*.55:M/S*wt+Math.PI,e.add(T);let A=new ct().add(y.box(.7,60,.7,.05,1),"#1b1730",[0,-27,0],null,1,"metal").build();A.position.copy(T.position),e.add(A)}R_(e,s,n)}if(a==="space"){let x=new ct().add(y.tor(34,5,wt,60),"#c3cbd8",void 0,[Math.PI/2,0,0],1,"paint").add(y.tor(34,5.15,wt,60),"#4fc3ff",void 0,[Math.PI/2,0,0],[1,1,.16],"glow").add(y.cyl(8,8,34,26),"#aab4c6",void 0,null,1,"paint").add(y.sph(10.5,26,18),"#dfe5ee",[0,17,0],null,[1,.7,1],"paint").add(y.cyl(3,9,9,20),"#59636f",[0,-20,0],null,1,"metal").add(y.tor(8.2,.5),"#ff7a2f",[0,8,0],[1.57,0,0],1,"glow").add(y.tor(8.2,.5),"#ff7a2f",[0,-8,0],[1.57,0,0],1,"glow");for(let S=0;S<6;S++){let M=S/6*wt;x.add(y.cyl(1.7,1.7,26,12),"#8d98ab",[Math.sin(M)*20,0,Math.cos(M)*20],[Math.PI/2,0,-M],1,"metal")}for(let S of[-1,1])x.add(y.box(44,.4,12,.1,1),"#2a4fa0",[S*34,40,0],[.4,0,0],1,"paint").add(y.cyl(.7,.7,26,8),"#8d98ab",[0,30,0],null,1,"metal").add(y.cyl(.5,.5,70,8),"#8d98ab",[0,40,0],[0,0,1.57],1,"metal");let p=x.build(!1);p.position.set(o?30:0,o?34:-64,o?62:0),o&&p.scale.setScalar(.8),n.push(S=>p.rotation.y=S*.03),e.add(p);let m=[];for(let S=0;S<260;S++){let M=i.r(-420,420),E=i.r(-120,130),b=i.r(-420,420);o&&(s.probe(M,b,r),Math.abs(r.lat)<24)&&E>-25&&E<70||!o&&Et(M,b)<s.R+26&&E>-30||m.push({x:M,y:E,z:b,rx:i()*6,ry:i()*6,s:i.r(1,7)})}f(Qs("#7d7690",5),m,!1);let g=ym("#3f7fd6","#6fd0a0","#fff");g.position.set(-260,-210,-420),g.scale.setScalar(260),e.add(g);let v=ym("#d98a5a","#f0c28a","#8a4a3a",1);v.position.set(460,160,340),v.scale.setScalar(80),e.add(v)}}function ym(s,t,e,n){let i=new Xt,r=new Lt(new Gn(1,64,40),new _e({fog:!1,uniforms:{a:{value:pe(s)},b:{value:pe(t)},c:{value:pe(e)},s:{value:ei(.6,.5,-.25).normalize()}},vertexShader:"varying vec3 p,n,v;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p,n,v;uniform vec3 a,b,c,s;float h(vec3 q){q=fract(q*.3183+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}float N(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float F(vec3 q){float r=0.,k=.5;for(int i=0;i<5;i++){r+=k*N(q);q=q*2.1+3.;k*=.5;}return r;}void main(){${n?"float l=F(vec3(p.y*9.,p.y*2.,1.)+F(p*3.)*.6);":"float l=smoothstep(.47,.56,F(p*3.));"}vec3 q=mix(a,b,l);${n?"q=mix(q,c,smoothstep(.55,.75,F(vec3(p.y*16.,2.,p.y)))*.6);":"q=mix(q,c,smoothstep(.52,.7,F(p*4.+9.))*.85);"}float d=max(dot(n,s),0.);float r=pow(1.-max(dot(n,v),0.),3.);gl_FragColor=vec4(q*(.05+1.15*d)+mix(a,vec3(.6,.8,1.),.6)*r*(.25+d),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));if(i.add(r),n){let a=new Lt(new Ii(1.4,2.2,80),new we({color:"#e6c09a",side:ce,transparent:!0,opacity:.5,fog:!1}));a.rotation.x=1.2,i.add(a)}return i}function R_(s,t,e){let i=new Float32Array(2100),r=new Float32Array(700*3),a=[],o=Xe(3);for(let h=0;h<700;h++){let u=h%10,d=-34+u*9,f=u%2,x=-300+u*137%600;a.push([f,x+o.r(-2,2),d+o.r(-.6,.6),o.r(-430,430),(h%2?1:-1)*o.r(16,26)]);let p=pe(h%2?"#ffd9a0":"#ff4a5a");r.set([p.r*2,p.g*2,p.b*2],h*3)}let l=new ae;l.setAttribute("position",new Ne(i,3)),l.setAttribute("color",new Ne(r,3));let c=new ka(l,new Hr({size:2.2,map:ph(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}));c.frustumCulled=!1,e.push(h=>{for(let u=0;u<700;u++){let[d,f,x,p,m]=a[u],g=((p+m*h+430)%860+860)%860-430;i[u*3]=d?g:f,i[u*3+1]=x,i[u*3+2]=d?f:g}l.attributes.position.needsUpdate=!0}),s.add(c)}function fd(s,t,e,n,i){if(!e.length)return;let r=[],a=[],o=pe(n[0]),l=pe(n[1]);for(let v=0;v<7;v++){let S=v*.9,M=Math.sin(v*2.4)*.28,E=Math.cos(v*2.4)*.28,b=.55+v*7%5*.09,_=Math.cos(S)*.05,w=Math.sin(S)*.05,T=Math.sin(S)*.16,A=Math.cos(S)*.16;r.push(M-_,0,E-w,M+_,0,E+w,M+T,b,E+A);let P=o.clone().multiplyScalar(.55);a.push(P.r,P.g,P.b,P.r,P.g,P.b,l.r,l.g,l.b)}let c=new ae;c.setAttribute("position",new Rt(r,3)),c.setAttribute("color",new Rt(a,3));let h=[];for(let v=0;v<r.length/3;v++)h.push(0,1,0);c.setAttribute("normal",new Rt(h,3));let u=new de({vertexColors:!0,side:ce,roughness:.9}),d={value:0};u.onBeforeCompile=v=>{v.uniforms.uT=d,v.vertexShader=`uniform float uT;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float wx=instanceMatrix[3][0],wz=instanceMatrix[3][2];transformed.x+=sin(uT*2.1+wx*.35+wz*.2)*.16*position.y;transformed.z+=cos(uT*1.7+wz*.3)*.1*position.y;`)},i.push(v=>d.value=v);let f=new Map;for(let v of e){let S=Math.floor(v.x/90)+","+Math.floor(v.z/90);(f.get(S)||f.set(S,[]).get(S)).push(v)}let x=new re,p=new cn,m=ei(0,1,0),g=new Xt;g.userData.grass=1;for(let v of f.values()){let S=new Pn(c,u,v.length);v.forEach((M,E)=>S.setMatrixAt(E,x.compose(ei(M.x,M.y-.03,M.z),p.setFromAxisAngle(m,M.ry),ei(M.s,M.s,M.s)))),S.receiveShadow=!0,S.computeBoundingSphere(),g.add(S)}s.add(g)}function C_(s,t,e){let r=new Uint8Array(262144),a={};for(let h=0;h<256;h++)for(let u=0;u<256;u++){let d=s.probe((u/256-.5)*640,(h/256-.5)*640,a).h,f=(h*256+u)*4;r[f]=Wt((s.T.sea-d)*32+64,0,255),r[f+3]=255}let o=new Bs(r,256,256);o.magFilter=o.minFilter=pn,o.needsUpdate=!0;let l=new _e({transparent:!0,uniforms:{t:{value:0},up:{value:0},dep:{value:o},det:{value:id()},sunD:{value:ei(...t.sun).normalize()},sunC:{value:pe(t.sunC)},sky:{value:pe(t.mid)},hor:{value:pe(t.hor)},fogC:{value:pe(t.fog)},fogD:{value:t.dens}},vertexShader:"varying vec3 w;varying float d;uniform float t,up;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=up+sin(p.x*.09+t*1.1)*.12+sin(p.z*.13-t*.9)*.1;w=p.xyz;vec4 v=viewMatrix*p;d=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec3 w;varying float d;uniform float t,up,fogD;uniform sampler2D dep,det;uniform vec3 sunD,sunC,sky,hor,fogC;void main(){vec3 a=texture2D(det,w.xz*.045+vec2(t*.018,t*.011)).rgb,b=texture2D(det,w.xz*.021-vec2(t*.009,t*.014)).rgb,c=texture2D(det,w.xz*.17+vec2(-t*.05,t*.04)).rgb;vec2 s=(a.gb+b.gb+c.gb*.7-1.35)*1.5;vec3 n=normalize(vec3(s.x,2.2,s.y));vec3 v=normalize(cameraPosition-w);vec2 q=w.xz/${640 .toFixed(1)}+.5;float D=(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)?(texture2D(dep,q).r*255.-64.)/32.+up:6.;float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 deep=mix(vec3(.12,.66,.68),vec3(.015,.24,.42),smoothstep(0.,5.5,D));vec3 r=reflect(-v,n);vec3 S=mix(hor,sky,smoothstep(0.,.5,r.y));vec3 col=mix(deep,S,f);col+=sunC*pow(max(dot(r,sunD),0.),260.)*3.5;float e=smoothstep(1.,.0,D+(a.r-.5)*1.1+sin(D*7.-t*2.2)*.16);col=mix(col,vec3(.97),e*.85);col=mix(fogC,col,exp(-fogD*fogD*d*d));gl_FragColor=vec4(col,mix(.55,.97,smoothstep(-.1,1.6,D))*smoothstep(-.35,.0,D+.15));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),c=new Lt(new Ke(2400,2400,160,160).rotateX(-Math.PI/2),l);return c.position.y=s.T.sea,c.renderOrder=2,e.push((h,u)=>{if(l.uniforms.t.value=h,s.waves.length){let d=12-s.tide(u);l.uniforms.up.value=.1+d/17*2.35}}),c}function P_(s,t,e){let n={},i=s.R,r=34,a=96,o=[],l=[],c=[],h=s.A.pit||0;for(let b=0;b<=r;b++)for(let _=0;_<=a;_++){let w=_/a*wt,T=h+(i-h)*b/r,A=Math.sin(w)*T,P=Math.cos(w)*T,D=.6+(s.A.mound||0)*Cn(17,3,T);o.push(A,D+.02,P),l.push(A/17,P/17)}for(let b=0;b<r;b++)for(let _=0;_<a;_++){let w=b*(a+1)+_,T=w+a+1;c.push(w,T,w+1,w+1,T,T+1)}let u=new ae;u.setAttribute("position",new Rt(o,3)),u.setAttribute("uv",new Rt(l,2)),u.setIndex(c),u.computeVertexNormals();let d={beach:"arena",jungle:"dirt",snow:"snow",world:"arena",planet:"rust"}[s.id]||t.road,f=sd(d,1),x=f.map,p=new de({map:x,roughness:f.rough,metalness:f.metal,side:ce,color:s.id==="world"?"#fff":"#f3efe6"});f.em?(p.emissiveMap=f.em,p.emissive=pe("#fff"),p.emissiveIntensity=1):md(p,.5);let m=new Lt(u,p);m.receiveShadow=!0,e.add(m);let g=new Lt(new Ii(i-4.4,i-4,96).rotateX(-Math.PI/2),new we({color:t.kerb[0],transparent:!0,opacity:.8}));if(g.position.y=.66,e.add(g),s.thin){let b=new de({color:"#232c40",roughness:.5,metalness:.6,side:ce}),_=new Lt(new Ln(i+.3,i*.55,14,96,1,!0),b);if(_.position.y=-6.45,e.add(_),s.id==="neon"){let w=new Lt(new Ln(i*.55,i*.55,120,40,1,!0),b);w.position.y=-72,e.add(w)}if(h){let w=new Lt(new fi(h,.35,10,60).rotateX(Math.PI/2),new we({color:pe("#ff7a2f").multiplyScalar(1.5),toneMapped:!1}));w.position.y=.65,e.add(w);let T=new Lt(new Ln(h,h+3,16,60,1,!0),b);T.position.y=-7.4,e.add(T)}}let v=72,S=[],M=t.railC||t.kerb[1];for(let b=0;b<v;b++){let _=(b+.5)/v*wt,w=Math.sin(_),T=Math.cos(_);s.A.open&&s.gap(w,T)||S.push({x:w*(i+.4),y:.5,z:T*(i+.4),ry:_,c:b%2?t.kerb[0]:t.kerb[1]})}let E=(i+.4)*wt/v;if(e.add(la(s.thin?new ct().add(y.box(E,1,.5,.08,1),"#2a3048",[0,.5,0],null,1,"metal").add(y.box(E,.16,.56,.04,1),M,[0,.72,0],null,1,"glow"):new ct().add(y.box(E*1.01,1.5,.8,.12,2),"#fff",[0,.6,0]),S)),s.A.open){let b=[];for(let _=0;_<180;_++){let w=_/180*wt;s.gap(Math.sin(w),Math.cos(w))&&_%2&&b.push({x:Math.sin(w)*(i-.8),y:.66,z:Math.cos(w)*(i-.8),ry:w})}e.add(la(new ct().add(y.box(1.6,.03,1,.01,1),"#ffcf3a",void 0,null,1,"glow"),b,!1))}for(let b of s.ramps)e.add(bm(s,b))}var er=(s,t,e,n,i)=>{s.add(y.sph(i,12,8),"#fff",[t,e,n],null,1,"paint").add(y.sph(i*.55,10,8),"#17171c",[t,e,n+i*.62],null,1,"paint")};function I_(s){let t=new Xt,e=new ct,n=[],i=(r,a,o,l,c,h=1)=>{for(let u of[-1,1])for(let d=0;d<r;d++){let f=new Xt,x=new ct().add(y.cap(.09*h,c,8),a,[0,-c/2,0]).build();f.position.set(u*o,c+.05,(r===1?0:d/(r-1)-.5)*l),f.add(x),t.add(f),n.push(f)}};switch(s){case"crab":e.add(y.sph(.7),"#e2502f",[0,.6,0],null,[1.25,.62,.9],"paint");for(let r of[-1,1])e.add(y.cyl(.04,.04,.4,6),"#e2502f",[r*.25,1.05,.35]),er(e,r*.25,1.28,.35,.14),e.add(y.tube([[r*.7,.55,.3],[r*1.15,.6,.65],[r*1,.7,1]],.12,8,8),"#c23a20",void 0,null,1,"paint"),e.add(y.sph(.32),"#e2502f",[r*.95,.78,1.1],null,[.9,.7,1.2],"paint"),e.add(y.cone(.12,.5,6),"#ffb08a",[r*1.05,.85,1.5],[1.4,0,0]);i(3,"#c23a20",.75,.9,.5);break;case"ball":e.add(y.sph(1.6,24,16),"#fff",[0,0,0],null,1,"paint",(r,a,o)=>pe(["#e2475a","#fff","#2c8fd6","#fff","#ffd23f","#fff"][Math.floor((Math.atan2(r,o)+Math.PI)/wt*5.999)]));break;case"log":e.add(y.cyl(.8,.8,7,16),"#6b4a2c",void 0,[0,0,1.57],1,"matte",(r,a,o)=>.8+.3*Math.sin(Math.atan2(r,o)*11)).add(y.cyl(.66,.66,7.04,16),"#c39a63",void 0,[0,0,1.57]).add(y.cyl(.3,.3,7.08,12),"#a57a48",void 0,[0,0,1.57]).add(y.sph(.5,8,6),"#5f9a3c",[1.6,.6,.3],null,[1.4,.4,1]);break;case"boar":e.add(y.sph(.9),"#6b4a3a",[0,1.05,-.1],null,[.85,.85,1.35],"soft").add(y.sph(.55),"#7a5644",[0,1.05,1.15],null,[.9,.9,1.1],"soft").add(y.cyl(.24,.28,.35,12),"#c48a7a",[0,.92,1.8],[1.57,0,0]);for(let r of[-1,1])er(e,r*.26,1.3,1.55,.11),e.add(y.cone(.07,.4,8),"#fff6e0",[r*.28,.95,1.75],[-.4,0,r*.4]).add(y.cone(.16,.35,6),"#5b3d30",[r*.4,1.6,1.05],[0,0,-r*.5]);for(let r=0;r<6;r++)e.add(y.cone(.1,.45,6),"#3a2820",[0,1.95-Math.abs(r-2)*.06,.8-r*.35],[-.5,0,0]);i(2,"#4a3228",.4,1.3,.55,1.5);break;case"snowball":e.add(_m(2.4,.07),"#f4f9ff",[0,0,0]);break;case"asteroid":e.add(_m(2.2,.6),"#8a8198",[0,0,0],null,1,"flat").add(y.sph(.4,10,8),"#ff8a3a",[1.4,.8,.9],null,1,"glow").add(y.sph(.3,10,8),"#ff8a3a",[-1.2,-.6,1.4],null,1,"glow");break;case"devil":for(let r=0;r<7;r++){let a=new Lt(new fi(.5+r*.34,.24+r*.05,8,22),new de({color:"#d98a5a",transparent:!0,opacity:.38,depthWrite:!1}));a.rotation.x=Math.PI/2,a.position.y=.4+r*.85,t.add(a)}t.userData.spin=1;break;case"camel":{let r="#cf9f63";e.add(y.sph(1),r,[0,2.2,0],null,[.75,.7,1.4],"soft").add(y.sph(.55),r,[0,2.9,.4],null,[.8,1,.9],"soft").add(y.sph(.5),r,[0,2.8,-.5],null,[.8,1,.9],"soft").add(y.tube([[0,2.2,1.2],[0,2.1,1.8],[0,3,2.2]],.24,10,10),r,void 0,null,1,"soft").add(y.sph(.36),r,[0,3.15,2.45],null,[.8,.8,1.35],"soft").add(y.box(1.5,.12,1.4,.05,2),"#d8283f",[0,2.85,-.05]);for(let a of[-1,1])er(e,a*.24,3.3,2.6,.1);i(2,"#b98a52",.42,1.7,1.55,1.3);break}case"taxi":e.add(y.box(2.1,.8,4.4,.25),"#f2b21f",[0,.85,0],null,1,"paint").add(y.box(1.8,.75,2.3,.28),"#26303c",[0,1.5,-.2],null,1,"paint").add(y.box(1.7,.1,2,.05),"#f2b21f",[0,1.92,-.2],null,1,"paint").add(y.box(.8,.28,.3,.06),"#fff6d0",[0,2.12,-.2],null,1,"glow").add(y.box(1.8,.2,.1,.04),"#c3cad3",[0,.55,2.22],null,1,"metal");for(let r of[-1,1]){e.add(y.sph(.17,10,8),"#fff6d0",[r*.75,.9,2.18],null,1,"glow").add(y.box(.3,.15,.05,.02),"#ff2a3a",[r*.75,.95,-2.2],null,1,"glow");for(let a of[-1.35,1.35])e.add(y.cyl(.42,.42,.3,18),"#1b1b22",[r*.98,.42,a],[0,0,1.57]).add(y.cyl(.2,.2,.32,12),"#c3cad3",[r*.98,.42,a],[0,0,1.57],1,"metal");for(let a=0;a<8;a++)e.add(y.box(.02,.14,.25,.005,1),a%2?"#17171c":"#fff",[r*1.06,.95,-1.6+a*.42])}break;case"pigeons":for(let r=0;r<7;r++){let a=new Xt,o=new ct().add(y.sph(.22),"#8d97a8",[0,.25,0],null,[.8,.8,1.3]).add(y.sph(.13),"#5d7a8a",[0,.5,.22]).add(y.cone(.03,.1,6),"#ffb52e",[0,.48,.37],[1.57,0,0]).add(y.box(.2,.03,.25,.01),"#6b7485",[0,.28,-.35]);a.add(o.build()),a.position.set(Math.sin(r*2.4)*1.1,0,Math.cos(r*2.4)*1.1),t.add(a),n.push(a)}t.userData.hop=1;break;case"drone":e.add(y.sph(.8),"#2a2550",[0,1,0],null,[1.2,.7,1.2],"paint").add(y.sph(.3),"#ff3fa4",[0,.95,.8],null,1,"glow").add(y.tor(1,.07),"#35e6ff",[0,1,0],[1.57,0,0],1,"glow");for(let r=0;r<4;r++){let a=r*wt/4+.785;e.add(y.box(.15,.1,1.1,.03),"#59636f",[Math.sin(a)*.9,1.2,Math.cos(a)*.9],[0,a,0],1,"metal").add(y.cyl(.55,.55,.03,18),"#8fe9ff",[Math.sin(a)*1.45,1.32,Math.cos(a)*1.45],null,1,"glass")}break}return t.add(e.build()),n.length&&(t.userData.legs=n),t}function _m(s,t){let e=y.ico(s,3),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),a=n.getY(i),o=n.getZ(i),l=1+Mn(r*.7+9,a*.7+o*.9,3,4)*t;n.setXYZ(i,r*l,a*l,o*l)}return e.computeVertexNormals(),e}function L_(s){let t=new Xt,e=new ct,n=new Xt,i=new ct,r=[.6,1.6,0];switch(s){case"monkey":{let a="#7a4a2c",o="#e6b98f";e.add(y.cap(.42,.5),a,[0,1,0],null,1,"soft").add(y.sph(.3),o,[0,1,.24],null,[1,1.3,.7]).add(y.sph(.45),a,[0,1.95,0],null,1,"soft").add(y.sph(.34),o,[0,1.88,.2],null,[1.1,.9,.75]).add(y.sph(.2),o,[0,1.75,.42],null,[1.3,.8,.8]);for(let c of[-1,1])e.add(y.sph(.16),o,[c*.47,1.98,0],null,[.5,1,1]),er(e,c*.15,2.02,.4,.1),e.add(y.tube([[c*.25,.6,.1],[c*.5,.35,.4],[c*.4,.05,.3]],.11,8,8),a);e.add(y.tube([[0,.7,-.4],[0,.6,-.9],[.1,1.2,-1.2],[.1,1.7,-.95]],.07,12,8),a).add(y.tube([[-.4,1.35,0],[-.7,1,.2],[-.6,.7,.4]],.1,8,8),a),i.add(y.tube([[0,0,0],[.2,.3,0],[.15,.75,.1]],.1,8,8),a).add(y.sph(.14),o,[.15,.82,.1]).add(y.tube([[0,.8,.1],[.12,1.05,.16],[.3,1.15,.16]],.08,8,6),"#ffd23f"),r=[.38,1.35,0];let l=new ct().add(y.cyl(.9,1.1,3.2,12),"#6b4a2c",[0,-1.6,0]).add(y.cyl(.85,.85,.06,12),"#c39a63",[0,.02,0]).build();t.add(l),t.userData.lift=3;break}case"yeti":{let a="#e8f1fa",o="#7fa9cf";e.add(y.sph(1.35),a,[0,1.9,0],null,[1,1.1,.85],"soft").add(y.sph(.75),a,[0,3.35,.15],null,1,"soft").add(y.sph(.55),o,[0,3.3,.45],null,[1,.85,.7]).add(y.box(.6,.18,.1,.04),"#26334a",[0,3.02,.82]);for(let l of[-1,1])er(e,l*.24,3.5,.78,.14),e.add(y.cone(.05,.16,6),"#fff",[l*.18,3.06,.88]).add(y.cone(.14,.6,8),"#4a5a7a",[l*.5,4,0],[0,0,-l*.5]).add(y.cap(.36,.5),a,[l*.55,.45,.1],null,1,"soft").add(y.sph(.36),o,[l*.55,.12,.35],null,[1,.5,1.4]);for(let l=0;l<14;l++)e.add(y.cone(.2,.6,6),l%2?"#fff":a,[Math.sin(l*1.3)*1.15,1.2+l%5*.45,Math.cos(l*1.3)*.95],[Math.PI-.4*Math.cos(l*1.3),0,.4*Math.sin(l*1.3)],1,"soft");e.add(y.tube([[-1.1,2.7,0],[-1.7,2,.2],[-1.5,1.2,.5]],.32,8,10),a,void 0,null,1,"soft"),i.add(y.tube([[0,0,0],[.5,.5,0],[.4,1.4,.1]],.32,8,10),a,void 0,null,1,"soft").add(y.sph(.55),"#fff",[.4,1.9,.1]),r=[1.05,2.6,0];break}case"ufo":e.add(y.lathe([[0,.5],[1.2,.42],[2.4,.05],[2.5,-.05],[1.4,-.4],[0,-.5]],30),"#aab4c6",void 0,null,1,"metal").add(y.dome(1.05),"#9fffd0",[0,.35,0],null,1,"glass").add(y.sph(.42),"#8ad24f",[0,.75,0],null,[1,1.15,1],"paint").add(y.cyl(.7,.9,.12,20),"#7dff9c",[0,-.48,0],null,1,"glow");for(let a of[-1,1])e.add(y.sph(.12),"#0d0a14",[a*.17,.85,.34],null,[.8,1.3,.6],"paint");for(let a=0;a<10;a++)e.add(y.sph(.13,8,6),a%2?"#ff5fd2":"#ffe45c",[Math.sin(a*.628)*2.1,.12,Math.cos(a*.628)*2.1],null,1,"glow");t.userData.fly=1;break;case"worm":{let a="#b8577a";for(let o=0;o<6;o++)e.add(y.sph(1.5-o*.05,18,12),o%2?a:"#9a4466",[0,o*1.25,Math.sin(o*.5)*.5],null,[1,.72,1],"paint");e.add(y.tor(1.05,.3,wt,22),"#ffb0c0",[0,7.1,.5],[1.57,0,0],1,"paint").add(y.cyl(1,.8,.5,18),"#4a1228",[0,6.95,.5]);for(let o=0;o<10;o++)e.add(y.cone(.13,.5,6),"#fff6e0",[Math.sin(o*.628)*.95,7.3,.5+Math.cos(o*.628)*.95],[Math.cos(o*.628)*.5,0,-Math.sin(o*.628)*.5]);for(let o of[-1,1])er(e,o*.7,6.1,1.7,.32);t.userData.dig=1;break}case"mummy":{let a="#e6dcc0";e.add(y.cap(.5,.9),a,[0,1.35,0],null,[1,1,.8]).add(y.sph(.48),a,[0,2.55,0],null,[.95,1.1,1]).add(y.box(.72,.2,.2,.05),"#2a2218",[0,2.62,.38]);for(let o of[-1,1])e.add(y.sph(.08),"#ffd23f",[o*.17,2.62,.5],null,1,"glow").add(y.cap(.2,.6),a,[o*.25,.4,0]);for(let o=0;o<9;o++)e.add(y.tor(.5,.045),"#c4b68f",[0,.7+o*.16,0],[1.57+Math.sin(o*2)*.25,Math.cos(o*3)*.25,0],[1.02,.84,1]);for(let o=0;o<4;o++)e.add(y.tor(.45,.04),"#c4b68f",[0,2.25+o*.19,0],[1.57+Math.sin(o*2)*.3,0,0]);e.add(y.tube([[-.5,1.9,0],[-.8,1.7,.6],[-.7,1.7,1.1]],.16,8,8),a),i.add(y.tube([[0,0,0],[.3,.2,.4],[.2,.3,1]],.16,8,8),a).add(y.box(.12,.5,.04,.01),a,[.2,.05,1.05]),r=[.5,1.9,0];break}case"lion":{let a="#9aa39a";e.add(y.box(2.4,1,2.8,.12,2),"#7d857d",[0,.5,0],null,1,"flat").add(y.sph(.95),a,[0,1.9,-.2],null,[.85,1,1.1]).add(y.sph(.72),a,[0,3,.45]);for(let o=0;o<12;o++)e.add(y.sph(.28,10,8),Be(a,.85),[Math.sin(o*.524)*.72,3+Math.cos(o*.524)*.72,.15]);e.add(y.sph(.34),a,[0,2.78,1.05],null,[1.2,.8,.8]).add(y.box(.5,.14,.2,.05),"#5a1a12",[0,2.6,1.2]);for(let o of[-1,1])e.add(y.sph(.13),"#ffb52e",[o*.28,3.2,1.02],null,1,"glow").add(y.cap(.26,.9),a,[o*.5,1.5,.8]).add(y.sph(.3),a,[o*.5,1.05,1.05],null,[1,.6,1.2]);break}case"pelican":{e.add(y.sph(.6),"#f4f1ea",[0,1.2,0],null,[.85,.85,1.3],"soft").add(y.tube([[0,1.4,.5],[0,2,.75],[0,2.35,.6]],.17,8,10),"#f4f1ea").add(y.sph(.3),"#f4f1ea",[0,2.45,.65]).add(y.cone(.17,1.3,10),"#ff9a3a",[0,2.35,1.45],[1.65,0,0],[1,1,.5]).add(y.sph(.28),"#ffb86a",[0,2.18,1.2],null,[.7,.8,1.7]);for(let o of[-1,1])er(e,o*.2,2.55,.82,.09),e.add(y.cyl(.05,.05,.7,6),"#ff9a3a",[o*.22,.35,0]).add(y.sph(.45),"#59616f",[o*.5,1.3,-.2],null,[.25,.7,1.4]);let a=new ct().add(y.cyl(.4,.45,4,10),"#8a6238",[0,-2,0]).build();t.add(a),t.userData.lift=1.8;break}case"sentry":e.add(y.cyl(.5,.7,.5,16),"#2a2550",[0,0,0],null,1,"metal").add(y.sph(.95),"#3a3468",[0,1,0],null,1,"paint").add(y.tor(.98,.09),"#ff3fa4",[0,1,0],[1.57,0,0],1,"glow").add(y.sph(.42),"#ff3a4a",[0,1.1,.72],null,1,"glow").add(y.cyl(.09,.09,1.1,8),"#c3cad3",[.5,1.4,.7],[1.57,0,0],1,"metal").add(y.cyl(.09,.09,1.1,8),"#c3cad3",[-.5,1.4,.7],[1.57,0,0],1,"metal"),t.userData.fly=1;break}return t.add(e.build()),Object.keys(i.p).length&&(n.add(i.build()),n.position.set(...r),t.add(n),t.userData.arm=n),t}function Mm(s){let t=new ct;if(s==="banana"){t.add(y.sph(.1,8,6),"#8a6a1a",[0,.42,0]);for(let n=0;n<4;n++){let i=n*1.57;t.add(y.tube([[0,.42,0],[Math.sin(i)*.3,.34,Math.cos(i)*.3],[Math.sin(i)*.62,.04,Math.cos(i)*.62]],.09,8,6),"#ffd83a",void 0,null,1,"paint")}}s==="fish"&&t.add(y.sph(.35),"#8fb4c8",[0,.2,0],null,[.6,.5,1.5],"metal").add(y.cone(.25,.4,4),"#6f94a8",[0,.2,-.65],[1.57,0,0],[1,1,.3],"metal"),s==="snow"&&t.add(y.sph(.8),"#f4f9ff"),s==="slime"&&t.add(y.sph(.6),"#8aff4f",void 0,null,1,"glow"),s==="zap"&&t.add(y.sph(.45),"#ff5fb0",void 0,null,1,"glow"),s==="wrap"&&t.add(y.sph(.45),"#e6dcc0").add(y.tor(.45,.08),"#c4b68f",void 0,[.6,.3,0]),s==="fire"&&t.add(y.sph(.55),"#ff9a2b",void 0,null,1,"glow").add(y.sph(.4),"#ffe45c",[0,.2,0],null,1,"glow"),s==="worm"&&t.add(y.ico(.3,0),"#8c4530");let e=t.build();return e.scale.setScalar(1.5),e}function D_(s,t){let e=new Xt,n=s.at(0),i=new ct,r=s.thin;for(let d of[-1,1])i.add(y.box(1,9.5,1,.15,2),r?"#2a3048":"#0f5b3c",[d*(s.B+1),4.5,0],null,1,"paint").add(y.box(1.7,.7,1.7,.1,2),"#17171c",[d*(s.B+1),.2,0]);i.add(y.box(s.B*2+3.4,2.7,.9,.2,2),r?"#2a3048":"#0f5b3c",[0,8.6,0],null,1,"paint"),e.add(i.build());let a=ad(["SUKHU SPEEDWAY"],"#0b4a31","#fff6df",1024,128);for(let d of[0,1]){let f=new Lt(new Ke(s.B*2,2.3),new we({map:a,toneMapped:!1}));f.position.set(0,8.6,d?.47:-.47),f.rotation.y=d?0:Math.PI,e.add(f)}let o=document.createElement("canvas");o.width=256,o.height=32;let l=o.getContext("2d");for(let d=0;d<32;d++)for(let f=0;f<4;f++)l.fillStyle=(d+f)%2?"#111":"#fff",l.fillRect(d*8,f*8,8,8);let c=new Wi(o);c.colorSpace=nn;let h=new Lt(new Ke(s.hw*2,2.4).rotateX(-Math.PI/2),new de({map:c,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));h.position.y=.05,h.receiveShadow=!0,e.add(h);let u=[];for(let d=0;d<4;d++){let f=new Lt(new Gn(.38,14,10),new we({color:"#301014",toneMapped:!1}));f.position.set(-2.4+d*1.6,6.7,-.5),e.add(f),u.push(f)}return e.userData.lamps=u,e.position.set(n.x,n.y,n.z),e.rotation.y=n.yaw,e}function Sm(s){let t=a_[s.id],e=new Xt,n=[],i={root:e,clk:n,L:t,movers:[],beasts:[],items:[]};e.add(i.sky=pd(t)),n.push(a=>i.sky.material.uniforms.t.value=a),s.thin||e.add(l_(s,t)),s.race?(e.add(c_(s,t)),u_(s,t,e),e.add(i.gate=D_(s,t))):P_(s,t,e);for(let a of s.patch)e.add(h_(s,a,n));s.T.sea!==null&&(s.race||s.id==="beach")&&e.add(C_(s,t,n)),A_(s,t,e,n);let r={beach:"#a08a72",jungle:"#7d8068",snow:"#8e99aa",planet:"#8c4530",world:"#b99a68"}[s.id];if(s.solid.length&&e.add(la(r?Qs(r,2):new ct().add(y.cyl(.92,1,3,8),"#2a3048",[0,.8,0],null,1,"metal").add(y.cyl(.95,.95,.12,8),t.railC,[0,1.6,0],null,1,"glow").add(y.cyl(.98,.98,.12,8),t.railC,[0,.8,0],null,1,"glow"),s.solid.map((a,o)=>({x:a.x,y:s.probe(a.x,a.z,{}).h-.1,z:a.z,ry:o*1.7,s:[a.r*.95,a.r*1.1,a.r*.95]})))),s.low.length)for(let a of s.low)e.add(la(new ct().add(y.cyl(.38,.42,a.w*2,12),"#6b4a2c",[0,.3,0],[0,0,1.57]).add(y.cyl(.3,.3,a.w*2+.04,12),"#c39a63",[0,.3,0],[0,0,1.57]).add(y.sph(.4,8,6),"#5f9a3c",[a.w*.4,.6,0],null,[1.5,.35,1]),[{x:a.x,y:s.probe(a.x,a.z,{}).h,z:a.z,ry:a.yaw}]));for(let a of s.move){let o;if(a.ty==="gate"){o=new Xt;let l=Et(a.a.x-a.b.x,a.a.z-a.b.z);o.add(new ct().add(y.box(.5,1.9,.5,.08,2),"#2a3048",[-l/2,.9,0],null,1,"metal").add(y.box(.5,1.9,.5,.08,2),"#2a3048",[l/2,.9,0],null,1,"metal").build());let c=new Xt;for(let h of[.35,.8]){let u=new Lt(new Ln(.07,.07,l,8).rotateZ(Math.PI/2),new we({color:pe("#ff2a4a").multiplyScalar(2.2),toneMapped:!1}));u.position.y=h,c.add(u);let d=new Lt(new Ke(l,.55),new we({color:"#ff2a4a",transparent:!0,opacity:.25,side:ce,depthWrite:!1,blending:Dn}));d.position.y=h,c.add(d)}o.add(c),o.userData.beam=c,o.position.set((a.a.x+a.b.x)/2,a.a.y,(a.a.z+a.b.z)/2),o.rotation.y=a.yaw}else a.ty==="geyser"?(o=new ct().add(y.lathe([[1,.35],[1.5,.3],[2.6,0],[2.7,-.2]],18),"#6d2f2c",void 0,null,1,"flat").add(y.cyl(1.05,1.05,.05,18),"#ffb06a",[0,.12,0],null,1,"glow").build(),o.position.set(a.a.x,s.probe(a.a.x,a.a.z,{}).h,a.a.z)):o=I_(a.k);e.add(o),i.movers.push(o)}for(let a of s.beasts){let o=L_(a.k);o.position.set(a.x,a.y,a.z),o.userData.lift&&(o.position.y+=o.userData.lift),o.rotation.y=a.yaw,e.add(o),i.beasts.push(o)}return i}var Un=[{id:"dragon",kind:"Dragon",name:"Smoulder",hair:1,hc:"#ffb52e",of:0,vh:"dart",skins:[["Ember","#d8402f","#f6c56b","#7a1d22"],["Moss","#3f9d52","#e6e08a","#1f5232"],["Glacier","#4aa8d8","#e4f6ff","#1f4f86"],["Midnight","#3b2f63","#b48bff","#17112e"],["Gilded","#e0a93a","#fff0b8","#8a5a12","metal"]]},{id:"gorilla",kind:"Gorilla",name:"Boomer",hair:3,hc:"#2d2a33",of:1,vh:"bruiser",skins:[["Lowland","#3c3a44","#8d7a70","#232129"],["Silverback","#8b919c","#5b4f4b","#5d626c"],["Rust","#9a4b2c","#e6b48c","#5e2a18"],["Snow","#eceff4","#c4a59a","#b5bcc8"],["Grape","#6d3fa0","#e2b6ff","#43236a"]]},{id:"knight",kind:"Knight",name:"Sir Dent",hair:1,hc:"#d8283f",of:4,vh:"rascal",skins:[["Steel","#b9c2cc","#59636f","#e0b23f","metal"],["Bronze","#c98a4b","#6e4422","#f1dca0","metal"],["Black","#3a3d48","#17181d","#d8283f","metal"],["Gold","#eec04c","#94691a","#ffffff","metal"],["Rose","#e79ab4","#8a3f5b","#fff1c9","metal"]]},{id:"astro",kind:"Astronaut",name:"Comet",hair:0,hc:"#ff7a2f",of:1,vh:"hopper",skins:[["Moonwalk","#f1f3f6","#aab2be","#ff7a2f"],["Rescue","#ff8a2b","#ffd9a8","#1f4f86"],["Orbit","#2c5fae","#a9c9f5","#ffd23f"],["Void","#26262f","#5b5b6b","#37e0c8"],["Bubblegum","#ff9cc6","#ffe0ee","#6a4bff"]]},{id:"robot",kind:"Robot",name:"Sprocket",hair:0,hc:"#37e0c8",of:0,vh:"mammoth",skins:[["Workshop","#e9b832","#3a3d48","#37e0c8"],["Chrome","#cfd6de","#59636f","#ff4f8b","metal"],["Teapot","#e8654f","#fff0dc","#ffe08a"],["Copper","#c4753f","#5b3520","#a8ff60","metal"],["Mint","#8fe0c0","#2f6d5e","#ffffff"]]},{id:"wizard",kind:"Wizard",name:"Old Fizz",hair:4,hc:"#e9e6f2",of:2,vh:"trident",skins:[["Starry","#4a3fb0","#ffd8b8","#ffd23f"],["Swamp","#3d7a4a","#a7c98a","#f1dca0"],["Fire","#c23a2b","#f1c09a","#ffb52e"],["Frost","#5fb4d9","#e2d5cf","#ffffff"],["Dusk","#5b2a52","#8a5a3f","#ff8ac2"]]},{id:"alien",kind:"Alien",name:"Zib",hair:0,hc:"#ff5fd2",of:0,vh:"wasp",skins:[["Classic","#8ad24f","#d9f7a6","#ff5fd2"],["Lagoon","#38bfc4","#c9fff8","#ffe45c"],["Plum","#a35be0","#ecd0ff","#7dff9c"],["Coral","#ff7e6b","#ffe0cf","#4ae3ff"],["Ghost","#dfe8ea","#ffffff","#8a7dff"]]},{id:"pirate",kind:"Pirate",name:"Captain Skid",hair:4,hc:"#3b2417",of:3,vh:"rascal",skins:[["Buccaneer","#7b2536","#e8b18a","#e9c15a"],["Navy","#24406e","#8a5a3f","#f1f3f6"],["Sea dog","#2f6d5e","#c98a63","#ffb52e"],["Undead","#3a3d48","#b7cfa6","#a8ff60"],["Royal","#6a3fa0","#5c3a28","#ffd23f"]]},{id:"shark",kind:"Shark",name:"Chomp",hair:0,hc:"#37e0c8",of:5,vh:"dart",skins:[["Reef","#6f8ba6","#eef3f7","#39526b"],["Tiger","#c08a4a","#f7ead2","#5e3a1a"],["Hammer blue","#2f6fd6","#e4f0ff","#183a7a"],["Pink","#ff8fb0","#fff0f4","#c4486f"],["Abyss","#20283c","#5d6f8f","#0f1420"]]},{id:"fox",kind:"Fox",name:"Rusty",hair:5,hc:"#fff1dc",of:3,vh:"wasp",skins:[["Red","#e0692b","#fff1dc","#3a2620"],["Arctic","#eef2f6","#ffffff","#7d8a99"],["Shadow","#4b4650","#c9c2cf","#1f1c24"],["Sand","#dcb277","#fff6e2","#7a552e"],["Violet","#8a5be0","#f0e2ff","#3a2466"]]},{id:"dog",kind:"Dachshund",name:"Rajah",hair:0,hc:"#5c2c12",of:0,vh:"dart",skins:[["Brown","#7f431d","#b06a38","#4a220d"],["Black and tan","#2b2526","#c47a3c","#191516"],["Cream","#e3c08c","#f6e3bf","#b98a52"],["Chocolate","#5a3320","#a8683c","#3a1f12"],["Royal","#e0a93a","#fff0b8","#8a5a12","metal"]]}],gd=["None","Mohawk","Curls","Spikes","Long","Topknot"],xd=["Nothing extra","Racing suit","Cape","Scarf","Armor plates","Holiday shirt","Bow tie and tails"],Ho=["#d8283f","#ff7a2f","#ffd23f","#5fc24a","#1fa88a","#37c8e8","#2c5fd6","#7a4be0","#ff5fb0","#8a5a34","#2d2a33","#f4f1ea"],ca=s=>{let t=Un[s];return{ch:t.id,nm:t.name,sk:0,of:t.of,oc:Ho[[6,1,0,5,4,7,8,0,5,4,0][s]],hs:t.hair,hc:t.hc,vh:t.vh,pc:Ho[[0,6,6,2,2,7,3,9,5,1,4][s]]}};function nr(s,t,e,n,i,r=0,a="#1b1720"){let o=Math.sin(r),l=Math.cos(r);s.add(y.sph(i,14,10),"#fff",[t,e,n],null,[1,1.12,.7],"paint"),s.add(y.sph(i*.56,12,8),a,[t+o*i*.45,e-i*.04,n+l*i*.45],null,[1,1.1,.7],"paint"),s.add(y.sph(i*.2,8,6),"#fff",[t+o*i*.6+i*.16,e+i*.24,n+l*i*.74],null,1,"glow")}var _i=(s,t,e,n=.105,i="matte",r=.36)=>{for(let a of[-1,1])s.add(y.tube([[a*r,.62,.02],[a*(r+.13),.42,.2],[a*.3,.42,.5]],n,12,10),t,void 0,null,1,i),s.add(y.sph(n*1.35,12,10),e,[a*.29,.43,.54],null,1,i)},bi=(s,t,e,n="matte")=>{for(let i of[-1,1])s.add(y.tube([[i*.15,.08,.05],[i*.22,.16,.36],[i*.22,-.12,.56]],.12,12,10),t,void 0,null,1,n),s.add(y.box(.2,.15,.32,.07),e,[i*.22,-.17,.64])};function Go(s){let t=Un.find(p=>p.id===s.ch)||Un[0],[,e,n,i,r]=t.skins[s.sk]||t.skins[0],a=r||(t.id==="robot"||t.id==="shark"||t.id==="dragon"||t.id==="alien"?"paint":"soft"),o=new Xt,l=new Xt,c=new ct,h=new ct,u=[0,.38,0,.4],d=.92,f=null,x=Be(e,.7);switch(t.id){case"dragon":c.add(y.cap(.33,.34),e,[0,.4,0],null,[1,1,.88],a),c.add(y.cap(.25,.3),n,[0,.4,.12],null,[1,1,.82],a),_i(c,e,e,.1,a),bi(c,e,i,a),h.add(y.sph(.4),e,[0,.1,0],null,[1,.92,1],a),h.add(y.box(.46,.3,.46,.15),e,[0,0,.36],null,1,a),h.add(y.box(.4,.1,.4,.05),n,[0,-.13,.34],null,1,a);for(let p of[-1,1])h.add(y.sph(.045),i,[p*.1,.1,.59]),h.add(y.tube([[p*.2,.36,-.08],[p*.3,.56,-.2],[p*.26,.74,-.38]],.062,10,8).scale(1,1,1),n,void 0,null,1,"paint"),nr(h,p*.2,.2,.3,.115,p*.25,"#7a1d22"),h.add(y.cone(.09,.26,8),e,[p*.42,.1,-.1],[0,0,-p*1.2],1,a),h.add(y.cone(.03,.08,6),"#fff",[p*.12,-.1,.53],[Math.PI,0,0]),c.add(N_(p),i,[p*.22,.55,-.26],[0,p*.5,p*.15],1,"leaf");for(let p=0;p<4;p++)c.add(y.cone(.075,.2,8),n,[0,.74-p*.19,-.3-Math.sin(p)*.04],[-1,0,0],1,a);f=new ct().add(y.tube([[0,.12,-.25],[0,.05,-.6],[.06,.2,-.95],[0,.42,-1.12]],.12,16,10),e,void 0,null,1,a).add(y.cone(.15,.28,4),n,[0,.52,-1.16],[-.3,.78,0],1,a).build();break;case"gorilla":d=1,c.add(y.sph(.5),e,[0,.5,-.02],null,[1,.98,.8],a),c.add(y.sph(.36),n,[0,.5,.16],null,[1,.9,.8],"matte"),_i(c,e,n,.135,a,.46),bi(c,e,n,a),h.add(y.sph(.38),e,[0,.1,0],null,[1,1,.95],a),h.add(y.sph(.3),n,[0,.06,.16],null,[1.05,.95,.8],"matte"),h.add(y.sph(.22),n,[0,-.08,.28],null,[1.25,.82,.85],"matte"),h.add(y.box(.56,.13,.2,.06),e,[0,.27,.25],[.2,0,0],1,a);for(let p of[-1,1])nr(h,p*.14,.14,.34,.08,p*.12,"#3a1f12"),h.add(y.sph(.1),n,[p*.38,.1,0],null,[.5,1,1]),h.add(y.sph(.028),i,[p*.06,0,.47]);h.add(y.tube([[-.13,-.14,.44],[0,-.17,.48],[.13,-.14,.44]],.014,8,6),i);break;case"knight":c.add(y.cap(.32,.3),n,[0,.4,0],null,[1,1,.85]),c.add(y.lathe([[0,.8],[.2,.78],[.36,.62],[.34,.36],[.3,.2]]),e,[0,0,.01],null,[1,1,.86],a),c.add(y.box(.05,.42,.03,.01),i,[0,.48,.3],[-.1,0,0],1,"metal"),_i(c,n,e,.1,"dark");for(let p of[-1,1])c.add(y.dome(.19),e,[p*.37,.62,0],[0,0,-p*.5],1,a);bi(c,e,n,a),h.add(y.lathe([[0,.5],[.16,.47],[.31,.34],[.37,.14],[.37,-.1],[.33,-.24],[.36,-.27]]),e,void 0,null,1,a),h.add(y.box(.5,.075,.2,.02),"#0c0b10",[0,.13,.27]),h.add(y.box(.045,.5,.06,.02),i,[0,.06,.375],[-.02,0,0],1,"metal"),h.add(y.tor(.372,.022,wt,28),i,[0,.02,0],[Math.PI/2,0,0],1,"metal");for(let p of[-1,1]){h.add(y.sph(.045),"#ffe9a0",[p*.13,.13,.345],null,1,"glow");for(let m=0;m<3;m++)h.add(y.sph(.018),"#0c0b10",[p*(.09+m*.055),-.08,.355-m*.018]);h.add(y.cyl(.06,.06,.06,14),i,[p*.38,.13,0],[0,0,1.57],1,"metal")}u=[0,.48,0,.3,0,.4];break;case"astro":c.add(y.cap(.36,.3),e,[0,.4,0],null,[1,1,.88],a),c.add(y.box(.42,.52,.24,.1),n,[0,.48,-.34],null,1,"paint"),c.add(y.box(.26,.16,.06,.03),n,[0,.44,.32],[-.1,0,0],1,"paint"),[["#ff4f5f",-.07],["#5fe08a",0],["#ffd23f",.07]].forEach(([p,m])=>c.add(y.sph(.022),p,[m,.45,.355],null,1,"glow")),c.add(y.tor(.27,.05),i,[0,.78,0],[Math.PI/2,0,0],1,"metal"),_i(c,e,n,.125,a),c.add(y.tor(.13,.025),i,[.5,.5,.14],[.6,.4,.4]),c.add(y.tor(.13,.025),i,[-.5,.5,.14],[.6,-.4,-.4]),bi(c,e,n,a),h.add(y.sph(.42),e,[0,.1,-.02],null,1,"paint"),h.add(y.sph(.37),"#1a1420",[0,.1,.1],null,[.95,.82,.9],"metal",(p,m)=>new Mt().setHSL(.09-m*.12,.9,.18+Math.max(0,m)*.9)),h.add(y.tor(.33,.035,wt,30),i,[0,.1,.2],null,[.98,.84,1],"paint");for(let p of[-1,1])h.add(y.cyl(.09,.09,.08,16),i,[p*.42,.1,0],[0,0,1.57],1,"paint");u=[0,.5,-.05,.3,0,.45];break;case"robot":c.add(y.box(.62,.6,.46,.12),e,[0,.44,0],null,1,a),c.add(y.box(.42,.28,.05,.04),n,[0,.48,.22],null,1,"dark");for(let p=0;p<3;p++)c.add(y.box(.08,.06+p*.05,.02,.01),i,[-.11+p*.11,.43+p*.025,.25],null,1,"glow");c.add(y.cyl(.12,.12,.16),n,[0,.8,0],null,1,"metal"),_i(c,n,e,.075,"metal",.38);for(let p of[-1,1])c.add(y.sph(.13),e,[p*.38,.64,0],null,1,a);bi(c,n,e,"metal"),h.add(y.box(.76,.56,.56,.16,4),e,[0,.12,0],null,1,a),h.add(y.box(.62,.36,.08,.08),"#11131a",[0,.13,.26],null,1,"paint");for(let p of[-1,1])h.add(y.box(.13,.17,.03,.05),i,[p*.15,.15,.305],null,1,"glow"),h.add(y.cyl(.1,.1,.1,16),n,[p*.41,.12,0],[0,0,1.57],1,"metal");h.add(y.tube([[-.1,0,.31],[0,-.03,.312],[.1,0,.31]],.013,8,6),i,void 0,null,1,"glow"),h.add(y.cyl(.016,.016,.26,8),n,[.2,.52,0],[0,0,-.12],1,"metal"),h.add(y.sph(.055),i,[.216,.66,0],null,1,"glow"),u=[0,.4,0,.34,0,.4];break;case"wizard":c.add(y.lathe([[0,.82],[.2,.78],[.3,.6],[.36,.3],[.5,0],[.46,-.02]]),e,void 0,null,[1,1,.9],a),c.add(y.tor(.35,.035),i,[0,.3,0],[Math.PI/2,0,0],[1,.9,1],"metal"),_i(c,e,n,.125,a),bi(c,x,i),h.add(y.sph(.34),n,[0,.08,0],null,1,"matte"),h.add(y.sph(.075),Be(n,.9),[0,.05,.35],null,[1,1,1.2],"matte");for(let p of[-1,1])nr(h,p*.13,.14,.28,.075,p*.2,"#234a9a"),h.add(y.cap(.03,.12,8),s.hc,[p*.14,.265,.3],[0,0,1.57+p*.25]),h.add(y.tube([[p*.03,-.03,.36],[p*.14,-.06,.36],[p*.27,.02,.3]],.04,8,8),s.hc);h.add(y.sph(.27),s.hc,[0,-.18,.2],null,[1,1,.6],"soft"),h.add(y.cone(.23,.62,14),s.hc,[0,-.46,.24],[Math.PI-.12,0,0],[1,1,.55],"soft"),h.add(y.lathe([[0,0],[.55,.02],[.58,.05],[.5,.08],[.33,.1]]),e,[0,.24,0],[-.08,0,0],1,a),h.add(y.tube([[0,.28,0],[0,.5,-.02],[.02,.72,-.08],[.12,.92,-.18]],.02,4,4),e),h.add(y.lathe([[.33,.08],[.27,.3],[.17,.58],[.06,.82],[0,.9]]),e,[0,.24,0],[-.16,0,0],1,a),h.add(y.tor(.325,.035),i,[0,.36,-.01],[Math.PI/2-.1,0,0],1,"metal");for(let p=0;p<6;p++){let m=p*1.05,g=.46+p%3*.14,v=.3-(g-.36)*.42;h.add(y.ico(.035,0),i,[Math.sin(m)*v,g,Math.cos(m)*v],null,1,"glow")}u=[0,.1,-.06,.36,1];break;case"alien":c.add(y.cap(.25,.32),e,[0,.4,0],null,[1,1,.85],a),c.add(y.sph(.17),n,[0,.4,.12],null,[1,1.3,.7],a),_i(c,e,e,.07,a,.27),bi(c,e,i,a),h.add(y.sph(.5),e,[0,.2,-.02],null,[1,.84,.92],a),h.add(y.sph(.26),e,[0,-.08,.1],null,[1,.9,1],a);for(let p of[-1,1])h.add(y.sph(.17),"#0d0a14",[p*.2,.14,.33],[0,p*.35,-p*.45],[.86,1.3,.55],"paint"),h.add(y.sph(.036),"#fff",[p*.16,.24,.43],null,1,"glow"),h.add(y.tube([[p*.14,.58,0],[p*.22,.78,.02],[p*.34,.9,.08]],.025,8,8),e,void 0,null,1,a),h.add(y.sph(.07),i,[p*.35,.92,.09],null,1,"glow");h.add(y.tube([[-.07,-.12,.345],[0,-.145,.355],[.07,-.12,.345]],.013,8,6),"#2a1836");for(let p=0;p<5;p++)h.add(y.sph(.04+p%2*.02),n,[Math.sin(p*2.1)*.3,.46+p%2*.08,-.18-Math.cos(p)*.08],null,[1,.5,1],a);u=[0,.6,-.06,.34,0,.52];break;case"pirate":c.add(y.cap(.33,.32),e,[0,.4,0],null,[1,1,.86],a),c.add(y.box(.2,.5,.1,.04),"#f4ead6",[0,.46,.26],[-.08,0,0]),c.add(y.tor(.335,.045),"#2c1b12",[0,.2,0],[Math.PI/2,0,0],[1,.88,1]),c.add(y.box(.13,.11,.04,.02),i,[0,.2,.31],null,1,"metal");for(let p=0;p<3;p++)for(let m of[-1,1])c.add(y.sph(.026),i,[m*.14,.36+p*.13,.3],null,1,"metal");_i(c,e,n,.115,a),c.add(y.tor(.075,.022,4.2),"#cdd4dc",[.29,.47,.6],[0,1.57,0],1,"metal"),bi(c,"#2c1b12","#17100b"),h.add(y.sph(.35),n,[0,.08,0],null,1,"matte"),h.add(y.sph(.08),Be(n,.88),[0,.05,.36]),nr(h,-.14,.15,.285,.08,-.2,"#2f6d5e"),h.add(y.sph(.1),"#15121a",[.14,.15,.285],null,[1,1,.55]),h.add(y.tor(.352,.016),"#15121a",[0,.16,0],[Math.PI/2-.12,.35,0]),h.add(y.sph(.24),s.hc,[0,-.14,.17],null,[1.05,.8,.75],"soft"),h.add(y.tube([[-.1,-.02,.37],[0,0,.39],[.1,-.02,.37]],.035,8,8),s.hc),h.add(y.lathe([[0,.34],[.28,.3],[.35,.12],[.36,0]]),Be(e,.55),[0,.26,-.02],null,1,a);for(let p=0;p<3;p++){let m=p*wt/3;h.add(y.box(.78,.3,.06,.03),Be(e,.55),[Math.sin(m)*.3,.4,Math.cos(m)*.3-.02],[-.35,m,0],1,a),h.add(y.box(.8,.035,.07,.015),i,[Math.sin(m)*.245,.545,Math.cos(m)*.245-.02],[-.35,m,0],1,"metal")}h.add(y.sph(.06),"#f4ead6",[0,.42,.375]),h.add(y.tor(.05,.014),i,[-.35,-.03,0],null,1,"metal"),u=[0,.12,-.08,.36,1];break;case"shark":d=.86,c.add(y.cap(.36,.36),e,[0,.4,0],null,[1,1,.9],a),c.add(y.cap(.28,.34),n,[0,.4,.12],null,[1,1,.82],a),_i(c,e,e,.1,a),c.add(y.cone(.2,.5,4),e,[0,.56,-.44],[-1.05,.78,0],[1,1,.9],a),bi(c,e,i,a),h.add(y.lathe([[0,.72],[.1,.66],[.24,.44],[.35,.16],[.39,-.12],[.36,-.3]]),e,[0,.12,0],[.75,0,0],[1,1,.9],a),h.add(y.sph(.33),n,[0,-.02,.14],null,[1,.55,1.1],a),h.add(y.tube([[-.25,-.02,.3],[-.13,-.07,.47],[0,-.08,.52],[.13,-.07,.47],[.25,-.02,.3]],.05,16,8),"#6d1524");for(let p=0;p<7;p++){let m=(p-3)/3;h.add(y.cone(.036,.09,4),"#fff",[m*.23,-.015-(1-m*m)*.03,.53-m*m*.2],[Math.PI,0,0])}for(let p of[-1,1]){nr(h,p*.26,.22,.28,.08,p*.6,"#0d0a14");for(let m=0;m<3;m++)h.add(y.box(.02,.14,.03,.008),i,[p*.355,.02,.02-m*.08],[0,0,0])}f=new ct().add(y.tube([[0,.15,-.25],[0,.15,-.6],[0,.3,-.9]],.13,12,10),e,void 0,null,1,a).add(y.cone(.2,.6,4),e,[0,.56,-1.02],[-.4,0,0],[.35,1,1],a).build(),u=[0,.42,-.16,.26];break;case"dog":{c.add(y.cap(.3,.4),e,[0,.4,0],null,[1,1,.88],a),c.add(y.sph(.24),n,[0,.5,.13],null,[.95,1.3,.75],"soft"),_i(c,e,n,.1,a),bi(c,e,n,a),h.add(y.sph(.36),e,[0,.12,0],null,[1,1,1.02],a),h.add(y.cap(.165,.34,16),e,[0,.02,.38],[1.45,0,0],[1.08,1,.95],a),h.add(y.sph(.17),n,[0,-.03,.5],null,[1.05,.8,1.25],"soft"),h.add(y.sph(.085),"#1d1210",[0,.08,.7],null,[1.25,.9,.85],"paint"),h.add(y.tube([[-.135,-.045,.58],[-.06,-.11,.675],[0,-.09,.705],[.06,-.11,.675],[.135,-.045,.58]],.013,14,6),"#2a130a");for(let p of[-1,1]){nr(h,p*.155,.2,.285,.078,p*.22,"#4a2410"),h.add(y.cap(.026,.085,8),n,[p*.15,.315,.295],[0,0,1.57-p*.32],1,"soft");let m=new Xt;m.add(new ct().add(y.sph(.2,18,14),i,[p*.055,-.27,.01],[0,0,p*.1],[.36,1.65,.92],a).build()),m.position.set(p*.315,.27,-.03),m.userData.s=p,l.add(m),(o.userData.ears||=[]).push(m)}u=[0,.46,-.04,.33];break}default:c.add(y.cap(.29,.34),e,[0,.4,0],null,[1,1,.85],a),c.add(y.sph(.22),n,[0,.52,.14],null,[1,1.25,.8],"soft"),_i(c,e,i,.09,a),bi(c,e,i,a),h.add(y.sph(.37),e,[0,.08,0],null,[1.08,.92,.95],a),h.add(y.cone(.2,.46,16),e,[0,-.01,.42],[Math.PI/2,0,0],[1,1,.85],a),h.add(y.sph(.065),"#17100b",[0,.02,.66],null,1,"paint");for(let p of[-1,1])h.add(y.sph(.22),n,[p*.22,-.05,.14],null,[.9,.8,1],"soft"),h.add(y.cone(.15,.4,4),e,[p*.24,.46,-.02],[0,.78,-p*.18],[1,1,.6],a),h.add(y.cone(.09,.27,4),i,[p*.235,.43,.045],[0,.78,-p*.18],[1,1,.5]),nr(h,p*.17,.14,.295,.085,p*.3,"#3a2a10");f=new ct().add(y.tube([[0,.1,-.25],[.05,.15,-.5],[.02,.45,-.75]],.1,12,10),e,void 0,null,1,a).add(y.sph(.24),e,[.02,.58,-.8],[-.5,0,0],[1,1.5,1],a).add(y.sph(.17),n,[.02,.86,-.9],[-.4,0,0],[1,1.2,1],"soft").build(),u=[0,.38,-.03,.34]}return U_(h,s.hs,s.hc,u),F_(c,o,s.of,s.oc,t.id==="gorilla"?1.38:t.id==="alien"?.8:t.id==="robot"?1.05:1),l.add(h.build()),l.position.y=d,o.add(c.build(),l),f&&o.add(f),o.userData={head:l,tail:f,cape:o.userData.cape,ears:o.userData.ears},o}function N_(s){let t=new ae,e=[[0,0,0],[.5,.42,-.1],[.78,.1,-.16],[.5,.06,-.1],[.52,-.2,-.12],[.26,-.06,-.05]],n=[];for(let i of[[0,1,3],[1,2,3],[0,3,5],[3,4,5]])for(let r of s>0?i:[i[0],i[2],i[1]])n.push(e[r][0]*s,e[r][1],e[r][2]);return t.setAttribute("position",new Rt(n,3)),t.computeVertexNormals(),t}function U_(s,t,e,[n,i,r,a,o,l=a]){let c=Xe(9);if(o){if(t===0)return;for(let h=0;h<9;h++){let u=Math.PI/2+.35+h/8*(Math.PI-.7),d=t===4?.46:t===2?.1:.24;for(let f=0;f<(t===2?3:1);f++)s.add(t===2?y.sph(.1,10,8):y.cap(.075,d,8),e,[Math.sin(u)*a,i+.02-d/2-f*.13,Math.cos(u)*a+r],[.15*Math.cos(u),0,0],1,"soft")}t===5&&s.add(y.sph(.13),e,[0,i-.1,-a-.1],null,1,"soft");return}if(t===1)for(let h=0;h<7;h++){let u=-1+h*.36;s.add(y.cone(.085,.34-Math.abs(h-2.5)*.02,8),e,[n,i-a*.92+Math.cos(u)*(a+.1),r-Math.sin(u)*a*1.05],[-u,0,0],[.8,1,1.5],"soft")}if(t===2)for(let h=0;h<26;h++){let u=c(),d=c()*wt,f=.2+u*.8,x=Math.sqrt(1-f*f)*1.05;s.add(y.sph(.095+c()*.04,10,8),e,[n+Math.sin(d)*x*a,i-a*.82+f*a,r+Math.cos(d)*x*a*.9-.04],null,1,"soft")}if(t===3)for(let h=0;h<15;h++){let u=h*2.4,d=Math.sqrt(h/15)*1.05;s.add(y.cone(.08,.32,7),e,[n+Math.sin(u)*Math.sin(d)*a,i-a*.95+Math.cos(d)*a*1.12,r+Math.cos(u)*Math.sin(d)*a*.9-.04],[Math.cos(u)*d*.9,0,-Math.sin(u)*d*.9],1,"soft")}if(t===4){s.add(y.dome(a*1.08,20,8,1.35),e,[n,i-a*.93,r-.03],[-.25,0,0],1,"soft");let h=a;a=l;for(let u=0;u<9;u++){let d=Math.PI/2+.1+u/8*(Math.PI-.2);s.add(y.cap(.085,.5,8),e,[n+Math.sin(d)*a*.98,i-h*1.25,r+Math.cos(d)*a*.92-.04],[.12*Math.cos(d),0,-.1*Math.sin(d)],1,"soft")}}t===5&&(s.add(y.dome(a*1.04,20,8,1.1),e,[n,i-a*.94,r-.03],[-.2,0,0],1,"soft"),s.add(y.sph(.15),e,[n,i+.16,r-.1],null,1,"soft"),s.add(y.tor(.08,.03),"#17100b",[n,i+.05,r-.07],[1.4,0,0]))}function F_(s,t,e,n,i){let r=Be(n,.6),a=Be(n,1.45);if(e===1&&(s.add(y.lathe([[.24,.82],[.35,.66],[.36,.4],[.35,.18],[.2,.1]]),n,void 0,null,[i*1.03,1,i*.92],"paint"),s.add(y.box(.1,.6,.05,.02),a,[.13*i,.44,.3*i],[-.06,0,0],1,"paint"),s.add(y.cyl(.1,.1,.02,20),"#fff",[-.12*i,.55,.325*i],[1.5,0,0],1,"paint"),s.add(y.box(.03,.1,.02,.005),"#17100b",[-.12*i,.55,.342*i],[-.05,0,0]),s.add(y.tor(.25,.045),a,[0,.8,0],[Math.PI/2,0,0],1,"paint")),e===2||e===6){let l=e===2?10:6,c=new Ke(1,1,14,l),h=new Lt(c,new de({color:n,side:ce,roughness:.7}));h.castShadow=!0,h.userData={s:14,r:l,w:.42*i,l:e===2?1.25:.7,split:e===6},t.userData.cape=h,t.add(h),e===2&&(s.add(y.tor(.27,.06),n,[0,.78,-.01],[Math.PI/2,0,0],[i,1,1]),s.add(y.sph(.06),"#ffd23f",[0,.74,.28*i],null,1,"metal"))}if(e===3&&(s.add(y.tor(.25,.095,wt,24),n,[0,.82,.01],[Math.PI/2+.1,0,0],[i,1,.85],"soft"),s.add(y.cap(.085,.3,10),r,[.16,.6,.3*i],[-.15,0,.15],[1,1,.5],"soft"),s.add(y.cap(.08,.36,10),n,[-.18,.7,-.36*i],[.5,0,0],[1,1,.5],"soft")),e===4){for(let o of[-1,1])s.add(y.dome(.21),n,[o*.4*i,.63,0],[0,0,-o*.45],1,"metal"),s.add(y.cone(.05,.16,8),"#dfe4ea",[o*.47*i,.84,0],[0,0,-o*.5],1,"metal");s.add(y.lathe([[.22,.76],[.36,.62],[.37,.4]]),n,void 0,null,[i,1,i*.92],"metal"),s.add(y.ico(.07,0),"#ffd23f",[0,.6,.34*i],null,1,"metal")}if(e===5){s.add(y.lathe([[.22,.8],[.35,.66],[.375,.4],[.38,.14]]),n,void 0,null,[i,1,i*.92],"soft");let o=Xe(4);for(let l=0;l<16;l++){let c=l*2.4,h=.2+o()*.48,u=.372;for(let d=0;d<4;d++)s.add(y.sph(.036,8,6),l%2?"#fff":"#ffe45c",[(Math.sin(c)*u+Math.cos(c)*Math.sin(d*1.57)*.045)*i,h+Math.cos(d*1.57)*.045,(Math.cos(c)*u-Math.sin(c)*Math.sin(d*1.57)*.045)*i*.92],null,[1,1,1])}}if(e===6){s.add(y.lathe([[.22,.8],[.345,.66],[.355,.4],[.35,.2]]),"#1c1a22",void 0,null,[i,1,i*.9],"soft"),s.add(y.box(.24,.44,.05,.02),"#fbf8f0",[0,.54,.3*i],[-.1,0,0]);for(let o of[-1,1])s.add(y.cone(.085,.17,4),n,[o*.09,.76,.29*i],[0,.78,o*1.57],[1,1,.6],"soft");s.add(y.sph(.045),r,[0,.76,.31*i])}}function vd(s,t,e){let n=s.userData;if(n.head.rotation.y=-e.steer*.42,n.head.rotation.z=e.steer*.12,n.head.rotation.x=Math.sin(t*7)*.012*(1+e.spd*.04)+(e.hurt||0)*Math.sin(t*40)*.14,n.head.position.x=e.steer*-.03,n.tail&&(n.tail.rotation.y=Math.sin(t*(3+e.spd*.1))*.2+e.steer*.3),n.ears)for(let r of n.ears){let a=Math.min(1,e.spd/38),o=r.userData.s;r.rotation.x=a*.75+Math.sin(t*(7+a*12)+o)*(.03+a*.11),r.rotation.z=o*(.08+a*.5)+e.steer*.16+Math.sin(t*(6+a*11)+o*2)*(.02+a*.09)}let i=n.cape;if(i){let{s:r,r:a,w:o,l,split:c}=i.userData,h=i.geometry.attributes.position,u=Math.min(1,e.spd/30);for(let d=0;d<=a;d++)for(let f=0;f<=r;f++){let x=d/a,p=f/r*2-1,m=d*(r+1)+f,g=u*1.05+.16,v=Math.sin(t*(6+u*9)-x*5+p*1.4)*.09*x*(.3+u),S=c&&x>.3?Math.sign(p||1)*(x-.3)*.12:0;h.setXYZ(m,p*o*(1+x*.25)+S,.8-x*l*Math.cos(g)+v,-.3-x*l*Math.sin(g)-(1-p*p)*.08+Math.abs(p)*.06*(1-x))}h.needsUpdate=!0,i.geometry.computeVertexNormals()}}var me="#1b1b22",Ce="#c3cad3",gh="#22222a";function wm(s,t,e=Ce,n=0,i="#d9dee5"){let r=new ct;r.add(y.lathe([[s*.55,-t/2],[s*.9,-t/2],[s,-t*.3],[s,t*.3],[s*.9,t/2],[s*.55,t/2]],28),gh,void 0,[0,0,Math.PI/2],1,"matte"),r.add(y.cyl(s*.6,s*.6,t*.7,24),e,void 0,[0,0,Math.PI/2],1,"metal");for(let o=0;o<5;o++){let l=o/5*wt;for(let c of[-1,1])r.add(y.box(.03,s*.5,s*.16,.01),i,[c*t*.4,Math.cos(l)*s*.3,Math.sin(l)*s*.3],[l,0,0],1,"metal")}for(let o of[-1,1])r.add(y.cyl(s*.16,s*.2,.06,12),me,[o*t*.45,0,0],[0,0,1.57],1,"metal");let a=n||Math.round(s*40);for(let o=0;o<a;o++){let l=o/a*wt;r.add(y.box(t*(n?.86:.7),n?.09:.025,n?.11:.035,.008,1),n?"#2c2c35":"#18181e",[0,Math.cos(l)*s,Math.sin(l)*s],[l,0,0])}return r.build()}function Em(s,t=1){let e=new ct;e.add(y.cyl(.1,.15,.16,16),me,[0,-.06,0],null,1,"metal"),e.add(y.box(.24,.2,.46,.05),Be(s,.8),[0,.08,-.04],null,1,"paint");for(let i of[-.055,.055])e.add(y.cyl(.028,.028,.62,10),Ce,[i,.1,.42],[1.57,0,0],1,"metal"),e.add(y.cyl(.042,.042,.1,10),me,[i,.1,.7],[1.57,0,0],1,"metal");for(let i of[-.23,.23])e.add(y.cyl(.09,.09,.5,14),s,[i,.1,0],[1.57,0,0],1,"paint"),e.add(y.cone(.07,.16,12),"#e33b3b",[i,.1,.31],[1.57,0,0],1,"paint"),e.add(y.tor(.09,.016,wt,16),Ce,[i,.1,.25],null,1,"metal");let n=e.build();return n.scale.setScalar(t),n}var Ss=(s,t,e,n,i=.08)=>{for(let r of t?[-1,1]:[0])s.add(y.cyl(i*1.2,i,.08,16),Ce,[r*t,e,n-.03],[1.57,0,0],1,"metal"),s.add(y.sph(i*.92,14,8),"#fff6d0",[r*t,e,n],null,[1,1,.5],"glow")},ir=(s,t,e,n)=>{for(let i of t?[-1,1]:[0])s.add(y.box(.18,.07,.04,.02),"#ff2a3a",[i*t,e,n],null,1,"glow")},ha=(s,t,e=.06)=>{s.add(y.tube(t,e,14,10),Ce,void 0,null,1,"metal");let n=t[t.length-1];s.add(y.tor(e,.016,wt,14),me,n,null,1,"metal")};function Tm(s,t,e=7){let n=new ct,i=new Xt,r=new Xt,a=[],o=Be(t,.55),l=Be(t,1.35),c=[0,.52,-.25],h=[0,1,.85],u=[[.3,.4,-1]],d=null,f=1,x=.12,p=[-1.55,0,-.05],m=(b,_,w,T,A,P,D)=>{let I=wm(w,T,D,P),F=new Xt;F.position.set(b,w,_),F.add(I),a.push({p:F,m:I,r:w,st:A}),r.parent,i.add(F)},g=(b,_,w=1)=>{let T=new ct;T.add(y.tube([[-.32,.06,-.02],[-.2,.02,.06],[0,0,.08],[.2,.02,.06],[.32,.06,-.02]],.025,14,8),Ce,void 0,null,1,"metal");for(let A of[-1,1])T.add(y.cap(.04,.1,8),me,[A*.33,.06,-.03],[0,0,1.57]);T.add(y.cyl(.03,.03,.4,8),me,[0,-.16,.16],[-.7,0,0],1,"metal"),d=new Xt,d.add(T.build()),d.position.set(...b),d.rotation.x=_,d.scale.setScalar(w),r.add(d)},v=(b,_=-.45)=>{let w=new ct;w.add(y.tor(.2,.034,wt,24),me),w.add(y.box(.36,.05,.03,.015),Ce,void 0,null,1,"metal"),w.add(y.cyl(.05,.05,.05,12),t,void 0,[1.57,0,0],1,"paint"),w.add(y.cyl(.022,.022,.4,8),Ce,[0,0,.2],[1.57,0,0],1,"metal");let T=new Xt;T.add(w.build()),d=new Xt,d.add(T),d.userData.w=T,d.position.set(...b),d.rotation.x=_,r.add(d)},S=(b,_,w=.2)=>{n.add(y.cyl(w,w,.02,24),"#fbf8f0",b,_,1,"paint")};switch(s){case"wasp":x=.5,c=[0,.72,-.3],h=[0,1.08,.72],u=[[.24,.5,-1.05],[-.24,.5,-1.05]],m(0,.92,.42,.2,1,0,t),m(0,-.86,.44,.28,0,0,t),n.add(y.lathe([[0,.62],[.16,.5],[.25,.2],[.24,-.15],[.13,-.5],[0,-.62]]),t,[0,.86,.16],[1.45,0,0],[1,1,.85],"paint"),n.add(y.box(.32,.12,.8,.06),me,[0,.84,-.5],[-.08,0,0],1,"soft"),n.add(y.cone(.18,.55,12),t,[0,.96,-1.02],[-1.9,0,0],[1,1,.5],"paint"),n.add(y.sph(.3),t,[0,.94,.62],null,[.9,.8,1],"paint"),n.add(y.sph(.27),"#9fd8ff",[0,1.1,.6],[-.4,0,0],[.8,.8,.5],"glass"),n.add(y.box(.36,.34,.44,.08),me,[0,.48,.02],null,1,"metal");for(let b=0;b<4;b++)n.add(y.box(.42,.025,.38,.01),Ce,[0,.4+b*.07,.02],null,1,"metal");for(let b of[-1,1])n.add(y.cyl(.035,.035,.74,10),Ce,[b*.15,.66,.8],[-.34,0,0],1,"metal"),n.add(y.box(.05,.08,.84,.03),o,[b*.17,.46,-.46],[.05,0,0],1,"metal"),ha(n,[[b*.14,.4,.2],[b*.25,.3,-.1],[b*.26,.36,-.6],[b*.25,.52,-1.02]],.06),n.add(y.box(.03,.3,.5,.015),l,[b*.235,.84,.2],[0,0,b*.15],1,"paint");n.add(y.tor(.5,.05,2,14),t,[0,.42,.92],[0,Math.PI/2,.5],1,"paint"),Ss(n,.1,.93,.9,.075),ir(n,0,.9,-1.15),g([0,1.13,.32],0),p=[-1.15,0,-.1];break;case"trident":x=.3,c=[0,.62,-.35],h=[0,1,.72],u=[[.3,.52,-1.15],[-.3,.52,-1.15]],m(-.62,.82,.38,.24,1,0,t),m(.62,.82,.38,.24,1,0,t),m(0,-.85,.46,.42,0,0,t),n.add(y.lathe([[0,.85],[.12,.72],[.27,.3],[.3,-.1],[.2,-.5],[0,-.6]]),t,[0,.7,.22],[1.5,0,0],[1,1,.8],"paint"),n.add(y.box(.42,.16,.7,.07),me,[0,.74,-.5],null,1,"soft"),n.add(y.box(.36,.4,.1,.05),me,[0,.96,-.86],[-.2,0,0],1,"soft");for(let b of[-1,1])n.add(y.dome(.42,18,8,1.2),t,[b*.62,.46,.82],[.1,0,0],[.42,.92,1.05],"paint"),n.add(y.box(.5,.05,.1,.02),me,[b*.36,.44,.86],null,1,"metal"),n.add(y.box(.5,.05,.1,.02),me,[b*.36,.36,.68],null,1,"metal"),n.add(y.box(.22,.3,.66,.1),o,[b*.3,.56,-.5],null,1,"paint"),ha(n,[[b*.2,.4,0],[b*.36,.32,-.4],[b*.32,.5,-1.12]],.07),n.add(y.box(.04,.06,.9,.02),l,[b*.265,.78,.2],[0,b*.08,0],1,"paint");n.add(y.sph(.25),"#9fd8ff",[0,.98,.5],[-.5,0,0],[1,.8,.5],"glass"),Ss(n,.12,.74,1.04,.085),ir(n,.16,.84,-.95),g([0,1.02,.22],0),p=[-1.4,0,-.2];break;case"dart":c=[0,.34,-.35],h=[0,.82,.78],u=[[.32,.42,-1.28],[-.32,.42,-1.28]];for(let b of[-1,1])m(b*.8,.88,.3,.3,1),m(b*.82,-.84,.36,.42,0);n.add(y.box(1.02,.12,2.1,.06),me,[0,.24,-.05],null,1,"dark"),n.add(y.lathe([[0,.8],[.1,.72],[.24,.3],[.32,-.3],[.3,-.42]]),t,[0,.4,.78],[1.6,0,0],[1.1,1,.62],"paint"),n.add(y.box(1.5,.05,.34,.02),o,[0,.22,1.42],[.05,0,0],1,"paint");for(let b of[-1,1])n.add(y.box(.05,.2,.4,.02),l,[b*.76,.28,1.4],null,1,"paint"),n.add(y.lathe([[0,.62],[.15,.5],[.2,0],[.15,-.5],[0,-.6]]),t,[b*.52,.4,-.12],[1.57,0,0],[1,1,.85],"paint"),n.add(y.cyl(.035,.035,.62,8),Ce,[b*.6,.34,.86],[0,0,1.4],1,"metal"),ha(n,[[b*.2,.45,-.75],[b*.3,.5,-1],[b*.32,.42,-1.25]],.065),n.add(y.box(.05,.42,.2,.02),me,[b*.42,.72,-1.12],[.15,0,0],1,"metal");n.add(y.box(1.3,.05,.36,.02),t,[0,.95,-1.16],[-.16,0,0],1,"paint"),n.add(y.box(.62,.34,.5,.08),me,[0,.46,-.92],null,1,"metal"),n.add(y.box(.6,.62,.12,.08),me,[0,.62,-.62],[-.18,0,0],1,"soft"),S([0,.565,.82],[.08,0,0],.16),Ss(n,.34,.36,1.12,.07),ir(n,.3,.55,-1.2),v([0,.74,.2]);break;case"hopper":c=[0,.7,-.3],h=[0,1.18,.86],u=[[.25,.85,-1.3],[-.25,.85,-1.3]];for(let b of[-1,1])m(b*.92,.95,.46,.36,1,12,t),m(b*.92,-.9,.52,.46,0,14,t);n.add(y.box(1.05,.2,2,.08),me,[0,.58,0],null,1,"dark"),n.add(y.box(.9,.34,.85,.16),t,[0,.82,.78],[.12,0,0],1,"paint");for(let b of[-1,1])n.add(y.box(.14,.3,1,.07),t,[b*.52,.8,-.15],null,1,"paint"),n.add(y.tube([[b*.5,.8,.45],[b*.48,1.45,.12],[b*.46,2.02,-.42],[b*.5,1.5,-.95],[b*.5,.8,-1.1]],.045,26,8),l,void 0,null,1,"paint"),n.add(y.tube([[b*.3,.62,.9],[b*.7,.5,.95]],.045,4,8),Ce,void 0,null,1,"metal"),n.add(y.cyl(.06,.06,.5,10),"#ffd23f",[b*.68,.86,.86],[0,0,b*.45],1,"paint"),n.add(y.cyl(.06,.06,.5,10),"#ffd23f",[b*.68,.92,-.86],[0,0,b*.45],1,"paint"),ha(n,[[b*.2,.8,-.9],[b*.26,.75,-1.15],[b*.25,.95,-1.35]],.06);for(let b of[-.42,-.95])n.add(y.cyl(.045,.045,.96,8),l,[0,b===-.42?2.02:1.5,b],[0,0,1.57],1,"paint");for(let b=0;b<4;b++){let _=-.33+b*.22;n.add(y.cyl(.09,.07,.07,14),me,[_,2.12,-.36],[1.57,0,0],1,"metal"),n.add(y.sph(.075),"#fff6d0",[_,2.12,-.32],null,[1,1,.4],"glow")}n.add(y.box(.66,.5,.5,.1),me,[0,.86,-1],null,1,"metal"),n.add(y.box(.66,.66,.14,.08),me,[0,1.02,-.62],[-.12,0,0],1,"soft"),n.add(y.tor(.38,.1,wt,20),gh,[0,1.2,-1.15],[.4,0,0]),n.add(y.tube([[-.5,.62,1.3],[-.3,.78,1.42],[.3,.78,1.42],[.5,.62,1.3]],.05,14,8),Ce,void 0,null,1,"metal"),Ss(n,.3,.84,1.2,.1),ir(n,.36,.7,-1.18),v([0,1.12,.2]),p=[-1.75,.1,-.05];break;case"bruiser":c=[0,.6,-.45],h=[0,1.12,.95],f=1.1,x=.08,u=[[.72,.42,-.9],[-.72,.42,-.9]];for(let b of[-1,1])m(b*.86,.98,.42,.38,1),m(b*.92,-.96,.52,.54,0);n.add(y.box(1.36,.42,2.7,.16),t,[0,.56,0],null,1,"paint"),n.add(y.box(1.2,.3,1.15,.13),t,[0,.82,.72],[.05,0,0],1,"paint");for(let b of[-.2,.2])n.add(y.box(.16,.02,1.12,.01),"#fbf8f0",[b,.972,.72],[.05,0,0],1,"paint");n.add(y.box(.46,.24,.5,.08),me,[0,1.02,.55],null,1,"metal");for(let b=0;b<4;b++)for(let _ of[-1,1])n.add(y.cyl(.045,.045,.16,10),Ce,[_*.12,1.18,.4+b*.1],null,1,"metal");for(let b of[-1,1]){n.add(y.dome(.56,18,8,1.35),t,[b*.92,.56,-.96],null,[.55,.98,1.12],"paint"),n.add(y.dome(.47,18,8,1.3),t,[b*.86,.46,.98],null,[.52,.95,1.1],"paint");for(let _=0;_<4;_++)n.add(y.tube([[b*.6,.74,.35+_*.16],[b*.76,.6,.28+_*.16],[b*.74,.44,.1+_*.1]],.035,8,8),Ce,void 0,null,1,"metal");n.add(y.cyl(.075,.075,1.2,14),Ce,[b*.74,.4,-.32],[1.57,0,0],1,"metal")}n.add(y.box(1.3,.2,.12,.05),Ce,[0,.42,1.4],null,1,"metal");for(let b=0;b<6;b++)n.add(y.box(.03,.22,.04,.01),me,[-.3+b*.12,.66,1.36],null,1,"metal");n.add(y.box(1.3,.2,.12,.05),Ce,[0,.42,-1.42],null,1,"metal"),n.add(y.box(.86,.7,.16,.1),me,[0,.95,-.78],[-.12,0,0],1,"soft"),n.add(y.box(1.2,.06,.3,.03),o,[0,1,-1.32],[-.2,0,0],1,"paint"),n.add(y.box(1.02,.34,.03,.01),"#9fd8ff",[0,1.12,.12],[-.6,0,0],1,"glass"),Ss(n,.48,.68,1.38,.1),ir(n,.42,.68,-1.37),v([0,1.02,-.02]),p=[-1.75,.02,-.1];break;case"mammoth":c=[0,.98,-.42],h=[0,1.42,.42],f=1.7,x=.03,u=[[.35,1,-1.5],[-.35,1,-1.5]],n.add(y.box(1.5,.5,2.6,.14),t,[0,.72,0],null,1,"paint"),n.add(y.box(1.4,.5,.9,.14),t,[0,.7,1.1],[.55,0,0],1,"paint"),n.add(y.cyl(.66,.74,.34,26),t,[0,1.08,-.4],null,1,"paint"),n.add(y.tor(.5,.09,wt,28),me,[0,1.25,-.4],[1.57,0,0],1,"dark"),n.add(y.cyl(.44,.44,.04,24),me,[0,1.2,-.4]);for(let b of[-1,1]){n.add(y.box(.52,.12,3,.05),o,[b*1.02,1.02,0],null,1,"paint"),n.add(y.box(.46,.8,2.9,.38,5),gh,[b*1.02,.47,0]);for(let _=0;_<5;_++)n.add(y.cyl(.25,.25,.5,20),t,[b*1.03,.34,-1.02+_*.51],[0,0,1.57],1,"paint"),n.add(y.cyl(.09,.09,.54,12),Ce,[b*1.03,.34,-1.02+_*.51],[0,0,1.57],1,"metal");for(let _=0;_<9;_++)n.add(y.sph(.03,8,6),Ce,[b*.76,1.09,-1.2+_*.3],null,1,"metal");ha(n,[[b*.35,.8,-1.2],[b*.35,.95,-1.42],[b*.35,1.25,-1.5]],.09),n.add(y.box(.22,.22,.5,.05),"#6b7a3a",[b*.95,1.2,-1])}S([.62,.82,1.02],[.98,0,0],.15),n.add(y.box(.6,.22,.1,.04),Ce,[0,.55,1.52],[.3,0,0],1,"metal"),Ss(n,.52,.92,1.16,.1),ir(n,.5,.8,-1.32),v([0,1.42,.08]),p=[-1.95,.1,-.1];break;default:c=[0,.46,-.38],h=[0,.98,.82],u=[[.4,.55,-1.2],[-.4,.55,-1.2]];for(let b of[-1,1])m(b*.8,.82,.36,.32,1,0,l),m(b*.82,-.82,.4,.38,0,0,l);n.add(y.box(1.1,.18,2.1,.08),me,[0,.32,0],null,1,"dark"),n.add(y.sph(.62),t,[0,.52,.7],null,[.86,.58,1.05],"paint"),n.add(y.tor(.5,.09,wt,28),l,[0,.4,.92],[1.57,0,0],[1.2,.75,1],"paint");for(let b of[-1,1])n.add(y.cap(.17,.9,14),t,[b*.56,.46,-.05],[1.57,0,0],1,"paint"),n.add(y.dome(.45,18,8,1.2),t,[b*.82,.42,-.82],null,[.5,.95,1.08],"paint"),n.add(y.dome(.41,18,8,1.2),t,[b*.8,.38,.82],null,[.48,.95,1.08],"paint"),ha(n,[[b*.25,.5,-.85],[b*.4,.42,-1.05],[b*.4,.6,-1.25]],.075);n.add(y.box(.8,.7,.18,.1),me,[0,.82,-.72],[-.14,0,0],1,"soft"),n.add(y.box(.86,.12,.24,.06),t,[0,1.16,-.79],[-.14,0,0],1,"paint"),n.add(y.box(.7,.36,.42,.1),Ce,[0,.52,-1],null,1,"metal"),S([0,.88,.72],[.25,0,0],.2),Ss(n,.34,.56,1.24,.1),ir(n,.3,.66,-1.2),v([0,.92,.16])}r.add(n.build());let M=new Xt,E=Em(t,f);if(M.position.set(...h),M.add(E),s==="mammoth"){let b=new ct;b.add(y.cyl(.09,.11,1.3,16),Ce,[0,.02,.75],[1.57,0,0],1,"metal"),b.add(y.cyl(.13,.13,.2,16),me,[0,.02,1.38],[1.57,0,0],1,"metal"),M.add(b.build())}return r.add(M),i.add(r),i.userData={body:r,W:a,seat:c,pivot:M,ex:u,bar:d,lean:x,side:p,id:s},i}function Am(s,t){let e=new ct,n=new Xt,i=Be(t,.6),r=null;if(s==="mammoth"){e.add(y.box(.95,.5,1.8,.14),t,[0,.72,0],null,1,"paint"),e.add(y.box(.4,.66,1.9,.3,4),gh,[-.5,.38,0]);for(let o=0;o<4;o++)e.add(y.cyl(.2,.2,.44,16),t,[-.5,.3,-.6+o*.4],[0,0,1.57],1,"paint")}else e.add(y.lathe([[0,1.05],[.18,.95],[.42,.5],[.48,0],[.42,-.5],[.2,-.75],[0,-.78]]),t,[0,.52,0],[1.57,0,0],[1,1,.72],"paint"),e.add(y.tor(.4,.05,wt,24),i,[0,.8,-.16],[1.57,0,0],[.95,1.15,1],"soft"),e.add(y.cyl(.37,.37,.03,20),me,[0,.78,-.16],null,[.95,1,1.15]),e.add(y.box(.5,.4,.1,.05),me,[0,.96,-.6],[-.2,0,0],1,"soft"),e.add(y.dome(.4,16,8,1.2),i,[-.56,.38,-.1],null,[.42,.95,1.05],"paint"),Ss(e,0,.56,1,.09),r=wm(.36,.24,Ce),r.position.set(-.56,.36,-.1);for(let o of[-.45,.4])e.add(y.cyl(.04,.04,.9,8),Ce,[.65,.42,o],[0,0,1.57],1,"metal");n.add(e.build()),r&&n.add(r);let a=new Xt;return a.position.set(0,1.18,.55),a.add(Em(t,1.25)),n.add(a),n.userData={pivot:a,wh:r,seat:[0,s==="mammoth"?.72:.52,-.25]},n}var sr=s=>new Mt(s),xh=new U,vh=new U,Vo=new cn,yd=new re,yh=new Mt,Zt={r:null,comp:null,step:0,q:0,size:[0,0]},z_=[8.3,5.4,3.6,2.3,1.3];function Cm(s){let t=Zt.r=new jr({canvas:s,antialias:!0,powerPreference:"high-performance"});return t.toneMapping=Zi,t.shadowMap.enabled=!0,t.shadowMap.type=Xs,dm(Math.min(16,t.capabilities.getMaxAnisotropy())),hm(),t.info.autoReset=!1,t}function ws(s){let t=Zt.r,e=innerWidth,n=innerHeight,i=devicePixelRatio||1,r=z_[Math.min(4,Zt.step+[0,2,4][Zt.q])]*1e6,a=Math.min(i,Math.sqrt(r/(e*n)));!s&&Zt.size[0]===e&&Zt.size[1]===n&&Zt.k===a||(Zt.size=[e,n],Zt.k=a,t.setPixelRatio(a),t.setSize(e,n,!1),Zt.comp&&(Zt.comp.setPixelRatio(a),Zt.comp.setSize(e,n)))}var bd={L:[],best:1e9,warm:0,reset(){this.L.length=0,this.warm=0},tick(s){if(s>250)return this.reset();if(this.warm++<90||(this.L.push(s),this.L.length<100))return;let t=this.L.splice(0).sort((i,r)=>i-r),e=t[50],n=t[10];this.best=Math.min(this.best,Math.max(n,1e3/240)),e>Math.max(this.best*1.35,1e3/116)&&Zt.step<4&&(Zt.step++,this.warm=0,ws(),Zt.dirty=!0)}},_h=class{constructor(t,e,n){this.n=t,this.P=[];let i=this.g=new ho;i.setAttribute("position",new Rt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(t*4),this.c=new Float32Array(t*4),this.s=new Float32Array(t*2);let r=(a,o,l)=>{let c=new us(o,l);c.setUsage(Fu),i.setAttribute(a,c)};r("ip",this.a,4),r("ic",this.c,4),r("is",this.s,2),i.instanceCount=0,this.m=new Lt(i,new _e({transparent:!0,depthWrite:!1,blending:n?Dn:gs,uniforms:{t:{value:e}},vertexShader:"attribute vec4 ip,ic;attribute vec2 is;varying vec4 c;varying vec2 u;void main(){c=ic;u=position.xy*.5+.5;vec4 p=viewMatrix*vec4(ip.xyz,1.);float a=cos(is.x),b=sin(is.x);vec2 q=mat2(a,b,-b,a)*position.xy;q.y*=is.y;p.xy+=q*ip.w;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform sampler2D t;varying vec4 c;varying vec2 u;void main(){vec4 k=texture2D(t,u);${n?"gl_FragColor=vec4(c.rgb*k.a*c.a,1.);":"gl_FragColor=vec4(c.rgb*k.rgb*1.15,k.a*c.a);if(gl_FragColor.a<.01)discard;"}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=n?6:5}put(t,e,n,i,r,a,o,l,c,h,u=1,d=0,f=1){this.P.length>=this.n&&this.P.shift(),yh.set(c),this.P.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,r:o,r2:l,R:yh.r,G:yh.g,B:yh.b,life:h,t:0,a:u,g:d,drag:f,q:Math.random()*6.3,w:(Math.random()-.5)*2})}step(t){let e=0,n=this.P,i=this.a,r=this.c,a=this.s;for(let o=0;o<n.length;o++){let l=n[o];if(l.t+=t,l.t>=l.life)continue;let c=Math.exp(-l.drag*t);l.vx*=c,l.vz*=c,l.vy=l.vy*c-l.g*t,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t;let h=l.t/l.life,u=e*4;i[u]=l.x,i[u+1]=l.y,i[u+2]=l.z,i[u+3]=zt(l.r,l.r2,Math.sqrt(h)),r[u]=l.R,r[u+1]=l.G,r[u+2]=l.B,r[u+3]=l.a*(1-h)*Math.min(1,h*12+.3),a[e*2]=l.q+l.w*l.t,a[e*2+1]=1,n[e++]=l}n.length=e,this.g.instanceCount=e;for(let o of["ip","ic","is"]){let l=this.g.attributes[o];l.clearUpdateRanges(),l.addUpdateRange(0,e*l.itemSize),l.needsUpdate=!0}}},_d=class{constructor(t=900){this.n=t,this.i=0;let e=this.g=new ae;this.p=new Float32Array(t*12),this.o=new Float32Array(t*4),e.setAttribute("position",new Ne(this.p,3)),e.setAttribute("al",new Ne(this.o,1));let n=[];for(let i=0;i<t;i++)n.push(i*4,i*4+1,i*4+2,i*4+2,i*4+1,i*4+3);e.setIndex(n),this.m=new Lt(e,new _e({transparent:!0,depthWrite:!1,side:ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.05,.045,.05,a);}"})),this.m.frustumCulled=!1,this.last={},this.m.renderOrder=1}put(t,e,n,i,r,a,o){let l=Math.cos(r)*o,c=Math.sin(r)*o,h=this.last[t],u=[e+l,n,i-c,e-l,n,i+c,a];if(h&&Et(h[0]-u[0],h[2]-u[2])<4){if(Et(h[0]-u[0],h[2]-u[2])<.25)return;let d=this.i*12,f=this.i*4;this.p.set([h[0],h[1],h[2],h[3],h[4],h[5],u[0],u[1],u[2],u[3],u[4],u[5]],d),this.o.set([h[6],h[6],a,a],f),this.i=(this.i+1)%this.n,this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}this.last[t]=u}end(t){delete this.last[t]}},Rm=(s,t)=>new _e({transparent:!0,depthWrite:!1,side:Li,blending:Dn,uniforms:{t:{value:0},a:{value:sr(s)},b:{value:sr(t)},k:{value:1}},vertexShader:`varying vec3 n,v,p;
#include <common>
#ifdef USE_INSTANCING
#endif
void main(){vec4 q=vec4(position,1.);vec3 N=normal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
p=position;vec4 w=modelViewMatrix*q;n=normalize(normalMatrix*N);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}`,fragmentShader:`varying vec3 n,v,p;uniform float t,k;uniform vec3 a,b;void main(){float f=pow(max(1.-abs(dot(normalize(n),normalize(v))),0.),2.2);vec3 c=mix(a,b,.5+.5*sin(p.y*4.+p.x*3.+t*3.));gl_FragColor=vec4(c*(f*1.3+.07)*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Wo=class{constructor(t,e){let n=t.look;this.root=new Xt,this.tilt=new Xt,this.root.add(this.tilt),this.r=Tm(t.veh,n.pc),this.tilt.add(this.r);let i=this.u=this.r.userData;this.p=Go(n),this.p.position.set(...i.seat),i.body.add(this.p),this.pivot=i.pivot,e&&(this.sc=Am(t.veh,n.pc),this.sc.position.set(...i.side),this.tilt.add(this.sc),this.p2=Go(t.look2||n),this.p2.position.set(...this.sc.userData.seat),this.sc.add(this.p2),this.pivot=this.sc.userData.pivot,i.pivot.visible=!1),this.paint=xi.paint.clone(),this.metal=xi.metal.clone(),this.root.traverse(l=>{l.isMesh&&!this.p.getObjectById(l.id)&&!(this.p2&&this.p2.getObjectById(l.id))&&(l.material===xi.paint?l.material=this.paint:l.material===xi.metal&&(l.material=this.metal))});let r=new ct,a=Xe(5),o={wasp:[.24,.8,.5],trident:[.3,.7,.6],dart:[.5,.42,.9],rascal:[.55,.6,.85],hopper:[.5,.85,.9],bruiser:[.68,.75,1.1],mammoth:[.75,.95,1.2]}[t.veh]||[.5,.6,.9];this.dents=[];for(let l=0;l<3;l++){let c=new ct;for(let u=0;u<4;u++){let d=u%2?1:-1;c.add(y.box(.3+a()*.22,.03,.3+a()*.3,.01,1),u%2?"#2b2724":"#6d3a22",[d*o[0]*(.5+a()*.55),o[1]+a()*.14,(a()*2-1)*o[2]],[a()-.5,a()*3,d*(.4+a()*.6)],1,"flat")}let h=c.build();h.visible=!1,i.body.add(h),this.dents.push(h)}this.sz=1,this.lean=0,this.sus=0,this.sv=0,this.py=0,this.wh=0,this.pi=0,this.ro=0,this.hit=0,this.root.traverse(l=>{l.frustumCulled=!0})}pose(t,e,n){let i=this.u;this.sz=Qn(this.sz,t.size,7,n),this.root.scale.setScalar(this.sz),this.lean=Qn(this.lean,t.steer*i.lean*be(t.spd/20)*(t.hand?1.5:1),9,n),this.pi=Qn(this.pi,t.air?Wt(-(t.vy||0)*.025,-.3,.35)*-1:t.pit||0,12,n),this.ro=Qn(this.ro,t.rol||0,12,n),this.tilt.rotation.set(-this.pi,0,0),this.tilt.rotation.z=-this.ro;let r=(t.y-this.py)/Math.max(n,.001);this.py=t.y;let a=Wt((r-(this.lv||0))*.02,-.4,.4);this.lv=r,this.sv+=(-this.sus*190-this.sv*15-a*28)*n,this.sus=Wt(this.sus+this.sv*n,-.14,.14);let o=t.shake||0;i.body.position.y=this.sus+(t.spd>2&&!t.air?Math.sin(e*43)*.006*(1+o*6):Math.sin(e*60)*.003),i.body.rotation.z=-this.lean*-1*(i.id==="wasp"||i.id==="trident"?1:-.55)+Math.sin(e*37)*o*.05,i.body.rotation.x=Wt((t.acc||0)*-.0035,-.07,.07),this.wh+=t.fwd*n,i.W.forEach((h,u)=>{h.m.rotation.x=this.wh/h.r,h.p.rotation.y=h.st?-t.steer*.42:0,h.p.rotation.z=i.id==="wasp"?-this.lean*-1:t.hurt>.45?Math.sin(this.wh/h.r+u)*.12*t.hurt:0}),i.bar&&(i.bar.userData.w?i.bar.userData.w.rotation.z=t.steer*1.1*1:i.bar.rotation.y=-t.steer*.35),this.pivot.rotation.y=Qn(this.pivot.rotation.y,this.pivot.rotation.y+hn(t.aim-this.pivot.rotation.y),30,n),this.sc&&this.sc.userData.wh&&(this.sc.userData.wh.rotation.x=this.wh/.36);let l={steer:t.steer,spd:t.spd,hurt:this.hit};vd(this.p,e,l),this.p2&&(vd(this.p2,e+2,l),this.p2.rotation.y=this.pivot.rotation.y*.8),this.hit=Math.max(0,this.hit-n*2.5);let c=1-.55*t.hurt;Math.abs(c-(this.k||0))>.02&&(this.k=c,this.paint.color.setScalar(c),this.paint.clearcoat=1-t.hurt,this.paint.roughness=.32+t.hurt*.5,this.metal.color.setScalar(c),this.dents.forEach((h,u)=>h.visible=t.hurt>.18+u*.25))}},O_=(s,t,e)=>{let n=document.createElement("canvas");n.width=384,n.height=64;let i=n.getContext("2d");i.font="800 34px Sofia,sans-serif";let r=Math.min(340,i.measureText(s).width)+34;i.fillStyle="rgba(6,31,24,.72)",i.beginPath(),i.roundRect(192-r/2,6,r,48,14),i.fill(),i.fillStyle=t,i.fillRect(192-r/2+12,48,r-24,4),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.fillText(s,192,28,340);let a=new Wi(n);return a.colorSpace=nn,a},bh=class{constructor(t,e,n={}){this.m=t,this.me=e;let i=this.s=new ui,r=t.w,a=this.W=Sm(r),o=this.L=a.L;i.add(a.root),i.fog=new Fa(o.fog,o.dens),Zt.r.toneMappingExposure=o.exp;let l=new ji(Zt.r),c=new ui,h=pd({...o,stars:0,moons:0,sunC:new Mt(o.sunC).multiplyScalar(.12)});c.add(h),this.env=l.fromScene(c,.02,1,2e3),i.environment=this.env.texture,i.environmentIntensity=r.thin?1:.5,l.dispose(),h.geometry.dispose(),h.material.dispose(),i.add(new oo(o.hemi[0],o.hemi[1],o.hemi[2]*.82));let u=this.sun=new Ws(o.sunC,o.sunI);this.sd=new U(...o.sun).normalize(),u.castShadow=!0;let d=this.sh=62;Object.assign(u.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:10,far:330}),u.shadow.mapSize.setScalar([4096,2048,1024][Zt.q]),u.shadow.bias=-4e-4,u.shadow.normalBias=.06,u.shadow.radius=2,i.add(u,u.target),this.cam=new $e(72,1,.25,1900),this.smoke=new _h(900,pm(),!1),this.fire=new _h(1100,ph(),!0),this.skid=new _d,i.add(this.smoke.m,this.fire.m,this.skid.m),this.V=t.cars.map((p,m)=>{let g=new Wo(p.d,p.side);i.add(g.root);let v=p.d.look.pc;g.tag=new kr(new Os({map:O_(p.d.look.nm+(p.d.look2?" & "+p.d.look2.nm:""),v),transparent:!0,depthWrite:!1,sizeAttenuation:!0})),g.tag.scale.set(4.6,.77,1),g.tag.visible=m!==e,i.add(g.tag);let S=new _e({transparent:!0,depthWrite:!1,side:ce,blending:Dn,uniforms:{c:{value:sr(m===e?"#ff3b5c":v)},k:{value:m===e?1.5:.35},h:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform vec3 c;uniform float k;void main(){float x=max(1.-abs(u.x*2.-1.),0.);float a=max(1.-u.y,0.)*smoothstep(0.,.06,u.y);gl_FragColor=vec4(c*(pow(x,1.6)*a*k+pow(x,8.)*a*k),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),M=new Ke(.11,15,1,1).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,0,8.9);g.line=new Xt;let E=new Lt(M,S),b=new Lt(M.clone().translate(0,-0,0),S);return b.rotation.z=Math.PI/2,g.line.add(E,b),g.line.traverse(_=>_.frustumCulled=!1),g.tilt.add(g.line),g}),this.bub=new Lt(new Gn(1,28,20),Rm("#ff5fb0","#4fc3ff")),this.bubs=this.V.map(p=>{let m=new Lt(this.bub.geometry,Rm("#ff5fb0","#4fe0ff"));return m.scale.setScalar(2.1),m.position.y=.9,m.visible=!1,p.root.add(m),m}),this.anch=this.V.map(()=>{let p=new Xt,m=new ct().add(y.cyl(.1,.1,1.5,10),"#59616f",[0,.5,0],null,1,"metal").add(y.box(.9,.14,.14,.04),"#59616f",[0,1.05,0],null,1,"metal").add(y.tor(.16,.06),"#59616f",[0,1.38,0],null,1,"metal").add(y.tor(.62,.11,Math.PI,18),"#59616f",[0,.4,0],[Math.PI,0,0],1,"metal").add(y.cone(.2,.36,4),"#59616f",[.62,.5,0],null,1,"metal").add(y.cone(.2,.36,4),"#59616f",[-.62,.5,0],null,1,"metal").build();return p.add(m),p.k=m,p.ch=new Pn(new fi(.1,.035,6,10),xi.dark,12),p.ch.setColorAt(0,sr("#8d98ab")),p.ch.frustumCulled=!1,p.add(p.ch),p.visible=!1,i.add(p),p});let f=r.items;if(this.ib=new Pn(new Gn(.95,22,16),new pi({color:"#dff6ff",roughness:.04,metalness:0,transparent:!0,opacity:.26,clearcoat:1,envMapIntensity:2,depthWrite:!1}),f.length),this.ir=new Pn(new fi(1,.07,8,30).rotateX(Math.PI/2),new we({toneMapped:!1}),f.length),this.ib.frustumCulled=this.ir.frustumCulled=!1,f.forEach((p,m)=>this.ir.setColorAt(m,sr(p.pw?"#5fe08a":"#ffb52e").multiplyScalar(1.5))),i.add(this.ib,this.ir),this.ic=f.map(p=>{let m=new kr(new Os({map:od(r.kind(p)),depthWrite:!1}));return m.position.set(p.x,p.y+1.35,p.z),m.scale.setScalar(1.75),i.add(m),m}),this.sv=new Map,this.dv=new Map,this.tr=[],this.yaw=0,this.pos=new U,this.dist=n.dist||1,this.fov=n.fov||74,this.view=n.view||0,this.shake=0,this.t=0,this.fv=0,this.dmg=0,this.ring=[],!r.race){let p=this.zone=new Lt(new Ln(1,1,14,80,1,!0),new we({color:sr("#ff3b5c").multiplyScalar(1.4),transparent:!0,opacity:.22,side:ce,depthWrite:!1,toneMapped:!1,blending:Dn}));p.position.y=6,p.visible=!1,i.add(p)}this.flash=new qi("#ffb060",0,40,1.6),i.add(this.flash),this.composer();let x=t.cars[e]||t.cars[0];this.yaw=x.yaw,this.snap=!0}composer(){let t=Zt.r;if(Zt.comp&&(Zt.comp.dispose(),Zt.comp=null),Zt.q===2){ws(!0);return}let e=new We(4,4,{type:rn,samples:4}),n=Zt.comp=new ch(t,e);n.addPass(new hh(this.s,this.cam)),this.bloom=new aa(new st(256,256),this.L.bloom,.55,this.m.w.thin?.78:.92),n.addPass(this.bloom),n.addPass(new uh),this.gr=new ra({uniforms:{tDiffuse:{value:null},sat:{value:this.L.sat||1.2},d:{value:0},b:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float d,b,sat;void main(){vec2 q=u-.5;float r=dot(q,q);vec3 c=texture2D(tDiffuse,u).rgb;if(b>.01){vec2 s=q*b*.028*r*4.;c=(c*2.+texture2D(tDiffuse,u-s).rgb+texture2D(tDiffuse,u-s*2.).rgb+texture2D(tDiffuse,u-s*3.).rgb)/5.;}float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,sat);c=max(c,0.);c=mix(c,c*c*(3.-2.*c),.42);c*=1.-r*.5;c=mix(c,vec3(.75,.04,.08),d*smoothstep(.12,.55,r)*.75);gl_FragColor=vec4(c,1.);}"}),n.addPass(this.gr),ws(!0)}dispose(){this.s.traverse(t=>{t.geometry&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose();let e=t.material?[].concat(t.material):[];for(let n of e)Object.values(xi).includes(n)||n.dispose()}),this.env.dispose(),this.sun.shadow.dispose?.(),this.gone=!0}async warm(){try{await Zt.r.compileAsync(this.s,this.cam)}catch{}}frame(t,e,n,i){let r=this.m,a=r.w,o=this.t+=e,l=this.s,c=this.cam.position;for(let p of this.W.clk)p(o,r.t);this.events(),r.cars.forEach((p,m)=>{let g=this.V[m],v=zt(p.px,p.x,t),S=zt(p.py,p.y,t),M=zt(p.pz,p.z,t),E=p.pyaw+hn(p.yaw-p.pyaw)*t,b=p.spd,_=p.vx*Math.sin(E)+p.vz*Math.cos(E);g.x=v,g.y=S,g.z=M,g.yw=E,g.f=_,g.acc=Qn(g.acc||0,(_-(g.lf||0))/Math.max(e,.002),6,e),g.lf=_;let w=g.root;w.position.set(v,S,M),w.rotation.set(0,E,0);let T=!p.out;p.dead>0?(p.why==="wreck"||!r.owns(p)&&p.dead>1.4)&&(g.wr=(g.wr||0)+e,w.position.y+=Math.sin(Math.min(1,g.wr/.9)*Math.PI)*2.6,w.rotation.x=g.wr*7,w.rotation.z=g.wr*3,g.wr>.9&&(T=!1)):g.wr=0,p.fx.inv>0&&p.fx.inv<2.5&&p.hp>70&&(T=T&&Math.sin(o*26)>-.4),m===this.me&&this.view===2&&!n&&!i?g.p.visible=!1:g.p.visible=!0,w.visible=T,g.pose({steer:p.steer,spd:b,fwd:_,pit:p.pit,rol:p.rol,air:p.air,vy:p.vy,y:S,aim:p.aim,size:p.size,hurt:p.hurtF,hand:p.hb,acc:g.acc,shake:(p.surf===1?.6:0)+(p.fx.big>0?.5:0)+p.hurtF*.5},o,e),g.tag.visible=T&&m!==this.me&&Et(v-c.x,M-c.z)<90,g.tag.position.set(v,S+2.9*Math.max(.6,g.sz),M);let A=g.pivot;g.line.visible=T&&!i&&r.t>-4&&(m===this.me||Et(v-c.x,M-c.z)<60),g.sc?g.line.position.set(g.sc.position.x+A.position.x,A.position.y+.1,g.sc.position.z+A.position.z):g.line.position.set(A.position.x,A.position.y+.1,A.position.z*.2),g.line.rotation.y=p.aim;let P=this.bubs[m];P.visible=p.fx.inv>0&&T,P.material.uniforms.t.value=o,P.material.uniforms.k.value=1+.3*Math.sin(o*6),this.trail(p,g,e,v,S,M,E,T),this.anchor(p,g,m,v,S,M,E)});let h=this.V[this.me],u=r.cars[this.me];i||this.camera(u,h,e,n);let d=h.x,f=h.z;{let p=xh.set(c.x*.4+d*.6,h.y,c.z*.4+f*.6),m=this.sh*2/this.sun.shadow.mapSize.x*4;p.x=Math.round(p.x/m)*m,p.z=Math.round(p.z/m)*m,p.y=Math.round(p.y/2)*2,this.sun.target.position.copy(p),this.sun.position.copy(p).addScaledVector(this.sd,170)}this.movers(t),this.shots(t,e),this.pick(o),this.tracers(e),this.lights(),this.zone&&(this.zone.visible=r.zone<a.R-.5,this.zone.scale.set(r.zone,1,r.zone)),this.smoke.step(e),this.fire.step(e),this.flash.intensity=Math.max(0,this.flash.intensity-e*900),this.dmg=Math.max(0,this.dmg-e*1.6),this.gr&&(this.gr.uniforms.d.value=Wt(this.dmg+(u.hp<30&&!u.out?.25+.15*Math.sin(o*6):0),0,1),this.gr.uniforms.b.value=i?0:Wt((u.spd-42)/22,0,.7)),Zt.dirty&&(Zt.dirty=!1,this.thin());let x=Zt.r;x.info.reset(),Zt.comp?Zt.comp.render(e):x.render(l,this.cam)}thin(){let t=Zt.step;this.W.root.traverse(e=>{e.userData.grass&&(e.visible=t<4)}),t>=2&&this.sun.shadow.mapSize.x>2048&&(this.sun.shadow.mapSize.setScalar(2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),t>=4&&this.bloom&&(this.bloom.enabled=!1)}camera(t,e,n,i){let r=t.side&&t.gun===this.m.me&&t.own!==this.m.me,a=Math.max(.75,e.sz),o=be(t.spd/45),l=e.yw+(r?t.aim:0)+(i?Math.PI:0);this.snap&&(this.yaw=l),this.yaw+=hn(l-this.yaw)*(1-Math.exp(-(i!==this.bk?60:r?10:t.air?3:5.5)*n)),this.bk=i;let c=(this.view===1?6:8.8)*this.dist*zt(1,a,.6),h=(this.view===1?2.6:3.9)*(.55+.45*this.dist)*zt(1,a,.6);t.side&&(c+=1,h+=.4);let u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=this.cam.position,x=e.y;t.dead>0&&t.why==="fell"&&(x=Math.max(e.y,(t.lastG||0)-3)),this.cy=this.snap?x:Qn(this.cy,x,t.air?6:11,n);let p=e.x-u*c,m=e.z-d*c,g=this.cy+h;if(this.view===2&&!r&&!t.side){let M=e.u.seat;p=e.x+u*.1,m=e.z+d*.1,g=e.y+M[1]+1.15,f.set(p,g,m),this.cam.lookAt(p+u*10,g-.4+(e.pi||0)*9,m+d*10)}else{let M=this.m.w.probe(p,m,{}).h;M>xe+1&&(g=Math.max(g,M+1.2)),f.set(p,g,m),this.cam.lookAt(e.x+u*6,this.cy+1.5,e.z+d*6)}if(this.shake=Math.max(0,this.shake-n*2.2),this.shake>0){let M=this.shake*this.shake*.5,E=this.t*38;f.x+=Math.sin(E*1.1)*M,f.y+=Math.sin(E*1.7)*M*.7,this.cam.rotation.z+=Math.sin(E)*M*.05}this.fv=Qn(this.fv,o*10+(t.bst>0||t.fx.speed>0?9:0),4,n);let v=this.fov+this.fv,S=innerWidth/innerHeight;this.cam.aspect=S,this.cam.fov=S>2?2*Math.atan(Math.tan(v*Math.PI/360)*(1-Math.min(.16,(S-2)*.25)))*180/Math.PI:v,this.cam.updateProjectionMatrix(),this.snap=!1}trail(t,e,n,i,r,a,o,l){if(!l)return;let c=Math.sin(o),h=Math.cos(o),u=e.sz,d=Math.random;if(Et(i-this.cam.position.x,a-this.cam.position.z)>110)return;let x=(v,S,M)=>[i+(c*M+h*v)*u,r+S*u,a+(h*M-c*v)*u];e.em=(e.em||0)+n;let p=e.em>.022;p&&(e.em=0);let m=e.u.id==="wasp"?.1:e.u.id==="mammoth"?1:.8;if(t.skid>.15&&!t.air)for(let v of[-1,1]){let S=x(v*m,0,-.85),M=this.m.w.id;this.skid.put(t.i+"."+v,S[0],(t.gy>xe+1?t.gy:r)+.06,S[2],o,t.skid*.5,.16*u),p&&this.smoke.put(S[0],S[1]+.15,S[2],d()-.5,.8+d(),d()-.5,.25*u,1.5*u,t.surf===1?this.dustC():"#e9e6e2",.7,.3,-.4),p&&t.dr>.85&&this.fire.put(S[0],S[1]+.1,S[2],(d()-.5)*4,2+d()*2,(d()-.5)*4,.09,.02,t.dr>1.7?"#ff5fb0":"#ffb52e",.35,2.5,9)}else for(let v of[-1,1])this.skid.end(t.i+"."+v);if(p&&!t.air&&t.surf===1&&t.spd>9)for(let v of[-1,1]){let S=x(v*m,.1,-.9);this.smoke.put(...S,(d()-.5)*2,1.4+d()*1.6,(d()-.5)*2,.3*u,1.8*u,this.dustC(),.8,.5,.6)}if(p&&!t.air&&t.surf===4&&t.spd>6)for(let v of[-1,1]){let S=x(v*m,.1,.3);for(let M=0;M<2;M++)this.fire.put(...S,h*v*(2+d()*3)+d()-.5,2.5+d()*2.5,-c*v*(2+d()*3)+d()-.5,.13,.05,"#bfeaff",.5,.8,9)}if(t.bst>0||t.fx.speed>0)for(let v of e.u.ex){let S=x(...v);this.fire.put(...S,-c*7+t.vx*.7+d()-.5,d()*.6,-h*7+t.vz*.7+d()-.5,.3*u,.04,d()<.4?"#5fd0ff":t.fx.speed>0?"#ff8a3a":"#ffb52e",.2,2.2,0,2)}else if(p&&t.thr&&d()<.3){let v=x(...e.u.ex[d()*e.u.ex.length|0]);this.smoke.put(...v,t.vx*.4,.4,t.vz*.4,.08*u,.4*u,"#a9a9b0",.4,.22)}let g=t.hurtF;if(p&&g>.3&&d()<g){let v=x((d()-.5)*.6,.9,.5);this.smoke.put(...v,t.vx*.5+d()-.5,1.6+d(),t.vz*.5+d()-.5,.25*u,(1+g)*u,g>.65?"#26222a":"#7d7a80",1.1,.55,-.6),g>.65&&this.fire.put(...v,t.vx*.8,1.6,t.vz*.8,.32*u,.05,"#ff8a2b",.3,1.6)}if(t.fx.mini>0&&p&&d()<.4){let v=x(d()-.5,d()*1.4,d()-.5);this.fire.put(...v,0,1,0,.12,.02,"#7dff9c",.5,2)}if(t.fx.big>0&&p&&d()<.4){let v=x((d()-.5)*2,d()*2,(d()-.5)*2);this.fire.put(...v,0,1,0,.16,.02,"#ff8ac2",.5,2)}if(t.wrapT>0&&p){let v=x(d()-.5,d(),d()-.5);this.smoke.put(...v,0,.4,0,.3,.5,this.m.w.id==="space"?"#8aff4f":"#e6dcc0",.4,.7)}if(t.mgOn&&!t.dead){let v=this.m.muzzle(t);if(d()<.6&&this.fire.put(v.x+v.dx*.4,r+.4+e.pivot.position.y*u*.85,v.z+v.dz*.4,t.vx,0,t.vz,.34*u,.12,"#ffd98a",.05,3),!this.m.owns(t)&&!this.m.arms(t)&&t.mgCd<=0){t.mgCd=.1;let[S,M]=this.m.along(t,v,46,.25);this.fxs=1,this.trace(v,M,!!S)}}}dustC(){return{beach:"#e9cf9a",jungle:"#a98a62",snow:"#f7fbff",planet:"#d98a5a",world:"#cbb48a"}[this.m.w.id]||"#b9b4cc"}anchor(t,e,n,i,r,a,o){let l=this.anch[n];if(!(t.fx.anchor>0)||t.dead>0||t.out){l.visible=!1,l.on=0;return}let c=i-Math.sin(o)*1.3*e.sz,h=a-Math.cos(o)*1.3*e.sz,u=l.k.position;l.on||(l.on=1,u.set(c-Math.sin(o)*3,r,h-Math.cos(o)*3));let d=u.x-c,f=u.z-h,x=Et(d,f)||1;u.x=c+d/x*3.2,u.z=h+f/x*3.2;let p=this.m.w.probe(u.x,u.z,{}).h;u.y=p>xe+1?p+.25:r,l.k.rotation.set(1.15,Math.atan2(d,f),0,"YXZ");for(let m=0;m<12;m++){let g=(m+.5)/12;Vo.setFromEuler(new _n(m%2?1.57:0,Math.atan2(d,f)+1.57,0)),l.ch.setMatrixAt(m,yd.compose(xh.set(zt(c,u.x,g),zt(r+.5,u.y+.45,g)-Math.sin(g*Math.PI)*.2,zt(h,u.z,g)),Vo,vh.set(1.5,1,1)))}l.ch.instanceMatrix.needsUpdate=!0,l.visible=!0,Math.random()<.5&&t.spd>3&&this.fire.put(u.x,u.y,u.z,(Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4,.08,.02,"#ffd23f",.35,2.5,9)}movers(t){let e=this.m,n=e.t+t/60-1/60,i=e.w,r={};i.move.forEach((o,l)=>{let c=this.W.movers[l];if(i.mover(o,n,r),o.ty==="gate"){c.userData.beam.visible=r.on||r.warn&&Math.sin(this.t*40)>.3;return}if(o.ty==="geyser"){let u=Math.random;if(Et(r.x-this.cam.position.x,r.z-this.cam.position.z)>130)return;if(r.on)for(let d=0;d<2;d++)this.smoke.put(r.x+u()-.5,c.position.y+.3,r.z+u()-.5,(u()-.5)*2.5,13+u()*6,(u()-.5)*2.5,.5,2.4,"#f3d9c8",.9,.75,12,.6);else r.warn&&u()<.4&&this.smoke.put(r.x+(u()-.5)*2,c.position.y+.2,r.z+(u()-.5)*2,0,1.6,0,.2,.9,"#f3d9c8",.7,.5);return}if(c.visible=r.on||o.k==="crab"||o.k==="camel",c.position.set(r.x,r.y,r.z),c.rotation.set(0,r.yaw,0),o.k==="snowball"||o.k==="log"||o.k==="ball"){let u={snowball:2.4,log:.8,ball:1.6}[o.k];c.position.y+=u-.1,c.children[c.children.length-1].rotation.x=r.u*o.per*(r.v||6)/u*(o.k==="ball",1),o.k==="snowball"&&Math.random()<.3&&this.smoke.put(r.x,r.y+.4,r.z,0,1,0,.6,2,"#fff",.7,.5)}o.k==="asteroid"&&(c.rotation.set(n*1.3,n,0),Math.random()<.6&&this.fire.put(r.x+(Math.random()-.5)*2,r.y+1,r.z+(Math.random()-.5)*2,0,.5,0,.9,.2,"#ff7a3a",.5,.9)),c.userData.spin&&(c.children.forEach((u,d)=>{u.position.x=Math.sin(n*5+d*.8)*.3*d*.5,u.position.z=Math.cos(n*5+d*.8)*.3*d*.5}),Math.random()<.5&&this.smoke.put(r.x+(Math.random()-.5)*3,r.y+.3,r.z+(Math.random()-.5)*3,0,5,0,.4,1.6,"#d98a5a",.9,.4));let h=c.userData.legs;h&&h.forEach((u,d)=>{c.userData.hop?u.position.y=Math.abs(Math.sin(n*6+d))*.15:u.rotation.x=Math.sin(n*(o.k==="crab"?16:9)+d*2)*.5}),o.k==="crab"&&(c.rotation.y+=1.57)}),i.beasts.forEach((o,l)=>{let c=this.W.beasts[l],h=c.userData,u=e.t-(o.at??-99),d=this.t,f=null;if(o.at!==void 0&&u<1.4&&(f=[o.tx,o.tz]),h.dig){let x=o.at!==void 0&&u>.75&&u<2.4;if(c.visible=x,x){let p=u<1.15?(u-.75)/.4:u>1.9?1-(u-1.9)/.5:1;c.position.set(o.tx,i.probe(o.tx,o.tz,{}).h-9+p*8,o.tz),c.rotation.y=d*.6}return}if(h.fly&&(c.position.y=o.y+3+Math.sin(d*1.6+l)*.5,o.k==="ufo"&&(c.rotation.y=d*1.4),c.rotation.z=Math.sin(d*1.1+l)*.08),f&&o.k!=="ufo"&&(c.rotation.y+=hn(Math.atan2(f[0]-o.x,f[1]-o.z)-c.rotation.y)*.2),h.arm?h.arm.rotation.x=u<.35&&u>0?zt(-1.2,1.5,u/.35):u<.9&&u>0?1.5*(1-(u-.35)/.55):Math.sin(d*2.4+l)*.15-.15:h.fly||(c.scale.y=1+Math.sin(d*3+l)*.02),!h.fly){let x=o.y+(h.lift||0);c.position.y=x+(u>0&&u<.5?Math.sin(u/.5*Math.PI)*.7:Math.abs(Math.sin(d*2.2+l))*.07)}});let a=new Set;for(let o of e.drops){a.add(o.id);let l=this.dv.get(o.id);l||(l=Mm(o.w),l.mk=new Lt(new Ii(1.5,1.85,30).rotateX(-Math.PI/2),new we({color:sr("#ff3b5c").multiplyScalar(1.4),transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})),l.mk.position.set(o.x,o.y+.12,o.z),this.s.add(l,l.mk),this.dv.set(o.id,l));let c=Wt((e.t-o.t0)/(o.at-o.t0),0,1),h=o.b,u=h.y+(o.w==="worm"?0:3.4);if(o.w==="worm"){l.visible=!1;let d=Math.random;c<1&&this.smoke.put(o.x+(d()-.5)*5,o.y+.2,o.z+(d()-.5)*5,0,2+d()*3,0,.4,1.6,this.dustC(),.6,.6)}else c<1?(l.position.set(zt(h.x,o.x,c),zt(u,o.y+.2,c)+Math.sin(c*Math.PI)*4.5,zt(h.z,o.z,c)),l.rotation.set(this.t*9,this.t*5,0)):(l.dn||(l.dn=1,this.land(o)),l.position.set(o.x,o.y+(o.w==="slime"?0:.02),o.z),l.rotation.set(0,o.id*2,0),o.w==="slime"&&l.scale.set(3.4,.25,3.4),l.visible=o.w==="banana"||o.w==="fish"||o.w==="slime");l.mk.visible=c<1,l.mk.scale.setScalar((o.w==="banana"||o.w==="fish"?.8:1.7)*(1.5-c*.5))}for(let[o,l]of this.dv)a.has(o)||(this.s.remove(l,l.mk),this.dv.delete(o))}land(t){let e={snow:"#ffffff",slime:"#8aff4f",zap:"#ff5fb0",fire:"#ff8a2b",wrap:"#e6dcc0",worm:this.dustC()}[t.w];if(!e)return;let n=Math.random;if(t.w==="zap"||t.w==="fire")for(let i=0;i<26;i++)this.fire.put(t.x,t.y+.4,t.z,(n()-.5)*14,n()*8,(n()-.5)*14,.5,.08,e,.5,2,8);else for(let i=0;i<14;i++)this.smoke.put(t.x,t.y+.3,t.z,(n()-.5)*9,2+n()*4,(n()-.5)*9,.5,1.7,e,.8,.8,7);this.sfx&&this.sfx(t.w==="zap"?"zap":"thud",t.x,t.z)}shots(t,e){let n=new Set,i=this.s;for(let r of this.m.shots){if(r.done)continue;n.add(r.id);let a=this.sv.get(r.id);a||(a=this.shell(r.k),i.add(a),this.sv.set(r.id,a));let o=zt(r.px,r.x,t),l=zt(r.py,r.y,t),c=zt(r.pz,r.z,t);a.position.set(o,l,c),r.k==="bomb"?a.rotation.x+=e*9:a.rotation.y=Math.atan2(r.dx,r.dz);let h=Math.random;if(r.k==="mis"||r.k==="heat"||r.k==="blue"){let u={mis:"#ffb060",heat:"#ff8a2b",blue:"#5aa0ff"}[r.k];this.fire.put(o-r.dx*.8,l,c-r.dz*.8,-r.dx*5,0,-r.dz*5,.34,.05,u,.16,2.6),a.tk=(a.tk||0)+e,a.tk>.018&&(a.tk=0,this.smoke.put(o-r.dx,l,c-r.dz,h()-.5,.4,h()-.5,.2,.95,r.k==="blue"?"#a9c8ff":"#e6e2de",.9,.5))}else if(r.k==="bomb")this.fire.put(o,l+.5,c,h()-.5,1.5,h()-.5,.14,.03,"#ffd23f",.25,2.4);else if(r.k!=="pel"){let u={mini:"#7dff9c",big:"#ff8ac2",anchor:"#cfd8e2"}[r.k];this.fire.put(o+(h()-.5)*.5,l+(h()-.5)*.5,c+(h()-.5)*.5,0,0,0,.35,.05,u,.35,1.6)}}for(let[r,a]of this.sv)n.has(r)||(i.remove(a),this.sv.delete(r))}shell(t){let e=new ct;if(t==="pel")e.add(y.cap(.07,.7,6),"#ffe08a",void 0,[1.57,0,0],1,"glow");else if(t==="bomb")e.add(y.sph(.45),"#23252f",void 0,null,1,"paint").add(y.cyl(.12,.12,.2,10),"#59616f",[0,.45,0],null,1,"metal").add(y.sph(.1),"#ffd23f",[0,.62,0],null,1,"glow");else if(t==="mini"||t==="big")e.add(y.ico(.38,1),t==="mini"?"#7dff9c":"#ff8ac2",void 0,null,1,"glow").add(y.tor(.6,.05),"#fff",void 0,[.6,.4,0],1,"glow");else if(t==="anchor")e.add(y.cyl(.08,.08,1.1,8),"#8d98ab",void 0,[1.57,0,0],1,"metal").add(y.tor(.42,.09,Math.PI,14),"#8d98ab",[0,0,.3],[1.57,0,0],1,"metal").add(y.box(.6,.1,.1,.03),"#8d98ab",[0,0,-.35],null,1,"metal");else{let n={mis:"#e33b4b",heat:"#ff8a2b",blue:"#3f8cff"}[t],i=t==="blue"?1.35:1;e.add(y.cyl(.16*i,.16*i,.95*i,14),"#f3f1ea",void 0,[1.57,0,0],1,"paint").add(y.cone(.16*i,.42*i,14),n,[0,0,.68*i],[1.57,0,0],1,"paint").add(y.cyl(.17*i,.17*i,.14*i,14),n,[0,0,-.25*i],[1.57,0,0],1,"paint");for(let r=0;r<4;r++){let a=r*1.57;e.add(y.box(.03,.3*i,.3*i,.01,1),n,[Math.sin(a)*.24*i,Math.cos(a)*.24*i,-.42*i],[0,0,-a],1,"paint")}}return e.build()}pick(t){let e=this.m.w,n=this.cam.position;e.items.forEach((i,r)=>{let a=i.off<=this.m.t,o=this.ic[r],l=a?Math.min(1,(i.k??=1,i.k+=.06)):i.k=0,c=Et(i.x-n.x,i.z-n.z)>170;c&&(l=0);let h=i.y+1.35+Math.sin(t*2+r)*.12;Vo.setFromAxisAngle(vh.set(0,1,0),t+r),this.ib.setMatrixAt(r,yd.compose(xh.set(i.x,h,i.z),Vo,vh.set(l,l,l))),this.ir.setMatrixAt(r,yd.compose(xh.set(i.x,i.y+.12,i.z),Vo,vh.set(a&&!c?1:.55*!c,1,a&&!c?1:.55*!c))),o.visible=l>.02,o.visible&&(o.position.y=h,o.scale.setScalar(1.75*l),o.n!==i.n&&(o.n=i.n,o.material.map=od(e.kind(i))))}),this.ib.instanceMatrix.needsUpdate=this.ir.instanceMatrix.needsUpdate=!0}trace(t,e,n){if(this.tr.push({x:t.x,y:t.y,z:t.z,dx:t.dx,dz:t.dz,d:e,t:0,k:"mg"}),n)for(let i=0;i<4;i++)this.fire.put(t.x+t.dx*e,t.y,t.z+t.dz*e,(Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8,.1,.02,"#ffd98a",.3,2.4,9);this.sfx&&this.sfx("mg",t.x,t.z)}tracers(t){this.tm||(this.tm=Array.from({length:40},()=>{let n=new Lt(new Ln(1,1,1,6).rotateX(Math.PI/2),new we({transparent:!0,blending:Dn,depthWrite:!1,toneMapped:!1}));return n.visible=!1,n.frustumCulled=!1,this.s.add(n),n}));let e=0;this.tr=this.tr.filter(n=>(n.t+=t)<(n.k==="laser"?.38:.1));for(let n of this.tr){let i=this.tm[e++];if(!i)break;let r=n.k==="laser",a=n.t/(r?.38:.1),o=r?n.d:Math.min(6,n.d),l=r?n.d/2:Math.min(n.d-o/2,n.d*a+1);i.position.set(n.x+n.dx*l,n.y,n.z+n.dz*l),i.rotation.set(0,Math.atan2(n.dx,n.dz),0);let c=r?.13*(1-a)+.02:.025;i.scale.set(c,c,o),i.material.color.set(r?"#ff4f9a":"#ffd98a").multiplyScalar(r?4*(1-a):1.6),i.visible=!0}for(;e<40;e++)this.tm[e].visible=!1}lights(){let t=this.W.gate;if(!t)return;let e=this.m.t,n=e<-3?0:e<-2?1:e<-1?2:e<0?3:4;n!==this.ln&&(this.ln=n,t.userData.lamps.forEach((i,r)=>i.material.color.set(n===4?"#3dff7a":r<n?"#ff2a3a":"#301014").multiplyScalar(n===4||r<n?2:1)))}boom(t,e,n,i=1,r){let a=Math.random;for(let l=0;l<16*i;l++)this.fire.put(t,e+.3,n,(a()-.5)*15*i,a()*9*i,(a()-.5)*15*i,.9*i,.1,r||(l%3?"#ff8a2b":"#ffe08a"),.32+a()*.22,1.8,5,3);for(let l=0;l<10*i;l++)this.smoke.put(t,e+.4,n,(a()-.5)*8*i,2+a()*5,(a()-.5)*8*i,.7*i,2.4*i,l%2?"#4a444c":"#8d8790",.9+a()*.5,.7,-.5,2.4);for(let l=0;l<12*i;l++)this.fire.put(t,e+.3,n,(a()-.5)*26,5+a()*12,(a()-.5)*26,.12,.03,"#ffd98a",.7,2.4,22,.4);this.fire.put(t,e+.8,n,0,0,0,1.4*i,4.6*i,r||"#ffc070",.14,2.4),this.flash.position.set(t,e+2,n),this.flash.color.set(r||"#ffb060"),this.flash.intensity=260*i;let o=Et(t-this.cam.position.x,n-this.cam.position.z);this.shake=Math.max(this.shake,Wt(1.1-o/45,0,1)*Math.min(1.1,i))}events(){let t=this.me,e=this.m,n=(r,a)=>this.sfx&&this.sfx(r,a.x,a.z),i=Math.random;for(let r of e.q.splice(0)){let[a,o,l,c,h]=r,u=e.cars[o];switch(this.on&&this.on(r),a){case"mg":this.trace({x:l,y:c,z:h,dx:r[5],dz:r[6]},r[7],r[8]);break;case"fire":if(l!=="spread")for(let d=0;d<6;d++)this.smoke.put(c,h,r[5],i()-.5,1,i()-.5,.3,1.1,"#e6e2de",.5,.5);n(l==="mis"||l==="heat"||l==="blue"?"rocket":l==="bomb"?"lob":l==="spread"?"spread":"curse",u);break;case"beam":this.tr.push({x:l,y:c,z:h,dx:r[5],dz:r[6],d:r[7],t:0,k:"laser"});for(let d=0;d<8;d++)this.fire.put(l+r[5]*r[7],c,h+r[6]*r[7],(i()-.5)*9,i()*6,(i()-.5)*9,.2,.03,"#ff4f9a",.4,2.6,8);n("laser",u);break;case"hit":{if(this.V[o].hit=1,o===t&&(this.dmg=Math.max(this.dmg,l==="mg"?.25:l==="spread"?.4:.9),this.shake=Math.max(this.shake,l==="mg"?.2:.6)),l==="mg"||l==="spread")for(let d=0;d<3;d++)this.fire.put(u.x,u.y+.8,u.z,(i()-.5)*8,2+i()*4,(i()-.5)*8,.1,.02,"#ffd98a",.3,2.4,9);break}case"boom":this.boom(l,c,h,{bomb:1.5,blue:1.5}[o]||1);break}if(a==="boom"){let[,d,f,x,p]=r;this.sfx&&this.sfx("boom",f,p)}if(a==="fizz"){let[,,d,f,x]=r;for(let p=0;p<4;p++)this.fire.put(d,f,x,(i()-.5)*5,i()*3,(i()-.5)*5,.12,.03,"#ffe08a",.25,1.8,6)}if(a==="curse"){let d={mini:"#7dff9c",big:"#ff8ac2",anchor:"#cfd8e2"}[l];for(let f=0;f<30;f++)this.fire.put(u.x,u.y+.8,u.z,(i()-.5)*10,(i()-.2)*8,(i()-.5)*10,.3,.04,d,.6,2,2);n("curse",u)}if(a==="wreck"&&(c!=="fell"?(this.boom(u.x,u.y,u.z,1.8),this.sfx&&this.sfx("bigboom",u.x,u.z)):n("fall",u)),a==="took"){let d=c?"#5fe08a":"#ffb52e";for(let f=0;f<16;f++)this.fire.put(h,r[5]+1.3,r[6],(i()-.5)*8,(i()-.3)*7,(i()-.5)*8,.2,.03,d,.45,2,3);n(c?"power":"pick",u)}if(a==="boost"){for(let d=0;d<14;d++)this.fire.put(u.x-Math.sin(u.yaw),u.y+.5,u.z-Math.cos(u.yaw),(i()-.5)*6+u.vx*.3,i()*3,(i()-.5)*6+u.vz*.3,.35,.04,i()<.5?"#ffb52e":"#5fd0ff",.35,2);n("boost",u)}if(a==="jump"&&n("jump",u),a==="land"){for(let d=0;d<10;d++){let f=d*.628;this.smoke.put(u.x+Math.sin(f),u.y+.15,u.z+Math.cos(f),Math.sin(f)*4+u.vx*.4,.8,Math.cos(f)*4+u.vz*.4,.3,1.3,this.dustC(),.6,.5)}o===t&&(this.shake=Math.max(this.shake,.35)),n("land",u)}if(a==="puff"){for(let d=0;d<12;d++)this.smoke.put(u.x,u.y+.5,u.z,(i()-.5)*7+u.vx*.3,2+i()*5,(i()-.5)*7+u.vz*.3,.4,1.6,"#ffffff",.8,.85,6);n("thud",u)}if(a==="scrape"||a==="ram"||a==="crash"||a==="bonk"){for(let d=0;d<9;d++)this.fire.put(u.x+(i()-.5)*2,u.y+.5,u.z+(i()-.5)*2,(i()-.5)*10,2+i()*5,(i()-.5)*10,.11,.02,"#ffd98a",.4,2.4,12);o===t&&(this.shake=Math.max(this.shake,a==="scrape"?.2:.6)),n(a==="scrape"?"scrape":"crash",u),this.V[o].hit=1}if(a==="zap"){for(let d=0;d<18;d++)this.fire.put(u.x,u.y+.8,u.z,(i()-.5)*10,(i()-.2)*8,(i()-.5)*10,.2,.03,"#ff5f7a",.4,2.6,3);n("zap",u)}if(a==="splat"&&(this.V[o].hit=1,n(l==="banana"||l==="fish"?"slip":"thud",u),o===t&&(this.shake=Math.max(this.shake,.5))),a==="feathers"){for(let d=0;d<20;d++)this.smoke.put(u.x,u.y+1,u.z,(i()-.5)*9,2+i()*5,(i()-.5)*9,.12,.2,d%2?"#fff":"#8d97a8",1.4,1,3,1.5);n("flap",u)}if(a==="steam"&&o===t&&(this.shake=.5),a==="back"&&n("pick",u),a==="beast"){let d=e.w.beasts[o];this.sfx&&this.sfx("beast:"+l,d.x,d.z)}}}};var Pm="sukhu-speedway-",Im="ABCDEFGHJKMNPQRSTUVWXYZ",Es=JSON.stringify,rs=()=>performance.now(),Md=/^https:\/\/(media\d*\.giphy\.com|i\.giphy\.com|media\d*\.tenor\.com|c\.tenor\.com|i\.imgur\.com)\/[\w\-./]+(\.gif|\.webp)(\?[\w=&.-]*)?$/i,Ts=class s{constructor(t){this.h=t,this.MAX=4,this.reset()}reset(){Object.assign(this,{on:!1,host:!1,slot:0,players:[],code:"",opts:null,live:!1,conn:null,peer:null,rtt:.1,pa:0,sa:0,seen:0,files:{}})}static clean(t,e="Cousin",n=14){return String(t||"").replace(/[^\p{L}\p{N} _.'!-]/gu,"").trim().slice(0,n)||e}cid(){try{let t=sessionStorage.getItem("ss-id");return t||sessionStorage.setItem("ss-id",t=Math.random().toString(36).slice(2)),t}catch{return this._c||=Math.random().toString(36).slice(2)}}lib(){return window.Peer?Promise.resolve():new Promise((t,e)=>{let n=document.createElement("script");n.src="js/peerjs.min.js",n.onload=t,n.onerror=()=>e(new Error("The connection library did not load. Restart the game and try again.")),document.head.append(n)})}mk(t){let e=window.PEER_OPT||{};return t?new Peer(t,e):new Peer(e)}async open(t,e,n){this.leave(!0),await this.lib();let i=r=>new Promise((a,o)=>{let l=Array.from({length:5},()=>Im[Math.random()*Im.length|0]).join(""),c=this.mk(Pm+l),h=!1,u=setTimeout(()=>{h||(c.destroy(),o(new Error("Could not reach the connection service. Try again in a moment.")))},15e3);c.on("open",()=>{h||(h=!0,clearTimeout(u),this.peer=c,this.code=l,a())}),c.on("connection",d=>this.accept(d)),c.on("disconnected",()=>{this.peer===c&&setTimeout(()=>{this.peer===c&&!c.destroyed&&c.disconnected&&c.reconnect()},2e3)}),c.on("error",d=>{h||(clearTimeout(u),c.destroy(),d.type==="unavailable-id"&&r?i(r-1).then(a,o):o(new Error("Could not open a room. Check your connection and try again.")))})});await i(3),Object.assign(this,{on:!0,host:!0,slot:0,opts:n,players:[{slot:0,name:s.clean(t),look:e,rtt:0}]}),this.push()}async join(t,e,n,i){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)throw new Error("A room code has five letters.");this.leave(!0),await this.lib();let r=this.last=[t,e],a=()=>new Promise((o,l)=>{let c=this.mk();this.peer=c;let h=!1,u=(f,x)=>{h||(h=!0,clearTimeout(d),c.destroy(),this.peer===c&&(this.peer=null),l(Object.assign(new Error(f),{slow:x})))},d=setTimeout(()=>u("Could not reach the connection service. Try again in a moment.",1),2e4);c.on("error",f=>u(f.type==="peer-unavailable"?"No room with that code. Check it with the host.":"Connection problem. Try again.",f.type!=="peer-unavailable")),c.on("open",()=>{clearTimeout(d),d=setTimeout(()=>u("Could not connect to the host. If it keeps failing, try a different Wi-Fi or a phone hotspot.",1),25e3);let f=this.conn=c.connect(Pm+t,{reliable:!0,serialization:"raw"});f.on("open",()=>f.send(Es({m:"hi",name:s.clean(e),look:n,cid:this.cid()}))),f.on("data",x=>{this.seen=rs();let p;try{p=JSON.parse(x)}catch{return}if(p.m==="full")return u("That room is full. It holds four players.");if(!h&&p.m==="lobby")return h=!0,clearTimeout(d),Object.assign(this,{on:!0,host:!1,code:t}),this.fromHost(p),o();if(h)try{this.fromHost(p)}catch(m){console.error(m)}}),f.on("close",()=>{h&&this.conn===f?this.lost():u("The host closed the connection.")})})});try{await a()}catch(o){if(!o.slow||this.last!==r)throw o;i&&i("Still connecting"),await a()}}accept(t){let e=null;t.on("data",n=>{let i;if(!(typeof n!="string"||n.length>4e4)){try{i=JSON.parse(n)}catch{return}if(!(!i||typeof i!="object")){if(i.m==="hi"&&!e){let r=this.players.find(o=>o.cid&&o.cid===i.cid);r&&this.gone(r,!0);let a=1;for(;this.players.some(o=>o.slot===a);)a++;if(a>=this.MAX)return t.send(Es({m:"full"})),setTimeout(()=>t.close(),500);e={slot:a,name:this.uniq(s.clean(i.name)),look:this.h.look(i.look),cid:i.cid,conn:t,rtt:.1,seen:rs()},this.players.push(e),this.players.sort((o,l)=>o.slot-l.slot),this.push(),this.sys(`${e.name} joined`);return}if(e){e.seen=rs();try{this.fromPlayer(e,i)}catch(r){console.error(r)}}}}}),t.on("close",()=>{e&&this.players.includes(e)&&this.gone(e)})}uniq(t){let e=2,n=t;for(;this.players.some(i=>i.name.toLowerCase()===n.toLowerCase());)n=t.slice(0,11)+" "+e++;return n}gone(t,e){this.players=this.players.filter(i=>i!==t);try{t.conn.close()}catch{}let n=this.h.match();n&&this.live&&n.drop(t.slot,e?"":`${t.name} left. The computer takes over.`),this.push(),e||this.sys(`${t.name} left`)}leave(t){this.host&&this.all({m:"over"});let e=this.peer;this.reset(),e&&setTimeout(()=>e.destroy(),t?0:300)}lost(){let t=this.last;this.leave(!0),this.h.lost(t)}raw(t,e){try{t.conn&&t.conn.open&&t.conn.send(e)}catch{}}send(t){if(this.conn&&this.conn.open)try{this.conn.send(typeof t=="string"?t:Es(t))}catch{}}all(t,e){let n=typeof t=="string"?t:Es(t);for(let i of this.players)i.conn&&i!==e&&this.raw(i,n)}push(){if(!this.host)return;let t={m:"lobby",pl:this.players.map(e=>({slot:e.slot,name:e.name,look:e.look})),o:this.opts,live:this.live};for(let e of this.players)e.conn&&this.raw(e,Es({...t,you:e.slot}));this.h.lobby()}sys(t){this.h.chat({k:"s",v:t}),this.all({m:"c",k:"s",v:t})}me(t,e){let n=this.players.find(i=>i.slot===this.slot);n&&(this.host?(n.look=e,n.name=s.clean(t),this.push()):this.send({m:"me",name:t,look:e}))}say(t,e){let n={m:"c",k:t,v:e,s:this.slot};return this.valid(n)?(this.h.chat(n),this.host?this.all(n):this.send(n),!0):!1}valid(t){return typeof t.v!="string"?!1:t.k==="t"?(t.v=t.v.replace(/[\u0000-\u001f]/g," ").trim().slice(0,200),t.v.length>0):t.k==="e"?t.v.length<=16:t.k==="g"?/^[a-z]{2,12}$/.test(t.v):t.k==="u"?Md.test(t.v):!1}async file(t,e){let n=Math.random().toString(36).slice(2,10),i="";for(let l=0;l<t.length;l+=8192)i+=String.fromCharCode(...t.subarray(l,l+8192));let r=btoa(i),a=12e3,o=Math.ceil(r.length/a);this.h.chat({k:"f",s:this.slot,url:URL.createObjectURL(new Blob([t],{type:e}))});for(let l=0;l<o;l++){let c={m:"gf",id:n,i:l,n:o,d:r.slice(l*a,l*a+a),s:this.slot};this.host?this.all(c):this.send(c),l%8===7&&await new Promise(h=>setTimeout(h,40))}}piece(t){if(!(t.n>0&&t.n<420)||typeof t.d!="string"||t.d.length>12001)return;let e=t.s+t.id,n=this.files[e]||={n:t.n,d:[],c:0,t:rs()};if(n.d[t.i]===void 0&&n.c++,n.d[t.i]=t.d,n.c===n.n){delete this.files[e];let i=atob(n.d.join("")),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);let a=Sd(r);a&&this.h.chat({k:"f",s:t.s,url:URL.createObjectURL(new Blob([r],{type:a}))})}for(let i in this.files)rs()-this.files[i].t>6e4&&delete this.files[i]}fromPlayer(t,e){if(e.m==="ping")return this.raw(t,Es({m:"pong",k:e.k}));if(e.m==="pong"){t.rtt=zt(t.rtt,Wt((rs()-e.k)/1e3,0,1),.3);return}if(e.m==="c"){e.s=t.slot;let i=rs();if(t.ct=(t.ct||[]).filter(r=>i-r<6e3),t.ct.length>8||!this.valid(e))return;t.ct.push(i),this.h.chat(e),this.all(e,t);return}if(e.m==="gf")return e.s=t.slot,this.all(e,t),this.piece(e);if(e.m==="me"&&!this.live){t.look=this.h.look(e.look);let i=s.clean(e.name);return i!==t.name&&(t.name="",t.name=this.uniq(i)),this.push()}let n=this.h.match();if(!(!this.live||!n)&&(e.m==="s"&&(n.unpack(e.p,t.slot),e.f=t.slot,this.all(e,t)),e.m==="e"&&this.fair(e.e,n,t))){if(e.e.e==="take")return n.apply(e.e);n.apply(e.e),this.all({m:"e",e:e.e},t)}}fair(t,e,n){if(!t||typeof t!="object"||!e.cars[t.v]||!["fire","beam","hit","boom","take","wreck","lap","fin","splat","ram","snd"].includes(t.e))return!1;for(let r in t)if(typeof t[r]=="number"&&!isFinite(t[r]))return!1;let i=e.cars[t.v];return!(["take","wreck","lap","fin","splat","ram","snd"].includes(t.e)&&i.own!==n.slot||["fire","beam"].includes(t.e)&&i.gun!==n.slot)}fromHost(t){if(t.m==="ping")return this.send({m:"pong",k:t.k});if(t.m==="pong"){this.rtt=zt(this.rtt,Wt((rs()-t.k)/1e3,0,1),.3);return}if(t.m==="lobby"){this.players=t.pl,this.slot=t.you,this.opts=t.o;let n=this.live;return this.live=t.live,n&&!t.live&&this.h.back(),this.h.lobby()}if(t.m==="over")return this.lost();if(t.m==="start")return this.live=!0,this.h.start(t.o);if(t.m==="c")return t.k==="s"||this.valid(t)?this.h.chat(t):0;if(t.m==="gf")return this.piece(t);let e=this.h.match();if(e){if(t.m==="s"){if(t.f===void 0){let n=t.p.t+Wt(this.rtt/2,0,.3)-e.t;if(this.off=this.off===void 0?n:zt(this.off,n,.12),Math.abs(this.off)>.4)e.t+=this.off,this.off=0;else{let i=Wt(this.off*.06,-.004,.004);e.t+=i,this.off-=i}}e.unpack(t.p,t.f??void 0)}t.m==="e"&&e.apply(t.e)}}begin(t){this.live=!0,this.push();for(let e of this.players)e.conn&&this.raw(e,Es({m:"start",o:t}))}finish(){this.live=!1,this.push()}link(t){if(t.e==="take"){this.host||this.send({m:"e",e:t});return}this.host?this.all({m:"e",e:t}):this.send({m:"e",e:t})}tick(t){if(!this.on)return;let e=rs();if(this.pa+=t,this.sa+=t,this.pa>1){if(this.pa=0,this.host){this.all({m:"ping",k:e});for(let i of this.players.slice())i.conn&&e-i.seen>14e3&&this.gone(i)}else if(this.send({m:"ping",k:e}),e-this.seen>14e3)return this.lost()}let n=this.h.match();if(this.live&&n&&!n.over&&this.sa>1/30){this.sa=0;let i=Es({m:"s",p:n.pack()});if(this.host){for(let r of this.players)if(r.conn){let a=r.conn.dataChannel;(!a||a.bufferedAmount<6e4)&&this.raw(r,i)}}else{let r=this.conn&&this.conn.dataChannel;(!r||r.bufferedAmount<6e4)&&this.send(i)}}}};function Sd(s){let t=String.fromCharCode(...s.subarray(0,12));return/^GIF8/.test(t)?"image/gif":/^RIFF....WEBP/s.test(t)?"image/webp":s[0]===137&&t.slice(1,4)==="PNG"?"image/png":s[0]===255&&s[1]===216?"image/jpeg":""}var ke={c:null,vol:.8,mus:.5,ear:[0,0],last:{},init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let s=window.AudioContext;if(!s)return;let t=this.c=new s,e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=7,e.connect(t.destination),this.out=t.createGain(),this.out.connect(e),this.mo=t.createGain(),this.mo.connect(e);let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),i=n.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;this.nb=n,this.set(),this.beat()},set(){this.c&&(this.out.gain.value=this.vol,this.mo.gain.value=this.mus*.32)},o(s,t,e,n,i,r={}){let a=this.c,o=a.currentTime+(r.at||0),l=a.createOscillator(),c=a.createGain();l.type=s,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+(r.a||.005)),c.gain.exponentialRampToValueAtTime(8e-4,o+n),l.connect(c),c.connect(r.to||this.pan),l.start(o),l.stop(o+n+.03)},n(s,t,e,n,i={}){let r=this.c,a=r.currentTime+(i.at||0),o=r.createBufferSource(),l=r.createGain(),c=r.createBiquadFilter();o.buffer=this.nb,o.loop=!0,c.type=i.type||"lowpass",c.Q.value=i.q||.8,c.frequency.setValueAtTime(s,a),c.frequency.exponentialRampToValueAtTime(Math.max(30,t),a+e),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(n,a+(i.a||.004)),l.gain.exponentialRampToValueAtTime(8e-4,a+e),o.connect(c),c.connect(l),l.connect(i.to||this.pan),o.start(a,Math.random()),o.stop(a+e+.03)},play(s,t,e){if(!this.c||this.c.state!=="running")return;let n=this.c.currentTime,i=s==="mg"?.045:.06;if(n-(this.last[s]||-1)<i)return;this.last[s]=n;let r=1,a=0;if(t!==void 0){let d=t-this.ear[0],f=e-this.ear[1],x=Et(d,f);if(r=Wt(1.15-x/95,0,1)**1.6,r<.02)return;a=Wt((d*-Math.cos(this.ear[2]||0)+f*Math.sin(this.ear[2]||0))/40,-.8,.8)}let o=this.c.createGain(),l=this.c.createStereoPanner();o.gain.value=r,l.pan.value=a,o.connect(l),l.connect(this.out),this.pan=o;let c=this.o.bind(this),h=this.n.bind(this);({mg:()=>{h(2600,500,.07,.24),c("square",190,70,.05,.07)},rocket:()=>{h(400,2600,.5,.32,{type:"bandpass",a:.03}),c("sawtooth",130,420,.32,.08)},lob:()=>c("sine",180,620,.24,.28),spread:()=>{h(3200,300,.2,.5),c("square",150,50,.12,.14)},curse:()=>{c("triangle",900,260,.45,.2),c("triangle",1350,390,.45,.1)},laser:()=>{c("sawtooth",1900,160,.34,.2),c("square",2500,300,.24,.08)},boom:()=>{h(1100,60,.75,.85),c("sine",120,32,.5,.6)},bigboom:()=>{h(1500,45,1.25,1),c("sine",100,26,.9,.8),h(5e3,900,.3,.25)},pick:()=>{c("triangle",520,540,.09,.22),c("triangle",780,800,.14,.22,{at:.07})},power:()=>[523,659,784,1046].forEach((d,f)=>c("triangle",d,d,.16,.2,{at:f*.06})),boost:()=>{h(500,3800,.5,.34,{type:"bandpass",a:.04}),c("sawtooth",110,330,.4,.1)},jump:()=>c("sine",240,560,.17,.22),land:()=>{h(420,90,.16,.4),c("sine",100,48,.13,.3)},crash:()=>{h(3e3,200,.24,.5),c("square",130,50,.13,.14)},scrape:()=>h(3600,1500,.16,.16,{type:"bandpass",q:3}),thud:()=>{h(500,80,.26,.55),c("sine",95,40,.2,.35)},zap:()=>{c("sawtooth",1200,90,.28,.2),h(6e3,2e3,.2,.22,{type:"highpass"})},slip:()=>c("sine",1250,240,.5,.22),flap:()=>[0,.08,.16,.24].forEach(d=>h(1600,500,.06,.28,{at:d,type:"bandpass"})),fall:()=>c("sine",900,90,1.1,.2),beep:()=>c("square",440,440,.16,.12),go:()=>{c("square",880,880,.5,.14),c("square",1320,1320,.5,.07)},lap:()=>[660,880,1100].forEach((d,f)=>c("square",d,d,.13,.09,{at:f*.09})),win:()=>[523,659,784,1046,784,1046,1318].forEach((d,f)=>c("square",d,d,.2,.1,{at:f*.12})),lose:()=>[392,370,349,311].forEach((d,f)=>c("triangle",d,d,.28,.2,{at:f*.2})),click:()=>c("triangle",620,760,.05,.12),chat:()=>{c("sine",880,880,.07,.1),c("sine",1180,1180,.09,.1,{at:.06})},warn:()=>c("square",980,980,.07,.08),"beast:monkey":()=>[700,950,700,1050].forEach((d,f)=>c("triangle",d,d*1.5,.1,.2,{at:f*.11})),"beast:yeti":()=>{c("sawtooth",150,70,.8,.22,{a:.08}),h(700,200,.8,.24,{a:.08})},"beast:ufo":()=>[0,.12,.24].forEach(d=>c("sine",1300,600,.12,.14,{at:d})),"beast:worm":()=>{h(160,60,1.1,.8,{a:.3})},"beast:mummy":()=>c("sawtooth",190,110,.7,.15,{a:.15}),"beast:lion":()=>{c("sawtooth",200,80,.7,.22,{a:.06}),h(900,250,.6,.25)},"beast:pelican":()=>[0,.13].forEach(d=>c("sawtooth",620,430,.1,.13,{at:d})),"beast:sentry":()=>[0,.09,.18].forEach(d=>c("square",1500,1500,.05,.08,{at:d}))}[s]||(()=>{}))()},eng:[],engines(s,t){if(!this.c||this.c.state!=="running")return;let e=this.c;for(let n=0;n<4;n++){let i=this.eng[n],r=s[n];if(!i){if(!r)continue;i=this.eng[n]={},i.a=e.createOscillator(),i.b=e.createOscillator(),i.f=e.createBiquadFilter(),i.g=e.createGain(),i.a.type="sawtooth",i.b.type="square",i.f.type="lowpass",i.a.connect(i.f),i.b.connect(i.f),i.f.connect(i.g),i.g.connect(this.out),i.g.gain.value=0,i.a.start(),i.b.start(),i.n=e.createBufferSource(),i.n.buffer=this.nb,i.n.loop=!0,i.sf=e.createBiquadFilter(),i.sf.type="bandpass",i.sf.frequency.value=1700,i.sf.Q.value=2.4,i.sg=e.createGain(),i.sg.gain.value=0,i.n.connect(i.sf),i.sf.connect(i.sg),i.sg.connect(this.out),i.n.start()}let a=e.currentTime;if(!r){i.g.gain.setTargetAtTime(0,a,.1),i.sg.gain.setTargetAtTime(0,a,.1);continue}let o=r.spd%13/13,l=r.base*(1+r.spd*.021+o*.5);i.a.frequency.setTargetAtTime(l,a,.05),i.b.frequency.setTargetAtTime(l*.502,a,.05),i.f.frequency.setTargetAtTime(260+r.thr*620+r.spd*14,a,.06),i.g.gain.setTargetAtTime(r.v*(.055+.05*r.thr),a,.06),i.sg.gain.setTargetAtTime(r.v*r.skid*.16,a,.05)}},hush(){this.engines([],0)},song:null,step:0,beat(){let s=this.c,t=s.currentTime+.1;setInterval(()=>{if(s.state!=="running"||!this.song||this.mus<=.01){t=s.currentTime+.1;return}let e=this.song,n=60/e.bpm/4;for(;t<s.currentTime+.25;)this.note(e,this.step++,t-s.currentTime,n),t+=n;t<s.currentTime&&(t=s.currentTime+.05)},60)},note(s,t,e,n){let i=f=>440*2**((f-69)/12),r=(t>>4)%4,a=t%16,o=s.root+s.ch[r],l=this.mo,c=s.scale,h=this.o.bind(this),u=this.n.bind(this);if(e=Math.max(0,e),(a%8===0||s.four&&a%4===0)&&h("sine",130,42,.16,.55,{at:e,to:l}),a%8===4&&u(3200,900,.13,.3,{at:e,to:l}),a%2===0&&u(9e3,7e3,a%4===2?.07:.03,.09,{at:e,to:l,type:"highpass"}),s.bass[a]&&h(s.bt||"square",i(o-24+(s.bass[a]-1)),i(o-24+(s.bass[a]-1)),n*1.7,.16,{at:e,to:l}),a===0||a===6||a===12)for(let f of[0,2,4])h("triangle",i(o+c[f]),i(o+c[f]),n*3,.06,{at:e,to:l});let d=(Math.imul(t%64+s.seed*97,2654435761)>>>0)/4294967296;if(a%2===0&&d<.52||a%4===0&&d<.8){let f=c[(d*977|0)%c.length]+(d>.3?12:0);h(s.lead||"square",i(o+f),i(o+f),n*1.6,.055,{at:e,to:l})}},tune(s){let t=[0,2,4,7,9],e=[0,3,5,7,10];this.song=s?{menu:{bpm:112,root:57,ch:[0,5,-2,3],scale:t,bass:[1,0,0,1,0,0,8,0,1,0,0,1,0,5,0,0],seed:1,lead:"triangle"},beach:{bpm:128,root:60,ch:[0,5,7,5],scale:t,bass:[1,0,0,5,0,0,8,0,1,0,5,0,8,0,5,0],seed:3,lead:"triangle"},jungle:{bpm:124,root:57,ch:[0,0,3,-2],scale:e,bass:[1,0,1,0,0,4,0,6,1,0,1,0,0,8,0,6],seed:5,four:1},snow:{bpm:118,root:62,ch:[0,-3,5,7],scale:t,bass:[1,0,0,0,8,0,0,0,5,0,0,0,8,0,0,0],seed:7,lead:"triangle"},space:{bpm:132,root:55,ch:[0,-4,3,-2],scale:e,bass:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0],seed:11,four:1,bt:"sawtooth"},planet:{bpm:120,root:52,ch:[0,1,0,-2],scale:[0,1,5,7,8],bass:[1,0,0,1,0,0,1,0,2,0,0,1,0,0,8,0],seed:13,bt:"sawtooth"},world:{bpm:126,root:60,ch:[0,-3,5,7],scale:t,bass:[1,0,5,0,8,0,5,0,1,0,5,0,8,0,5,0],seed:17},neon:{bpm:138,root:54,ch:[0,-4,-2,3],scale:e,bass:[1,0,8,0,1,0,8,0,1,0,8,0,1,0,8,6],seed:19,four:1,bt:"sawtooth",lead:"sawtooth"}}[s]:null,this.step=0}};var k=s=>document.getElementById(s),Ve={get(s,t){try{return JSON.parse(localStorage.getItem("ss-"+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("ss-"+s,JSON.stringify(t))}catch{}}},B_=/Electron\//.test(navigator.userAgent),k_=window.close.bind(window),Um=["gg","lol","boom","slip","win","snail","angry","cry","sleep","dizzy","fire","cool","thanks","rematch"],H_=[..."\u{1F600}\u{1F602}\u{1F923}\u{1F60E}\u{1F60D}\u{1F973}\u{1F61C}\u{1F92A}\u{1F60F}\u{1F605}\u{1F62C}\u{1F631}\u{1F62D}\u{1F624}\u{1F621}\u{1F92C}\u{1F976}\u{1F975}\u{1F92F}\u{1F634}\u{1F920}\u{1F47B}\u{1F480}\u{1F916}\u{1F47D}\u{1F435}\u{1F98D}\u{1F409}\u{1F98A}\u{1F988}\u{1F44D}\u{1F44E}\u{1F44F}\u{1F64C}\u{1F64F}\u{1F4AA}\u{1F91D}\u{1F44B}\u{1F595}\u{1F525}\u{1F4A5}\u{1F4A3}\u{1F680}\u{1F3C1}\u{1F3C6}\u{1F947}\u{1F948}\u{1F40C}\u{1F34C}\u{1F4A9}\u2764\uFE0F\u{1F494}\u{1F4AF}\u26A1\u{1F389}\u{1F6E0}\uFE0F\u2693\u{1F3AF}".matchAll(new RegExp("\\p{Extended_Pictographic}\\uFE0F?","gu"))].map(s=>s[0]).filter(s=>s!=="\u{1F595}"),lr=s=>{s=s&&typeof s=="object"?s:{};let t=Math.max(0,Un.findIndex(r=>r.id===s.ch)),e=ca(t),n=(r,a)=>/^#[0-9a-f]{6}$/i.test(r)?r:a,i=(r,a,o)=>Number.isInteger(r)&&r>=0&&r<a?r:o;return{ch:Un[t].id,nm:Ts.clean(s.nm,e.nm),sk:i(s.sk,5,0),of:i(s.of,xd.length,e.of),oc:n(s.oc,e.oc),hs:i(s.hs,gd.length,e.hs),hc:n(s.hc,e.hc),vh:bs.some(r=>r.id===s.vh)?s.vh:e.vh,pc:n(s.pc,e.pc)}},Sh=Ve.get("looks",{}),ee=lr(Ve.get("look",ca(0))),Fn={mode:"race",track:"beach",laps:3,lives:3,bots:5,skill:1,seat:0,...Ve.get("opts",{})},Fe={vol:.8,mus:.5,fov:74,dist:1,q:0,view:0,...Ve.get("set",{})},Id={left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",hand:"Shift",mg:"Control",ms:"Enter",jump:"Space",sp:"KeyW",aimL:"KeyA",aimR:"KeyD",aimC:"KeyS",back:"KeyB",cam:"KeyC",reset:"KeyR",chat:"KeyT"},G_={left:"Turn left",right:"Turn right",up:"Speed up",down:"Slow down, reverse",hand:"Handbrake, drift",mg:"Machine gun",ms:"Missile",jump:"Jump",sp:"Special weapon",aimL:"Aim left",aimR:"Aim right",aimC:"Aim straight",back:"Look back",cam:"Change camera",reset:"Back on the road",chat:"Chat"},un={...Id,...Ve.get("keys",{})},Fm=s=>({ArrowLeft:"Left",ArrowRight:"Right",ArrowUp:"Up",ArrowDown:"Down",Control:"Ctrl"})[s]||s.replace(/^Key|^Digit/,"").replace(/([a-z])([A-Z])/g,"$1 $2"),St=null,Jt=null,zn=0,ni="home",Ah=!1,ua=!1,da=!0,wh=0,Si=!1,Eh="home",wd=0,Ed=!1,Ad=null,cr=new Set,rt=new Ts({look:lr,match:()=>St,lobby:()=>Gm(),chat:s=>Cd(s),start:s=>pa(s),back:()=>{St&&Rs(),wn("lob")},lost:s=>{Rs(),wn("home"),V_("Lost the host","The host closed the game or the connection dropped.")}}),wn=s=>{if(s==="set")return Nd();s==="home"&&rt.on&&(s="lob"),s==="garage"&&(Eh=ni==="garage"?Eh:ni),(s==="race"||s==="versus")&&(Fn.mode=s==="race"?"race":Fn.mode==="race"?"versus":Fn.mode,s="setup"),ni=s;for(let e of["home","online","setup","lob","garage"])k(e).hidden=e!==s;s==="setup"&&(k("st1").textContent=Fn.mode==="race"?"Race":"Versus",Ld(k("optsA"),Fn,!0,zm)),s==="garage"&&Rd(),s==="lob"&&Gm(),s==="online"&&(k("pname").value=Ve.get("name",""));let t=k("chat");t.hidden=!rt.on,t.classList.toggle("dock",!St),k("say").hidden=!(rt.on&&!St)},zm=()=>{Ve.set("opts",Fn),ni==="setup"&&(k("st1").textContent=Fn.mode==="race"?"Race":"Versus",Ld(k("optsA"),Fn,!0,zm))},V_=(s,t)=>{k("mt").textContent=s,k("mp").textContent=t,k("msgb").hidden=!1,k("mok").focus()};k("mok").onclick=()=>k("msgb").hidden=!0;document.addEventListener("click",s=>{ke.init();let t=s.target.closest("button");t&&(ke.play("click"),t.dataset.go&&wn(t.dataset.go),t.dataset.sheet&&Nd())});function Ld(s,t,e,n){let i=(u,d,f)=>{let x=document.createElement("div");return x.className="seg",u.forEach(([p,m])=>{let g=document.createElement("button");g.textContent=m,g.setAttribute("aria-pressed",p===d),g.disabled=!e,g.onclick=()=>{f(p),n()},x.append(g)}),x},r=(u,d,f,x)=>{let p=document.createElement("div");p.className="step";let m=document.createElement("span"),g=document.createElement("b");m.textContent=u,g.textContent=t[d];let v=(S,M,E)=>{let b=document.createElement("button");return b.textContent=S,b.setAttribute("aria-label",E+" "+u.toLowerCase()),b.disabled=!e||t[d]+M<f||t[d]+M>x,b.onclick=()=>{t[d]=Wt(t[d]+M,f,x),n()},b};return p.append(m,v("\u2212",-1,"Fewer"),g,v("+",1,"More")),p},a=u=>{let d=document.createElement("h3");return d.textContent=u,d};s.textContent="";let o=[["race","Race"],["versus","Versus"],["teams","Versus, 2 against 2"]];s.append(a("Mode"),i(o,t.mode,u=>t.mode=u));let l=document.createElement("p");l.style.cssText="margin-top:8px;color:var(--dim);max-width:60ch",l.textContent={race:"First across the line wins. Every weapon is allowed.",versus:"Knock out everyone else. Out of lives means out of the match.",teams:"Two vehicles, two people in each. One drives, the other works the guns from the side car. Computers fill empty seats."}[t.mode],s.append(l);let c=document.createElement("div");c.className="rowx",c.style.marginTop="14px",t.mode==="race"?c.append(r("Laps","laps",1,20)):c.append(r("Lives","lives",1,9)),t.mode!=="teams"&&c.append(r("Computer drivers","bots",0,7)),c.append(i([[0,"Easy"],[1,"Medium"],[2,"Hard"]],t.skill,u=>t.skill=u)),s.append(c),t.mode==="teams"&&s.id==="optsA"&&s.append(a("Your seat"),i([[0,"Driver"],[1,"Gunner"]],t.seat,u=>t.seat=u)),s.append(a(t.mode==="race"?"Track":"Arena"));let h=document.createElement("div");h.id="tracks";for(let u of na){let d=document.createElement("button"),f=Ve.get("best",{})[u.id];d.innerHTML=`<b>${es(t.mode==="race"?u.name:Lo[u.id].name)}</b><span>${es(u.about)}</span>${t.mode==="race"&&f&&s.id==="optsA"?`<span>Best lap ${fa(f)}</span>`:""}`,d.setAttribute("aria-pressed",u.id===t.track),d.disabled=!e,d.onclick=()=>{t.track=u.id,n()},h.append(d)}s.append(h)}var fa=s=>s?`${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,"0")}`:"",Om={};function W_(){let s=document.createElement("canvas"),t=new jr({canvas:s,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setSize(160,150,!1),t.toneMapping=Zi;let e=new ui,n=new ji(t);e.environment=n.fromScene(new Io,.04).texture,e.environmentIntensity=.75;let i=new Ws("#fff2dc",2.6);i.position.set(3,5,6),e.add(i);let r=new $e(26,160/150,.1,20);r.position.set(1,1.15,3.6),r.lookAt(0,.82,.05),Un.forEach((a,o)=>{let l=ca(o),c=Go({...l,of:0});e.add(c),t.render(e,r),Om[a.id]=s.toDataURL("image/webp",.9),e.remove(c)}),n.dispose(),t.dispose(),t.forceContextLoss()}function Rd(){let s=Un.find(i=>i.id===ee.ch),t=i=>{i(),Th(),Rd()},e=(i,r,a,o)=>{k(i).textContent="",r.forEach((l,c)=>{let h=document.createElement("button");h.textContent=l,h.setAttribute("aria-pressed",c===a),h.onclick=()=>t(()=>o(c)),k(i).append(h)})},n=(i,r,a,o)=>{k(i).textContent="";for(let h of Ho){let u=document.createElement("button");u.style.setProperty("--c",h),u.style.background=h,u.setAttribute("aria-pressed",h===r),u.setAttribute("aria-label",o+" "+h),u.onclick=()=>t(()=>a(h)),k(i).append(u)}let l=document.createElement("label"),c=document.createElement("input");c.type="color",c.value=r,c.setAttribute("aria-label","Any "+o.toLowerCase()),c.onchange=()=>t(()=>a(c.value)),l.append(c),k(i).append(l)};k("who").textContent="",Un.forEach((i,r)=>{let a=document.createElement("button"),o=document.createElement("img");o.src=Om[i.id]||"",o.alt="",a.append(o,i.kind),a.setAttribute("aria-pressed",i.id===ee.ch),a.onclick=()=>{Sh[ee.ch]=ee;let l=ee.vh,c=ee.pc;ee=lr(Sh[i.id]||{...ca(r),vh:l,pc:c}),Th(),Rd()},k("who").append(a)}),document.activeElement!==k("cname")&&(k("cname").value=ee.nm),e("skins",s.skins.map(i=>i[0]),ee.sk,i=>ee.sk=i),e("outs",xd,ee.of,i=>ee.of=i),n("outc",ee.oc,i=>ee.oc=i,"Outfit color"),k("outc").hidden=!ee.of,e("hairs",gd,ee.hs,i=>ee.hs=i),n("hairc",ee.hc,i=>ee.hc=i,"Hair color"),k("hairc").hidden=!ee.hs&&ee.ch!=="wizard"&&ee.ch!=="pirate",k("cars").textContent="";for(let i of bs){let r=document.createElement("button");r.innerHTML=`<b>${i.name}</b><i>${i.type}</i><div class="st">${[["Speed",i.S],["Weight",i.W],["Handling",i.H],["Armor",i.A]].map(([a,o])=>`<span>${a}</span><u style="--w:${o}%"></u><em>${o}</em>`).join("")}</div>`,r.setAttribute("aria-pressed",i.id===ee.vh),r.onclick=()=>t(()=>ee.vh=i.id),k("cars").append(r)}n("paint",ee.pc,i=>ee.pc=i,"Paint")}var Th=()=>{Sh[ee.ch]=ee,Ve.set("looks",Sh),Ve.set("look",ee),Bm(),rt.on&&rt.me(Ve.get("name","Cousin"),ee)};k("cname").oninput=()=>{ee.nm=Ts.clean(k("cname").value,Un.find(s=>s.id===ee.ch).name),Th()};k("gdone").onclick=()=>wn(Eh==="garage"?"home":Eh);var Mi=null;function X_(){let s=new ui;s.background=new Mt("#0f5b3c"),s.fog=new za("#0f5b3c",12,34);let t=new ji(Zt.r);s.environment=t.fromScene(new Io,.04).texture,s.environmentIntensity=.55,t.dispose();let e=new co("#fff0d8",260,40,.6,.6,1.8);e.position.set(5,11,7),e.castShadow=!0,e.shadow.mapSize.setScalar(2048),e.shadow.bias=-5e-4,e.shadow.normalBias=.03,s.add(e,e.target);let n=new qi("#ff4f8b",60,30,1.8);n.position.set(-6,3,-4),s.add(n);let i=new Lt(new ks(40,60).rotateX(-Math.PI/2),new de({color:"#13714a",roughness:.55}));i.receiveShadow=!0,s.add(i);let r=new Xt;r.add(new ct().add(y.cyl(3.1,3.3,.24,70),"#fff6df",[0,.12,0],null,1,"paint").add(y.tor(3.12,.05,wt,90),"#ff4f8b",[0,.25,0],[Math.PI/2,0,0],1,"glow").build());let a=[];for(let o=0;o<40;o++){let l=new Lt(new Ii(3.7,4.3,3,1,o/40*wt,wt/40).rotateX(-Math.PI/2),new de({color:o%2?"#fff6df":"#06281f",roughness:.6}));l.position.y=.01,l.receiveShadow=!0,s.add(l)}s.add(r),Mi={s,tt:r,cam:new $e(34,1,.1,80),v:null,t:0},Bm()}function Bm(){Mi&&(Mi.v&&Mi.tt.remove(Mi.v.root),Mi.v=new Wo({veh:ee.vh,look:ee}),Mi.v.root.position.y=.25,Mi.tt.add(Mi.v.root))}function q_(s){let t=Mi,e=t.t+=s;t.tt.rotation.y=e*.35+.5;let n=t.v;n.pose({steer:Math.sin(e*.9)*.5,spd:3,fwd:0,pit:0,rol:0,air:!1,y:0,aim:Math.sin(e*.7)*.5,size:1,hurt:0},e,s),n.root.position.y=.25;let i=innerWidth,r=innerHeight,a=t.cam;a.aspect=i/r;let o=ni==="setup"||ni==="lob",l=i>900?Math.min(560,i*.4)*(o?1.75:.82):0;t.pan=Qn(t.pan??l,l,6,s),a.setViewOffset(i,r,-t.pan*.5,0,i,r),a.position.set(0,3.1,11.2),a.lookAt(0,1.05,0),Zt.r.toneMappingExposure=1,Zt.r.info.reset(),Zt.r.render(t.s,a)}var km=s=>{let t=String(s).match(/[?&#]room=([A-Za-z]{5})/)||String(s).match(/sukhu-speedway\/([A-Za-z]{5})/)||String(s).trim().match(/^([A-Za-z]{5})$/);return t?t[1].toUpperCase():""};async function Hm(s){let t=k("pname").value.trim();if(!t)return k("err").textContent="Type your name first.",k("pname").focus();if(!(Ed||rt.on)){Ed=!0,Ve.set("name",Ts.clean(t)),k("bhost").disabled=k("bjoin").disabled=!0,k("err").textContent="Connecting";try{await s(Ts.clean(t)),k("err").textContent="",k("log").textContent="",wn("lob")}catch(e){rt.leave(!0),ni!=="online"&&wn("online"),k("err").textContent=e.message}Ed=!1,k("bhost").disabled=k("bjoin").disabled=!1}}k("bhost").onclick=()=>Hm(s=>rt.open(s,ee,{...Fn,seats:[0,null,null,null]}));k("bjoin").onclick=()=>Hm(s=>{let t=km(k("code").value);if(!t)throw new Error("Type the five letter code, or paste the invite.");return rt.join(t,s,ee,e=>k("err").textContent=e)});k("code").onkeydown=s=>{s.key==="Enter"&&k("bjoin").click()};k("pname").onkeydown=s=>{s.key==="Enter"&&(k("code").value?k("bjoin"):k("bhost")).click()};k("binv").onclick=async()=>{let s=`cousinarcade://join/sukhu-speedway/${rt.code}`,t=`Sukhu Speedway room ${rt.code}. Paste this into Join a room in the arcade: ${s}`;try{await navigator.clipboard.writeText(t)}catch{let e=document.createElement("textarea");e.value=t,document.body.append(e),e.select(),document.execCommand("copy"),e.remove()}k("binv").textContent="Copied",setTimeout(()=>k("binv").textContent="Copy invite",1800)};k("bleave").onclick=()=>{rt.leave(),ni="",wn("home")};var Y_=s=>{let t=rt.players.find(e=>e.slot===s);return t?t.name:""};function Z_(){let s=rt.opts;if(!(!s||!rt.host)){s.seats=(s.seats||[0,null,null,null]).map(t=>rt.players.some(e=>e.slot===t)?t:null);for(let t of rt.players)if(!s.seats.includes(t.slot)){let e=[0,2,1,3].find(n=>s.seats[n]===null);e!==void 0&&(s.seats[e]=t.slot)}}}rt.seat=(s,t)=>{let e=rt.opts.seats,n=e.indexOf(s);if(!(t>=0&&t<4))return;let i=e[t];n>=0&&(e[n]=i),e[t]=s,rt.push()};var $_=rt.fromPlayer.bind(rt);rt.fromPlayer=(s,t)=>t.m==="seat"&&!rt.live?rt.seat(s.slot,t.i):$_(s,t);var J_=rt.push.bind(rt);rt.push=()=>{Z_(),J_()};function Gm(){if(!rt.on||ni!=="lob")return;k("lcode").textContent=rt.code;let s=k("plist");s.textContent="";for(let e of rt.players){let n=document.createElement("li"),i=bs.find(r=>r.id===e.look.vh);n.innerHTML=`<i class="dot" style="background:${e.look.pc}"></i><span>${es(e.name)}${e.slot===rt.slot?", you":e.slot===0?", host":""} <small>${es(e.look.nm)}, ${Un.find(r=>r.id===e.look.ch).kind.toLowerCase()} on a ${i.type.toLowerCase()}</small></span>`,s.append(n)}let t=rt.opts;if(Ld(k("optsB"),t,rt.host,()=>{for(let e of["mode","track","laps","lives","bots","skill"])Fn[e]=t[e];Ve.set("opts",Fn),rt.push()}),k("seatw").hidden=t.mode!=="teams",t.mode==="teams"){let e=k("seats");e.textContent="",["Red driver","Red gunner","Blue driver","Blue gunner"].forEach((n,i)=>{let r=document.createElement("button"),a=t.seats[i];r.innerHTML=`${n}<small>${a==null?"Computer. Press to take this seat":es(Y_(a))}</small>`,r.setAttribute("aria-pressed",a===rt.slot),r.onclick=()=>rt.host?rt.seat(0,i):rt.send({m:"seat",i}),e.append(r)})}k("bstart2").hidden=!rt.host,k("lwait").textContent=rt.live&&!St?"A match is running. You are in the next one.":rt.host?"":"Waiting for the host to start."}var Td=s=>{for(let t=s.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[s[t],s[e]]=[s[e],s[t]]}return s};function $o(s,t){let e=new Set(t.map(h=>h.look.ch)),n=Td(Un.map((h,u)=>u).filter(h=>!e.has(Un[h].id))),i=Td([...bs,...bs]),r=()=>{let h=n.length?n.pop():Math.random()*Un.length|0,u=ca(h);return lr({...u,sk:Math.random()*5|0,vh:i.pop().id,pc:Ho[Math.random()*10|0]})},a=Math.random()*1e9|0,o={track:s.track,mode:s.mode==="race"?"race":"versus",teams:s.mode==="teams",laps:s.laps,lives:s.lives,skill:s.skill,seed:a};if(s.mode==="teams"){let h=s.seats,u=[0,1].map(d=>{let f=t.find(g=>g.slot===h[d*2]),x=t.find(g=>g.slot===h[d*2+1]),p=f?f.look:r(),m=x?x.look:r();return{look:{...f||!x?p:{...p,vh:m.vh},pc:d?"#2c5fd6":"#d8283f"},look2:m,veh:f||!x?p.vh:m.vh,own:f?f.slot:0,gun:x?x.slot:0,bot:!f,gbot:!x,side:!0,team:d,by:f?f.name:"",by2:x?x.name:""}});return{...o,cars:u}}let l=t.map(h=>({look:h.look,veh:h.look.vh,own:h.slot,gun:h.slot,bot:!1,gbot:!1,by:h.name})),c=Math.min(s.bots,8-l.length);l.length+c<2&&s.mode!=="race"&&(c=1);for(let h=0;h<c;h++){let u=r();l.push({look:u,veh:u.vh,own:0,gun:0,bot:!0,gbot:!0,by:""})}return{...o,cars:Td(l)}}k("bstart").onclick=()=>{da=!0,Ad={...Fn,seats:Fn.seat?[null,0,null,null]:[0,null,null,null]},pa($o(Ad,[{slot:0,name:"You",look:ee}]))};k("bstart2").onclick=()=>{if(!rt.host||rt.live)return;let s=$o(rt.opts,rt.players);rt.begin(s),pa(s)};async function pa(s){da=!rt.on,Jt&&(Jt.dispose(),Jt=null),St=null,Si=!1,Ah=!1;for(let r of s.cars)r.look=lr(r.look),r.look2&&(r.look2=lr(r.look2));k("res").hidden=k("pau").hidden=k("set").hidden=!0,k("lt").textContent=s.mode==="race"?na.find(r=>r.id===s.track).name:Lo[s.track].name,k("lp").textContent=Lm[Math.random()*Lm.length|0],k("load").hidden=!1;for(let r of["home","online","setup","lob","garage"])k(r).hidden=!0;Cs(!1),await new Promise(r=>setTimeout(r,60));let t=rt.on?rt.slot:0,e=new ah(s,t,rt.on?r=>rt.link(r):null),n=e.cars.findIndex(r=>r.d.own===t&&!r.d.bot||r.d.gun===t&&!r.d.gbot);zn=Math.max(0,n),St=e;let i=new bh(e,zn,{dist:Fe.dist,fov:Fe.fov,view:Fe.view});if(i.on=j_,i.sfx=(r,a,o)=>ke.play(r,a,o),await i.warm(),St!==e){i.dispose();return}Jt=i,da&&(e.t=-4.2),bd.reset(),ke.tune(s.track),k("load").hidden=!0,k("hud").hidden=!1,k("feed").textContent="",k("chat").hidden=!rt.on,k("chat").classList.remove("dock"),k("say").hidden=!0,Jo.reset(),cr.clear(),ni="match"}function Rs(){Jt&&Jt.dispose(),Jt=null,St=null,Zt.comp&&(Zt.comp.dispose(),Zt.comp=null),ws(!0),k("hud").hidden=k("res").hidden=k("pau").hidden=!0,k("load").hidden=!0,k("bubs").textContent="",As.length=0,ke.hush(),ke.tune("menu"),Si=!1}var Lm=["Light vehicles jump highest. A well timed jump clears a missile.","Hold the handbrake through a bend, then let go for a burst of speed.","Armor goes first. After that every hit makes your car slower and harder to steer.","The blue missile only cares about who is in front.","A tank hardly moves when it is hit. A motorcycle goes for a walk.","Bombs are lobbed. They fly over whatever is right in front of you.","You can carry two special weapons at once."],Vm=s=>s.key==="Shift"?"Shift":s.key==="Control"?"Control":s.code==="NumpadEnter"?"Enter":s.code,or=null;addEventListener("keydown",s=>{ke.init();let t=Vm(s),e=/INPUT|TEXTAREA/.test(document.activeElement?.tagName)&&document.activeElement.type!=="range";if(or){if(s.preventDefault(),t!=="Escape"){for(let n in un)un[n]===t&&(un[n]=un[or]);un[or]=t,Ve.set("keys",un)}return or=null,Rh()}if(s.code==="F3"){s.preventDefault(),k("fps").hidden=!k("fps").hidden;return}if(s.code==="Escape"){if(ua)return Cs(!1);if(!k("set").hidden)return k("setok").click();St&&Jt&&!Si&&Dd(k("pau").hidden);return}if(!e&&St&&Jt){if((!Si||!s.target.closest?.("button"))&&(["F5","F11","F12","Tab"].includes(s.code)||s.preventDefault()),s.repeat)return;if(t===un.chat&&rt.on){Cs(!0);return}if(Ah&&da)return;cr.add(t),t===un.cam&&(Jt.view=(Jt.view+1)%3,Fe.view=Jt.view,Ve.set("set",Fe));let n=+s.key;rt.on&&n>=1&&n<=6&&s.code.startsWith("Digit")&&rt.say("e",["\u{1F602}","\u{1F60E}","\u{1F621}","\u{1F44D}","\u{1F62D}","\u{1F525}"][n-1])}});addEventListener("keyup",s=>cr.delete(Vm(s)));addEventListener("blur",()=>cr.clear());addEventListener("wheel",s=>{!St||!Jt||ua||Si||!k("set").hidden||(Fe.dist=Jt.dist=Wt(Jt.dist*(s.deltaY>0?1.08:.926),.7,2),Ve.set("set",Fe))},{passive:!0});addEventListener("beforeunload",s=>{rt.on&&rt.players.length>1&&s.preventDefault()});addEventListener("pagehide",()=>{rt.on&&rt.leave()});addEventListener("contextmenu",s=>s.preventDefault());var Mh={v:!1};function Yo(){let s=o=>cr.has(un[o])?1:0,t={thr:s("up"),brk:s("down"),steer:s("right")-s("left"),hand:s("hand"),jump:s("jump"),mg:s("mg"),ms:s("ms"),sp:s("sp"),aim:s("aimL")-s("aimR"),reset:s("reset")},e=s("aimC");Mh.v=!!s("back");let n=[...navigator.getGamepads?.()||[]].find(o=>o&&o.connected&&o.mapping==="standard");if(n){let o=c=>n.buttons[c]?.pressed?1:0,l=c=>Math.abs(c)<.16?0:c;t.steer=Wt(t.steer+l(n.axes[0])+o(15)-o(14),-1,1),t.thr=Math.max(t.thr,n.buttons[7]?.value||0),t.brk=Math.max(t.brk,(n.buttons[6]?.value||0)>.3?1:0),t.jump||=o(0),t.hand||=o(1),t.ms||=o(2),t.sp||=o(3),t.mg||=o(5),Mh.v||=!!o(4),t.aim=Wt(t.aim-l(n.axes[2]),-1,1),e||=o(11),o(9)&&!Yo.st&&Dd(k("pau").hidden),Yo.st=o(9),o(8)&&!Yo.sl&&(Jt.view=(Jt.view+1)%3),Yo.sl=o(8)}let i=St.cars[zn];(ua||!k("set").hidden||!k("pau").hidden)&&Object.assign(t,No,{reset:0});let r=i.d.own===St.me&&!i.bot,a=i.d.gun===St.me&&!i.gbot;i.side&&a&&!r&&(t.aim=Wt(t.aim-t.steer,-1,1),Mh.v=!1),e&&a&&(i.aim=Qn(i.aim,0,10,1/60),t.aim=0),r&&!i.fin&&Object.assign(i.inp,i.side?{...t,mg:0,ms:0,sp:0,aim:0}:t),i.side&&a&&(i.ginp=t)}function Dd(s){!St||Si||(k("pau").hidden=!s,k("pau").querySelector("h2").textContent=da?"Paused":"Menu",Ah=s&&da,cr.clear(),s?k("bres").focus():document.activeElement?.blur())}k("bres").onclick=()=>Dd(!1);k("bquitm").onclick=()=>{rt.on&&rt.host?(rt.finish(),Rs(),wn("lob")):rt.on?(rt.leave(),Rs(),ni="",wn("home")):(Rs(),wn("setup"))};function Nd(){k("set").hidden=!1,k("svol").value=Fe.vol,k("smus").value=Fe.mus,k("sfov").value=Fe.fov,k("sdist").value=Fe.dist;let s=k("sq");s.textContent="",["Best","Balanced","Fastest"].forEach((t,e)=>{let n=document.createElement("button");n.textContent=t,n.setAttribute("aria-pressed",Fe.q===e),n.onclick=()=>{Fe.q=Zt.q=e,Zt.step=0,Ve.set("set",Fe),Jt&&(Jt.sun.shadow.mapSize.setScalar([4096,2048,1024][e]),Jt.sun.shadow.map?.dispose(),Jt.sun.shadow.map=null,Jt.composer()),ws(!0),Nd()},s.append(n)}),Rh()}function Rh(){let s=k("keys");s.textContent="";for(let t in Id){let e=document.createElement("div"),n=document.createElement("button");e.append(G_[t]),n.textContent=or===t?"Press a key":Fm(un[t]),n.onclick=()=>{or=t,Rh()},e.append(n),s.append(e)}Jo.gk=""}k("kreset").onclick=()=>{Object.assign(un,Id),Ve.set("keys",un),Rh()};k("setok").onclick=()=>{or=null,k("set").hidden=!0,Ve.set("set",Fe)};for(let[s,t]of[["svol","vol"],["smus","mus"],["sfov","fov"],["sdist","dist"]])k(s).oninput=e=>{Fe[t]=+e.target.value,ke.vol=Fe.vol,ke.mus=Fe.mus,ke.set(),Jt&&(Jt.fov=Fe.fov,Jt.dist=Fe.dist)};var As=[];function Cd(s){let t=rt.players.find(a=>a.slot===s.s),e=t?t.name:"",n=document.createElement("div"),i=s.k==="g"?`gifs/${s.v}.gif`:s.k==="u"?s.v:s.k==="f"?s.url:"";if(s.k==="g"&&!Um.includes(s.v))return;if(s.k==="s")n.className="s",n.textContent=s.v;else{let a=document.createElement("b");if(a.textContent=e+" ",n.append(a),i){let o=new Image;o.src=i,o.alt="Animated picture",o.onload=()=>k("log").scrollTop=1e6,n.append(o)}else{let o=document.createElement("span");o.textContent=s.v,s.k==="e"&&(o.className="big"),n.append(o)}}let r=k("log");for(r.append(n);r.children.length>(St?40:80);)r.firstChild.remove();if(r.scrollTop=1e6,St&&!ua&&setTimeout(()=>{St&&(n.style.display=ua?"":"none"),n.old=1},9e3),s.k!=="s"&&ke.play("chat"),St&&Jt&&s.k!=="s"){let a=St.cars.findIndex(o=>o.d.own===s.s&&!o.d.bot||o.d.gun===s.s&&!o.d.gbot);if(a>=0){for(let l of As.filter(c=>c.c===a))l.el.remove(),As.splice(As.indexOf(l),1);let o=document.createElement("div");if(i){o.className="pic";let l=new Image;l.src=i,l.alt="",o.append(l)}else o.textContent=s.v.slice(0,80),s.k==="e"&&(o.className="em");k("bubs").append(o),As.push({el:o,c:a,t:4.5})}}}function Cs(s){if(rt.on||(s=!1),ua=s&&!!St,St){k("say").hidden=!s;for(let t of k("log").children)t.old&&(t.style.display=s?"":"none")}k("pick").hidden=!0,s?(cr.clear(),k("msg").focus(),k("log").scrollTop=1e6):k("msg").blur()}k("sf").onsubmit=s=>{s.preventDefault();let t=k("msg").value.trim();k("msg").value="",t&&rt.say(Md.test(t)?"u":new RegExp("^\\p{Extended_Pictographic}\\uFE0F?$","u").test(t)?"e":"t",t),St&&Cs(!1)};k("bpick").onclick=()=>k("pick").hidden=!k("pick").hidden;var Ud=s=>{k("emo").hidden=s,k("gif").hidden=!s,k("tE").setAttribute("aria-pressed",!s),k("tG").setAttribute("aria-pressed",s)};k("tE").onclick=()=>Ud(!1);k("tG").onclick=()=>Ud(!0);Ud(!1);for(let s of H_){let t=document.createElement("button");t.type="button",t.textContent=s,t.onclick=()=>{if(k("msg").value)return k("msg").value+=s,k("msg").focus();rt.say("e",s),St&&Cs(!1)},k("emo").append(t)}for(let s of Um){let t=document.createElement("button"),e=new Image;t.type="button",e.src=`gifs/${s}.gif`,e.alt=s,e.loading="lazy",t.append(e),t.onclick=()=>{rt.say("g",s),St&&Cs(!1)},k("gif").append(t)}var Fd=async s=>{if(!s||!rt.on)return;if(s.size>35e5)return Cd({k:"s",v:"That picture is too big. The limit is 3.5 MB."});let t=new Uint8Array(await s.arrayBuffer()),e=Sd(t);if(!e)return Cd({k:"s",v:"That is not a GIF."});rt.file(t,e),St&&Cs(!1)};k("gfile").onchange=s=>{Fd(s.target.files[0]),s.target.value=""};addEventListener("paste",s=>{let t=[...s.clipboardData?.files||[]][0];t&&rt.on&&Fd(t)});addEventListener("dragover",s=>s.preventDefault());addEventListener("drop",s=>{s.preventDefault(),Fd(s.dataTransfer?.files[0])});var Pd=s=>s+(s%10===1&&s!==11?"st":s%10===2&&s!==12?"nd":s%10===3&&s!==13?"rd":"th"),rr=s=>{let t=St.cars[s];return t?t.d.look.nm:""},K_={mg:"shot down",mis:"blew up",heat:"tracked down",blue:"dethroned",bomb:"bombed",laser:"lasered",spread:"peppered",ram:"flattened",fell:"pushed off"},Zo=s=>{let t=document.createElement("div");for(t.textContent=s,k("feed").append(t);k("feed").children.length>5;)k("feed").firstChild.remove();setTimeout(()=>t.remove(),5200)};function ar(s,t="",e=1.2){let n=k("mid");n.children[0].textContent=s,n.children[1].textContent=t,n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop"),Jo.mt=e}function j_(s){let[t,e,n,i]=s,r=e===zn;if(t==="wreck"){Zo(n>=0&&n!==e?`${rr(n)} ${K_[i]||"wrecked"} ${rr(e)}`:i==="fell"?`${rr(e)} fell off`:`${rr(e)} crashed out`);let a=St.cars[e];r?ar(a.out?"Out!":i==="fell"?"Oops":"Wrecked",a.out?"Watch the rest from here":St.race?"":`${a.lives} ${a.lives===1?"life":"lives"} left`,1.8):n===zn&&!St.race&&ar("Got one","",1)}if(t==="curse"&&r&&ar({mini:"Shrunk",big:"Swollen",anchor:"Anchored"}[n],i>=0?`Thanks to ${rr(i)}`:"",1.3),t==="curse"&&i===zn&&Zo(`You hit ${rr(e)} with ${oh[n].name}`),t==="lap"&&r){let a=St.o.laps;n>0&&(ar(n===a-1?"Last lap":`Lap ${n+1}`,fa(i),1.5),ke.play("lap"),Dm(i))}t==="fin"&&(Zo(`${rr(e)} finished ${Pd(n)}`),r&&(ar(n===1?"You win":Pd(n),fa(St.cars[e].fin),3),ke.play(n<=3?"win":"lose"),Dm(St.cars[e].best))),t==="note"&&e&&Zo(e),t==="over"&&Q_()}var Dm=s=>{if(!s||St.cars[zn].bot)return;let t=Ve.get("best",{}),e=St.w.id;(!t[e]||s<t[e])&&(t[e]=s,Ve.set("best",t),Zo(`New best lap, ${fa(s)}`))};function Q_(){Si=!0,k("pau").hidden=!0,Cs(!1);let s=St.over,t=St.cars[s[0].v],e=s[0].v===zn;St.race||ke.play(e?"win":"lose"),setTimeout(()=>{!St||!Si||(k("rt").textContent=e?"You win":`${t.d.look.nm}${t.d.look2?" and "+t.d.look2.nm:""} win${t.d.look2?"":"s"}`,k("rtab").innerHTML=`<tr><th></th><th>Driver</th>${St.race?"<th>Time</th><th>Best lap</th>":"<th>Lives left</th>"}<th>Hits that wrecked</th></tr>`+s.map((n,i)=>{let r=St.cars[n.v];return`<tr class="${n.v===zn?"me":""}"><td>${i+1}</td><td><b>${es(r.d.look.nm)}${r.d.look2?" & "+es(r.d.look2.nm):""}</b> ${es([r.d.by,r.d.by2].filter(Boolean).join(", "))}</td>${St.race?`<td>${n.t?fa(n.t):"Not finished"}</td><td>${fa(n.best)}</td>`:`<td>${Math.max(0,n.lives)}</td>`}<td>${n.kills}</td></tr>`}).join(""),k("ragain").hidden=rt.on&&!rt.host,k("ragain").textContent=St.race?"Race again":"Fight again",k("rback").textContent=rt.on?rt.host?"Back to the room":"Leave":"Change setup",k("rwait").textContent=rt.on&&!rt.host?"Waiting for the host.":"",k("hud").hidden=!0,k("res").hidden=!1,k("ragain").hidden||k("ragain").focus())},St.race?1400:1800)}k("ragain").onclick=()=>{if(rt.on){let s=$o(rt.opts,rt.players);rt.begin(s),pa(s)}else pa($o(Ad,[{slot:0,name:"You",look:ee}]))};k("rback").onclick=()=>{rt.on&&rt.host?(rt.finish(),Rs(),wn("lob")):rt.on?(rt.leave(),Rs(),ni="",wn("home")):(Rs(),wn("setup"))};var Jo={gk:"",fk:"",mt:0,reset(){this.gk=this.fk="",this.cd=9,this.mt=0,k("mid").children[0].textContent=k("mid").children[1].textContent="";let s=this.bg=document.createElement("canvas");s.width=s.height=400;let t=s.getContext("2d"),e=St.w;if(this.k=e.race?400/540:400/(e.R*2.25),this.cx=0,this.cz=0,e.race){let n=1e9,i=-1e9,r=1e9,a=-1e9;for(let h=0;h<e.N;h++)n=Math.min(n,e.X[h]),i=Math.max(i,e.X[h]),r=Math.min(r,e.Z[h]),a=Math.max(a,e.Z[h]);this.cx=(n+i)/2,this.cz=(r+a)/2,this.k=350/Math.max(i-n,a-r);for(let[h,u]of[[24,"rgba(6,40,31,.75)"],[13,"#fff6df"]]){t.strokeStyle=u,t.lineWidth=h,t.lineJoin="round",t.beginPath();for(let d=0;d<=e.N;d++)t.lineTo(...this.xy(e.X[d%e.N],e.Z[d%e.N]));t.stroke()}let o=e.at(0),[l,c]=this.xy(o.x,o.z);t.fillStyle="#ff4f8b",t.save(),t.translate(l,c),t.rotate(-o.yaw),t.fillRect(-13,-4,26,8),t.restore()}else{t.fillStyle="rgba(6,40,31,.7)",t.strokeStyle="#fff6df",t.lineWidth=6,t.beginPath(),t.arc(200,200,e.R*this.k,0,wt),t.fill(),t.stroke(),t.fillStyle="rgba(255,246,223,.5)";for(let n of e.solid)t.beginPath(),t.arc(...this.xy(n.x,n.z),n.r*this.k+1,0,wt),t.fill();e.A.pit&&(t.beginPath(),t.arc(200,200,e.A.pit*this.k,0,wt),t.fillStyle="#0b1018",t.fill())}},xy(s,t){return[200+(s-this.cx)*this.k,200+(t-this.cz)*this.k]},draw(s){let t=St.cars[zn],e=St.w,n=St.t;if(n<0){let d=Math.ceil(-n);d!==this.cd&&d<=3&&(this.cd=d,ar(d,"",1),ke.play("beep"))}else this.cd>0&&(this.cd=0,ar("Go","",.9),ke.play("go"));(this.mt-=s)<=0&&k("mid").children[0].textContent&&(k("mid").children[0].textContent="",k("mid").children[1].textContent="");let i=k("plc");if(St.race){let d=`${t.place}<small>${Pd(t.place).slice(String(t.place).length)}</small>`;i.children[0].innerHTML!==d&&(i.children[0].innerHTML=d);let f=`Lap ${Wt(t.lap+1,1,St.o.laps)} of ${St.o.laps}`;i.children[1].textContent!==f&&(i.children[1].textContent=f)}else{let d=`${Math.max(0,t.lives)}<small> ${t.lives===1?"life":"lives"}</small>`;i.children[0].innerHTML!==d&&(i.children[0].innerHTML=d);let f=St.cars.filter(x=>x!==t).map(x=>`${x.d.look.nm} ${Math.max(0,x.lives)}`).join(`
`);i.children[1].textContent!==f&&(i.children[1].textContent=f,i.children[1].style.whiteSpace="pre")}k("arm").firstChild.style.width=Wt(t.armor/t.armorMax*100,0,100)+"%";let r=`${Math.ceil(t.armor)} / ${Math.round(t.armorMax)}`;k("armt").textContent!==r&&(k("armt").textContent=r),k("hp").firstChild.style.width=t.hp+"%",k("hp").classList.toggle("low",t.hp<35);let a=Math.round(t.spd*2.6)+"";k("spd").firstChild.textContent!==a&&(k("spd").firstChild.textContent=a);let o=t.mis+"|"+t.bag.map(d=>d.k+d.n).join()+"|"+un.mg+un.ms+un.sp;if(o!==this.gk){this.gk=o;let d=k("guns");d.textContent="";let f=(p,m,g,v,S)=>{let M=document.createElement("div");M.className="g"+(v?" big":"")+(S?" no":"");let E=document.createElement("canvas");E.width=E.height=128,p&&E.getContext("2d").drawImage(mh(p),0,0,128,128),M.append(E);let b=document.createElement("div");if(b.textContent=m,M.append(b),g){let _=document.createElement("kbd");_.textContent=Fm(g),M.append(_)}d.append(M)};f("mg","No limit",un.mg),f("mis",t.mis?"x"+t.mis:"Empty",un.ms,0,!t.mis),t.bag[1]&&f(t.bag[1].k,"Next");let x=t.bag[0];f(x&&x.k,x?oh[x.k].name+(x.n>1?" x"+x.n:""):"No special",un.sp,1,!x)}let l=ia.filter(d=>t.fx[d]>0).map(d=>d+Math.ceil(t.fx[d])).join();if(l!==this.fk){this.fk=l;let d=k("fx");d.textContent="";for(let f of ia)if(t.fx[f]>0){let x=document.createElement("div"),p=document.createElement("canvas");p.width=p.height=64,p.getContext("2d").drawImage(mh(f),0,0,64,64),x.append(p,String(Math.ceil(t.fx[f]))),d.append(x)}}let c=k("warn"),h="";t.wrong&&(h="Wrong way");for(let d of St.shots)d.tg===zn&&!d.done&&(d.k==="heat"||d.k==="blue")&&Et(d.x-t.x,d.z-t.z)<60&&(h=d.k==="blue"?"Blue missile coming":"Missile coming",this.wt>performance.now()||(this.wt=performance.now()+Wt(Et(d.x-t.x,d.z-t.z)*9,110,500),ke.play("warn")));!St.race&&St.zone<e.R-1&&Et(t.x,t.z)>St.zone&&(h="Get back inside the ring"),c.textContent!==h&&(c.textContent=h),c.hidden=!h;let u=k("mapc").getContext("2d");u.clearRect(0,0,400,400),u.drawImage(this.bg,0,0),!St.race&&St.zone<e.R-1&&(u.strokeStyle="#ff3b5c",u.lineWidth=5,u.beginPath(),u.arc(200,200,St.zone*this.k,0,wt),u.stroke());for(let d of[...St.cars.filter((f,x)=>x!==zn),t]){if(d.out)continue;let[f,x]=this.xy(d.x,d.z);u.save(),u.translate(f,x),u.rotate(Math.PI-d.yaw),u.fillStyle=d.d.look.pc,u.strokeStyle=d===t?"#fff":"#06281f",u.lineWidth=d===t?5:3;let p=d===t?1.5:1.05;u.beginPath(),u.moveTo(0,-13*p),u.lineTo(9*p,10*p),u.lineTo(-9*p,10*p),u.closePath(),u.stroke(),u.fill(),u.restore()}for(let d of St.shots)if(d.k==="blue"||d.k==="heat"){let[f,x]=this.xy(d.x,d.z);u.fillStyle=d.k==="blue"?"#3f8cff":"#ff8a2b",u.beginPath(),u.arc(f,x,6,0,wt),u.fill()}}},Xo=new U;function tb(s){for(let t of[...As]){t.t-=s;let e=Jt.V[t.c];if(t.t<=0||!e){t.el.remove(),As.splice(As.indexOf(t),1);continue}Xo.set(e.x,e.y+3.3,e.z).project(Jt.cam);let n=Xo.z<1&&Math.abs(Xo.x)<1.1;t.el.style.display=n?"":"none",n&&(t.el.style.left=(Xo.x*.5+.5)*innerWidth+"px",t.el.style.top=Math.max(90,(.5-Xo.y*.5)*innerHeight)+"px")}}var qo=[],Nm=0;function eb(s){if(!k("fps").hidden&&(qo.push(s),(Nm+=s)>500)){let t=qo.length;k("fps").textContent=`${Math.round(1e3/(qo.reduce((e,n)=>e+n)/t))} frames a second, slowest ${Math.max(...qo).toFixed(1)} ms, detail ${5-Zt.step} of 5`,qo.length=0,Nm=0}}function zd(s,t=!0){let e=s-wh;if(e<=0)return;wh=s;let n=Math.min(e/1e3,.2);if(rt.on&&rt.tick(n),St&&Jt){if(!Ah){Yo();let i=St.update(n);if(Si){wd+=n*.35;let l=Jt.V[St.over[0].v],c=St.cars[St.over[0].v];if(t){let u=l.x+Math.sin(wd)*7.5,d=l.z+Math.cos(wd)*7.5;Jt.cam.position.set(u||0,(l.y||0)+3,d||0),Jt.cam.aspect=innerWidth/innerHeight,Jt.cam.fov=52,Jt.cam.updateProjectionMatrix(),Jt.cam.lookAt(l.x||0,(l.y||0)+1.2,l.z||0)}}if(!t)return;let r=i;Jt.frame(r,n,Mh.v,Si);let a=St.cars[zn];ke.ear=[Jt.cam.position.x,Jt.cam.position.z,Jt.yaw];let o=St.cars.filter(l=>!l.out&&l.dead<=0).map(l=>({o:l,d:Et(l.x-Jt.cam.position.x,l.z-Jt.cam.position.z)})).sort((l,c)=>l.d-c.d).slice(0,4).map(({o:l,d:c})=>({spd:l.spd,thr:l.thr||0,base:{wasp:78,trident:66,dart:74,rascal:58,hopper:52,bruiser:42,mammoth:32}[l.V.id]*(l.fx.mini>0?1.7:l.fx.big>0?.65:1),v:Wt(1.1-c/70,0,1)*(l===a?1:.7),skid:l.skid||0}));ke.engines(o,n),Si||Jo.draw(n),tb(n),bd.tick(e)}}else t&&Mi&&k("load").hidden&&q_(n);t&&eb(e)}function Wm(s){requestAnimationFrame(Wm),zd(s)}try{let s=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"],{type:"text/javascript"})));s.onmessage=()=>{document.hidden&&rt.on&&wh&&zd(performance.now(),!1)}}catch{}addEventListener("resize",()=>ws());(async()=>{let s=new URLSearchParams(location.search);await Promise.all([document.fonts.load("40px Bagel"),document.fonts.load("700 20px Sofia")]).catch(()=>{}),Zt.q=Fe.q;try{Cm(k("gl"))}catch{k("lt").textContent="No 3D here",k("lp").textContent="This computer could not start 3D graphics. Update the graphics driver and try again.";return}ws(!0),ke.vol=Fe.vol,ke.mus=Fe.mus,ke.tune("menu"),W_(),X_(),B_&&(k("quit").hidden=!1,k("quit").onclick=()=>{rt.leave(!0),k_()}),k("load").hidden=!0,wn("home"),wh=performance.now(),requestAnimationFrame(Wm);let t=km(location.search);t&&(wn("online"),k("code").value=t,Ve.get("name","")?k("bjoin").click():(k("err").textContent="Type your name, then press Join.",k("pname").focus())),Object.assign(window,{SS:{get M(){return St},get S(){return Jt},net:rt,O:Fn,SET:Fe,GFX:Zt,go:wn,begin:pa,plan:$o,HUD:Jo,me:()=>zn,get look(){return ee},set look(e){ee=lr(e),Th()},tick:zd}})})();})();
